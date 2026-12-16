// Detail pages for each service (/services/[slug]). Layout follows the Ciketo service page.
// Facts here are kept to what Sinai offers in the agreement; numbers are process facts, not marketing claims.

export type ServiceDetail = {
  slug: string;
  title: string;
  summary: string;
  hero: string;
  intro: { eyebrow: string; title: string; text: string };
  facts: [string, string][]; // [value, label] – 4 cards
  solutions: { eyebrow: string; title: string; img: string; items: [string, string][] };
  cards: { eyebrow: string; title: string; text: string; items: { img: string; tag: string; badge: string; title: string; rows: [string, string][] }[] };
  cta: { label: string; href: string };
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "vehicle-sourcing",
    title: "Vehicle Sourcing",
    summary: "We find, inspect and buy vehicles from trusted U.S. dealers and auctions, then prepare them for export to Ghana.",
    hero: "/images/lane.jpg",
    intro: { eyebrow: "Vehicle sourcing", title: "The right car, bought for you in the USA.", text: "Pick a car on Cars.com, AutoTrader, CarGurus, Copart or IAA – or just tell us your budget. Our U.S. team checks the vehicle, buys it on your behalf and handles everything up to the ship." },
    facts: [["5", "Trusted marketplaces"], ["1 day", "Quotation turnaround"], ["USD / GHS", "Pay your way"], ["7", "Tracked stages"]],
    solutions: {
      eyebrow: "What we do", title: "Buying made simple, from search to export.", img: "/images/about-1.jpg",
      items: [
        ["Dealer & private listings", "Send any Cars.com, AutoTrader or CarGurus link and we confirm price, history and availability with the seller."],
        ["Auction bidding", "We bid on Copart and IAA using our buyer account, up to the maximum you approve."],
        ["Inspection & photos", "Condition, keys and documents are checked and photographed before the car leaves the U.S."],
        ["Export paperwork", "Title, bill of sale and export documents are prepared and uploaded to your account."],
      ],
    },
    cards: {
      eyebrow: "Where we buy", title: "Marketplaces we work with.", text: "Browse these sites yourself, or let our team search for the best match within your budget.",
      items: [
        { img: "/images/blog-1.jpg", tag: "Auctions", badge: "Best value", title: "Copart & IAA", rows: [["Type:", "Clean, salvage and rebuilt titles"], ["We:", "Bid for you, collect and inspect"]] },
        { img: "/images/lane.jpg", tag: "Dealers", badge: "Warranty options", title: "Cars.com & AutoTrader", rows: [["Type:", "New and used dealer stock"], ["We:", "Confirm price and buy"]] },
        { img: "/images/wide.jpg", tag: "Price checks", badge: "Fair deals", title: "CarGurus", rows: [["Type:", "Dealer listings with price ratings"], ["We:", "Negotiate and arrange pickup"]] },
      ],
    },
    cta: { label: "Request a vehicle", href: "/vehicles#request" },
  },
  {
    slug: "auto-parts-procurement",
    title: "Auto Parts Procurement",
    summary: "New and tested used parts sourced in the USA, checked for fit and combined into one shipment to Ghana.",
    hero: "/images/ind-3.jpg",
    intro: { eyebrow: "Auto parts", title: "Genuine parts, checked before they ship.", text: "Send a part number or a RockAuto / Car-Part.com link. We source new and used parts, check fitment against your vehicle, and ship them by air or ocean." },
    facts: [["New & used", "Part conditions"], ["Air / Ocean", "Shipping options"], ["1 day", "Quotation turnaround"], ["USD / GHS", "Pay your way"]],
    solutions: {
      eyebrow: "What we do", title: "Parts sourcing for owners and workshops.", img: "/images/ind-6.jpg",
      items: [
        ["Part-number search", "Give us an OEM or catalogue number – or your vehicle details and a photo – and we find it."],
        ["Fitment check", "We confirm the part matches your make, model and year before buying."],
        ["Consolidation", "Several parts from different suppliers are combined into one shipment to save cost."],
        ["Engines & large parts", "Engines and transmissions are crated and shipped safely by ocean."],
      ],
    },
    cards: {
      eyebrow: "Where we buy", title: "Supplier networks we use.", text: "We buy from large U.S. catalogues and recycled-parts networks, so you get the right part at the right price.",
      items: [
        { img: "/images/ind-4.jpg", tag: "New parts", badge: "Huge catalogue", title: "RockAuto", rows: [["Type:", "New OEM and aftermarket"], ["Best for:", "Service and body parts"]] },
        { img: "/images/ind-5.jpg", tag: "Used parts", badge: "Tested", title: "Car-Part.com", rows: [["Type:", "Recycled parts from U.S. yards"], ["Best for:", "Engines, gearboxes, panels"]] },
        { img: "/images/ind-6.jpg", tag: "Workshops", badge: "Bulk orders", title: "Trade orders", rows: [["Type:", "Mixed parts lists"], ["Best for:", "Garages and dealers in Ghana"]] },
      ],
    },
    cta: { label: "Request auto parts", href: "/parts#request" },
  },
  {
    slug: "ocean-shipping",
    title: "Ocean Shipping",
    summary: "RoRo and container shipping from U.S. ports to Tema, with booking, export paperwork and loading handled for you.",
    hero: "/images/service-item.jpg",
    intro: { eyebrow: "Ocean shipping", title: "Reliable sailings from the USA to Tema.", text: "Whether it is one car or a full container, we book space with trusted carriers, prepare the export documents and keep you updated from loading to arrival." },
    facts: [["RoRo", "For running vehicles"], ["20ft / 40ft", "Container options"], ["4–6 wks", "Typical transit"], ["7", "Tracked stages"]],
    solutions: {
      eyebrow: "Our solutions", title: "Shipping built around your cargo.", img: "/images/cta.jpg",
      items: [
        ["RoRo for vehicles", "The most economical way to ship a running car – driven on, secured on deck."],
        ["Shared containers", "Pay only for the space you need by sharing a container with other customers."],
        ["Full containers", "Extra protection for valuable or non-running vehicles, with room for parts and boxes."],
        ["Export documentation", "Bill of lading, title and customs export filings prepared for you."],
      ],
    },
    cards: {
      eyebrow: "Shipping lanes", title: "Our main routes to Ghana.", text: "Regular sailings from the U.S. East and Gulf coasts to Tema. Transit times are typical and depend on the sailing schedule.",
      items: [
        { img: "/images/blog-2.jpg", tag: "Regular", badge: "4–6 weeks", title: "Baltimore → Tema", rows: [["Departure:", "Port of Baltimore, MD"], ["Arrival:", "Tema Port, Ghana"]] },
        { img: "/images/blog-3.jpg", tag: "Regular", badge: "4–6 weeks", title: "Newark → Tema", rows: [["Departure:", "Port Newark, NJ"], ["Arrival:", "Tema Port, Ghana"]] },
        { img: "/images/lane.jpg", tag: "Regular", badge: "5–7 weeks", title: "Houston → Tema", rows: [["Departure:", "Port of Houston, TX"], ["Arrival:", "Tema Port, Ghana"]] },
      ],
    },
    cta: { label: "Get a shipping quote", href: "#quote" },
  },
  {
    slug: "warehouse-receiving",
    title: "Warehouse Receiving",
    summary: "Your purchases arrive at our U.S. warehouse, where they are logged, photographed and prepared for dispatch.",
    hero: "/images/ind-4.jpg",
    intro: { eyebrow: "Warehouse", title: "A U.S. address for everything you buy.", text: "Have sellers ship to our warehouse. We receive each item, photograph it, record it in your account and hold it until you are ready to ship." },
    facts: [["Photos", "For every item received"], ["Live", "Inventory in your portal"], ["1", "Shipment for many items"], ["USD / GHS", "Storage billed clearly"]],
    solutions: {
      eyebrow: "What we do", title: "Receiving, storage and consolidation.", img: "/images/services.jpg",
      items: [
        ["Receiving", "Every package is checked in, measured and logged against your customer account."],
        ["Photos & condition", "We photograph items on arrival so you can see exactly what came in."],
        ["Storage", "Items are stored safely; any storage charges are shown clearly on your invoice."],
        ["Consolidation", "Combine purchases from many sellers into one shipment to Ghana and save on freight."],
      ],
    },
    cards: {
      eyebrow: "Inside the warehouse", title: "What happens to your items.", text: "Each step is visible in the Warehouse Items section of your customer portal.",
      items: [
        { img: "/images/ind-5.jpg", tag: "Step 1", badge: "Same day", title: "Check-in", rows: [["We:", "Log, weigh and measure"], ["You see:", "Item, date and status"]] },
        { img: "/images/ind-6.jpg", tag: "Step 2", badge: "Photos", title: "Inspection", rows: [["We:", "Photograph and note condition"], ["You see:", "Photos in your account"]] },
        { img: "/images/ind-4.jpg", tag: "Step 3", badge: "On request", title: "Ship-out", rows: [["We:", "Pack, combine and dispatch"], ["You see:", "New shipment + tracking"]] },
      ],
    },
    cta: { label: "Ask about warehousing", href: "#quote" },
  },
  {
    slug: "customs-and-delivery",
    title: "Customs & Delivery",
    summary: "Help with clearing at Tema and delivery to your door, with updates at every step until the cargo is handed over.",
    hero: "/images/quote.jpg",
    intro: { eyebrow: "Customs & delivery", title: "The last mile, handled in Ghana.", text: "Our Ghana team prepares you for clearing, connects you with trusted agents and arranges delivery to your home or business anywhere in the country." },
    facts: [["Tema", "Main arrival port"], ["Ghana", "Local team"], ["Door", "Delivery anywhere"], ["Online", "Documents in your account"]],
    solutions: {
      eyebrow: "What we do", title: "Clearing and delivery without the stress.", img: "/images/about-2.jpg",
      items: [
        ["Document checklist", "We tell you exactly which documents are needed and upload ours to your account early."],
        ["Clearing agents", "We connect you with trusted clearing agents at Tema who know our shipments."],
        ["Delivery", "Door delivery to Accra, Kumasi and across Ghana once your cargo is released."],
        ["Updates", "Arrived, Customs and Delivered statuses appear in your portal as they happen."],
      ],
    },
    cards: {
      eyebrow: "Delivery areas", title: "Where we deliver.", text: "Delivery is arranged after clearance. Ask our Ghana team for a delivery quote to your city.",
      items: [
        { img: "/images/quote.jpg", tag: "Greater Accra", badge: "Fastest", title: "Tema → Accra", rows: [["From:", "Tema Port"], ["To:", "Your door in Greater Accra"]] },
        { img: "/images/ind-5.jpg", tag: "Ashanti", badge: "Road", title: "Tema → Kumasi", rows: [["From:", "Tema Port"], ["To:", "Kumasi and surrounding areas"]] },
        { img: "/images/about-2.jpg", tag: "Nationwide", badge: "On request", title: "Rest of Ghana", rows: [["From:", "Tema Port"], ["To:", "Any region – quoted per trip"]] },
      ],
    },
    cta: { label: "Arrange delivery", href: "#quote" },
  },
  {
    slug: "online-customer-portal",
    title: "Online Customer Portal",
    summary: "Approve quotations, pay invoices, upload receipts and follow every order from any device.",
    hero: "/images/ind-1.jpg",
    intro: { eyebrow: "Customer portal", title: "Your whole order, in one account.", text: "Every request, quotation, invoice, document and shipment lives in your Sinai CargoWave account – so you never have to chase updates on the phone." },
    facts: [["24/7", "Access from any device"], ["USD / GHS", "Invoices and payments"], ["7", "Tracked stages"], ["PDF", "Quotes and invoices"]],
    solutions: {
      eyebrow: "What you can do", title: "Everything you need, without the phone calls.", img: "/images/team.jpg",
      items: [
        ["Requests & quotations", "Send new requests and approve or decline quotations online."],
        ["Payments", "Pay deposits and balances online, or upload bank / Zelle receipts for verification."],
        ["Tracking", "Follow every shipment through Received, In Transit, Arrived and Delivered."],
        ["Documents & alerts", "Download invoices and titles, and get notified by email or WhatsApp."],
      ],
    },
    cards: {
      eyebrow: "Inside the portal", title: "Built for customers in Ghana.", text: "Simple screens that work on any phone, with prices in dollars and cedis.",
      items: [
        { img: "/images/ind-1.jpg", tag: "Dashboard", badge: "At a glance", title: "Orders & balances", rows: [["See:", "Active requests and orders"], ["Do:", "Pay balances in one tap"]] },
        { img: "/images/ind-4.jpg", tag: "Warehouse", badge: "Photos", title: "Warehouse items", rows: [["See:", "Items received in the U.S."], ["Do:", "Request shipping"]] },
        { img: "/images/blog-2.jpg", tag: "Tracking", badge: "7 stages", title: "Shipments", rows: [["See:", "Carrier, route and ETA"], ["Do:", "Download documents"]] },
      ],
    },
    cta: { label: "Open Customer Access", href: "/login" },
  },
];

export const getService = (slug: string) => serviceDetails.find((s) => s.slug === slug);
