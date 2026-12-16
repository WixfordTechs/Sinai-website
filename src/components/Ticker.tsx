import { partners } from "@/lib/content";

export default function Ticker() {
  const row = [...partners, ...partners];
  return (
    <section className="ticker-wrap" aria-label="Marketplaces we buy from">
      <div className="ticker-inner">
        <p className="small">We buy from the marketplaces you already use:</p>
        <div className="ticker">
          <div className="ticker-track">
            {row.map((p, i) => <span key={i} className="ticker-item" aria-hidden={i >= partners.length}>{p}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
