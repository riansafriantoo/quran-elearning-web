import { useState } from "react";
import { submitContactForm } from "../../api/leadApi";
import { useToast } from "../../context/ToastContext.jsx";
import Button from "../common/Button.jsx";

const INITIAL_FORM = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitContactForm(form);
      showToast("Message received, we'll get back to you soon!", "success");
      setForm(INITIAL_FORM);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact">
      <h2>Have Questions?</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone number (optional)"
          value={form.phone}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="How can we help?"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </section>
  );
}
