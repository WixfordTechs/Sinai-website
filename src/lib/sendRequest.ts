import { contact } from "./content";

export type RequestData = Record<string, string>;

/** Posts a public-site request to /api/quote. Returns whether it was emailed to the team. */
export async function sendRequest(data: RequestData): Promise<{ delivered: boolean }> {
  const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error(String(res.status));
  return { delivered: Boolean((await res.json()).delivered) };
}

/** WhatsApp deep link with the request pre-filled (fallback / faster channel). */
export function whatsappLink(title: string, data: RequestData, labels: Record<string, string>) {
  const lines = Object.entries(labels).filter(([k]) => data[k]).map(([k, l]) => `${l}: ${data[k]}`);
  const text = `Hello Sinai CargoWave – ${title}\n${lines.join("\n")}`;
  return `https://wa.me/${contact.whatsapp[0].wa}?text=${encodeURIComponent(text)}`;
}
