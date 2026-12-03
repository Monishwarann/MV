"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Cpu,
  Globe,
  LayoutGrid,
  Smartphone,
  Bot,
  Coffee,
  Database,
  Code2,
  BarChart3,
  Cloud,
  CheckSquare,
  Workflow,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES } from "@/data/vmData";

const ICON_MAP: Record<string, React.ReactNode> = {
  "software-development": <Cpu className="w-6 h-6 text-[#00C8FF]" />,
  "website-development": <Globe className="w-6 h-6 text-[#146EFF]" />,
  "web-application-development": <LayoutGrid className="w-6 h-6 text-[#A855F7]" />,
  "mobile-app-development": <Smartphone className="w-6 h-6 text-[#00C8FF]" />,
  "ai-development": <Bot className="w-6 h-6 text-[#00C8FF]" />,
  "java-development": <Coffee className="w-6 h-6 text-[#146EFF]" />,
  "database-development": <Database className="w-6 h-6 text-[#A855F7]" />,
  "dotnet-development": <Code2 className="w-6 h-6 text-[#7928CA]" />,
  "microsoft-bi-development": <BarChart3 className="w-6 h-6 text-[#00C8FF]" />,
  "salesforce-development": <Workflow className="w-6 h-6 text-[#146EFF]" />,
  "quality-automation": <CheckSquare className="w-6 h-6 text-[#A855F7]" />,
  "cloud-devops": <Cloud className="w-6 h-6 text-[#00C8FF]" />,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[560px] h-[560px] rounded-full bg-[#146EFF]/12 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
              Complete Services Ecosystem
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              End-to-End Engineering{" "}
              <span className="text-gradient-vm">Services.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#AAB3C5]">
            Twelve specialized software, AI, enterprise, BI, QA, and cloud
            practices—each with a dedicated architecture page.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (idx % 6) * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-3xl glass-panel glass-panel-hover p-6 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {ICON_MAP[service.slug]}
                  </div>
                  <span className="font-mono text-xs text-[#AAB3C5] group-hover:text-[#00C8FF] transition-colors">
                    {service.code}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white group-hover:text-[#00C8FF] transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#AAB3C5] leading-relaxed">
                  {service.shortDesc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#DCE3ED]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center justify-between w-full text-xs font-mono uppercase tracking-wider text-[#00C8FF] hover:text-white transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
