import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Services Overview",
  description:
    "Explore all 8 MV Technologies services: Software Development, Website Development, Mobile App Development, AI Development, Database Development, .NET Development, Microsoft BI Development, and Cloud & DevOps.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services Overview"
        title="Full-Spectrum"
        highlight="Software & AI Engineering."
        description="Eight specialized practices designed to architect, build, deploy, and scale modern digital products and enterprise platforms."
      />
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </main>
  );
}
