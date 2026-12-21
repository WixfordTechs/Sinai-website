"use client";
import { FormEvent, useState } from "react";
import { Icon } from "./icons";

const stages = ["Received", "Warehouse Processing", "Dispatched", "In Transit", "Arrived", "Customs / Delivery", "Delivered"];

// Frontend only: real lookups arrive with the backend (M2). "SCW-24012" shows a sample result.
export default function TrackBox() {
  const [id, setId] = useState("");
  const [result, setResult] = useState<"" | "sample" | "login" | "empty">("");
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const v = id.trim().toUpperCase();
    setResult(!v ? "empty" : v === "SCW-24012" ? "sample" : "login");
  };
  return (
    <div className="s-card s-track">
      <form onSubmit={onSubmit} className="s-track-form">
        <label className="s-field">Tracking number
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. SCW-24012" />
        </label>
        <button className="s-btn s-btn-orange"><Icon name="search" size={16} />Track</button>
      </form>
      {result === "empty" && <div className="s-msg err">Please enter a tracking or order number.</div>}
      {result === "login" && <div className="s-msg">Live tracking for <b>{id.trim()}</b> is shown in your customer account. <a href="/login">Log in to see it →</a></div>}
      {result === "sample" && (
        <div className="s-track-result">
          <div className="s-live-head"><div><small>Demo shipment · sample data</small><b>SCW-24012 · 40ft container · 1 vehicle + 4 barrels</b></div><span className="s-pill gold">● In Transit</span></div>
          <ol className="s-mini-track wide">
            {stages.map((s, i) => <li key={s} className={i < 3 ? "done" : i === 3 ? "now" : ""}><i>{i < 3 && <Icon name="check" size={12} />}</i>{s}</li>)}
          </ol>
          <dl className="s-track-meta">
            <div><dt>Route</dt><dd>Newark, NJ → Tema Port</dd></div>
            <div><dt>Carrier</dt><dd>Ocean · container</dd></div>
            <div><dt>Estimated arrival</dt><dd>Shown in your account</dd></div>
          </dl>
          <p className="s-demo-note">Sample data for demonstration only – not a real customer shipment.</p>
        </div>
      )}
      <p className="s-muted small">Log in to your <a href="/login" className="s-link">customer account</a> to see documents, invoices and full shipment history. Try <b>SCW-24012</b> to see a demo result (sample data).</p>
    </div>
  );
}
