import Image from "next/image";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";

type Props = { eyebrow: string; title: string; text?: string; image?: string; children?: React.ReactNode };

export default function PageHero({ eyebrow, title, text, image = "/images/hero.jpg", children }: Props) {
  return (
    <header className="page-hero" id="top">
      <Image src={image} alt="" fill priority sizes="100vw" className="hero-bg" />
      <div className="page-hero-inner">
        <span className="eyebrow light">{eyebrow}</span>
        <SplitWords as="h1" className="h1" text={title} />
        {text && <Reveal as="p" className="body" delay={250}>{text}</Reveal>}
        {children && <Reveal className="hero-ctas" delay={400}>{children}</Reveal>}
      </div>
    </header>
  );
}
