"use client";
import { useState } from "react";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="container faq">
        <Reveal className="faq-side">
          <span className="eyebrow">FAQ</span>
          <SplitWords className="h2" text="Questions? We have answers" />
          <p className="body" style={{ maxWidth: 450 }}>Can't find what you need? Contact our team in the USA or Ghana.</p>
          <div><Button href="/contact" variant="dark">Contact us</Button></div>
        </Reveal>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <Reveal key={f.q} className={`faq-item ${open === i ? "open" : ""}`} delay={i * 60}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="h6">{f.q}</span><span className="plus" />
              </button>
              <div className="faq-a"><div><p className="body">{f.a}</p></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
