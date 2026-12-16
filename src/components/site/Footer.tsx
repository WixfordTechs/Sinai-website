import { Logo } from "./icons";
import { contact } from "@/lib/content";

const cols = [
  { title: "Services", links: [["Vehicle Sourcing", "/vehicles"], ["Auto Parts", "/parts"], ["Air & Ocean Freight", "/shipping"], ["Warehousing", "/services/warehouse-receiving"], ["Track Order", "/track"]] },
  { title: "Company", links: [["About Us", "/about"], ["Guides & Articles", "/blog"], ["Contact", "/contact"], ["Terms of Service", "/terms"], ["Privacy Policy", "/privacy"], ["Shipping & Refund Policy", "/shipping-policy"]] },
];

export default function Footer() {
  return (
    <footer className="s-footer">
      <div className="s-wrap s-footer-grid">
        <div>
          <Logo />
          <p>Your trusted bridge between U.S. dealerships, auctions and parts suppliers and customers in Ghana and across Africa.</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3>{c.title}</h3>
            {c.links.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
          </div>
        ))}
        <div>
          <h3>Contact</h3>
          {contact.whatsapp.map((w) => <a key={w.wa} href={`tel:+${w.wa}`}>{w.label}: {w.display}</a>)}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href="/login">Customer Login</a>
        </div>
      </div>
      <div className="s-wrap s-footer-bottom">
        <span>© {new Date().getFullYear()} Sinai Logistics &amp; Management LLC. All rights reserved.</span>
        <span>Operating as Sinai CargoWave</span>
      </div>
    </footer>
  );
}
