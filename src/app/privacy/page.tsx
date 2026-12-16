import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy | Sinai CargoWave" };

export default function Privacy() {
  return <PolicyPage title="Privacy Policy" updated="December 2026"
    intro="How Sinai CargoWave collects, uses and protects your personal information."
    sections={[
      { h: "Information we collect", list: ["Contact details: name, phone/WhatsApp number, email and delivery address.", "Request details: vehicles, parts or cargo you ask us to source or ship.", "Payment records: invoices, amounts paid and receipts you upload. We do not store full card numbers – card payments are processed by our payment provider.", "Identity documents needed for export, customs or delivery (for example a Ghana Card or passport)."] },
      { h: "How we use it", list: ["To prepare quotations and buy, store and ship items on your behalf.", "To process payments and keep accounting records.", "To send updates about your requests, payments and shipments by email, WhatsApp or in your account.", "To meet legal, export and customs requirements."] },
      { h: "Sharing", p: ["We share only what is necessary with sellers, auctions, carriers, warehouses, customs agents and payment providers to complete your order. We do not sell your personal information."] },
      { h: "Storage and security", p: ["Your data is stored securely and access is limited to authorised staff in the USA and Ghana. Staff accounts use multi-factor authentication and activity is logged."] },
      { h: "Your choices", p: ["You can view and update your details in your customer account, change your notification preferences, or ask us to delete your data where we are not required to keep it by law."] },
    ]} />;
}
