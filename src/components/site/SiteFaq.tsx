"use client";
import { useState } from "react";
import { faqs } from "@/lib/content";
import { Icon } from "./icons";

export default function SiteFaq() {
  const [open, setOpen] = useState(-1);
  return (
    <section className="s-section" id="faq">
      <div className="s-wrap s-faq">
        <div>
          <span className="s-eyebrow">FAQ</span>
          <h2 className="s-h2">Common questions</h2>
          <p className="s-muted">Can&apos;t find your answer? <a href="/contact" className="s-link">Contact our team</a>.</p>
        </div>
        <div className="s-faq-list">
          {faqs.map((f, i) => (
            <div key={f.q} className={`s-faq-item ${open === i ? "open" : ""}`}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}<Icon name="plus" size={18} />
              </button>
              {open === i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
