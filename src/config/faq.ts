export type FaqCategoryId =
  | "all"
  | "ai-automation"
  | "pricing"
  | "development"
  | "integrations"
  | "support-security";

export interface FaqCategoryMeta {
  id: FaqCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  orbColors: [string, string, string];
  orbColorsLight: [string, string, string];
  accentHex: string;
  accentSecondaryHex: string;
}

export interface FaqItem {
  id: string;
  index: string;
  categoryId: Exclude<FaqCategoryId, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
  benefits: string[];
  tags: string[];
  ctaLabel: string;
  ctaService: string;
  relatedIds: string[];
}

export const faqCategories: FaqCategoryMeta[] = [
  {
    id: "all",
    label: "All Questions",
    shortLabel: "All",
    description: "Complete overview across AI, architecture, pricing, and delivery.",
    orbColors: ["#8B5CF6", "#67E8F9", "#6366F1"],
    orbColorsLight: ["#7C3AED", "#0891B2", "#4F46E5"],
    accentHex: "#8B5CF6",
    accentSecondaryHex: "#67E8F9",
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    shortLabel: "AI & Automation",
    description: "Intelligent agents, customer inquiry triage, and workflow orchestration.",
    orbColors: ["#9333EA", "#67E8F9", "#4F46E5"],
    orbColorsLight: ["#6D28D9", "#0891B2", "#4338CA"],
    accentHex: "#8B5CF6",
    accentSecondaryHex: "#67E8F9",
  },
  {
    id: "pricing",
    label: "Pricing",
    shortLabel: "Pricing",
    description: "Transparent scoping, infrastructure pass-through costs, and milestones.",
    orbColors: ["#6366F1", "#A78BFA", "#38BDF8"],
    orbColorsLight: ["#4F46E5", "#7C3AED", "#0284C7"],
    accentHex: "#6366F1",
    accentSecondaryHex: "#A78BFA",
  },
  {
    id: "development",
    label: "Development",
    shortLabel: "Development",
    description: "Timelines, custom software architecture, ownership, and iterations.",
    orbColors: ["#22D3EE", "#6366F1", "#3B82F6"],
    orbColorsLight: ["#0891B2", "#4F46E5", "#2563EB"],
    accentHex: "#67E8F9",
    accentSecondaryHex: "#6366F1",
  },
  {
    id: "integrations",
    label: "Integrations",
    shortLabel: "Integrations",
    description: "CRM, ERP, WhatsApp, email, storefront, and multi-app pipelines.",
    orbColors: ["#8B5CF6", "#22D3EE", "#6366F1"],
    orbColorsLight: ["#6D28D9", "#0E7490", "#4F46E5"],
    accentHex: "#8B5CF6",
    accentSecondaryHex: "#22D3EE",
  },
  {
    id: "support-security",
    label: "Support & Security",
    shortLabel: "Support & Security",
    description: "Post-launch care, data handling practices, time zones, and onboarding.",
    orbColors: ["#06B6D4", "#8B5CF6", "#4F46E5"],
    orbColorsLight: ["#0E7490", "#6D28D9", "#4338CA"],
    accentHex: "#67E8F9",
    accentSecondaryHex: "#8B5CF6",
  },
];

