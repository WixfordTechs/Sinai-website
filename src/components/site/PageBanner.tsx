import Image from "next/image";

export default function PageBanner({ crumb, title, text, image }: { crumb: string; title: string; text?: string; image: string }) {
  return (
    <section className="s-banner">
      <Image src={image} alt="" fill priority sizes="100vw" className="s-banner-img" />
      <div className="s-wrap s-banner-inner">
        <nav className="s-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span>{crumb}</span></nav>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
