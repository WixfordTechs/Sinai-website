"use client";
import { useState } from "react";
import Image from "next/image";
import type { VehiclePhoto } from "@/lib/portal-data";

// Drawn stand-ins used until the team uploads real inspection photos.
function CarArt({ view }: { view: VehiclePhoto["view"] }) {
  const body = "#c9ced8", dark = "#1f2a44", glass = "#8fb3d9";
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={`${view} view illustration`} className="p-car-art">
      <defs><linearGradient id={`sky-${view}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9eef7" /><stop offset="1" stopColor="#f7f8fb" /></linearGradient></defs>
      <rect width="320" height="200" fill={`url(#sky-${view})`} />
      <rect y="150" width="320" height="50" fill="#e3e6ec" />
      {view === "side" && <g>
        <path d="M40 140 L52 110 Q60 98 78 96 L118 94 Q132 72 160 70 L208 70 Q228 72 244 94 L270 100 Q284 104 286 120 L288 140 Z" fill={body} />
        <path d="M126 94 Q138 78 160 77 L186 77 L186 94 Z M192 77 L208 77 Q222 79 234 94 L192 94 Z" fill={glass} />
        <circle cx="90" cy="142" r="20" fill={dark} /><circle cx="90" cy="142" r="9" fill="#9aa3b2" />
        <circle cx="240" cy="142" r="20" fill={dark} /><circle cx="240" cy="142" r="9" fill="#9aa3b2" />
        <rect x="270" y="110" width="12" height="6" rx="2" fill="#f5821f" />
      </g>}
      {(view === "front" || view === "rear") && <g>
        <path d="M70 150 L72 112 Q76 96 92 92 L110 70 Q116 62 128 62 L192 62 Q204 62 210 70 L228 92 Q244 96 248 112 L250 150 Z" fill={body} />
        <path d="M114 90 L126 70 L194 70 L206 90 Z" fill={glass} />
        <rect x="58" y="146" width="34" height="18" rx="5" fill={dark} /><rect x="228" y="146" width="34" height="18" rx="5" fill={dark} />
        {view === "front"
          ? <><rect x="80" y="104" width="36" height="12" rx="5" fill="#f4f6fa" /><rect x="204" y="104" width="36" height="12" rx="5" fill="#f4f6fa" /><rect x="128" y="112" width="64" height="16" rx="4" fill={dark} /></>
          : <><rect x="78" y="104" width="40" height="12" rx="4" fill="#d6453d" /><rect x="202" y="104" width="40" height="12" rx="4" fill="#d6453d" /><rect x="136" y="114" width="48" height="12" rx="2" fill="#f4f6fa" /></>}
      </g>}
      {view === "interior" && <g>
        <rect x="30" y="40" width="260" height="70" rx="14" fill="#2b3550" />
        <circle cx="100" cy="120" r="38" fill="none" stroke={dark} strokeWidth="10" /><circle cx="100" cy="120" r="8" fill={dark} />
        <rect x="170" y="60" width="90" height="40" rx="6" fill="#4b6fa3" />
        <rect x="150" y="125" width="130" height="30" rx="8" fill="#3a4563" />
      </g>}
    </svg>
  );
}

export default function VehicleInfo({ photos, specs, inspection }: { photos: VehiclePhoto[]; specs: [string, string][]; inspection: string }) {
  const [i, setI] = useState(0);
  const p = photos[i];
  const demo = photos.some((x) => !x.src);
  return (
    <div className="p-vehicle">
      <div className="p-gallery">
        <div className="p-gallery-main">
          {p.src ? <Image src={p.src} alt={p.label} fill sizes="(max-width: 900px) 100vw, 480px" style={{ objectFit: "cover" }} /> : <CarArt view={p.view} />}
          <span className="p-gallery-tag">{i + 1} / {photos.length} · {p.label}</span>
        </div>
        <div className="p-thumbs">
          {photos.map((x, n) => (
            <button key={x.label} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Show ${x.label} photo`}>
              {x.src ? <Image src={x.src} alt="" fill sizes="100px" style={{ objectFit: "cover" }} /> : <CarArt view={x.view} />}
            </button>
          ))}
        </div>
        {demo && <p className="small muted">Sample images – real inspection photos from our U.S. team appear here.</p>}
      </div>
      <div>
        <h4 className="p-sub">Vehicle details</h4>
        <dl className="p-specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="p-inspect"><b>Inspection note</b><p>{inspection}</p></div>
      </div>
    </div>
  );
}
