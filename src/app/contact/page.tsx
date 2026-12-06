import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project with MV Technologies. Share your software, web, mobile, AI, BI, or cloud requirements with our engineering team.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact MV Technologies"
        title="Let's Create Something"
        highlight="Powerful Together."
        description="Share your vision, technical requirements, and timeline. Our engineering team will review your enquiry and respond promptly."
      />
      <Suspense fallback={<div className="py-24 bg-[#050505]" />}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
