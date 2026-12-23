// Sample data for the customer portal frontend (M1). Replaced by the API in M2.

export const RATE = 15.5; // GHS per USD, admin-set
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
export const ghs = (n: number) => "GH₵" + Math.round(n * RATE).toLocaleString("en-US");

// Matches the Agreement status flow (7 stages).
export const shipmentStages = ["Received", "Warehouse Processing", "Dispatched", "In Transit", "Arrived", "Customs / Delivery", "Delivered"];

export const customer = { name: "Kwame Mensah", first: "Kwame", initials: "KM", city: "Accra", email: "customer@gmail.com", phone: "+233 24 000 0000", address: "East Legon, Accra, Ghana" };

export type Tone = "orange" | "gold" | "green" | "navy" | "grey" | "red";

export const requests = [
  { id: "REQ-2041", date: "Dec 08", item: "2019 Toyota Camry SE", type: "Vehicle", status: "Quotation Sent", tone: "orange" as Tone },
  { id: "REQ-2040", date: "Dec 07", item: "Used engine – 2.5L, Honda Accord 2016", type: "Parts", status: "Under Review", tone: "gold" as Tone },
  { id: "REQ-2035", date: "Dec 02", item: "Water filtration system – 2 units", type: "Product", status: "Under Review", tone: "gold" as Tone },
  { id: "REQ-2029", date: "Nov 27", item: "Floor mats + roof rack", type: "Parts", status: "Converted to Order", tone: "green" as Tone },
  { id: "REQ-2022", date: "Nov 18", item: "2 barrels + 3 boxes", type: "Shipping", status: "Information Required", tone: "red" as Tone },
];

export type VehiclePhoto = { view: "front" | "side" | "rear" | "interior"; label: string; src?: string };

export const quotations = [
  {
    id: "QT-0874", request: "REQ-2041", item: "2019 Toyota Camry SE", validUntil: "Dec 22", status: "Awaiting your approval", tone: "orange" as Tone,
    // Inspection photos are uploaded by the USA team (M2). `src` is optional: without it a drawn placeholder is shown.
    vehicle: {
      photos: [
        { view: "front", label: "Front" }, { view: "side", label: "Driver side" },
        { view: "rear", label: "Rear" }, { view: "interior", label: "Interior" },
      ] as VehiclePhoto[],
      specs: [["Year", "2019"], ["Make", "Toyota"], ["Model", "Camry SE"], ["Mileage", "41,200 mi"], ["VIN", "4T1B11HK5KU•••••"], ["Title", "Clean"],
        ["Engine", "2.5L 4-cylinder"], ["Transmission", "Automatic"], ["Exterior colour", "Celestial Silver"], ["Bought from", "U.S. dealership – Baltimore, MD"], ["Stock number", "K41822"], ["Keys", "Yes (2)"]] as [string, string][],
      inspection: "Inspected at the dealership on Dec 07. Clean title, no flood or frame damage, engine starts and drives. Small scratch on the rear bumper.",
    },
    lines: [["Vehicle purchase price", 12800], ["Dealer documentation fees", 650], ["U.S. inland transport", 450], ["Storage & handling", 150], ["Ocean freight – RoRo to Tema", 1900], ["Sinai CargoWave service fee", 500]] as [string, number][],
  },
];

export const orders = [
  { id: "ORD-1187", date: "Dec 08", item: "2019 Toyota Camry SE", stage: "Purchased", total: 16450, balance: 4200, shipment: "SCW-24017" },
  { id: "ORD-1179", date: "Nov 28", item: "Floor mats + roof rack", stage: "At Warehouse", total: 180, balance: 0, shipment: "Awaiting dispatch" },
];

export const invoices = [
  { id: "INV-5521", date: "Dec 08", order: "ORD-1187 · Camry", amount: 16450, paid: 12250, status: "Partly paid", tone: "gold" as Tone },
  { id: "INV-5503", date: "Nov 28", order: "ORD-1179 · Accessories", amount: 180, paid: 180, status: "Paid", tone: "green" as Tone },
];

export const payments = [
  { date: "Dec 08", ref: "PAY-3318", invoice: "INV-5521", method: "Bank transfer", amount: 4000, status: "Pending verification", tone: "gold" as Tone },
  { date: "Dec 03", ref: "PAY-3315", invoice: "INV-5521", method: "Paystack – Card", amount: 8250, status: "Verified", tone: "green" as Tone },
];

