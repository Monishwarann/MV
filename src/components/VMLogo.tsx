"use client";

import React from "react";

interface VMLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export function VMLogo({ className = "", size = "md", showText = true }: VMLogoProps) {
  const iconSize = size === "sm" ? 32 : size === "lg" ? 54 : 38;
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_14px_rgba(20,110,255,0.45)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vm-electric" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00C8FF" />
            <stop offset="45%" stopColor="#146EFF" />
            <stop offset="80%" stopColor="#7928CA" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="vm-metal" x1="12" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#DCE3ED" />
            <stop offset="100%" stopColor="#AAB3C5" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill="#080D1B"
          stroke="url(#vm-electric)"
          strokeWidth="1.6"
        />
        {/* Metallic V */}
        <path
          d="M10.5 15L19 33.5L24.5 21.5"
          stroke="url(#vm-electric)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Metallic M */}
        <path
          d="M22.5 33.5V15L29.75 25L37 15V33.5"
          stroke="url(#vm-metal)"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="37" cy="14.5" r="2.2" fill="#00C8FF" />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-space)] font-bold tracking-[0.16em] ${textSize} text-metallic`}
          >
            VM{" "}
            <span className="text-gradient-vm font-semibold tracking-[0.12em]">
              TECHNOLOGIES
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
