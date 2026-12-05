import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { LEAD_STATUSES } from "@/lib/lead-schema";
import {
  createSupabaseAdminClient,
  getIntegrationStatus,
} from "@/lib/supabase";

const updateStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(LEAD_STATUSES),
});

export async function GET() {
  const authed = await isAuthenticatedAdmin();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const integrationStatus = getIntegrationStatus();
  const supabase = createSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({
      configured: false,
      integrationStatus,
      leads: [],
      message:
        "Supabase URL or SUPABASE_SERVICE_ROLE_KEY is missing. Configure them to read and manage leads.",
    });
  }

  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return NextResponse.json(
      {
        configured: true,
        integrationStatus,
        leads: [],
        error: error.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    configured: true,
    integrationStatus,
    leads: data ?? [],
  });
}

export async function PATCH(request: Request) {
  const authed = await isAuthenticatedAdmin();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = updateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid lead id or status." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service role key not configured." },
      { status: 503 }
    );
  }

  const { error } = await supabase
    .from("leads")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