export const faqItems: FaqItem[] = [
  // AI & Automation
  {
    id: "ai-business-value",
    index: "01",
    categoryId: "ai-automation",
    categoryLabel: "AI & Automation",
    question: "What can AI automation actually do for my business?",
    answer:
      "AI automation handles repetitive operational tasks that slow teams down—such as answering common customer questions around the clock, qualifying incoming leads, extracting structured details from emails or PDFs, routing support requests, and keeping your CRM, calendars, and internal dashboards synchronized.",
    benefits: [
      "Faster first response times for inbound leads",
      "Less manual data entry across spreadsheets and CRMs",
      "Consistent customer follow-ups outside office hours",
    ],
    tags: [
      "workflows",
      "efficiency",
      "roi",
      "operations",
      "small business",
      "save time",
      "agents",
    ],
    ctaLabel: "Scope an AI Workflow",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["ai-inquiries-bookings", "ai-manual-processes", "ai-start-small"],
  },
  {
    id: "ai-inquiries-bookings",
    index: "02",
    categoryId: "ai-automation",
    categoryLabel: "AI & Automation",
    question: "Can AI handle customer inquiries and appointment bookings?",
    answer:
      "Yes. Custom AI chatbots and voice receptionists can answer service questions using your approved business knowledge base, ask qualification questions (such as location, urgency, or service type), check calendar availability, and create or route bookings into your scheduling system with instant team notifications.",
    benefits: [
      "24/7 front-desk coverage across web, SMS, or WhatsApp",
      "Structured intake notes logged before a call starts",
      "Clean human handoff whenever edge cases arise",
    ],
    tags: [
      "chatbot",
      "voice receptionist",
      "front desk",
      "calendar",
      "scheduling",
      "appointments",
      "leads",
    ],
    ctaLabel: "Build Front-Desk Automation",
    ctaService: "AI Chatbots & Front Desk Automation",
    relatedIds: ["ai-business-value", "integrations-whatsapp-email", "dev-custom-solutions"],
  },
  {
    id: "ai-manual-processes",
    index: "03",
    categoryId: "ai-automation",
    categoryLabel: "AI & Automation",
    question: "Can you automate my existing manual business processes?",
    answer:
      "Yes. During discovery, we map your current step-by-step workflow—from lead capture, document parsing, and quote drafting to invoicing or onboarding emails—and replace repetitive copy-pasting with event-driven automations and validation checks while keeping your team in control of approvals.",
    benefits: [
      "Audit of bottlenecks before any code is written",
      "Human-in-the-loop checkpoints for sensitive steps",
      "Works alongside existing tools without disruption",
    ],
    tags: [
      "manual work",
      "process automation",
      "documents",
      "onboarding",
      "invoices",
      "operations",
    ],
    ctaLabel: "Audit Manual Workflows",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["integrations-multi-app", "ai-start-small", "dev-custom-solutions"],
  },
  {
    id: "ai-start-small",
    index: "04",
    categoryId: "ai-automation",
    categoryLabel: "AI & Automation",
    question: "Can I start with a small automation and scale later?",
    answer:
      "Yes—and that is often the smartest way to build. Many clients begin with a focused deliverable such as an AI inquiry assistant, a conversion website with automated CRM capture, or a single document pipeline, then expand into voice agents, analytics dashboards, or ERP modules once that first workflow proves value.",
    benefits: [
      "Lower upfront commitment with measurable quick wins",
      "Modular codebase engineered for future expansion",
      "Phased roadmap prioritized by business impact",
    ],
    tags: [
      "pilot",
      "mvp",
      "phased rollout",
      "scale",
      "small project",
      "starter",
    ],
    ctaLabel: "Plan a Phase-One System",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["pricing-project-cost", "dev-timeline", "support-maintenance"],
  },

  // Pricing
  {
    id: "pricing-project-cost",
    index: "05",
    categoryId: "pricing",
    categoryLabel: "Pricing",
    question: "How much does an AI automation project cost?",
    answer:
      "Baseline project scopes typically begin around $499 for conversion-focused websites, $799 for custom AI chatbots, $999 for AI front-desk & lead capture systems, and $1,999+ for custom ERP or multi-system software. Final investment depends on integration depth, data sources, and custom logic, and is confirmed in a written proposal before work starts.",
    benefits: [
      "Clear written quote before development begins",
      "Tailored to your exact feature priority and stage",
      "Zero agency account-manager markup",
    ],
    tags: ["budget", "price", "estimate", "cost", "quote", "packages"],
    ctaLabel: "Request a Custom Quote",
    ctaService: "Custom Package / Multiple Services",
    relatedIds: ["pricing-fixed-price", "pricing-recurring-costs", "ai-start-small"],
  },
  {
    id: "pricing-fixed-price",
    index: "06",
    categoryId: "pricing",
    categoryLabel: "Pricing",
    question: "Do you offer fixed-price projects?",
    answer:
      "Yes. Once requirements, integrations, and deliverables are aligned during the discovery call, well-defined projects are typically scoped at a fixed project price so you know the exact cost upfront. For ongoing R&D, evolving roadmaps, or flexible advisory work, an agreed sprint or retainer structure can also be arranged.",
    benefits: [
      "Predictable budget for clearly defined deliverables",
      "Written scope boundary covering features and integrations",
      "Flexible options for evolving multi-phase systems",
    ],
    tags: ["fixed price", "proposal", "retainer", "scope", "budgeting"],
    ctaLabel: "Discuss Scope & Pricing",
    ctaService: "Custom Package / Multiple Services",
    relatedIds: ["pricing-project-cost", "pricing-payment-terms", "dev-changes"],
  },
  {
    id: "pricing-recurring-costs",
    index: "07",
    categoryId: "pricing",
    categoryLabel: "Pricing",
    question: "Are there any recurring AI or hosting costs?",
    answer:
      "Only for the third-party infrastructure and model APIs your business actually uses—such as cloud hosting (for example Vercel or Render), database tiers (such as Supabase), or LLM/messaging usage paid directly under your own accounts. Where appropriate, open-source or free-tier compatible foundations are prioritized to keep monthly overhead low.",
    benefits: [
      "Accounts stay directly under your ownership",
      "No hidden platform lock-in markups",
      "Efficient token and hosting footprint design",
    ],
    tags: ["api cost", "hosting", "supabase", "vercel", "monthly fees", "llm"],
    ctaLabel: "Review Infrastructure Options",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["pricing-project-cost", "dev-ownership", "support-maintenance"],
  },
  {
    id: "pricing-payment-terms",
    index: "08",
    categoryId: "pricing",
    categoryLabel: "Pricing",
    question: "What payment terms do you offer?",
    answer:
      "Payment schedules are milestone-based and documented clearly in each project proposal prior to kickoff—typically structured around an initial kickoff deposit, key build/staging checkpoints, and final deployment handoff. Larger custom software engagements can be split into clear phase-by-phase billing milestones.",
    benefits: [
      "Milestone-aligned billing tied to visible progress",
      "Clear schedule documented before kickoff",
      "Friendly structure for international transfers",
    ],
    tags: ["milestones", "deposit", "billing", "invoices", "international payment"],
    ctaLabel: "Book a Consultation",
    ctaService: "Custom Package / Multiple Services",
    relatedIds: ["pricing-fixed-price", "support-international", "support-get-started"],
  },

  // Development
  {
    id: "dev-timeline",
    index: "09",
    categoryId: "development",
    categoryLabel: "Development",
    question: "How long does it take to complete a project?",
    answer:
      "Estimated timelines depend on technical complexity and feedback turnaround: a conversion website or focused AI assistant typically takes around 1 to 3 weeks, while multi-system CRM automations, voice receptionists, or custom web portals generally span 3 to 6 weeks. A realistic milestone schedule is shared alongside your proposal.",
    benefits: [
      "Milestone checkpoints with live staging previews",
      "Clear visibility into dependencies and third-party access",
      "Direct engineer communication avoids agency delays",
    ],
    tags: ["delivery", "weeks", "schedule", "turnaround", "launch date"],
    ctaLabel: "Plan Your Launch Timeline",
    ctaService: "Website Development",
    relatedIds: ["dev-changes", "ai-start-small", "support-get-started"],
  },
  {
    id: "dev-ownership",
    index: "10",
    categoryId: "development",
    categoryLabel: "Development",
    question: "Will I own the website and source code?",
    answer:
      "Yes. Upon final project settlement, you receive full ownership of the custom source code, repository, environment configuration templates, and deployment assets built for your project—with no recurring licensing fee required just to keep your own website or software running.",
    benefits: [
      "Clean GitHub repository handoff and documentation",
      "Zero proprietary SaaS lock-in on custom code",
      "Your accounts host your domain, database, and keys",
    ],
    tags: ["ip", "source code", "github", "repository", "license", "ownership"],
    ctaLabel: "Discuss Architecture Ownership",
    ctaService: "Custom ERP & Business Software",
    relatedIds: ["pricing-recurring-costs", "dev-custom-solutions", "support-security"],
  },
  {
    id: "dev-changes",
    index: "11",
    categoryId: "development",
    categoryLabel: "Development",
    question: "Can I request changes during development?",
    answer:
      "Yes. Interactive staging links are shared at planned milestones so you can test flows and request refinements early. Feedback and minor adjustments within the agreed scope are handled smoothly during build sprints, and if new capabilities emerge mid-project, any scope impact is discussed and approved transparently first.",
    benefits: [
      "Early staging demos prevent late surprises",
      "Collaborative iteration on copy, UI, and prompts",
      "Clear change-scope visibility when goals expand",
    ],
    tags: ["revisions", "feedback", "staging", "iterations", "scope change"],
    ctaLabel: "See Build Process Details",
    ctaService: "Website Development",
    relatedIds: ["dev-timeline", "pricing-fixed-price", "support-maintenance"],
  },
  {
    id: "dev-custom-solutions",
    index: "12",
    categoryId: "development",
    categoryLabel: "Development",
    question: "Do you build fully customized solutions?",
    answer:
      "Yes. Every system—from conversion websites and multi-agent workflows to internal portals and custom ERP modules—is engineered around your business logic, brand design, and operational rules rather than squeezing your processes into generic templates.",
    benefits: [
      "Tailored Next.js, TypeScript, and Python systems",
      "UI/UX designed specifically around your buyers",
      "Custom data models matching your operations",
    ],
    tags: ["bespoke", "custom software", "erp", "portal", "tailored", "web app"],
    ctaLabel: "Scope a Custom System",
    ctaService: "Custom ERP & Business Software",
    relatedIds: ["integrations-crm-erp", "dev-ownership", "ai-manual-processes"],
  },

  // Integrations
  {
    id: "integrations-crm-erp",
    index: "13",
    categoryId: "integrations",
    categoryLabel: "Integrations",
    question: "Can AI integrate with my existing CRM or ERP?",
    answer:
      "Yes. Automations and AI agents can connect with CRMs, databases, and ERP tools via REST APIs, webhooks, or structured sync pipelines—including systems such as HubSpot, Salesforce, Zoho, Airtable, Supabase, PostgreSQL, or custom internal backends so leads and records stay unified.",
    benefits: [
      "Automatic lead enrichment and pipeline stage updates",
      "Two-way sync between website forms, AI chats, and CRM",
      "Eliminates duplicate manual entries for sales teams",
    ],
    tags: ["hubspot", "salesforce", "zoho", "crm", "erp", "webhooks", "api"],
    ctaLabel: "Connect Your CRM Pipeline",
    ctaService: "CRM & Lead Automation",
    relatedIds: ["integrations-multi-app", "integrations-whatsapp-email", "dev-custom-solutions"],
  },
  {
    id: "integrations-whatsapp-email",
    index: "14",
    categoryId: "integrations",
    categoryLabel: "Integrations",
    question: "Can you connect AI with WhatsApp, email and booking systems?",
    answer:
      "Yes. Customer inquiries and AI workflows can be integrated with WhatsApp Business messaging, transactional/inbound email, and calendar scheduling systems (such as Calendly or Google Calendar) to confirm bookings, dispatch reminders, and alert your staff in real time.",
    benefits: [
      "Meet customers on the channels they already reply on",
      "Automated confirmation emails and calendar invites",
      "Centralized conversation context for your team",
    ],
    tags: ["whatsapp", "email", "calendly", "google calendar", "notifications", "sms"],
    ctaLabel: "Automate Booking Channels",
    ctaService: "AI Chatbots & Front Desk Automation",
    relatedIds: ["ai-inquiries-bookings", "integrations-crm-erp", "integrations-multi-app"],
  },
  {
    id: "integrations-ecommerce",
    index: "15",
    categoryId: "integrations",
    categoryLabel: "Integrations",
    question: "Can you integrate with Shopify, WooCommerce and other platforms?",
    answer:
      "Yes. E-commerce workflows can connect with Shopify, WooCommerce, Stripe, and custom headless storefronts—supporting product discovery assistants, order-status lookup flows, restock or abandoned-cart triggers, and inventory or customer support automation.",
    benefits: [
      "Order and catalog awareness inside support chats",
      "Automated post-purchase follow-ups and triage",
      "Custom storefront UX or Shopify/Woo extensions",
    ],
    tags: ["shopify", "woocommerce", "ecommerce", "stripe", "storefront", "orders"],
    ctaLabel: "Explore E-commerce Systems",
    ctaService: "E-commerce Development",
    relatedIds: ["integrations-multi-app", "ai-inquiries-bookings", "pricing-project-cost"],
  },
  {
    id: "integrations-multi-app",
    index: "16",
    categoryId: "integrations",
    categoryLabel: "Integrations",
    question: "Can you automate workflows across multiple applications?",
    answer:
      "Yes. Complex business operations rarely live in a single tool. Event pipelines can capture data from a web form or chat, validate and classify it with AI, create a task in your project tracker, update your CRM, draft a summary notification in Slack or email, and log structured records into a database automatically.",
    benefits: [
      "Unified multi-step orchestration across tools",
      "Error handling, retries, and webhook validation",
      "Full visibility through clean admin or audit logs",
    ],
    tags: ["orchestration", "multi-step", "slack", "notion", "airtable", "pipelines"],
    ctaLabel: "Design a Multi-App Pipeline",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["ai-manual-processes", "integrations-crm-erp", "support-security"],
  },

  // Support & Security
  {
    id: "support-maintenance",
    index: "17",
    categoryId: "support-security",
    categoryLabel: "Support & Security",
    question: "Do you provide post-launch maintenance?",
    answer:
      "Yes. Every project includes a post-launch stabilization window after deployment, and optional ongoing maintenance retainers are available for monitoring, dependency and prompt updates, workflow refinements, and incremental new features as your business grows.",
    benefits: [
      "Smooth handoff support after going live",
      "Optional monthly plans matched to your stack",
      "Fast turnaround when APIs or business rules change",
    ],
    tags: ["retainer", "support", "monitoring", "updates", "post launch"],
    ctaLabel: "Discuss Support Plans",
    ctaService: "Custom Package / Multiple Services",
    relatedIds: ["pricing-recurring-costs", "dev-changes", "support-international"],
  },
  {
    id: "support-security",
    index: "18",
    categoryId: "support-security",
    categoryLabel: "Support & Security",
    question: "How do you protect customer and business data?",
    answer:
      "Systems are built with practical application security practices: HTTPS-encrypted transport, strict server-side schema validation (such as Zod), environment-isolated API secrets never exposed to client browsers, least-privilege database access with Row-Level Security where supported (such as Supabase RLS), and scoped permissions for third-party integrations. Specific compliance needs are reviewed during project scoping.",
    benefits: [
      "Secrets isolated strictly in server environments",
      "Validated inputs and database access controls",
      "Direct ownership of your own database & API keys",
    ],
    tags: ["security", "privacy", "rls", "encryption", "validation", "credentials"],
    ctaLabel: "Review Technical Architecture",
    ctaService: "Custom ERP & Business Software",
    relatedIds: ["dev-ownership", "integrations-crm-erp", "support-maintenance"],
  },
  {
    id: "support-international",
    index: "19",
    categoryId: "support-security",
    categoryLabel: "Support & Security",
    question: "Can you work with international clients?",
    answer:
      "Yes. I collaborate directly with founders, agencies, and businesses across the USA, UK, Canada, UAE, and globally—combining clear asynchronous written updates and Loom/staging walkthroughs with overlapping live call hours tailored to your time zone.",
    benefits: [
      "Experience supporting US, UK, Canadian & UAE teams",
      "Flexible scheduling across overlapping time zones",
      "Clear milestone updates without chasing status",
    ],
    tags: ["usa", "uk", "canada", "uae", "remote", "time zones", "global"],
    ctaLabel: "Book a Time-Zone Friendly Call",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["support-get-started", "pricing-payment-terms", "dev-timeline"],
  },
  {
    id: "support-get-started",
    index: "20",
    categoryId: "support-security",
    categoryLabel: "Support & Security",
    question: "How do I get started?",
    answer:
      "Use the project inquiry form below or book a discovery call directly via Calendly. Share a brief note on your business, key bottlenecks, and preferred timeline—I review every inquiry personally and follow up to map out practical architecture options and transparent next steps.",
    benefits: [
      "Direct strategy conversation with the engineer",
      "Actionable automation & system recommendations",
      "Clear scope and proposal before committing",
    ],
    tags: ["contact", "onboarding", "calendly", "consultation", "discovery call"],
    ctaLabel: "Book Your Free Strategy Call",
    ctaService: "AI Automation & AI Agents",
    relatedIds: ["pricing-project-cost", "dev-timeline", "ai-start-small"],
  },
];

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "can",
  "do",
  "does",
  "for",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "my",
  "of",
  "on",
  "or",
  "the",
  "to",
  "what",
  "when",
  "which",
  "will",
  "with",
  "you",
  "your",
]);

