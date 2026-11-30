import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/michaeljaurigue/",
    icon: "fab fa-instagram",
    className: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mjaurigue",
    icon: "fab fa-facebook-f",
    className: "facebook",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mjaurigue/",
    icon: "fab fa-linkedin",
    className: "linkedin",
  },
  {
    label: "Medium",
    href: "https://medium.com/@jaurigue.michael",
    icon: "fab fa-medium",
    className: "medium",
  },
];

function Footer() {
  return (
    <div className="footer-container">
      <div className="footer_container_items">
        <div className="social-media-wrap">
          <div className="footer-logo">
            <Link to="/" className="social-logo">
              MJ
            </Link>
          </div>
          <div className="footer-link-items">
            <Link className="footer-link-item" to="/projects">
              Projects
            </Link>
            <Link className="footer-link-item" to="/artwork">
              Artwork
            </Link>
            <Link className="footer-link-item" to="/contact">
              Contact
            </Link>
          </div>
          <small className="website-rights">
            Michael Jaurigue © {new Date().getFullYear()}
          </small>
          <div className="social-icons">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                className={`social-icon-link ${s.className}`}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
