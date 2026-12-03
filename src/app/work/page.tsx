import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore VM Technologies' demonstration projects and concept architectures across Web Development, Mobile Applications, AI Solutions, Enterprise Software, Automation, and Business Intelligence.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Work & Portfolio"
        title="Demonstration &"
        highlight="Concept Showcases."
        description="Reference architectures and demonstration builds illustrating how VM Technologies approaches web, mobile, AI, BI, and enterprise software."
      />
      <ProjectsSection />
      <CTASection />
    </main>
  );
}
