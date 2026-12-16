"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon, Logo } from "./icons";

export const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Auto Parts", href: "/parts" },
  { label: "Shipping", href: "/shipping" },
  { label: "Track Order", href: "/track" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="s-header">
      <div className="s-wrap s-header-row">
        <Logo />
        <nav className="s-nav" aria-label="Main">
          {siteLinks.map((l) => <a key={l.href} href={l.href} className={active(l.href) ? "on" : ""} aria-current={active(l.href) ? "page" : undefined}>{l.label}</a>)}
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
          {siteLinks.map((l) => <a key={l.href} href={l.href} className={active(l.href) ? "on" : ""}>{l.label}</a>)}
          <a href="/login" className="s-btn s-btn-outline"><Icon name="lock" size={15} />Customer Login</a>
          <a href="/shipping#quote" className="s-btn s-btn-orange">Get a Quote</a>
        </div>
      )}
    </header>
  );
}
