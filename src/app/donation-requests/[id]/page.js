"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import State from "@/components/State";
import { api, authClient } from "@/lib/client";
export default function Details({ params }) {
  const { id } = use(params), router = useRouter();
  const { data, isPending } = authClient.useSession();
  const [r, setR] = useState(null), [open, setOpen] = useState(false), [err, setErr] = useState("");
  useEffect(() => {
    if (isPending) return;
    if (!data) router.replace("/login");
    else api(`/requests/${id}`).then((x) => (x ? setR(x) : setErr("This request no longer exists."))).catch((e) => setErr(e.message));
  }, [isPending, data?.user.id, id, router]);
  if (!r) return <main className="wrap"><State error={err} /></main>;
  async function confirm() {
    try { await api(`/requests/${id}/donate`, "PATCH"); setR({ ...r, status: "inprogress" }); setErr(""); }
    catch (e) { setErr(e.message); }
    setOpen(false);
  }
  return (<main className="wrap"><h2>{r.recipientName} needs {r.bloodGroup}</h2><div className="box">
    {["requesterName", "requesterEmail", "district", "upazila", "hospital", "address", "date", "time", "message", "status"].map((k) => <p key={k}><b className="capitalize">{k}:</b> {r[k]}</p>)}
    <p className="text-error">{err}</p>
    {r.status === "pending" && <button className="btn btn-red" onClick={() => setOpen(true)}>Donate</button>}
  </div>
  {open && <div className="modal modal-open"><div className="modal-box form">
    <input className="input" readOnly value={data.user.name} /><input className="input" readOnly value={data.user.email} />
    <button className="btn btn-red" onClick={confirm}>Confirm donation</button><button className="btn" onClick={() => setOpen(false)}>Close</button>
  </div></div>}</main>);
}
