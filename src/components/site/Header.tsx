"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon, Logo } from "./icons";
import { serviceDetails } from "@/lib/service-details";

export const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Shipping", href: "/shipping" },
  { label: "Track Order", href: "/track" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// All eight service pages, in the order they appear in /lib/service-details.
const serviceLinks = serviceDetails.map((s) => ({ label: s.title, href: `/services/${s.slug}` }));

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setOpen(false); setSvcOpen(false); }, [path]);
  useEffect(() => {
    if (!svcOpen) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ddRef.current?.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [svcOpen]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  const link = (l: { label: string; href: string }) => (
    <a key={l.href} href={l.href} className={active(l.href) ? "on" : ""} aria-current={active(l.href) ? "page" : undefined}>{l.label}</a>
  );

  return (
    <header className="s-header">
      <div className="s-wrap s-header-row">
        <Logo />
        <nav className="s-nav" aria-label="Main">
          {link(siteLinks[0])}
          <div className={`s-dd ${svcOpen ? "open" : ""}`} ref={ddRef} onMouseLeave={() => setSvcOpen(false)}>
            <button type="button" className={active("/services") ? "on" : ""} aria-expanded={svcOpen} aria-controls="svc-menu"
              onClick={() => setSvcOpen(!svcOpen)} onMouseEnter={() => setSvcOpen(true)}>
              Services<Icon name="chev" size={14} />
            </button>
            <div className="s-dd-menu" id="svc-menu">
              {serviceLinks.map((l) => <a key={l.href} href={l.href} className={path === l.href ? "on" : ""}>{l.label}</a>)}
            </div>
          </div>
          {siteLinks.slice(1).map(link)}
        </nav>
        <div className="s-header-ctas">
          <a href="/login" className="s-btn s-btn-outline sm"><Icon name="lock" size={15} />Customer Login</a>
          <a href="/shipping#quote" className="s-btn s-btn-orange sm">Get a Quote</a>
        </div>
        <button className="s-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "x" : "menu"} size={24} />
        </button>
      </div>
      {open && (
        <div className="s-mobile">
          {link(siteLinks[0])}
          <details className="s-mobile-svc" open={active("/services")}>
            <summary>Services<Icon name="chev" size={16} /></summary>
            {serviceLinks.map((l) => <a key={l.href} href={l.href} className={path === l.href ? "on" : ""}>{l.label}</a>)}
          </details>
          {siteLinks.slice(1).map(link)}
          <a href="/login" className="s-btn s-btn-outline"><Icon name="lock" size={15} />Customer Login</a>
          <a href="/shipping#quote" className="s-btn s-btn-orange">Get a Quote</a>
        </div>
      )}
    </header>
  );
}
