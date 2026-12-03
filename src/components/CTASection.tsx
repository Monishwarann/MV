"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-28 bg-[#050505] overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[32px] p-[1.5px] animated-gradient-border overflow-hidden shadow-[0_30px_90px_-20px_rgba(20,110,255,0.45)]"
        >
          <div className="relative rounded-[30px] bg-[#080D1B] px-6 py-14 sm:px-12 sm:py-20 text-center overflow-hidden">
            {/* Glowing blue-purple light trails */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#146EFF]/25 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#7928CA]/28 blur-[120px]"
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-4">
                <Sparkles className="w-4 h-4" />
                Ready To Build
              </span>

              <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Have an Idea?{" "}
                <span className="text-gradient-vm">Let&apos;s Make It Happen.</span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#AAB3C5] leading-relaxed">
                Whether you need a custom software platform, a mobile
                application, a modern website, or an AI-powered solution, VM
                Technologies is ready to help you build it.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact">
                  <MagneticButton className="group rounded-xl bg-gradient-to-r from-[#146EFF] via-[#7928CA] to-[#A855F7] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_-4px_rgba(20,110,255,0.65)]">
                    <span className="flex items-center gap-2">
                      Start a Project
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </MagneticButton>
                </Link>

                <Link href="/contact">
                  <MagneticButton className="rounded-xl glass-panel px-7 py-3.5 text-sm sm:text-base font-semibold text-[#DCE3ED] border border-white/15 hover:border-[#00C8FF]/50 transition-colors">
                    Contact Our Team
                  </MagneticButton>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
