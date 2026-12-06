"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/MVData";

export function WhyChooseSection() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 w-[520px] h-[360px] rounded-full bg-[#FFFFFF]/12 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#FFFFFF] mb-3">
            Why Choose MV Technologies
          </span>
          <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your Vision. Our Technology.{" "}
            <span className="text-gradient-MV">Unlimited Possibilities.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between overflow-hidden"
            >
              <div
                className="absolute top-0 inset-x-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                }}
              />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="font-mono text-xs font-bold px-3 py-1 rounded-lg border border-white/10"
                    style={{
                      color: item.accent,
                      backgroundColor: `${item.accent}18`,
                    }}
                  >
                    {item.number}
                  </span>
                  <ShieldCheck className="w-5 h-5 text-[#A1A1AA] group-hover:text-[#FFFFFF] transition-colors" />
                </div>

                <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-white group-hover:text-[#FFFFFF] transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
