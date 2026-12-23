import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import SiteFaq from "@/components/site/SiteFaq";
import { Icon, type IconName } from "@/components/site/icons";
import { contact, testimonials } from "@/lib/content";

const quick: { icon: IconName; title: string; text: string; href: string; tone: string }[] = [
  { icon: "car", title: "Find Your Next Car", text: "Dealers & auctions", href: "/vehicles", tone: "orange" },
  { icon: "gear", title: "Request Auto Parts", text: "New & used parts", href: "/parts", tone: "teal" },
  { icon: "ship", title: "Get a Shipping Quote", text: "Barrels, cargo & containers", href: "/shipping#quote", tone: "navy" },
  { icon: "search", title: "Track Your Order", text: "Live milestones", href: "/track", tone: "gold" },
  { icon: "chat", title: "Chat on WhatsApp", text: "USA & Ghana offices", href: `https://wa.me/${contact.whatsapp[0].wa}`, tone: "green" },
];

const homeServices: { icon: IconName; tag: string; tone: string; title: string; text: string; img: string; href: string }[] = [
  { icon: "car", tag: "Dealerships first", tone: "navy", title: "Vehicle Sourcing & Purchasing", text: "We find, inspect and buy vehicles from trusted U.S. dealerships – with Copart and IAA auction buying on request.", img: "/images/cars.jpg", href: "/services/vehicle-sourcing" },
  { icon: "gear", tag: "New & Tested Used", tone: "teal", title: "Auto Parts Sourcing & Procurement", text: "Send your VIN and the part you need – we source it, check the fit, buy it and ship it. New or tested used.", img: "/images/engine.jpg", href: "/services/auto-parts-procurement" },
  { icon: "box", tag: "Industrial & more", tone: "orange", title: "General Product & Industrial Equipment", text: "Industrial equipment, machinery, filtration systems and other products bought from U.S. suppliers.", img: "/images/services.jpg", href: "/services/general-product-sourcing" },
  { icon: "ship", tag: "RoRo, Barrels & Containers", tone: "gold", title: "Ocean Freight & Container Shipping", text: "RoRo for vehicles, shared space for barrels and boxes, and full 20ft / 40ft containers to Tema.", img: "/images/ocean.jpg", href: "/services/ocean-shipping" },
  { icon: "plane", tag: "Fastest option", tone: "navy", title: "Air Cargo Shipping", text: "Fast air freight to Accra for urgent parts, equipment and small packages.", img: "/images/air.jpg", href: "/services/air-cargo" },
  { icon: "truck", tag: "Customs & Delivery", tone: "green", title: "Door-to-Door, Customs & Delivery", text: "From the U.S. seller to your door in Ghana, with customs clearance assistance at Tema.", img: "/images/trucks.jpg", href: "/services/customs-and-delivery" },
];

const steps = [
  ["Send a request", "Share a listing link, VIN or part description."],
  ["We review", "Our team checks availability and cost."],
  ["Get a quotation", "Clear breakdown in USD and GHS."],
  ["Approve & pay deposit", "Mobile Money, card or bank transfer."],
  ["We buy & ship", "Purchase, warehouse and export."],
  ["Delivered", "Track every milestone to your door."],
];

const why: { icon: IconName; title: string; text: string }[] = [
  { icon: "pin", title: "U.S.-based sourcing team", text: "We inspect and buy in person, so you don't have to rely on photos alone." },
  { icon: "users", title: "Local team in Ghana", text: "Talk to someone near you for updates, payments and delivery." },
  { icon: "file", title: "Transparent quotations", text: "Every cost is listed – purchase, fees, transport, storage and shipping." },
  { icon: "shield", title: "Secure payments & records", text: "Pay in stages and see every receipt and balance in your account." },
];

const liveStages = ["Received at Warehouse", "Processing", "Dispatched", "In Transit", "Arrived / Customs", "Delivered"];

