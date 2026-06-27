export default function Hero() {
  const scrollToSignup = () => {
    document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>Learn the Qur'an, Anywhere, At Your Own Pace</h1>
        <p>
          Structured Tahsin, Tajweed, and memorization courses guided by
          certified instructors — built for busy adults and growing families.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={scrollToSignup}>
            Start Free Trial
          </button>
          <a href="#courses" className="btn btn-secondary">
            Browse Courses
          </a>
        </div>
      </div>
    </section>
  );
}
