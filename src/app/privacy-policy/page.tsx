import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MV Technologies Privacy Policy and Cookie Policy.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal • MV Technologies"
        title="Privacy"
        highlight="Policy."
        description="How MV Technologies handles enquiry information, communication data, and essential website cookies."
      />
      <section className="py-20 bg-[#0B0B0D]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry through our Contact page, we
              collect your name, email address, phone number, company name,
              country, project scope, and description solely to evaluate and
              respond to your request.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              2. How We Use Information
            </h2>
            <p>
              We use submitted information to communicate regarding your
              software, web, mobile, or AI project, prepare technical proposals,
              and maintain service quality. MV Technologies never sells or rents
              personal data to third parties.
            </p>
          </div>

          <div id="cookies" className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              3. Cookie Policy
            </h2>
            <p>
              This website uses minimal session storage (such as remembering
              whether you have already viewed the opening intro animation) to
              ensure smooth navigation without unnecessary repetition.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
