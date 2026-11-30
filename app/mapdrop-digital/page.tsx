import type { Metadata } from "next";
import Pixel from "@/components/Pixel";
import { Cta, Icon, SkillGroup } from "@/components/Badges";
import { MJ, MJ_PALETTE, PIN, PIN_PALETTE } from "@/lib/sprites";

export const metadata: Metadata = {
  title: "Hire Michael Jaurigue: Local SEO, Websites and AI Automation",
  description:
    "Michael Jaurigue runs MapDrop Digital: local SEO, websites and AI automation for Chicago small businesses and nonprofits, from a founder with ten years running a local business.",
  alternates: { canonical: "/mapdrop-digital/" },
};

const SERVICES = [
  {
    icon: "seo" as const, color: "#5FF2D0", title: "Local SEO",
    text: "Get found on Google Maps, local search and AI answers. Google Business Profile, on-page and technical fixes, local content, and monthly reporting.",
  },
  {
    icon: "web" as const, color: "#FFB15A", title: "Websites",
    text: "Fast, good-looking sites on WordPress, Shopify, Wix or custom code, with SEO set up from day one. Built so you can update them yourself.",
  },
  {
    icon: "ai" as const, color: "#FF7AB0", title: "AI + automation",
    text: "AI agents and workflows that take busywork off your plate: content drafts, scheduling, inbox sorting, reporting and social posting.",
  },
];

const SKILLS = [
  { icon: "seo" as const, color: "#5FF2D0", title: "SEO", skills: ["Local SEO", "Technical audits", "On-page SEO", "Link building", "AI search (AEO/GEO)", "Google Search Console", "Google Business Profile", "Ahrefs"] },
  { icon: "web" as const, color: "#FFB15A", title: "Web development", skills: ["WordPress", "Shopify", "Wix", "Next.js", "React", "Node.js", "Express", "MongoDB", "HTML / CSS / JavaScript", "Netlify", "GitHub"] },
  { icon: "ai" as const, color: "#FF7AB0", title: "AI + automation", skills: ["AI agents (Claude)", "Zapier", "Workflow automation", "Scheduled content", "Metricool", "Asana"] },
  { icon: "design" as const, color: "#D9A6FF", title: "Design", skills: ["Figma", "Canva", "Photoshop", "Pixel art", "Brand strategy", "Thumbnails + social graphics"] },
  { icon: "data" as const, color: "#9FD3FF", title: "Analytics + ads", skills: ["Google Analytics 4", "Google Ads (certified)", "Page speed + Lighthouse", "Reporting dashboards"] },
  { icon: "social" as const, color: "#FFD25A", title: "Content + social", skills: ["Content strategy", "Blog writing", "Social media marketing", "Email newsletters (Kit)", "Copywriting"] },
];

const RESUME = [
  { when: "2026 – now", what: "Founder, MapDrop Digital", where: "Chicago", text: "Local SEO, websites and AI automation for small businesses and nonprofits. The new home for my freelance practice." },
  { when: "2021 – now", what: "Freelance digital marketing consultant", where: "Upwork + direct clients", text: "SEO, websites and content for local businesses, nonprofits and creators." },
  { when: "2021 – now", what: "Digital marketing lead (volunteer)", where: "New Acropolis Chicago", text: "Website, SEO, blog and creative for nachicago.org, plus SEO support for other New Acropolis schools." },
  { when: "2016 – now", what: "Founder + owner, Sparky Steps", where: "Chicago pet care", text: "Built a pet care company from scratch: a team of independent walkers, the Shopify site, local SEO and every bit of marketing." },
  { when: "2022 – 2024", what: "Software engineering program", where: "Practicum", text: "Full-stack JavaScript: React, Node.js, Express, MongoDB, APIs and Git." },
];

