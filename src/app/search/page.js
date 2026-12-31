"use client";
import { useState } from "react";
import Fields from "@/components/Fields";
import State from "@/components/State";
import { api } from "@/lib/client";
export default function Search() {
  const [list, setList] = useState(null), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr(""); setList(null);
    try { setList(await api("/users/search?" + new URLSearchParams(new FormData(e.target)))); }
    catch (x) { setErr(x.message); }
    setBusy(false);
  }
  return (<main className="wrap"><h2>Search donors</h2><form onSubmit={submit} className="form"><Fields /><button disabled={busy} className="btn btn-red">Search</button></form>
    {(busy || err) && <State error={err} />}
    {list && !list.length && <p className="mt-4">No donors found. Try another upazila.</p>}
    {list?.length > 0 && <button type="button" className="btn btn-red mt-4 no-print" onClick={() => window.print()}>Download PDF</button>}
    <div className="grid3 mt-6">{list?.map((u) => <div className="box" key={u._id}><span className="group">{u.bloodGroup}</span><b>{u.name}</b><p>{u.upazila}, {u.district}</p><p className="break-all">{u.email}</p></div>)}</div>
  </main>);
}