export const warehouse = [
  { name: "Used engine 2.5L (crated)", id: "WH-0931", qty: 1, received: "Dec 06", days: 3, storage: 15, status: "In storage", weight: "182 kg", photos: ["/images/engine.jpg", "/images/ind-4.jpg"] },
  { name: "Floor mats + roof rack", id: "WH-0930", qty: 2, received: "Dec 04", days: 5, storage: 10, status: "In storage", weight: "14 kg", photos: ["/images/ind-5.jpg"] },
];

// Support conversation with the Sinai team (sample until the backend is connected).
export type SupportMsg = { from: "me" | "team"; name: string; text: string; when: string };
export const support: SupportMsg[] = [
  { from: "me", name: "Kwame Mensah", text: "Hello, can the floor mats ship together with the engine?", when: "Dec 08, 10:12" },
  { from: "team", name: "Ama · Sinai CargoWave", text: "Yes – we will consolidate both items into one ocean shipment. You will see it under Shipments once it is booked.", when: "Dec 08, 11:40" },
];

export const shipments = [
  { id: "SCW-24017", item: "2019 Toyota Camry SE", stage: 1, method: "Ocean – RoRo", carrier: "Grimaldi · GRM-88213", route: "Baltimore, MD → Tema Port", eta: "Jan 18" },
  { id: "SCW-23988", item: "Toyota RAV4 2015 (previous order)", stage: 6, method: "Ocean – RoRo", carrier: "Grimaldi · GRM-87105", route: "Baltimore, MD → Tema Port", eta: "Delivered Oct 14" },
];

export const documents = [
  { name: "Quotation QT-0874.pdf", related: "REQ-2041", by: "Sinai team (USA)", date: "Dec 08" },
  { name: "Invoice INV-5521.pdf", related: "ORD-1187", by: "Sinai team (Ghana)", date: "Dec 08" },
  { name: "Bank transfer receipt.jpg", related: "INV-5521", by: "You", date: "Dec 08" },
  { name: "Vehicle history report.pdf", related: "ORD-1187", by: "Sinai team (USA)", date: "Dec 07" },
  { name: "Ghana Card (ID).pdf", related: "Profile", by: "You", date: "Nov 18" },
];

export type NoteKind = "Quotation" | "Payment" | "Shipment" | "Warehouse" | "Request";
export type Note = { id: number; kind: NoteKind; title: string; text: string; when: string; read: boolean; tab: string };

export const notifications: Note[] = [
  { id: 1, kind: "Quotation", title: "Quotation ready", text: "Quotation QT-0874 for the 2019 Toyota Camry SE is ready to review.", when: "2 hours ago", read: false, tab: "Quotations" },
  { id: 2, kind: "Request", title: "Information required", text: "We need more details for REQ-2022 (personal effects). Please reply.", when: "Yesterday", read: false, tab: "My Requests" },
  { id: 3, kind: "Payment", title: "Receipt received", text: "Your bank transfer receipt for INV-5521 ($4,000) is being verified.", when: "Dec 08", read: false, tab: "Invoices & Payments" },
  { id: 4, kind: "Shipment", title: "Shipment update", text: "SCW-24017 moved to Warehouse Processing at our Baltimore warehouse.", when: "Dec 07", read: true, tab: "Shipments" },
  { id: 5, kind: "Warehouse", title: "Item received", text: "Used engine 2.5L (WH-0931) was received at our U.S. warehouse.", when: "Dec 06", read: true, tab: "Warehouse Items" },
  { id: 6, kind: "Payment", title: "Payment verified", text: "Payment of $8,250 via Paystack was verified.", when: "Dec 03", read: true, tab: "Invoices & Payments" },
  { id: 7, kind: "Request", title: "Request converted", text: "REQ-2029 (floor mats + roof rack) became order ORD-1179.", when: "Nov 28", read: true, tab: "Orders" },
];

// ---------- Detail data (requests / orders) ----------
export const requestFlow = ["New", "Under Review", "Information Required", "Quotation Sent", "Approved", "Converted to Order"];

export type Msg = { from: "you" | "team"; who: string; text: string; when: string; file?: string };
export type RequestDetail = { fields: [string, string][]; history: { status: string; when: string; by: string }[]; messages: Msg[]; quote?: string };

