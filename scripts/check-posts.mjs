// SEO safety check for journal posts. Runs before every build (see "prebuild" in package.json).
// If any post is missing what Google needs, the build stops and Netlify keeps the last good version live.
import { readdir, readFile, access } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const DIR = "content/journal";
const CATEGORIES = ["ideas", "playbook"];
const errors = [];
const warnings = [];
const titles = new Map();

let files = [];
try { files = (await readdir(DIR)).filter((f) => f.endsWith(".md")); } catch { /* no posts yet */ }

for (const file of files) {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(await readFile(path.join(DIR, file), "utf8"));
  const where = `${file}:`;
  if (data.draft) continue;

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`${where} file name must be lowercase-words-with-dashes (it becomes the URL)`);
  if (!data.title) errors.push(`${where} missing "title"`);
  else if (data.title.length > 70) warnings.push(`${where} title is ${data.title.length} characters; Google shows about 60`);
  if (!data.description) errors.push(`${where} missing "description" (the snippet Google shows)`);
  else if (data.description.length < 70 || data.description.length > 165) errors.push(`${where} description should be 70 to 165 characters (now ${data.description.length})`);
  if (!data.date || isNaN(new Date(data.date))) errors.push(`${where} missing or invalid "date" (use YYYY-MM-DD)`);
  if (!CATEGORIES.includes(data.category)) errors.push(`${where} "category" must be one of: ${CATEGORIES.join(", ")}`);
  if (!data.featuredImage) errors.push(`${where} missing "featuredImage" (every post needs one)`);
  else {
    try { await access(path.join("public", data.featuredImage)); }
    catch { errors.push(`${where} featuredImage ${data.featuredImage} not found in /public`); }
  }
  if (!data.featuredAlt || data.featuredAlt.length < 10) errors.push(`${where} missing "featuredAlt" (describe the image for screen readers and Google)`);
  if (/^#\s/m.test(content)) errors.push(`${where} don't use a single "#" heading in the body; the title is already the page's H1. Start sections with "##"`);
  if (content.trim().split(/\s+/).length < 150) warnings.push(`${where} under 150 words; thin posts rarely rank`);
  const key = (data.title || "").toLowerCase();
  if (key && titles.has(key)) errors.push(`${where} same title as ${titles.get(key)}`);
  titles.set(key, file);
}

warnings.forEach((w) => console.warn("  ⚠ " + w));
if (errors.length) {
  console.error("\n✖ Journal SEO check failed:\n" + errors.map((e) => "  • " + e).join("\n") + "\n");
  process.exit(1);
}
console.log(`✓ Journal SEO check passed (${files.length} post${files.length === 1 ? "" : "s"})`);
