"use client";
import { FormEvent, useState } from "react";
import Reveal from "./Reveal";

const stages = ["Received", "Warehouse Processing", "Dispatched", "In Transit", "Arrived", "Customs/Delivery", "Delivered"];

// Frontend placeholder: real lookups come with the backend (M2).
export default function Track() {
  const [msg, setMsg] = useState("");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = new FormData(e.currentTarget).get("id")?.toString().trim();
    setMsg(id ? `Live tracking for "${id}" will be available once you're signed in to your customer account.` : "Please enter a tracking or order number.");
  };
  return (
    <section className="section" id="track" style={{ paddingTop: 0 }}>
      <Reveal className="container" style={{ background: "var(--navy)", color: "var(--white)", borderRadius: 2, padding: "50px var(--pad-x)" }}>
        <div className="section-head" style={{ marginBottom: 30 }}>
          <div className="left">
            <span className="eyebrow light">Track order</span>
            <h2 className="h2">Where is my shipment?</h2>
          </div>
          <form onSubmit={onSubmit} style={{ display: "flex", gap: 2, width: "100%", maxWidth: 480 }}>
            <label className="field" style={{ flex: 1 }}>
              <span style={{ position: "absolute", left: -9999 }}>Tracking number</span>
              <input name="id" placeholder="Enter order or tracking number" />
            </label>
            <button className="submit" style={{ width: "auto", background: "var(--orange)" }}>Track</button>
          </form>
        </div>
        {msg && <p className="small" style={{ color: "var(--gold)", marginBottom: 20 }}>{msg}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {stages.map((s, i) => (
            <span key={s} style={{ padding: "6px 10px", background: "rgba(255,255,255,.08)", borderRadius: 2, fontSize: 14 }}>
              <b style={{ color: "var(--orange)", fontWeight: 500 }}>0{i + 1}</b> {s}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
