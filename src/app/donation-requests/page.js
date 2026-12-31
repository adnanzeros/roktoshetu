"use client";
import Link from "next/link";
import State from "@/components/State";
import { useApi } from "@/lib/client";
export default function Requests() {
  const { data, error, reload } = useApi("/requests/pending");
  return (<main className="wrap"><h2>Pending requests</h2>
    {!data ? <State error={error} retry={reload} /> : !data.length ? <State empty="No pending requests right now." /> :
    <div className="grid3">{data.map((r) => (<div className="box card-req" key={r._id}>
      <span className="group">{r.bloodGroup}</span><b>{r.recipientName}</b><p>{r.upazila}, {r.district}</p><p>{r.date} at {r.time}</p>
      <Link className="btn btn-red mt-auto" href={`/donation-requests/${r._id}`}>View</Link></div>))}</div>}
  </main>);
}
