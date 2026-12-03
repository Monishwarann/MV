"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BrainCircuit, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AI_CAPABILITIES } from "@/data/vmData";

export function AIShowcaseSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41 + 17) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00045) || 0.0003,
      vy: (((i % 3) - 1) * 0.00045) || -0.0003,
      radius: 2.5 + (i % 3),
      color: i % 2 === 0 ? "#00C8FF" : "#A855F7",
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.05 || n.x > 0.95) n.vx *= -1;
          if (n.y < 0.08 || n.y > 0.92) n.vy *= -1;
        }
      }

      // Draw neural connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w;
          const dy = (nodes[i].y - nodes[j].y) * h;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.45;
            const grad = ctx.createLinearGradient(
              nodes[i].x * w,
              nodes[i].y * h,
              nodes[j].x * w,
              nodes[j].y * h
            );
            grad.addColorStop(0, `rgba(0, 200, 255, ${alpha})`);
            grad.addColorStop(1, `rgba(168, 85, 247, ${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = n.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="relative py-24 sm:py-32 bg-[#080D1B] overflow-hidden border-y border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-[520px] h-[520px] rounded-full bg-[#146EFF]/15 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Banner + Interactive Neural Network Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
              <BrainCircuit className="w-4 h-4" />
              Artificial Intelligence Development
            </span>
            <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Transforming Business With{" "}
              <span className="text-gradient-vm">Artificial Intelligence.</span>
            </h2>
            <p className="mt-5 text-base text-[#AAB3C5] leading-relaxed">
              We develop intelligent AI-powered solutions that automate
              processes, analyze information, improve productivity, and create
              smarter digital experiences.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/services/ai-development"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#146EFF] to-[#7928CA] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_-4px_rgba(20,110,255,0.55)] hover:opacity-95 transition-opacity"
              >
                Explore AI Services
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl glass-panel px-6 py-3 text-sm font-semibold text-[#DCE3ED] border border-white/15 hover:border-[#00C8FF]/50 transition-colors"
              >
                Discuss an AI Project
              </Link>
            </div>
          </motion.div>

          {/* Neural Network Visualization Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative h-[300px] sm:h-[340px] rounded-3xl glass-panel border border-[#00C8FF]/25 overflow-hidden"
          >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
            <div className="relative z-10 h-full p-6 flex flex-col justify-between pointer-events-none">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#00C8FF] bg-[#050505]/70 px-3 py-1 rounded-full border border-[#00C8FF]/30">
                  Neural Pipeline Active
                </span>
                <span className="text-[11px] font-mono text-[#DCE3ED] bg-[#050505]/70 px-3 py-1 rounded-full border border-white/10">
                  LLM • RAG • CV • Voice
                </span>
              </div>
              <div className="rounded-2xl bg-[#050505]/75 backdrop-blur-md border border-white/10 p-4">
                <p className="text-xs font-mono text-[#AAB3C5]">
                  Core AI Stack:
                </p>
                <p className="mt-1 text-xs sm:text-sm font-mono text-white">
                  Python • TensorFlow • PyTorch • OpenAI • Gemini • LangChain • Vector DBs
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 7 AI Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AI_CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="rounded-2xl bg-[#050505]/70 border border-white/10 hover:border-[#00C8FF]/45 p-5 transition-colors"
            >
              <span className="text-xs font-mono text-[#00C8FF]">{cap.number}</span>
              <h3 className="mt-1 font-[family-name:var(--font-space)] text-lg font-semibold text-white">
                {cap.title}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {cap.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#AAB3C5]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A855F7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
