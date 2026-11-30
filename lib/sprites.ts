// Pixel art as text maps: each character is one pixel, "." is transparent.
// Rendered as crisp SVG (see components/Pixel.tsx) or drawn to canvas in the game.

export type SpriteMap = string[];
export type Palette = Record<string, string>;

export const MJ: SpriteMap = [
  "...kkkkk....",
  "..kkkkkkk...",
  "..kssssss...",
  "..sggsggs...",
  "..ssssssss..",
  "...ssskss...",
  "....ssss....",
  "..nnnwwnnn..",
  ".nnnnwwnnnn.",
  ".nnnnwwnnnn.",
  ".snnnwwnnns.",
  ".s.nnnnnn.s.",
  "...pppppp...",
  "...pp..pp...",
  "...pp..pp...",
  "...pp..pp...",
  "..kkk..kkk..",
];
// Second walking frame: legs apart
export const MJ_STEP: SpriteMap = [
  ...MJ.slice(0, 12),
  "...pppppp...",
  "..pp....pp..",
  "..pp....pp..",
  ".pp......pp.",
  ".kkk....kkk.",
];
export const MJ_PALETTE: Palette = {
  k: "#1A1A1A", s: "#D29A68", g: "#EAF3FF", n: "#24357A", w: "#FFFFFF", p: "#2F2F3A",
};

export const SHIBA: SpriteMap = [
  "...........o.o..",
  "..........ooooo.",
  "..........okooo.",
  ".o........ooocck",
  ".oo.......occcc.",
  "..oo....rrrcc...",
  "..ooooooooocc...",
  "...ooooooooocc..",
  "...ooccccccooo..",
  "...oo.oo...oo.oo",
  "...cc.cc...cc.cc",
];
export const SHIBA_STEP: SpriteMap = [
  ...SHIBA.slice(0, 9),
  "..oo...oo.oo..oo",
  "..cc...cc.cc..cc",
];
export const SHIBA_PALETTE: Palette = { o: "#F29A45", c: "#FFF6E6", k: "#1A1A1A", r: "#E4002B" };

export const SQUIRREL: SpriteMap = [
  ".......bb.",
  "......bbbb",
  ".bb...bbbb",
  "bkbb..bbb.",
  "bbbbbbbb..",
  ".bbbbbb...",
  ".bb..bb...",
];
export const SQUIRREL_PALETTE: Palette = { b: "#8B5A3C", k: "#1A1A1A" };

export const BONE: SpriteMap = ["cc....cc", "cccccccc", "cccccccc", "cc....cc"];
export const BONE_PALETTE: Palette = { c: "#FFF6E6" };

export const HEART: SpriteMap = [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."];
export const HEART_PALETTE: Palette = { r: "#FF3B5C" };

export const PIN: SpriteMap = [
  "..oooo..", ".oooooo.", "oonnnnoo", "oonoonoo", "oonoonoo", ".oooooo.", "..oooo..", "...oo...", "...oo...",
];
export const PIN_PALETTE: Palette = { o: "#FF9A3C", n: "#22336E" };

export const CLOUD: SpriteMap = ["...www....", "..wwwwww..", ".wwwwwwwww", "wwwwwwwwww"];
export const SUN: SpriteMap = ["..yyyy..", ".yyyyyy.", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", "yyyyyyyy", ".yyyyyy.", "..yyyy.."];
export const STAR: SpriteMap = ["..r..", "rrrrr", ".rrr.", "rr.rr"];
export const TREE: SpriteMap = ["..gggg..", ".gggggg.", "gggGgggg", "gggggGgg", ".gggggg.", "..gggg..", "...tt...", "...tt..."];
export const TREE_PALETTE: Palette = { g: "#2F7D3B", G: "#4FAF5A", t: "#6B4226" };

/** Turns a sprite map into a list of horizontal runs, so one row of the same color is one rectangle. */
export function toRuns(map: SpriteMap) {
  const runs: { x: number; y: number; w: number; c: string }[] = [];
  map.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === ".") { x++; continue; }
      let end = x;
      while (end < row.length && row[end] === c) end++;
      runs.push({ x, y, w: end - x, c });
      x = end;
    }
  });
  return runs;
}

// ---------- Project page characters ----------
/** MJ the b-boy, holding a handstand freeze (upside down). */
export const BBOY: SpriteMap = [
  "....kk..kk....",
  "....pp..pp....",
  "....pp..pp....",
  ".....pppp.....",
  ".....rrrr.....",
  "....rrrrrr....",
  "...srrrrrrs...",
  "..ss.rrrr.ss..",
  "..s..ssss..s..",
  "..s.sggggs.s..",
  ".ss..ssss..ss.",
  ".....kkkk.....",
];
export const BBOY_PALETTE: Palette = { k: "#1A1A1A", p: "#2F2F3A", r: "#E4002B", s: "#D29A68", g: "#EAF3FF" };

export const BOOMBOX: SpriteMap = [
  "...kkkkkk...",
  "...k....k...",
  "mmmmmmmmmmmm",
  "mkkkmyymkkkm",
  "mkokmmmmkokm",
  "mkkkmmmmkkkm",
  "mmmmmmmmmmmm",
];
export const BOOMBOX_PALETTE: Palette = { k: "#1A1A1A", m: "#C9CED8", o: "#5FF2D0", y: "#FFD25A" };

