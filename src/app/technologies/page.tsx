import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TechStackSection } from "@/components/TechStackSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Technology Ecosystem",
  description:
    "Explore MV Technologies' full-stack development ecosystem across Frontend, Backend, Mobile, AI & ML, Database, Cloud & DevOps, and Automated Testing.",
};

export default function TechnologiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Technology Ecosystem"
        title="Engineered With"
        highlight="Proven Modern Stacks."
        description="We combine battle-tested enterprise runtimes, modern frontend frameworks, AI APIs, and multi-cloud DevOps tooling."
      />
      <TechStackSection />
      <CTASection />
    </main>
  );
}
