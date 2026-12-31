"use client";
import { useState } from "react";
import { motion } from "framer-motion";
const gives = { "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"], "O+": ["O+", "A+", "B+", "AB+"], "A-": ["A-", "A+", "AB-", "AB+"], "A+": ["A+", "AB+"], "B-": ["B-", "B+", "AB-", "AB+"], "B+": ["B+", "AB+"], "AB-": ["AB-", "AB+"], "AB+": ["AB+"] };
export default function Compatibility() {
  const [g, setG] = useState("O-");
  return (<section className="wrap"><h2>Who can your blood help?</h2><p className="mb-4">Choose your group to see who can receive your red cells.</p>
    <div className="flex flex-wrap gap-2">{Object.keys(gives).map((k) => <button key={k} aria-pressed={k === g} className={`btn ${k === g ? "btn-red" : ""}`} onClick={() => setG(k)}>{k}</button>)}</div>
    <div className="drops">{Object.keys(gives).map((k) => { const on = gives[g].includes(k);
      return <motion.span key={k} className="group" animate={{ opacity: on ? 1 : 0.18, scale: on ? 1 : 0.85 }}>{k}</motion.span>; })}</div>
  </section>);
}
