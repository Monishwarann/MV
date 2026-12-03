import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  country?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  description?: string;
  website?: string; // Honeypot field
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple sliding-window rate limiter per IP (max 6 submissions per 10 minutes)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many enquiries sent recently. Please wait a few minutes.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Enquiry received." },
        { status: 200 }
      );
    }

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const company = (body.company ?? "").trim();
    const country = (body.country ?? "").trim();
    const service = (body.service ?? "").trim();
    const budget = (body.budget ?? "").trim();
    const timeline = (body.timeline ?? "").trim();
    const description = (body.description ?? "").trim();

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      errors.fullName = "Please enter your full name (2–120 characters).";
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.length < 6 || phone.length > 30) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (country.length < 2 || country.length > 80) {
      errors.country = "Please enter your country.";
    }
    if (!service) {
      errors.service = "Please select the service required.";
    }
    if (!budget) {
      errors.budget = "Please select a project budget range.";
    }
    if (!timeline) {
      errors.timeline = "Please select a target project timeline.";
    }
    if (description.length < 15 || description.length > 3000) {
      errors.description =
        "Please describe your project in at least 15 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Please fix the highlighted fields.", errors },
        { status: 400 }
      );
    }

    const referenceId = `VM-${Date.now().toString(36).toUpperCase()}`;

    console.info("[VM Technologies Contact Enquiry]", {
      referenceId,
      fullName,
      email,
      phone,
      company: company || "Not specified",
      country,
      service,
      budget,
      timeline,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Thank you! Your project enquiry has been received by VM Technologies.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
