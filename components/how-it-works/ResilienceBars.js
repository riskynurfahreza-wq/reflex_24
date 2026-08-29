"use client";

import { useEffect, useRef, useState } from "react";

// Indicators: [{ key, label, segments (0-10) }]
// Bars fill from 0 -> displayed level once the card enters the viewport.
// This is illustrative-example data, not a live score — see the caption
// rendered by the parent ("Indicators of skill development, not
// diagnostic scores.").
export default function ResilienceBars({ indicators }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-3">
      {indicators.map((r, rowIndex) => (
        <div key={r.key}>
          <p id={`resilience-${r.key}`} className="mb-1 text-[11px] text-brand-900/60">
            {r.label}
          </p>
          <div
            role="progressbar"
            aria-labelledby={`resilience-${r.key}`}
            aria-valuemin={0}
            aria-valuemax={10}
            aria-valuenow={visible ? r.segments : 0}
            className="flex gap-0.5"
          >
            {Array.from({ length: 10 }).map((_, seg) => (
              <span
                key={seg}
                style={{ transitionDelay: `${rowIndex * 90 + seg * 12}ms` }}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ease-out ${
                  visible && seg < r.segments ? "bg-brand-600" : "bg-brand-900/10"
                }`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
