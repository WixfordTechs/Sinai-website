import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageBanner from "@/components/site/PageBanner";
import SiteForm from "@/components/site/SiteForm";
import { Icon } from "@/components/site/icons";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact | Sinai CargoWave",
  description: "Talk to Sinai CargoWave on WhatsApp in the USA or Ghana, or send us an email.",
};

export default function ContactPage() {
  const [usa, gh] = contact.whatsapp;
  const cards = [
    { icon: "phone" as const, tone: "navy", title: "USA Office", value: usa.display, href: `tel:+${usa.wa}` },
    { icon: "phone" as const, tone: "gold", title: "Ghana Office", value: gh.display, href: `tel:+${gh.wa}` },
    { icon: "mail" as const, tone: "orange", title: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <SiteShell cta={false}>
      <PageBanner crumb="Contact" title="We're here to help" image="/images/team.jpg"
        text="Reach our USA or Ghana team by phone, WhatsApp or email." />
      <section className="s-section s-alt">
        <div className="s-wrap s-form-grid">
          <SiteForm kind="contact" />
          <aside className="s-contact-list">
            {cards.map((c) => (
              <a key={c.title} href={c.href} className="s-card s-contact">
                <span className={`s-ico lg ${c.tone}`}><Icon name={c.icon} size={20} /></span>
                <span><small>{c.title}</small><b>{c.value}</b></span>
              </a>
            ))}
            <div className="s-card s-contact">
              <span className="s-ico lg green"><Icon name="chat" size={20} /></span>
              <span><small>WhatsApp</small><b>Both offices available</b>
                <span className="s-row tight">{contact.whatsapp.map((w) => <a key={w.wa} className="s-link" href={`https://wa.me/${w.wa}`} target="_blank" rel="noreferrer">Chat {w.label} →</a>)}</span>
              </span>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
