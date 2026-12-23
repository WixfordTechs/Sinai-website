import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SiteForm from "@/components/site/SiteForm";
import { Icon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "General Product & Industrial Equipment Procurement | Sinai CargoWave",
  description: "Industrial equipment, machinery, filtration systems and other products sourced from U.S. suppliers and shipped to Ghana.",
};

const categories = ["Industrial equipment", "Machinery", "Generators", "Pumps & compressors", "Water filtration", "Air & fuel filtration", "Electrical supplies", "Tools", "Spare parts", "Business stock"];

export default function ProductsPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Product & Equipment Procurement" title="Industrial equipment, machinery & more" image="/images/services.jpg"
        text="Not just cars and parts – we source and buy non-automotive products from U.S. suppliers and ship them to you." />
      <section className="s-section">
        <div className="s-wrap s-two">
          <div>
            <h2 className="s-h2 sm">What we can source</h2>
            <div className="s-chips">{categories.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
          <div>
            <h2 className="s-h2 sm">How procurement works</h2>
            <ol className="s-plain-steps">
              <li>Send the product name, model number, spec sheet or a supplier link.</li>
              <li>We find reliable U.S. suppliers and confirm price and availability.</li>
              <li>You approve one itemised quotation in USD or GHS.</li>
              <li>We buy, receive, check and pack it – then ship by air or ocean.</li>
            </ol>
          </div>
        </div>
        <div className="s-wrap">
          <div className="s-note"><Icon name="shield" size={18} />Restricted, hazardous or export-controlled goods are reviewed case by case before we quote.</div>
        </div>
      </section>
      <section className="s-section s-alt" id="request">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="product" />
          <aside className="s-side-card">
            <h2>Good to know</h2>
            <ul>
              <li>A model number or spec sheet gets you the fastest, most accurate quote.</li>
              <li>Heavy items are crated or palletised for safe shipping.</li>
              <li>Combine products with vehicles, parts or barrels in one shipment.</li>
              <li>Follow every step in your customer account.</li>
            </ul>
            <a href="/services/general-product-sourcing" className="s-btn s-btn-orange block">About this service</a>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
