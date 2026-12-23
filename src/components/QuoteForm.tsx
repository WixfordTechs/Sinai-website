"use client";
import Image from "next/image";
import { FormEvent, useState } from "react";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { contact } from "@/lib/content";

// Posts to /api/quote (emails the team when configured) with a WhatsApp fallback.
export default function QuoteForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err" | "fail">("idle");
  const [delivered, setDelivered] = useState(false);
  const [waText, setWaText] = useState("");
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { setState("err"); form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setWaText(
      `Hello Sinai CargoWave, I'd like a quote.
Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email}
Service: ${data.service}` +
      (data.origin ? `
From: ${data.origin}` : "") + (data.destination ? `
To: ${data.destination}` : "") +
      (data.weight ? `
Weight: ${data.weight} kg` : "") + (data.date ? `
Ship date: ${data.date}` : "") +
      (data.message ? `
Details: ${data.message}` : ""));
    setState("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(String(res.status));
      setDelivered(Boolean((await res.json()).delivered));
      setState("ok");
      form.reset();
    } catch {
      setState("fail");
    }
  };
  const waLink = `https://wa.me/${contact.whatsapp[0].wa}?text=${encodeURIComponent(waText)}`;
  return (
    <section className="section" id="quote">
      <div className="container">
        <Reveal className="quote-box">
          <div className="quote-form-wrap">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="eyebrow">Get a quote</span>
              <SplitWords className="h2" text="Request a shipping quote" />
              <p className="body" style={{ maxWidth: 450 }}>Tell us what you are shipping and we'll send an itemised quotation within one business day.</p>
            </div>
            <form className="form" method="post" onSubmit={onSubmit} noValidate>
              <div className="form-title">Contact details</div>
              <label className="field">Full name<input name="name" required placeholder="Kwame Mensah" /></label>
              <label className="field">Email<input name="email" type="email" required placeholder="you@example.com" /></label>
              <label className="field full">Phone / WhatsApp<input name="phone" type="tel" required placeholder="+233 ..." /></label>
              <div className="form-title">Shipment details</div>
              <label className="field">Origin (USA)<input name="origin" placeholder="City or port, e.g. Baltimore" /></label>
              <label className="field">Destination<input name="destination" defaultValue="Tema, Ghana" /></label>
              <label className="field">Service
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Vehicle sourcing &amp; purchasing</option>
                  <option>Auto parts sourcing &amp; procurement</option>
                  <option>General product &amp; industrial equipment procurement</option>
                  <option>Vehicle pickup &amp; transportation</option>
                  <option>Air cargo shipping</option>
                  <option>Ocean freight – RoRo</option>
                  <option>Ocean freight – barrels, boxes &amp; general cargo</option>
                  <option>Ocean freight – full container (20ft / 40ft)</option>
                  <option>Warehousing &amp; cargo consolidation</option>
                  <option>Door-to-door, customs clearance &amp; delivery</option>
                </select>
              </label>
              <label className="field">Estimated weight (kg)<input name="weight" type="number" min="0" placeholder="e.g. 1500" /></label>
              <label className="field full">Preferred ship date<input name="date" type="date" /></label>
              <label className="field full">Message<textarea name="message" placeholder="Listing link, VIN, part numbers or anything else we should know" /></label>
              <label className="check full"><input type="checkbox" name="consent" required />I agree to be contacted by Sinai CargoWave about this request.</label>
              {state === "ok" && (delivered
                ? <div className="form-msg ok">Thank you! Your request has been sent. We&apos;ll reply within one business day. <a href={waLink} target="_blank" rel="noreferrer"><b>Need it faster? Chat on WhatsApp →</b></a></div>
                : <div className="form-msg ok">Almost done! Tap below to send your request to our team on WhatsApp – your details are already filled in. <a href={waLink} target="_blank" rel="noreferrer"><b>Send on WhatsApp →</b></a></div>)}
              {state === "fail" && <div className="form-msg err">We couldn&apos;t send your request. <a href={waLink} target="_blank" rel="noreferrer"><b>Send it on WhatsApp instead →</b></a></div>}
              {state === "err" && <div className="form-msg err">Please fill in the required fields and use a valid email address.</div>}
              <button className="submit full" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Submit request"}</button>
            </form>
          </div>
          <div className="quote-img"><Image src="/images/quote.jpg" alt="Shipping containers" fill sizes="(max-width:1199px) 100vw, 50vw" style={{ objectFit: "cover" }} /></div>
        </Reveal>
      </div>
    </section>
  );
}
