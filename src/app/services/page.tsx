import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import { Icon } from "@/components/site/icons";
import { serviceDetails } from "@/lib/service-details";

export const metadata: Metadata = {
  title: "Our Services | Sinai CargoWave",
  description: "Vehicle sourcing, auto parts, general product sourcing, ocean and container shipping, barrels and boxes, warehousing, customs and delivery – USA to Ghana.",
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageBanner crumb="Services" title="Everything from purchase to delivery" image="/images/services.jpg"
        text="Eight services, one partner – sourcing, buying, storing and shipping from the USA to Ghana." />
      <section className="s-section">
        <div className="s-wrap">
          <div className="s-grid4">
          {serviceDetails.map((s) => (
            <a key={s.slug} href={`/services/${s.slug}`} className="s-card s-svc">
              <div className="s-svc-img"><Image src={s.hero} alt="" fill sizes="(max-width: 800px) 100vw, 300px" /></div>
              <div className="s-svc-body">
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <span className="s-more">Learn more <Icon name="arrow" size={14} /></span>
              </div>
            </a>
          ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
