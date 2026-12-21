// Site content for Sinai CargoWave. Layout follows the Ciketo reference;
// all copy is Sinai's own (from the signed agreement / proposal).

export const contact = {
  email: "sinai.cargocorp@gmail.com",
  whatsapp: [
    { label: "USA", display: "+1 571 697 8272", wa: "15716978272" },
    { label: "Ghana", display: "+233 54 695 0182", wa: "233546950182" },
  ],
};

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Vehicle Sourcing", href: "/vehicles" },
  { label: "Auto Parts", href: "/parts" },
  { label: "Shipping", href: "/shipping" },
  { label: "Track Order", href: "/track" },
  { label: "Contact", href: "/contact" },
];

export const heroCtas: { label: string; href: string; variant: "light" | "dark" }[] = [
  { label: "Find Your Next Car", href: "/vehicles", variant: "light" },
  { label: "Get a Shipping Quote", href: "/shipping#quote", variant: "dark" },
];

export const partners = ["Cars.com", "AutoTrader", "CarGurus", "Copart", "IAA"];

export const stats = [
  { num: "2", label: "Countries, one team", desc: "Staff in the USA and Ghana handle buying, inspection, loading and delivery." },
  { num: "1", label: "Online portal", desc: "Requests, quotations, invoices, documents and tracking all in one account." },
  { num: "USD / GHS", label: "Flexible payment", desc: "Pay in dollars or cedis, in full or with deposits and part-payments." },
];

export const services = [
  {
    title: "Vehicle Sourcing",
    slug: "vehicle-sourcing",
    img: "/images/lane.jpg",
    alt: "Vehicles parked at a port terminal",
    href: "/vehicles",
    cta: "Request a vehicle",
    text: "Pick a car from Cars.com, AutoTrader, CarGurus, Copart or IAA, or send us your wish list. We check the vehicle, buy it on your behalf and get it ready for export.",
  },
  {
    title: "Auto Parts Procurement",
    slug: "auto-parts-procurement",
    img: "/images/ind-3.jpg",
    alt: "Staff checking auto parts on shelves",
    href: "/parts",
    cta: "Request auto parts",
    text: "Send us your VIN and the part you need. We source, verify, buy and ship new and used parts from the USA to Ghana.",
  },
  {
    title: "Ocean Shipping",
    slug: "ocean-shipping",
    img: "/images/service-item.jpg",
    alt: "Container ship at sea",
    href: "/shipping#quote",
    cta: "Get a shipping quote",
    text: "Container and RoRo shipping from US ports to Tema, with the booking, export paperwork and loading handled for you.",
  },
  {
    title: "Warehouse Receiving",
    slug: "warehouse-receiving",
    img: "/images/ind-4.jpg",
    alt: "Warehouse aisle with stored goods",
    href: "/shipping#quote",
    cta: "Ask about warehousing",
    text: "Your purchases arrive at our US warehouse, where they are logged, photographed and prepared for dispatch. You can follow each item in the portal.",
  },
  {
    title: "Customs & Delivery",
    slug: "customs-and-delivery",
    img: "/images/quote.jpg",
    alt: "Delivery truck being unloaded",
    href: "/shipping#quote",
    cta: "Arrange delivery",
    text: "We help with clearing at Tema and arrange delivery to your door, keeping you updated at every step until the cargo is handed over.",
  },
  {
    title: "Online Customer Portal",
    slug: "online-customer-portal",
    img: "/images/ind-1.jpg",
    alt: "Customer using the online portal",
    href: "/login",
    cta: "Open Customer Access",
    text: "Approve or decline quotations, download PDF invoices, upload bank or Zelle receipts and see live order status from any device.",
  },
];

export const steps = [
  { title: "Send a request", text: "Tell us the car, part or cargo you need, or share a listing link. It takes about two minutes.", img: "/images/ind-1.jpg" },
  { title: "Get your quotation", text: "We review the request and send an itemised quote covering the item, inspection, shipping and fees. You approve it online.", img: "/images/ind-2.jpg" },
  { title: "We buy & ship", text: "After your deposit we purchase, receive at our warehouse, load and ship. Every status change appears in your portal.", img: "/images/ind-3.jpg" },
  { title: "Collect in Ghana", text: "Your cargo arrives, clears customs and is delivered. Settle any balance and download your documents.", img: "/images/ind-4.jpg" },
];