export const requestDetails: Record<string, RequestDetail> = {
  "REQ-2041": {
    fields: [["Make / Model", "Toyota Camry SE"], ["Year", "2019"], ["Buy from", "U.S. dealership"], ["Listing link", "cars.com/vehicledetail/…"], ["Budget", "$17,000"], ["Destination", "Tema Port, Ghana"], ["Shipping", "Ocean – RoRo"]],
    history: [{ status: "New", when: "Dec 05, 10:12", by: "You" }, { status: "Under Review", when: "Dec 05, 14:40", by: "Sinai team (USA)" }, { status: "Quotation Sent", when: "Dec 08, 09:05", by: "Sinai team (USA)" }],
    messages: [{ from: "team", who: "Sinai team (USA)", text: "We inspected the car at the dealership – clean title, 41k miles. Quotation attached.", when: "Dec 08", file: "Quotation QT-0874.pdf" }],
    quote: "QT-0874",
  },
  "REQ-2040": {
    fields: [["Vehicle VIN", "1HGCR2F3•••••••••"], ["Part description", "Used engine – 2.5L"], ["Preferred condition", "Used – tested"], ["Quantity", "1"], ["Photos", "2 attached"]],
    history: [{ status: "New", when: "Dec 07, 08:30", by: "You" }, { status: "Under Review", when: "Dec 07, 11:15", by: "Sinai team (USA)" }],
    messages: [{ from: "team", who: "Sinai team (USA)", text: "We are sourcing a tested engine with warranty and checking it against your VIN. Quotation within 48 hours.", when: "Dec 07" }],
  },
  "REQ-2029": {
    fields: [["Vehicle VIN", "2T3BFREV•••••••••"], ["Part description", "Floor mats + roof rack"], ["Preferred condition", "New"], ["Quantity", "2"]],
    history: [{ status: "New", when: "Nov 24", by: "You" }, { status: "Under Review", when: "Nov 24", by: "Sinai team (USA)" }, { status: "Quotation Sent", when: "Nov 25", by: "Sinai team (USA)" }, { status: "Approved", when: "Nov 26", by: "You" }, { status: "Converted to Order", when: "Nov 27", by: "System" }],
    messages: [],
  },
  "REQ-2035": {
    fields: [["Product", "Water filtration system"], ["Category", "Filtration systems"], ["Brand / model", "Whole-house, 10 GPM"], ["Quantity", "2"], ["Destination", "Accra, Ghana"], ["Attachments", "Spec sheet.pdf"]],
    history: [{ status: "New", when: "Dec 02, 16:20", by: "You" }, { status: "Under Review", when: "Dec 03, 09:00", by: "Sinai team (USA)" }],
    messages: [{ from: "team", who: "Sinai team (USA)", text: "Thanks for the spec sheet. We are confirming availability and freight size – quotation to follow.", when: "Dec 03" }],
  },
  "REQ-2022": {
    fields: [["What are you shipping?", "Barrels + boxes"], ["Packages", "2 barrels, 3 boxes"], ["Shipping method", "Ocean – Shared container"], ["Pickup", "Woodbridge, VA"], ["Destination", "Kumasi, Ghana"]],
    history: [{ status: "New", when: "Nov 18", by: "You" }, { status: "Under Review", when: "Nov 19", by: "Sinai team (USA)" }, { status: "Information Required", when: "Nov 30", by: "Sinai team (USA)" }],
    messages: [{ from: "team", who: "Sinai team (USA)", text: "Please send the box dimensions and weight, plus a packing list of the contents for customs.", when: "Nov 30" }],
  },
};

export const purchaseStages = ["Order confirmed", "Deposit paid", "Purchased", "U.S. transport", "At warehouse", "Exported"];

// What the customer sees about an order. Supplier, purchase cost and margin are admin-only and never sent here.
export const orderDetails: Record<string, { stage: number; request: string; invoice: string; docs: string[]; lines: [string, number][]; info?: [string, string][] }> = {
  "ORD-1187": { stage: 2, request: "REQ-2041", invoice: "INV-5521", docs: ["Quotation QT-0874.pdf", "Invoice INV-5521.pdf", "Vehicle history report.pdf", "Bill of sale.pdf"], lines: quotations[0].lines },
  "ORD-1179": { stage: 4, request: "REQ-2029", invoice: "INV-5503", docs: ["Quotation QT-0861.pdf", "Invoice INV-5503.pdf"], lines: [["Floor mats + roof rack (sourced & purchased by Sinai CargoWave)", 140], ["Handling", 40]],
    info: [["Parts", "All-weather floor mats + roof rack"], ["For VIN", "2T3BFREV•••••••••"], ["Condition", "New"], ["Quantity", "2"], ["Fitment", "Verified by Sinai CargoWave"]] },
};
