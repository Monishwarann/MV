"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Bell, MapPin, ShoppingBag, GraduationCap, ArrowUpRight } from "lucide-react";

const MOBILE_PREVIEWS = [
  {
    id: "enterprise",
    label: "Business & Tracking",
    title: "Real-Time Operations Mobile",
    badge: "Flutter • Firebase",
    accent: "#00C8FF",
    icon: <MapPin className="w-4 h-4 text-[#00C8FF]" />,
    cards: [
      { title: "Live Fleet Telemetry", status: "Active • 14 Routes" },
      { title: "Instant Push Alerts", status: "Real-Time Sync" },
      { title: "Offline Checklists", status: "Auto-Sync Enabled" },
    ],
  },
  {
    id: "commerce",
    label: "E-Commerce App",
    title: "Next-Gen Mobile Storefront",
    badge: "React Native • Node.js",
    accent: "#A855F7",
    icon: <ShoppingBag className="w-4 h-4 text-[#A855F7]" />,
    cards: [
      { title: "1-Tap Express Checkout", status: "Apple / Google Pay" },
      { title: "AI Style Discovery", status: "Personalized Feed" },
      { title: "Live Order Tracking", status: "Push Notifications" },
    ],
  },
  {
    id: "education",
    label: "Education App",
    title: "Interactive Learning Companion",
    badge: "Kotlin • Swift • AI",
    accent: "#146EFF",
    icon: <GraduationCap className="w-4 h-4 text-[#146EFF]" />,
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
          {/* Left: Interactive Smartphone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[290px] sm:w-[310px] rounded-[42px] p-3 bg-gradient-to-b from-[#2A3244] via-[#171B25] to-[#080D1B] shadow-[0_30px_80px_-15px_rgba(20,110,255,0.38)] border border-white/15">
              {/* Phone Notch */}
              <div className="mx-auto w-24 h-5 rounded-full bg-[#050505] mb-2 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#146EFF]/70" />
              </div>

              {/* Screen */}
              <div className="rounded-[32px] bg-[#080D1B] border border-white/10 p-5 min-h-[430px] flex flex-col justify-between overflow-hidden relative">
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
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#DCE3ED]">
                        {activeTab.badge}
                      </span>
                      <Bell className="w-4 h-4 text-[#00C8FF]" />
                    </div>

                    <div className="flex items-center gap-2.5 mb-2">
                      {activeTab.icon}
                      <span className="text-xs font-mono text-[#AAB3C5]">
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
                          <p className="text-[11px] font-mono text-[#00C8FF] mt-1">
                            {c.status}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#AAB3C5]">
                  <span>iOS &amp; Android Ready</span>
                  <span className="text-[#00C8FF]">60 FPS Native UI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Copy + Interactive Mode Switcher */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
              <Smartphone className="w-4 h-4" />
              Mobile App Development
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Android, iOS &amp;{" "}
              <span className="text-gradient-vm">Cross-Platform Apps.</span>
            </h2>
            <p className="mt-4 text-base text-[#AAB3C5] leading-relaxed max-w-2xl">
              From business mobility and real-time tracking to e-commerce and
              education apps, we craft fluid mobile experiences powered by
              Flutter, React Native, Kotlin, Swift, and Firebase.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {MOBILE_PREVIEWS.map((tab) => {
                const selected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-mono tracking-wider transition-all ${
                      selected
                        ? "bg-gradient-to-r from-[#146EFF] to-[#7928CA] text-white shadow-[0_0_20px_-4px_rgba(20,110,255,0.55)]"
                        : "glass-panel text-[#AAB3C5] hover:text-white border border-white/10"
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
                <ArrowUpRight className="w-4 h-4 text-[#00C8FF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
