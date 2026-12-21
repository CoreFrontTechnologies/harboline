import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.publicUrl;
  const staticRoutes = [
    "/",
    "/services/",
    "/industries/",
    "/approach/",
    "/work/",
    "/insights/",
    "/about/",
    "/faqs/",
    "/contact/",
    "/privacy/",
  ];

  const serviceRoutes = SERVICES.map((s) => s.href);
  const insightRoutes = INSIGHTS.map((i) => i.href);

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes].map((route) => ({
    url: base ? `${base}${route}` : route,
    lastModified: new Date("2026-12-21"),
  }));
}
