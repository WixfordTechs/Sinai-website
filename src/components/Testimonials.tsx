"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { Star } from "./Icons";
import { testimonials } from "@/lib/content";

const DURATION = 7000;

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const go = (k: number) => setI((k + n) % n);

  // Auto-advance; pauses while hovered or focused.
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(id);
  }, [i, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = testimonials[i];
  return (
    <section className="section" id="testimonials">
      <div className="container testi">
        <Reveal className="testi-side">
          <span className="eyebrow">What customers say</span>
          <SplitWords className="h2" text="Trusted on both sides of the ocean" />
          <p className="body">Car buyers, parts dealers and families in Ghana and the USA use Sinai CargoWave to buy and ship with confidence.</p>
          <div className="testi-nav">
            <button onClick={() => go(i - 1)} aria-label="Previous review">←</button>
            <span><b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
            <button onClick={() => go(i + 1)} aria-label="Next review">→</button>
          </div>
        </Reveal>

        <Reveal className="testi-card" delay={150}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
          <div className="testi-top">
            <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, k) => <Star key={k} />)}</div>
            <span className="testi-tag">{t.tag}</span>
          </div>
          <div className="testi-fade" key={i} aria-live="polite">
            <span className="testi-mark" aria-hidden="true">“</span>
            <p className="testi-quote">{t.quote}</p>
            <div className="testi-person">
              <span className="testi-photo"><Image src={t.img} alt="" fill sizes="56px" style={{ objectFit: "cover", objectPosition: "top" }} /></span>
              <div><b>{t.name}</b><span>{t.role}</span></div>
            </div>
          </div>
          <div className="testi-people">
            {testimonials.map((p, k) => (
              <button key={p.name} className={`testi-dot ${k === i ? "active" : ""}`} onClick={() => go(k)} aria-label={`Show review from ${p.name}`}>
                <span className="testi-av"><Image src={p.img} alt="" fill sizes="40px" style={{ objectFit: "cover", objectPosition: "top" }} /></span>
                <span className="testi-bar"><i style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" }} /></span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
