"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { LinkedInIcon, InstagramIcon } from "./SocialIcons";

const SERVICE_OPTIONS = [
  "Software Development",
  "Website Development",
  "Web Application Development",
  "Mobile App Development",
  "AI Development",
  "Java Development",
  "Database Development",
  ".NET Development",
  "Microsoft BI Development",
  "Salesforce Development",
  "Quality Automation",
  "Cloud & DevOps",
  "Other",
];

const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "To Be Discussed",
];

const TIMELINE_OPTIONS = [
  "Urgent (2–4 weeks)",
  "1–2 Months",
  "3–6 Months",
  "Flexible / Ongoing",
];

export function ContactSection() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    service: SERVICE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    description: "",
    website: "", // Honeypot
  });

  useEffect(() => {
    if (initialService) {
      const match = SERVICE_OPTIONS.find((opt) =>
        initialService.toLowerCase().includes(opt.toLowerCase())
      );
      if (match) {
        setForm((prev) => ({ ...prev, service: match }));
      }
    }
  }, [initialService]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    message: string;
    referenceId?: string;
  } | null>(null);

  const validateClient = () => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim().length < 6) {
      next.phone = "Please enter a valid phone number.";
    }
    if (form.country.trim().length < 2) {
      next.country = "Please enter your country.";
    }
    if (form.description.trim().length < 15) {
      next.description = "Please describe your project (at least 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitResult({
          ok: false,
          message: data.message || "Unable to submit your enquiry. Please try again.",
        });
      } else {
        setSubmitResult({
          ok: true,
          message: data.message,
          referenceId: data.referenceId,
        });
        setErrors({});
        setForm({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          country: "",
          service: SERVICE_OPTIONS[0],
          budget: BUDGET_OPTIONS[1],
          timeline: TIMELINE_OPTIONS[1],
          description: "",
          website: "",
        });
      }
    } catch {
      setSubmitResult({
        ok: false,
        message: "Network error while sending your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl bg-[#080D1B]/90 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#AAB3C5]/50 focus:outline-none focus:border-[#00C8FF]/70 focus:ring-1 focus:ring-[#00C8FF]/40 transition-colors";

  return (
    <section className="relative py-20 sm:py-24 bg-[#050505] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#146EFF]/12 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[460px] h-[460px] rounded-full bg-[#7928CA]/14 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Contact Channels & Interactive Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/12 relative overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00C8FF]">
                  <Sparkles className="w-3.5 h-3.5" />
                  VM Technologies Desk
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </div>

              <svg
                viewBox="0 0 360 110"
                className="w-full h-24 opacity-90 mb-5"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="contact-wave" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#146EFF" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="#00C8FF" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                <path
                  d="M10 55 Q 90 15, 180 55 T 350 55"
                  fill="none"
                  stroke="url(#contact-wave)"
                  strokeWidth="2.2"
                />
                <path
                  d="M10 55 Q 90 95, 180 55 T 350 55"
                  fill="none"
                  stroke="#7928CA"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <circle cx="90" cy="35" r="4" fill="#00C8FF" />
                <circle cx="180" cy="55" r="6" fill="#146EFF" />
                <circle cx="270" cy="75" r="4" fill="#A855F7" />
              </svg>

              {/* Contact Information Placeholders (No invented details) */}
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3 text-[#DCE3ED]">
                  <Mail className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#AAB3C5]">Business Email</p>
                    <p>contact@vmtechnologies.example</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-[#DCE3ED]">
                  <Phone className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#AAB3C5]">Phone</p>
                    <p>Available upon enquiry confirmation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-[#DCE3ED]">
                  <MapPin className="w-4 h-4 text-[#146EFF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#AAB3C5]">Global Delivery</p>
                    <p>Serving startups &amp; enterprises worldwide</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 px-4 py-2 text-xs font-mono text-[#DCE3ED]"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-[#146EFF]" />
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 px-4 py-2 text-xs font-mono text-[#DCE3ED]"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#A855F7]" />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Complete Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-9 border border-white/12"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Full Name <span className="text-[#00C8FF]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={inputClasses}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Email Address <span className="text-[#00C8FF]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClasses}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Phone Number <span className="text-[#00C8FF]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+1 555 000 0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClasses}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Company Name
                  </label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Optional"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="country" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Country <span className="text-[#00C8FF]">*</span>
                  </label>
                  <input
                    id="country"
                    type="text"
                    required
                    placeholder="e.g. United States, India, UK"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className={inputClasses}
                  />
                  {errors.country && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.country}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="service" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Service Required <span className="text-[#00C8FF]">*</span>
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputClasses}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#080D1B]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Project Budget <span className="text-[#00C8FF]">*</span>
                  </label>
                  <select
                    id="budget"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className={inputClasses}
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b} className="bg-[#080D1B]">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="timeline" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                    Project Timeline <span className="text-[#00C8FF]">*</span>
                  </label>
                  <select
                    id="timeline"
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className={inputClasses}
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t} className="bg-[#080D1B]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-mono uppercase tracking-wider text-[#DCE3ED] mb-2">
                  Project Description <span className="text-[#00C8FF]">*</span>
                </label>
                <textarea
                  id="description"
                  rows={4}
                  required
                  placeholder="Tell us about your project goals, features, and target users..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputClasses}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.description}</p>
                )}
              </div>

              {submitResult && (
                <div
                  role="status"
                  className={`rounded-2xl p-4 flex items-start gap-3 border ${
                    submitResult.ok
                      ? "bg-emerald-500/10 border-emerald-400/35 text-emerald-200"
                      : "bg-rose-500/10 border-rose-400/35 text-rose-200"
                  }`}
                >
                  {submitResult.ok ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="text-sm">
                    <p className="font-medium">{submitResult.message}</p>
                    {submitResult.referenceId && (
                      <p className="mt-1 text-xs font-mono text-emerald-300">
                        Reference ID: {submitResult.referenceId}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-[#146EFF] via-[#7928CA] to-[#A855F7] px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_-4px_rgba(20,110,255,0.6)] disabled:opacity-60 transition-all"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    {submitting ? "Submitting..." : "Send Project Enquiry"}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
