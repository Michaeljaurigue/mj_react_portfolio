import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { SOCIALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact MJ",
  description: "Send Michael Jaurigue a message about projects, collaborations, interviews or just to say hi.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <div className="page">
      <p className="page__kicker">The Mailbox</p>
      <h1 className="page__title">Send a message</h1>
      <p className="page__lead">Projects, collaborations, interview ideas, or just saying hi. I read every message.</p>
      <div className="pbox" style={{ maxWidth: 720 }}>
        <ContactForm />
      </div>
      <p style={{ marginTop: 28 }}>
        Or find me on{" "}
        {SOCIALS.map((s, i) => (
          <span key={s.href}>
            <a href={s.href} rel="me">{s.label}</a>
            {i < SOCIALS.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
    </div>
  );
}
