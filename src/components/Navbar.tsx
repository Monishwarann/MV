"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES } from "@/data/vmData";
import { VMLogo } from "./VMLogo";
import { MagneticButton } from "./MagneticButton";

const TOP_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Industries", href: "/industries" },
  { label: "Technologies", href: "/technologies" },
  { label: "Our Work", href: "/work" },
  { label: "Contact Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#00C8FF] via-[#146EFF] to-[#A855F7]"
      />

      <div className="px-4 sm:px-6 lg:px-10 pt-3.5">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl transition-all duration-500 ${
            scrolled
              ? "bg-[#080D1B]/82 backdrop-blur-xl border border-[#DCE3ED]/15 shadow-[0_16px_45px_-15px_rgba(0,0,0,0.85)] py-3 px-5"
              : "bg-transparent border border-transparent py-3.5 px-2 sm:px-4"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="VM Technologies Home" className="shrink-0">
              <VMLogo size="sm" />
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {TOP_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <li
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <Link
                        href={item.href}
                        className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-[#AAB3C5] hover:text-white"
                        }`}
                      >
                        <span className="relative z-10">{item.label}</span>
                        <ChevronDown
                          className={`relative z-10 w-3.5 h-3.5 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180 text-[#00C8FF]" : ""
                          }`}
                        />
                        {isActive && (
                          <motion.span
                            layoutId="nav-active-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 rounded-xl bg-white/[0.07] border border-white/10"
                          />
                        )}
                      </Link>

                      {/* Elegant 12-Service Dropdown */}
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]"
                          >
                            <div className="rounded-3xl glass-panel border border-[#00C8FF]/25 p-5 shadow-2xl">
                              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                                <span className="text-[11px] font-mono uppercase tracking-widest text-[#00C8FF]">
                                  12 Specialized Engineering Practices
                                </span>
                                <Link
                                  href="/services"
                                  className="text-xs font-mono text-[#DCE3ED] hover:text-[#00C8FF]"
                                >
                                  View All Services →
                                </Link>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                {SERVICES.map((svc) => (
                                  <Link
                                    key={svc.slug}
                                    href={`/services/${svc.slug}`}
                                    className="group flex items-center justify-between rounded-xl px-3 py-2 text-xs text-[#DCE3ED] hover:bg-white/[0.06] hover:text-white transition-colors"
                                  >
                                    <span className="flex items-center gap-2">
                                      <span className="font-mono text-[10px] text-[#00C8FF]">
                                        {svc.code}
                                      </span>
                                      <span>{svc.title}</span>
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#00C8FF] transition-opacity" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group relative px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[#AAB3C5] hover:text-white"
                      }`}
                    >
                      <span className="relative z-10">{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-[#00C8FF] via-[#146EFF] to-[#A855F7] transition-transform duration-300 group-hover:scale-x-100"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-white/[0.07] border border-white/10"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <Link href="/contact" className="hidden sm:inline-flex">
                <MagneticButton className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-[#146EFF] via-[#7928CA] to-[#A855F7] p-[1px] text-sm font-semibold text-white shadow-[0_0_24px_-4px_rgba(20,110,255,0.55)]">
                  <span className="relative flex items-center gap-1.5 rounded-[11px] bg-[#080D1B]/90 px-4 py-2 transition-colors duration-300 group-hover:bg-transparent">
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </MagneticButton>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="lg:hidden relative w-10 h-10 rounded-xl glass-panel flex flex-col items-center justify-center gap-1.5"
              >
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-5 h-[1.5px] bg-white rounded-full block"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  className="w-5 h-[1.5px] bg-[#00C8FF] rounded-full block"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-5 h-[1.5px] bg-white rounded-full block"
                />
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto lg:hidden mx-4 mt-2 rounded-2xl glass-panel border border-white/15 p-5 shadow-2xl max-h-[80vh] overflow-y-auto"
          >
            <ul className="space-y-1.5">
              {TOP_LINKS.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <li key={item.href}>
                      <div className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#DCE3ED] hover:bg-white/5">
                        <Link href="/services" className="flex-1">
                          Services
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((p) => !p)}
                          aria-label="Toggle services list"
                          className="p-1 text-[#00C8FF]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <ul className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-1">
                          {SERVICES.map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                href={`/services/${svc.slug}`}
                                className="block py-1.5 text-xs text-[#AAB3C5] hover:text-[#00C8FF]"
                              >
                                {svc.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        pathname === item.href
                          ? "bg-[#146EFF]/20 text-white border border-[#00C8FF]/30"
                          : "text-[#DCE3ED] hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/10">
              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#146EFF] via-[#7928CA] to-[#A855F7] px-4 py-3 text-sm font-semibold text-white"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
