"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Target, Layers, Sparkles } from "lucide-react";
import { CORE_VALUES } from "@/data/vmData";

const TIMELINE_MILESTONES = [
  {
    id: "foundation",
    label: "01 / Architecture First",
    title: "Engineering built for longevity and scale.",
    body: "We begin every engagement by designing modular system architectures, clean database schemas, and secure API contracts so your platform scales smoothly.",
  },
  {
    id: "intelligence",
    label: "02 / AI-Native Craft",
    title: "Embedding intelligence into everyday workflows.",
    body: "From conversational AI assistants and RAG knowledge engines to predictive ML pipelines, we turn complex data into actionable automation.",
  },
  {
    id: "enterprise",
    label: "03 / Full-Spectrum Delivery",
    title: "12 specialized practices under one roof.",
    body: "Whether you need Next.js web platforms, Flutter mobile apps, Java/.NET enterprise backends, Power BI analytics, Salesforce, or Cloud DevOps—our teams deliver end to end.",
  },
];

export function AboutSection() {
  const [active, setActive] = useState(TIMELINE_MILESTONES[0]);

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#080D1B] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#7928CA]/14 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
            About VM Technologies
          </span>
          <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Turning Vision Into{" "}
            <span className="text-gradient-vm">Digital Reality.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#AAB3C5] leading-relaxed">
            VM Technologies combines engineering expertise, modern software
            architecture, and intelligent technologies to build digital
            solutions that solve real-world business challenges. From enterprise
            software and mobile applications to AI-powered systems, we help
            organizations innovate, scale, and transform.
          </p>
        </motion.div>

        {/* Interactive Visual Timeline + Mission & Vision */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-9 flex flex-col justify-between border border-white/10"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00C8FF] mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Interactive Engineering Philosophy</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-7">
                {TIMELINE_MILESTONES.map((item) => {
                  const selected = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(item)}
                      className={`rounded-xl px-4 py-2 text-xs font-mono tracking-wider transition-all ${
                        selected
                          ? "bg-gradient-to-r from-[#146EFF]/35 to-[#7928CA]/35 text-white border border-[#00C8FF]/50 shadow-[0_0_20px_-5px_rgba(0,200,255,0.4)]"
                          : "bg-white/[0.03] text-[#AAB3C5] border border-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="min-h-[130px]"
              >
                <h3 className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  {active.title}
                </h3>
                <p className="mt-4 text-[#AAB3C5] leading-relaxed text-sm sm:text-base">
                  {active.body}
                </p>
              </motion.div>
            </div>

            {/* Verified Capability Scope Counters (zero fabricated client numbers) */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              <div>
                <p className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-[#00C8FF]">
                  12
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-[#AAB3C5] mt-1">
                  Service Practices
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-[#A855F7]">
                  10
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-[#AAB3C5] mt-1">
                  Industries Served
                </p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-[#DCE3ED]">
                  07
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-[#AAB3C5] mt-1">
                  Delivery Stages
                </p>
              </div>
            </div>
          </motion.div>

          {/* Mission & Vision Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex-1 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 border border-[#146EFF]/25 relative overflow-hidden"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#146EFF]/15 border border-[#00C8FF]/30 flex items-center justify-center mb-5">
                <Target className="w-5 h-5 text-[#00C8FF]" />
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8FF]">
                Mission
              </span>
              <p className="mt-3 font-[family-name:var(--font-space)] text-xl sm:text-2xl font-semibold text-white leading-snug">
                To empower businesses through innovative, reliable, and scalable
                technology solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex-1 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 border border-[#7928CA]/30 relative overflow-hidden"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#7928CA]/20 border border-[#A855F7]/35 flex items-center justify-center mb-5">
                <Compass className="w-5 h-5 text-[#A855F7]" />
              </div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A855F7]">
                Vision
              </span>
              <p className="mt-3 font-[family-name:var(--font-space)] text-xl sm:text-2xl font-semibold text-white leading-snug">
                To become a trusted technology partner delivering intelligent
                digital experiences and next-generation software solutions.
              </p>
            </motion.div>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_VALUES.map((val, idx) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-2xl bg-[#050505]/60 border border-white/10 p-5 hover:border-[#00C8FF]/40 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <Layers className="w-4 h-4 text-[#00C8FF] shrink-0" />
                <h3 className="font-[family-name:var(--font-space)] text-base font-semibold text-white">
                  {val.title}
                </h3>
              </div>
              <p className="text-sm text-[#AAB3C5] leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
