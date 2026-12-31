"use client";
import { useEffect, useState } from "react";
import bn from "@/lib/bn";
const extra = { "Phone number": "ফোন নম্বর", "Show my number to anyone who needs blood": "যার রক্ত দরকার তাকে আমার নম্বর দেখাও", "Become a hero for someone's family": "কারো পরিবারের হিরো হও", "One registration can help when someone needs your group.": "তোমার গ্রুপ কারো দরকার হলে এই নিবন্ধনই কাজে লাগবে।", "Upload your photo": "তোমার ছবি দাও", "Nothing here yet": "এখনো কিছু নেই", "Something went wrong": "কিছু একটা সমস্যা হয়েছে", "Show my number": "আমার নম্বর দেখাও", "Hide my number": "আমার নম্বর লুকাও" };
const seen = new WeakMap();
function swap(store, key, value, lang, write) {
  const all = seen.get(store) || {};
  let rec = all[key];
  if (!rec || rec.out !== value) rec = { src: value };
  const word = rec.src.trim();
  rec.out = lang === "bn" && (bn[word] || extra[word]) ? rec.src.replace(word, bn[word] || extra[word]) : rec.src;
  all[key] = rec; seen.set(store, all);
  if (rec.out !== value) write(rec.out);
}
function translate(lang) {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    if (n.nodeType === 3) {
      const p = n.parentElement;
      if (p.closest("script,style,textarea,[data-noi18n]")) continue;
      if (p.tagName === "OPTION" && !p.hasAttribute("value")) p.setAttribute("value", n.nodeValue);
      swap(n, "text", n.nodeValue, lang, (v) => (n.nodeValue = v));
    } else if (n.placeholder) swap(n, "ph", n.placeholder, lang, (v) => (n.placeholder = v));
  }
}
export default function Language() {
  const [lang, setLang] = useState("en");
  useEffect(() => { try { setLang(localStorage.getItem("lang") || "en"); } catch {} }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    translate(lang);
    const watch = new MutationObserver(() => translate(lang));
    watch.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [lang]);
  function toggle() { const next = lang === "en" ? "bn" : "en"; setLang(next); try { localStorage.setItem("lang", next); } catch {} }
  return (<button data-noi18n type="button" role="switch" aria-checked={lang === "bn"} aria-label="বাংলা" className="switch" onClick={toggle}><span>EN</span><span>বাং</span><i /></button>);
}
