import type { MetadataRoute } from "next";
import { events } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "https://chaitanya-spandana.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/initiatives",
    "/projects",
    "/impact",
    "/events",
    "/gallery",
    "/team",
    "/voice-of-hyderabad",
    "/surveys",
    "/recruitment",
    "/alumni",
    "/contact",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = events.map((ev) => ({
    url: `${base}/projects/${ev.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
