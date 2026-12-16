"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { steps } from "@/lib/content";

export default function Steps() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), 6000);
    return () => clearTimeout(t);
  }, [active]);
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <Reveal className="section-head">
          <div className="left">
            <span className="eyebrow">How it works</span>
            <SplitWords className="h2" text="Four simple steps from request to delivery" />
          </div>
          <p className="right body">No middlemen and no guesswork. You approve every cost before we spend a cent.</p>
        </Reveal>
        <Reveal className="steps">
          <div className="steps-side" role="tablist">
            {steps.map((s, i) => (
              <div key={s.title} role="tab" tabIndex={0} aria-selected={active === i}
                className={`step ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)} onKeyDown={(e) => e.key === "Enter" && setActive(i)}>
                <div className="bar" key={active === i ? `a${active}` : "i"} />
                <span className="svc-num">0{i + 1}</span>
                <div className="h6">{s.title}</div>
                {active === i && <p className="small">{s.text}</p>}
              </div>
            ))}
          </div>
          <div className="steps-media">
            {steps.map((s, i) => (
              <div key={s.title} className={`layer ${active === i ? "active" : ""}`}>
                <Image src={s.img} alt={s.title} fill sizes="(max-width:809px) 100vw, 70vw" style={{ objectFit: "cover" }} />
              </div>
            ))}
            <div className="caption testi-fade" key={active}>
              <span className="eyebrow">Step 0{active + 1}</span>
              <div className="h5">{steps[active].title}</div>
              <p className="small">{steps[active].text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
