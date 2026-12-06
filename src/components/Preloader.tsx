"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MVLogo } from "./MVLogo";

const PARTICLES = [
  { id: 1, x: "14%", y: "22%", size: 3, delay: 0.05, duration: 2.4 },
  { id: 2, x: "82%", y: "18%", size: 2.5, delay: 0.2, duration: 2.8 },
  { id: 3, x: "26%", y: "74%", size: 2.5, delay: 0.15, duration: 2.5 },
  { id: 4, x: "71%", y: "78%", size: 3, delay: 0.3, duration: 2.9 },
  { id: 5, x: "48%", y: "14%", size: 2, delay: 0.1, duration: 2.6 },
  { id: 6, x: "88%", y: "54%", size: 2.5, delay: 0.25, duration: 2.7 },
  { id: 7, x: "10%", y: "52%", size: 2, delay: 0.3, duration: 3.0 },
  { id: 8, x: "62%", y: "31%", size: 2, delay: 0.08, duration: 2.3 },
];

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("MV_intro_seen");
    if (alreadySeen) return;

    const raf = requestAnimationFrame(() => setVisible(true));
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = setTimeout(() => {
      sessionStorage.setItem("MV_intro_seen", "1");
      setVisible(false);
    }, prefersReduced ? 450 : 1950);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("MV_intro_seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: "blur(8px)",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
          aria-label="Loading MV Technologies"
        >
          {/* Blue-purple energy glow */}
          <div
            aria-hidden="true"
            className="absolute w-[540px] h-[540px] rounded-full opacity-40 blur-[130px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(161,161,170,0.35) 55%, transparent 75%)",
            }}
          />

          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 0.85, 0], y: [-6, -24] }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
                className="absolute rounded-full bg-[#FFFFFF] shadow-[0_0_10px_#FFFFFF]"
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.86, rotateX: 25, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative px-8 py-4 overflow-hidden rounded-2xl"
            >
              <MVLogo size="lg" />

              {/* Metallic light sweep */}
              <motion.div
                aria-hidden="true"
                initial={{ x: "-130%" }}
                animate={{ x: "185%" }}
                transition={{ duration: 0.95, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-24 -skew-x-20 bg-gradient-to-r from-transparent via-[#FFFFFF]/45 to-transparent blur-[2px]"
              />
            </motion.div>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 h-[1.5px] w-60 origin-center bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.7 }}
              className="mt-4 text-xs sm:text-sm font-mono tracking-[0.28em] uppercase text-[#E4E4E7] text-center px-4"
            >
              Innovate. Develop. Transform.
            </motion.p>
          </div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 text-[11px] font-mono tracking-widest uppercase text-[#A1A1AA] hover:text-white transition-colors"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
