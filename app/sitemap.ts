import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { POSTS } from "@/lib/posts";
import { CITIES } from "@/lib/cities";

// Required with `output: "export"`: build this file once as a static file.
export const dynamic = "force-static";

const ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/gallery", priority: 0.8, changeFrequency: "weekly" },
  { path: "/reviews", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
  { path: "/service-areas", priority: 0.8, changeFrequency: "monthly" },
  ...AREAS.map((a) => ({ path: `/service-areas/${a.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ...CITIES.map((c) => ({ path: `/concrete-contractor/${c.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
