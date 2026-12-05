export type ProjectStatus =
  | "Live Deployed System"
  | "Functional Demonstration"
  | "Simulated Demonstration"
  | "Under Development"
  | "Pending Owner Review";

export type ProjectCategory =
  | "AI Front Desk & Voice"
  | "Websites & E-Commerce"
  | "CRM & ERP Systems"
  | "AI Document & Multi-Agent";

export type MockupVariant =
  | "homeserve"
  | "lead-website"
  | "crm-sales"
  | "voice-receptionist"
  | "ecommerce"
  | "booking"
  | "document-ai"
  | "erp-bi"
  | "multi-agent"
  | "resin-atelier";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /**
   * Controls public visibility. Projects awaiting owner review/approval
   * (such as unverified client links) stay in config for `/admin` review
   * without displaying unapproved client descriptions or broken links publicly.
   */
  approvedForPublic: boolean;
  isClientProject?: boolean;
  reviewNotes?: string;
  mockupVariant: MockupVariant;
  shortDescription: string;
  businessProblem: string;
  proposedSolution: string;
  features: string[];
  techStack: string[];
  architectureHighlights: string[];
  workflowFlow: string[];
  liveUrl?: string;
  liveUrlVerified?: boolean;
  githubUrl?: string;
  githubUrlVerified?: boolean;
  featuredInCardSwap?: boolean;
  featuredOrder: number;
}

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "AI Front Desk & Voice",
  "Websites & E-Commerce",
  "CRM & ERP Systems",
  "AI Document & Multi-Agent",
];

