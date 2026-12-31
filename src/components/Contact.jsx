"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { api, groups } from "@/lib/client";
const info = [["📞", "Emergency helpline", "01700000000", "tel:01700000000"], ["✉️", "Email us", "help@example.com", "mailto:help@example.com"], ["📍", "Coverage", "All districts of Bangladesh"]];
export default function Contact() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault(); const f = e.target; setBusy(true); setMsg("");
    const { bloodGroup, message, ...v } = Object.fromEntries(new FormData(f));
    try { await api("/contact", "POST", { ...v, message: bloodGroup ? `[${bloodGroup}] ${message}` : message }); f.reset(); setMsg("Message sent. We will reply by email."); }
    catch { setMsg("Message not sent. Please call the helpline."); }
    setBusy(false);
  }
  const rise = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };
  return (<section className="wrap" id="contact"><motion.div className="contact" {...rise}>
    <div className="contact-side">
      <h2>Need blood? Talk to us</h2><p>Call for urgent requests, or send a message about donating.</p>
      <ul>{info.map(([icon, title, text, href]) => <li key={title}><span aria-hidden="true">{icon}</span><div><b>{title}</b>{href ? <a href={href}>{text}</a> : <p>{text}</p>}</div></li>)}</ul>
      <svg className="pulse" viewBox="0 0 320 60" aria-hidden="true"><motion.path d="M0 30h90l14-22 22 46 18-38 12 14h164" fill="none" stroke="#FF6B93" strokeWidth="3" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }} /></svg>
    </div>
    <form onSubmit={send} className="contact-form">
      <input name="name" className="input" placeholder="Your name" aria-label="Your name" required />
      <input name="email" type="email" className="input" placeholder="Email" aria-label="Email" required />
      <select name="bloodGroup" className="select" aria-label="Blood group"><option value="">Blood group (optional)</option>{groups.map((g) => <option key={g}>{g}</option>)}</select>
      <textarea name="message" className="textarea" rows={5} placeholder="How can we help?" aria-label="Message" required />
      <button disabled={busy} className="btn btn-red">{busy ? "Sending..." : "Send message"}</button>
      <p role="status">{msg}</p>
    </form>
  </motion.div></section>);
}
