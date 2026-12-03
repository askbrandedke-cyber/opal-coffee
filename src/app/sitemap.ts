import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages: [string, number, "daily" | "weekly" | "monthly"][] = [
    ["", 1, "weekly"], ["/menu", 0.9, "monthly"], ["/offers", 0.9, "daily"], ["/order", 0.8, "monthly"],
    ["/services", 0.8, "monthly"], ["/events", 0.8, "monthly"], ["/gallery", 0.6, "monthly"],
    ["/about", 0.6, "monthly"], ["/contact", 0.7, "monthly"], ["/visit", 0.7, "monthly"],
  ];
  return pages.map(([p, priority, changeFrequency]) => ({ url: `${base}${p}`, changeFrequency, priority }));
}
