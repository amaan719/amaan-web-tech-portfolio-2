import React from "react";
import useReveal from "../hooks/useReveal";

function Testimonials() {
  const [ref, visible] = useReveal();

  const reviews = [
    {
      quote:
        "Amaan Web Tech turned our idea into a working site in days, not weeks. Communication was clear the whole way.",
      who: "R. Sharma",
      role: "Founder, local business",
    },
    {
      quote:
        "They handled our app's login system and dashboard without any hand-holding needed. Solid execution.",
      who: "P. Verma",
      role: "Startup client",
    },
    {
      quote:
        "Good value for the price, and the free training after launch actually helped us manage things ourselves.",
      who: "A. Khan",
      role: "Small business owner",
    },
  ];

  return (
    <section className="testimonials" ref={ref}>
      <div className={`stack-head ${visible ? "fade-in-up" : "pre-reveal"}`}>
        <div className="mono">/ what clients say</div>
        <h2>Trusted by builders</h2>
      </div>
      <div className="t-grid">
        {reviews.map((r, i) => (
          <div
            className={`t-card ${visible ? "fade-in-up" : "pre-reveal"} delay-${i}`}
            key={i}
          >
            <p className="quote">{r.quote}</p>
            <div className="who">
              <b>{r.who}</b> — {r.role}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;