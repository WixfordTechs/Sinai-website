"use client";
import Image from "next/image";
import { useState } from "react";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { services, contact } from "@/lib/content";

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal className="section-head">
          <div className="left">
            <span className="eyebrow">Our services</span>
            <SplitWords className="h2" text="Everything from purchase to your driveway" />
          </div>
          <p className="right body">Use one service or let us handle the whole job. Every request comes with a clear, itemised quotation.</p>
        </Reveal>
        <div className="services">
          <Reveal className="services-side">
            <div className="img"><Image src="/images/services.jpg" alt="Cargo handling" fill sizes="(max-width:1199px) 50vw, 350px" style={{ objectFit: "cover" }} /></div>
            <div className="help">
              <h3 className="h5">Need help choosing?</h3>
              <p className="body">Message us on WhatsApp and our team in the USA or Ghana will reply quickly.</p>
              <Button href={`https://wa.me/${contact.whatsapp[0].wa}`} variant="dark">Chat on WhatsApp</Button>
            </div>
          </Reveal>
          <div className="services-list">
            {services.map((s, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={s.title} className={`svc ${isOpen ? "open" : ""}`} delay={i * 60}>
                  <button className="svc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="svc-num">0{i + 1}</span>
                    <span className="svc-title"><span className="h5">{s.title}</span><span className="plus" /></span>
                  </button>
                  <div className="svc-body"><div>
                    <div className="svc-content">
                      <p className="body">{s.text}</p>
                      <div className="svc-links"><Button href={`/services/${s.slug}`} size="sm">Explore service</Button><a href={s.href} className="svc-link">{s.cta} →</a></div>
                      <div className="img"><Image src={s.img} alt={s.alt} fill sizes="(max-width:809px) 90vw, 550px" style={{ objectFit: "cover" }} /></div>
                    </div>
                  </div></div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
