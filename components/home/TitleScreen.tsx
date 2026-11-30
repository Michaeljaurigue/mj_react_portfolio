import Link from "next/link";
import Pixel from "../Pixel";
import StartControls from "./StartControls";
import { MJ, MJ_PALETTE, SHIBA, SHIBA_PALETTE } from "@/lib/sprites";
import { MENU } from "@/lib/site";

export default function TitleScreen() {
  return (
    <section className="title" aria-labelledby="title-heading" data-title-screen>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="title__bg" src="/scene/title.svg" alt="" aria-hidden="true" fetchPriority="high" />

      <div className="title__content">
        <p className="title__logo" aria-hidden="true">MJ</p>
        <p className="title__game" aria-hidden="true">CHICAGO QUEST</p>
        <h1 id="title-heading" className="title__name">
          Michael Jaurigue <span>· founder, marketer, artist</span>
        </h1>

        <nav aria-label="Start menu" className="pbox title__menu">
          <ul>
            {MENU.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="title__item" data-menu-item>
                  <span className="title__label">{m.label}</span>
                  <span className="title__hint">{m.hint}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <StartControls />
      </div>

      <Pixel map={MJ} palette={MJ_PALETTE} className="title__mj" />
      <Pixel map={SHIBA} palette={SHIBA_PALETTE} className="title__shiba" />
    </section>
  );
}
