import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Security Policy",
  description: "VM Technologies Application & Data Security Policy.",
};

export default function SecurityPolicyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Legal • VM Technologies"
        title="Security"
        highlight="Policy."
        description="Our commitment to secure software architecture, input validation, data protection, and responsible engineering."
      />
      <section className="py-20 bg-[#080D1B]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-8 text-sm sm:text-base text-[#AAB3C5] leading-relaxed">
          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              1. Secure Engineering Practices
            </h2>
            <p>
              VM Technologies builds applications with defense-in-depth
              principles: strict server-side input validation, rate limiting,
              HTTPS transport encryption, role-based access control, and
              environment-isolated secrets management.
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-7 border border-white/10 space-y-4">
            <h2 className="font-[family-name:var(--font-space)] text-xl font-bold text-white">
              2. Responsible Disclosure
            </h2>
            <p>
              If you believe you have discovered a security vulnerability in any
              VM Technologies property, please report it promptly via our{" "}
              <a href="/contact" className="text-[#00C8FF] underline">
                Contact page
              </a>{" "}
              so our engineering team can investigate and remediate it.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
