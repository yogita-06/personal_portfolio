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
    { label: "Solutions", href: "/#solutions" },
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Process", href: "/#process" },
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
    headline:
      "I Build AI-Powered Systems That Help Businesses Grow, Automate and Scale.",
    description:
      "I help businesses eliminate repetitive tasks, capture more leads and deliver exceptional customer experiences through intelligent AI automation, custom websites and scalable software solutions.",
    primaryCta: "Book a Free Strategy Call",
    secondaryCta: "Explore My Work",
    trustIndicators: [
      "AI-Powered Solutions",
      "Custom Development",
      "Business-Focused Automation",
      "International Client Support",
    ],
  },
  about: {
    headline: "Your AI & Technology Partner for Smarter Business Growth",
    paragraphs: [
      "I am an AI engineer and full-stack developer specializing in intelligent automation, custom software development and AI-powered business solutions.",
      "I combine artificial intelligence with practical software engineering to help businesses simplify operations, improve customer engagement and build scalable digital systems.",
      "My approach focuses on understanding business challenges first and delivering technology that creates measurable value.",
    ],
    techStack: [
      "Python",
      "TypeScript",
      "React",
      "Next.js",
      "FastAPI",
      "Node.js",
      "LangGraph",
      "Generative AI",
      "Supabase",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
      "GitHub",
      "Docker",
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
      title: "Discovery and business analysis",
      summary:
        "We audit your current workflows, customer touchpoints, lead handling, and manual bottlenecks.",
      deliverable:
        "Clear problem map, automation opportunity shortlist, and prioritized scope.",
    },
    {
      step: "02",
      title: "Solution strategy",
      summary:
        "I design the technical architecture, user experience, integrations, and data flow tailored to your business tools.",
      deliverable:
        "System blueprint, integration plan, timeline, and transparent fixed-scope proposal.",
    },
    {
      step: "03",
      title: "Design and development",
      summary:
        "Iterative engineering of your frontend, AI agents, APIs, CRM connections, and admin dashboards with regular checkpoints.",
      deliverable:
        "Staging environment previews, clean source repository, and milestone walkthroughs.",
    },
    {
      step: "04",
      title: "Testing and deployment",
      summary:
        "End-to-end validation of edge cases, form/CRM reliability, responsiveness, SEO, and production security policies.",
      deliverable:
        "Production launch, documentation, team handoff guide, and verified integrations.",
    },
    {
      step: "05",
      title: "Ongoing support and optimization",
      summary:
        "Post-launch monitoring, workflow tuning, conversion refinements, and new capability rollouts as your needs evolve.",
      deliverable:
        "Optional maintenance retainer, performance check-ins, and continuous improvements.",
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
