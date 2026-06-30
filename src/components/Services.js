import React from "react";
import useReveal from "../hooks/useReveal";

function Services() {
  const [ref, visible] = useReveal();

  const services = [
    {
      tag: "web/",
      title: "Web Development",
      desc: "Fast, responsive websites — from landing pages to full e-commerce platforms.",
    },
    {
      tag: "app/",
      title: "App Development",
      desc: "Native-feel mobile apps with clean UI, logins, and backend-driven features.",
    },
    {
      tag: "game/",
      title: "Game Development",
      desc: "Interactive game builds across genres, tuned for performance and feel.",
    },
    {
      tag: "3d/",
      title: "3D Modeling",
      desc: "Detailed 3D assets and renders for products, environments, and characters.",
    },
  ];

  return (
    <section className="stack-section" id="services" ref={ref}>
      <div className={`stack-head ${visible ? "fade-in-up" : "pre-reveal"}`}>
        <div className="mono">/ what we build</div>
        <h2>Four disciplines. One studio.</h2>
      </div>
      <div className="stack">
        {services.map((s, i) => (
          <div
            className={`layer ${visible ? "fade-in-up" : "pre-reveal"} delay-${i}`}
            key={i}
          >
            <div className="tag">{s.tag}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;