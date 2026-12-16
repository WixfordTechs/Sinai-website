"use client";
import { useEffect, useRef, useState, ElementType, ReactNode, CSSProperties } from "react";

// Fade-up on scroll (mirrors the Framer "appear" effect: 40px rise).
// "in" is kept in React state so re-renders (e.g. accordion open/close) never remove it.
export default function Reveal({ as: Tag = "div", className = "", delay = 0, style, children, ...rest }:
  { as?: ElementType; className?: string; delay?: number; style?: CSSProperties; children: ReactNode; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms`, ...style } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
