import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VM Technologies Terms of Service.",
};

export default function TermsOfServicePage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal • VM Technologies"
        title="Terms of"
        highlight="Service."
        description="Terms governing the use of the VM Technologies website, demonstration architectures, and project engagements."
      />
      <section className="py-20 bg-[#080D1B]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#AAB3C5] leading-relaxed">
          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              1. Website Content &amp; Demonstration Projects
            </h2>
            <p>
              All service descriptions, technology matrices, and demonstration
              or concept projects presented on this site illustrate VM
              Technologies&apos; engineering capabilities. Specific project
              deliverables, timelines, and pricing are governed exclusively by
              executed Master Service Agreements (MSAs) or Statements of Work
              (SOWs).
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              2. Intellectual Property
            </h2>
            <p>
              The VM Technologies brand name, metallic VM logo, visual assets,
              and website codebase remain the intellectual property of VM
              Technologies unless explicitly transferred under a signed client
              agreement.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
