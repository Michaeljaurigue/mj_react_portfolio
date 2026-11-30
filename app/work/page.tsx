import type { Metadata } from "next";
import Link from "next/link";
import { CERTS, DESIGNS, PROJECTS, PROJECT_PAGES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects: Businesses, Websites, SEO and Design",
  description:
    "Websites, local SEO, graphic design and marketing work by Michael Jaurigue: MapDrop Digital, Sparky Steps, New Acropolis Chicago and more.",
  alternates: { canonical: "/work/" },
};

export default function Work() {
  return (
    <div className="page">
      <p className="page__kicker">Continue · saved games</p>
      <h1 className="page__title">Projects</h1>
      <p className="page__lead">Everything I&apos;m building: the businesses, the passion projects, the websites and the design work.</p>

      <h2 className="section-title" id="projects">The storefronts</h2>
      <ul className="grid">
        {PROJECT_PAGES.map((p) => (
          <li key={p.href} className="pbox">
            <h3 className="mini-title">{p.name}</h3>
            <p>{p.text}</p>
            <Link href={p.href}>Enter ▶</Link>
          </li>
        ))}
      </ul>

      <h2 className="section-title" id="web">Websites</h2>
      <ul className="grid">
        {PROJECTS.map((p) => (
          <li key={p.id} id={p.id} className="pbox card">
            {p.img ? (
              <img className="card__img" src={p.img} alt={`Screenshot of the ${p.name} website`} loading="lazy" decoding="async" width={1200} height={800} />
            ) : (
              <div className="card__tile" aria-hidden="true">{p.name}</div>
            )}
            <div className="card__body">
              <h3>{p.name}</h3>
              <p className="card__tags">{p.tags}</p>
              <p>{p.text}</p>
              <a href={p.href} target="_blank" rel="noopener noreferrer">Visit site ▶<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="section-title" id="marketing">Marketing training</h2>
      <ul className="grid">
        {CERTS.map((c) => (
          <li key={c.img} className="pbox card">
            <img className="card__img" src={c.img} alt={c.text} loading="lazy" decoding="async" style={{ objectFit: "contain" }} width={1200} height={800} />
            <div className="card__body"><p>{c.text}</p></div>
          </li>
        ))}
      </ul>

      <h2 className="section-title" id="design">Graphic design</h2>
      <ul className="grid">
        {DESIGNS.map((d) => (
          <li key={d.img} className="pbox card">
            <img className="card__img" src={d.img} alt={d.text} loading="lazy" decoding="async" width={1200} height={800} />
            <div className="card__body"><p>{d.text}</p></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
