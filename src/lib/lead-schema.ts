import { z } from "zod";

export const BUDGET_OPTIONS = [
  "Under $500",
  "$500–$1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000+",
] as const;

export const TIMELINE_OPTIONS = [
  "Immediately (1–2 weeks)",
  "Within 1 month",
  "1–3 months",
  "Flexible / Exploring options",
] as const;

export const SERVICE_OPTIONS = [
  "AI Automation & AI Agents",
  "AI Chatbots & Front Desk Automation",
  "AI Voice Receptionists",
  "Website Development",
  "E-commerce Development",
  "CRM & Lead Automation",
  "Custom ERP & Business Software",
  "AI Document & Data Automation",
  "Free AI Automation Audit",
  "Custom Package / Multiple Services",
] as const;

export const leadFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be under 120 characters."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(180),
  companyName: z
    .string()
    .trim()
    .min(1, "Please enter your company or business name.")
    .max(140),
  websiteUrl: z
    .string()
    .trim()
    .max(250)
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const normalized =
            val.startsWith("http://") || val.startsWith("https://")
              ? val
              : `https://${val}`;
          const parsed = new URL(normalized);
          return parsed.hostname.includes(".");
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid website URL (e.g., https://example.com)." }
    ),
  country: z
    .string()
    .trim()
    .min(2, "Please enter your country.")
    .max(80),
  interestedService: z
    .string()
    .trim()
    .min(2, "Please select the service you are interested in."),
  estimatedBudget: z.enum(BUDGET_OPTIONS, {
    error: "Please select an estimated budget range.",
  }),
  projectTimeline: z.enum(TIMELINE_OPTIONS, {
    error: "Please select a project timeline.",
  }),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your goals or workflow.")
    .max(3000, "Description must be under 3000 characters."),
  consentAccepted: z.boolean().refine((val) => val === true, {
    message: "Please confirm consent so I can review and respond to your inquiry.",
  }),
  // Anti-spam honeypot (must stay empty) and form render timestamp
  websiteTrap: z.string().max(0).optional().default(""),
  formLoadedAt: z.number().optional(),
});

export type LeadFormValues = z.input<typeof leadFormSchema>;
export type ValidatedLeadPayload = z.output<typeof leadFormSchema>;

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "proposal_sent",
  "archived",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface LeadRecord {
  id: string;
  created_at: string;
  full_name: string;
  business_email: string;
  company_name: string;
  website_url: string | null;
  country: string;
  interested_service: string;
  estimated_budget: string;
  project_timeline: string;
  project_description: string;
  status: LeadStatus;
  submission_fingerprint?: string | null;
}
