"use client";
import { FormEvent, useState } from "react";
import { sendRequest, whatsappLink, type RequestData } from "@/lib/sendRequest";

type Field = { name: string; label: string; type?: string; placeholder?: string; required?: boolean; options?: string[]; full?: boolean };
type Kind = "vehicle" | "parts" | "contact";

const years = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

const SPEC: Record<Kind, { service: string; title: string; button: string; fields: Field[] }> = {
  vehicle: {
    service: "Vehicle sourcing + shipping",
    title: "Vehicle request",
    button: "Send vehicle request",
    fields: [
      { name: "make", label: "Make", placeholder: "Toyota", required: true },
      { name: "model", label: "Model", placeholder: "Camry SE", required: true },
      { name: "year", label: "Year", options: ["Any", ...years] },
      { name: "budget", label: "Max budget (USD)", type: "number", placeholder: "15000" },
      { name: "link", label: "Listing link or VIN (optional)", placeholder: "Cars.com, Copart, IAA link or 17-digit VIN", full: true },
      { name: "shipping", label: "Shipping method", options: ["Ocean – RoRo", "Ocean – Container", "Not sure yet"] },
      { name: "destination", label: "Delivery city in Ghana", placeholder: "Accra" },
    ],
  },
  parts: {
    service: "Auto parts procurement",
    title: "Auto parts request",
    button: "Send parts request",
    fields: [
      { name: "part", label: "Part name", placeholder: "Alternator, headlight, engine…", required: true },
      { name: "partNo", label: "Part number (optional)", placeholder: "OEM or RockAuto number" },
      { name: "vehicle", label: "For vehicle (make, model, year)", placeholder: "Honda Accord 2016", required: true },
      { name: "qty", label: "Quantity", type: "number", placeholder: "1" },
      { name: "condition", label: "Condition", options: ["New", "Used – tested", "Either"] },
      { name: "link", label: "Link (optional)", placeholder: "RockAuto or Car-Part.com link" },
      { name: "shipping", label: "Shipping", options: ["Air – faster", "Ocean – cheaper", "Not sure yet"] },
      { name: "destination", label: "Delivery city in Ghana", placeholder: "Kumasi" },
    ],
  },
  contact: {
    service: "General enquiry",
    title: "General enquiry",
    button: "Send message",
    fields: [{ name: "topic", label: "Topic", options: ["General question", "Vehicle sourcing", "Auto parts", "Shipping", "My order / payment", "Partnership"], full: true }],
  },
};

const BASE_LABELS = { name: "Name", phone: "Phone", email: "Email" };

export default function RequestForm({ kind }: { kind: Kind }) {
  const spec = SPEC[kind];
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err" | "fail">("idle");
  const [delivered, setDelivered] = useState(false);
  const [wa, setWa] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { setState("err"); form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form)) as RequestData;
    const labels: Record<string, string> = { ...BASE_LABELS, ...Object.fromEntries(spec.fields.map((f) => [f.name, f.label])), notes: "Details" };
    setWa(whatsappLink(spec.title, data, labels));
    // Pack the extra fields into "message" so the one /api/quote endpoint can handle every form.
    const extra = spec.fields.filter((f) => data[f.name]).map((f) => `${f.label}: ${data[f.name]}`);
    const payload: RequestData = {
      name: data.name, email: data.email, phone: data.phone, service: spec.service,
      destination: data.destination ?? "", message: [...extra, data.notes ? `Notes: ${data.notes}` : ""].filter(Boolean).join("\n"),
    };
    setState("sending");
    try {
      setDelivered((await sendRequest(payload)).delivered);
      setState("ok");
      form.reset();
    } catch {
      setState("fail");
    }
  };

  return (
    <form className="form" method="post" onSubmit={onSubmit} noValidate>
      <div className="form-title">Your details</div>
      <label className="field">Full name<input name="name" required placeholder="Kwame Mensah" /></label>
      <label className="field">Phone / WhatsApp<input name="phone" type="tel" required placeholder="+233 …" /></label>
      <label className="field full">Email<input name="email" type="email" required placeholder="you@example.com" /></label>
      <div className="form-title">{kind === "contact" ? "Your message" : "What do you need?"}</div>
      {spec.fields.map((f) => (
        <label key={f.name} className={`field ${f.full ? "full" : ""}`}>{f.label}
          {f.options
            ? <select name={f.name} defaultValue={f.options[0]}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            : <input name={f.name} type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} required={f.required} placeholder={f.placeholder} />}
        </label>
      ))}
      <label className="field full">{kind === "contact" ? "Message" : "Anything else?"}
        <textarea name="notes" required={kind === "contact"} placeholder={kind === "contact" ? "How can we help?" : "Colour, mileage, condition, deadline…"} />
      </label>
      <label className="check full"><input type="checkbox" name="consent" required />I agree to be contacted by Sinai CargoWave about this request.</label>
      {state === "ok" && (delivered
        ? <div className="form-msg ok">Thank you! We received your request and will reply within one business day. <a href={wa} target="_blank" rel="noreferrer"><b>Need it faster? Chat on WhatsApp →</b></a></div>
        : <div className="form-msg ok">Almost done! Tap below to send it to our team on WhatsApp – your details are already filled in. <a href={wa} target="_blank" rel="noreferrer"><b>Send on WhatsApp →</b></a></div>)}
      {state === "fail" && <div className="form-msg err">We couldn&apos;t send your request. <a href={wa} target="_blank" rel="noreferrer"><b>Send it on WhatsApp instead →</b></a></div>}
      {state === "err" && <div className="form-msg err">Please fill in the required fields and use a valid email address.</div>}
      <button className="submit full" disabled={state === "sending"}>{state === "sending" ? "Sending…" : spec.button}</button>
    </form>
  );
}
