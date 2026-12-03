"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Server,
  Smartphone,
  Database,
  BrainCircuit,
  CloudCog,
  CheckSquare,
  ArrowUpRight,
} from "lucide-react";
import { TECH_CATEGORIES } from "@/data/vmData";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code2 className="w-4 h-4" />,
  backend: <Server className="w-4 h-4" />,
  mobile: <Smartphone className="w-4 h-4" />,
  "ai-ml": <BrainCircuit className="w-4 h-4" />,
  database: <Database className="w-4 h-4" />,
  "cloud-devops": <CloudCog className="w-4 h-4" />,
  testing: <CheckSquare className="w-4 h-4" />,
};

export function TechStackSection() {
  const [activeCatId, setActiveCatId] = useState(TECH_CATEGORIES[0].id);
  const activeCategory =
    TECH_CATEGORIES.find((c) => c.id === activeCatId) ?? TECH_CATEGORIES[0];

  return (
    <section id="technologies" className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 w-[520px] h-[520px] rounded-full bg-[#7928CA]/14 blur-[160px]"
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
            <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
              Technology Ecosystem
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Modern Stack.{" "}
              <span className="text-gradient-vm">Enterprise Depth.</span>
            </h2>
          </motion.div>

          <Link
            href="/technologies"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#00C8FF] hover:text-white shrink-0"
          >
            Full Technology Matrix
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-10">
          {TECH_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCatId(cat.id)}
                className={`relative inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                  isSelected
                    ? "text-white"
                    : "text-[#AAB3C5] hover:text-white bg-white/[0.02] border border-white/10"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="tech-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#146EFF]/40 via-[#7928CA]/40 to-[#A855F7]/30 border border-[#00C8FF]/50 shadow-[0_0_24px_-6px_rgba(0,200,255,0.45)]"
                  />
                )}
                <span className="relative z-10 text-[#00C8FF]">
                  {CATEGORY_ICONS[cat.id]}
                </span>
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/12"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-7 border-b border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8FF]">
                  {activeCategory.label}
                </span>
                <p className="mt-1.5 text-sm sm:text-base text-[#DCE3ED]">
                  {activeCategory.description}
                </p>
              </div>
              <span className="self-start sm:self-center text-xs font-mono px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-[#DCE3ED]">
                {activeCategory.items.length} Technologies
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activeCategory.items.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl bg-[#080D1B]/90 border border-white/10 hover:border-[#00C8FF]/50 p-5 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold text-white border border-white/15"
                      style={{
                        background: `linear-gradient(135deg, ${activeCategory.accent}33, rgba(8,13,27,0.9))`,
                      }}
                    >
                      {tech.name.slice(0, 2).toUpperCase()}
                    </div>
                    <span
                      className="w-2 h-2 rounded-full opacity-65 group-hover:opacity-100"
                      style={{ backgroundColor: activeCategory.accent }}
                    />
                  </div>
                  <h3 className="font-[family-name:var(--font-space)] text-lg font-semibold text-white">
                    {tech.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[#AAB3C5]">
                    {tech.role}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
