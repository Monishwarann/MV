import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Services Overview",
  description:
    "Explore all 12 VM Technologies services: Custom Software, Web, Mobile, AI, Java, Database, .NET, Microsoft BI, Salesforce, QA Automation, and Cloud DevOps.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services Overview"
        title="Full-Spectrum"
        highlight="Software & AI Engineering."
        description="Twelve specialized practices designed to architect, build, test, and scale modern digital products and enterprise platforms."
      />
      <ServicesSection />
      <ProcessSection />
      <CTASection />
    </main>
  );
}
