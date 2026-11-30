"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Pixel from "../Pixel";
import { MJ, MJ_PALETTE, MJ_STEP, SHIBA, SHIBA_PALETTE, SHIBA_STEP } from "@/lib/sprites";

// Walk range in scene grid units (the scene is 1440 wide).
const START = 70;
const END = 1250;
const SPEED = 0.42; // fraction of the street per second
const NEAR = 120; // how close MJ must be to a door to open it

const HELLO = "Hey, I'm MJ! Walk with me and pick a door.";
const HELLO_TOUCH = "Hey, I'm MJ! Swipe to walk with me, then tap a door.";

export default function StreetWalker({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLParagraphElement>(null);
  const pos = useRef(0);
  const near = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const sc = scene.current!;
    const wr = wrap.current!;
    const stores = [...sc.querySelectorAll<HTMLLIElement>("[data-store-x]")];
    const keys = new Set<string>();
    let raf = 0;
    let last = 0;
    let idleTimer = 0;

    const apply = (p: number, dir?: number) => {
      pos.current = Math.min(1, Math.max(0, p));
      sc.style.setProperty("--walk", String(pos.current));
      if (dir) sc.classList.toggle("facing-left", dir < 0);
      const mjX = START + pos.current * (END - START) + 36;
      let best: HTMLLIElement | null = null;
      let bestD = Infinity;
      for (const s of stores) {
        const d = Math.abs(Number(s.dataset.storeX) - mjX);
        if (d < bestD) { bestD = d; best = s; }
      }
      const link = bestD < NEAR ? best?.querySelector<HTMLAnchorElement>("[data-store-link]") ?? null : null;
      if (link !== near.current) {
        near.current?.removeAttribute("data-near");
        link?.setAttribute("data-near", "");
        near.current = link;
        if (bubble.current) {
          const name = link?.querySelector(".store__sign")?.textContent;
          const touchNow = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
          bubble.current.textContent = name ? (touchNow ? `Tap the door to visit ${name}` : `Press ENTER to visit ${name}`) : touchNow ? HELLO_TOUCH : HELLO;
        }
      }
    };

    const walking = (on: boolean) => {
      sc.classList.toggle("walking", on);
      window.clearTimeout(idleTimer);
      if (on) idleTimer = window.setTimeout(() => sc.classList.remove("walking"), 180);
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      const dir = (keys.has("right") ? 1 : 0) - (keys.has("left") ? 1 : 0);
      if (dir) {
        apply(pos.current + dir * SPEED * dt, dir);
        walking(true);
        // keep MJ in view when the street is wider than the screen (phones, small windows)
        if (wr.scrollWidth > wr.clientWidth) {
          const target = pos.current * (wr.scrollWidth - wr.clientWidth);
          wr.scrollLeft = target;
        }
        raf = requestAnimationFrame(tick);
      } else {
        last = 0;
        raf = 0;
      }
    };

    const keyName = (e: KeyboardEvent) =>
      e.key === "ArrowRight" || e.key === "d" || e.key === "D" ? "right" : e.key === "ArrowLeft" || e.key === "a" || e.key === "A" ? "left" : null;

    const onDown = (e: KeyboardEvent) => {
      if (!document.documentElement.classList.contains("started")) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = keyName(e);
      if (k) {
        e.preventDefault();
        keys.add(k);
        if (!raf) raf = requestAnimationFrame(tick);
      } else if (e.key === "Enter" && near.current && document.activeElement === wr) {
        e.preventDefault();
        router.push(near.current.getAttribute("href")!);
      }
    };
    const onUp = (e: KeyboardEvent) => { const k = keyName(e); if (k) keys.delete(k); };

    // On phones the street scrolls sideways; MJ walks along with the scroll.
    let lastScroll = wr.scrollLeft;
    const onScroll = () => {
      if (keys.size) return;
      const max = wr.scrollWidth - wr.clientWidth;
      if (max <= 0) return;
      const dir = Math.sign(wr.scrollLeft - lastScroll);
      lastScroll = wr.scrollLeft;
      apply(wr.scrollLeft / max, dir);
      walking(true);
    };

    const touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    const hello = touch ? HELLO_TOUCH : HELLO;
    if (bubble.current) bubble.current.textContent = hello;
    near.current = null;
    apply(0);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    wr.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      wr.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      window.clearTimeout(idleTimer);
    };
  }, [router]);

  return (
    <div
      ref={wrap}
      id="street"
      className="street"
      tabIndex={-1}
      aria-label="Pixel Chicago street. Use the arrow keys to walk, Enter to open a door, or pick a storefront link."
    >
      <div ref={scene} className="scene">
        {children}
        <div className="walker" aria-hidden="true">
          <p ref={bubble} className="walker__bubble">{HELLO}</p>
          <div className="walker__mj">
            <Pixel map={MJ} palette={MJ_PALETTE} className="frame-a" />
            <Pixel map={MJ_STEP} palette={MJ_PALETTE} className="frame-b" />
          </div>
          <div className="walker__leash" />
          <div className="walker__shiba">
            <Pixel map={SHIBA} palette={SHIBA_PALETTE} className="frame-a" />
            <Pixel map={SHIBA_STEP} palette={SHIBA_PALETTE} className="frame-b" />
          </div>
        </div>
        <p className="scene__hint" aria-hidden="true">
          <span className="desktop-only">← → WALK &nbsp;&nbsp; ENTER OPEN DOOR</span>
          <span className="mobile-only">SWIPE TO WALK · TAP A DOOR</span>
        </p>
      </div>
    </div>
  );
}
