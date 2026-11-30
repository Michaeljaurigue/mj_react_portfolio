import React from "react";
import "../../App/App.css";
import "./About.css";
import "../../HeroSection/HeroSection.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about__container-text">
        <br />
        <br />
        <br />
        <h1>Hey, I'm MJ</h1>
      </div>
      <div className="about__container-text">
        <p>
          I'm a Chicago founder who has spent the last ten years building{" "}
          <a
            href="https://sparkysteps.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sparky Steps
          </a>
          , a dog walking and pet sitting company, one walk at a time.
        </p>
      </div>
      <div className="about__container-text">
        <p>
          Running a local service business taught me more about marketing than
          any classroom did (and I have two degrees in this stuff). So I started{" "}
          <a
            href="https://mapdropdigital.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            MapDrop Digital
          </a>
          : local SEO and websites for small businesses and nonprofits, built by
          someone who has actually had to fill a schedule.
        </p>
      </div>
      <div className="about__container-text">
        <p>
          Outside of work, I make art and{" "}
          <a
            href="https://medium.com/@jaurigue.michael"
            target="_blank"
            rel="noopener noreferrer"
          >
            write on Medium
          </a>{" "}
          about philosophy and how real people use big ideas to build
          businesses and live well. I'm building all of it in public, so come
          say hi. 🌟🌎
        </p>
      </div>
    </div>
  );
}
