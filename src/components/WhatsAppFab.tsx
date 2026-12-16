"use client";
import { useState } from "react";
import { WhatsApp } from "./Icons";
import { contact } from "@/lib/content";

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`wa ${open ? "open" : ""}`}>
      <div className="wa-menu">
        {contact.whatsapp.map((w) => (
          <a key={w.label} href={`https://wa.me/${w.wa}`} target="_blank" rel="noreferrer">Chat on WhatsApp: {w.label}</a>
        ))}
      </div>
      <button className="wa-btn" aria-label="Chat on WhatsApp" aria-expanded={open} onClick={() => setOpen(!open)}><WhatsApp /></button>
    </div>
  );
}
