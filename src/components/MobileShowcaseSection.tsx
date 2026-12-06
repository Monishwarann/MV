"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Bell, MapPin, ShoppingBag, GraduationCap, ArrowUpRight } from "lucide-react";

const MOBILE_PREVIEWS = [

  {
    id: "commerce",
    label: "E-Commerce App",
    title: "Next-Gen Mobile Storefront",
    badge: "React Native • Node.js",
    accent: "#A1A1AA",
    icon: <ShoppingBag className="w-4 h-4 text-[#A1A1AA]" />,
    cards: [
      { title: "1-Tap Express Checkout", status: "Google Pay & UPI" },
      { title: "AI Style Discovery", status: "Personalized Feed" },
      { title: "Live Order Tracking", status: "Push Notifications" },
    ],
  },
  {
    id: "education",
    label: "Education App",
    title: "Interactive Learning Companion",
    badge: "Kotlin • Jetpack • AI",
    accent: "#FFFFFF",
    icon: <GraduationCap className="w-4 h-4 text-[#FFFFFF]" />,
    cards: [
      { title: "Adaptive Course Modules", status: "Offline Download" },
      { title: "AI Study Assistant", status: "Instant Q&A" },
      { title: "Progress Analytics", status: "Parent & Student Sync" },
    ],
  },
];

export function MobileShowcaseSection() {
  const [activeTab, setActiveTab] = useState(MOBILE_PREVIEWS[0]);

  return (
    <section className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Android Flagship Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[285px] sm:w-[305px] rounded-[32px] p-2.5 bg-gradient-to-b from-[#27272A] via-[#141417] to-[#09090B] shadow-[0_30px_80px_-15px_rgba(255,255,255,0.16)] border border-white/20">
              {/* Android Side Hardware Buttons (Volume + Power) */}
              <div
                aria-hidden="true"
                className="absolute -right-[4px] top-24 w-[3px] h-14 rounded-r bg-zinc-500/70"
              />
              <div
                aria-hidden="true"
                className="absolute -right-[4px] top-42 w-[3px] h-9 rounded-r bg-zinc-400/80"
              />

              {/* Android Edge-to-Edge Screen */}
              <div className="rounded-[24px] bg-[#0B0B0D] border border-white/10 p-5 min-h-[450px] flex flex-col justify-between overflow-hidden relative">
                {/* Centered Android Punch-Hole Camera */}
                <div className="mx-auto w-3 h-3 rounded-full bg-[#050505] border border-white/25 mb-3 flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-zinc-400/70" />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full opacity-30 blur-2xl"
                  style={{ backgroundColor: activeTab.accent }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#E4E4E7]">
                        {activeTab.badge}
                      </span>
                      <Bell className="w-4 h-4 text-[#FFFFFF]" />
                    </div>

                    <div className="flex items-center gap-2.5 mb-2">
                      {activeTab.icon}
                      <span className="text-xs font-mono text-[#A1A1AA]">
                        {activeTab.label}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white leading-snug mb-5">
                      {activeTab.title}
                    </h3>

                    <div className="space-y-3">
                      {activeTab.cards.map((c) => (
                        <div
                          key={c.title}
                          className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5"
                        >
                          <p className="text-xs font-semibold text-white">
                            {c.title}
                          </p>
                          <p className="text-[11px] font-mono text-[#FFFFFF] mt-1">
                            {c.status}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA]">
                    <span>Android Native Ready</span>
                    <span className="text-[#FFFFFF]">120 Hz Fluid UI</span>
                  </div>
                  {/* Android Gesture Navigation Pill */}
                  <div className="mx-auto w-20 h-1 rounded-full bg-white/30" />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy + Interactive Mode Switcher */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#FFFFFF] mb-3">
              <Smartphone className="w-4 h-4" />
              Mobile App Development
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Android &amp;{" "}
              <span className="text-gradient-MV">Cross-Platform Apps.</span>
            </h2>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
              From business mobility and real-time tracking to e-commerce and
              education apps, we craft fluid Android mobile experiences powered by
              Flutter, React Native, Kotlin, Jetpack Compose, and Firebase.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {MOBILE_PREVIEWS.map((tab) => {
                const selected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-mono tracking-wider transition-all ${selected
                      ? "bg-gradient-to-r from-white to-zinc-300 text-black shadow-[0_0_20px_-4px_rgba(255,255,255,0.55)]"
                      : "glass-panel text-[#A1A1AA] hover:text-white border border-white/10"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/services/mobile-app-development"
                className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Explore Mobile Development
                <ArrowUpRight className="w-4 h-4 text-[#FFFFFF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
