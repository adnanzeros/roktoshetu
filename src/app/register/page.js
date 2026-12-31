"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Fields from "@/components/Fields";
import { authClient } from "@/lib/client";
import { upload } from "@/lib/upload";
export default function Register() {
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false), [preview, setPreview] = useState("");
  async function submit(e) {
    e.preventDefault(); setErr("");
    const { avatar, confirm, ...v } = Object.fromEntries(new FormData(e.target));
    if (v.password !== confirm) return setErr("Passwords do not match");
    setBusy(true);
    try {
      const image = await upload(avatar);
      const { error } = await authClient.signUp.email({ ...v, sharePhone: v.sharePhone || "no", image });
      if (error) throw new Error(error.message);
      location.href = "/";
    } catch (x) { setErr(x.message); setBusy(false); }
  }
  return (<main className="wrap"><motion.div className="join-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
    <div className="join-art"><span className="group">O+</span><h2>Become a hero for someone&apos;s family</h2><p>One registration can help when someone needs your group.</p></div>
    <form onSubmit={submit} className="join-form"><h2 className="full">Join as a donor</h2>
      <label className="full photo">{preview ? <img src={preview} alt="" /> : <span>📷</span>}<b>Upload your photo</b><input name="avatar" type="file" accept="image/*" required onChange={(e) => e.target.files[0] && setPreview(URL.createObjectURL(e.target.files[0]))} /></label>
      <input name="name" className="input" placeholder="Name" required />
      <input name="email" type="email" className="input" placeholder="Email" required />
      <input name="phone" type="tel" className="input full" placeholder="Phone number" pattern="01[3-9][0-9]{8}" title="01XXXXXXXXX" required />
      <Fields />
      <input name="password" type="password" minLength={6} className="input" placeholder="Password" required />
      <input name="confirm" type="password" className="input" placeholder="Confirm password" required />
      <label className="full flex gap-2 items-center"><input type="checkbox" name="sharePhone" value="yes" className="checkbox" /><span>Show my number to anyone who needs blood</span></label>
      {err && <p role="alert" className="alert alert-error full">{err}</p>}
      <button disabled={busy} className="btn btn-red full">{busy ? <span className="loading loading-spinner" /> : "Register"}</button>
      <Link className="full text-center" href="/login">Already registered? Login</Link>
    </form>
  </motion.div></main>);
}
