export interface NavItem {
  label: string;
  href: string;
}

export interface ContactLinkConfig {
  label: string;
  href: string | null;
  configured: boolean;
  displayValue: string;
}

const cleanEnv = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
};

const siteUrl =
  cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://yogitajha.dev";

const emailAddress =
  cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "jhayogita06@gmail.com";
const phoneNumber =
  cleanEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "8200728497";
const linkedinUrl =
  cleanEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL) ??
  "https://www.linkedin.com/in/yogita06/";
const githubUrl =
  cleanEnv(process.env.NEXT_PUBLIC_GITHUB_URL) ?? "https://github.com/yogita-06";
const whatsappNumber = cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_URL);
const bookingUrl =
  cleanEnv(process.env.NEXT_PUBLIC_BOOKING_URL) ??
  "https://calendly.com/jhayogita06/new-meeting";

export const siteConfig = {
  name: "Yogita Jha",
  brandTitle: "Yogita Jha — AI Automation & Full-Stack Software Solutions",
  roleTitle: "AI Engineer, Automation Specialist & Full-Stack Developer",
  tagline:
    "Independent AI solutions partner helping international businesses automate workflows, capture leads, and scale custom software.",
  siteUrl,
  targetRegions: ["USA", "UK", "Canada", "UAE"],
  legal: {
    businessName:
      cleanEnv(process.env.NEXT_PUBLIC_LEGAL_BUSINESS_NAME) ??
      "Yogita Jha — Independent AI & Software Consultancy",
    jurisdiction:
      cleanEnv(process.env.NEXT_PUBLIC_LEGAL_JURISDICTION) ??
      "International Remote Consultancy",
    contactEmail: emailAddress,
    lastUpdated: "December 2026",
  },
  navItems: [
    { label: "Home", href: "/#home" },
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#projects" },
    { label: "Solutions", href: "/#solutions" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  contactLinks: {
    email: {
      label: "Email",
      href: `mailto:${emailAddress}`,
      configured: Boolean(emailAddress),
      displayValue: emailAddress,
    },
    phone: {
      label: "Phone",
      href: `tel:${phoneNumber.replace(/\s+/g, "")}`,
      configured: Boolean(phoneNumber),
      displayValue: phoneNumber,
    },
    linkedin: {
      label: "LinkedIn",
      href: linkedinUrl,
      configured: Boolean(linkedinUrl),
      displayValue: linkedinUrl,
    },
    github: {
      label: "GitHub",
      href: githubUrl,
      configured: Boolean(githubUrl),
      displayValue: githubUrl,
    },
    whatsapp: {
      label: "WhatsApp",
      href: whatsappNumber,
      configured: Boolean(whatsappNumber),
      displayValue: whatsappNumber ?? "Configure NEXT_PUBLIC_WHATSAPP_URL",
    },
    booking: {
      label: "Schedule Call",
      href: bookingUrl,
      configured: Boolean(bookingUrl),
      displayValue: bookingUrl,
    },
  } satisfies Record<string, ContactLinkConfig>,
  hero: {
    eyebrow: "AI ENGINEERING • AUTOMATION • DIGITAL SOLUTIONS",
    headline: "Engineering the Future of Business.",
    rotatingHeadlines: [
      "Intelligent AI Agents",
      "Business Automation",
      "Digital Experiences",
      "Scalable Software",
    ],
    description:
      "I design and develop intelligent systems that help businesses automate operations, capture opportunities and scale through technology.",
    primaryCta: "Let's Build Something",
    secondaryCta: "Explore My Work",
    trustIndicators: [
      "AI-Powered Solutions",
      "Custom Development",
      "Business-Focused Automation",
      "International Client Support",
    ],
  },
  about: {
    headline: "The Engineer Behind the Intelligence.",
    paragraphs: [
      "I am an AI engineer and full-stack developer specializing in intelligent automation, custom software architecture, and AI-powered business systems.",
      "I combine artificial intelligence with practical software engineering to help businesses simplify operations, accelerate response times, and build scalable digital infrastructure.",
      "Every engagement focuses on solving real operational bottlenecks first—delivering clean, maintainable technology tailored to international business teams.",
    ],
    techStack: [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "FastAPI",
      "LangGraph",
      "Supabase",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "GitHub",
      "Gemini",
      "Groq",
    ],
  },
  whyWorkWithMe: [
    {
      title: "Business-first approach",
      description:
        "Every technical decision starts with your operational bottlenecks, customer journey, and commercial objectives—not unnecessary complexity.",
    },
    {
      title: "Customized solutions",
      description:
        "Systems are engineered around your exact workflows, tools, and industry nuances rather than forcing rigid off-the-shelf templates.",
    },
    {
      title: "Direct communication with the developer",
      description:
        "You collaborate directly with the engineer architecting and building your system—no middle layers, account-manager delays, or lost context.",
    },
    {
      title: "Scalable software architecture",
      description:
        "Clean TypeScript, Python, and modular API foundations designed to handle growing lead volume, new integrations, and future capabilities.",
    },
    {
      title: "Transparent development process",
      description:
        "Clear milestones, documented architecture, weekly demos, and honest status reporting from discovery through launch.",
    },
    {
      title: "Flexible project engagement",
      description:
        "Start with a focused Website Launch or single AI workflow, then expand into CRM automation or custom software as your team grows.",
    },
    {
      title: "Security-conscious development",
      description:
        "Environment-isolated credentials, server-side validation, database row-level security, and responsible data handling built in by default.",
    },
    {
      title: "Ongoing support options",
      description:
        "Optional monthly maintenance, prompt refinement, monitoring, and feature iterations after deployment so systems stay reliable.",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Discover",
      summary:
        "Understand the business, requirements and existing challenges.",
      deliverable:
        "Workflow bottleneck map, automation audit, and prioritized technical scope.",
    },
    {
      step: "02",
      title: "Strategize",
      summary:
        "Design the right technology and automation architecture.",
      deliverable:
        "System architecture blueprint, API integration plan, and milestone schedule.",
    },
    {
      step: "03",
      title: "Build",
      summary:
        "Develop the solution with scalable, maintainable software.",
      deliverable:
        "Production-grade TypeScript, Python, AI agent pipelines, and interactive previews.",
    },
    {
      step: "04",
      title: "Validate",
      summary:
        "Test functionality, performance, usability and security.",
      deliverable:
        "Responsive QA, validation checks, security policies, and staging walkthroughs.",
    },
    {
      step: "05",
      title: "Launch & Scale",
      summary:
        "Deploy, monitor and continuously improve the solution.",
      deliverable:
        "Live deployment, documentation, team handoff, and optional ongoing optimization.",
    },
  ],
  faqs: [
    {
      question: "What businesses can benefit from AI automation?",
      answer:
        "Service businesses, clinics, agencies, real estate teams, e-commerce brands, and logistics operators see strong value whenever staff spend hours answering repetitive inquiries, qualifying leads, scheduling appointments, or copying data between tools.",
    },
    {
      question: "How much does an AI automation project cost?",
      answer:
        "Focused projects typically start at $499 for conversion websites, $799 for AI chatbots, $999 for front desk automation, and $1,999+ for custom ERP or multi-system software. Final pricing depends on integration complexity, data volume, and custom requirements—all quotes are confirmed transparently before work begins.",
    },
    {
      question: "How long does development take?",
      answer:
        "A high-converting website or focused chatbot usually takes 1–3 weeks. Multi-step CRM automations, voice receptionists, or custom dashboards generally take 3–6 weeks depending on third-party API access and review turnaround.",
    },
    {
      question: "Can AI integrate with existing business software?",
      answer:
        "Yes. Most workflows are built to connect with tools you already use—such as HubSpot, Supabase, PostgreSQL, Google Calendar, WhatsApp Business APIs, Stripe, or custom REST/webhook endpoints—so your team does not have to replace everything at once.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes. I work remotely with business owners, founders, and agencies across the USA, UK, Canada, UAE, and globally, with async-friendly updates and overlapping consultation hours for live strategy calls.",
    },
    {
      question: "Do you provide maintenance and support?",
      answer:
        "Yes. Every engagement includes a post-launch handoff window, and optional monthly support plans (starting from $99–$299/month depending on scope) cover monitoring, dependency updates, workflow adjustments, and incremental enhancements.",
    },
    {
      question: "Can I request a customized solution?",
      answer:
        "Absolutely. The listed packages serve as clear starting baselines. During your strategy call, we can scope a tailored system combining web development, AI agents, document intelligence, and internal dashboards.",
    },
    {
      question: "How do we get started?",
      answer:
        "Submit the consultation form below with your business goals, service interest, and timeline. I review every inquiry personally and follow up to schedule a focused 20–30 minute strategy call to map out practical next steps.",
    },
  ],
};
