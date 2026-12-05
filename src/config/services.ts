export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  iconName:
    | "Bot"
    | "MessageSquareCode"
    | "PhoneCall"
    | "Globe"
    | "ShoppingBag"
    | "Workflow"
    | "LayoutDashboard"
    | "FileSearch";
  startingPrice: string;
  benefit: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  useCases: string[];
  seoTitle: string;
  seoDescription: string;
  targetKeyword: string;
  featuredOnHome: boolean;
}

export const coreServices: ServiceItem[] = [
  {
    id: "ai-automation-agents",
    slug: "ai-automation-services",
    title: "AI Automation & AI Agents",
    shortTitle: "AI Automation & Agents",
    iconName: "Bot",
    startingPrice: "From $999",
    benefit:
      "Save hours of manual coordination every week by automating repetitive multi-step tasks across email, WhatsApp, and internal tools.",
    description:
      "Design and deploy autonomous and semi-autonomous AI workflows that read incoming requests, make structured decisions, update your databases, and trigger downstream business actions reliably.",
    capabilities: [
      "Intelligent workflow automation",
      "Custom AI agents",
      "Email and WhatsApp automation",
      "Automated business operations",
      "Third-party API integrations",
    ],
    deliverables: [
      "Workflow mapping & agent architecture blueprint",
      "Custom LangGraph / API orchestration service",
      "Error handling, fallback routing & human approval gates",
      "Activity logs and deployment documentation",
    ],
    useCases: [
      "Automated inquiry triage and routing to the right team member",
      "WhatsApp & email follow-up sequences triggered by form submissions",
      "Cross-system synchronization between forms, spreadsheets, and CRMs",
    ],
    seoTitle: "AI Automation Services for Growing Businesses | Yogita Jha",
    seoDescription:
      "Custom AI automation services, intelligent AI agents, and WhatsApp/email workflow integrations built for small and mid-sized businesses in the USA, UK, Canada, and UAE.",
    targetKeyword: "AI automation services",
    featuredOnHome: true,
  },
  {
    id: "ai-chatbots-front-desk",
    slug: "ai-chatbot-development",
    title: "AI Chatbots & Front Desk Automation",
    shortTitle: "AI Chatbots & Front Desk",
    iconName: "MessageSquareCode",
    startingPrice: "From $799",
    benefit:
      "Respond to website visitors instantly around the clock, qualify prospects automatically, and book appointments without tying up staff.",
    description:
      "Knowledge-grounded conversational assistants trained on your services, policies, and pricing guidelines—built to qualify leads, schedule consultations, and escalate complex questions to humans seamlessly.",
    capabilities: [
      "24/7 customer assistance",
      "Intelligent lead qualification",
      "Appointment scheduling",
      "Business knowledge integration",
      "Human handoff",
    ],
    deliverables: [
      "Embeddable web chat widget matching your brand design",
      "Grounded FAQ & service knowledge base retrieval",
      "Structured lead capture into Supabase or your CRM",
      "Clear escalation rules for urgent or high-value inquiries",
    ],
    useCases: [
      "Dental clinics answering insurance, hours, and booking questions",
      "Home service companies capturing urgent repair details after hours",
      "Agencies pre-qualifying project scope before booking discovery calls",
    ],
    seoTitle: "AI Chatbot Development & Front Desk Automation | Yogita Jha",
    seoDescription:
      "Custom AI chatbot development with 24/7 customer assistance, lead qualification, appointment scheduling, and human handoff for modern businesses.",
    targetKeyword: "AI chatbot development",
    featuredOnHome: true,
  },
  {
    id: "ai-voice-receptionists",
    slug: "ai-receptionist-for-small-businesses",
    title: "AI Voice Receptionists",
    shortTitle: "AI Voice Receptionists",
    iconName: "PhoneCall",
    startingPrice: "From $1,499",
    benefit:
      "Capture inbound phone inquiries even during busy hours or after closing, turning missed calls into booked jobs and structured CRM notes.",
    description:
      "Conversational AI voice workflows engineered to answer inbound calls naturally, gather caller requirements, check calendar availability, book appointments, and log crisp call summaries directly to your CRM.",
    capabilities: [
      "Automated inbound call handling",
      "Appointment booking",
      "Customer inquiry handling",
      "Call summaries",
      "CRM integration",
    ],
    deliverables: [
      "Configured call flow & conversational guardrails",
      "Calendar booking and availability checking integration",
      "Automated structured call summary & transcript logging",
      "Warm transfer / escalation configuration for emergencies",
    ],
    useCases: [
      "HVAC & plumbing teams missing calls while technicians are on-site",
      "Medical and dental reception desks managing peak morning call volume",
      "Real estate offices capturing buyer and tenant inquiries 24/7",
    ],
    seoTitle: "AI Receptionist for Small Businesses | Voice Automation | Yogita Jha",
    seoDescription:
      "Build an AI voice receptionist for your small business to handle inbound calls, schedule appointments, summarize conversations, and sync leads with your CRM.",
    targetKeyword: "AI receptionist for small businesses",
    featuredOnHome: true,
  },
  {
    id: "website-development",
    slug: "website-development-for-small-businesses",
    title: "Website Development",
    shortTitle: "Website Development",
    iconName: "Globe",
    startingPrice: "From $499",
    benefit:
      "Establish immediate credibility with international buyers through a fast, modern, search-optimized website engineered to convert traffic into inquiries.",
    description:
      "High-craft Next.js and TypeScript websites designed around clear buyer psychology, responsive mobile layouts, clean technical SEO, and integrated lead capture.",
    capabilities: [
      "Premium business websites",
      "Landing pages",
      "Lead generation websites",
      "Responsive design",
      "SEO-friendly architecture",
    ],
    deliverables: [
      "Responsive Next.js + Tailwind CSS production codebase",
      "Conversion-focused messaging hierarchy and CTA flows",
      "On-page SEO, Open Graph tags, sitemap & schema markup",
      "Validated inquiry forms with database/email routing",
    ],
    useCases: [
      "Service businesses replacing outdated brochure sites with lead engines",
      "Startups launching a credible product presence before fundraising",
      "Consultancies and clinics targeting high-value regional searches",
    ],
    seoTitle: "Website Development for Small Businesses | Conversion-Focused | Yogita Jha",
    seoDescription:
      "Premium website development for small businesses, startups, and service brands. Fast Next.js architecture, responsive UX, SEO foundations, and lead capture.",
    targetKeyword: "Website development for small businesses",
    featuredOnHome: true,
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce Development",
    iconName: "ShoppingBag",
    startingPrice: "From $799",
    benefit:
      "Increase conversion rates and reduce cart drop-off with a fast storefront, smooth checkout flow, and automated post-purchase communication.",
    description:
      "Custom online storefronts and commerce backends designed for speed, intuitive product discovery, reliable order management, and automated customer updates.",
    capabilities: [
      "Online storefronts",
      "Product management",
      "Payment integrations",
      "Order management",
      "Customer experience automation",
    ],
    deliverables: [
      "Responsive catalog, filtering & product detail pages",
      "Cart & streamlined checkout architecture",
      "Admin order & inventory management workflow",
      "Automated order confirmation and support assistant hooks",
    ],
    useCases: [
      "Boutique product brands upgrading from sluggish templates",
      "D2C stores adding AI product guidance and order-status lookup",
      "B2B wholesalers needing streamlined catalog and reorder portals",
    ],
    seoTitle: "Custom E-commerce Development & Storefront Automation | Yogita Jha",
    seoDescription:
      "High-speed custom e-commerce storefronts with product management, checkout workflows, order tracking, and automated customer experience.",
    targetKeyword: "E-commerce development",
    featuredOnHome: true,
  },
  {
    id: "crm-lead-automation",
    slug: "crm-automation-services",
    title: "CRM & Lead Automation",
    shortTitle: "CRM & Lead Automation",
    iconName: "Workflow",
    startingPrice: "From $1,199",
    benefit:
      "Stop letting qualified prospects slip through the cracks with automated capture, scoring, follow-ups, and clear pipeline visibility.",
    description:
      "End-to-end lead lifecycle engineering that unifies website forms, chat inquiries, HubSpot or custom Supabase pipelines, automated follow-up sequences, and executive reporting.",
    capabilities: [
      "Lead capture and qualification",
      "Automated follow-ups",
      "Sales pipeline dashboards",
      "HubSpot integration",
      "Customer management",
    ],
    deliverables: [
      "Custom pipeline dashboard or HubSpot integration",
      "Automated lead enrichment, tagging & priority scoring",
      "Multi-step follow-up workflow triggers",
      "CSV/API reporting and role-aware lead views",
    ],
    useCases: [
      "Real estate & recruitment teams managing high daily inquiry flow",
      "Service agencies tracking proposals from first touch to close",
      "Founders replacing messy spreadsheets with structured pipelines",
    ],
    seoTitle: "CRM Automation Services & Sales Pipeline Engineering | Yogita Jha",
    seoDescription:
      "CRM automation services including lead capture, automated qualification, follow-up workflows, HubSpot integrations, and custom pipeline dashboards.",
    targetKeyword: "CRM automation services",
    featuredOnHome: true,
  },
  {
    id: "custom-erp-software",
    slug: "custom-business-automation",
    title: "Custom ERP & Business Software",
    shortTitle: "Custom ERP & Software",
    iconName: "LayoutDashboard",
    startingPrice: "From $1,999",
    benefit:
      "Replace disconnected spreadsheets and manual handoffs with unified software built specifically around how your business operates.",
    description:
      "Bespoke web applications, internal operations portals, inventory systems, and business intelligence dashboards powered by PostgreSQL, Supabase, FastAPI, and Next.js.",
    capabilities: [
      "Business management dashboards",
      "Inventory management",
      "Employee management",
      "Reporting and analytics",
      "Custom business workflows",
    ],
    deliverables: [
      "Role-based web application & PostgreSQL data schema",
      "Real-time operational metrics & reporting views",
      "Inventory, task, or dispatch workflow modules",
      "Secure deployment, audit trail & onboarding documentation",
    ],
    useCases: [
      "Logistics and manufacturing teams tracking stock and dispatches",
      "Multi-location service brands centralizing job & staff workflows",
      "Growing companies outgrowing fragile spreadsheets",
    ],
    seoTitle: "Custom Business Automation & ERP Software Development | Yogita Jha",
    seoDescription:
      "Custom business automation, internal dashboards, inventory management, and scalable ERP software built around your exact operations.",
    targetKeyword: "Custom business automation",
    featuredOnHome: true,
  },
  {
    id: "ai-document-data-automation",
    slug: "ai-document-automation",
    title: "AI Document & Data Automation",
    shortTitle: "AI Document & Data",
    iconName: "FileSearch",
    startingPrice: "From $999",
    benefit:
      "Turn hours of manual PDF review, contract comparison, and report assembly into traceable, source-grounded answers in seconds.",
    description:
      "Document intelligence pipelines that parse PDFs and business files, extract structured fields, compare versions, answer complex questions with citations, and generate formatted summaries.",
    capabilities: [
      "Document extraction",
      "Intelligent document comparison",
      "PDF question answering",
      "Automated reporting",
      "Knowledge-base assistants",
    ],
    deliverables: [
      "Secure document upload & chunking/indexing pipeline",
      "Source-attributed Q&A and side-by-side comparison UI",
      "Structured JSON/CSV extraction for downstream systems",
      "Verification guardrails to reduce hallucinations",
    ],
    useCases: [
      "Legal, accounting, and ops teams reviewing vendor proposals or policies",
      "Logistics firms extracting fields from invoices and packing lists",
      "Internal teams querying SOPs and training manuals instantaneously",
    ],
    seoTitle: "AI Document & Data Automation | PDF Intelligence | Yogita Jha",
    seoDescription:
      "AI document extraction, intelligent document comparison, source-grounded PDF Q&A, and automated reporting systems for modern teams.",
    targetKeyword: "AI document automation",
    featuredOnHome: true,
  },
];

