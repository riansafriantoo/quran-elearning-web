import Button from "../common/Button.jsx";

function formatPrice(priceCents, currency) {
  if (!priceCents || priceCents === 0) return "Free";
  const amount = priceCents / 100;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: currency || "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CourseCard({ course, onRequestTrial }) {
  return (
    <div className="course-card">
      <img src={course.thumbnailUrl || "https://placehold.co/400x250?text=Course"} alt={course.title} loading="lazy"/>
      <div className="course-card-body">
        <span className="course-level">{course.level}</span>
        <h3>{course.title}</h3>
        <p>{course.summary}</p>
        <div className="course-meta">
          <span>{course.durationWeeks} weeks</span>
          <span>{formatPrice(course.priceCents, course.currency)}</span>
        </div>
        {course.instructor && (
          <p className="course-instructor">By {course.instructor.name}</p>
        )}
        <div className="btn-wrapper">
          <Button  variant="secondary" className="btn btn-primary" onClick={() => onRequestTrial(course)}>
            Request Free Trial
          </Button>
        </div>
      </div>
    </div>
  );
}
