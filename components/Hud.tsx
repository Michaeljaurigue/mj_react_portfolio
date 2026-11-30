import Link from "next/link";
import Pixel from "./Pixel";
import { HEART, HEART_PALETTE } from "@/lib/sprites";
import { NAV } from "@/lib/site";

export default function Hud() {
  return (
    <header className="hud">
      <Link href="/" className="hud__logo" aria-label="Michael Jaurigue, home">MJ</Link>
      <div className="hud__hearts" aria-hidden="true">
        {[0, 1, 2].map((i) => <Pixel key={i} map={HEART} palette={HEART_PALETTE} className="hud__heart" />)}
      </div>
      <span className="hud__level" aria-hidden="true">LV 10 FOUNDER</span>
      <nav aria-label="Main">
        <details className="hud__menu">
          <summary>MENU</summary>
          <ul>
            {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
          </ul>
        </details>
        <ul className="hud__nav">
          {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
        </ul>
      </nav>
    </header>
  );
}
