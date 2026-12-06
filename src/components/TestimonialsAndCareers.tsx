"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquareQuote, Star, Sparkles, ArrowUpRight, Users } from "lucide-react";

const TESTIMONIAL_SLOTS = [
  {
    slot: "Client Review Slot 01",
    projectType: "Custom Web Platform",
    note: "Verified client feedback will appear here upon project launch and client sign-off.",
  },
  {
    slot: "Client Review Slot 02",
    projectType: "AI & Intelligence System",
    note: "Verified client feedback will appear here upon project launch and client sign-off.",
  },
  {
    slot: "Client Review Slot 03",
    projectType: "Mobile Application",
    note: "Verified client feedback will appear here upon project launch and client sign-off.",
  },
];

export function TestimonialsAndCareers() {
  return (
    <>
      {/* Client Testimonials (Honest Placeholder State) */}
      <section className="relative py-20 sm:py-24 bg-[#04050a] border-t border-white/5 overflow-hidden">
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-cyan-400 mb-2">
                <MessageSquareQuote className="w-4 h-4" />
                Client Testimonials
              </span>
              <h2 className="font-[family-name:var(--font-space)] text-2xl sm:text-4xl font-bold text-white">
                Partner Voices{" "}
                <span className="text-slate-400 font-normal text-lg sm:text-2xl">
                  (Verified Slots)
                </span>
              </h2>
            </div>
            <span className="self-start md:self-auto text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-400">
              Placeholder • Real Reviews Only Policy
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIAL_SLOTS.map((item, idx) => (
              <motion.div
                key={item.slot}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl border border-dashed border-slate-700/70 bg-white/[0.015] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300/80">
                      {item.slot}
                    </span>
                    <div className="flex items-center gap-0.5 text-slate-600" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed italic">
                    &ldquo;{item.note}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Client Name / Company</span>
                  <span className="text-violet-300/80">{item.projectType}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="relative py-20 bg-[#060913] border-t border-white/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel rounded-3xl p-7 sm:p-10 border border-violet-500/25 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-violet-600/20 blur-[90px]"
            />
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-violet-300 mb-3">
                <Users className="w-4 h-4 text-violet-400" />
                Careers at V M
              </div>
              <h2 className="font-[family-name:var(--font-space)] text-2xl sm:text-4xl font-bold text-white">
                Build the Future With{" "}
                <span className="text-gradient-MV">Us.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                We are always interested in meeting ambitious full-stack
                engineers, AI builders, mobile developers, and product designers
                who care deeply about craft.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Send Open Application
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
