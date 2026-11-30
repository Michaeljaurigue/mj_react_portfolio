"use client";

import { useEffect, useRef } from "react";
import {
  BONE, BONE_PALETTE, CLOUD, HEART, HEART_PALETTE, SHIBA, SHIBA_PALETTE, SHIBA_STEP,
  SQUIRREL, SQUIRREL_PALETTE, TREE, TREE_PALETTE, type Palette, type SpriteMap,
} from "@/lib/sprites";

// Sparky Walk: an endless runner. Jump over squirrels, grab treats, keep your hearts.
const W = 640;
const H = 360;
const GROUND = 300;
const GRAVITY = 1800;
const JUMP = -640;
const HS_KEY = "mj-sparky-walk-hi";

type Thing = { x: number; y: number; w: number; h: number; kind: "squirrel" | "bone"; hit?: boolean };

function sprite(map: SpriteMap, pal: Palette, scale: number) {
  const c = document.createElement("canvas");
  c.width = map[0].length * scale;
  c.height = map.length * scale;
  const g = c.getContext("2d")!;
  map.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === ".") return;
    g.fillStyle = pal[ch];
    g.fillRect(x * scale, y * scale, scale, scale);
  }));
  return c;
}

export default function SparkyWalk() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    ctx.imageSmoothingEnabled = false;
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-pixel").trim() || "monospace";

    const img = {
      dogA: sprite(SHIBA, SHIBA_PALETTE, 3),
      dogB: sprite(SHIBA_STEP, SHIBA_PALETTE, 3),
      squirrel: sprite(SQUIRREL, SQUIRREL_PALETTE, 3),
      bone: sprite(BONE, BONE_PALETTE, 3),
      heart: sprite(HEART, HEART_PALETTE, 3),
      tree: sprite(TREE, TREE_PALETTE, 6),
      cloud: sprite(CLOUD, { w: "#FFFFFF" }, 6),
    };

    let hi = 0;
    try { hi = Number(localStorage.getItem(HS_KEY)) || 0; } catch {}

    const s = {
      mode: "ready" as "ready" | "playing" | "paused" | "over",
      y: GROUND - img.dogA.height, vy: 0, onGround: true,
      speed: 240, dist: 0, score: 0, treats: 0, lives: 3, invuln: 0,
      things: [] as Thing[], spawnIn: 1.2, boneIn: 0.8, t: 0, popups: [] as { x: number; y: number; life: number }[],
    };

    const reset = () => Object.assign(s, {
      mode: "playing", y: GROUND - img.dogA.height, vy: 0, onGround: true, speed: 240, dist: 0, score: 0,
      treats: 0, lives: 3, invuln: 0, things: [], spawnIn: 1.2, boneIn: 0.8, popups: [],
    });

    const jump = () => {
      if (s.mode === "ready" || s.mode === "over") { reset(); return; }
      if (s.mode === "paused") { s.mode = "playing"; return; }
      if (s.onGround) { s.vy = JUMP; s.onGround = false; }
    };

    const onKey = (e: KeyboardEvent) => {
      const a = document.activeElement;
      if (a && a !== canvas && a !== document.body) return; // don't steal keys from links or forms
      if (["Space", "ArrowUp", "KeyW"].includes(e.code)) { e.preventDefault(); jump(); }
      if (e.code === "KeyP" || e.code === "Escape") s.mode = s.mode === "playing" ? "paused" : s.mode === "paused" ? "playing" : s.mode;
    };
    const onPointer = (e: PointerEvent) => { e.preventDefault(); canvas.focus(); jump(); };
    const onHide = () => { if (document.hidden && s.mode === "playing") s.mode = "paused"; };

    const DOG_X = 90;
    let last = 0;
    let raf = 0;

    const update = (dt: number) => {
      s.t += dt;
      if (s.mode !== "playing") return;
      s.speed = Math.min(520, 240 + s.dist / 40);
      s.dist += s.speed * dt;
      s.score = Math.floor(s.dist / 10) + s.treats * 10;
      s.vy += GRAVITY * dt;
      s.y += s.vy * dt;
      const floor = GROUND - img.dogA.height;
      if (s.y >= floor) { s.y = floor; s.vy = 0; s.onGround = true; }
      s.invuln = Math.max(0, s.invuln - dt);

      s.spawnIn -= dt;
      if (s.spawnIn <= 0) {
        s.things.push({ kind: "squirrel", x: W + 20, y: GROUND - img.squirrel.height, w: img.squirrel.width, h: img.squirrel.height });
        s.spawnIn = 0.9 + Math.random() * 1.3 - Math.min(0.5, s.dist / 20000);
      }
      s.boneIn -= dt;
      if (s.boneIn <= 0) {
        s.things.push({ kind: "bone", x: W + 20, y: GROUND - 90 - Math.random() * 60, w: img.bone.width, h: img.bone.height });
        s.boneIn = 0.7 + Math.random() * 1.2;
      }
      const dog = { x: DOG_X + 6, y: s.y + 6, w: img.dogA.width - 12, h: img.dogA.height - 8 };
      for (const t of s.things) {
        t.x -= s.speed * dt;
        if (t.hit) continue;
        const overlap = dog.x < t.x + t.w && dog.x + dog.w > t.x && dog.y < t.y + t.h && dog.y + dog.h > t.y;
        if (!overlap) continue;
        if (t.kind === "bone") { t.hit = true; s.treats++; s.popups.push({ x: t.x, y: t.y, life: 0.8 }); }
        else if (s.invuln === 0) {
          t.hit = true; s.lives--; s.invuln = 1.2;
          if (s.lives <= 0) {
            s.mode = "over";
            if (s.score > hi) { hi = s.score; try { localStorage.setItem(HS_KEY, String(hi)); } catch {} }
          }
        }
      }
      s.things = s.things.filter((t) => t.x > -60 && !(t.kind === "bone" && t.hit));
      s.popups.forEach((p) => { p.life -= dt; p.y -= 40 * dt; });
      s.popups = s.popups.filter((p) => p.life > 0);
    };

    const text = (str: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "left") => {
      ctx.font = `${size}px ${font}`;
      ctx.textAlign = align;
      ctx.fillStyle = "#141127";
      ctx.fillText(str, x + 2, y + 2);
      ctx.fillStyle = color;
      ctx.fillText(str, x, y);
    };

    const draw = () => {
      const off = s.dist;
      // sky + clouds
      ctx.fillStyle = "#8FD3F0"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#7CC6EA"; ctx.fillRect(0, 0, W, 90);
      [[60, 40], [300, 24], [520, 56]].forEach(([x, y]) => ctx.drawImage(img.cloud, ((x - off * 0.05) % (W + 80) + W + 80) % (W + 80) - 60, y));
      // far skyline (slow parallax)
      ctx.fillStyle = "#9BB7D4";
      for (let i = 0; i < 14; i++) {
        const bw = 40 + ((i * 37) % 30), bh = 70 + ((i * 53) % 90);
        const x = ((i * 56 - off * 0.15) % (14 * 56) + 14 * 56) % (14 * 56) - 56;
        ctx.fillRect(x, 250 - bh, bw, bh);
      }
      // hill, trees, grass, path
      ctx.fillStyle = "#6BBF59"; ctx.fillRect(0, 230, W, 50);
      for (let i = 0; i < 4; i++) {
        const x = ((i * 190 - off * 0.45) % 760 + 760) % 760 - 60;
        ctx.drawImage(img.tree, x, 200);
      }
      ctx.fillStyle = "#4E9A43"; ctx.fillRect(0, 280, W, 20);
      ctx.fillStyle = "#C9A16B"; ctx.fillRect(0, GROUND, W, H - GROUND);
      ctx.fillStyle = "#B08A58";
      for (let x = -((off) % 32); x < W; x += 32) ctx.fillRect(x, GROUND, 16, 5);

      // things
      for (const t of s.things) {
        if (t.kind === "bone") ctx.drawImage(img.bone, t.x, t.y + Math.sin(s.t * 6 + t.x) * 3);
        else { ctx.globalAlpha = t.hit ? 0.4 : 1; ctx.drawImage(img.squirrel, t.x, t.y); ctx.globalAlpha = 1; }
      }
      // dog (blinks while invulnerable)
      if (!(s.invuln > 0 && Math.floor(s.t * 12) % 2)) {
        const frame = s.onGround && s.mode === "playing" && Math.floor(s.t * 10) % 2 ? img.dogB : img.dogA;
        ctx.drawImage(frame, DOG_X, s.y);
      }
      s.popups.forEach((p) => text("+10", p.x, p.y, 10, "#FFD25A"));

      // HUD
      ctx.fillStyle = "rgba(20,17,39,.85)"; ctx.fillRect(10, 10, 260, 48);
      text(`SCORE ${String(s.score).padStart(6, "0")}`, 20, 30, 11, "#FFF6E6");
      text(`TREATS x${s.treats}`, 20, 48, 9, "#FFD25A");
      for (let i = 0; i < 3; i++) { ctx.globalAlpha = i < s.lives ? 1 : 0.2; ctx.drawImage(img.heart, 196 + i * 24, 22); }
      ctx.globalAlpha = 1;
      text(`HI ${String(hi).padStart(6, "0")}`, W - 16, 30, 11, "#FFF6E6", "right");

      if (s.mode !== "playing") {
        ctx.fillStyle = "rgba(20,17,39,.72)"; ctx.fillRect(0, 0, W, H);
        const title = s.mode === "over" ? "GAME OVER" : s.mode === "paused" ? "PAUSED" : "SPARKY WALK";
        text(title, W / 2, 150, 24, s.mode === "over" ? "#FF7AB0" : "#FFD25A", "center");
        if (s.mode === "over") text(`SCORE ${s.score}${s.score >= hi && s.score > 0 ? "  NEW HIGH!" : ""}`, W / 2, 186, 11, "#FFF6E6", "center");
        if (Math.floor(s.t * 2) % 2 === 0) text(s.mode === "paused" ? "TAP OR SPACE TO RESUME" : "TAP OR PRESS SPACE TO START", W / 2, 226, 10, "#5FF2D0", "center");
      }
    };

    const loop = (t: number) => {
      const dt = last ? Math.min(0.033, (t - last) / 1000) : 0;
      last = t;
      update(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };

    canvas.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onHide);
    document.fonts?.ready.then(() => { last = 0; });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  return (
    <div className="game-wrap">
      <canvas
        ref={canvasRef}
        className="game-canvas"
        width={W}
        height={H}
        tabIndex={0}
        role="img"
        aria-label="Sparky Walk game. Press space, the up arrow, or tap to jump over squirrels and collect treats."
      />
    </div>
  );
}
