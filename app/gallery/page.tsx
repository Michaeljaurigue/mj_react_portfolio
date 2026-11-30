import type { Metadata } from "next";
import { ART } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery: Art by MJ",
  description: "Paintings and artwork by Chicago artist Michael Jaurigue (MJ).",
  alternates: { canonical: "/gallery/" },
};

export default function Gallery() {
  return (
    <div className="page">
      <p className="page__kicker">The Gallery</p>
      <h1 className="page__title">Art by MJ</h1>
      <p className="page__lead">A few pieces from the studio. Walk slowly, there&apos;s no rush.</p>
      <ul className="grid">
        {ART.map((a, i) => (
          <li key={a.img}>
            <figure className="art">
              <img src={a.img} width={a.w} height={a.h} alt={`"${a.title}", artwork by Michael Jaurigue`} loading={i < 3 ? "eager" : "lazy"} decoding="async" />
              <figcaption>{a.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
