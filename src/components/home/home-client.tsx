"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { InteractiveDemoSection } from "@/components/sections/interactive-demo-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProcessSection } from "@/components/sections/process-section";
import { PackagesSection } from "@/components/sections/packages-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";

export function HomeClient() {
  const [selectedService, setSelectedService] = React.useState<
    string | undefined
  >(undefined);

  return (
    <div className="flex min-h-screen flex-col bg-[#080B12]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <IndustriesSection onSelectIndustry={setSelectedService} />
        <ProjectsSection />
        <InteractiveDemoSection />
        <AboutSection />
        <ProcessSection />
        <PackagesSection onSelectQuote={setSelectedService} />
        <FaqSection />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
