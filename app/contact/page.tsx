import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Badges";
import { COFFEE_URL, SOCIALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Party Up: Contact Michael Jaurigue",
  description:
    "Grab coffee in Chicago, set up an online meeting, pitch an idea, or volunteer on one of Michael Jaurigue's projects. Send a message or connect on social.",
  alternates: { canonical: "/contact/" },
};

const OPTIONS = [
  { reason: "coffee", icon: "coffee" as const, color: "#FFB15A", title: "Grab coffee in Chicago", text: "Local? Let's meet up somewhere public and talk shop, philosophy or hip-hop." },
  { reason: "online", icon: "web" as const, color: "#9FD3FF", title: "Online meeting", text: "Not in Chicago? We'll set up a video call." },
  { reason: "pitch", icon: "star" as const, color: "#FFD25A", title: "Pitch an idea", text: "I love to build things. Bring me a collab, a project or a wild idea." },
  { reason: "volunteer", icon: "heart" as const, color: "#FF7AB0", title: "Join a project", text: "Want to volunteer on The Philosophical Cypher, Cue The Humans or something else? Tell me how you'd like to help." },
];

export default function Contact() {
  return (
    <div className="page">
      <p className="page__kicker">The Mailbox</p>
      <h1 className="page__title">Party up</h1>
      <p className="page__lead">Pick a quest, then send me a message. I read every one.</p>

      <ul className="grid">
        {OPTIONS.map((o) => (
          <li key={o.reason} className="pbox service">
            <Icon name={o.icon} color={o.color} size={36} />
            <h2 className="mini-title">{o.title}</h2>
            <p>{o.text}</p>
            <a href={`?reason=${o.reason}#message`}>Choose ▶</a>
          </li>
        ))}
        <li className="pbox service">
          <Icon name="business" color="#5FF2D0" size={36} />
          <h2 className="mini-title">Hire me</h2>
          <p>Websites, local SEO or AI automation for your business.</p>
          <Link href="/mapdrop-digital/">See MapDrop Digital ▶</Link>
        </li>
        {COFFEE_URL && (
          <li className="pbox service">
            <Icon name="coffee" color="#FFD25A" size={36} />
            <h2 className="mini-title">Buy me a coffee</h2>
            <p>Enjoy the games, art or writing? Toss a coffee in the tip jar.</p>
            <a href={COFFEE_URL} target="_blank" rel="noopener noreferrer">Tip jar ▶<span className="sr-only"> (opens in a new tab)</span></a>
          </li>
        )}
      </ul>

      <div className="pbox" style={{ maxWidth: 720 }} id="message">
        <ContactForm />
      </div>
      <p style={{ marginTop: 16, fontSize: 16 }}>In-person meetups always happen somewhere public.</p>

      <h2 className="section-title">Follow along</h2>
      <p>
        {SOCIALS.map((s, i) => (
          <span key={s.href}>
            <a href={s.href} rel="me">{s.label}</a>
            {i < SOCIALS.length - 1 ? " · " : ""}
          </span>
        ))}
      </p>
    </div>
  );
}