export interface AdditionalSeoLanding {
  slug: string;
  title: string;
  targetKeyword: string;
  seoTitle: string;
  seoDescription: string;
  heroSummary: string;
  relatedServiceId: string;
  challenges: string[];
  outcomes: string[];
}

/**
 * Additional SEO-targeted landing pages linked directly to core services,
 * ensuring every strategic search term has a dedicated, indexable page.
 */
export const seoServiceLandings: AdditionalSeoLanding[] = [
  {
    slug: "ai-solutions-for-home-service-businesses",
    title: "AI Solutions for Home Service Businesses",
    targetKeyword: "AI solutions for home service businesses",
    seoTitle:
      "AI Solutions for Home Service Businesses | HVAC, Plumbing & Trades | Yogita Jha",
    seoDescription:
      "AI receptionists, 24/7 booking chatbots, automated dispatch workflows, and lead capture websites tailored for HVAC, plumbing, electrical, and home service businesses.",
    heroSummary:
      "Built for HVAC, plumbing, electrical, roofing, and restoration companies that lose jobs when technicians are in the field and calls or web inquiries go unanswered.",
    relatedServiceId: "ai-chatbots-front-desk",
    challenges: [
      "Missed calls while technicians are actively on jobs",
      "After-hours emergency inquiries waiting until morning",
      "Manual back-and-forth text messages to collect address and issue details",
      "Leads sitting unfollowed-up in email inboxes",
    ],
    outcomes: [
      "Instant 24/7 response via web chat, SMS/WhatsApp, or AI voice receptionist",
      "Structured capture of service type, urgency, zip/postal code, and preferred slot",
      "Automated appointment requests synced to your calendar and CRM",
      "Consistent estimate follow-ups without adding office headcount",
    ],
  },
];

export function getServiceBySlug(slug: string): {
  type: "core";
  service: ServiceItem;
} | {
  type: "seo-landing";
  landing: AdditionalSeoLanding;
  service: ServiceItem;
} | null {
  const direct = coreServices.find((s) => s.slug === slug);
  if (direct) {
    return { type: "core", service: direct };
  }
  const landing = seoServiceLandings.find((l) => l.slug === slug);
  if (landing) {
    const parent =
      coreServices.find((s) => s.id === landing.relatedServiceId) ??
      coreServices[0];
    return { type: "seo-landing", landing, service: parent };
  }
  return null;
}
