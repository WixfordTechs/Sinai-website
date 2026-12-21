import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SourceCards from "@/components/site/SourceCards";
import SiteForm from "@/components/site/SiteForm";
import { Icon } from "@/components/site/icons";
import { vehicleSources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Vehicle Sourcing | Sinai CargoWave",
  description: "Buy from trusted U.S. dealerships – or Copart and IAA auctions on request – and we will inspect, buy and ship your car from the USA to Ghana.",
};

export default function VehiclesPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Vehicle Sourcing" title="Buy from trusted U.S. dealerships" image="/images/cars.jpg"
        text="Browse U.S. dealer stock, then send us the listing. We confirm it with the dealer, buy it and ship it to you. Auction cars available on request." />
      <section className="s-section">
        <div className="s-wrap">
          <div className="s-head">
            <span className="s-eyebrow">Recommended</span>
            <h2 className="s-h2 sm">Dealership sourcing</h2>
            <p className="s-muted">Most of our customers buy from licensed U.S. dealerships – clean titles, known history and fewer surprises. Found a car you like? Copy the link into the request form below, or just tell us your budget and we will search for you.</p>
          </div>
          <SourceCards items={vehicleSources.filter((s) => s.kind === "dealer")} icon="car" />
          <div className="s-head s-mt">
            <h2 className="s-h2 sm">Auction purchasing (optional)</h2>
            <p className="s-muted">Prefer an auction car? Send us the lot number.</p>
          </div>
          <SourceCards items={vehicleSources.filter((s) => s.kind === "auction")} icon="car" />
          <div className="s-note"><Icon name="shield" size={18} />Buying from Copart or IAA? We can bid or buy on your behalf as a registered buyer, then arrange inland transport and shipping.</div>
        </div>
      </section>
      <section className="s-section s-alt" id="request">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="vehicle" />
          <aside className="s-side-card">
            <h2>What happens next?</h2>
            <ul>
              <li>Our U.S. team reviews the vehicle and its history.</li>
              <li>You receive a quotation in USD and GHS.</li>
              <li>Approve and pay a deposit to start the purchase.</li>
              <li>Follow every step in your customer account.</li>
            </ul>
            <a href="/login" className="s-btn s-btn-orange block">Customer Login</a>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
