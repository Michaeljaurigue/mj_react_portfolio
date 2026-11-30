import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { CATEGORIES, getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "about/", "mapdrop-digital/", "sparky-steps/", "philosophical-cypher/", "cue-the-humans/", "new-acropolis/",
    "work/", "gallery/", "journal/", "arcade/", "contact/",
    ...Object.keys(CATEGORIES).map((c) => `journal/category/${c}/`),
  ];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}/${p}`, changeFrequency: (p.startsWith("journal") || p === "" ? "weekly" : "monthly") as "weekly" | "monthly", priority: p === "" ? 1 : 0.7 })),
    ...getAllPosts().map((p) => ({ url: `${SITE.url}/journal/${p.slug}/`, lastModified: p.updated ?? p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
