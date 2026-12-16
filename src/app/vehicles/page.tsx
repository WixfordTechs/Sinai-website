import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SourceCards from "@/components/site/SourceCards";
import SiteForm from "@/components/site/SiteForm";
import { Icon } from "@/components/site/icons";
import { vehicleSources } from "@/lib/content";

export const metadata: Metadata = {
  title: "Vehicle Sourcing | Sinai CargoWave",
  description: "Find a car on Cars.com, AutoTrader, CarGurus, Copart or IAA and we will inspect, buy and ship it from the USA to Ghana.",
};

export default function VehiclesPage() {
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Vehicle Sourcing" title="Find your next car in the U.S." image="/images/cars.jpg"
        text="Browse U.S. dealerships and auctions, then send us the listing. We check it, buy it and ship it to you." />
      <section className="s-section">
        <div className="s-wrap">
          <div className="s-head">
            <h2 className="s-h2 sm">Browse marketplaces &amp; auctions</h2>
            <p className="s-muted">Found a car you like? Copy the link or lot number into the request form below.</p>
          </div>
          <SourceCards items={vehicleSources} icon="car" />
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
