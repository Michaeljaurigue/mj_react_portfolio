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
