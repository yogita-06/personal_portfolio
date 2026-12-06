import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface IntegrationStatus {
  supabaseUrlSet: boolean;
  supabaseAnonKeySet: boolean;
  supabaseServiceKeySet: boolean;
  leadCaptureReady: boolean;
  adminAuthReady: boolean;
  contactEmailSet: boolean;
  emailNotifyReady: boolean;
  whatsappNotifyReady: boolean;
  linkedinSet: boolean;
  whatsappSet: boolean;
  bookingUrlSet: boolean;
}

const clean = (v: string | undefined) => Boolean(v && v.trim().length > 0);

export function getIntegrationStatus(): IntegrationStatus {
  const supabaseUrlSet = clean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const supabaseAnonKeySet = clean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const supabaseServiceKeySet = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return {
    supabaseUrlSet,
    supabaseAnonKeySet,
    supabaseServiceKeySet,
    leadCaptureReady:
      supabaseUrlSet && (supabaseServiceKeySet || supabaseAnonKeySet),
    adminAuthReady:
      clean(process.env.ADMIN_DASHBOARD_PASSWORD) &&
      supabaseUrlSet &&
      supabaseServiceKeySet,
    contactEmailSet: true,
    emailNotifyReady:
      clean(process.env.GMAIL_APP_PASSWORD) &&
      (clean(process.env.GMAIL_USER) ||
        clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL)),
    whatsappNotifyReady:
      (clean(process.env.CALLMEBOT_API_KEY) &&
        (clean(process.env.WHATSAPP_NOTIFY_PHONE) ||
          clean(process.env.NEXT_PUBLIC_CONTACT_PHONE))) ||
      clean(process.env.LEAD_WEBHOOK_URL),
    linkedinSet: true,
    whatsappSet: clean(process.env.NEXT_PUBLIC_WHATSAPP_URL),
    bookingUrlSet: true,
  };
}

/**
 * Creates a server-only Supabase admin client using the service role key.
 * Returns null if required credentials are missing.
 */
export function createSupabaseServerClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || (!serviceKey && !anonKey)) {
    return null;
  }

  return createClient(url, serviceKey || anonKey!, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function createSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
