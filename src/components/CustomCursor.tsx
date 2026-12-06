"use client";

import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverState, setHoverState] = useState<"default" | "pointer" | "view">("default");
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const initRaf = requestAnimationFrame(() => setEnabled(true));
    document.body.classList.add("custom-cursor-enabled");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const viewEl = target.closest('[data-cursor="view"]');
        const interactiveEl = target.closest("a, button, input, select, textarea, [data-cursor='pointer']");
        if (viewEl) {
          setHoverState("view");
        } else if (interactiveEl) {
          setHoverState("pointer");
        } else {
          setHoverState("default");
        }
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(initRaf);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle cursor-following ambient light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full opacity-25 blur-[90px] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(161,161,170,0.12) 45%, transparent 72%)",
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out flex items-center justify-center ${
          hoverState === "view"
            ? "w-14 h-14 border-white/85 bg-white/10 backdrop-blur-[2px]"
            : hoverState === "pointer"
            ? "w-11 h-11 border-white/75 bg-white/10"
            : "w-8 h-8 border-zinc-400/45"
        } ${isPressed ? "scale-75" : "scale-100"}`}
      >
        {hoverState === "view" && (
          <span className="text-[9px] font-mono tracking-widest text-white uppercase">
            View
          </span>
        )}
      </div>

      {/* Minimal center dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,background-color] duration-150 ${
          hoverState === "pointer"
            ? "w-2 h-2 bg-white shadow-[0_0_12px_#ffffff]"
            : hoverState === "view"
            ? "w-1.5 h-1.5 bg-transparent"
            : "w-1.5 h-1.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
        }`}
      />
    </>
  );
}
