import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import Reveal from "@/components/Reveal";
import SplitWords from "@/components/SplitWords";
import { posts, getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | Sinai CargoWave`, description: post.text, openGraph: { title: post.title, description: post.text, images: [post.img], type: "article" } };
}

export default async function Article({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = posts.filter((p) => p.slug !== post.slug);

  return (
    <SiteShell solidNav>
      <article>
        <header className="section article-head">
          <Reveal className="container section-head">
            <div className="left">
              <span className="eyebrow">{post.tag}</span>
              <SplitWords as="h1" className="h1 article-title" text={post.title} />
            </div>
            <p className="right body">{post.text}</p>
          </Reveal>
          <Reveal className="container article-cover" delay={150}>
            <div className="img"><Image src={post.img} alt="" fill priority sizes="(max-width:1600px) 100vw, 1600px" style={{ objectFit: "cover" }} /></div>
          </Reveal>
        </header>

        <section className="section article-section">
          <Reveal className="article-body">
            <p className="article-date">Date: {post.date} · {post.readMin} min read</p>
            {post.body.map((b, i) => (
              <div key={i}>
                {b.h && <h2>{b.h}</h2>}
                {b.p && <p>{b.p}</p>}
                {b.list && <ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {b.tip && <aside className="article-tip"><b>Tip</b>{b.tip}</aside>}
              </div>
            ))}
          </Reveal>
        </section>
      </article>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head"><div className="left"><h2 className="h2">Other Posts</h2></div></Reveal>
          <div className="blog-grid">
            {others.map((p, i) => (
              <Reveal as="a" href={`/blog/${p.slug}`} key={p.slug} className="post" delay={i * 80}>
                <div className="img"><Image src={p.img} alt="" fill sizes="(max-width:809px) 100vw, 33vw" style={{ objectFit: "cover" }} /></div>
                <div className="meta">{p.tag}<i />{p.date}</div>
                <h3 className="h6">{p.title}</h3>
                <p className="body">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
