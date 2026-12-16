"use client";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import Button from "./Button";
import { navLinks } from "@/lib/content";

export default function Nav({ alwaysSolid = false }: { alwaysSolid?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${alwaysSolid || solid || open ? "solid" : ""}`} aria-label="Main">
      <div className="nav-inner">
        <Brand />
        <div className="nav-links">
          {navLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </div>
        <div className="nav-cta">
          <Button href="/login" size="sm">Customer Access</Button>
          <button className={`burger ${open ? "open" : ""}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /></button>
        </div>
      </div>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {navLinks.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <div className="mobile-ctas">
          <Button href="/login" variant="gold">Customer Access</Button>
          <Button href="/shipping#quote">Get a Quote</Button>
        </div>
      </div>
    </nav>
  );
}
