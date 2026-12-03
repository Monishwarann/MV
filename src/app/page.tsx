import React from "react";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AIShowcaseSection } from "@/components/AIShowcaseSection";
import { MobileShowcaseSection } from "@/components/MobileShowcaseSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CTASection } from "@/components/CTASection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <AIShowcaseSection />
      <MobileShowcaseSection />
      <SolutionsSection />
      <TechStackSection />
      <ProcessSection />
      <ProjectsSection />
      <WhyChooseSection />
      <CTASection />
    </main>
  );
}
