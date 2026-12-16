import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SiteForm from "@/components/site/SiteForm";
import { Icon, type IconName } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Shipping USA to Ghana | Sinai CargoWave",
  description: "RoRo, container and air shipping from the USA to Tema, Ghana, with warehousing, consolidation and door-to-door delivery.",
};

const options: { icon: IconName; tone: string; title: string; text: string; href: string }[] = [
  { icon: "plane", tone: "navy", title: "Air Cargo", text: "Fast delivery for parts and small packages.", href: "#quote" },
  { icon: "ship", tone: "teal", title: "Ocean Freight", text: "RoRo and container shipping for vehicles.", href: "/services/ocean-shipping" },
  { icon: "box", tone: "gold", title: "Container Shipping", text: "Full and shared containers to West Africa.", href: "/services/ocean-shipping" },
  { icon: "truck", tone: "orange", title: "Vehicle Transportation", text: "Pickup from dealers, auctions and sellers.", href: "/services/vehicle-sourcing" },
  { icon: "warehouse", tone: "green", title: "Warehousing & Consolidation", text: "Store and combine items before shipping.", href: "/services/warehouse-receiving" },
  { icon: "home", tone: "navy", title: "Door-to-Door Delivery", text: "Customs and delivery handled for you.", href: "/services/customs-and-delivery" },
];

export default function ShippingPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Shipping & Logistics" title="Air, ocean and container shipping to Africa" image="/images/blog-2.jpg"
        text="From pickup in the U.S. to delivery at your door – we manage the whole journey." />
      <section className="s-section">
        <div className="s-wrap">
          <div className="s-feature2">
            <div className="s-feature"><Image src="/images/ind-6.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 600px" /><div><span className="s-pill orange">● Fast</span><h2>Air cargo</h2><p>Parts and small shipments to Accra in about 5–10 days.</p></div></div>
            <div className="s-feature"><Image src="/images/service-item.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 600px" /><div><span className="s-pill teal">● Best value</span><h2>Ocean freight</h2><p>RoRo and containers for vehicles and heavy cargo to Tema.</p></div></div>
          </div>
          <div className="s-grid3 s-mt">
            {options.map((o) => (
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
