import { useTestimonials } from "../../hooks/useTestimonials";
import Spinner from "../common/Spinner.jsx";

function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </div>
  );
}

export default function Testimonials() {
  const { testimonials, loading, error } = useTestimonials(true);

  return (
    <section className="testimonials" id="testimonials">
      <h2>What Our Students Say</h2>

      {loading && <Spinner label="Loading testimonials..." />}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.id}>
              <img
                src={t.studentPhotoUrl || "https://placehold.co/100x100?text=Student"}
                alt={t.studentName}
                className="testimonial-avatar"
              />
              <Stars rating={t.rating || 5} />
              <p className="testimonial-quote">"{t.quote}"</p>
              <p className="testimonial-name">{t.studentName}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
