"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, authClient } from "@/lib/client";
export default function Funding() {
  const { data, isPending } = authClient.useSession(), router = useRouter();
  const [list, setList] = useState([]), [err, setErr] = useState("");
  useEffect(() => {
    if (isPending) return;
    if (!data) return router.replace("/login");
    const sid = new URLSearchParams(location.search).get("session_id");
    (sid ? api("/funding/confirm", "POST", { sessionId: sid }) : Promise.resolve()).then(() => api("/funding")).then(setList).catch((e) => setErr(e.message));
  }, [isPending, data?.user.id]);
  async function give(e) {
    e.preventDefault();
    try { location.href = (await api("/funding/checkout", "POST", { amount: +new FormData(e.target).get("amount") })).url; }
    catch (x) { setErr(x.message); }
  }
  return (<main className="wrap"><h2>Funding</h2><form onSubmit={give} className="flex flex-wrap gap-2 mb-4"><input name="amount" type="number" min="100" className="input" placeholder="Amount (BDT)" required /><button className="btn btn-red">Give fund</button></form>
    <p className="text-error">{err}</p><div className="overflow-x-auto bg-white rounded-lg"><table className="table"><thead><tr><th>Name</th><th>Amount</th><th>Date</th></tr></thead>
    <tbody>{list.map((f) => <tr key={f._id}><td>{f.name}</td><td>{f.amount}</td><td>{new Date(f.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div></main>);
}
