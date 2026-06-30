import React, { useState } from "react";
import useReveal from "../hooks/useReveal";

function Contact() {
  const [ref, visible] = useReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `New Enquiry from ${formData.name}`;
    const body = `Name: ${formData.name}%0APhone: ${formData.phone}%0AEmail: ${formData.email}%0A%0AMessage:%0A${formData.message}`;

    window.location.href = `mailto:amaan.web.developer.8791@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;

    setMsg("Opening your email app — please hit Send to complete.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section className="contact" id="contact" ref={ref}>
      <div className={`contact-left ${visible ? "fade-in-up" : "pre-reveal"}`}>
        <h2>Let's start building.</h2>
        <p>
          Tell us what you need — web, app, game, or 3D — and we'll get back
          to you.
        </p>
        <div className="contact-info">
          <a href="tel:+918923531241">+91-8923531241</a>
          <a href="mailto:amaan.web.developer.8791@gmail.com">
            amaan.web.developer.8791@gmail.com
          </a>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={visible ? "fade-in-up delay-1" : "pre-reveal"}
      >
        <div className="field">
          <label htmlFor="name">NAME</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your name"
          />
        </div>
        <div className="field">
          <label htmlFor="email">EMAIL</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <label htmlFor="phone">PHONE NUMBER</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+91 ..."
          />
        </div>
        <div className="field">
          <label htmlFor="message">MESSAGE</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Tell us about your project..."
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">
          Send enquiry
        </button>
        <div className="form-msg">{msg}</div>
      </form>
    </section>
  );
}

export default Contact;