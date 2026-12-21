"use client";

import { Fragment } from "react";
import * as d from "@/lib/portal-data";
import { usd, ghs } from "@/lib/portal-data";
import { Badge, Card, Timeline } from "./ui";

type Props = { id: string; balance?: number; onBack: () => void; onPay: () => void; onShipment: () => void; onRequest: (id: string) => void; onDownload: () => void };

export default function OrderDetail({ id, balance: liveBal, onBack, onPay, onShipment, onRequest, onDownload }: Props) {
  const o = d.orders.find((x) => x.id === id)!;
  const det = d.orderDetails[id];
  const ship = d.shipments.find((s) => s.id === o.shipment);
  const inv = d.invoices.find((i) => i.id === det.invoice)!;
  const bal = liveBal ?? o.balance;
  const paid = inv.amount - bal;

  return (
    <div className="p-body">
      <button className="p-link p-back" onClick={onBack}>← All orders</button>
      <div className="p-detail-head">
        <div>
          <span className="small muted">{o.id} · placed {o.date} · from <button className="p-link" onClick={() => onRequest(det.request)}>{det.request}</button></span>
          <h2 className="h5">{o.item}</h2>
        </div>
        <Badge tone="navy">{o.stage}</Badge>
      </div>

      <Card title="Purchase progress">
        <ol className="timeline">
          {d.purchaseStages.map((s, i) => <li key={s} className={i < det.stage ? "done" : i === det.stage ? "current" : ""}><i />{s}</li>)}
        </ol>
      </Card>

      <div className="p-grid">
        <div className="p-col">
          {ship ? (
            <Card title={`Shipment ${ship.id}`} action={<button className="p-link" onClick={onShipment}>Open tracking</button>}>
              <Timeline stage={ship.stage} />
              <dl className="p-meta"><div><dt>Method</dt><dd>{ship.method}</dd></div><div><dt>Carrier</dt><dd>{ship.carrier}</dd></div><div><dt>Route</dt><dd>{ship.route}</dd></div><div><dt>ETA</dt><dd>{ship.eta}</dd></div></dl>
            </Card>
          ) : (
            <Card title="Shipment"><p className="small muted">Not dispatched yet. Your items are at our U.S. warehouse – we will create a shipment once ready.</p></Card>
          )}
          {det.info && (
            <Card title="Product information">
              <dl className="p-dl">{det.info.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
            </Card>
          )}
          <Card title="Cost breakdown">
            <table className="p-lines"><tbody>
              {det.lines.map(([l, v]) => <tr key={l}><td>{l}</td><td>{usd(v)}</td></tr>)}
              <tr className="total"><td>Total</td><td>{usd(o.total)}<small>{ghs(o.total)}</small></td></tr>
            </tbody></table>
          </Card>
        </div>
        <div className="p-col">
          <Card title="Payment">
            <p className="small muted">Invoice {inv.id}</p>
            <div className="p-bar"><i style={{ width: `${(paid / inv.amount) * 100}%` }} /></div>
            <div className="p-row"><span>Paid {usd(paid)}</span><span>Balance {usd(bal)}</span></div>
            {bal > 0 ? <button className="p-btn full" onClick={onPay}>Pay balance</button> : <Badge tone="green">Fully paid</Badge>}
          </Card>
          <Card title="Documents">
            <ul className="p-history">{det.docs.map((doc) => (
              <li key={doc} className="p-docrow"><span>📄 {doc}</span><button className="p-link small" onClick={onDownload}>Download</button></li>
            ))}</ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
