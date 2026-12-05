export interface IndustrySolution {
  id: string;
  name: string;
  shortName: string;
  examples: string;
  iconName:
    | "Wrench"
    | "Stethoscope"
    | "Building2"
    | "ShoppingCart"
    | "Sparkles"
    | "Truck"
    | "Briefcase"
    | "GraduationCap";
  challenges: string[];
  aiSolutions: string[];
  potentialBenefits: string[];
  recommendedPackage: string;
}

export const industrySolutions: IndustrySolution[] = [
  {
    id: "home-services",
    name: "Home Services",
    shortName: "Home Services",
    examples: "HVAC, Plumbing, Electrical, Roofing & Contractors",
    iconName: "Wrench",
    challenges: [
      "Missed inbound calls while crews are out on service jobs",
      "Slow response times to quote requests and after-hours emergencies",
      "Manual back-and-forth to collect service address, issue type, and urgency",
    ],
    aiSolutions: [
      "24/7 AI front desk chatbot & voice receptionist for instant inquiry handling",
      "Automated service-area qualification and appointment slot booking",
      "CRM pipeline tracking with automated estimate follow-up sequences",
    ],
    potentialBenefits: [
      "Capture after-hours and overflow inquiries instead of losing them to competitors",
      "Reduce phone tag for dispatchers and business owners",
      "Deliver faster, clearer communication from first inquiry to completed job",
    ],
    recommendedPackage: "AI Automation / Voice Receptionist",
  },
  {
    id: "healthcare-dental",
    name: "Healthcare & Dental Clinics",
    shortName: "Healthcare & Dental",
    examples: "Dental Practices, Private Clinics, Physiotherapy & Aesthetics",
    iconName: "Stethoscope",
    challenges: [
      "Front desk staff overwhelmed by repetitive calls about hours, pricing, and insurance",
      "High patient drop-off when online booking feels slow or confusing",
      "Appointment no-shows caused by inconsistent manual reminders",
    ],
    aiSolutions: [
      "Knowledge-grounded clinic assistant answering common patient FAQs securely",
      "Streamlined online appointment scheduling with automated confirmation reminders",
      "Human handoff workflows for clinical questions requiring staff attention",
    ],
    potentialBenefits: [
      "Free front desk teams to focus on in-clinic patient hospitality",
      "Make booking a consultation effortless outside clinic hours",
      "Help reduce missed appointments through timely automated reminders",
    ],
    recommendedPackage: "AI Front Desk Automation",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    shortName: "Real Estate",
    examples: "Agencies, Brokerages, Property Management & Developers",
    iconName: "Building2",
    challenges: [
      "Portal and website leads going cold when agents are in viewings",
      "Manual qualification of buyer budgets, neighborhoods, and move-in timelines",
      "Disconnected lead spreadsheets across listing agents and campaigns",
    ],
    aiSolutions: [
      "Instant conversational qualification capturing budget, location, and timeline",
      "Automated property viewing booking synced to agent availability",
      "Centralized CRM dashboard with automated nurturing follow-ups",
    ],
    potentialBenefits: [
      "Engage prospective buyers and tenants within seconds of inquiry",
      "Ensure agents spend time with pre-qualified, viewing-ready prospects",
      "Keep listing inquiries organized in one searchable pipeline",
    ],
    recommendedPackage: "CRM & Lead Automation",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    shortName: "E-commerce",
    examples: "D2C Brands, Specialty Retail & Online Storefronts",
    iconName: "ShoppingCart",
    challenges: [
      "Repetitive customer tickets asking about sizing, shipping, and order status",
      "Slow or cluttered storefronts hurting mobile conversion rates",
      "Manual order-management tasks and fragmented product updates",
    ],
    aiSolutions: [
      "Fast, mobile-first Next.js storefronts with streamlined checkout UX",
      "AI shopping & support assistant trained on product catalog and policies",
      "Automated post-purchase notifications and support escalation workflows",
    ],
    potentialBenefits: [
      "Give shoppers instant answers that help them buy with confidence",
      "Reduce repetitive support workload during promotional peaks",
      "Improve storefront speed, clarity, and mobile usability",
    ],
    recommendedPackage: "E-commerce Development + AI Chat",
  },
  {
    id: "beauty-wellness",
    name: "Beauty & Wellness",
    shortName: "Beauty & Wellness",
    examples: "Salons, Med-Spas, Skincare Studios & Fitness Brands",
    iconName: "Sparkles",
    challenges: [
      "Clients messaging via Instagram, WhatsApp, or web outside reception hours",
      "Time-consuming back-and-forth to match treatment types and stylist availability",
      "Empty calendar gaps from late cancellations without quick rebooking",
    ],
    aiSolutions: [
      "Conversational booking assistant guiding clients to the right treatment",
      "WhatsApp & web appointment scheduling with automated reminders",
      "Client retention follow-ups and rebooking prompts",
    ],
    potentialBenefits: [
      "Let clients book treatments smoothly anytime from their phones",
      "Minimize receptionist interruptions during in-person client sessions",
      "Create a polished, modern digital brand impression",
    ],
    recommendedPackage: "Website Launch + Booking Automation",
  },
  {
    id: "logistics-manufacturing",
    name: "Logistics & Manufacturing",
    shortName: "Logistics & Manufacturing",
    examples: "Freight, Warehousing, Supply Chain & Industrial Operators",
    iconName: "Truck",
    challenges: [
      "Manual data entry from PDFs, invoices, purchase orders, and manifests",
      "Inventory and dispatch tracking fragmented across spreadsheets",
      "Delayed operational reporting across shifts, suppliers, or warehouses",
    ],
    aiSolutions: [
      "AI document extraction & comparison pipelines for shipping and vendor docs",
      "Custom ERP dashboards for inventory, orders, and staff workflows",
      "Automated operational alerts and structured reporting summaries",
    ],
    potentialBenefits: [
      "Cut down manual copy-paste errors across back-office workflows",
      "Give managers clearer visibility into stock levels and order status",
      "Standardize internal processes in software tailored to your floor",
    ],
    recommendedPackage: "Custom ERP / Document Automation",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    shortName: "Professional Services",
    examples: "Marketing Agencies, Recruitment Firms, Consultants & Legal/Ops",
    iconName: "Briefcase",
    challenges: [
      "Hours spent reviewing long documents, CVs, proposals, or client briefs",
      "Inconsistent follow-up with inbound leads during delivery sprints",
      "Manual client onboarding and status reporting tasks",
    ],
    aiSolutions: [
      "Source-grounded AI document Q&A, comparison, and research assistants",
      "Automated lead qualification & discovery call booking funnels",
      "Custom client portals and internal workflow automation",
    ],
    potentialBenefits: [
      "Accelerate research, proposal prep, and document review with citations",
      "Maintain consistent pipeline follow-through without extra admin staff",
      "Present an agency-grade digital experience to prospective clients",
    ],
    recommendedPackage: "AI Document & CRM Automation",
  },
  {
    id: "education",
    name: "Education & Training",
    shortName: "Education",
    examples: "Coaching Academies, EdTech, Training Providers & Institutes",
    iconName: "GraduationCap",
    challenges: [
      "Prospective students asking repetitive questions about curriculum, fees, and dates",
      "Manual enrollment intake and counselor scheduling",
      "Course materials locked inside static PDFs without quick searchability",
    ],
    aiSolutions: [
      "24/7 admissions assistant guiding students to suitable programs",
      "Automated counselor booking and enrollment inquiry CRM tracking",
      "Interactive knowledge-base assistants grounded in approved curriculum docs",
    ],
    potentialBenefits: [
      "Help prospective learners get accurate program answers immediately",
      "Streamline admissions intake and follow-up workflows",
      "Support students with fast, source-grounded study tools",
    ],
    recommendedPackage: "AI Chatbot & Booking System",
  },
];