export const cargo = [
  { title: "Cars & SUVs", text: "Used and new vehicles from dealers and auctions." },
  { title: "Auction Vehicles", text: "Copart and IAA purchases, inspected before export." },
  { title: "Auto Parts", text: "Engines, body parts and accessories, combined into one shipment." },
  { title: "Trucks & Machinery", text: "Commercial vehicles and heavy equipment." },
  { title: "Personal Effects", text: "Household goods and boxes for families and returnees." },
  { title: "General Cargo", text: "Electronics, merchandise and business stock." },
];

// Sample testimonials: replace with real client reviews before launch.
export const testimonials = [
  { quote: "Sinai found the exact SUV I wanted at auction, sent inspection photos, and I could follow it in the portal until it reached Tema.", name: "Kwame A.", role: "Vehicle buyer, Accra", img: "/images/t-3.png", tag: "Vehicle sourcing" },
  { quote: "Getting parts used to take months. Now I send part numbers, approve the quote and pay in cedis. It is simple.", name: "Ama O.", role: "Auto shop owner, Kumasi", img: "/images/t-1.png", tag: "Auto parts" },
  { quote: "Clear pricing, quick replies on WhatsApp and no surprises at the port. I have shipped three cars with them.", name: "Daniel M.", role: "Car dealer, Tema", img: "/images/t-4.png", tag: "Ocean shipping" },
  { quote: "I paid with Zelle from the US and my family collected the shipment in Ghana. Everything was documented online.", name: "Grace B.", role: "Customer, Virginia", img: "/images/t-2.png", tag: "Payments & tracking" },
];

export const faqs = [
  { q: "Which countries do you ship between?", a: "We ship from the United States to Ghana, with offices and staff in both countries." },
  { q: "Can I pay in Ghana cedis?", a: "Yes. Invoices can be paid in USD or GHS at the exchange rate we set, and we accept deposits and part-payments. You can also pay by bank transfer or Zelle and upload your receipt in the portal." },
  { q: "Can you buy a car from Copart or IAA for me?", a: "Yes. Send us the listing link or lot number. We review it, quote the full landed cost and bid or buy on your behalf." },
  { q: "How do I open a customer account?", a: "Tap Customer Login, then Create account. Enter your name, phone, email and a password. We email you an activation link – once you click it your account is active and you can sign in to send requests, approve quotations and track shipments." },
  { q: "How do I order auto parts?", a: "Send your vehicle VIN, a description of the part, the condition you prefer, the quantity and optional photos. Sinai CargoWave sources the part, checks it fits, sends you a quotation, buys it once you pay and ships it to Ghana. You deal only with us – we handle every purchase." },
  { q: "How do I track my shipment?", a: "Log in to your customer account or use Track Order. Each shipment moves through Received, Warehouse Processing, Dispatched, In Transit, Arrived, Customs/Delivery and Delivered." },
  { q: "How long does shipping take?", a: "Ocean transit usually takes 4–6 weeks from the US port to Tema, depending on the sailing schedule and how long clearing takes." },
];

// Supplier links (M2: editable from the admin panel).
export const vehicleSources = [
  { name: "Cars.com", url: "https://www.cars.com", desc: "New and used cars from U.S. dealers.", kind: "dealer" },
  { name: "AutoTrader", url: "https://www.autotrader.com", desc: "Large dealer and private-seller marketplace.", kind: "dealer" },
  { name: "CarGurus", url: "https://www.cargurus.com", desc: "Price ratings help you spot a fair deal.", kind: "dealer" },
  { name: "Copart", url: "https://www.copart.com", desc: "Online auctions – salvage and clean-title vehicles.", kind: "auction" },
  { name: "IAA", url: "https://www.iaai.com", desc: "Insurance Auto Auctions – great value, we bid for you.", kind: "auction" },
];

