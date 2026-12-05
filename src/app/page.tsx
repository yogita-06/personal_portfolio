import type { Metadata } from "next";
import { HomeClient } from "@/components/home/home-client";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Yogita Jha — AI Engineer, Automation Specialist & Full-Stack Developer",
  description:
    "I build AI-powered systems, front-desk automation, AI voice receptionists, CRM pipelines, and custom websites that help international businesses grow, automate, and scale.",
  alternates: {
    canonical: siteConfig.siteUrl,
  },
};

export default function HomePage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <HomeClient />
    </>
  );
}
