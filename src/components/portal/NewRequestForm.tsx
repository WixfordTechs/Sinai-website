"use client";

import { useState } from "react";

type Kind = "Vehicle" | "Auto parts" | "Product" | "Shipping only";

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
        {(["Vehicle", "Auto parts", "Product", "Shipping only"] as Kind[]).map((k) => (
          <button type="button" key={k} className={k === kind ? "on" : ""} onClick={() => setKind(k)}>{k}</button>
        ))}
      </div>

      {kind === "Vehicle" && <>
        <label className="field">Buy from<select><option>U.S. dealership (recommended)</option><option>Auction – Copart / IAA</option><option>Either – advise me</option></select></label>
        <div className="p-2col">
          <label className="field">Make<input required placeholder="Toyota" /></label>
          <label className="field">Model<input required placeholder="Camry SE" /></label>
          <label className="field">Year<select>{years.map((y) => <option key={y}>{y}</option>)}</select></label>
          <label className="field">Max budget (USD)<input type="number" min={0} placeholder="15000" /></label>
        </div>
        <label className="field">Listing link or VIN (optional)<input placeholder="Cars.com, AutoTrader, CarGurus link – or Copart / IAA lot" /></label>
        <label className="field">Shipping method<select><option>Ocean – RoRo</option><option>Ocean – Shared container</option><option>Ocean – Full container (20ft / 40ft)</option><option>Not sure yet</option></select></label>
      </>}

      {kind === "Auto parts" && <>
        <label className="field">Vehicle VIN<input required placeholder="17-character VIN" /></label>
        <label className="field">Part description<input required placeholder="Front left headlight, alternator, engine…" /></label>
        <div className="p-2col">
          <label className="field">Preferred condition<select><option>New</option><option>Used – tested</option><option>Either – best value</option></select></label>
          <label className="field">Quantity<input type="number" min={1} defaultValue={1} required /></label>
        </div>
        <label className="field">Shipping method<select><option>Air – faster</option><option>Ocean – cheaper</option></select></label>
      </>}

      {kind === "Product" && <>
        <label className="field">Product name<input required placeholder="Generator, water filtration system, pump…" /></label>
        <div className="p-2col">
          <label className="field">Category<select><option>Industrial equipment</option><option>Machinery</option><option>Filtration systems</option><option>Electrical &amp; spares</option><option>Other</option></select></label>
          <label className="field">Quantity<input type="number" min={1} defaultValue={1} required /></label>
          <label className="field">Brand / model number<input placeholder="Optional" /></label>
          <label className="field">Budget (USD)<input type="number" min={0} placeholder="Optional" /></label>
        </div>
        <label className="field">Shipping method<select><option>Ocean – cheaper</option><option>Air – faster</option><option>Not sure yet</option></select></label>
      </>}

      {kind === "Shipping only" && <>
        <label className="field">What are you shipping?<select><option>Barrels</option><option>Boxes</option><option>General cargo</option><option>Vehicle I bought myself</option><option>Full container (20ft / 40ft)</option><option>Machinery / equipment</option><option>Mixed – vehicle + barrels / boxes</option></select></label>
        <label className="field">Shipping method<select><option>Ocean – Shared container</option><option>Ocean – Full container (20ft / 40ft)</option><option>Ocean – RoRo (vehicle)</option><option>Air cargo</option><option>Not sure yet</option></select></label>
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
        <small>{files.length ? files.join(", ") : kind === "Auto parts" ? "Photos of the part, its label or your vehicle – optional" : kind === "Product" ? "Photos, spec sheets or quotations – optional" : "Photos, screenshots, packing lists or invoices – optional"}</small>
      </label>
      <button className="p-btn full">Submit {kind.toLowerCase()} request</button>
    </form>
  );
}
