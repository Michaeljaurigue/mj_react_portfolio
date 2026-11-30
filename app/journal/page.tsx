import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Writing by Michael Jaurigue on applied wisdom, local marketing and entrepreneurship, plus interviews with Chicago business owners.",
  alternates: { canonical: "/journal/" },
};

export default function Journal() {
  return (
    <div className="page">
      <p className="page__kicker">The Library</p>
      <h1 className="page__title">Journal</h1>
      <div className="scroll" style={{ maxWidth: 820 }}>
        <p>
          This is where my writing will live: <strong>Ideas</strong>, on philosophy and applied wisdom, and{" "}
          <strong>Playbook</strong>, on local marketing and running a small business.
        </p>
        <p>
          I&apos;m also starting a series of conversations with Chicago business owners about how they grew up, why they
          started, and the philosophy they live and work by.
        </p>
        <h2>Read now</h2>
        <p>
          Until the first posts land here, you can find my essays on{" "}
          <a href="https://medium.com/@jaurigue.michael">Medium</a>.
        </p>
      </div>
    </div>
  );
}
