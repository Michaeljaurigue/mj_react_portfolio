// Generates the pixel-art scene layers as static SVG files in public/scene/,
// plus PNG share images (Open Graph) in public/og/.
// Keeping the art out of the HTML makes pages tiny and lets browsers cache it.
// Runs automatically before every build (see "prebuild" in package.json).
import { mkdir, writeFile, readFile } from "node:fs/promises";
import sharp from "sharp";

const OUT = "public/scene";
const SW = 2120; // street width in scene units (the screen shows 1440 at a time)
await mkdir(OUT, { recursive: true });
await mkdir("public/og", { recursive: true });
const STORES = JSON.parse(await readFile("lib/stores.json", "utf8"));

const svg = (w, h, body, extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges"${extra}>${body}</svg>`;
const r = (x, y, w, h, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${more}/>`;
const sprite = (map, color, x, y, s) => {
  let out = "";
  map.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      if (row[i] === ".") { i++; continue; }
      let k = i;
      while (k < row.length && row[k] !== ".") k++;
      out += r(x + i * s, y + j * s, (k - i) * s, s, color);
      i = k;
    }
  });
  return out;
};
const windows = (x, w, h, base, color, mod = 5, on = 2) => {
  let out = "";
  for (let yy = base - h + 14; yy < base - 10; yy += 18)
    for (let xx = x + 8; xx < x + w - 10; xx += 16)
      if ((((xx * 7 + yy * 13) % mod) + mod) % mod < on) out += r(xx, yy, 6, 8, color);
  return out;
};
// deterministic pseudo-random so every build is identical
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const SUN = ["..yyyy..", ".yyyyyy.", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", ".yyyyyy.", "..yyyy.."];
const CLOUD = ["...www....", "..wwwwww..", ".wwwwwwwww", "wwwwwwwwww"];
const STAR = ["..r..", "rrrrr", ".rrr.", "rr.rr"];
const layers = {};

// ---------- Sky ----------
{
  const SKY = ["#6C7CF0", "#8A86F2", "#AE8FEA", "#D597D6", "#F2A6B8", "#FFBE9C", "#FFD597", "#FFE6AE"];
  let b = SKY.map((c, i) => r(0, i * 56, SW, 57, c)).join("") + r(0, 440, SW, 460, "#FFE6AE");
  b += r(1206, 62, 180, 180, "#FFF3C4", ' opacity=".25"') + r(1226, 82, 140, 140, "#FFF3C4", ' opacity=".35"') + sprite(SUN, "#FFF8D8", 1236, 92, 15);
  layers.sky = svg(SW, 900, b, ' preserveAspectRatio="none"');
}
// ---------- Clouds ----------
{
  const b = [[80, 110], [380, 70], [640, 140], [1000, 60], [1500, 100], [1820, 80], [2150, 120]].map(([x, y], i) => sprite(CLOUD, i % 2 ? "#FFE9F0" : "#FFF4E8", x, y, 12)).join("");
  layers.clouds = svg(SW + 320, 900, b);
}
// ---------- Far skyline (light, slowest parallax) ----------
{
  const rnd = rng(11);
  let b = "", x = 0;
  while (x < SW + 260) { const w = 80 + ((rnd() * 60) | 0), h = 220 + ((rnd() * 110) | 0); b += r(x, 470 - h, w, h, "#B7A8E6"); x += w - 10; }
  layers.far = svg(SW + 260, 900, b);
}
// ---------- Mid skyline with Willis Tower + Hancock ----------
{
  const rnd = rng(29);
  const cols = ["#6A58B4", "#7462BE"];
  let b = "", x = 0, i = 0;
  while (x < SW + 420) {
    const w = 80 + ((rnd() * 50) | 0), h = 150 + ((rnd() * 100) | 0), c = cols[i++ % 2];
    b += r(x, 470 - h, w, h, c) + windows(x, w, h, 470, "#FFE38A");
    x += w + 10;
  }
  b += r(610, 140, 130, 330, "#56489E") + windows(610, 130, 330, 470, "#FFE38A") + r(635, 80, 80, 60, "#56489E") + r(650, 20, 6, 60, "#56489E") + r(694, 20, 6, 60, "#56489E") + r(650, 16, 6, 6, "#FF4D4D") + r(694, 16, 6, 6, "#FF4D4D");
  b += r(970, 170, 100, 300, "#56489E") + windows(970, 100, 300, 470, "#FFE38A") + r(985, 110, 6, 60, "#56489E") + r(1045, 110, 6, 60, "#56489E");
  // Marina City "corn cobs"
  for (const mx of [1620, 1700]) { b += r(mx, 230, 60, 240, "#56489E"); for (let yy = 240; yy < 460; yy += 12) b += r(mx + 4, yy, 52, 4, "#FFE38A", ' opacity=".7"'); }
  layers.mid = svg(SW + 420, 900, b);
}
// ---------- L track ----------
{
  let b = r(0, 346, SW, 6, "#55506E") + r(0, 352, SW, 22, "#3B3550");
  for (let i = 0; i < SW / 40; i++) b += r(8 + i * 40, 358, 6, 6, "#7B7596");
  for (let i = 0; i <= STORES.length; i++) b += r(14 + i * 280, 374, 16, 46, "#3B3550");
  layers.track = svg(SW, 900, b, ' preserveAspectRatio="none"');
}
// ---------- L train ----------
{
  let b = "";
  for (const cx of [0, 236, 472]) {
    b += r(cx, 0, 228, 58, "#C9CED8") + r(cx, 6, 228, 6, "#E4002B") + r(cx, 46, 228, 6, "#41B6E6");
    for (let w = 0; w < 6; w++) b += r(cx + 14 + w * 36, 18, 24, 20, "#FFE9A8");
  }
  b += r(0, 58, 700, 6, "#2A2638");
  layers.train = svg(700, 64, b);
}
// ---------- Street ----------
{
  let b = r(0, 700, SW, 60, "#C3C0D4");
  for (let i = 0; i < SW / 60; i++) b += r(i * 60, 700, 3, 60, "#A6A3BA");
  b += r(0, 700, SW, 4, "#FFFFFF", ' opacity=".4"') + r(0, 760, SW, 10, "#7D7A92") + r(0, 770, SW, 130, "#3C3A4E");
  for (let i = 0; i < SW / 120; i++) b += r(20 + i * 120, 832, 60, 8, "#FFD25A");
  for (let k = 1; k < STORES.length; k++) {
    const lx = 10 + k * 280;
    b += r(lx - 84, 700, 184, 40, "#FFE6A0", ' opacity=".16"') + r(lx - 54, 700, 124, 40, "#FFE6A0", ' opacity=".22"') + r(lx - 28, 700, 72, 40, "#FFF0C0", ' opacity=".3"');
    b += r(lx, 520, 10, 180, "#2A2638") + r(lx - 10, 508, 30, 14, "#2A2638") + r(lx - 14, 518, 38, 18, "#FFE38A", ' opacity=".45"') + r(lx - 6, 522, 22, 10, "#FFF4C2");
    b += r(lx + 10, 560, 40, 56, "#FFFFFF") + r(lx + 10, 572, 40, 6, "#41B6E6") + r(lx + 10, 598, 40, 6, "#41B6E6") + sprite(STAR, "#E4002B", lx + 22, 580, 3);
  }
  b += sprite(["..rr..", ".rrrr.", "rrrrrr", ".rrrr.", ".rrrr.", ".rrrr."], "#E4002B", SW - 54, 664, 6);
  layers.street = svg(SW, 900, b, ' preserveAspectRatio="none"');
}
for (const [name, content] of Object.entries(layers)) await writeFile(`${OUT}/${name}.svg`, content);

// ---------- Storefronts ----------
const storeSvgs = [];
for (const [i, s] of STORES.entries()) {
  const brick = `<defs><pattern id="b${i}" width="24" height="32" patternUnits="userSpaceOnUse">${r(0, 0, 20, 2, s.trim)}${r(12, 16, 20, 2, s.trim)}${r(-12, 16, 20, 2, s.trim)}</pattern></defs>`;
  let b = brick + r(0, 0, 240, 280, s.body) + r(0, 28, 240, 252, `url(#b${i})`, ' opacity=".55"') + r(0, 0, 240, 12, s.trim) + r(0, 12, 240, 6, "#FFFFFF", ' opacity=".25"');
  b += r(16, 22, 208, 50, s.trim) + r(20, 26, 200, 42, s.neon) + r(24, 30, 192, 34, "#141127");
  for (let a = 0; a < 8; a++) b += r(a * 30, 84, 30, 22, a % 2 ? s.aw2 : s.aw1) + r(a * 30 + 6, 106, 18, 6, a % 2 ? s.aw2 : s.aw1);
  b += r(16, 128, 124, 94, "#141127") + r(22, 134, 112, 82, "#FFDC8A") + r(22, 134, 112, 26, "#FFF2C4", ' opacity=".7"') + r(30, 190, 40, 26, s.trim, ' opacity=".8"') + r(82, 182, 36, 34, s.trim, ' opacity=".8"');
  b += r(156, 128, 68, 152, "#141127") + r(162, 134, 56, 146, s.trim) + r(170, 142, 40, 40, "#FFDC8A") + r(206, 210, 6, 6, "#FFD25A");
  const file = svg(240, 280, b, ' preserveAspectRatio="none"');
  storeSvgs.push(file);
  await writeFile(`${OUT}/store-${i}.svg`, file);
}

// ---------- Title screen ----------
{
  const rnd = rng(7);
  let b = r(0, 0, 1440, 900, "#0B0A1F");
  for (let i = 0; i < 110; i++) { const x = rnd() * 1440, y = rnd() * 560, big = rnd() > 0.86, gold = rnd() > 0.8; b += r(x | 0, y | 0, big ? 6 : 3, big ? 6 : 3, gold ? "#F2C14E" : "#FFF3D6"); }
  b += sprite(SUN, "#FFF3D6", 1180, 70, 12);
  const SK = [[0, 120, 170], [130, 90, 240], [230, 130, 190], [370, 80, 300], [460, 120, 220], [590, 100, 260], [700, 140, 200], [850, 90, 330], [950, 110, 230], [1070, 80, 280], [1160, 130, 210], [1300, 140, 250]];
  for (const [x, w, h] of SK) b += r(x, 900 - h, w, h, "#17143A") + windows(x, w, h, 900, "#F28C38", 6, 1);
  await writeFile(`${OUT}/title.svg`, svg(1440, 900, b, ' preserveAspectRatio="xMidYMax slice"'));
}

// ---------- Share images (1200x630 PNG): the street, cropped ----------
async function streetPng(file, offsetX = 0) {
  const W = 1440, H = 756; // 1200x630 ratio
  const comp = [
    { input: Buffer.from(layers.sky) }, { input: Buffer.from(layers.far) }, { input: Buffer.from(layers.mid) },
    { input: Buffer.from(layers.track) }, { input: Buffer.from(layers.street) },
    ...storeSvgs.map((s, i) => ({ input: Buffer.from(s.replace('preserveAspectRatio="none"', "")), left: 40 + i * 280, top: 420 })),
  ];
  const full = await sharp({ create: { width: SW + 420, height: 900, channels: 4, background: "#6C7CF0" } })
    .composite(comp.map((c) => ({ top: 0, left: 0, ...c }))).png().toBuffer();
  await sharp(full).extract({ left: offsetX, top: 900 - H - 60, width: W, height: H }).resize(1200, 630).png({ compressionLevel: 9, palette: true }).toFile(file);
}
await streetPng("public/og/default.png", 0);
await streetPng("public/og/journal.png", 560);
console.log("scene svgs + share images written");
