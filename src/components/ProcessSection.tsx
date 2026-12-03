"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/vmData";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".process-step-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#080D1B] overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-mono uppercase tracking-[0.24em] text-[#00C8FF] mb-3">
            Our Development Process
          </span>
          <h2 className="font-[family-name:var(--font-space)] text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Seven Steps From{" "}
            <span className="text-gradient-vm">Discovery to Support.</span>
          </h2>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/10"
          />

          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#00C8FF] via-[#146EFF] to-[#A855F7] shadow-[0_0_16px_rgba(0,200,255,0.6)]"
          />

          <div className="space-y-8 sm:space-y-10">
            {PROCESS_STEPS.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.step}
                  className={`process-step-card relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#080D1B] border-2 border-[#00C8FF]/80 shadow-[0_0_18px_rgba(0,200,255,0.4)] flex items-center justify-center z-10">
                    <span className="text-xs font-mono font-bold text-[#00C8FF]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div
                    className={`w-full md:w-[calc(50%-2.5rem)] pl-14 md:pl-0 ${
                      isLeft ? "md:pr-6 md:text-right" : "md:pl-6 md:text-left"
                    }`}
                  >
                    <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                      <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A855F7]">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-space)] text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#00C8FF]">
                        {item.summary}
                      </p>
                      <p className="mt-2.5 text-sm text-[#AAB3C5] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
