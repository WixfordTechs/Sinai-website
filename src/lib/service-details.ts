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
    title: "Vehicle Sourcing & Purchasing",
    summary: "We source vehicles from trusted U.S. dealerships first – with auction buying available on request – then inspect, buy and prepare them for export to Ghana.",
    hero: "/images/cars.jpg",
    intro: { eyebrow: "Dealership sourcing", title: "The right car, bought from a U.S. dealership for you.", text: "Most of our customers buy from licensed U.S. dealerships: clean titles, known history and fewer surprises. Send us a Cars.com, AutoTrader or CarGurus link – or just your budget – and our U.S. team confirms the car, buys it on your behalf and handles everything up to the ship. Prefer an auction car? We can bid on Copart and IAA too." },
    facts: [["Dealers first", "Clean-title stock"], ["1 day", "Quotation turnaround"], ["USD / GHS", "Pay your way"], ["7", "Tracked stages"]],
    solutions: {
      eyebrow: "What we do", title: "Buying made simple, from search to export.", img: "/images/about-1.jpg",
      items: [
        ["Dealership sourcing", "Send any Cars.com, AutoTrader or CarGurus link – or let us search dealer stock for you. We confirm price, history and availability directly with the dealer."],
        ["Auction purchasing (optional)", "Want an auction car? We bid on Copart and IAA using our buyer account, up to the maximum you approve."],
        ["Inspection & photos", "Condition, keys and documents are checked and photographed before the car leaves the U.S."],
        ["Export paperwork", "Title, bill of sale and export documents are prepared and uploaded to your account."],
      ],
    },
    cards: {
      eyebrow: "Where we buy", title: "Dealerships first, auctions on request.", text: "Browse these sites yourself, or let our team search dealer stock for the best match within your budget.",
      items: [
        { img: "/images/cars.jpg", tag: "Dealerships", badge: "Recommended", title: "Cars.com & AutoTrader", rows: [["Type:", "New and used dealer stock"], ["We:", "Confirm price and buy"]] },
        { img: "/images/lane.jpg", tag: "Dealerships", badge: "Fair deals", title: "CarGurus", rows: [["Type:", "Dealer listings with price ratings"], ["We:", "Negotiate and arrange pickup"]] },
        { img: "/images/blog-1.jpg", tag: "Auctions", badge: "Optional", title: "Copart & IAA", rows: [["Type:", "Clean, salvage and rebuilt titles"], ["We:", "Bid for you, collect and inspect"]] },
      ],
    },
    cta: { label: "Request a vehicle", href: "/vehicles#request" },
  },
  {
    slug: "auto-parts-procurement",
    title: "Auto Parts Sourcing & Procurement",
    summary: "Send your VIN and the part you need – we source, verify, buy and ship new and tested used parts from the USA to Ghana.",
    hero: "/images/ind-3.jpg",
    intro: { eyebrow: "Auto parts", title: "One company for the whole order: sourcing, buying and shipping.", text: "Send your vehicle VIN and describe the part you need. Sinai CargoWave finds it in the USA, verifies it fits your vehicle, sends you one clear quotation, buys it once you pay and ships it to Ghana by air or ocean." },
    facts: [["New & used", "Part conditions"], ["Air / Ocean", "Shipping options"], ["1 day", "Quotation turnaround"], ["USD / GHS", "Pay your way"]],
    solutions: {
      eyebrow: "What we do", title: "Parts sourcing for owners and workshops.", img: "/images/ind-6.jpg",
      items: [
        ["VIN-based sourcing", "Your VIN, a short description and an optional photo are all we need to find the right part."],
        ["Compatibility check", "We verify the part against your VIN before we buy it, so it fits the first time."],
        ["Consolidation", "Several parts from different suppliers are combined into one shipment to save cost."],
        ["Engines & large parts", "Engines and transmissions are crated and shipped safely by ocean."],
      ],
    },
    cards: {
      eyebrow: "What we supply", title: "Parts for owners and workshops.", text: "We handle sourcing and purchasing ourselves, so you get the right part at a fair price without dealing with sellers.",
      items: [
        { img: "/images/ind-4.jpg", tag: "New parts", badge: "OEM & aftermarket", title: "New parts", rows: [["Type:", "New OEM and aftermarket"], ["Best for:", "Service and body parts"]] },
        { img: "/images/ind-5.jpg", tag: "Used parts", badge: "Tested", title: "Used parts", rows: [["Type:", "Quality used parts, checked"], ["Best for:", "Engines, gearboxes, panels"]] },
        { img: "/images/ind-6.jpg", tag: "Workshops", badge: "Bulk orders", title: "Trade orders", rows: [["Type:", "Mixed parts lists"], ["Best for:", "Garages and dealers in Ghana"]] },
      ],
    },
    cta: { label: "Request auto parts", href: "/parts#request" },
  },
  {
    slug: "general-product-sourcing",
    title: "General Product & Industrial Equipment Procurement",
    summary: "Sourcing and procurement of industrial equipment, machinery, filtration systems and other non-automotive products from U.S. suppliers.",
    hero: "/images/services.jpg",
    intro: { eyebrow: "Product sourcing & procurement", title: "Not just cars – we buy what your business needs.", text: "Send us a product name, model number, specification sheet or supplier link. We find reliable U.S. suppliers, confirm price and availability, buy on your behalf and ship it to you with the rest of your cargo." },
    facts: [["Industrial", "Equipment & machinery"], ["Spec-based", "Model or datasheet"], ["USD / GHS", "Pay your way"], ["Air / Ocean", "Shipping options"]],
    solutions: {
      eyebrow: "What we do", title: "Procurement handled from quote to delivery.", img: "/images/ind-3.jpg",
      items: [
        ["Supplier search", "We find U.S. manufacturers, distributors and dealers for the exact model or specification you need."],
        ["Quotation & approval", "You receive one itemised quotation covering the product, handling and shipping before anything is bought."],
        ["Purchase & receiving", "We place the order, receive it at our U.S. warehouse, check it against your request and photograph it."],
        ["Packing & export", "Heavy or delicate items are crated or palletised and shipped by air or ocean, with export papers prepared."],
      ],
    },
    cards: {
      eyebrow: "What we source", title: "Products we commonly buy for customers.", text: "If it can be legally exported from the USA, ask us. Restricted or hazardous goods are reviewed case by case.",
      items: [
        { img: "/images/ind-4.jpg", tag: "Industrial", badge: "Crated", title: "Equipment & machinery", rows: [["Examples:", "Generators, compressors, pumps, tools"], ["We:", "Confirm specs and arrange freight"]] },
        { img: "/images/ind-5.jpg", tag: "Filtration", badge: "By part no.", title: "Filtration systems", rows: [["Examples:", "Water, air, fuel and oil filtration"], ["We:", "Match model and replacement parts"]] },
        { img: "/images/ind-6.jpg", tag: "General", badge: "On request", title: "Other products", rows: [["Examples:", "Electrical supplies, spares, business stock"], ["We:", "Source, consolidate and ship"]] },
      ],
    },
    cta: { label: "Request a product", href: "/products#request" },
  },
  {
    slug: "vehicle-pickup-transport",
    title: "Vehicle Pickup & Transportation",
    summary: "We collect vehicles from U.S. dealerships, auctions and private sellers and move them safely to our warehouse or the export port.",
    hero: "/images/trucks.jpg",
    intro: { eyebrow: "Pickup & transportation", title: "From the seller's lot to the port, handled for you.", text: "Once a vehicle is bought, our U.S. team books a licensed carrier to collect it, checks it on arrival and keeps you updated until it is loaded for Ghana. You can also use this service for a vehicle you already own in the USA." },
    facts: [["Dealers", "Auctions & private sellers"], ["Insured", "Licensed carriers"], ["Photos", "On pickup and arrival"], ["7", "Tracked stages"]],
    solutions: {
      eyebrow: "What we do", title: "Safe inland transport across the USA.", img: "/images/lane.jpg",
      items: [
        ["Pickup booking", "We arrange collection from the dealership, auction yard or seller address as soon as the vehicle is paid for."],
        ["Open or enclosed carriers", "Open trailers for most vehicles; enclosed transport for high-value cars on request."],
        ["Condition check", "Photos and notes are taken at pickup and on arrival, and added to your customer account."],
        ["To warehouse or port", "Vehicles go to our warehouse for consolidation or straight to the export port for RoRo or container loading."],
      ],
    },
    cards: {
      eyebrow: "Where we collect", title: "Pickup from anywhere in the USA.", text: "Transit times depend on distance and carrier schedule and are confirmed in your quotation.",
      items: [
        { img: "/images/cars.jpg", tag: "Dealerships", badge: "Most common", title: "Dealer pickup", rows: [["From:", "Licensed U.S. dealers"], ["To:", "Warehouse or port"]] },
        { img: "/images/blog-1.jpg", tag: "Auctions", badge: "Fast release", title: "Auction yard pickup", rows: [["From:", "Copart and IAA yards"], ["To:", "Warehouse or port"]] },
        { img: "/images/trucks.jpg", tag: "Private", badge: "On request", title: "Private seller pickup", rows: [["From:", "Seller or your U.S. address"], ["To:", "Warehouse or port"]] },
      ],
    },
    cta: { label: "Request vehicle pickup", href: "/shipping#quote" },
  },
  {
    slug: "air-cargo",
    title: "Air Cargo Shipping",
    summary: "Fast air freight from the USA to Accra for urgent parts, documents, electronics and small cargo.",
    hero: "/images/air.jpg",
    intro: { eyebrow: "Air cargo", title: "When it cannot wait for the ship.", text: "Air cargo is the fastest way to get parts, equipment and small packages to Ghana. We receive your items at our U.S. warehouse, pack and weigh them, book the flight and update you until they are ready for collection or delivery." },
    facts: [["Days", "Not weeks"], ["Accra", "Kotoka International Airport"], ["By weight", "Clear pricing"], ["Tracked", "In your account"]],
    solutions: {
      eyebrow: "What we ship", title: "Air freight for time-sensitive items.", img: "/images/ind-4.jpg",
      items: [
        ["Auto parts", "Urgent service parts, sensors, electronics and small body parts."],
        ["Equipment & spares", "Machine spares, tools and filtration parts that keep your business running."],
        ["Personal packages", "Boxes and packages that need to arrive quickly."],
        ["Consolidated air shipments", "Several items are combined into one air shipment to keep the cost down."],
      ],
    },
    cards: {
      eyebrow: "How it works", title: "From our warehouse to Accra.", text: "Restricted, hazardous and oversized items are reviewed before booking. Rates and flight dates are confirmed in your quotation.",
      items: [
        { img: "/images/warehouse.jpg", tag: "Step 1", badge: "U.S. warehouse", title: "Receive & weigh", rows: [["We:", "Check, pack and weigh"], ["You see:", "Photos and weight"]] },
        { img: "/images/air.jpg", tag: "Step 2", badge: "Flight", title: "Book & fly", rows: [["We:", "Book the flight and file papers"], ["You see:", "Tracking and ETA"]] },
        { img: "/images/quote.jpg", tag: "Step 3", badge: "Ghana", title: "Collect or deliver", rows: [["From:", "Kotoka airport, Accra"], ["To:", "Pickup or door delivery"]] },
      ],
    },
    cta: { label: "Get an air cargo quote", href: "/shipping#quote" },
  },
  {
    slug: "ocean-shipping",
    title: "Ocean Freight & Container Shipping",
    summary: "RoRo, shared and full container shipping from U.S. ports to Tema – for vehicles, barrels, boxes and general cargo.",
    hero: "/images/service-item.jpg",
    intro: { eyebrow: "Ocean freight", title: "Reliable sailings from the USA to Tema.", text: "Whether it is one car, a few barrels or a full container, we book space with trusted carriers, prepare the export documents and keep you updated from loading to arrival." },
    facts: [["RoRo", "For running vehicles"], ["20ft / 40ft", "Container options"], ["4–6 wks", "Typical transit"], ["7", "Tracked stages"]],
    solutions: {
      eyebrow: "Our solutions", title: "Shipping built around your cargo.", img: "/images/cta.jpg",
      items: [
        ["RoRo for vehicles", "The most economical way to ship a running car – driven on, secured on deck."],
        ["Barrels, boxes & general cargo", "Pay only for the space you need in a shared container – barrels, boxes, furniture, appliances and business stock."],
        ["Full container bookings", "Book a whole 20ft or 40ft container – extra protection for valuable or non-running vehicles, with room for parts, barrels and boxes."],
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
    title: "Warehousing & Cargo Consolidation",
    summary: "Your purchases arrive at our U.S. warehouse, where they are logged, photographed, stored and combined into one shipment to Ghana.",
    hero: "/images/ind-4.jpg",
    intro: { eyebrow: "Warehousing & consolidation", title: "A U.S. address for everything you buy.", text: "Have sellers ship to our warehouse. We receive each item, photograph it, record it in your account and hold it until you are ready to ship." },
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
    title: "Door-to-Door Shipping, Customs Clearance Assistance & Delivery",
    summary: "Door-to-door service from the U.S. seller to your address in Ghana – with clearance assistance at Tema and delivery, with updates at every step until the cargo is handed over.",
    hero: "/images/quote.jpg",
    intro: { eyebrow: "Door-to-door, customs & delivery", title: "From the U.S. seller to your door in Ghana.", text: "Our Ghana team prepares you for clearing, connects you with trusted agents and arranges delivery to your home or business anywhere in the country." },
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
];

export const getService = (slug: string) => serviceDetails.find((s) => s.slug === slug);
