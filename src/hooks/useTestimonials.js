import { useEffect, useState } from "react";
import { getTestimonials } from "../api/leadApi";

export function useTestimonials(featuredOnly = true) {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    getTestimonials(featuredOnly)
      .then((data) => {
        if (active) setTestimonials(data || []);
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
  }, [featuredOnly]);

  return { testimonials, loading, error };
}
