"use client";

import { Fragment, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { hasSession, signOut } from "@/lib/portal-auth";
import Brand from "@/components/Brand";
import * as d from "@/lib/portal-data";
import { usd, ghs, type Tone } from "@/lib/portal-data";
import { Badge, Card, Stat, Timeline } from "@/components/portal/ui";
import RequestDetail from "@/components/portal/RequestDetail";
import NewRequestForm from "@/components/portal/NewRequestForm";
import OrderDetail from "@/components/portal/OrderDetail";
import PayModal from "@/components/portal/PayModal";
import VehicleInfo from "@/components/portal/VehicleInfo";
import { contact } from "@/lib/content";
import "../portal.css";

const tabs = ["Dashboard", "My Requests", "Quotations", "Orders", "Invoices & Payments", "Warehouse Items", "Shipments", "Documents", "Notifications", "Support", "Profile"] as const;
const kindTone: Record<d.NoteKind, Tone> = { Quotation: "orange", Payment: "green", Shipment: "navy", Warehouse: "gold", Request: "red" };
type Tab = (typeof tabs)[number];
const badgeCount: Partial<Record<Tab, number>> = { "My Requests": 2, Quotations: 1 };


export default function Portal() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  // Only signed-in customers may see the portal.
  useEffect(() => { if (hasSession()) setAuthed(true); else router.replace("/login"); }, [router]);
  const [tab, setTab] = useState<Tab>("Dashboard");
  const [menu, setMenu] = useState(false);
  const [quote, setQuote] = useState<"pending" | "approved" | "declined">("pending");
  const [toast, setToast] = useState("");
  const [notes, setNotes] = useState<d.Note[]>(d.notifications);
  const [bell, setBell] = useState(false);
  const [noteFilter, setNoteFilter] = useState<"All" | "Unread" | d.NoteKind>("All");
  const unread = notes.filter((n) => !n.read).length;
  const [reqId, setReqId] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [msgs, setMsgs] = useState<d.SupportMsg[]>(d.support);
  const [draft, setDraft] = useState("");
  const [topic, setTopic] = useState("General question");
  const [paying, setPaying] = useState(false);
  const [payList, setPayList] = useState(d.payments);
  const [balance, setBalance] = useState(4200);
  const [pending, setPending] = useState(4000);
  const paid = 12430 + (4200 - balance); // verified payments so far
  const go = (t: Tab) => { setTab(t); setMenu(false); setBell(false); setReqId(null); setOrderId(null); window.scrollTo({ top: 0 }); };
  const openReq = (id: string) => { go("My Requests"); setReqId(id); };
  const openOrder = (id: string) => { go("Orders"); setOrderId(id); };
  const onPaid = (amount: number, method: string, viaReceipt: boolean) => {
    setPaying(false);
    const ref = "PAY-" + (3319 + payList.length);
    setPayList((p) => [{ date: "Today", ref, invoice: "INV-5521", method, amount, status: viaReceipt ? "Pending verification" : "Verified", tone: viaReceipt ? "gold" : "green" }, ...p]);
    if (viaReceipt) {
      setPending((x) => x + amount);
      notify("Receipt submitted. Our finance team will verify it.");
      pushNote("Payment", "Receipt submitted", `Your receipt for ${usd(amount)} (${ref}) is pending verification.`, "Invoices & Payments");
    } else {
      setBalance((b) => b - amount);
      notify(`Payment of ${usd(amount)} successful.`);
      pushNote("Payment", "Payment successful", `${usd(amount)} paid by ${method} for INV-5521 (${ref}).`, "Invoices & Payments");
    }
  };
  const markRead = (id: number) => setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAll = () => setNotes((ns) => ns.map((n) => ({ ...n, read: true })));
  const openNote = (n: d.Note) => { markRead(n.id); go(n.tab as Tab); };
  // Adds a live notification when the customer does something (backend will push these in M2).
  const pushNote = (kind: d.NoteKind, title: string, text: string, t: Tab) =>
    setNotes((ns) => [{ id: Date.now(), kind, title, text, when: "Just now", read: false, tab: t }, ...ns]);
  const noteList = (list: d.Note[], compact = false) => list.length === 0
    ? <p className="small muted p-empty">No notifications here.</p>
    : <ul className={`p-nlist ${compact ? "compact" : ""}`}>{list.map((n) => (
        <li key={n.id} className={n.read ? "" : "unread"}>
          <button className="p-nitem" onClick={() => openNote(n)}>
            <Badge tone={kindTone[n.kind]}>{n.kind}</Badge>
            <span><b>{n.title}</b>{n.text}<small>{n.when}</small></span>
          </button>
          {!compact && !n.read && <button className="p-link small" onClick={() => markRead(n.id)}>Mark read</button>}
        </li>
      ))}</ul>;
  const notify = (m: string) => { setToast(m); setTimeout(() => setToast(""), 3000); };
  const viewAll = (t: Tab) => <button className="p-link" onClick={() => go(t)}>View all</button>;

  const requestsTable = (rows = d.requests) => (
    <div className="table-wrap"><table>
      <thead><tr><th>Request</th><th>Item</th><th>Status</th></tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.id} className="p-click" onClick={() => openReq(r.id)}><td><b>{r.id}</b><small>{r.date}</small></td><td>{r.item}<small>{r.type}</small></td><td><Badge tone={r.tone}>{r.status}</Badge></td></tr>
      ))}</tbody>
    </table></div>
  );

  const views: Record<Tab, { sub: string; body: React.ReactNode; action?: React.ReactNode }> = {
    Dashboard: {
      sub: "Here is what is happening with your orders.",
      action: <button className="p-btn" onClick={() => go("My Requests")}>+ New request</button>,
      body: <>
        <div className="p-stats">
          <Stat label="Active requests" value={4} sub="1 needs your action" />
          <Stat label="Pending quotation" value={quote === "pending" ? 1 : 0} sub="Valid until Dec 22" />
          <Stat label="Orders in progress" value={2} />
          <Stat label="Outstanding balance" value={usd(balance)} sub={ghs(balance)} />
        </div>
        {quote === "pending" && (
          <div className="p-alert"><span><b>Action needed:</b> Your quotation for the 2019 Toyota Camry SE is ready.</span><button className="p-link" onClick={() => go("Quotations")}>Review quotation →</button></div>
        )}
        <div className="p-grid">
          <div className="p-col">
            <Card title="Latest shipment" action={viewAll("Shipments")}>
              <p className="p-ship-title"><b>{d.shipments[0].item}</b><small>{d.shipments[0].id} · {d.shipments[0].method}</small></p>
              <Timeline stage={d.shipments[0].stage} />
            </Card>
            <Card title="My recent requests" action={viewAll("My Requests")}>{requestsTable()}</Card>
          </div>
          <div className="p-col">
            <Card title="Payment summary">
              <p className="small muted">Order ORD-1187</p>
              <p className="p-big">{usd(16450)}</p>
              <div className="p-bar"><i style={{ width: `${((16450 - balance) / 16450) * 100}%` }} /></div>
              <div className="p-row"><span>Paid {usd(16450 - balance)}</span><span>Balance {usd(balance)}</span></div>
              {balance > 0 && <button className="p-btn full" onClick={() => setPaying(true)}>Pay balance</button>}
            </Card>
            <Card title={`Notifications${unread ? ` (${unread} new)` : ""}`} action={viewAll("Notifications")}>
              {noteList(notes.slice(0, 4), true)}
            </Card>
          </div>
        </div>
      </>,
    },
    "My Requests": {
      sub: "Vehicles, parts, products and shipments you have asked us to handle.",
      body: reqId
        ? <RequestDetail key={reqId} id={reqId} onBack={() => setReqId(null)} onQuote={() => go("Quotations")}
            onReply={(id) => { notify("Message sent to our team."); pushNote("Request", "Message sent", `Your reply on ${id} was sent. We will respond shortly.`, "My Requests"); }} />
        : <div className="p-grid">
          <div className="p-col"><Card title="All requests">{requestsTable()}<p className="small muted">Click a request to see details, messages and status history.</p></Card></div>
          <div className="p-col">
            <Card title="New request">
              <NewRequestForm onSubmit={(k) => { notify("Request submitted. Our team will review it shortly."); pushNote("Request", "Request received", `Your ${k.toLowerCase()} request was received and is now Under Review.`, "My Requests"); }} />
            </Card>
          </div>
        </div>,
    },
    Quotations: {
      sub: "Review the full cost breakdown, then approve or decline.",
      body: d.quotations.map((q) => {
        const total = q.lines.reduce((s, [, v]) => s + v, 0);
        const st = quote === "approved" ? <Badge tone="green">Approved</Badge> : quote === "declined" ? <Badge tone="red">Declined</Badge> : <Badge tone={q.tone}>{q.status}</Badge>;
        return (
          <Card key={q.id} title={`${q.id} · ${q.item}`} action={st}>
            <p className="small muted">For {q.request} · Valid until {q.validUntil}</p>
            {q.vehicle && <VehicleInfo {...q.vehicle} />}
            <h4 className="p-sub">Cost breakdown</h4>
            <table className="p-lines"><tbody>
              {q.lines.map(([l, v]) => <tr key={l}><td>{l}</td><td>{usd(v)}</td></tr>)}
              <tr className="total"><td>Total</td><td>{usd(total)}<small>{ghs(total)}</small></td></tr>
            </tbody></table>
            <p className="small muted">A 50% deposit ({usd(total / 2)}) is due on approval. Rate: {d.RATE} GHS/USD.</p>
            <div className="p-actions">
              {quote === "pending" ? <>
                <button className="p-btn" onClick={() => { setQuote("approved"); notify("Quotation approved. An invoice has been created."); pushNote("Quotation", "Quotation approved", `${q.id} approved. Deposit invoice created – pay to start purchasing.`, "Invoices & Payments"); }}>Approve quotation</button>
                <button className="p-btn ghost" onClick={() => { setQuote("declined"); notify("Quotation declined."); }}>Decline</button>
              </> : <button className="p-btn ghost" onClick={() => setQuote("pending")}>Undo</button>}
              <button className="p-btn ghost" onClick={() => notify("PDF download will be available once the backend is live.")}>Download PDF</button>
            </div>
          </Card>
        );
      }),
    },
    Orders: {
      sub: "Approved requests we are buying and shipping for you.",
      body: orderId
        ? <OrderDetail id={orderId} balance={orderId === "ORD-1187" ? balance : undefined} onBack={() => setOrderId(null)} onPay={() => setPaying(true)} onShipment={() => go("Shipments")} onRequest={openReq}
            onDownload={() => notify("Downloads are enabled in the backend phase.")} />
        : <Card title="My orders"><div className="table-wrap"><table>
        <thead><tr><th>Order</th><th>Item</th><th>Purchase stage</th><th>Total</th><th>Balance</th><th>Shipment</th></tr></thead>
        <tbody>{d.orders.map((o) => (
          <tr key={o.id} className="p-click" onClick={() => openOrder(o.id)}><td><b>{o.id}</b><small>{o.date}</small></td><td>{o.item}<small>CargoWave-managed</small></td><td><Badge tone="navy">{o.stage}</Badge></td><td>{usd(o.total)}</td><td>{usd(o.id === "ORD-1187" ? balance : o.balance)}</td><td>{o.shipment}</td></tr>
        ))}</tbody>
      </table></div></Card>,
    },
    "Invoices & Payments": {
      sub: "Deposits, partial payments and balances.",
      body: <>
        <div className="p-stats">
          <Stat label="Total invoiced" value={usd(16630)} sub={ghs(16630)} />
          <Stat label="Paid" value={usd(paid)} sub={ghs(paid)} />
          <Stat label="Pending verification" value={usd(pending)} sub="Bank transfer / Zelle" />
          <Stat label="Outstanding" value={usd(balance)} sub={ghs(balance)} />
        </div>
        <div className="p-grid">
          <div className="p-col">
            <Card title="Invoices"><div className="table-wrap"><table>
              <thead><tr><th>Invoice</th><th>Order</th><th>Amount</th><th>Paid</th><th>Status</th></tr></thead>
              <tbody>{d.invoices.map((i) => <tr key={i.id}><td><b>{i.id}</b><small>{i.date}</small></td><td>{i.order}</td><td>{usd(i.amount)}</td><td>{usd(i.id === "INV-5521" ? i.amount - balance : i.paid)}</td><td>{i.id === "INV-5521" && balance === 0 ? <Badge tone="green">Paid</Badge> : <Badge tone={i.tone}>{i.status}</Badge>}</td></tr>)}</tbody>
            </table></div></Card>
            <Card title="Payment history"><div className="table-wrap"><table>
              <thead><tr><th>Date</th><th>Reference</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>{payList.map((p) => <tr key={p.ref}><td>{p.date}</td><td><b>{p.ref}</b><small>{p.invoice}</small></td><td>{p.method}</td><td>{usd(p.amount)}</td><td><Badge tone={p.tone}>{p.status}</Badge></td></tr>)}</tbody>
            </table></div></Card>
          </div>
          <div className="p-col">
            <Card title="Pay your balance">
              <p className="small muted">Order ORD-1187 · 2019 Toyota Camry SE</p>
              <p className="p-big">{usd(balance)}</p>
              <p className="small muted">{ghs(balance)} at {d.RATE} GHS/USD</p>
              {balance > 0 ? <>
                <button className="p-btn full" onClick={() => setPaying(true)}>Pay now – card / Mobile Money</button>
                <button className="p-btn ghost full" onClick={() => setPaying(true)}>Upload bank / Zelle receipt</button>
              </> : <Badge tone="green">Fully paid</Badge>}
            </Card>
            <Card title="Bank transfer & Zelle">
              <dl className="p-dl"><dt>Bank</dt><dd>[Bank name]</dd><dt>Account</dt><dd>[Provided by client]</dd><dt>Zelle</dt><dd>[Zelle email / phone]</dd><dt>Reference</dt><dd>INV-5521</dd></dl>
              <p className="small muted">After paying, upload your receipt. Our finance team will verify it.</p>
            </Card>
          </div>
        </div>
      </>,
    },
    "Warehouse Items": {
      sub: "Items we have received for you at our U.S. warehouse.",
      body: <>
        <div className="p-stats">
          <Stat label="Items in storage" value={2} />
          <Stat label="Storage charges" value={usd(25)} sub="Added to your invoice" />
          <Stat label="Ready to ship" value={0} />
          <Stat label="Dispatched (all time)" value={3} />
        </div>
        <Card title="Received items" action={<button className="p-btn" onClick={() => notify("Shipping request sent for your warehouse items.")}>Request shipping</button>}>
          <div className="table-wrap"><table>
            <thead><tr><th>Item</th><th>Qty</th><th>Received</th><th>Storage</th><th>Status</th></tr></thead>
            <tbody>{d.warehouse.map((w) => <tr key={w.id}><td><div className="p-wh-item"><img src={w.photos[0]} alt="" /><div><b>{w.name}</b><small>{w.id} · {w.weight}</small></div></div></td><td>{w.qty}</td><td>{w.received}<small>{w.days} days</small></td><td>{usd(w.storage)}</td><td><Badge tone="navy">{w.status}</Badge></td></tr>)}</tbody>
          </table></div>
        </Card>
        <Card title="Item photos">
          <p className="small muted">Photos taken by our warehouse team when each item arrived.</p>
          <div className="p-photo-grid">
            {d.warehouse.flatMap((w) => w.photos.map((src, i) => (
              <figure key={w.id + i}><img src={src} alt={`${w.name}, photo ${i + 1}`} /><figcaption>{w.id} · photo {i + 1}</figcaption></figure>
            )))}
          </div>
        </Card>
      </>,
    },
    Shipments: {
      sub: "Follow every milestone from the U.S. to your door.",
      body: d.shipments.map((s) => (
        <Card key={s.id} title={`${s.id} · ${s.item}`} action={<button className="p-link" onClick={() => go("Documents")}>Documents</button>}>
          <Timeline stage={s.stage} />
          <dl className="p-meta"><div><dt>Method</dt><dd>{s.method}</dd></div><div><dt>Carrier & tracking</dt><dd>{s.carrier}</dd></div><div><dt>Route</dt><dd>{s.route}</dd></div><div><dt>ETA</dt><dd>{s.eta}</dd></div></dl>
        </Card>
      )),
    },
    Documents: {
      sub: "Your uploads and documents shared by our team.",
      body: <Card title="All documents" action={<label className="p-btn">Upload<input type="file" hidden onChange={(e) => e.target.files?.length && notify(`${e.target.files[0].name} uploaded.`)} /></label>}>
        <div className="table-wrap"><table>
          <thead><tr><th>Document</th><th>Related to</th><th>Shared by</th><th>Date</th><th /></tr></thead>
          <tbody>{d.documents.map((x) => <tr key={x.name}><td><b>{x.name}</b></td><td>{x.related}</td><td>{x.by}</td><td>{x.date}</td><td><button className="p-link" onClick={() => notify("Downloads are enabled in the backend phase.")}>Download</button></td></tr>)}</tbody>
        </table></div>
      </Card>,
    },
    Notifications: {
      sub: "Updates on your requests, quotations, payments, warehouse items and shipments.",
      action: <button className="p-btn ghost" disabled={!unread} onClick={markAll}>Mark all as read</button>,
      body: <Card title={`${unread} unread`}>
        <div className="p-filters">
          {(["All", "Unread", "Quotation", "Payment", "Shipment", "Warehouse", "Request"] as const).map((f) => (
            <button key={f} className={noteFilter === f ? "on" : ""} onClick={() => setNoteFilter(f)}>{f}</button>
          ))}
        </div>
        {noteList(notes.filter((n) => noteFilter === "All" || (noteFilter === "Unread" ? !n.read : n.kind === noteFilter)))}
        <p className="small muted">Choose how you receive alerts in <button className="p-link" onClick={() => go("Profile")}>Profile → Notification preferences</button>.</p>
      </Card>,
    },
    Support: {
      sub: "Questions about an order, payment or shipment? Message our team.",
      body: <div className="p-2col">
        <Card title="Messages with Sinai CargoWave">
          <ul className="p-thread">
            {msgs.map((m, i) => (
              <li key={i} className={m.from === "me" ? "you" : "team"}><small>{m.name} · {m.when}</small><p>{m.text}</p></li>
            ))}
          </ul>
          <form className="p-support-form" onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setMsgs([...msgs, { from: "me", name: d.customer.name, text: `[${topic}] ${draft.trim()}`, when: "Just now" }]);
            setDraft("");
            notify("Message sent. Our team usually replies within one business day.");
          }}>
            <label className="field">Topic
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                {["General question", "Request or quotation", "Payment", "Warehouse", "Shipment", "Documents"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="field">Message<textarea rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type your message..." /></label>
            <button className="p-btn" type="submit">Send message</button>
          </form>
        </Card>
        <Card title="Other ways to reach us">
          <dl className="p-dl">
            {contact.whatsapp.map((w) => <Fragment key={w.wa}><dt>{w.label}</dt><dd><a href={`https://wa.me/${w.wa}`} target="_blank" rel="noreferrer">WhatsApp {w.display}</a></dd></Fragment>)}
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </dl>
          <p className="small muted">Demo preview: messages are saved on this screen only until the backend is connected.</p>
        </Card>
      </div>,
    },
    Profile: {
      sub: "Your contact details and notification preferences.",
      body: <div className="p-grid">
        <div className="p-col"><Card title="Personal details">
          <form className="p-form" onSubmit={(e) => { e.preventDefault(); notify("Profile saved."); }}>
            <label className="field">Full name<input defaultValue={d.customer.name} /></label>
            <label className="field">Phone / WhatsApp<input defaultValue={d.customer.phone} /></label>
            <label className="field">Email<input type="email" defaultValue={d.customer.email} /></label>
            <label className="field">Delivery address<textarea defaultValue={d.customer.address} /></label>
            <button className="p-btn">Save changes</button>
          </form>
        </Card></div>
        <div className="p-col"><Card title="Notification preferences">
          <div className="table-wrap"><table className="p-prefs">
            <thead><tr><th>Alert</th><th>In portal</th><th>Email</th><th>WhatsApp</th></tr></thead>
            <tbody>{["Quotation ready", "Payment confirmed", "Shipment updates", "Warehouse receipts", "Information required"].map((n) => (
              <tr key={n}><td>{n}</td>
                <td><label className="check"><input type="checkbox" defaultChecked disabled /></label></td>
                <td><label className="check"><input type="checkbox" defaultChecked /></label></td>
                <td><label className="check"><input type="checkbox" defaultChecked={n !== "Warehouse receipts"} /></label></td>
              </tr>
            ))}</tbody>
          </table></div>
          <button className="p-btn" onClick={() => notify("Notification preferences saved.")}>Save preferences</button>
        </Card></div>
      </div>,
    },
  };

  const v = views[tab];

  if (!authed) return null;

  return (
    <div className="portal">
      <aside className={`p-side ${menu ? "open" : ""}`}>
        <Brand />
        <span className="p-side-label">My account</span>
        <nav>
          {tabs.map((t) => (
            <button key={t} className={t === tab ? "active" : ""} onClick={() => go(t)}>
              {t}{(t === "Notifications" ? unread : badgeCount[t]) ? <em>{t === "Notifications" ? unread : badgeCount[t]}</em> : null}
            </button>
          ))}
        </nav>
        <div className="p-side-foot">
          <a href="/">View website</a>
          <a href="/login" onClick={() => signOut()}>Sign out</a>
        </div>
      </aside>
      {menu && <div className="p-scrim" onClick={() => setMenu(false)} />}

      <main className="p-main">
        <header className="p-top">
          <button className="p-burger" onClick={() => setMenu(true)} aria-label="Open menu"><i /><i /><i /></button>
          <div className="p-bell-wrap">
            <button className="p-bell" aria-label={`Notifications, ${unread} unread`} onClick={() => setBell(!bell)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {unread > 0 && <em>{unread}</em>}
            </button>
            {bell && <>
              <div className="p-bell-scrim" onClick={() => setBell(false)} />
              <div className="p-bell-pop">
                <div className="p-card-head"><b>Notifications</b>{unread > 0 && <button className="p-link small" onClick={markAll}>Mark all read</button>}</div>
                {noteList(notes.slice(0, 5), true)}
                <button className="p-btn ghost full" onClick={() => go("Notifications")}>See all notifications</button>
              </div>
            </>}
          </div>
          <div className="p-user"><span className="p-avatar">{d.customer.initials}</span><div><b>{d.customer.name}</b><small>Customer · {d.customer.city}</small></div></div>
        </header>
        <div className="p-head">
          <div>
            <h1 className="h4">{tab === "Dashboard" ? `Welcome back, ${d.customer.first}` : tab}</h1>
            <p className="body">{v.sub}</p>
          </div>
          {v.action}
        </div>
        <p className="p-demo small" role="note"><b>Demo preview:</b> every request, order, payment and shipment shown here is sample data, not a real customer account.</p>
        <div className="p-body">{v.body}</div>
        <p className="p-note small">Live data, payments and uploads are connected in the backend phase.</p>
      </main>
      {paying && <PayModal invoice="INV-5521" item="ORD-1187 · 2019 Toyota Camry SE" total={16450} balance={balance} onClose={() => setPaying(false)} onPaid={onPaid} />}
      {toast && <div className="p-toast">{toast}</div>}
    </div>
  );
}
