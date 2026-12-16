"use client";
import { FormEvent, useState } from "react";
import { sendRequest, whatsappLink, type RequestData } from "@/lib/sendRequest";
import { Icon } from "./icons";

type Field = { name: string; label: string; type?: string; placeholder?: string; required?: boolean; options?: string[]; full?: boolean; area?: boolean };
export type FormKind = "vehicle" | "parts" | "shipping" | "contact";

const years = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

const SPEC: Record<FormKind, { service: string; title: string; text: string; button: string; buyMode?: boolean; fields: Field[] }> = {
  vehicle: {
    service: "Vehicle sourcing + shipping",
    title: "Vehicle request form",
    text: "Tell us what you're looking for – a link, VIN or just the make and model.",
    button: "Submit vehicle request",
    buyMode: true,
    fields: [
      { name: "link", label: "Listing link, VIN or stock number", placeholder: "e.g. https://www.copart.com/lot/… or VIN", full: true },
      { name: "make", label: "Make", placeholder: "Toyota", required: true },
      { name: "model", label: "Model", placeholder: "Camry", required: true },
      { name: "year", label: "Year", options: ["Any", ...years] },
      { name: "mileage", label: "Max mileage", options: ["Up to 60,000 mi", "Up to 100,000 mi", "Up to 150,000 mi", "Any"] },
      { name: "budget", label: "Budget (USD)", type: "number", placeholder: "18000" },
      { name: "destination", label: "Destination", placeholder: "Accra, Ghana" },
    ],
  },
  parts: {
    service: "Auto parts procurement",
    title: "Parts request form",
    text: "The VIN or part number helps us find the exact match.",
    button: "Submit parts request",
    buyMode: true,
    fields: [
      { name: "part", label: "Part name", placeholder: "Alternator, headlight, engine…", required: true },
      { name: "partNo", label: "Part number", placeholder: "OEM or RockAuto number" },
      { name: "vin", label: "VIN", placeholder: "17-digit VIN" },
      { name: "vehicle", label: "Year / Make / Model", placeholder: "2016 Honda Accord", required: true },
      { name: "condition", label: "Condition", options: ["New", "Used", "Either"] },
      { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
      { name: "budget", label: "Budget (USD)", type: "number", placeholder: "300" },
      { name: "link", label: "Product link (optional)", placeholder: "RockAuto or Car-Part.com link" },
    ],
  },
  shipping: {
    service: "Shipping only",
    title: "Shipping quote request",
    text: "Bought something already? Tell us what to ship and where.",
    button: "Request shipping quote",
    fields: [
      { name: "pickup", label: "Pickup location", placeholder: "City or address in the U.S.", required: true },
      { name: "destination", label: "Destination", placeholder: "Tema, Ghana", required: true },
      { name: "cargo", label: "Cargo description", placeholder: "What is being shipped?", required: true, full: true },
      { name: "method", label: "Shipping method", options: ["Ocean – Container", "Ocean – RoRo (vehicle)", "Air cargo", "Not sure yet"] },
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
        {kind !== "contact" && <p className="s-hint full">Have photos or documents? Send them on WhatsApp after you submit – we&apos;ll attach them to your request.</p>}
        <label className="s-check full"><input type="checkbox" name="consent" required />I agree to be contacted by Sinai CargoWave about this request.</label>
      </div>
      {state === "ok" && (delivered
        ? <div className="s-msg ok">Thank you! We received your request and will reply within one business day. <a href={wa} target="_blank" rel="noreferrer">Need it faster? Chat on WhatsApp →</a></div>
        : <div className="s-msg ok">Almost done! Tap below to send it to our team on WhatsApp – your details are already filled in. <a href={wa} target="_blank" rel="noreferrer">Send on WhatsApp →</a></div>)}
      {state === "fail" && <div className="s-msg err">We couldn&apos;t send your request. <a href={wa} target="_blank" rel="noreferrer">Send it on WhatsApp instead →</a></div>}
      {state === "err" && <div className="s-msg err">Please fill in the required fields and use a valid email address.</div>}
      <button className="s-btn s-btn-orange" disabled={state === "sending"}>{state === "sending" ? "Sending…" : spec.button}<Icon name="arrow" size={16} /></button>
    </form>
  );
}
