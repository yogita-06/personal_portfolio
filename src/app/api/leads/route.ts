import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/lead-schema";
import {
  createSupabaseServerClient,
  getIntegrationStatus,
} from "@/lib/supabase";
import { sendLeadNotifications } from "@/lib/notifications";

// Ephemeral in-memory protections for single-instance spam & duplicate bursts
const recentFingerprints = new Map<string, number>();
const recentIpHits = new Map<string, { count: number; windowStart: number }>();

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 6;

function normalizeUrl(raw: string | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  return trimmed.startsWith("http://") || trimmed.startsWith("https://")
    ? trimmed
    : `https://${trimmed}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = leadFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check all required form fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Spam protection 1: Honeypot field
  if (data.websiteTrap && data.websiteTrap.length > 0) {
    return NextResponse.json(
      { error: "Submission rejected by spam filter." },
      { status: 400 }
    );
  }

  // Spam protection 2: Minimum human interaction timing check
  if (
    typeof data.formLoadedAt === "number" &&
    Date.now() - data.formLoadedAt < 1800
  ) {
    return NextResponse.json(
      { error: "Please take a moment to review your inquiry before submitting." },
      { status: 429 }
    );
  }

  // Spam protection 3: Basic IP rate limit
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const ipRecord = recentIpHits.get(clientIp);
  if (ipRecord && now - ipRecord.windowStart < RATE_WINDOW_MS) {
    if (ipRecord.count >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        {
          error:
            "Too many inquiries submitted recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }
    ipRecord.count += 1;
  } else {
    recentIpHits.set(clientIp, { count: 1, windowStart: now });
  }

  // Duplicate submission fingerprint
  const fingerprint = crypto
    .createHash("sha256")
    .update(
      `${data.businessEmail.toLowerCase()}::${data.interestedService.toLowerCase()}::${data.projectDescription.trim().slice(0, 120).toLowerCase()}`
    )
    .digest("hex");

  const previousHit = recentFingerprints.get(fingerprint);
  if (previousHit && now - previousHit < DUPLICATE_WINDOW_MS) {
    return NextResponse.json(
      {
        error:
          "A matching inquiry was already submitted moments ago. No duplicate entry was created.",
      },
      { status: 409 }
    );
  }

  // Verify backend configuration honestly — never pretend success if unconfigured
  const status = getIntegrationStatus();
  const supabase = createSupabaseServerClient();

  if (!status.leadCaptureReady || !supabase) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Lead storage is not configured yet (missing NEXT_PUBLIC_SUPABASE_URL and Supabase key in environment variables). Your inquiry was not saved—please configure Supabase or reach out via the listed channels.",
      },
      { status: 503 }
    );
  }

  // Database-level duplicate check (when service role key is present so SELECT works)
  if (status.supabaseServiceKeySet) {
    const cutoffIso = new Date(now - DUPLICATE_WINDOW_MS).toISOString();
    const { data: existing } = await supabase
      .from("leads")
      .select("id")
      .eq("submission_fingerprint", fingerprint)
      .gte("created_at", cutoffIso)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json(
        {
          error:
            "A matching inquiry was already recorded recently. Please wait before submitting again.",
        },
        { status: 409 }
      );
    }
  }

  const normalizedWebsite = normalizeUrl(data.websiteUrl);
  const { error: insertError } = await supabase.from("leads").insert({
    full_name: data.fullName,
    business_email: data.businessEmail.toLowerCase(),
    company_name: data.companyName,
    website_url: normalizedWebsite,
    country: data.country,
    interested_service: data.interestedService,
    estimated_budget: data.estimatedBudget,
    project_timeline: data.projectTimeline,
    project_description: data.projectDescription,
    consent_accepted: data.consentAccepted,
    status: "new",
    submission_fingerprint: fingerprint,
  });

  if (insertError) {
    console.error("[leads/POST] Supabase insert error:", insertError.message);
    return NextResponse.json(
      {
        error:
          "Unable to save your inquiry to the database right now. Verify the Supabase 'leads' table schema and try again.",
      },
      { status: 500 }
    );
  }

  recentFingerprints.set(fingerprint, now);

  const notifications = await sendLeadNotifications({
    fullName: data.fullName,
    businessEmail: data.businessEmail.toLowerCase(),
    companyName: data.companyName,
    websiteUrl: normalizedWebsite,
    country: data.country,
    interestedService: data.interestedService,
    estimatedBudget: data.estimatedBudget,
    projectTimeline: data.projectTimeline,
    projectDescription: data.projectDescription,
    submittedAt: new Date(now).toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you! Your inquiry has been saved securely. I will review your scope and respond personally.",
      notifications,
    },
    { status: 201 }
  );
}
