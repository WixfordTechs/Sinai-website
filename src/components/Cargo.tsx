import Image from "next/image";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { Car, Ship } from "./Icons";
import { cargo } from "@/lib/content";

// 4-col / 3-row mosaic of cards and photos, like the reference "Industries" grid.
export default function Cargo() {
  const card = (i: number, dark = false) => (
    <Reveal className={`card ${dark ? "gold-card" : ""}`} delay={i * 60}>
      <span className="ic">{i % 2 ? <Ship /> : <Car />}</span>
      <div><div className="h6" style={{ marginBottom: 8 }}>{cargo[i].title}</div><p className="small">{cargo[i].text}</p></div>
    </Reveal>
  );
  const tile = (src: string, span = false) => (
    <Reveal className={`tile ${span ? "span2" : ""}`}><Image src={src} alt="" fill sizes="(max-width:809px) 100vw, 50vw" style={{ objectFit: "cover" }} /></Reveal>
  );
  return (
    <section className="section" id="cargo">
      <div className="container">
        <Reveal className="section-head">
          <div className="left">
            <span className="eyebrow">What we ship</span>
            <SplitWords className="h2" text="From a single part to a full container" />
          </div>
          <p className="right body">Whatever you are bringing home or importing for your business, we handle it with care and complete paperwork.</p>
        </Reveal>
        <div className="grid-cards">
          {card(0)}{tile("/images/ind-5.jpg", true)}{card(1)}
          {tile("/images/ind-6.jpg")}{card(2, true)}{card(3)}{tile("/images/ind-2.jpg")}
          {card(4)}{tile("/images/ind-3.jpg")}{card(5)}{tile("/images/ind-1.jpg")}
        </div>
      </div>
    </section>
  );
}
