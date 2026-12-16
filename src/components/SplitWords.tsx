"use client";
import { useEffect, useRef, useState, ElementType } from "react";

// Word-by-word text reveal, as on the reference headings.
export default function SplitWords({ text, as: Tag = "h2", className = "", step = 45 }:
  { text: string; as?: ElementType; className?: string; step?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${className} ${shown ? "in" : ""}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="word" style={{ transitionDelay: `${i * step}ms` }}>{w}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}
