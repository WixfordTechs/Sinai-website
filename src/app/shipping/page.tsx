import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SiteForm from "@/components/site/SiteForm";
import { Icon, type IconName } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Shipping USA to Ghana | Sinai CargoWave",
  description: "Barrels, boxes, general cargo, vehicles and full container bookings from the USA to Tema, Ghana – by ocean or air, with warehousing and door-to-door delivery.",
};

// What customers can ship – each one is a "What are you shipping?" choice in the quote form.
const cargoTypes: { icon: IconName; tone: string; title: string; text: string; href: string }[] = [
  { icon: "box", tone: "orange", title: "Barrels", text: "Shipping barrels and drums for food, clothing and household goods.", href: "/services/ocean-shipping" },
  { icon: "box", tone: "gold", title: "Boxes", text: "Small, medium and large boxes – each labelled and tracked.", href: "/services/ocean-shipping" },
  { icon: "warehouse", tone: "teal", title: "General Cargo", text: "Electronics, furniture, appliances, machinery and business stock.", href: "/services/ocean-shipping" },
  { icon: "car", tone: "navy", title: "Vehicle Transportation", text: "U.S. pickup from dealers, auctions and sellers, then RoRo or container.", href: "/services/vehicle-pickup-transport" },
  { icon: "ship", tone: "green", title: "Full Container Bookings", text: "Book a whole 20ft or 40ft container for vehicles, goods or a mixed load.", href: "/services/ocean-shipping" },
  { icon: "plane", tone: "orange", title: "Air Cargo", text: "Fast delivery for urgent parts and small packages.", href: "/services/air-cargo" },
];

const extras: { icon: IconName; tone: string; title: string; text: string; href: string }[] = [
  { icon: "warehouse", tone: "green", title: "Warehousing & Cargo Consolidation", text: "Store and combine items before shipping.", href: "/services/warehouse-receiving" },
  { icon: "home", tone: "navy", title: "Door-to-Door, Customs & Delivery", text: "Customs clearance assistance and delivery handled for you.", href: "/services/customs-and-delivery" },
];

export default function ShippingPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Shipping & Logistics" title="Barrels, boxes, vehicles & full containers to Africa" image="/images/port.jpg"
        text="From pickup in the U.S. to delivery at your door – by ocean or air, we manage the whole journey." />
      <section className="s-section">
        <div className="s-wrap">
          <div className="s-feature2">
            <div className="s-feature"><Image src="/images/air.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 600px" /><div><span className="s-pill orange">● Fast</span><h2>Air cargo</h2><p>Parts and small shipments to Accra in about 5–10 days.</p></div></div>
            <div className="s-feature"><Image src="/images/ocean.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 600px" /><div><span className="s-pill teal">● Best value</span><h2>Ocean freight</h2><p>RoRo, shared and full containers for vehicles, barrels and cargo to Tema.</p></div></div>
          </div>
          <div className="s-head s-mt">
            <h2 className="s-h2 sm">What can we ship for you?</h2>
            <p className="s-muted">Choose your cargo type in the quote form below. Exact rates and sailing dates are confirmed in your quotation.</p>
          </div>
          <div className="s-grid3">
            {[...cargoTypes, ...extras].map((o) => (
              <a key={o.title} href={o.href} className="s-card s-opt">
                <span className={`s-ico lg ${o.tone}`}><Icon name={o.icon} size={20} /></span>
                <h3>{o.title}</h3><p>{o.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="s-section s-alt" id="quote">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="shipping" />
          <aside className="s-side-card">
            <h2>Where we ship</h2>
            <ul>
              <li>Ghana – Tema, Accra, Kumasi, Takoradi</li>
              <li>Nigeria – Lagos</li>
              <li>Other African countries on request</li>
            </ul>
            <a href="/track" className="s-btn s-btn-orange block">Track an order</a>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