/** MJ as a very serious philosopher: laurel, toga, book. */
export const PHILOSOPHER: SpriteMap = [
  "...lkkkkl...",
  "..kkkkkkkk..",
  "..kssssssk..",
  "..sggsggs...",
  "..ssssssss..",
  "...ssbbss...",
  "....ssss....",
  "..wwwwwwpp..",
  ".wwwwwwppww.",
  ".wwwwwppwww.",
  ".swwwppwwws.",
  "..wwppwwwoos",
  "..wpwwwwwoo.",
  "..wwwwwwww..",
  "..wwwwwwww..",
  "...ss..ss...",
  "..kkk..kkk..",
];
export const PHILOSOPHER_PALETTE: Palette = {
  l: "#4FAF5A", k: "#1A1A1A", s: "#D29A68", g: "#EAF3FF", b: "#6B4226", w: "#FFF6E6", p: "#7A3A8C", o: "#E0643F",
};

export const TEMPLE: SpriteMap = [
  "......mmmm......",
  "....mmmmmmmm....",
  "..mmmmmmmmmmmm..",
  "mmmmmmmmmmmmmmmm",
  "dddddddddddddddd",
  ".m.m..m..m..m.m.",
  ".m.m..m..m..m.m.",
  ".m.m..m..m..m.m.",
  ".m.m..m..m..m.m.",
  ".m.m..m..m..m.m.",
  "dddddddddddddddd",
  "mmmmmmmmmmmmmmmm",
];
export const TEMPLE_PALETTE: Palette = { m: "#F4F1E8", d: "#B9B3A3" };

/** Dog breeds for the Hall of Good Dogs placeholders (same shape, different coats). */
export const DOG_COATS: { name: string; palette: Palette }[] = [
  { name: "Shiba", palette: { o: "#F29A45", c: "#FFF6E6", k: "#1A1A1A", r: "#E4002B" } },
  { name: "Black Lab", palette: { o: "#2B2B33", c: "#4A4A55", k: "#0B0B10", r: "#41B6E6" } },
  { name: "Golden", palette: { o: "#E8B45A", c: "#F7DFA6", k: "#1A1A1A", r: "#2FB59A" } },
  { name: "Husky", palette: { o: "#7D8696", c: "#FFFFFF", k: "#1A1A1A", r: "#FF7AB0" } },
  { name: "Chocolate Lab", palette: { o: "#7A4A2C", c: "#9A6A4A", k: "#1A1A1A", r: "#FFD25A" } },
  { name: "Frenchie", palette: { o: "#D8C3A5", c: "#F3E8D8", k: "#1A1A1A", r: "#A65BD6" } },
];

// ---------- 8x8 badges (original icons, not brand logos) ----------
const BADGE = (rows: string[]) => rows as SpriteMap;
export const ICONS: Record<string, SpriteMap> = {
  seo: BADGE(["..xxx...", ".x...x..", "x.....x.", "x.....x.", ".x...x..", "..xxxx..", "......xx", ".......x"]),
  web: BADGE(["..x..x..", ".x....x.", "x..xx..x", "x.x..x.x", "x.x..x.x", "x..xx..x", ".x....x.", "..x..x.."]),
  design: BADGE([".....xx.", "....xxxx", "...xxxx.", "..xxxx..", ".xxxx...", "xxxx....", "xx......", "x......."]),
  data: BADGE([".......x", "......xx", "..x...xx", "..x..xxx", "..xx.xxx", "x.xx.xxx", "xxxxxxxx", "xxxxxxxx"]),
  ai: BADGE(["...xx...", ".xxxxxx.", "x......x", "x.x..x.x", "x......x", "x.xxxx.x", ".xxxxxx.", "..x..x.."]),
  social: BADGE(["xxxxxxx.", "x.....x.", "x.x.x.x.", "x.....x.", "xxxxxxx.", ".xx.....", ".x......", "........"]),
  business: BADGE(["..xxxx..", "..x..x..", "xxxxxxxx", "x......x", "xxxxxxxx", "x......x", "x......x", "xxxxxxxx"]),
  medal: BADGE(["x......x", ".x....x.", "..x..x..", "...xx...", "..xxxx..", ".xxyyxx.", ".xxyyxx.", "..xxxx.."]),
  shield: BADGE(["xxxxxxxx", "x......x", "x..yy..x", "x.yyyy.x", "x..yy..x", ".x....x.", "..x..x..", "...xx..."]),
  heart: BADGE([".xx..xx.", "xxxxxxxx", "xxxyyxxx", "xyyyyyyx", "xxxyyxxx", ".xxxxxx.", "..xxxx..", "...xx..."]),
  paw: BADGE([".x....x.", "xx.xx.xx", "...xx...", "........", "..xxxx..", ".xxxxxx.", ".xxxxxx.", "..x..x.."]),
  star: BADGE(["...xx...", "...xx...", "xxxxxxxx", ".xxxxxx.", "..xxxx..", ".xxxxxx.", ".xx..xx.", "x......x"]),
  coffee: BADGE(["..x.x...", ".x.x....", "........", "xxxxxx..", "x....xxx", "x....x.x", "x....xxx", ".xxxx..."]),
  scissors: BADGE(["xx....xx", "xx...xx.", "..x.xx..", "...xx...", "...xx...", "..x..x..", "xx....xx", "xx....xx"]),
};
