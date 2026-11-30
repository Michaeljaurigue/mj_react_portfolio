import Link from "next/link";
import Pixel from "../Pixel";
import { PIN, PIN_PALETTE } from "@/lib/sprites";
import { STORES } from "@/lib/site";

// The art layers are static SVG files made by scripts/build-scene.mjs (cached by the browser).
// The store links are real HTML so Google can read them. Only the walking (StreetWalker) needs JavaScript.
// Scene is designed on a 1440 x 900 grid; u() converts grid units to responsive CSS lengths.
export const u = (n: number) => `calc(var(--u) * ${n})`;

/* eslint-disable @next/next/no-img-element */
const Layer = ({ src, className, style }: { src: string; className?: string; style?: React.CSSProperties }) => (
  <img src={src} alt="" aria-hidden="true" className={`layer ${className ?? ""}`} style={style} decoding="async" fetchPriority="high" />
);

export default function StreetScene() {
  return (
    <>
      <Layer src="/scene/sky.svg" className="layer--full" />
      <Layer src="/scene/clouds.svg" className="drift" style={{ left: 0, top: 0, width: u(1640), height: u(900) }} />
      <Layer src="/scene/far.svg" className="parallax-far" style={{ left: u(-120), top: 0, width: u(1680), height: u(900) }} />
      <Layer src="/scene/mid.svg" className="parallax-mid" style={{ left: u(-90), top: 0, width: u(1720), height: u(900) }} />
      <Layer src="/scene/track.svg" className="layer--full" />
      <Layer src="/scene/train.svg" className="train" style={{ left: 0, top: u(288), width: u(700), height: u(64) }} />
      <Layer src="/scene/street.svg" className="layer--full" />
      <ul className="stores">
        {STORES.map((s, i) => (
          <li key={s.name} className="store" style={{ left: u(40 + i * 280), top: u(420), width: u(240), height: u(280) }} data-store-x={160 + i * 280}>
            <Link href={s.href} className="store__link" data-store-link style={{ "--neon": s.neon } as React.CSSProperties}>
              <img src={`/scene/store-${i}.svg`} alt="" aria-hidden="true" className="store__art" decoding="async" />
              <span className="store__sign">{s.name}</span>
              <span className="store__sub">{s.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Pixel map={PIN} palette={PIN_PALETTE} className="scene__pin" style={{ left: u(420), top: u(358), width: u(48) }} />
      <Link href="/contact/" className="mailbox" style={{ left: u(1300), top: u(630), width: u(56), height: u(70) }} aria-label="Mailbox: contact MJ">
        <span>MAIL</span>
      </Link>
    </>
  );
}
