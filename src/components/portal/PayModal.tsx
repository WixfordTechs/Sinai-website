"use client";

import { useState } from "react";
import { usd, ghs, RATE } from "@/lib/portal-data";

type Props = {
  invoice: string;
  item: string;
  total: number;
  balance: number;
  onClose: () => void;
  onPaid: (amount: number, method: string, viaReceipt: boolean) => void;
};

type Method = "card" | "momo" | "receipt";

export default function PayModal({ invoice, item, total, balance, onClose, onPaid }: Props) {
  const deposit = Math.min(balance, Math.round(total * 0.5));
  const [choice, setChoice] = useState<"full" | "deposit" | "custom">("full");
  const [custom, setCustom] = useState("");
  const [currency, setCurrency] = useState<"USD" | "GHS">("USD");
  const [method, setMethod] = useState<Method>("card");
  const [step, setStep] = useState<"form" | "processing">("form");

  const amount = choice === "full" ? balance : choice === "deposit" ? deposit : Math.min(balance, Number(custom) || 0);
  const valid = amount > 0;
  const fmt = (n: number) => (currency === "USD" ? usd(n) : ghs(n));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    if (method === "receipt") { onPaid(amount, "Bank transfer / Zelle", true); return; }
    setStep("processing");
    // Gateway (Paystack or Flutterwave) is connected in M2; simulate redirect + callback.
    setTimeout(() => onPaid(amount, method === "card" ? "Card (online)" : "Mobile Money", false), 1400);
  };

  return (
    <div className="p-modal-wrap" onClick={onClose}>
      <form className="p-modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="p-card-head"><h3 className="h6">Make a payment</h3><button type="button" className="p-x" onClick={onClose} aria-label="Close">×</button></div>
        <p className="small muted">{invoice} · {item}</p>

        {step === "processing" ? (
          <div className="p-processing"><span className="p-spin" /><b>Connecting to secure payment…</b><small>You will be returned here after paying {fmt(amount)}.</small></div>
        ) : <>
          <div className="p-modal-sec">
            <span className="p-lbl">Amount</span>
            <label className="p-radio"><input type="radio" checked={choice === "full"} onChange={() => setChoice("full")} /><span>Full balance</span><b>{fmt(balance)}</b></label>
            {deposit < balance && <label className="p-radio"><input type="radio" checked={choice === "deposit"} onChange={() => setChoice("deposit")} /><span>Deposit (50%)</span><b>{fmt(deposit)}</b></label>}
            <label className="p-radio"><input type="radio" checked={choice === "custom"} onChange={() => setChoice("custom")} /><span>Partial amount (USD)</span>
              <input className="p-amt" type="number" min={1} max={balance} placeholder="0" value={custom} onFocus={() => setChoice("custom")} onChange={(e) => setCustom(e.target.value)} />
            </label>
          </div>

          <div className="p-modal-sec">
            <span className="p-lbl">Show amounts in</span>
            <div className="p-seg">{(["USD", "GHS"] as const).map((c) => <button type="button" key={c} className={currency === c ? "on" : ""} onClick={() => setCurrency(c)}>{c}</button>)}</div>
            <small className="muted">Rate set by Sinai CargoWave: 1 USD = {RATE} GHS</small>
          </div>

          <div className="p-modal-sec">
            <span className="p-lbl">Payment method</span>
            <label className="p-radio"><input type="radio" checked={method === "card"} onChange={() => setMethod("card")} /><span>Debit / credit card</span><small>Secure online checkout</small></label>
            <label className="p-radio"><input type="radio" checked={method === "momo"} onChange={() => setMethod("momo")} /><span>Mobile Money</span><small>MTN, Telecel, AirtelTigo</small></label>
            <label className="p-radio"><input type="radio" checked={method === "receipt"} onChange={() => setMethod("receipt")} /><span>Bank transfer / Zelle</span><small>Upload your receipt</small></label>
          </div>

          {method === "receipt" && (
            <div className="p-modal-sec">
              <dl className="p-dl"><dt>Bank</dt><dd>[Bank name]</dd><dt>Account</dt><dd>[Provided by client]</dd><dt>Zelle</dt><dd>[Zelle email / phone]</dd><dt>Reference</dt><dd>{invoice}</dd></dl>
              <div className="p-2col">
                <label className="field">Date paid<input type="date" required /></label>
                <label className="field">Transfer reference<input required placeholder="Bank / Zelle ref." /></label>
              </div>
              <label className="field">Receipt (image or PDF)<input type="file" required accept="image/*,.pdf" /></label>
            </div>
          )}

          <button className="p-btn full" disabled={!valid}>
            {method === "receipt" ? `Submit receipt for ${fmt(amount)}` : `Pay ${fmt(amount)}`}
          </button>
          <small className="muted center">{method === "receipt" ? "Our finance team verifies receipts within 1 business day." : "Payments are processed securely by our payment provider."}</small>
        </>}
      </form>
    </div>
  );
}
