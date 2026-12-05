export interface PricingPackage {
  id: string;
  name: string;
  startingPrice: string;
  numericFrom: number;
  badge?: string;
  description: string;
  idealFor: string;
  features: string[];
  ctaLabel: string;
  preselectedService: string;
  highlighted?: boolean;
}

export interface ServiceRateItem {
  service: string;
  startingPrice: string;
  notes: string;
}

/**
 * Centralized pricing configuration.
 * Adjust starting prices, descriptions, or packages here without touching UI components.
 * Note: All prices are configurable starting baselines; final investment depends on scope.
 */
export const pricingConfig = {
  currencyNote: "USD — Proposed international starting baselines (scope-dependent)",
  packages: [
    {
      id: "website-launch",
      name: "Website Launch",
      startingPrice: "$499",
      numericFrom: 499,
      description:
        "For businesses looking for a professional, conversion-focused online presence.",
      idealFor: "Local service companies, clinics, consultants & growing SMBs",
      features: [
        "Custom responsive Next.js & Tailwind architecture",
        "Conversion-focused copy structure & clear CTAs",
        "Technical SEO metadata, sitemap & fast performance",
        "Validated lead capture form with spam protection",
        "Mobile, tablet & desktop QA prior to launch",
      ],
      ctaLabel: "Request Custom Quote",
      preselectedService: "Website Development",
      highlighted: false,
    },
    {
      id: "ai-automation",
      name: "AI Automation",
      startingPrice: "$999",
      numericFrom: 999,
      badge: "Most Popular",
      description:
        "For businesses looking to automate customer inquiries, lead management and repetitive workflows.",
      idealFor: "Businesses losing leads to slow response times or manual follow-ups",
      features: [
        "Custom AI assistant / chatbot trained on your business knowledge",
        "Automated lead qualification & structured data capture",
        "Appointment scheduling & calendar workflow integration",
        "CRM syncing & automated email/WhatsApp follow-up triggers",
        "Human handoff rules, guardrails & deployment support",
      ],
      ctaLabel: "Request Custom Quote",
      preselectedService: "AI Automation & AI Agents",
      highlighted: true,
    },
    {
      id: "custom-business-solutions",
      name: "Custom Business Solutions",
      startingPrice: "$1,999",
      numericFrom: 1999,
      description:
        "For businesses requiring advanced AI integrations, CRM systems, dashboards or custom software.",
      idealFor: "Multi-workflow operations, SaaS founders, agencies & scaling teams",
      features: [
        "Tailored CRM, ERP, or operational management dashboards",
        "Multi-agent workflows, AI voice receptionists, or document intelligence",
        "Role-based access control & secure database architecture",
        "Third-party API integrations & custom reporting pipelines",
        "Comprehensive documentation & optional maintenance plan",
      ],
      ctaLabel: "Request Custom Quote",
      preselectedService: "Custom ERP & Business Software",
      highlighted: false,
    },
  ] satisfies PricingPackage[],
  serviceStartingRates: [
    {
      service: "Business website",
      startingPrice: "$499",
      notes: "Responsive multi-section or multi-page company site",
    },
    {
      service: "Lead generation website",
      startingPrice: "$699",
      notes: "Conversion funnel, qualification form & CRM webhook",
    },
    {
      service: "E-commerce development",
      startingPrice: "$799",
      notes: "Storefront, catalog, cart, checkout & order workflows",
    },
    {
      service: "AI chatbot",
      startingPrice: "$799",
      notes: "24/7 FAQ, knowledge-grounded chat & lead capture",
    },
    {
      service: "AI front desk automation",
      startingPrice: "$999",
      notes: "Chat + qualification + appointment booking + handoff",
    },
    {
      service: "CRM automation",
      startingPrice: "$1,199",
      notes: "Pipeline sync, automated follow-ups & analytics view",
    },
    {
      service: "AI voice receptionist",
      startingPrice: "$1,499",
      notes: "Inbound call handling, booking, summaries & CRM log",
    },
    {
      service: "Custom ERP / Business software",
      startingPrice: "$1,999",
      notes: "Custom internal ops, inventory & reporting platform",
    },
    {
      service: "Monthly maintenance",
      startingPrice: "$99–$299/mo",
      notes: "Monitoring, updates, tuning & ongoing support",
    },
  ] satisfies ServiceRateItem[],
};
