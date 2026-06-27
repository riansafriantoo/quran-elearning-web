import { useState } from "react";
import { useCourses } from "../../hooks/useCourses";
import CourseCard from "./CourseCard.jsx";
import Spinner from "../common/Spinner.jsx";

const LEVELS = [
  { label: "All Levels", value: "" },
  { label: "Beginner", value: "BEGINNER" },
  { label: "Intermediate", value: "INTERMEDIATE" },
  { label: "Advanced", value: "ADVANCED" },
];

export default function CourseList() {
  const [level, setLevel] = useState("");
  const { courses, loading, error } = useCourses(level || undefined);

  return (
    <section className="course-list" id="courses">
      <h2>Our Courses</h2>

      <div className="course-filters">
        {LEVELS.map((l) => (
          <button
            key={l.value}
            className={`filter-chip ${level === l.value ? "active" : ""}`}
            onClick={() => setLevel(l.value)}
          >
            {l.label}
          </button>
        ))}
      </div>

      {loading && <Spinner label="Loading courses..." />}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="course-grid">
          {courses.length === 0 ? (
            <p>No courses found for this level yet.</p>
          ) : (
            courses.map((course) => <CourseCard key={course.id} course={course} />)
          )}
        </div>
      )}
    </section>
  );
}
