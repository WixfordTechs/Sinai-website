// Blog / guides content. Starter articles written for launch – Sinai to review the facts (fees, times) before publishing.
// M2: move to the admin CMS so staff can add articles without code.

export type Block = { h?: string; p?: string; list?: string[]; tip?: string };
export type Post = {
  slug: string;
  tag: string;
  date: string;
  readMin: number;
  title: string;
  text: string;
  img: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "buy-car-us-auction-ship-to-ghana",
    tag: "Guides",
    date: "Dec 2026",
    readMin: 6,
    title: "How to buy a car at a US auction and ship it to Ghana",
    text: "A step-by-step guide to bidding on Copart and IAA, inspections, and what happens after you win.",
    img: "/images/blog-1.jpg",
    body: [
      { p: "U.S. auctions such as Copart and IAA list thousands of vehicles every week – often well below dealer prices. Most auctions only let licensed buyers bid, which is why customers in Ghana use a buying agent like Sinai CargoWave. Here is how the process works from search to delivery." },
      { h: "1. Find the vehicle", p: "Browse Copart or IAA and note the lot number, location and sale date. Check the title type (clean, salvage or rebuilt), the damage description and the photos. If you are not sure, send us the link – we will tell you what we see." },
      { h: "2. Get a full quotation first", p: "Before the sale we send you an itemised quotation: your maximum bid, auction and buyer fees, U.S. inland transport to the port, storage, ocean freight to Tema and our service fee. Nothing happens until you approve it in your customer account." },
      { h: "3. Pay a deposit and we bid", p: "After you approve, you pay a deposit in USD or GHS. We bid on your behalf up to the maximum you set. If we win, you see the result in your portal the same day; if we don't, your deposit can roll over to the next car." },
      { h: "4. Pickup, inspection and warehouse", p: "Auctions expect cars to be collected quickly, so we arrange pickup and bring the vehicle to our warehouse. We take photos, check the keys and condition, and upload everything to your account." },
      { h: "5. Shipping to Tema", p: "We book RoRo or container space, prepare the export documents and load the car. You can follow each stage – Dispatched, In Transit, Arrived – in the portal." },
      { tip: "Auction cars are sold as-is. Always budget a little extra for repairs, and ask us about the title type before you bid." },
    ],
  },
  {
    slug: "roro-vs-container-shipping",
    tag: "Shipping",
    date: "Dec 2026",
    readMin: 4,
    title: "RoRo or container: which is right for your vehicle?",
    text: "A comparison of cost, safety and transit time to help you pick the best way to ship.",
    img: "/images/blog-2.jpg",
    body: [
      { p: "There are two main ways to ship a car from the USA to Ghana: Roll-on/Roll-off (RoRo) and container. Both arrive at Tema; the right choice depends on your budget, the car's condition and what else you want to send." },
      { h: "RoRo – roll-on/roll-off", list: ["The car is driven onto a special vessel and parked on a deck.", "Usually the most economical option for a single running vehicle.", "The car must run and drive, and it should be empty of personal items."] },
      { h: "Container – shared or full", list: ["The car is loaded and secured inside a 20ft or 40ft container.", "More protection from weather and handling.", "Good for non-running vehicles, and you can add parts or boxes in the same container.", "Sharing a container with other customers lowers the cost."] },
      { h: "Which should you choose?", p: "Choose RoRo for a running car when price matters most. Choose a container for a valuable or non-running car, or when you want to ship parts together with it. Not sure? Request a quote for both and we will show you the difference." },
      { tip: "Transit times are similar for both methods. Sailing schedules and clearing at Tema have the biggest effect on when you receive your car." },
    ],
  },
  {
    slug: "clearing-cargo-at-tema-documents",
    tag: "Customs",
    date: "Nov 2026",
    readMin: 5,
    title: "Clearing your cargo at Tema: documents you need",
    text: "The paperwork checklist that keeps clearance quick and avoids extra storage charges.",
    img: "/images/blog-3.jpg",
    body: [
      { p: "Most delays at Tema come from missing or mismatched paperwork – and every extra day at the port can add storage charges. Use this checklist so your vehicle or cargo clears as quickly as possible." },
      { h: "Documents for vehicles", list: ["Original title (or export certificate) in the correct name.", "Bill of sale / purchase invoice.", "Bill of lading issued by the shipping line.", "Your Ghana Card or passport, and TIN.", "Customs declaration prepared by your clearing agent."] },
      { h: "Documents for parts and general cargo", list: ["Commercial invoice listing each item and its value.", "Packing list.", "Bill of lading or air waybill.", "Your Ghana Card / TIN."] },
      { h: "How Sinai CargoWave helps", p: "We upload the title, invoice and bill of lading to your customer account as soon as they are ready, so you or your clearing agent can start early. Our Ghana team can also connect you with a trusted agent." },
      { tip: "Make sure the name on the title and invoice matches the consignee name on the bill of lading. Mismatched names are the most common cause of delays." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
