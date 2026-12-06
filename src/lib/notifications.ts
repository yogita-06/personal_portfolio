import nodemailer from "nodemailer";

export interface LeadNotificationPayload {
  fullName: string;
  businessEmail: string;
  companyName: string;
  websiteUrl: string | null;
  country: string;
  interestedService: string;
  estimatedBudget: string;
  projectTimeline: string;
  projectDescription: string;
  submittedAt: string;
}

export interface NotificationResult {
  emailConfigured: boolean;
  emailSent: boolean;
  whatsappConfigured: boolean;
  whatsappSent: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatLeadTextSummary(lead: LeadNotificationPayload): string {
  return [
    "New Portfolio Consultation Request",
    `Name: ${lead.fullName}`,
    `Email: ${lead.businessEmail}`,
    `Company: ${lead.companyName}`,
    `Country: ${lead.country}`,
    lead.websiteUrl ? `Website: ${lead.websiteUrl}` : null,
    `Service: ${lead.interestedService}`,
    `Budget: ${lead.estimatedBudget}`,
    `Timeline: ${lead.projectTimeline}`,
    `Project Details: ${lead.projectDescription}`,
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendGmailNotification(
  lead: LeadNotificationPayload
): Promise<{ configured: boolean; sent: boolean }> {
  const gmailUser =
    process.env.GMAIL_USER?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "";
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || "")
    .replace(/\s+/g, "")
    .trim();
  const recipient =
    process.env.LEAD_NOTIFICATION_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !gmailAppPassword || !recipient) {
    return { configured: false, sent: false };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const plainText = formatLeadTextSummary(lead);
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;padding:24px;background:#0a0b12;color:#f5f5f7;border-radius:16px;border:1px solid #262738;">
        <p style="font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#67e8f9;margin:0 0 8px;">New Strategy Call Inquiry</p>
        <h2 style="margin:0 0 18px;font-size:20px;color:#ffffff;">${escapeHtml(lead.fullName)} — ${escapeHtml(lead.companyName)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          <tr><td style="padding:6px 0;color:#a1a1aa;width:140px;">Business Email</td><td style="padding:6px 0;color:#ffffff;"><a href="mailto:${escapeHtml(lead.businessEmail)}" style="color:#67e8f9;">${escapeHtml(lead.businessEmail)}</a></td></tr>
          <tr><td style="padding:6px 0;color:#a1a1aa;">Country</td><td style="padding:6px 0;color:#ffffff;">${escapeHtml(lead.country)}</td></tr>
          ${lead.websiteUrl ? `<tr><td style="padding:6px 0;color:#a1a1aa;">Website</td><td style="padding:6px 0;color:#ffffff;"><a href="${escapeHtml(lead.websiteUrl)}" style="color:#67e8f9;">${escapeHtml(lead.websiteUrl)}</a></td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#a1a1aa;">Service</td><td style="padding:6px 0;color:#ffffff;">${escapeHtml(lead.interestedService)}</td></tr>
          <tr><td style="padding:6px 0;color:#a1a1aa;">Budget</td><td style="padding:6px 0;color:#ffffff;">${escapeHtml(lead.estimatedBudget)}</td></tr>
          <tr><td style="padding:6px 0;color:#a1a1aa;">Timeline</td><td style="padding:6px 0;color:#ffffff;">${escapeHtml(lead.projectTimeline)}</td></tr>
          <tr><td style="padding:6px 0;color:#a1a1aa;">Submitted</td><td style="padding:6px 0;color:#ffffff;">${escapeHtml(lead.submittedAt)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px;background:#11121b;border-radius:10px;border:1px solid #262738;">
          <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;color:#a78bfa;">Project Description</p>
          <p style="margin:0;white-space:pre-wrap;font-size:14px;color:#f5f5f7;">${escapeHtml(lead.projectDescription)}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Yogita Jha Portfolio" <${gmailUser}>`,
      to: recipient,
      replyTo: lead.businessEmail,
      subject: `New Inquiry: ${lead.fullName} (${lead.interestedService})`,
      text: plainText,
      html,
    });

    return { configured: true, sent: true };
  } catch (err) {
    console.error(
      "[notifications] Failed to send Gmail notification:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return { configured: true, sent: false };
  }
}

async function sendWhatsAppPushNotification(
  lead: LeadNotificationPayload
): Promise<{ configured: boolean; sent: boolean }> {
  const callMeBotApiKey = process.env.CALLMEBOT_API_KEY?.trim() || "";
  const rawNotifyPhone =
    process.env.WHATSAPP_NOTIFY_PHONE?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
    "";
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim() || "";

  const textSummary = formatLeadTextSummary(lead);
  let configured = false;
  let sent = false;

  // Option 1: Free personal WhatsApp bot alert via CallMeBot
  if (callMeBotApiKey && rawNotifyPhone) {
    configured = true;
    try {
      const digits = rawNotifyPhone.replace(/[^\d+]/g, "");
      const url = new URL("https://api.callmebot.com/whatsapp.php");
      url.searchParams.set("phone", digits);
      url.searchParams.set("text", textSummary);
      url.searchParams.set("apikey", callMeBotApiKey);

      const res = await fetch(url.toString(), {
        method: "GET",
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        sent = true;
      } else {
        console.error(
          `[notifications] CallMeBot WhatsApp webhook returned ${res.status}`
        );
      }
    } catch (err) {
      console.error(
        "[notifications] CallMeBot WhatsApp delivery error:",
        err instanceof Error ? err.message : "Unknown error"
      );
    }
  }

  // Option 2: Generic automation webhook (Make / n8n / WhatsApp Cloud API relay)
  if (webhookUrl) {
    configured = true;
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "new_lead",
          lead,
          text: textSummary,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        sent = true;
      } else {
        console.error(
          `[notifications] Lead webhook returned ${res.status}`
        );
      }
    } catch (err) {
      console.error(
        "[notifications] Lead webhook error:",
        err instanceof Error ? err.message : "Unknown error"
      );
    }
  }

  return { configured, sent };
}

export async function sendLeadNotifications(
  lead: LeadNotificationPayload
): Promise<NotificationResult> {
  const [emailOutcome, whatsappOutcome] = await Promise.allSettled([
    sendGmailNotification(lead),
    sendWhatsAppPushNotification(lead),
  ]);

  const emailRes =
    emailOutcome.status === "fulfilled"
      ? emailOutcome.value
      : { configured: false, sent: false };
  const whatsappRes =
    whatsappOutcome.status === "fulfilled"
      ? whatsappOutcome.value
      : { configured: false, sent: false };

  return {
    emailConfigured: emailRes.configured,
    emailSent: emailRes.sent,
    whatsappConfigured: whatsappRes.configured,
    whatsappSent: whatsappRes.sent,
  };
}
