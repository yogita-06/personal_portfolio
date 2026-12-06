"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { WorkflowSection } from "@/components/sections/workflow-section";

const ServicesSection = dynamic(() =>
  import("@/components/sections/services-section").then(
    (m) => m.ServicesSection
  )
);
const TechEcosystemSection = dynamic(() =>
  import("@/components/sections/tech-ecosystem-section").then(
    (m) => m.TechEcosystemSection
  )
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/projects-section").then(
    (m) => m.ProjectsSection
  )
);
const AboutSection = dynamic(() =>
  import("@/components/sections/about-section").then((m) => m.AboutSection)
);
const IndustriesSection = dynamic(() =>
  import("@/components/sections/industries-section").then(
    (m) => m.IndustriesSection
  )
);
const ProcessSection = dynamic(() =>
  import("@/components/sections/process-section").then((m) => m.ProcessSection)
);
const PackagesSection = dynamic(() =>
  import("@/components/sections/packages-section").then(
    (m) => m.PackagesSection
  )
);
const FaqSection = dynamic(() =>
  import("@/components/sections/faq-section").then((m) => m.FaqSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/contact-section").then((m) => m.ContactSection)
);

export function HomeClient() {
  const [selectedService, setSelectedService] = React.useState<
    string | undefined
  >(undefined);

  return (
    <div className="flex min-h-screen flex-col bg-[#050508]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <WorkflowSection />
        <ServicesSection onSelectService={setSelectedService} />
        <TechEcosystemSection />
        <ProjectsSection />
        <AboutSection />
        <IndustriesSection onSelectIndustry={setSelectedService} />
        <ProcessSection />
        <PackagesSection onSelectQuote={setSelectedService} />
        <FaqSection onSelectService={setSelectedService} />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
