import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import TrackBox from "@/components/site/TrackBox";

export const metadata: Metadata = {
  title: "Track Your Order | Sinai CargoWave",
  description: "Follow your vehicle, parts or cargo through every stage from our U.S. warehouse to delivery in Ghana.",
};

const stages = [
  ["Received", "Your item has arrived at our U.S. warehouse."],
  ["Warehouse Processing", "Logged, photographed and prepared for export."],
  ["Dispatched", "Handed to the carrier and on its way to the port."],
  ["In Transit", "On the vessel or flight to Ghana."],
  ["Arrived", "Arrived at Tema port or Kotoka airport."],
  ["Customs / Delivery", "Clearing customs and out for delivery."],
  ["Delivered", "Handed over to you. Documents stay in your account."],
];

export default function TrackPage() {
  return (
    <SiteShell>
      <PageBanner crumb="Track Order" title="Track your shipment" image="/images/about-2.jpg"
        text="Enter the tracking number from your confirmation email or customer account." />
      <section className="s-section">
        <div className="s-wrap s-narrow"><TrackBox /></div>
      </section>
      <section className="s-section s-alt">
        <div className="s-wrap">
          <div className="s-head"><span className="s-eyebrow">Stages</span><h2 className="s-h2 sm">What each status means</h2></div>
          <ol className="s-grid4">
            {stages.map(([t, d], i) => <li key={t} className="s-card s-stage"><span>{i + 1}</span><b>{t}</b><small>{d}</small></li>)}
          </ol>
        </div>
      </section>
    </SiteShell>
  );
}
