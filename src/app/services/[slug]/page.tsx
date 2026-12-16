import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SplitWords from "@/components/SplitWords";
import Steps from "@/components/Steps";
import QuoteForm from "@/components/QuoteForm";
import { serviceDetails, getService } from "@/lib/service-details";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: `${s.title} | Sinai CargoWave`, description: s.summary, openGraph: { title: s.title, description: s.summary, images: [s.hero] } };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();

  return (
    <SiteShell solidNav cta={false}>
      {/* 1 · Title + hero image */}
      <header className="section article-head">
        <Reveal className="container section-head">
          <div className="left"><span className="eyebrow">Services</span><SplitWords as="h1" className="h1" text={s.title} /></div>
          <p className="right body">{s.summary}</p>
        </Reveal>
        <Reveal className="container article-cover" delay={150}>
          <div className="img"><Image src={s.hero} alt={s.title} fill priority sizes="(max-width:1600px) 100vw, 1600px" style={{ objectFit: "cover" }} /></div>
        </Reveal>
      </header>

      {/* 2 · Intro + facts */}
      <section className="section">
        <div className="container svc-intro">
          <Reveal className="svc-intro-text">
            <span className="eyebrow">{s.intro.eyebrow}</span>
            <SplitWords className="h2" text={s.intro.title} />
            <p className="body">{s.intro.text}</p>
            <div><Button href={s.cta.href} variant="dark">{s.cta.label}</Button></div>
          </Reveal>
          <div className="svc-facts">
            {s.facts.map(([v, l], i) => (
              <Reveal key={l} className="svc-fact" delay={i * 70}><b>{v}</b><span>{l}</span></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Solutions */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container svc-sol">
          <Reveal className="svc-sol-img"><Image src={s.solutions.img} alt="" fill sizes="(max-width:1199px) 100vw, 55vw" style={{ objectFit: "cover" }} /></Reveal>
          <Reveal className="svc-sol-text" delay={120}>
            <span className="eyebrow">{s.solutions.eyebrow}</span>
            <SplitWords className="h2" text={s.solutions.title} />
            <ul>
              {s.solutions.items.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 4 · Cards (lanes / partners / steps) */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <div className="left"><span className="eyebrow">{s.cards.eyebrow}</span><SplitWords className="h2" text={s.cards.title} /></div>
            <p className="right body">{s.cards.text}</p>
          </Reveal>
          <div className="svc-cards">
            {s.cards.items.map((c, i) => (
              <Reveal key={c.title} className="svc-card" delay={i * 80}>
                <div className="img"><Image src={c.img} alt="" fill sizes="(max-width:809px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div>
                <div className="svc-card-body">
                  <div className="svc-card-top"><span>{c.tag}</span><em>{c.badge}</em></div>
                  <h3 className="h6">{c.title}</h3>
                  <dl>{c.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · How it works  6 · Quote */}
      <Steps />
      <QuoteForm />
    </SiteShell>
  );
}
