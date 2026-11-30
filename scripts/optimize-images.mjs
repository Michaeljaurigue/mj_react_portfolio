// Converts the original images in public/images into small WebP files in public/img.
// Run with: npm run images
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "assets/original-images";
const OUT = "public/img";
const MAX_WIDTH = 1200;

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

await mkdir(OUT, { recursive: true });
// Includes one level of subfolders (e.g. assets/original-images/dogs/ -> public/img/dogs/)
const files = [];
for (const entry of await readdir(SRC, { withFileTypes: true })) {
  if (entry.isDirectory()) {
    for (const f of await readdir(path.join(SRC, entry.name))) if (/\.(jpe?g|png|gif|heic|webp)$/i.test(f)) files.push(path.join(entry.name, f));
  } else if (/\.(jpe?g|png|gif)$/i.test(entry.name)) files.push(entry.name);
}

for (const file of files) {
  const input = path.join(SRC, file);
  const dir = path.dirname(file) === "." ? OUT : path.join(OUT, path.dirname(file));
  await mkdir(dir, { recursive: true });
  const output = path.join(dir, `${slug(path.basename(file))}.webp`);
  const animated = /\.gif$/i.test(file);
  await sharp(input, { animated })
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: animated ? 60 : 72, effort: 5 })
    .toFile(output);
  const [a, b] = await Promise.all([stat(input), stat(output)]);
  console.log(`${file} -> ${path.basename(output)}  ${(a.size / 1024).toFixed(0)}KB -> ${(b.size / 1024).toFixed(0)}KB`);
}
