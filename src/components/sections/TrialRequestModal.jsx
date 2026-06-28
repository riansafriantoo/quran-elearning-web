import { useState } from "react";
import { requestTrial } from "../../api/leadApi";
import { useToast } from "../../context/ToastContext.jsx";
import Button from "../common/Button.jsx";

const INITIAL_FORM = { name: "", email: "", phone: "" };

export default function TrialRequestModal({ course, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  if (!course) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await requestTrial({ ...form, courseId: course.id });
      showToast(`Trial request sent for "${course.title}"! We'll be in touch.`, "success");
      onClose();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="trial-modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <h3 id="trial-modal-title">Request a Free Trial</h3>
        <p className="modal-subtitle">{course.title}</p>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            name="name"
            placeholder="Your name"
            required
            value={form.name}
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone number (optional)"
            value={form.phone}
            onChange={handleChange}
          />
          <Button type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Request Trial"}
          </Button>
        </form>
      </div>
    </div>
  );
}