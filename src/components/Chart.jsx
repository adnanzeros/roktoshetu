"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/client";
const ranges = { daily: [7, 1], weekly: [6, 7], monthly: [6, 30] };
export default function Chart() {
  const [items, setItems] = useState([]), [range, setRange] = useState("daily");
  useEffect(() => {
    (async () => {
      const first = await api("/requests/all?page=1");
      const rest = await Promise.all(Array.from({ length: Math.max(0, first.pages - 1) }, (_, i) => api(`/requests/all?page=${i + 2}`)));
      setItems([first, ...rest].flatMap((p) => p.items));
    })().catch(() => {});
  }, []);
  const [count, days] = ranges[range], now = Date.now();
  const bars = Array.from({ length: count }, (_, i) => {
    const age = count - 1 - i;
    return { label: new Date(now - age * days * 864e5).toLocaleDateString("en-GB", { day: "numeric", month: "short" }),
      n: items.filter((x) => Math.floor((now - new Date(x.createdAt)) / (days * 864e5)) === age).length };
  });
  const max = Math.max(1, ...bars.map((b) => b.n));
  return (<div className="box mt-6"><div className="flex flex-wrap justify-between gap-2"><b>Donation requests</b>
    <div className="join">{Object.keys(ranges).map((k) => <button key={k} className={`btn btn-sm join-item capitalize ${k === range ? "btn-red" : ""}`} onClick={() => setRange(k)}>{k}</button>)}</div></div>
    <div className="chart">{bars.map((b) => <div key={b.label}><span>{b.n}</span><i style={{ height: `${(b.n / max) * 140}px` }} /><small>{b.label}</small></div>)}</div></div>);
}
