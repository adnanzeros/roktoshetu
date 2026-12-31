"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, authClient } from "@/lib/client";
export default function Funding() {
  const { data, isPending } = authClient.useSession(), router = useRouter();
  const [list, setList] = useState(null), [err, setErr] = useState(""), [busy, setBusy] = useState(false), [note, setNote] = useState("");

  const load = useCallback(async () => {
    setErr("");
    let problem = "";
    const sid = new URLSearchParams(location.search).get("session_id");
    if (sid) {
      setNote("Verifying your payment...");
      try {
        await api("/funding/confirm", "POST", { sessionId: sid });
        window.history.replaceState(null, "", "/funding");
        setNote("Thank you! Your fund was received.");
      } catch (e) { problem = e.message; setNote(""); }
    }
    try { setList(await api("/funding")); } catch (e) { problem = problem || e.message; }
    setErr(problem);
  }, []);

  useEffect(() => {
    if (isPending) return;
    if (!data) return router.replace("/login");
    load();
  }, [isPending, data?.user.id, load, router]);

  async function give(e) {
    e.preventDefault(); setErr(""); setBusy(true);
    try { location.href = (await api("/funding/checkout", "POST", { amount: +new FormData(e.target).get("amount") })).url; }
    catch (x) { setErr(x.message); setBusy(false); }
  }

  return (<main className="wrap"><h2>Funding</h2>
    <form onSubmit={give} className="flex flex-wrap gap-2 mb-4">
      <input name="amount" type="number" min="100" max="500000" className="input" placeholder="Amount (BDT)" required />
      <button disabled={busy} className="btn btn-red">{busy ? <span className="loading loading-spinner" /> : "Give fund"}</button>
    </form>
    {note && <p role="status" className="alert alert-success mb-4">{note}</p>}
    {err && <div role="alert" className="alert alert-error mb-4"><span>{err}</span><button className="btn btn-sm" onClick={load}>Try again</button></div>}
    <div className="overflow-x-auto bg-white rounded-lg"><table className="table"><thead><tr><th>Name</th><th>Amount</th><th>Date</th></tr></thead>
      <tbody>
        {list?.map((f) => <tr key={f._id}><td>{f.name}</td><td>BDT {f.amount}</td><td>{new Date(f.createdAt).toLocaleDateString()}</td></tr>)}
        {!list?.length && <tr><td colSpan={3} className="text-center py-8">{list ? "No funds yet." : err ? "Could not load funds." : <><span className="loading loading-spinner" /><p>Loading. The server may take up to a minute to wake up.</p></>}</td></tr>}
      </tbody></table></div>
  </main>);
}
