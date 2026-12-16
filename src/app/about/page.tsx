import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import { Icon } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "About Us | Sinai CargoWave",
  description: "Sinai Logistics & Management LLC – a USA and Ghana team sourcing vehicles and parts and shipping them safely to Ghana.",
};

const stats = [["2", "Offices – USA & Ghana"], ["3", "Services in one"], ["USD/GHS", "Clear pricing"], ["WhatsApp", "Support on both sides"]];
const values = ["Honest, itemised quotations", "Inspection before purchase", "Clear updates at every step", "Secure payment records", "Respect for your budget"];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageBanner crumb="About Us" title="A U.S. company connecting Africa to American vehicles and parts" image="/images/about-1.jpg"
        text="Sinai CargoWave is operated by Sinai Logistics & Management LLC, with teams in the United States and Ghana." />
      <section className="s-section">
        <div className="s-wrap s-two center">
          <div>
            <span className="s-eyebrow">Our mission</span>
            <h2 className="s-h2 sm">Simple, transparent and safe</h2>
            <p className="s-lead">To make buying and shipping from the U.S. simple, transparent and safe for customers in Ghana and across Africa – with one partner handling sourcing, purchasing, warehousing and delivery.</p>
            <dl className="s-stats">{stats.map(([n, l]) => <div key={l} className="s-card"><dt>{n}</dt><dd>{l}</dd></div>)}</dl>
          </div>
          <div className="s-about-img"><Image src="/images/team.jpg" alt="Member of the Sinai CargoWave warehouse team" fill sizes="(max-width: 1000px) 100vw, 560px" /></div>
        </div>
      </section>
      <section className="s-section s-alt">
        <div className="s-wrap s-two">
          <div className="s-about-img short"><Image src="/images/ind-5.jpg" alt="Cargo being prepared for export" fill sizes="(max-width: 1000px) 100vw, 560px" /></div>
          <div>
            <span className="s-eyebrow">What we stand for</span>
            <h2 className="s-h2 sm">Our promise to every customer</h2>
            <ul className="s-checks">{values.map((v) => <li key={v}><Icon name="check" size={16} />{v}</li>)}</ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
