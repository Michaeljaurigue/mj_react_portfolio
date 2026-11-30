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
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|gif)$/i.test(f));

for (const file of files) {
  const input = path.join(SRC, file);
  const output = path.join(OUT, `${slug(file)}.webp`);
  const animated = /\.gif$/i.test(file);
  await sharp(input, { animated })
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: animated ? 60 : 72, effort: 5 })
    .toFile(output);
  const [a, b] = await Promise.all([stat(input), stat(output)]);
  console.log(`${file} -> ${path.basename(output)}  ${(a.size / 1024).toFixed(0)}KB -> ${(b.size / 1024).toFixed(0)}KB`);
}
