import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Terms of Service | Sinai CargoWave" };

export default function Terms() {
  return <PolicyPage title="Terms of Service" updated="December 2026"
    intro="The terms that apply when you use our website, customer portal and services."
    sections={[
      { h: "Our services", p: ["Sinai CargoWave sources vehicles and auto parts in the United States on your behalf, receives and stores them at our U.S. warehouse, and arranges shipping and delivery to Ghana and other African destinations."] },
      { h: "Quotations", list: ["Each request receives a written quotation listing the item price, fees, transport, storage and shipping.", "Quotations are valid until the date shown. Auction prices and availability can change until the purchase is completed.", "Work starts only after you approve the quotation in your account."] },
      { h: "Payments", list: ["A deposit is required before we purchase on your behalf; the balance is due before release or delivery, as stated on your invoice.", "Prices are in USD. GHS amounts use the exchange rate shown on your invoice.", "Bank transfer and Zelle payments are confirmed once our finance team verifies your receipt."] },
      { h: "Your responsibilities", list: ["Give accurate information about the items you want and your delivery details.", "Do not ask us to ship prohibited, illegal or dangerous goods.", "Pay applicable duties and taxes in the destination country unless your quotation says otherwise."] },
      { h: "Liability", p: ["We take care to inspect and handle your items, but vehicles from auctions are often sold as-is. Our liability is limited to the service fees you paid for the affected order, except where the law says otherwise."] },
      { h: "Your account", p: ["Keep your login details safe. You are responsible for activity in your account. We may suspend accounts used for fraud or abuse."] },
    ]} />;
}
