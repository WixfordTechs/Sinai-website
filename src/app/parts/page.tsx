import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SourceCards from "@/components/site/SourceCards";
import SiteForm from "@/components/site/SiteForm";
import { partSources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Auto Parts | Sinai CargoWave",
  description: "New and used auto parts from RockAuto, Car-Part.com and U.S. suppliers, checked for fit and shipped to Ghana.",
};

const categories = ["Engines", "Transmissions", "Body parts", "Electrical", "Brakes", "Suspension", "Cooling", "Interior"];

export default function PartsPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Auto Parts" title="New & used auto parts from the U.S." image="/images/engine.jpg"
        text="Tell us the part you need. We check the fit, find the best price and ship it to you." />
      <section className="s-section">
        <div className="s-wrap s-two">
          <div>
            <h2 className="s-h2 sm">Popular categories</h2>
            <div className="s-chips">{categories.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
          <div>
            <h2 className="s-h2 sm">Supplier links</h2>
            <SourceCards items={partSources} icon="gear" />
          </div>
        </div>
      </section>
      <section className="s-section s-alt" id="request">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="parts" />
          <aside className="s-side-card">
            <h2>Good to know</h2>
            <ul>
              <li>We confirm compatibility before buying.</li>
              <li>Used parts are checked for condition.</li>
              <li>Small parts can go by air in about a week.</li>
              <li>Combine several parts into one shipment.</li>
            </ul>
            <a href="/login" className="s-btn s-btn-orange block">Customer Login</a>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
