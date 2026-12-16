import SiteShell from "./SiteShell";
import PageHero from "./PageHero";
import { contact } from "@/lib/content";

export type PolicySection = { h: string; p?: string[]; list?: string[] };

export default function PolicyPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: PolicySection[] }) {
  return (
    <SiteShell cta={false}>
      <PageHero eyebrow="Policies" title={title} text={intro} image="/images/wide.jpg" />
      <section className="section">
        <article className="prose">
          {/* Draft wording: to be reviewed and approved by Sinai Logistics & Management LLC before launch. */}
          <p className="draft">Last updated: {updated}</p>
          {sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          ))}
          <h2>Contact</h2>
          <p>Sinai Logistics &amp; Management LLC (operating as Sinai CargoWave). Email <a href={`mailto:${contact.email}`}>{contact.email}</a>, WhatsApp USA {contact.whatsapp[0].display}, Ghana {contact.whatsapp[1].display}.</p>
        </article>
      </section>
    </SiteShell>
  );
}
