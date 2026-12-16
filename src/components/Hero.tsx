import Image from "next/image";
import Button from "./Button";
import SplitWords from "./SplitWords";
import Reveal from "./Reveal";
import { heroCtas } from "@/lib/content";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <Image src="/images/hero.jpg" alt="Container ship arriving at port" fill priority sizes="100vw" className="hero-bg" />
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-top">
            <div className="hero-text">
              <SplitWords as="h1" className="h1" text="Across the Sea with Ease" />
              <Reveal as="p" className="body" delay={300}>
                We source vehicles and auto parts in the USA and ship them safely to Ghana, with clear quotes, flexible payment and live tracking from your phone.
              </Reveal>
              <Reveal className="hero-ctas" delay={450}>
                {heroCtas.map((c) => <Button key={c.label} href={c.href} variant={c.variant}>{c.label}</Button>)}
              </Reveal>
            </div>
            <Reveal className="hero-side" delay={600}>
              <span className="hero-tag"><i />USA → Ghana</span>
              <div className="hero-meta"><span>Shipping lane</span>Baltimore · Houston → Tema</div>
            </Reveal>
          </div>
          <Reveal className="hero-bottom" delay={200}>
            <div className="stat-card">
              <div className="dark">
                <div><small>Track every order</small>Status updates</div>
                <div className="h4">7 stages</div>
              </div>
              <div className="light">
                <div><small>Pay your way</small>Currencies</div>
                <div className="row"><div className="h6">USD</div><div className="h6">GHS</div></div>
              </div>
            </div>
            <div className="lane-card">
              <div className="route">
                <div><small>From</small>United States</div>
                <span className="pill">⇄</span>
                <div style={{ textAlign: "right" }}><small>To</small>Ghana</div>
              </div>
              <div className="img"><Image src="/images/lane.jpg" alt="Cargo containers" fill sizes="280px" style={{ objectFit: "cover" }} /></div>
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
