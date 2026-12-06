"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse,
  GraduationCap,
  Landmark,
  Factory,
  Car,
  ShoppingBag,
  Truck,
  Building2,
  Film,
  Server,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { INDUSTRIES } from "@/data/MVData";

const INDUSTRY_ICONS: Record<string, React.ReactNode> = {
  healthcare: <HeartPulse className="w-4 h-4" />,
  education: <GraduationCap className="w-4 h-4" />,
  "banking-finance": <Landmark className="w-4 h-4" />,
  manufacturing: <Factory className="w-4 h-4" />,
  automotive: <Car className="w-4 h-4" />,
  "retail-ecommerce": <ShoppingBag className="w-4 h-4" />,
  logistics: <Truck className="w-4 h-4" />,
  "real-estate": <Building2 className="w-4 h-4" />,
  "media-entertainment": <Film className="w-4 h-4" />,
  "information-technology": <Server className="w-4 h-4" />,
};

export function SolutionsSection() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];

  return (
    <section id="industries" className="relative py-24 sm:py-32 bg-[#0B0B0D] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full bg-[#FFFFFF]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#FFFFFF] mb-3">
              Industries We Serve
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Domain-Engineered{" "}
              <span className="text-gradient-MV">Industry Solutions.</span>
            </h2>
          </motion.div>

          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FFFFFF] hover:text-white transition-colors"
          >
            Explore All 10 Industries
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Industry Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {INDUSTRIES.map((ind) => {
              const isSelected = ind.id === current.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveId(ind.id)}
                  className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-left transition-all border ${isSelected
                      ? "bg-gradient-to-r from-[#FFFFFF]/25 via-[#D4D4D8]/20 to-transparent border-[#FFFFFF]/50 text-white shadow-[0_0_24px_-8px_rgba(255,255,255,0.4)]"
                      : "bg-[#050505]/50 border-white/10 text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isSelected ? "text-[#FFFFFF]" : "text-[#A1A1AA]"}>
                      {INDUSTRY_ICONS[ind.id]}
                    </span>
                    <span className="font-[family-name:var(--font-space)] text-sm font-medium">
                      {ind.name}
                    </span>
                  </div>
                  <ArrowRight
                    className={`hidden lg:block w-4 h-4 transition-transform ${isSelected ? "text-[#FFFFFF] opacity-100" : "opacity-0 -translate-x-2"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Spotlight Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/15 relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-25 blur-[80px]"
                  style={{ backgroundColor: current.accent }}
                />

                <div className="relative z-10">
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FFFFFF]">
                    Industry Blueprint
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-white">
                    {current.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{current.shortDesc}</p>

                  <div className="mt-7 space-y-5">
                    <div className="rounded-2xl bg-[#050505]/70 border border-white/10 p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Industry Challenge</span>
                      </div>
                      <p className="text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
                        {current.challenge}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-gradient-to-br from-[#FFFFFF]/15 to-[#D4D4D8]/15 border border-[#FFFFFF]/25 p-5">
                      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#FFFFFF] mb-2">
                        <Lightbulb className="w-4 h-4" />
                        <span>MV Technologies Solution</span>
                      </div>
                      <p className="text-sm sm:text-base text-white leading-relaxed">
                        {current.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {current.techHighlights.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-[#E4E4E7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/industries"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FFFFFF] hover:text-white"
                    >
                      Learn More
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
