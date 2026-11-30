import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm(
        "service_nw1swus",
        "template_uc3g4zc",
        form.current,
        "eOAE3Sm7wN_Zd8yAQ"
      )
      .then(
        () => {
          setStatus("sent");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          setStatus("error");
        }
      );
  };

  return (
    <div>
      <video src="/videos/video-2.mp4" autoPlay loop muted />
      <div className="contact">
        <div className="contact-container">
          <h1 className="contact_header">Contact Me</h1>
          <form className="form" ref={form} onSubmit={sendEmail}>
            <label>Name</label>
            <input required maxLength="50" type="text" name="from_name" />
            <label>Email</label>
            <input required maxLength="100" type="email" name="user_email" />
            <label>Message</label>
            <textarea required name="message" />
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
