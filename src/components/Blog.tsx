import Image from "next/image";
import Button from "./Button";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { posts } from "@/lib/posts";

export default function Blog() {
  return (
    <section className="section" id="blog">
      <div className="container">
        <Reveal className="section-head">
          <div className="left">
            <span className="eyebrow">Guides &amp; news</span>
            <SplitWords className="h2" text="Shipping tips from our team" />
          </div>
          <Button href="/blog" variant="dark">View all articles</Button>
        </Reveal>
        <div className="blog-grid">
          {posts.map((p, i) => (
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
  );
}
