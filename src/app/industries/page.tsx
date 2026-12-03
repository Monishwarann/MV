import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SolutionsSection } from "@/components/SolutionsSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Discover how VM Technologies builds tailored software, AI, and cloud platforms for Healthcare, Education, Banking, Manufacturing, Automotive, Retail, Logistics, Real Estate, Media, and IT.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries We Serve"
        title="Technology Tailored to"
        highlight="Every Sector."
        description="Explore how VM Technologies solves real-world industry challenges across ten core verticals with scalable software, AI, and cloud engineering."
      />
      <SolutionsSection />
      <CTASection />
    </main>
  );
}
