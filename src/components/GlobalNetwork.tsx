import Button from "./Button";
import Reveal from "./Reveal";
import SplitWords from "./SplitWords";
import { isLand, MAP } from "@/lib/world-mask";

// Dotted world map (rendered at build time) with Sinai's USA → Ghana route.
const W = 360;
const H = MAP.north - MAP.south;
const STEP = 2.2;
const pt = (lat: number, lng: number) => [lng + 180, MAP.north - lat] as const;

const dots: [number, number][] = [];
for (let lat = MAP.north, row = 0; lat >= MAP.south; lat -= STEP, row++) {
  for (let lng = -180 + (row % 2 ? STEP / 2 : 0); lng < 180; lng += STEP) {
    if (isLand(lat, lng)) dots.push(pt(lat, lng) as [number, number]);
  }
}

type Pin = { label: string; note: string; lat: number; lng: number; kind: "us" | "gh" | "af"; tip?: "top" | "bottom" | "left" | "right"; show?: boolean };
const pins: Pin[] = [
  { label: "Baltimore & Newark", note: "East Coast ports · U.S. warehouse", lat: 39.6, lng: -76.2, kind: "us", tip: "top", show: true },
  { label: "Houston, TX", note: "Gulf Coast port", lat: 29.8, lng: -95.4, kind: "us", tip: "bottom", show: true },
  { label: "Tema, Ghana", note: "Arrival port · Accra office · Kumasi delivery", lat: 5.7, lng: 0, kind: "gh", tip: "top", show: true },
  { label: "Lagos, Nigeria", note: "West Africa delivery", lat: 6.5, lng: 3.4, kind: "af", tip: "right" },
];

const arc = (a: Pin, b: Pin, lift: number) => {
  const [x1, y1] = pt(a.lat, a.lng);
  const [x2, y2] = pt(b.lat, b.lng);
  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - lift} ${x2} ${y2}`;
};
const tema = pins[2];
const routes = [arc(pins[0], tema, 22), arc(pins[1], tema, 6)];

const stats = [
  ["3", "U.S. ports"],
  ["7", "Tracked stages"],
  ["2", "Offices – USA & Ghana"],
];

export default function GlobalNetwork() {
  return (
    <section className="section network" id="network">
      <div className="container">
        <Reveal className="section-head">
          <div className="left">
            <span className="eyebrow">Our network</span>
            <SplitWords className="h2" text="From U.S. ports to your door in Ghana" />
          </div>
          <p className="right body">We ship from Baltimore, Newark and Houston to Tema, and deliver across Ghana and West Africa – with trusted carriers and our own team on both sides.</p>
        </Reveal>

        <Reveal className="network-map" delay={150}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>
              <linearGradient id="net-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.55" stopColor="#0b1f3a" stopOpacity="0.32" />
                <stop offset="1" stopColor="#0b1f3a" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <g fill="url(#net-fade)">{dots.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={0.62} />)}</g>
            {routes.map((d, i) => (
              <g key={i}>
                <path d={d} className="net-route-bg" />
                <path d={d} className="net-route" style={{ animationDelay: `${i * 0.8}s` }} />
              </g>
            ))}
          </svg>
          {pins.map((p) => {
            const [x, y] = pt(p.lat, p.lng);
            return (
              <div key={p.label} className={`net-pin ${p.kind} tip-${p.tip ?? "top"} ${p.show ? "show" : ""}`} style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }} tabIndex={0}>
                <i />
                <span className="net-tip"><b>{p.label}</b>{p.note}</span>
              </div>
            );
          })}
        </Reveal>

        <Reveal className="network-foot" delay={200}>
          <div className="network-stats">{stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
          <Button href="/shipping#quote" variant="dark">Request a quote</Button>
        </Reveal>
      </div>
    </section>
  );
}