function normalizeToken(token: string): string {
  return token
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .replace(/(ing|ed|es|s)$/, "");
}

export function extractQueryKeywords(query: string): string[] {
  const rawTokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z0-9-]/g, ""))
    .filter((t) => t.length >= 2);

  const meaningful = rawTokens.filter((t) => !STOP_WORDS.has(t));
  return meaningful.length > 0 ? meaningful : rawTokens;
}

export interface ScoredFaqMatch {
  item: FaqItem;
  score: number;
  matchedTerms: string[];
}

export function searchFaqItems(
  query: string,
  category: FaqCategoryId = "all"
): ScoredFaqMatch[] {
  const pool =
    category === "all"
      ? faqItems
      : faqItems.filter((item) => item.categoryId === category);

  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return pool.map((item) => ({ item, score: 1, matchedTerms: [] }));
  }

  const rawKeywords = extractQueryKeywords(trimmed);
  const normalizedKeywords = rawKeywords.map(normalizeToken).filter(Boolean);

  const scored: ScoredFaqMatch[] = [];

  for (const item of pool) {
    const qLower = item.question.toLowerCase();
    const aLower = item.answer.toLowerCase();
    const cLower = item.categoryLabel.toLowerCase();
    const tagsLower = item.tags.join(" ").toLowerCase();
    const benefitsLower = item.benefits.join(" ").toLowerCase();

    let score = 0;
    const matchedTerms = new Set<string>();

    if (qLower.includes(trimmed)) {
      score += 18;
      matchedTerms.add(trimmed);
    } else if (aLower.includes(trimmed)) {
      score += 10;
      matchedTerms.add(trimmed);
    }

    for (let i = 0; i < rawKeywords.length; i++) {
      const kw = rawKeywords[i];
      const stem = normalizedKeywords[i] || kw;
      let termScore = 0;

      if (qLower.includes(kw) || (stem.length >= 3 && qLower.includes(stem))) {
        termScore += 6;
      }
      if (tagsLower.includes(kw) || (stem.length >= 3 && tagsLower.includes(stem))) {
        termScore += 5;
      }
      if (cLower.includes(kw)) {
        termScore += 4;
      }
      if (benefitsLower.includes(kw) || (stem.length >= 3 && benefitsLower.includes(stem))) {
        termScore += 3;
      }
      if (aLower.includes(kw) || (stem.length >= 3 && aLower.includes(stem))) {
        termScore += 2.5;
      }

      if (termScore > 0) {
        score += termScore;
        matchedTerms.add(kw);
      }
    }

    if (score > 0) {
      scored.push({
        item,
        score,
        matchedTerms: Array.from(matchedTerms),
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score);
}