/**
 * Centralized portfolio configuration.
 * Update descriptions, status labels, URLs, or `approvedForPublic` flags here.
 * Policy: Never present unfinished or simulated systems as completed client projects,
 * and never display unverified/unavailable demo URLs publicly.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "traceable-multi-agent-research",
    slug: "traceable-multi-agent-research-assistant",
    title: "Traceable Multi-Agent Research Assistant",
    subtitle: "Transparent Multi-Agent Orchestration & Source Attribution",
    category: "AI Document & Multi-Agent",
    status: "Live Deployed System",
    approvedForPublic: true,
    mockupVariant: "multi-agent",
    shortDescription:
      "Multi-agent AI research platform featuring specialized planner, researcher, and synthesizer agents with step-by-step execution trace and source citations.",
    businessProblem:
      "Teams using generic single-prompt AI tools struggle with opaque reasoning, unverifiable claims, and inconsistent multi-step research output.",
    proposedSolution:
      "Engineered a coordinated multi-agent architecture that decomposes complex queries, executes parallel retrieval workflows, attributes every claim to sources, and exposes a live execution trace.",
    features: [
      "Multi-agent AI architecture",
      "Automated research workflows",
      "Source attribution",
      "Structured research results",
      "Transparent agent execution",
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "Generative AI", "Next.js", "TypeScript"],
    architectureHighlights: [
      "Role-separated agent graph for query decomposition, retrieval, verification, and synthesis",
      "Explicit source-citation mapping attached to structured output sections",
      "Inspectable execution timeline showing each agent handoff and intermediate state",
    ],
    workflowFlow: [
      "Research Prompt",
      "Planner Agent",
      "Search & Retrieval Agents",
      "Verification & Source Attribution",
      "Structured Brief",
    ],
    liveUrl: "https://traceable-multi-agents-system-1.onrender.com/",
    liveUrlVerified: true,
    githubUrl: "https://github.com/yogita-06/traceable-multi-agents-system",
    githubUrlVerified: true,
    featuredOrder: 1,
  },
  {
    id: "homeserve-ai",
    slug: "homeserve-ai-front-desk-automation",
    title: "HomeServe AI — AI Front Desk Automation",
    subtitle: "24/7 Inquiry Handling, Qualification & Dispatch Scheduling",
    category: "AI Front Desk & Voice",
    status: "Simulated Demonstration",
    approvedForPublic: true,
    mockupVariant: "homeserve",
    shortDescription:
      "Interactive front-desk automation system built for HVAC, plumbing, and home service operators to qualify leads, book technician slots, and trigger follow-ups.",
    businessProblem:
      "Home service teams frequently miss high-intent calls and web inquiries while technicians are on-site, losing urgent bookings to faster competitors.",
    proposedSolution:
      "Designed a unified front-desk workflow pairing a conversational AI assistant with instant service-area/urgency qualification, calendar booking, CRM sync, and automated reminders.",
    features: [
      "AI customer support chatbot",
      "Lead qualification",
      "Appointment booking",
      "CRM dashboard",
      "Automated follow-up workflows",
      "Analytics",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Generative AI", "REST APIs"],
    architectureHighlights: [
      "Structured slot-filling state machine extracting service issue, urgency, location, and contact details",
      "Automated scheduling handoff with calendar availability checks and confirmation triggers",
      "Real-time operational overview tracking inquiry stages and qualification status",
    ],
    workflowFlow: [
      "Homeowner Inquiry",
      "AI Front Desk",
      "Urgency & Area Check",
      "Slot Booking",
      "CRM + Follow-up",
    ],
    featuredInCardSwap: true,
    featuredOrder: 2,
  },
  {
    id: "ai-lead-gen-website",
    slug: "ai-lead-generation-website",
    title: "AI Lead Generation Website",
    subtitle: "Conversion-Focused Funnel with Automated Qualification",
    category: "Websites & E-Commerce",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "lead-website",
    shortDescription:
      "High-converting service website architecture combining buyer-focused messaging, intelligent lead capture, qualification logic, and consultation booking.",
    businessProblem:
      "Many B2B and local service websites act as static brochures with weak calls-to-action, slow page loads, and unvalidated contact forms that leak qualified prospects.",
    proposedSolution:
      "Built a conversion-engineered Next.js site architecture featuring clear value positioning, guided qualification intake, consultation scheduling, and instant CRM integration.",
    features: [
      "Conversion-focused landing page",
      "Intelligent lead capture",
      "Automated qualification",
      "Consultation scheduling",
      "CRM integration",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "React Hook Form", "Zod", "Supabase"],
    architectureHighlights: [
      "Schema-validated intake funnel with budget, timeline, and service-interest routing",
      "Server-side spam protection, duplicate prevention, and structured database storage",
      "Semantic HTML, Open Graph metadata, and fast static/streaming delivery",
    ],
    workflowFlow: [
      "Search / Ad Visit",
      "Value & Proof Scan",
      "Guided Qualification Form",
      "Database Validation",
      "Consultation Scheduled",
    ],
    featuredOrder: 3,
  },
  {
    id: "ai-crm-sales-automation",
    slug: "ai-crm-sales-automation",
    title: "AI CRM & Sales Automation",
    subtitle: "Pipeline Management, Automated Follow-Ups & Lead Scoring",
    category: "CRM & ERP Systems",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "crm-sales",
    shortDescription:
      "Custom sales CRM platform centralizing inbound leads, automated qualification tags, stage transitions, follow-up sequences, and pipeline analytics.",
    businessProblem:
      "Growing agencies and SMB sales teams lose momentum when inquiries are tracked across scattered spreadsheets and follow-up messages depend on manual memory.",
    proposedSolution:
      "Architected a custom CRM system with structured pipeline stages, automated follow-up triggers, full customer interaction histories, and exportable analytics.",
    features: [
      "Sales pipeline",
      "Lead management",
      "Automated follow-ups",
      "Customer records",
      "Analytics dashboard",
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    architectureHighlights: [
      "Row-level security policies separating public lead capture from protected pipeline views",
      "Status workflow covering New, Contacted, Qualified, Proposal Sent, and Archived stages",
      "CSV export and filterable lead table for clean executive reporting",
    ],
    workflowFlow: [
      "Multi-Channel Lead",
      "Auto-Enrich & Tag",
      "Pipeline Stage Entry",
      "Automated Follow-up",
      "Conversion Tracking",
    ],
    featuredInCardSwap: true,
    featuredOrder: 4,
  },
  {
    id: "ai-voice-receptionist",
    slug: "ai-voice-receptionist",
    title: "AI Voice Receptionist",
    subtitle: "Automated Inbound Call Handling & CRM Call Summaries",
    category: "AI Front Desk & Voice",
    status: "Simulated Demonstration",
    approvedForPublic: true,
    mockupVariant: "voice-receptionist",
    shortDescription:
      "Voice-first reception workflow handling inbound customer calls, answering common business questions, scheduling appointments, and logging structured call summaries.",
    businessProblem:
      "Small clinics, trades, and real estate offices miss significant call volume during peak hours, forcing potential customers to leave voicemails they rarely wait on.",
    proposedSolution:
      "Designed an AI voice reception pipeline that greets callers, extracts booking intent and contact details, schedules calendar slots, and pushes concise summaries into the CRM.",
    features: [
      "Voice-based customer assistance",
      "Appointment scheduling",
      "Call summaries",
      "Lead capture",
      "CRM integration",
    ],
    techStack: ["Python", "FastAPI", "Generative AI", "PostgreSQL", "REST APIs", "TypeScript"],
    architectureHighlights: [
      "Low-latency conversational turn handling with clear business-policy guardrails",
      "Post-call structured summarization extracting caller intent, urgency, and next action",
      "Human transfer trigger for urgent requests or complex edge cases",
    ],
    workflowFlow: [
      "Inbound Call",
      "Voice Intent Recognition",
      "Calendar Check & Book",
      "Summary Generation",
      "CRM Sync",
    ],
    featuredOrder: 5,
  },
  {
    id: "ecommerce-platform",
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    subtitle: "Responsive Storefront, Cart, Checkout & Order Management",
    category: "Websites & E-Commerce",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "ecommerce",
    shortDescription:
      "Modern full-stack e-commerce architecture with fast product filtering, persistent shopping cart, structured checkout flow, and backend order management.",
    businessProblem:
      "Clunky, template-heavy online stores create sluggish mobile browsing, confusing checkout steps, and disconnected order tracking for merchants.",
    proposedSolution:
      "Engineered a clean, responsive storefront paired with typed cart state, streamlined checkout validation, and an admin order-fulfillment view.",
    features: [
      "Product catalog",
      "Shopping cart",
      "Checkout workflow",
      "Order management",
      "Responsive storefront",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase", "Node.js"],
    architectureHighlights: [
      "Fast category & variant filtering designed for mobile-first shoppers",
      "Validated checkout flow with automated order confirmation state",
      "Merchant dashboard tracking fulfillment statuses and inventory counts",
    ],
    workflowFlow: [
      "Catalog Discovery",
      "Variant Selection",
      "Cart & Checkout",
      "Order Recorded",
      "Fulfillment & Updates",
    ],
    featuredOrder: 6,
  },
  {
    id: "appointment-booking-platform",
    slug: "appointment-booking-platform",
    title: "Appointment Booking Platform",
    subtitle: "Availability Calendar, Client Portal & Automated Reminders",
    category: "AI Front Desk & Voice",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "booking",
    shortDescription:
      "Self-service scheduling platform with real-time slot availability, customer booking dashboard, rescheduling controls, and automated reminder workflows.",
    businessProblem:
      "Service clinics, salons, and consultants waste hours coordinating appointment times over email and DMs while dealing with avoidable no-shows.",
    proposedSolution:
      "Built an intuitive scheduling system displaying live availability windows, capturing pre-visit context, providing a self-service customer dashboard, and queuing reminders.",
    features: [
      "Availability calendar",
      "Appointment scheduling",
      "Customer dashboard",
      "Booking management",
      "Automated reminders",
    ],
    techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostgreSQL", "Zod"],
    architectureHighlights: [
      "Time-zone aware slot generation preventing double-bookings",
      "Client booking view for viewing upcoming visits and requesting changes",
      "Webhook-ready reminder scheduling hooks prior to appointment times",
    ],
    workflowFlow: [
      "Service Selection",
      "Time-Zone Slot Pick",
      "Booking Confirmation",
      "Reminder Queued",
      "Dashboard Management",
    ],
    featuredOrder: 7,
  },
  {
    id: "ai-document-intelligence",
    slug: "ai-document-intelligence",
    title: "AI Document Intelligence",
    subtitle: "Document Comparison & Source-Grounded PDF Q&A",
    category: "AI Document & Multi-Agent",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "document-ai",
    shortDescription:
      "Document analysis platform enabling teams to upload PDFs, compare revisions side-by-side, and ask natural-language questions answered strictly from verified document excerpts.",
    businessProblem:
      "Operations, legal, and procurement teams spend hours manually reading multi-page contracts, policies, and vendor specs to find differences or verify clauses.",
    proposedSolution:
      "Built a structured retrieval and comparison pipeline that indexes uploaded documents, highlights differences, and returns source-grounded answers with page references.",
    features: [
      "Document upload",
      "Document comparison",
      "AI-powered question answering",
      "Source-grounded responses",
      "Document analysis",
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "Generative AI", "MongoDB", "React"],
    architectureHighlights: [
      "Section-aware chunking and metadata tagging for accurate citation links",
      "Cross-document diff workflow surfacing clause changes and key extracted entities",
      "Strict grounding prompt constraints refusing unsupported speculation",
    ],
    workflowFlow: [
      "PDF / Doc Upload",
      "Parsing & Indexing",
      "Comparison / Query",
      "Citation Extraction",
      "Verified Answer",
    ],
    featuredInCardSwap: true,
    featuredOrder: 8,
  },
  {
    id: "erp-business-intelligence",
    slug: "erp-business-intelligence-dashboard",
    title: "ERP & Business Intelligence Dashboard",
    subtitle: "Inventory, Operations Reporting & AI Insights",
    category: "CRM & ERP Systems",
    status: "Functional Demonstration",
    approvedForPublic: true,
    mockupVariant: "erp-bi",
    shortDescription:
      "Unified operations and business intelligence workspace bringing together stock tracking, financial summaries, operational KPIs, and AI-assisted anomaly summaries.",
    businessProblem:
      "Mid-sized operators often manage inventory, orders, and performance metrics in disconnected spreadsheets, delaying visibility into stockouts or bottlenecks.",
    proposedSolution:
      "Created a centralized ERP dashboard featuring clean operational tables, low-stock alerts, reporting exports, and AI-generated executive briefings from structured data.",
    features: [
      "Revenue analytics",
      "Inventory management",
      "Business reporting",
      "Operational dashboards",
      "AI-powered business insights",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "FastAPI", "Docker", "Tailwind CSS"],
    architectureHighlights: [
      "Modular data tables for SKUs, warehouse thresholds, and vendor reorder status",
      "Role-aware reporting views and downloadable CSV summaries",
      "AI narrative layer summarizing structured trends without fabricating numbers",
    ],
    workflowFlow: [
      "Operational Events",
      "PostgreSQL Aggregation",
      "KPI & Inventory Views",
      "AI Anomaly Summary",
      "Management Action",
    ],
    featuredOrder: 9,
  },
  {
    id: "resin-atelier",
    slug: "resin-atelier",
    title: "Resin Atelier",
    subtitle: "Client Website & Brand Showcase (Pending Verification)",
    category: "Websites & E-Commerce",
    status: "Pending Owner Review",
    approvedForPublic: false,
    isClientProject: true,
    reviewNotes:
      "Added to portfolio configuration per owner request. Automated URL check for https://resinatelier.in/ timed out during verification, and client project description requires owner approval before public display. Flip approvedForPublic to true and verify liveUrlVerified once live and approved.",
    mockupVariant: "resin-atelier",
    shortDescription:
      "Client project entry configured for owner review prior to public portfolio publication.",
    businessProblem:
      "Awaiting owner-approved client problem statement and scope summary.",
    proposedSolution:
      "Awaiting owner-approved solution description prior to public release.",
    features: [
      "Custom web presence",
      "Brand & catalog presentation",
      "Responsive layout",
    ],
    techStack: ["Web Development", "Responsive UI"],
    architectureHighlights: [
      "Pending owner review and URL availability confirmation",
    ],
    workflowFlow: ["Pending Owner Review"],
    liveUrl: "https://resinatelier.in/",
    liveUrlVerified: false,
    featuredOrder: 10,
  },
];

export function getPublicProjects(): PortfolioProject[] {
  return portfolioProjects
    .filter((p) => p.approvedForPublic)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug && p.approvedForPublic);
}
