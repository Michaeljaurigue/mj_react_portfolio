import type { Metadata } from "next";
import Link from "next/link";
import Pixel from "@/components/Pixel";
import { MJ, MJ_PALETTE } from "@/lib/sprites";

export const metadata: Metadata = {
  title: "About MJ",
  description:
    "Michael Jaurigue is a Chicago founder: ten years running Sparky Steps pet care, MapDrop Digital for local SEO and websites, plus art and philosophy.",
  alternates: { canonical: "/about/" },
};

const STATS = [
  ["Pet care", 100],
  ["Local SEO", 85],
  ["Web dev", 70],
  ["Art", 80],
  ["Bars", 65],
] as const;

export default function About() {
  return (
    <article className="page">
      <p className="page__kicker">Character profile</p>
      <h1 className="page__title">About MJ</h1>

      <div className="profile">
        <aside className="pbox">
          <div style={{ background: "#f7a65a", border: "4px solid var(--cream)", padding: 16, marginBottom: 18 }}>
            <Pixel map={MJ} palette={MJ_PALETTE} title="Pixel art of MJ" style={{ width: 96, margin: "0 auto" }} />
          </div>
          <h2 style={{ fontSize: 13, margin: "0 0 4px", color: "var(--gold)" }}>Michael Jaurigue</h2>
          <p style={{ margin: "0 0 16px" }}>Class: Founder · Home: Chicago</p>
          <ul className="stats" aria-label="Skills">
            {STATS.map(([name, v]) => (
              <li key={name} className="stat">
                <span>{name}</span>
                <span className="stat__bar" role="img" aria-label={`${v} out of 100`}><span style={{ width: `${v}%` }} /></span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="scroll">
          <p>
            I&apos;m Michael, but most people call me MJ. I&apos;m a Chicago founder who has spent the last ten years building
            Sparky Steps, a dog walking and pet sitting company, one walk at a time.
          </p>
          <h2 id="sparky-steps">Sparky Steps</h2>
          <p>
            I started <a href="https://sparkysteps.com/">Sparky Steps</a> in 2016 (<Link href="/sparky-steps/">here&apos;s the story</Link>). Running a local service business taught me
            more about marketing than any classroom did, and I have two degrees in this stuff.
          </p>
          <h2 id="mapdrop">MapDrop Digital</h2>
          <p>
            So I started <a href="https://mapdropdigital.com/">MapDrop Digital</a>: local SEO and websites for small
            businesses and nonprofits, built by someone who has actually had to fill a schedule.
          </p>
          <h2>Art and ideas</h2>
          <p>
            Outside of work I paint, design, and <a href="https://medium.com/@jaurigue.michael">write on Medium</a> about
            philosophy and how real people use big ideas to build businesses and live well. I&apos;m building all of it in
            public, so come say hi.
          </p>
          <h2>Training</h2>
          <p>BA in Social Entrepreneurship from Roosevelt University, and an MBA in Marketing from Columbia Southern University.</p>
          <h2>Work with me</h2>
          <p>
            Thinking about hiring me for a website, SEO or AI automation? Start at{" "}
            <Link href="/mapdrop-digital/">my MapDrop Digital page</Link> for my skills, resume and past work. Want to grab
            coffee, pitch an idea or join a project? <Link href="/contact/">Party up ▶</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