export default function Home() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="s-hero">
        <Image src="/images/hero.jpg" alt="" fill priority sizes="100vw" className="s-hero-img" />
        <div className="s-wrap s-hero-grid">
          <div>
            <span className="s-eyebrow light"><Icon name="globe" size={14} />Sinai CargoWave · Across the Sea with Ease</span>
            <h1>Your trusted bridge from <span>U.S. dealers</span> to Africa</h1>
            <p className="s-hero-lead">We source vehicles, auto parts and other products in the United States, buy them on your behalf and ship them safely to Ghana and across Africa – with clear quotes and live tracking.</p>
            <div className="s-row">
              <a href="/vehicles" className="s-btn s-btn-orange"><Icon name="car" size={17} />Find Your Next Car</a>
              <a href="/shipping#quote" className="s-btn s-btn-outline">Get a Shipping Quote</a>
            </div>
            <dl className="s-hero-stats">
              <div><dt>USA + Ghana</dt><dd>Teams on both sides</dd></div>
              <div><dt>Air &amp; Ocean</dt><dd>Flexible shipping options</dd></div>
              <div><dt>USD / GHS</dt><dd>Transparent pricing</dd></div>
            </dl>
          </div>
          <div className="s-live" aria-label="Demonstration shipment – sample data, not a real order">
            <div className="s-live-img"><Image src="/images/ocean.jpg" alt="Shipping containers loaded on a vessel" fill sizes="(max-width: 1000px) 90vw, 440px" /><span className="s-pill light">● Demo shipment</span></div>
            <div className="s-live-body">
              <div className="s-live-head"><div><b>40ft container · 1 vehicle + 4 barrels</b><small>SCW-24012 · Newark, NJ → Tema</small></div><span className="s-pill gold">● In Transit</span></div>
              <ol className="s-mini-track">
                {liveStages.map((s, i) => <li key={s} className={i < 3 ? "done" : i === 3 ? "now" : ""}><i>{i < 3 && <Icon name="check" size={12} />}</i>{s}</li>)}
              </ol>
              <p className="s-demo-note">Sample data for demonstration only – not a real customer shipment.</p>
            </div>
          </div>
        </div>
        <svg className="s-hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 C 360 90, 1080 -10, 1440 40 L1440 80 L0 80 Z" /></svg>
      </section>

      {/* Quick actions */}
      <div className="s-wrap s-quick">
        {quick.map((q) => (
          <a key={q.title} href={q.href} className="s-card s-quick-item" {...(q.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
            <span className={`s-ico ${q.tone}`}><Icon name={q.icon} size={18} /></span>
            <b>{q.title}</b><small>{q.text}</small>
          </a>
        ))}
      </div>

      {/* Services */}
      <section className="s-section" id="services">
        <div className="s-wrap">
          <div className="s-head">
            <span className="s-eyebrow">Our services</span>
            <h2 className="s-h2">Everything from purchase to delivery</h2>
            <p className="s-muted">One partner for sourcing, buying, storing and shipping – so you never have to manage multiple companies.</p>
          </div>
          <div className="s-grid3">
            {homeServices.map((s) => (
              <a key={s.title} href={s.href} className="s-card s-svc">
                <div className="s-svc-img"><Image src={s.img} alt="" fill sizes="(max-width: 800px) 100vw, 400px" /><span className={`s-pill ${s.tone}`}>● {s.tag}</span></div>
                <div className="s-svc-body">
                  <span className={`s-ico ${s.tone} lift`}><Icon name={s.icon} size={18} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="s-more">Learn more <Icon name="arrow" size={14} /></span>
                </div>
              </a>
            ))}
          </div>
          <div className="s-center-cta"><a href="/services" className="s-btn s-btn-orange">Explore all 8 services<Icon name="arrow" size={16} /></a></div>
        </div>
      </section>

      {/* Steps */}
      <section className="s-section s-alt" id="how">
        <div className="s-wrap">
          <div className="s-head center">
            <span className="s-eyebrow">How it works</span>
            <h2 className="s-h2">Six simple steps</h2>
            <p className="s-muted">You always know where your request, payment and shipment stand.</p>
          </div>
          <ol className="s-steps">
            {steps.map(([t, d], i) => (
              <li key={t} className="s-card"><span className={i === 3 ? "o" : i === 5 ? "g" : ""}>{i + 1}</span><b>{t}</b><small>{d}</small></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <section className="s-section">
        <div className="s-wrap s-why">
          <div>
            <span className="s-eyebrow">Why Sinai CargoWave</span>
            <h2 className="s-h2">Built on trust, on both sides of the ocean</h2>
            <ul className="s-why-list">
              {why.map((w, i) => (
                <li key={w.title}><span className={`s-ico ${["navy", "gold", "orange", "teal"][i]}`}><Icon name={w.icon} size={18} /></span><div><b>{w.title}</b><p>{w.text}</p></div></li>
              ))}
            </ul>
          </div>
          <div className="s-why-imgs">
            <div className="tall"><Image src="/images/warehouse.jpg" alt="Our U.S. warehouse" fill sizes="(max-width: 1000px) 50vw, 300px" /></div>
            <div><Image src="/images/air.jpg" alt="Packing cargo for export" fill sizes="(max-width: 1000px) 50vw, 300px" /></div>
            <div><Image src="/images/ocean.jpg" alt="Containers at the port" fill sizes="(max-width: 1000px) 50vw, 300px" /></div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="s-section s-alt">
        <div className="s-wrap">
          <div className="s-head center">
            <span className="s-eyebrow">Customer stories</span>
            <h2 className="s-h2">What our customers say</h2>
          </div>
          <div className="s-grid3">
            {testimonials.slice(0, 3).map((t, i) => (
              <figure key={t.name} className="s-card s-quote">
                <div className="s-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className={`s-avatar ${["teal", "orange", "navy"][i]}`}>{t.name.split(" ").map((n) => n[0]).join("").replace(".", "")}</span><span><b>{t.name}</b><small>{t.role}</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <SiteFaq />
    </SiteShell>
  );
}
