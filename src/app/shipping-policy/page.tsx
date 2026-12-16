import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Shipping & Refund Policy | Sinai CargoWave" };

export default function ShippingPolicy() {
  return <PolicyPage title="Shipping & Refund Policy" updated="December 2026"
    intro="Transit times, storage, insurance, cancellations and refunds."
    sections={[
      { h: "Transit times", p: ["Ocean shipping from U.S. ports to Tema usually takes 4–6 weeks, depending on the sailing schedule and clearing. Air freight usually takes 5–10 business days. These are estimates, not guarantees."] },
      { h: "Warehouse storage", p: ["Items can be stored free for a limited period at our U.S. warehouse. After that, storage charges apply and are shown on your invoice."] },
      { h: "Insurance and damage", p: ["Marine insurance is available on request and is recommended for vehicles. Please report any damage within 48 hours of delivery with photos, through your account or on WhatsApp."] },
      { h: "Cancellations", list: ["Before purchase: you can cancel and receive your deposit back, minus any non-refundable fees stated in your quotation.", "After purchase: the item belongs to you. We can resell it or store it, but seller and auction fees cannot be refunded.", "After shipping: shipping charges are not refundable once the cargo has been loaded."] },
      { h: "Refunds", p: ["Approved refunds are paid by the original payment method within 10 business days of approval."] },
    ]} />;
}
