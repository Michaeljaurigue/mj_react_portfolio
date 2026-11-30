"use client";

import { useEffect, useRef } from "react";

/** "Press Start" button plus arrow-key navigation for the title screen menu. */
export default function StartControls() {
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const started = document.documentElement.classList.contains("started");
    if (!started) btn.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.classList.contains("started")) return;
      const items = [...document.querySelectorAll<HTMLAnchorElement>("[data-menu-item]")];
      const all: HTMLElement[] = [btn.current!, ...items];
      const i = all.indexOf(document.activeElement as HTMLElement);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const next = e.key === "ArrowDown" ? (i + 1) % all.length : (i - 1 + all.length) % all.length;
        all[next]?.focus();
      } else if (e.key === "Escape") {
        start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <button ref={btn} type="button" className="title__start" onClick={start}>
      ▶ PRESS START
    </button>
  );
}

function start() {
  document.documentElement.classList.add("started");
  try { sessionStorage.setItem("mj-started", "1"); } catch {}
  const street = document.getElementById("street");
  street?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}
