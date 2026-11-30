import Link from "next/link";
import TitleScreen from "@/components/home/TitleScreen";
import StreetScene from "@/components/home/StreetScene";
import StreetWalker from "@/components/home/StreetWalker";
import Pixel from "@/components/Pixel";
import { MJ, MJ_PALETTE } from "@/lib/sprites";

export default function Home() {
  return (
    <>
      <TitleScreen />
      <StreetWalker>
        <StreetScene />
      </StreetWalker>

      <section className="page intro" aria-labelledby="intro-heading">
        <div className="pbox dialogue">
          <div className="dialogue__portrait" aria-hidden="true">
            <Pixel map={MJ.slice(0, 7)} palette={MJ_PALETTE} />
          </div>
          <div>
            <h2 id="intro-heading" className="dialogue__speaker">MJ</h2>
            <p>
              Welcome to my corner of Chicago. For ten years I&apos;ve run{" "}
              <a href="https://sparkysteps.com/">Sparky Steps</a>, a dog walking and pet sitting company. I also run{" "}
              <a href="https://mapdropdigital.com/">MapDrop Digital</a>, where I help local businesses and nonprofits get
              found online. In between, I make art, write about philosophy, and rap about it too.
            </p>
            <p className="dialogue__choices">
              <Link href="/about/">▶ Who is MJ?</Link>
              <Link href="/work/">▷ See my work</Link>
              <Link href="/arcade/">▷ Play Sparky Walk</Link>
            </p>
          </div>
        </div>

        <ul className="quests">
          <li className="pbox quest">
            <h3>Pet care</h3>
            <p>Sparky Steps has been walking and caring for Chicago pets since 2016.</p>
            <a href="https://sparkysteps.com/">Visit Sparky Steps ▶</a>
          </li>
          <li className="pbox quest">
            <h3>Local SEO + websites</h3>
            <p>MapDrop Digital puts Chicago small businesses on the map, in Google and AI search.</p>
            <a href="https://mapdropdigital.com/">Visit MapDrop Digital ▶</a>
          </li>
          <li className="pbox quest">
            <h3>Art + ideas</h3>
            <p>Paintings, digital design and writing on applied wisdom: how real people use big ideas.</p>
            <Link href="/gallery/">Enter the gallery ▶</Link>
          </li>
        </ul>
      </section>
    </>
  );
}
