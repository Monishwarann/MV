"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { SERVICES } from "@/data/vmData";
import { VMLogo } from "./VMLogo";
import { LinkedInIcon, InstagramIcon } from "./SocialIcons";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#050505] pt-16 pb-10 overflow-hidden">
      {/* Subtle animated gradient top border */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[1.5px] animated-gradient-border opacity-75"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Branding Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="VM Technologies Home">
              <VMLogo size="md" />
            </Link>
            <p className="text-sm text-[#AAB3C5] leading-relaxed max-w-sm">
              VM Technologies is a full-service software development and AI
              engineering partner building intelligent, scalable digital
              solutions for modern enterprises.
            </p>
            <p className="text-xs font-mono tracking-[0.2em] text-[#00C8FF] uppercase">
              Innovate. Develop. Transform.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/contact"
                aria-label="Contact VM Technologies"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#00C8FF]/50 flex items-center justify-center text-[#DCE3ED] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </Link>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VM Technologies on LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#146EFF]/50 flex items-center justify-center text-[#DCE3ED] hover:text-white transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="VM Technologies on Instagram"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#A855F7]/50 flex items-center justify-center text-[#DCE3ED] hover:text-white transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#DCE3ED] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AAB3C5]">
              <li>
                <Link href="/about" className="hover:text-[#00C8FF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[#00C8FF] transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#00C8FF] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#00C8FF] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#DCE3ED] mb-4">
              Services
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#AAB3C5]">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-[#00C8FF] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* TECHNOLOGIES & LEGAL */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#DCE3ED] mb-4">
                Technologies
              </h3>
              <ul className="space-y-2 text-sm text-[#AAB3C5]">
                <li>
                  <Link href="/technologies" className="hover:text-[#00C8FF] transition-colors">
                    AI &amp; Machine Learning
                  </Link>
                </li>
                <li>
                  <Link href="/technologies" className="hover:text-[#00C8FF] transition-colors">
                    Web Technologies
                  </Link>
                </li>
                <li>
                  <Link href="/technologies" className="hover:text-[#00C8FF] transition-colors">
                    Mobile Technologies
                  </Link>
                </li>
                <li>
                  <Link href="/technologies" className="hover:text-[#00C8FF] transition-colors">
                    Cloud Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/technologies" className="hover:text-[#00C8FF] transition-colors">
                    Database Technologies
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#DCE3ED] mb-3">
                Legal
              </h3>
              <ul className="grid grid-cols-2 gap-2 text-xs text-[#AAB3C5]">
                <li>
                  <Link href="/terms-of-service" className="hover:text-[#00C8FF]">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/security-policy" className="hover:text-[#00C8FF]">
                    Security Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#00C8FF]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy#cookies" className="hover:text-[#00C8FF]">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link href="/about#media" className="hover:text-[#00C8FF]">
                    Media
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAB3C5]">
          <p>© {year} VM Technologies. All rights reserved.</p>
          <p className="font-mono tracking-wider text-[#DCE3ED]">
            MV TECHNOLOGIES – Innovate. Develop. Transform.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-xl glass-panel px-3.5 py-2 text-xs font-mono text-[#DCE3ED] hover:border-[#00C8FF]/50 hover:text-white transition-colors"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 text-[#00C8FF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
