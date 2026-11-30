import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "about/", "work/", "gallery/", "journal/", "arcade/", "contact/"];
  return pages.map((p) => ({
    url: `${SITE.url}/${p}`,
    changeFrequency: p === "" || p === "journal/" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
