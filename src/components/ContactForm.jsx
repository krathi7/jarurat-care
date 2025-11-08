
import React, { useState } from "react";
import contactImg from "../assets/contact-form.jpg";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validateEmail = (email) => /^\S+@\S+\.\S+$/.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ ok: false, msg: "Please fill all fields." });
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus({ ok: false, msg: "Please enter a valid email." });
      return;
    }

    setStatus({ ok: true, msg: "Thanks — message received (demo)." });
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-grid">
        {/* LEFT — Contact Form */}
        <div className="contact-left">
          <h3>Contact Us</h3>

          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>

          {status && (
            <div
              className={`status ${status.ok ? "success" : "error"}`}
              role="status"
              aria-live="polite"
            >
              {status.msg}
            </div>
          )}
        </div>

        <div className="contact-right">
          <img
            src={contactImg}
            alt="Contact support illustration showing people helping each other"
            loading="lazy"
            style={{ width: "100%", height: "auto", borderRadius: "var(--radius)" }}
          />
        </div>
      </div>
    </section>
  );
}
