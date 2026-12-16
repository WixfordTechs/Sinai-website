import Brand from "./Brand";
import { contact } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p className="small" style={{ color: "var(--line)" }}>Across the Sea with Ease. We source vehicles and parts and ship cargo from the USA to Ghana.</p>
          </div>
          <div className="footer-cols">
            <div className="footer-col"><h4>Services</h4><a href="/vehicles">Vehicle Sourcing</a><a href="/parts">Auto Parts</a><a href="/shipping">Shipping</a><a href="/track">Track Order</a></div>
            <div className="footer-col"><h4>Company</h4><a href="/about">About</a><a href="/blog">Guides</a><a href="/contact">Contact</a><a href="/#faq">FAQ</a><a href="/login">Customer Access</a></div>
            <div className="footer-col"><h4>Contact</h4>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              {contact.whatsapp.map((w) => <a key={w.label} href={`https://wa.me/${w.wa}`} target="_blank" rel="noreferrer"><span>{w.label}</span><br />{w.display}</a>)}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sinai Logistics &amp; Management LLC</span>
          <div className="links"><a href="/privacy">Privacy Policy</a><i /><a href="/terms">Terms of Service</a><i /><a href="/shipping-policy">Shipping Policy</a></div>
        </div>
      </div>
    </footer>
  );
}
