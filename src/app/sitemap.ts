import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/vmData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vmtechnologies.com";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/technologies",
    "/work",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/security-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date("2026-12-01"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
