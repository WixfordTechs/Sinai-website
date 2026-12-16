"use client";

import * as d from "@/lib/portal-data";
import type { Tone } from "@/lib/portal-data";

export const Badge = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => <span className={`badge ${tone}`}>{children}</span>;

export function Timeline({ stage }: { stage: number }) {
  return (
    <ol className="timeline">
      {d.shipmentStages.map((s, i) => (
        <li key={s} className={i < stage ? "done" : i === stage ? "current" : ""}><i />{s}</li>
      ))}
    </ol>
  );
}

export function Card({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="p-card">
      <div className="p-card-head"><h3 className="h6">{title}</h3>{action}</div>
      {children}
    </div>
  );
}

export function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return <div className="p-stat"><span>{label}</span><strong>{value}</strong>{sub && <small>{sub}</small>}</div>;
}
