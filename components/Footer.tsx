import Link from "next/link";
import { NAV, PROJECT_PAGES, SOCIALS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="Footer" className="footer__links">
        {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
      </nav>
      <nav aria-label="Projects" className="footer__links">
        {PROJECT_PAGES.map((p) => <Link key={p.href} href={p.href}>{p.name}</Link>)}
      </nav>
      <nav aria-label="Social" className="footer__links">
        {SOCIALS.map((s) => (
          <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer me">{s.label}</a>
        ))}
      </nav>
      <p className="footer__copy">© {new Date().getFullYear()} Michael Jaurigue · Chicago, IL</p>
    </footer>
  );
}
