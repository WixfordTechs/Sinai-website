import { Icon } from "./icons";

const tones = ["navy", "teal", "gold", "orange", "orange"];

export default function SourceCards({ items, icon }: { items: { name: string; url: string; desc: string }[]; icon: "car" | "gear" }) {
  return (
    <div className="s-sources">
      {items.map((s, i) => (
        <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="s-card s-source">
          <span className={`s-ico ${tones[i % tones.length]}`}><Icon name={icon} size={18} /></span>
          <span><b>{s.name}</b><small>{s.desc}</small></span>
          <Icon name="ext" size={15} className="s-source-ext" />
        </a>
      ))}
    </div>
  );
}
