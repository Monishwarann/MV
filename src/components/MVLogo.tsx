"use client";

import React from "react";
import Image from "next/image";

interface MVLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function MVLogo({ className = "", size = "md", showText = true }: MVLogoProps) {
  const dimensions =
    size === "sm"
      ? { width: 72, height: 54 }
      : size === "lg"
      ? { width: 220, height: 162 }
      : { width: 68, height: 50 };

  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <Image
        src="/mv-logo.png"
        alt="MV Technologies"
        width={dimensions.width}
        height={dimensions.height}
        priority
        className="shrink-0 object-contain drop-shadow-[0_0_14px_rgba(245,185,66,0.35)]"
      />

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-space)] font-bold tracking-[0.16em] ${textSize} text-metallic`}
          >
            MV{" "}
            <span className="text-gradient-MV font-semibold tracking-[0.12em]">
              TECHNOLOGIES
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
