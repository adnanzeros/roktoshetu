"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Compatibility from "@/components/Compatibility";
import Contact from "@/components/Contact";
const steps = [["Check eligibility", "Healthy adults can usually donate. A doctor confirms it."], ["Answer a request", "Pick a pending request near you."], ["Donate and recover", "Drink water and rest afterwards."]];
export default function Home() {
  return (<main>
    <section className="hero"><div className="wrap hero-row">
      <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
        <h1>You are my brother, you are my sister. Blood binds us.</h1><p className="lead">Find a donor in your upazila, or become one.</p>
        <div className="flex flex-wrap gap-3"><Link className="btn btn-red" href="/register">Join as a donor</Link><Link className="btn" href="/search">Search Donors</Link></div>
      </motion.div>
      <motion.svg className="drop" viewBox="0 0 200 240" aria-hidden="true" animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
        <path d="M100 8S22 100 22 155a78 78 0 0 0 156 0C178 100 100 8 100 8z" fill="#D81B52" />
        <motion.path d="M40 158h34l13-30 25 62 16-32h34" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2 }} />
      </motion.svg>
    </div></section>
    <Compatibility />
    <section className="wrap"><h2>How donating works</h2><ol className="grid3">{steps.map(([t, d], i) => <motion.li className="box" key={t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}><span className="step">{i + 1}</span><b>{t}</b><p>{d}</p></motion.li>)}</ol></section>
    <Contact />
  </main>);
}
