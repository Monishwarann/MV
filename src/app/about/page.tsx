import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VM Technologies—our mission, vision, core values, and engineering philosophy turning vision into digital reality.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About VM Technologies"
        title="Turning Vision Into"
        highlight="Digital Reality."
        description="VM Technologies is a full-service software development and AI engineering partner helping organizations innovate, scale, and transform."
      />
      <AboutSection />
      <WhyChooseSection />
      <ProcessSection />
      <section id="media" className="py-16 bg-[#050505] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8FF]">
                Press &amp; Media
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space)] text-2xl font-bold text-white">
                VM Technologies Brand &amp; Media Enquiries
              </h2>
              <p className="mt-2 text-sm text-[#AAB3C5]">
                For press kits, partnership announcements, or speaking requests,
                reach out directly through our contact desk.
              </p>
            </div>
            <a
              href="/contact"
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#146EFF] to-[#7928CA] px-6 py-3 text-sm font-semibold text-white"
            >
              Media Contact
            </a>
          </div>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
