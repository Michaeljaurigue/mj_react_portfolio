import type { Metadata } from "next";
import SparkyWalk from "@/components/SparkyWalk";

export const metadata: Metadata = {
  title: "Arcade: Play Sparky Walk",
  description: "Play Sparky Walk, a free 16-bit browser game: walk a Shiba Inu through a Chicago park, jump squirrels and collect treats.",
  alternates: { canonical: "/arcade/" },
};

export default function Arcade() {
  return (
    <div className="page">
      <p className="page__kicker">The Arcade · Game 1</p>
      <h1 className="page__title">Sparky Walk</h1>
      <p className="page__lead">
        A walk through the park with a very focused Shiba. Jump the squirrels, grab the treats, and don&apos;t lose all three hearts.
      </p>
      <SparkyWalk />
      <p className="game-help">
        SPACE / ↑ / TAP: JUMP &nbsp;·&nbsp; P: PAUSE &nbsp;·&nbsp; YOUR HIGH SCORE SAVES ON THIS DEVICE
      </p>
      <p>
        A nod to <a href="https://sparkysteps.com/">Sparky Steps</a>, the Chicago dog walking company I&apos;ve run since 2016. More games are on the way.
      </p>
    </div>
  );
}
