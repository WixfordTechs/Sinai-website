import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SiteForm from "@/components/site/SiteForm";
import { Icon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Auto Parts | Sinai CargoWave",
  description: "Send your VIN and the part you need. Sinai CargoWave sources, checks fit, buys and ships new and used auto parts from the USA to Ghana.",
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
            <h2 className="s-h2 sm">How it works</h2>
            <ol className="s-plain-steps">
              <li>Send your vehicle VIN, a description of the part, condition, quantity and optional photos.</li>
              <li>We source the part in the USA and verify it fits your vehicle.</li>
              <li>You receive one quotation from Sinai CargoWave – part, handling and shipping included.</li>
              <li>After payment we buy the part, receive it at our U.S. warehouse and ship it to Ghana.</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="s-section s-alt" id="request">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="parts" />
          <aside className="s-side-card">
            <h2>Good to know</h2>
            <ul>
              <li>You deal only with Sinai CargoWave – we buy every part for you.</li>
              <li>We confirm compatibility with your VIN before buying.</li>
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
