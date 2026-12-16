"use client";

import { useState } from "react";

type Kind = "Vehicle" | "Auto parts" | "Shipping only";

const years = Array.from({ length: 30 }, (_, i) => String(2026 - i));

export default function NewRequestForm({ onSubmit }: { onSubmit: (kind: Kind) => void }) {
  const [kind, setKind] = useState<Kind>("Vehicle");
  const [files, setFiles] = useState<string[]>([]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setFiles([]);
    onSubmit(kind);
  };

  return (
    <form className="p-form" onSubmit={submit}>
      <div className="p-seg" role="tablist">
        {(["Vehicle", "Auto parts", "Shipping only"] as Kind[]).map((k) => (
          <button type="button" key={k} className={k === kind ? "on" : ""} onClick={() => setKind(k)}>{k}</button>
        ))}
      </div>

      {kind === "Vehicle" && <>
        <div className="p-2col">
          <label className="field">Make<input required placeholder="Toyota" /></label>
          <label className="field">Model<input required placeholder="Camry SE" /></label>
          <label className="field">Year<select>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
          <label className="field">Max budget (USD)<input type="number" min={0} placeholder="15000" /></label>
        </div>
        <label className="field">Listing link or VIN (optional)<input placeholder="cars.com, Copart, IAA link or 17-digit VIN" /></label>
        <label className="field">Shipping method<select><option>Ocean – RoRo</option><option>Ocean – Container</option><option>Not sure yet</option></select></label>
      </>}

      {kind === "Auto parts" && <>
        <label className="field">Part name<input required placeholder="Alternator, headlight, engine…" /></label>
        <div className="p-2col">
          <label className="field">Part number (optional)<input placeholder="OEM or RockAuto no." /></label>
          <label className="field">Quantity<input type="number" min={1} defaultValue={1} /></label>
          <label className="field">For vehicle<input required placeholder="Honda Accord 2016" /></label>
          <label className="field">Condition<select><option>New</option><option>Used – tested</option><option>Either</option></select></label>
        </div>
        <label className="field">Shipping method<select><option>Air – faster</option><option>Ocean – cheaper</option></select></label>
      </>}

      {kind === "Shipping only" && <>
        <label className="field">What are you shipping?<select><option>Vehicle I bought myself</option><option>Personal effects / boxes</option><option>Auto parts</option><option>Other cargo</option></select></label>
        <div className="p-2col">
          <label className="field">Pickup (U.S. city, state)<input required placeholder="Woodbridge, VA" /></label>
          <label className="field">Destination<input required placeholder="Tema / Accra / Kumasi" /></label>
          <label className="field">Packages<input type="number" min={1} defaultValue={1} /></label>
          <label className="field">Est. weight (lbs)<input type="number" min={0} placeholder="120" /></label>
        </div>
      </>}

      <label className="field">Delivery city in Ghana<input placeholder="Accra" /></label>
      <label className="field">Notes<textarea placeholder="Colour, mileage, condition, deadline…" /></label>
      <label className="p-drop">
        <input type="file" multiple hidden onChange={(e) => setFiles(Array.from(e.target.files ?? []).map((f) => f.name))} />
        <b>📎 Attach photos or documents</b>
        <small>{files.length ? files.join(", ") : "Screenshots, invoices, part photos – optional"}</small>
      </label>
      <button className="p-btn full">Submit {kind.toLowerCase()} request</button>
    </form>
  );
}
