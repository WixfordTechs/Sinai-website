import Image from "next/image";
import Button from "./Button";
import SplitWords from "./SplitWords";
import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section className="cta" id="portal">
      <Image src="/images/cta.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
      <div className="cta-inner">
        <div className="cta-content"><div className="wrap">
          <span className="eyebrow light">Ready when you are</span>
          <SplitWords className="h2" text="Start shipping from the USA to Ghana today" />
          <Reveal as="p" className="body">Create your free customer account to request quotes, pay in USD or GHS and track every order.</Reveal>
          <Reveal className="hero-ctas" delay={150}>
            <Button href="/shipping#quote">Get a shipping quote</Button>
            <Button href="/login" variant="gold">Customer Access</Button>
          </Reveal>
        </div></div>
      </div>
    </section>
  );
}
