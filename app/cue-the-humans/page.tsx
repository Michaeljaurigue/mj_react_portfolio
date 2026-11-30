import type { Metadata } from "next";
import Pixel from "@/components/Pixel";
import { Cta } from "@/components/Badges";
import { PHILOSOPHER, PHILOSOPHER_PALETTE } from "@/lib/sprites";

export const metadata: Metadata = {
  title: "Cue The Humans: A Shared Notebook on What It Means to Be Human",
  description:
    "Cue The Humans is a philosophy site by Michael Jaurigue: essays, interviews, a slow-reading book club, and a place to share your own answers to life's big questions.",
  alternates: { canonical: "/cue-the-humans/" },
};

const PILLARS = ["Every human counts", "Every idea gets a hearing", "Every day is practice"];

export default function CueTheHumans() {
  return (
    <article className="page">
      <p className="page__kicker">The Bookshop</p>
      <div className="hero-row">
        <div>
          <h1 className="page__title">Cue The Humans</h1>
          <p className="page__lead">A shared notebook on what it means to be human.</p>
          <a className="btn" href="https://cuethehumans.com/" target="_blank" rel="noopener noreferrer">▶ Open the notebook</a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Pixel map={PHILOSOPHER} palette={PHILOSOPHER_PALETTE} style={{ width: 104 }} />
          <p className="thinking">hmm...</p>
        </div>
      </div>

      <h2 className="section-title">What it is</h2>
      <div className="scroll">
        <p>
          Cue The Humans started as a place for my own philosophical ideas and grew into something better: a place for
          everyone else&apos;s. It&apos;s about the people, not me.
        </p>
        <ul>
          <li><strong>Essays</strong> on death, freedom, compassion and the self. Some are drafted with AI help, and every one is curated and edited by me, and labeled that way.</li>
          <li><strong>The Voices</strong>: interviews with real people about their answers to life&apos;s big questions.</li>
          <li><strong>The Book Club</strong>: a slow-reading club you can start with your own friends.</li>
          <li><strong>Submissions</strong>: share your own ideas, signed or anonymous.</li>
        </ul>
        <p>
          It began because a group of my friends wanted a book club and needed a home for it. Now anyone can bring a question.
        </p>
      </div>

      <h2 className="section-title">Three pillars</h2>
      <ul className="grid">
        {PILLARS.map((p, i) => (
          <li key={p} className="pbox pillar">
            <p className="pillar__num">{["I", "II", "III"][i]}</p>
            <h3>{p}</h3>
          </li>
        ))}
      </ul>
      <p>Inspired by the pillars of New Acropolis Chicago, the philosophy school I attend.</p>

      <Cta
        title="Take your cue"
        text="Read an essay, start a book club, or send in your own answer at cuethehumans.com."
        href="https://cuethehumans.com/"
        label="▶ Visit Cue The Humans"
      />
    </article>
  );
}
