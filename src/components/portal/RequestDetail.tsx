"use client";

import { Fragment, useState } from "react";
import * as d from "@/lib/portal-data";
import { Badge, Card } from "./ui";

type Props = {
  id: string;
  onBack: () => void;
  onQuote: () => void;
  onReply: (id: string) => void;
};

export default function RequestDetail({ id, onBack, onQuote, onReply }: Props) {
  const req = d.requests.find((r) => r.id === id)!;
  const det = d.requestDetails[id];
  const [messages, setMessages] = useState<d.Msg[]>(det.messages);
  const [status, setStatus] = useState(req.status);
  const [history, setHistory] = useState(det.history);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const needsInfo = status === "Information Required";
  const reached = d.requestFlow.indexOf(status);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !file) return;
    setMessages((m) => [...m, { from: "you", who: "You", text: text.trim(), when: "Just now", file: file?.name }]);
    if (needsInfo) {
      setStatus("Under Review");
      setHistory((h) => [...h, { status: "Under Review", when: "Just now", by: "You (info sent)" }]);
    }
    setText(""); setFile(null);
    onReply(id);
  };

  const tone = status === "Under Review" ? "gold" : status === req.status ? req.tone : "gold";

  return (
    <div className="p-body">
      <button className="p-link p-back" onClick={onBack}>← All requests</button>
      <div className="p-detail-head">
        <div>
          <span className="small muted">{req.id} · {req.type} · submitted {req.date}</span>
          <h2 className="h5">{req.item}</h2>
        </div>
        <Badge tone={tone}>{status}</Badge>
      </div>

      {needsInfo && <div className="p-alert"><span><b>Action needed:</b> Our team needs more information. Reply below and attach any files.</span></div>}
      {det.quote && status === "Quotation Sent" && (
        <div className="p-alert"><span><b>Your quotation {det.quote} is ready.</b> Review the full cost breakdown.</span><button className="p-link" onClick={onQuote}>Review quotation →</button></div>
      )}

      <Card title="Progress">
        <ol className="p-steps">
          {d.requestFlow.map((s, i) => {
            const skippedInfo = s === "Information Required" && !history.some((h) => h.status === s);
            return <li key={s} className={`${i < reached ? "done" : i === reached ? "current" : ""} ${skippedInfo ? "skip" : ""}`}><i />{s}</li>;
          })}
        </ol>
      </Card>

      <div className="p-grid">
        <div className="p-col">
          <Card title="Messages">
            {messages.length === 0 && <p className="small muted">No messages on this request.</p>}
            <ul className="p-thread">
              {messages.map((m, i) => (
                <li key={i} className={m.from}>
                  <small>{m.who} · {m.when}</small>
                  {m.text && <p>{m.text}</p>}
                  {m.file && <span className="p-file">📎 {m.file}</span>}
                </li>
              ))}
            </ul>
            <form className="p-form" onSubmit={send}>
              <label className="field">{needsInfo ? "Send the requested information" : "Message our team"}
                <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your message…" />
              </label>
              <div className="p-actions">
                <label className="p-btn ghost upload">📎 {file ? file.name : "Attach file"}<input type="file" hidden onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></label>
                <button className="p-btn">{needsInfo ? "Send information" : "Send message"}</button>
              </div>
            </form>
          </Card>
        </div>
        <div className="p-col">
          <Card title="Request details">
            <dl className="p-dl">{det.fields.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}</dl>
          </Card>
          <Card title="Status history">
            <ul className="p-history">
              {[...history].reverse().map((h, i) => <li key={i}><b>{h.status}</b><small>{h.when} · {h.by}</small></li>)}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
