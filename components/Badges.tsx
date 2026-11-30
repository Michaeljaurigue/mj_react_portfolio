import Pixel from "./Pixel";
import { ICONS } from "@/lib/sprites";

/** A small pixel icon badge. Icons are original pixel art (no brand logos). */
export function Icon({ name, color = "#FFD25A", size = 32 }: { name: keyof typeof ICONS; color?: string; size?: number }) {
  return <Pixel map={ICONS[name]} palette={{ x: color, y: "#FFF6E6" }} style={{ width: size, flex: "none" }} />;
}

/** A skill group card: pixel icon, title, and a list of skill chips. */
export function SkillGroup({ icon, color, title, skills }: { icon: keyof typeof ICONS; color: string; title: string; skills: string[] }) {
  return (
    <li className="pbox skill">
      <div className="skill__head">
        <Icon name={icon} color={color} />
        <h3>{title}</h3>
      </div>
      <ul className="chips">
        {skills.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </li>
  );
}

/** A credential badge: icon + label + small note. */
export function Credential({ icon, title, note, color = "#FFD25A" }: { icon: keyof typeof ICONS; title: string; note?: string; color?: string }) {
  return (
    <li className="pbox cred">
      <Icon name={icon} color={color} size={40} />
      <div>
        <h3>{title}</h3>
        {note && <p>{note}</p>}
      </div>
    </li>
  );
}

/** Big call-to-action box that sends people to a project's own website. */
export function Cta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="pbox cta" aria-labelledby={`cta-${href}`}>
      <h2 id={`cta-${href}`}>{title}</h2>
      <p>{text}</p>
      <a className="btn" href={href} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> (opens in a new tab)</span></a>
    </section>
  );
}
