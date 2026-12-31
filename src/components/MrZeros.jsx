"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api, groups, useGeo } from "@/lib/client";

// ids follow the bangladesh-geocode divisions
const divisions = [["6", "ঢাকা", "Dhaka"], ["1", "চট্টগ্রাম", "Chattagram"], ["2", "রাজশাহী", "Rajshahi"], ["3", "খুলনা", "Khulna"], ["4", "বরিশাল", "Barisal"], ["5", "সিলেট", "Sylhet"], ["7", "রংপুর", "Rangpur"], ["8", "ময়মনসিংহ", "Mymensingh"]];
const phone = /((?:\+?88)?01[3-9]\d{8}|\b999\b|\b16263\b)/g;
const linked = (text = "") => String(text).split(phone).map((p, i) => (i % 2 ? <a key={i} className="mz-num" href={`tel:${p}`}>{p}</a> : p));

export default function MrZeros() {
  const [open, setOpen] = useState(false), [log, setLog] = useState([]), [busy, setBusy] = useState(false);
  const [sel, setSel] = useState({}), [text, setText] = useState("");
  const { districts, upazilas } = useGeo();
  const end = useRef(null);
  const { group, division, district } = sel;
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log, busy, open, sel]);

  const say = (m) => setLog((l) => [...l, m]);
  const choose = (next) => { setSel(next); setText(""); };

  async function search(up) {
    setBusy(true); setText("");
    say({ me: true, text: `${group} · ${up ? up.bn_name : "পুরো জেলা"}, ${district.bn_name}` });
    try {
      const { donors, widened } = await api(`/chat/donors?${new URLSearchParams({ bloodGroup: group, district: district.name, upazila: up?.name || "" })}`);
      say({ donors, text: !donors.length ? `${district.bn_name} জেলায় এখনো কোনো ${group} ডোনার নেই। জরুরি হলে 999 বা 16263 এ কল করুন।`
        : widened ? `${up.bn_name} উপজেলায় কেউ নেই। ${district.bn_name} জেলার ডোনার:` : `${donors.length} জন ডোনার পাওয়া গেছে` });
    } catch (e) { say({ text: e.message }); }
    setBusy(false); setSel({});
  }

  const place = (x, pick, hint) => ({ key: x.id, label: x.bn_name, hint, match: `${x.name} ${x.bn_name}`.toLowerCase(), pick });
  const q = text.trim().toLowerCase();
  let title, items;
  if (!group) {
    title = "কোন গ্রুপের রক্ত লাগবে?";
    items = groups.map((g) => ({ key: g, label: g, match: g.toLowerCase(), pick: () => choose({ group: g }) }));
  } else if (!district) {
    const toDistrict = (d) => place(d, () => choose({ ...sel, district: d }));
    title = q ? "জেলা বেছে নিন" : division ? `${division[1]} বিভাগের কোন জেলা?` : "কোন বিভাগে লাগবে?";
    // typing searches all 64 districts, so the division step can be skipped
    items = q ? districts.map(toDistrict) : division ? districts.filter((d) => d.division_id === division[0]).map(toDistrict)
      : divisions.map((v) => ({ key: v[0], label: v[1], match: "", pick: () => choose({ ...sel, division: v }) }));
  } else {
    title = `${district.bn_name}: কোন উপজেলা?`;
    items = [{ key: "all", label: "পুরো জেলা", match: "পুরো জেলা all", pick: () => search() },
      ...upazilas.filter((u) => u.district_id === district.id).map((u) => place(u, () => search(u)))];
  }
  const shown = q ? items.filter((x) => x.match.includes(q)) : items;

  async function send(e) {
    e.preventDefault();
    if (!q || busy) return;
    const hit = items.find((x) => x.match === q || x.label.toLowerCase() === q) || (group && q.length > 2 && shown.length === 1 && shown[0]);
    if (hit) return hit.pick();
    const message = text.trim();
    setText(""); setBusy(true); say({ me: true, text: message });
    const res = await api("/chat", "POST", { message, history: log.map((m) => ({ me: m.me, text: m.text })) }).catch((x) => ({ reply: x.message }));
    say({ text: res.reply, donors: res.donors }); setBusy(false);
  }

  const back = () => choose(district ? { group, division } : division ? { group } : {});

  return (<div className="chat-fab" data-noi18n>
    <AnimatePresence>{open && <motion.div className="mz" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}>
      <header><span className="mz-drop">Z</span><div><b>Mr. Zeros</b><small>রক্তদান সহায়ক</small></div>
        <a href="tel:999" className="mz-sos">📞 999</a><button type="button" onClick={() => setOpen(false)} aria-label="Close">✕</button></header>
      <div className="mz-log" aria-live="polite">
        <p className="mz-msg">আসসালামু আলাইকুম! রক্ত খুঁজতে নিচ থেকে বেছে নিন, অথবা প্রশ্ন লিখুন।</p>
        {log.map((m, i) => <div key={i} className={m.me ? "mz-msg me" : "mz-msg"}>{linked(m.text)}
          {m.donors?.map((d, j) => <div className="mz-donor" key={j}><span className="mz-drop">{d.bloodGroup}</span><div><b>{d.name}</b><small>{d.upazila}, {d.district}</small></div>{d.phone ? <a href={`tel:${d.phone}`}>📞 কল</a> : <a href={`mailto:${d.email}`}>✉️ ইমেইল</a>}</div>)}</div>)}
        {busy ? <p className="mz-msg"><span className="loading loading-dots" /></p> : <section className="mz-card">
          <div className="mz-head"><b>{title}</b>{group && <button type="button" onClick={back}>← পেছনে</button>}</div>
          {group && <span className="mz-chip">{group}{district && ` · ${district.bn_name}`}</span>}
          <div className={group ? "mz-options" : "mz-options blood"}>{shown.map((x) => <button key={x.key} type="button" onClick={x.pick}>{x.label}</button>)}</div>
          {!shown.length && <small>{q ? "তালিকায় নেই। প্রশ্ন হলে Enter চাপুন।" : "লোড হচ্ছে..."}</small>}
        </section>}
        <div ref={end} />
      </div>
      <form onSubmit={send}><input value={text} onChange={(e) => setText(e.target.value)} placeholder={!group ? "প্রশ্ন লিখুন..." : !district ? "জেলার নাম বা প্রশ্ন লিখুন..." : "উপজেলার নাম বা প্রশ্ন লিখুন..."} aria-label="Message" maxLength={500} autoComplete="off" /><button disabled={busy || !q} aria-label="Send">➤</button></form>
    </motion.div>}</AnimatePresence>
    <button type="button" className="bot" aria-expanded={open} onClick={() => setOpen(!open)}><span className="bot-icon mz-face">🩸</span><span className="bot-label">Mr. Zeros</span></button>
  </div>);
}
