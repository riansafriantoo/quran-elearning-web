import { useState } from "react";
import { subscribeNewsletter } from "../../api/leadApi";
import { useToast } from "../../context/ToastContext.jsx";
import Button from "../common/Button.jsx";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await subscribeNewsletter({ email });
      showToast("Thanks! Check your inbox for next steps.", "success");
      setEmail("");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="newsletter" id="newsletter">
      <h2>Get a Free Trial Class</h2>
      <p>Leave your email and we'll send you a free trial session invite.</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Notify Me"}
        </Button>
      </form>
    </section>
  );
}
