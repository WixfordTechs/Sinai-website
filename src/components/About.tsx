import Image from "next/image";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { stats } from "@/lib/content";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <div className="about-text">
          <Reveal className="section-head" style={{ marginBottom: 0 }}>
            <div className="left">
              <span className="eyebrow">Why choose Sinai</span>
              <SplitWords className="h2" text="Your trusted bridge between the USA and Ghana" />
            </div>
          </Reveal>
          <Reveal as="p" className="body" style={{ maxWidth: 520 }}>
            Sinai Logistics &amp; Management runs CargoWave to make buying and shipping from America simple. One team handles sourcing, purchasing, warehousing, shipping and delivery, and you can follow every step online.
          </Reveal>
          <Reveal className="stats">
            {stats.map((s, i) => (
              <div key={s.label}>
                <div className="stat-row">
                  <div className="num"><div className="h4">{s.num}</div><div className="small">{s.label}</div></div>
                  <p className="desc body">{s.desc}</p>
                </div>
                {i < stats.length - 1 && <div className="divider" style={{ marginTop: 20 }} />}
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal className="about-grid">
          <div className="tile wide"><Image src="/images/about-1.jpg" alt="Port operations" fill sizes="(max-width:1199px) 100vw, 50vw" style={{ objectFit: "cover" }} /></div>
          <div className="tile"><Image src="/images/team.jpg" alt="Sinai warehouse team member" fill sizes="(max-width:809px) 100vw, 25vw" style={{ objectFit: "cover" }} /></div>
          <div className="quote-tile">
            <p className="body" style={{ color: "var(--navy)" }}>
              “Every customer should know where their car or parts are at every moment. That is the standard we work to.”
            </p>
            <div className="who">
              <div className="av"><Image src="/images/avatar.jpg" alt="" fill sizes="48px" style={{ objectFit: "cover" }} /></div>
              <div><div style={{ fontWeight: 500 }}>Henry</div><div className="small">Founder, Sinai CargoWave</div></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
