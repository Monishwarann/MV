import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import { SERVICES } from "@/data/vmData";
import { PageHero } from "@/components/PageHero";
import { AIShowcaseSection } from "@/components/AIShowcaseSection";
import { MobileShowcaseSection } from "@/components/MobileShowcaseSection";
import { CTASection } from "@/components/CTASection";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.longDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <main>
      <PageHero
        eyebrow={`Service ${service.code} • VM Technologies`}
        title={service.title}
        highlight="Solutions."
        description={service.longDesc}
      />

      <section className="py-20 bg-[#080D1B]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00C8FF] hover:text-white mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Capabilities */}
            <div className="lg:col-span-7 glass-panel rounded-3xl p-7 sm:p-9 border border-white/12">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8FF]">
                Core Capabilities
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-white mb-6">
                What We Deliver
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#050505]/70 border border-white/10 p-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C8FF] mt-0.5 shrink-0" />
                    <span className="text-sm text-[#DCE3ED]">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech & Outcomes */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="glass-panel rounded-3xl p-7 border border-white/12">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A855F7] mb-4">
                  <Cpu className="w-4 h-4" />
                  <span>Technologies Used</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/12 text-[#DCE3ED]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-7 border border-[#00C8FF]/25 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#00C8FF]">
                    Business Outcomes
                  </span>
                  <ul className="mt-4 space-y-3">
                    {service.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-sm text-[#DCE3ED]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00C8FF] mt-2 shrink-0" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#146EFF] to-[#7928CA] px-5 py-3 text-sm font-semibold text-white"
                  >
                    Start a {service.title} Project
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.slug === "ai-development" && <AIShowcaseSection />}
      {service.slug === "mobile-app-development" && <MobileShowcaseSection />}

      {/* Related Services */}
      <section className="py-16 bg-[#050505] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-[family-name:var(--font-space)] text-2xl font-bold text-white mb-6">
            Related Engineering Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono text-[#00C8FF]">{rel.code}</span>
                  <h3 className="mt-1 font-[family-name:var(--font-space)] text-lg font-bold text-white group-hover:text-[#00C8FF]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#AAB3C5]">{rel.shortDesc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-mono text-[#00C8FF]">
                  Learn More <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
