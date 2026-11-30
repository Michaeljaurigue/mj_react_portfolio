import React, { useState } from "react";
import "./Contact.css";

// Submissions go to Netlify Forms (spam-filtered by Akismet, plus a honeypot).
// Email notifications are set in Netlify: Forms > Submission notifications.
const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.target;
    setStatus("sending");

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(formEl)).toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setStatus("sent");
      formEl.reset();
    } catch (err) {
      console.log(err);
      setStatus("error");
    }
  };

  return (
    <div>
      <video src="/videos/video-2.mp4" autoPlay loop muted />
      <div className="contact">
        <div className="contact-container">
          <h1 className="contact_header">Contact Me</h1>
          <form className="form" name="contact" method="POST" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact" />
            <input
              type="hidden"
              name="subject"
              value="New message from michaeljaurigue.com"
            />
            {/* Honeypot: hidden from people, bots fill it in and get rejected */}
            <p className="contact__hp" aria-hidden="true">
              <label>
                Leave this empty:{" "}
                <input name="bot-field" tabIndex="-1" autoComplete="off" />
              </label>
            </p>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              required
              maxLength="80"
              type="text"
              name="name"
              autoComplete="name"
            />
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              required
              maxLength="120"
              type="email"
              name="email"
              autoComplete="email"
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              required
              minLength="10"
              maxLength="5000"
              name="message"
            />
            <input
              className="contact__button"
              type="submit"
              value={status === "sending" ? "Sending..." : "Send"}
              disabled={status === "sending"}
            />
            {status === "sent" && (
              <p className="contact__status">
                Thanks! Your message is in. I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="contact__status">
                Hmm, that didn't go through. Try again, or reach me on
                Instagram @michaeljaurigue.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
