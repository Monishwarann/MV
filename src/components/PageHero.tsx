import React from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
}

export function PageHero({ eyebrow, title, highlight, description }: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 bg-[#050505] overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-digital-grid animate-grid-drift opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[380px] rounded-full bg-[#146EFF]/18 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[420px] h-[340px] rounded-full bg-[#7928CA]/18 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <span className="inline-block text-xs font-mono uppercase tracking-[0.26em] text-[#00C8FF] mb-4">
          {eyebrow}
        </span>
        <h1 className="font-[family-name:var(--font-space)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl leading-[1.08]">
          {title} <span className="text-gradient-vm">{highlight}</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#AAB3C5] leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
