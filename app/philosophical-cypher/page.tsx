import type { Metadata } from "next";
import Pixel from "@/components/Pixel";
import { Cta } from "@/components/Badges";
import { BBOY, BBOY_PALETTE, BOOMBOX, BOOMBOX_PALETTE } from "@/lib/sprites";

export const metadata: Metadata = {
  title: "The Philosophical Cypher: Hip-Hop Meets Philosophy",
  description:
    "Why Michael Jaurigue, a retired b-boy, started The Philosophical Cypher: daily posts and articles on MCs, DJs, breaking and graffiti through the lens of philosophy.",
  alternates: { canonical: "/philosophical-cypher/" },
};

const ELEMENTS = [
  ["MCs", "The rapper as a modern orator: telling the truth, asking hard questions, teaching in public."],
  ["DJs", "The architects of the culture. Every cypher starts with somebody choosing the record."],
  ["Breaking", "Discipline you can see. Years of practice for a few seconds of flight."],
  ["Graffiti", "Art that claims a wall and says: I was here, and this is what I think."],
];

export default function Cypher() {
  return (
    <article className="page page--cypher">
      <p className="page__kicker">Cypher Stage</p>
      <div className="hero-row">
        <div>
          <h1 className="page__title">The Philosophical Cypher</h1>
          <p className="page__lead">Hip-hop meets philosophy. A home for the culture&apos;s big ideas, one element at a time.</p>
          <a className="btn" href="https://philosophicalcypher.com/" target="_blank" rel="noopener noreferrer">▶ Enter the cypher</a>
        </div>
        <div className="hero-art hero-art--stage" aria-hidden="true">
          <Pixel map={BBOY} palette={BBOY_PALETTE} className="bboy" />
          <Pixel map={BOOMBOX} palette={BOOMBOX_PALETTE} style={{ width: 84 }} className="boombox" />
        </div>
      </div>

      <h2 className="section-title">Why I started it</h2>
      <div className="scroll">
        <p>
          I&apos;m a retired b-boy who never stopped loving hip-hop. I&apos;m also a student of philosophy. For a long time those
          lived in separate parts of my life, until I noticed they were asking the same questions.
        </p>
        <p>
          The best MCs are modern orators. They tell the truth about where they come from, they question power, and they
          teach in public, on a beat. That&apos;s philosophy. The Philosophical Cypher is where I explore that, starting with an
          article series called <em>The Modern Orator: Tracing the MC from the Party to the Philosophic Path</em>.
        </p>
        <p>
          It&apos;s grown to cover every element of hip-hop, with a Philosopher of the Week, a weekly question for the
          community, and plans for Chicago meetups that bring the culture and the conversation into the same room.
        </p>
      </div>

      <h2 className="section-title">The elements</h2>
      <ul className="grid">
        {ELEMENTS.map(([t, d]) => (
          <li key={t} className="pbox service">
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>

      <Cta
        title="Pull up to the cypher"
        text="Read the articles, catch the daily posts and join the conversation at philosophicalcypher.com."
        href="https://philosophicalcypher.com/"
        label="▶ Visit The Philosophical Cypher"
      />
    </article>
  );
}
