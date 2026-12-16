import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Guides & News | Sinai CargoWave",
  description: "Practical guides on buying cars at U.S. auctions, shipping to Ghana and clearing cargo at Tema.",
};

export default function BlogIndex() {
  const [featured, ...rest] = posts;
  return (
    <SiteShell>
      <PageHero eyebrow="Guides & news" title="Shipping tips from our team" image="/images/blog-2.jpg"
        text="Practical guides on buying in the USA, shipping to Ghana and getting your cargo cleared – written by the people who do it every week." />
      <section className="section">
        <div className="container">
          <Reveal as="a" href={`/blog/${featured.slug}`} className="post-featured">
            <div className="img"><Image src={featured.img} alt="" fill sizes="(max-width:1199px) 100vw, 55vw" style={{ objectFit: "cover" }} /></div>
            <div className="post-featured-text">
              <span className="post-badge">Featured</span>
              <div className="meta">{featured.tag}<i />{featured.date}<i />{featured.readMin} min read</div>
              <h2 className="h4">{featured.title}</h2>
              <p className="body">{featured.text}</p>
              <span className="post-more">Read article →</span>
            </div>
          </Reveal>
          <div className={`blog-grid ${rest.length === 2 ? "two" : ""}`} style={{ marginTop: 40 }}>
            {rest.map((p, i) => (
              <Reveal as="a" href={`/blog/${p.slug}`} key={p.slug} className="post" delay={i * 80}>
                <div className="img"><Image src={p.img} alt="" fill sizes="(max-width:809px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div>
                <div className="meta">{p.tag}<i />{p.date}<i />{p.readMin} min read</div>
                <h3 className="h6">{p.title}</h3>
                <p className="body">{p.text}</p>
                <span className="post-more">Read article →</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
