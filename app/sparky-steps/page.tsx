import type { Metadata } from "next";
import Pixel from "@/components/Pixel";
import { Credential, Cta, Icon } from "@/components/Badges";
import { DOG_COATS, SHIBA } from "@/lib/sprites";
import { DOGS } from "@/lib/dogs";

export const metadata: Metadata = {
  title: "Sparky Steps: The Story Behind My Chicago Pet Care Company",
  description:
    "How Michael Jaurigue founded Sparky Steps in 2016, named after the family dog. Meet the Hall of Good Dogs and see why Chicago pet parents trust the team.",
  alternates: { canonical: "/sparky-steps/" },
};

const SERVICES = [
  ["Dog walking", "Recurring weekday walks with the same trusted walkers."],
  ["Pet sitting", "Drop-in visits for dogs, cats and small animals while you're away."],
  ["Cat care", "Feeding, litter, play and plenty of chin scratches."],
  ["Grooming", "Bathing, brushing and nail trims, plus rides to your groomer."],
  ["Home + plants", "Plant care and home check-ins so everything's good when you're back."],
];

export default function SparkySteps() {
  return (
    <article className="page">
      <p className="page__kicker">Pet care since 2016</p>
      <div className="hero-row">
        <div>
          <h1 className="page__title">Sparky Steps</h1>
          <p className="page__lead">
            The Chicago dog walking and pet sitting company I founded in 2016, and still walk for myself.
          </p>
          <a className="btn" href="https://sparkysteps.com/" target="_blank" rel="noopener noreferrer">▶ Book a Meet &amp; Greet</a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Pixel map={SHIBA} palette={DOG_COATS[0].palette} style={{ width: 150 }} />
        </div>
      </div>

      <h2 className="section-title">How it started</h2>
      <div className="scroll">
        <p>
          It started with a dog named Sparky. I grew up on Chicago&apos;s North Side, and our family adopted Sparky when I was
          13. He got us through some hard seasons, the way good dogs do.
        </p>
        <p>
          After I finished my business degree, I wanted to build something that let my mom, Laurie, do work she actually
          loved. Dog walking was an easy choice because of the joy Sparky brought us. She named the company too:
          &ldquo;Sparky&rdquo; for our dog, and &ldquo;Steps&rdquo; for taking steps toward joy through every season of life.
        </p>
        <p>
          My mom eventually stepped away, and I kept walking. Ten years later, Sparky Steps is a team of trusted walkers and
          sitters caring for pets across Chicago&apos;s North Side. I still walk dogs, train with positive reinforcement and
          groom in-house, so I know every client by name, and usually by bark.
        </p>
      </div>

      <h2 className="section-title">What we do</h2>
      <ul className="grid">
        {SERVICES.map(([t, d]) => (
          <li key={t} className="pbox service">
            <Icon name={t === "Grooming" ? "scissors" : "paw"} color="#FFD25A" size={36} />
            <h3>{t}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>

      <h2 className="section-title">Credentials</h2>
      <ul className="grid creds">
        <Credential icon="heart" title="Pet CPR + First Aid" note="Cat and dog first aid certified" color="#FF3B5C" />
        <Credential icon="medal" title="Fear Free Certified" note="Low-stress, force-free handling" color="#FFD25A" />
        <Credential icon="star" title="Certified Professional Pet Sitter" note="Pet Sitters International" color="#5FF2D0" />
        <Credential icon="shield" title="Licensed + insured" note="Every sitter carries their own pet care insurance" color="#9FD3FF" />
        <Credential icon="paw" title="Same walkers every time" note="New walker? You meet them and approve first" color="#FFB15A" />
        <Credential icon="scissors" title="Grooming in training" note="Animal Behavior College grooming program" color="#D9A6FF" />
      </ul>

      <h2 className="section-title" id="good-dogs">Hall of Good Dogs</h2>
      <p>A few of the pups we&apos;ve been lucky to walk, shared with their families&apos; permission.</p>
      <ul className="grid dogs">
        {DOGS.length > 0
          ? DOGS.map((d) => (
              <li key={d.img} className="pbox dog">
                <img src={d.img} alt={`${d.name}, a ${d.breed} cared for by Sparky Steps`} width={d.w} height={d.h} loading="lazy" decoding="async" />
                <p className="dog__name">{d.name}</p>
                <p className="dog__breed">{d.breed}</p>
              </li>
            ))
          : DOG_COATS.map((c) => (
              <li key={c.name} className="pbox dog dog--pixel">
                <div className="dog__frame"><Pixel map={SHIBA} palette={c.palette} title={`Pixel ${c.name}`} /></div>
                <p className="dog__name">Good dog</p>
                <p className="dog__breed">{c.name} · photo coming soon</p>
              </li>
            ))}
      </ul>

      <Cta
        title="Need a walker or sitter?"
        text="See services, prices and neighborhoods, and book your free Meet & Greet at sparkysteps.com."
        href="https://sparkysteps.com/"
        label="▶ Visit Sparky Steps"
      />
    </article>
  );
}
