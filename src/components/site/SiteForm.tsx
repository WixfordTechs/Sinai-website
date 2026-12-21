"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import { sendRequest, whatsappLink, type RequestData } from "@/lib/sendRequest";
import { Icon } from "./icons";

type Field = { name: string; label: string; type?: string; placeholder?: string; required?: boolean; options?: string[]; full?: boolean; area?: boolean };
export type FormKind = "vehicle" | "parts" | "product" | "shipping" | "contact";

// Upload limits (checked in the browser). Files are kept on the page only: storing them
// with the request needs the backend (M2), so until then the team asks for them on WhatsApp.
const MAX_FILES = 5;
const MAX_MB = 10;
const ACCEPT = "image/*,.pdf,.doc,.docx,.xls,.xlsx";

const years = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

const SPEC: Record<FormKind, { service: string; title: string; text: string; button: string; buyMode?: boolean; uploads?: string; fields: Field[] }> = {
  vehicle: {
    service: "Vehicle sourcing + shipping",
    title: "Vehicle request form",
    text: "Tell us what you're looking for – a link, VIN or just the make and model.",
    button: "Submit vehicle request",
    buyMode: true,
    uploads: "Photos, screenshots of the listing, or documents (optional)",
    fields: [
      { name: "source", label: "Where should we buy?", options: ["U.S. dealership (recommended)", "Auction – Copart / IAA", "Either – advise me"], full: true },
      { name: "link", label: "Listing link, VIN or stock number", placeholder: "e.g. https://www.cars.com/vehicledetail/… or VIN", full: true },
      { name: "make", label: "Make", placeholder: "Toyota", required: true },
      { name: "model", label: "Model", placeholder: "Camry", required: true },
      { name: "year", label: "Year", options: ["Any", ...years] },
      { name: "mileage", label: "Max mileage", options: ["Up to 60,000 mi", "Up to 100,000 mi", "Up to 150,000 mi", "Any"] },
      { name: "budget", label: "Budget (USD)", type: "number", placeholder: "18000" },
      { name: "destination", label: "Destination", placeholder: "Accra, Ghana" },
    ],
  },
  // Auto parts: Sinai CargoWave sources, buys and ships every part itself. Customers only
  // describe what they need; supplier choice, cost and margin stay in the admin dashboard.
  parts: {
    service: "Auto parts procurement",
    title: "Parts request form",
    text: "Give us your VIN and describe the part. We find it, check that it fits and send you a quotation.",
    button: "Submit parts request",
    uploads: "Photos of the part, its label or your vehicle (optional)",
    fields: [
      { name: "vin", label: "Vehicle VIN", placeholder: "17-character VIN", required: true, full: true },
      { name: "part", label: "Part description", placeholder: "e.g. Front left headlight, alternator, 2.5L engine…", required: true, full: true },
      { name: "condition", label: "Preferred condition", options: ["New", "Used – tested", "Either – best value"] },
      { name: "qty", label: "Quantity", type: "number", placeholder: "1", required: true },
      { name: "destination", label: "Delivery city in Ghana", placeholder: "Accra" },
    ],
  },
  product: {
    service: "General product sourcing",
    title: "Product sourcing request",
    text: "Industrial equipment, machinery, filtration systems or any other product – tell us what you need.",
    button: "Submit product request",
    buyMode: true,
    uploads: "Photos, specification sheets or quotations (optional)",
    fields: [
      { name: "product", label: "Product name", placeholder: "Generator, water filtration system, pump…", required: true, full: true },
      { name: "category", label: "Category", options: ["Industrial equipment", "Machinery", "Filtration systems", "Electrical & spares", "Other"] },
      { name: "brand", label: "Brand / model number", placeholder: "e.g. Pentair FNI-…" },
      { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
      { name: "budget", label: "Budget (USD)", type: "number", placeholder: "2500" },
      { name: "link", label: "Supplier or product link (optional)", placeholder: "https://…" },
      { name: "destination", label: "Destination", placeholder: "Accra, Ghana" },
    ],
  },
  shipping: {
    service: "Shipping only",
    title: "Shipping quote request",
    text: "Bought something already? Tell us what to ship and where.",
    button: "Request shipping quote",
    uploads: "Photos of the cargo, packing list or invoice (optional)",
    fields: [
      { name: "cargoType", label: "What are you shipping?", options: ["Barrels", "Boxes", "General cargo", "Vehicle", "Full container (20ft / 40ft)", "Machinery / equipment", "Mixed – vehicle + barrels / boxes"], full: true },
      { name: "pickup", label: "Pickup location", placeholder: "City or address in the U.S.", required: true },
      { name: "destination", label: "Destination", placeholder: "Tema, Ghana", required: true },
      { name: "cargo", label: "Cargo description", placeholder: "e.g. 3 barrels + 2 large boxes, or 2015 Toyota Camry", required: true, full: true },
      { name: "method", label: "Shipping method", options: ["Ocean – Shared container", "Ocean – Full container (20ft / 40ft)", "Ocean – RoRo (vehicle)", "Air cargo", "Not sure yet"] },
      { name: "qty", label: "Quantity", placeholder: "Number of items / packages" },
      { name: "dims", label: "Dimensions (L × W × H)", placeholder: "in inches" },
      { name: "weight", label: "Weight", placeholder: "lbs" },
    ],
  },
  contact: {
    service: "General enquiry",
    title: "Send us a message",
    text: "We usually reply within one business day.",
    button: "Send message",
    fields: [{ name: "topic", label: "Topic", options: ["General question", "Vehicle sourcing", "Auto parts", "Shipping", "My order / payment", "Partnership"], full: true }],
  },
};

const BASE_LABELS = { name: "Name", phone: "Phone", email: "Email" };

export default function SiteForm({ kind }: { kind: FormKind }) {
  const spec = SPEC[kind];
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err" | "fail">("idle");
  const [delivered, setDelivered] = useState(false);
  const [wa, setWa] = useState("");
  const [buy, setBuy] = useState("CargoWave buys for me");
  const [files, setFiles] = useState<File[]>([]);
  const [fileErr, setFileErr] = useState("");
  const [sentFiles, setSentFiles] = useState(0);

  const addFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    const tooBig = picked.filter((f) => f.size > MAX_MB * 1024 * 1024);
    const ok = picked.filter((f) => f.size <= MAX_MB * 1024 * 1024 && !files.some((x) => x.name === f.name && x.size === f.size));
    const next = [...files, ...ok].slice(0, MAX_FILES);
    setFiles(next);
    setFileErr(tooBig.length ? `${tooBig.map((f) => f.name).join(", ")} is larger than ${MAX_MB} MB.` : files.length + ok.length > MAX_FILES ? `You can attach up to ${MAX_FILES} files.` : "");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { setState("err"); form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form)) as RequestData;
    const fields = [...spec.fields, ...(spec.buyMode ? [{ name: "buy", label: "How to buy" }] : [])];
    const labels: Record<string, string> = { ...BASE_LABELS, ...Object.fromEntries(fields.map((f) => [f.name, f.label])), notes: kind === "contact" ? "Message" : "Notes" };
    setWa(whatsappLink(spec.title, data, labels));
    // Extra fields go into "message" so the single /api/quote endpoint handles every form.
    const extra = fields.filter((f) => data[f.name]).map((f) => `${f.label}: ${data[f.name]}`);
    if (files.length) extra.push(`Files to send: ${files.map((f) => f.name).join(", ")}`);
    const payload: RequestData = {
      name: data.name, email: data.email, phone: data.phone, service: spec.service,
      destination: data.destination ?? "", message: [...extra, data.notes ? `${labels.notes}: ${data.notes}` : ""].filter(Boolean).join("\n"),
    };
    setState("sending");
    try {
      setDelivered((await sendRequest(payload)).delivered);
      setState("ok");
      form.reset();
      setBuy("CargoWave buys for me");
      setSentFiles(files.length);
      setFiles([]);
      setFileErr("");
    } catch {
      setState("fail");
    }
  };

  return (
    <form className="s-card s-form" method="post" onSubmit={onSubmit} noValidate>
      <h2 className="s-h3">{spec.title}</h2>
      <p className="s-muted">{spec.text}</p>
      <div className="s-fields">
        <label className="s-field">Full name<input name="name" required placeholder="Kwame Mensah" autoComplete="name" /></label>
        <label className="s-field">Phone / WhatsApp<input name="phone" type="tel" required placeholder="+233 …" autoComplete="tel" /></label>
        <label className="s-field full">Email<input name="email" type="email" required placeholder="you@example.com" autoComplete="email" /></label>
        {spec.fields.map((f) => (
          <label key={f.name} className={`s-field ${f.full ? "full" : ""}`}>{f.label}
            {f.options
              ? <select name={f.name} defaultValue={f.options[0]}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              : <input name={f.name} type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} required={f.required} placeholder={f.placeholder} />}
          </label>
        ))}
        {spec.buyMode && (
          <fieldset className="s-field full s-buy">
            <legend>How would you like to buy?</legend>
            {[["CargoWave buys for me", "We purchase, inspect and ship.", true], ["I'll buy it myself", "Ship with CargoWave only.", false]].map(([v, d, rec]) => (
              <label key={String(v)} className={buy === v ? "on" : ""}>
                <input type="radio" name="buy" value={String(v)} checked={buy === v} onChange={() => setBuy(String(v))} />
                <span><b>{v}{rec && <em>Recommended</em>}</b><small>{d}</small></span>
              </label>
            ))}
          </fieldset>
        )}
        <label className="s-field full">{kind === "contact" ? "Message" : "Notes"}
          <textarea name="notes" required={kind === "contact"} placeholder={kind === "contact" ? "How can we help?" : kind === "shipping" ? "Special handling or instructions" : "Colour, trim or anything else we should know"} />
        </label>
        {spec.uploads && (
          <div className="s-field full s-upload">
            <span>{spec.uploads}</span>
            <label className="s-upload-drop">
              <Icon name="upload" size={20} />
              <span><b>Choose files</b> or take a photo<small>Images, PDF, Word or Excel · up to {MAX_FILES} files, {MAX_MB} MB each</small></span>
              <input type="file" multiple accept={ACCEPT} onChange={addFiles} />
            </label>
            {files.length > 0 && (
              <ul className="s-upload-list">
                {files.map((f) => (
                  <li key={f.name + f.size}>
                    <Icon name="file" size={15} /><span>{f.name}</span><small>{(f.size / 1024 / 1024).toFixed(1)} MB</small>
                    <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x !== f))}><Icon name="x" size={14} /></button>
                  </li>
                ))}
              </ul>
            )}
            {fileErr && <small className="s-upload-err" role="alert">{fileErr}</small>}
          </div>
        )}
        <label className="s-check full"><input type="checkbox" name="consent" required />I agree to be contacted by Sinai CargoWave about this request.</label>
      </div>
      {state === "ok" && delivered && sentFiles > 0 && <div className="s-msg">Please also send your {sentFiles === 1 ? "file" : `${sentFiles} files`} to us on WhatsApp so we can attach {sentFiles === 1 ? "it" : "them"} to your request. <a href={wa} target="_blank" rel="noreferrer">Open WhatsApp →</a></div>}
      {state === "ok" && (delivered
        ? <div className="s-msg ok">Thank you! We received your request and will reply within one business day. <a href={wa} target="_blank" rel="noreferrer">Need it faster? Chat on WhatsApp →</a></div>
        : <div className="s-msg ok">Almost done! Tap below to send it to our team on WhatsApp – your details are already filled in.{sentFiles > 0 && " Attach your files in the same chat."} <a href={wa} target="_blank" rel="noreferrer">Send on WhatsApp →</a></div>)}
      {state === "fail" && <div className="s-msg err">We couldn&apos;t send your request. <a href={wa} target="_blank" rel="noreferrer">Send it on WhatsApp instead →</a></div>}
      {state === "err" && <div className="s-msg err">Please fill in the required fields and use a valid email address.</div>}
      <button className="s-btn s-btn-orange" disabled={state === "sending"}>{state === "sending" ? "Sending…" : spec.button}<Icon name="arrow" size={16} /></button>
    </form>
  );
}
