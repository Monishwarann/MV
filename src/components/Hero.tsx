"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Sparkles, Cpu, ShieldCheck } from "lucide-react";
import { HeroScene } from "./HeroScene";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const panel1Ref = useRef<HTMLDivElement>(null);
  const panel2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (panel1Ref.current) {
        gsap.to(panel1Ref.current, {
          y: -14,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (panel2Ref.current) {
        gsap.to(panel2Ref.current, {
          y: 12,
          duration: 4.0,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#050505]"
    >
      {/* Digital Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-digital-grid animate-grid-drift opacity-80"
      />

      {/* Dynamic Blue-Purple Gradient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 w-[620px] h-[620px] rounded-full bg-[#FFFFFF]/20 blur-[155px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[540px] h-[540px] rounded-full bg-[#D4D4D8]/22 blur-[155px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-10 w-[440px] h-[440px] rounded-full bg-[#FFFFFF]/14 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full glass-panel px-4 py-1.5 mb-7 border border-[#FFFFFF]/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFFFFF]" />
              <span className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-[#E4E4E7] uppercase">
                MV TECHNOLOGIES • INNOVATE. DEVELOP. TRANSFORM.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-space)] text-4xl sm:text-5xl lg:text-[3.8rem] xl:text-[4.35rem] font-bold leading-[1.04] tracking-tight text-white"
            >
              Building Tomorrow&apos;s{" "}
              <span className="text-gradient-MV">Technology.</span> Today.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-[#A1A1AA] leading-relaxed"
            >
              At MV Technologies, we engineer powerful digital experiences
              through custom software, intelligent AI solutions, modern
              applications, and next-generation technology.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link href="/services">
                <MagneticButton className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-white via-zinc-200 to-zinc-300 px-7 py-3.5 text-sm sm:text-base font-semibold text-black shadow-[0_0_32px_-4px_rgba(255,255,255,0.65)] transition-shadow hover:shadow-[0_0_44px_-2px_rgba(255,255,255,0.65)]">
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Services
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </MagneticButton>
              </Link>

              <Link href="/contact">
                <MagneticButton className="rounded-xl glass-panel px-7 py-3.5 text-sm sm:text-base font-semibold text-[#E4E4E7] border border-[#E4E4E7]/20 hover:border-[#FFFFFF]/60 hover:bg-white/[0.06] transition-colors">
                  Start Your Project
                </MagneticButton>
              </Link>
            </motion.div>

            {/* Enterprise Signal Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.48 }}
              className="mt-12 pt-7 border-t border-white/10 w-full max-w-xl flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-[#A1A1AA]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFFFFF] animate-pulse" />
                <span>CUSTOM SOFTWARE • AI • MOBILE • CLOUD</span>
              </div>
              <div className="flex items-center gap-2 text-[#A1A1AA]/80">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A1A1AA]" />
                <span>ENTERPRISE-GRADE ENGINEERING</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column — 3D Orbital Rings + MV Logo Inside 3D Space */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <HeroScene />

            <div
              ref={panel1Ref}
              className="hidden sm:block absolute top-6 -left-2 lg:-left-6 glass-panel rounded-2xl p-3.5 border border-[#FFFFFF]/30 shadow-2xl max-w-[240px]"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFFFFF]/40 to-[#D4D4D8]/40 border border-white/15 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-[#FFFFFF]" />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#A1A1AA]">
                  8 Core Practices
                </p>
                <p className="text-xs font-semibold text-white">
                  Full-Stack &amp; AI Ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
