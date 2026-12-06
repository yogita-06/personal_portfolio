import { faqItems } from "@/config/faq";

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
const rawWhatsapp = cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_URL);
const whatsappNumber = rawWhatsapp
  ? rawWhatsapp.startsWith("http://") || rawWhatsapp.startsWith("https://")
    ? rawWhatsapp
    : `https://wa.me/${rawWhatsapp.replace(/[^\d]/g, "")}`
  : null;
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
  faqs: faqItems.map(({ question, answer }) => ({
    question,
    answer,
  })),
};
