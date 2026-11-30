// Journal posts live as Markdown files in content/journal/.
// Each file's front matter holds the SEO fields; scripts/check-posts.mjs blocks the build if any are missing.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export const CATEGORIES = {
  ideas: { label: "Ideas", text: "Philosophy, applied wisdom, and what I'm learning about being human." },
  playbook: { label: "Playbook", text: "Local marketing, SEO, websites, AI and running a small business." },
} as const;
export type Category = keyof typeof CATEGORIES;

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: Category;
  tags: string[];
  featuredImage: string;
  featuredAlt: string;
  readingMinutes: number;
  html: string;
};

const DIR = path.join(process.cwd(), "content/journal");

function load(file: string): Post & { draft: boolean } {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const words = content.trim().split(/\s+/).length;
  return {
    slug: file.replace(/\.md$/, ""),
    title: data.title,
    description: data.description,
    date: new Date(data.date).toISOString(),
    updated: data.updated ? new Date(data.updated).toISOString() : undefined,
    category: data.category,
    tags: data.tags ?? [],
    featuredImage: data.featuredImage,
    featuredAlt: data.featuredAlt,
    draft: Boolean(data.draft),
    readingMinutes: Math.max(1, Math.round(words / 230)),
    html: marked.parse(content, { async: false }) as string,
  };
}

/** Published posts, newest first. Drafts (draft: true) are skipped. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return getAllPosts().find((p) => p.slug === slug);
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
