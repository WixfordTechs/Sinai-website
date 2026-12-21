import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { serviceDetails } from "@/lib/service-details";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const routes = ["", "/about", "/services", "/vehicles", "/parts", "/products", "/shipping", "/track", "/contact", "/privacy", "/terms", "/shipping-policy", "/blog", ...posts.map((p) => `/blog/${p.slug}`), ...serviceDetails.map((s) => `/services/${s.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${SITE}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
