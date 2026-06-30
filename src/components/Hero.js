import React from "react";
import amaanImage from "../assets/amaan.jpeg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text fade-in-up">
        <div className="eyebrow">BUILD STUDIO — WEB / APP / GAME / 3D</div>
        <h1>
          We build the <em>full stack</em> of what you imagine.
        </h1>
        <p>
          Amaan Web Tech designs and ships websites, mobile apps, games, and 3D
          assets — one team, every layer of the build.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            Get started
          </a>
          <span className="scroll-hint">scroll to see what we build ↓</span>
        </div>
      </div>

      <div className="hero-image fade-in-up delay-1">
        <img src={amaanImage} alt="Amaan Web Tech" className="floating" />
      </div>
    </section>
  );
}

export default Hero;