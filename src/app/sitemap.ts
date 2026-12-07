export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/riding", 0.95, "weekly"],
    ["/schools", 0.85, "monthly"],
    ["/farm", 0.85, "monthly"],
    ["/visit", 0.7, "monthly"],
    ["/about", 0.6, "monthly"],
    ["/faq", 0.6, "monthly"],
    ["/policies", 0.3, "yearly"],
  ];
  return routes.map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
    images: [`${SITE_URL}${path}/opengraph-image.png`],
  }));
}
