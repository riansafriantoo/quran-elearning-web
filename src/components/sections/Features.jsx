const FEATURES = [
  {
    title: "Certified Instructors",
    description: "Learn from instructors with verified ijazah and years of teaching experience.",
    icon: "📜",
  },
  {
    title: "Flexible Scheduling",
    description: "Live sessions scheduled around your week — no rigid timetables.",
    icon: "🕒",
  },
  {
    title: "Personalized Feedback",
    description: "Weekly 1-on-1 correction sessions so mistakes don't go unnoticed.",
    icon: "🎯",
  },
  {
    title: "Progress Tracking",
    description: "Clear weekly targets and milestones so you always know where you stand.",
    icon: "📈",
  },
];

export default function Features() {
  return (
    <section className="features">
      <h2>Why Learn With Us</h2>
      <div className="features-grid">
        {FEATURES.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <span className="feature-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
