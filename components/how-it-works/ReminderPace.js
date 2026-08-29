"use client";

import { useEffect, useRef, useState } from "react";

// Purely decorative supplement to the "Week 1-2 -> after a consistent
// pattern" text visual below it: a row of dots that starts mostly lit
// (frequent) and settles to a couple lit (fewer) once scrolled into view.
export default function ReminderPace() {
  const ref = useRef(null);
  const [activeCount, setActiveCount] = useState(6);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setActiveCount(2);
      return;
    }

    let timeoutId;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            timeoutId = setTimeout(() => setActiveCount(2), 850);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div ref={ref} className="flex items-center justify-center gap-1.5" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full transition-all duration-700 ease-out ${
            i < activeCount ? "bg-brand-600 opacity-100" : "bg-brand-900/10 opacity-100"
          }`}
        />
      ))}
    </div>
  );
}