const WORK = [
  ["Sparky Steps", "Shopify site, local SEO and content for my own pet care company.", "https://sparkysteps.com/"],
  ["New Acropolis Chicago", "Wix site, SEO, blog and design for a nonprofit school of philosophy.", "https://www.nachicago.org/"],
  ["MapDrop Digital", "WordPress site and brand for my studio.", "https://mapdropdigital.com/"],
  ["Cue The Humans", "WordPress philosophy blog with automated publishing.", "https://cuethehumans.com/"],
  ["The Philosophical Cypher", "WordPress site and daily social content system.", "https://philosophicalcypher.com/"],
  ["Expanding Nutrition", "Website build for a nutrition practice.", null],
  ["The Creator Josh", "Website build and YouTube channel growth.", null],
] as const;

export default function MapDrop() {
  return (
    <article className="page">
      <p className="page__kicker">MapDrop HQ</p>
      <div className="hero-row">
        <div>
          <h1 className="page__title">MapDrop Digital</h1>
          <p className="page__lead">
            I help Chicago small businesses and nonprofits get found online, with local SEO and websites built by someone
            who runs a local business himself.
          </p>
          <a className="btn" href="https://mapdropdigital.com/" target="_blank" rel="noopener noreferrer">
            ▶ Get a free audit at mapdropdigital.com
          </a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <Pixel map={PIN} palette={PIN_PALETTE} style={{ width: 88 }} />
          <Pixel map={MJ} palette={MJ_PALETTE} style={{ width: 96 }} />
        </div>
      </div>

      <h2 className="section-title">What I do</h2>
      <ul className="grid">
        {SERVICES.map((s) => (
          <li key={s.title} className="pbox service">
            <Icon name={s.icon} color={s.color} size={40} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
      <div className="scroll" style={{ marginTop: 8 }}>
        <p>
          <strong>Why me:</strong> I&apos;ve spent ten years marketing my own local service business. Every tactic I use for
          clients, I tested on Sparky Steps first, with real bookings on the line. You get someone who understands
          Google, code and AI, and who also knows what it feels like when the phone doesn&apos;t ring.
        </p>
        <p>
          Every engagement starts with a <strong>free Local Visibility Audit</strong>: a website SEO check plus how you show up
          in AI search, delivered within a week with a 30-minute call to walk through it.
        </p>
      </div>

      <h2 className="section-title">Skill tree</h2>
      <ul className="grid skills">
        {SKILLS.map((g) => <SkillGroup key={g.title} {...g} />)}
      </ul>

      <h2 className="section-title">Quest log (resume)</h2>
      <ol className="timeline">
        {RESUME.map((r) => (
          <li key={r.what} className="pbox timeline__item">
            <p className="timeline__when">{r.when}</p>
            <h3>{r.what}</h3>
            <p className="timeline__where">{r.where}</p>
            <p>{r.text}</p>
          </li>
        ))}
      </ol>
      <div className="pbox" style={{ marginTop: 22 }}>
        <h3 className="mini-title">Education + training</h3>
        <ul className="plain">
          <li>MBA in Marketing, Columbia Southern University</li>
          <li>BA in Social Entrepreneurship, Roosevelt University, Chicago</li>
          <li>Courses: Google Ads, social media marketing, brand strategy, marketing psychology</li>
        </ul>
      </div>

      <h2 className="section-title">Selected work</h2>
      <ul className="grid">
        {WORK.map(([name, text, href]) => (
          <li key={name} className="pbox">
            <h3 className="mini-title">{name}</h3>
            <p>{text}</p>
            {href && <a href={href} target="_blank" rel="noopener noreferrer">Visit ▶<span className="sr-only"> {name} (opens in a new tab)</span></a>}
          </li>
        ))}
      </ul>

      <Cta
        title="Ready to get on the map?"
        text="Book a free Local Visibility Audit, see pricing, and read how MapDrop works over at mapdropdigital.com."
        href="https://mapdropdigital.com/"
        label="▶ Visit MapDrop Digital"
      />
    </article>
  );
}
