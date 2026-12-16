import { NextResponse } from "next/server";

// Receives quote requests from the public site.
// If RESEND_API_KEY and QUOTE_TO_EMAIL are set, the request is emailed to the team.
// In M2 this will also save the request to MongoDB as a "New" request.
const FIELDS = ["name", "email", "phone", "origin", "destination", "service", "weight", "date", "message"] as const;
type Quote = Partial<Record<(typeof FIELDS)[number], string>>;

const clean = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 2000) : "");
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  const q: Quote = {};
  for (const f of FIELDS) q[f] = clean(body[f]);
  if (!q.name || !q.phone || !q.service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email ?? "")) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  if (!key || !to) {
    console.log("[quote] email not configured – request:", q);
    return NextResponse.json({ delivered: false });
  }

  const rows = FIELDS.filter((f) => q[f]).map((f) => `<tr><td style="padding:4px 12px 4px 0;color:#4b5568">${f}</td><td>${esc(q[f]!)}</td></tr>`).join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.QUOTE_FROM_EMAIL || "Sinai CargoWave <onboarding@resend.dev>",
      to: [to],
      reply_to: q.email,
      subject: `New quote request – ${q.service} – ${q.name}`,
      html: `<h2>New quote request</h2><table>${rows}</table>`,
    }),
  });
  if (!res.ok) {
    console.error("[quote] email failed", res.status, await res.text());
    return NextResponse.json({ delivered: false });
  }
  return NextResponse.json({ delivered: true });
}
