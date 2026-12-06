"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers, X, CheckCircle2 } from "lucide-react";
import { DEMO_PROJECTS, DemoProject, PORTFOLIO_CATEGORIES } from "@/data/MVData";

function TiltProjectCard({
  project,
  onOpen,
}: {
  project: DemoProject;
  onOpen: (p: DemoProject) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(project)}
      data-cursor="view"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.1s ease-out",
      }}
      className="group relative rounded-3xl glass-panel border border-white/12 hover:border-[#FFFFFF]/45 overflow-hidden cursor-pointer flex flex-col"
    >
      <div className="relative h-56 overflow-hidden bg-[#050505] border-b border-white/10">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 group-hover:scale-105`}
        />
        <div className="relative z-10 h-full p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#FFFFFF]/35 px-3 py-1 text-[10px] font-mono tracking-widest text-[#FFFFFF] uppercase">
              <Layers className="w-3 h-3" />
              {project.label}
            </span>
            <span className="text-[11px] font-mono text-[#E4E4E7] bg-black/50 px-2.5 py-1 rounded-lg border border-white/10">
              {project.category}
            </span>
          </div>

          <div className="rounded-2xl bg-[#0B0B0D]/85 border border-white/15 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
              <span className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
              <span className="w-2 h-2 rounded-full bg-[#A1A1AA]" />
              <span className="ml-2 h-1.5 w-24 rounded-full bg-white/15" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2 h-11 rounded-xl bg-gradient-to-r from-[#FFFFFF]/25 to-[#D4D4D8]/25 border border-white/10 p-2 flex flex-col justify-between">
                <div className="h-1.5 w-16 rounded bg-[#FFFFFF]/60" />
                <div className="h-1.5 w-28 rounded bg-white/20" />
              </div>
              <div className="h-11 rounded-xl bg-white/[0.04] border border-white/10 p-2 flex flex-col justify-between">
                <div className="h-1.5 w-8 rounded bg-[#A1A1AA]/70" />
                <div className="h-2 w-10 rounded bg-white/25" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-white group-hover:text-[#FFFFFF] transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#E4E4E7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-mono text-[#A1A1AA]">{project.industry}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FFFFFF] group-hover:text-white">
            View Project
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof PORTFOLIO_CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<DemoProject | null>(null);

  const visible =
    filter === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-24 sm:py-32 bg-[#0B0B0D] overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#FFFFFF] mb-3">
              Our Work / Portfolio
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Demonstration &amp;{" "}
              <span className="text-gradient-MV">Concept Architectures.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A1A1AA]">
              Sample projects clearly labelled as demonstrations illustrating our
              engineering capabilities across web, mobile, AI, BI, and enterprise
              software.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FFFFFF] hover:text-white shrink-0"
          >
            Full Portfolio View
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-mono tracking-wider transition-all ${active
                    ? "bg-gradient-to-r from-white to-zinc-300 text-black shadow-[0_0_20px_-5px_rgba(255,255,255,0.6)]"
                    : "bg-white/[0.03] border border-white/10 text-[#A1A1AA] hover:text-white"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/12 text-center">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.22em] text-[#A1A1AA] mb-3">
              Case Studies &amp; Live Demos
            </span>
            <h3 className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-white">
              Verified Client Work &amp; Demos Available on Request
            </h3>
            <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-[#A1A1AA]">
              We publish only verified projects with client approval. Reach out
              to schedule a live walkthrough of our software, web, mobile, AI,
              and BI capabilities.
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-white to-zinc-300 px-6 py-3 text-sm font-semibold text-black hover:opacity-95 transition-opacity"
              >
                Request a Demo Walkthrough
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => (
                <TiltProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setSelected}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl glass-panel border border-[#FFFFFF]/35 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#E4E4E7]"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/20 border border-[#FFFFFF]/35 px-3 py-1 text-[10px] font-mono tracking-widest text-[#FFFFFF] uppercase mb-4">
                {selected.label} • {selected.category}
              </span>

              <h3 className="font-[family-name:var(--font-space)] text-2xl sm:text-3xl font-bold text-white">
                {selected.title}
              </h3>

              <p className="mt-4 text-[#E4E4E7] leading-relaxed text-sm sm:text-base">
                {selected.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-3">
                  Architecture Highlights
                </h4>
                <ul className="space-y-2">
                  {selected.architectureNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm text-[#E4E4E7]">
                      <CheckCircle2 className="w-4 h-4 text-[#FFFFFF] mt-0.5 shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.stack.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[#FFFFFF]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex justify-end">
                <Link
                  href="/contact"
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-white to-zinc-300 px-5 py-2.5 text-sm font-semibold text-black"
                >
                  Build a Similar Solution
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
