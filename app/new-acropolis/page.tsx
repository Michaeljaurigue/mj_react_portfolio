import type { Metadata } from "next";
import Link from "next/link";
import Pixel from "@/components/Pixel";
import { Cta } from "@/components/Badges";
import { TEMPLE, TEMPLE_PALETTE } from "@/lib/sprites";

export const metadata: Metadata = {
  title: "New Acropolis Chicago: My Philosophy School",
  description:
    "Michael Jaurigue has studied and volunteered at New Acropolis Chicago, a nonprofit school of philosophy in Ravenswood, every week for five-plus years. Come visit.",
  alternates: { canonical: "/new-acropolis/" },
};

export default function NewAcropolis() {
  return (
    <article className="page">
      <p className="page__kicker">The School</p>
      <div className="hero-row">
        <div>
          <h1 className="page__title">New Acropolis Chicago</h1>
          <p className="page__lead">My philosophy school. I&apos;ve been there every week for more than five years.</p>
          <a className="btn" href="https://www.nachicago.org/" target="_blank" rel="noopener noreferrer">▶ See classes + events</a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Pixel map={TEMPLE} palette={TEMPLE_PALETTE} style={{ width: 170 }} />
        </div>
      </div>

      <h2 className="section-title">What it is</h2>
      <div className="scroll">
        <p>
          New Acropolis Chicago is a nonprofit school of philosophy in the Ravenswood neighborhood, at 4001 N Ravenswood Ave.
          It offers philosophy classes, cultural evenings and volunteer projects, with a focus on philosophy you can actually
          practice in daily life.
        </p>
        <p>
          It&apos;s where a lot of what you see on this site comes from. The idea of applied wisdom, the pillars behind{" "}
          <Link href="/cue-the-humans/">Cue The Humans</Link>, even the questions I ask in{" "}
          <Link href="/philosophical-cypher/">The Philosophical Cypher</Link>.
        </p>
        <h2>How I give back</h2>
        <p>
          I volunteer as the school&apos;s digital marketer: I look after the website, SEO, the blog and design work, and I&apos;ve
          helped other New Acropolis schools with their SEO too. It&apos;s one of my favorite ways to use what I know.
        </p>
        <h2>Come visit</h2>
        <p>
          If you&apos;re curious about philosophy, come to a class or an event. You&apos;ll often find me there, so say hi. Intro
          courses run a few times a year, so check the calendar for what&apos;s coming up.
        </p>
      </div>

      <Cta
        title="Find a class"
        text="See upcoming courses, talks and volunteer projects at nachicago.org."
        href="https://www.nachicago.org/"
        label="▶ Visit New Acropolis Chicago"
      />
    </article>
  );
}
