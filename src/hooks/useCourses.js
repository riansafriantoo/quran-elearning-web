import { useEffect, useState } from "react";
import { getCourses } from "../api/courseApi";

export function useCourses(level) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getCourses(level ? { level } : {})
      .then((data) => {
        if (active) setCourses(data.content || []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [level]);

  return { courses, loading, error };
}
