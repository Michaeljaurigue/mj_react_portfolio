"use client";

import { useEffect, useState } from "react";

// Netlify Forms: the static copy in public/__forms.html registers this form at deploy time.
// Spam protection: Akismet (automatic) + the hidden honeypot field below.
const REASONS = [
  ["coffee", "Grab coffee in Chicago"],
  ["online", "Set up an online meeting"],
  ["pitch", "Pitch an idea or collab"],
  ["volunteer", "Volunteer or join a project"],
  ["hire", "Hire me (website, SEO, AI)"],
  ["hi", "Just saying hi"],
] as const;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [reason, setReason] = useState("hi");

  // Pre-select the reason when someone clicks a quest card (?reason=coffee)
  useEffect(() => {
    const sync = () => {
      const r = new URLSearchParams(window.location.search).get("reason");
      if (r && REASONS.some(([v]) => v === r)) setReason(r);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setReason("hi");
    } catch {
      setStatus("error");
    }
  }

  const label = REASONS.find(([v]) => v === reason)?.[1] ?? "Message";

  return (
    <form className="form" name="contact" method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" name="subject" value={`michaeljaurigue.com: ${label}`} />
      <p className="hp" aria-hidden="true">
        <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>
      <label htmlFor="c-reason">What&apos;s the quest?</label>
      <select id="c-reason" name="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
        {REASONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <label htmlFor="c-name">Name</label>
      <input id="c-name" name="name" type="text" required maxLength={80} autoComplete="name" />
      <label htmlFor="c-email">Email</label>
      <input id="c-email" name="email" type="email" required maxLength={120} autoComplete="email" />
      <label htmlFor="c-message">Message</label>
      <textarea id="c-message" name="message" required minLength={10} maxLength={5000} />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "SENDING..." : "▶ SEND"}
      </button>
      <p className="form__status" role="status" aria-live="polite">
        {status === "sent" && "MESSAGE DELIVERED! I'll get back to you soon."}
        {status === "error" && "Hmm, that didn't go through. Try again, or message me on Instagram @michaeljaurigue."}
      </p>
    </form>
  );
}
