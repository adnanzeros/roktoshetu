"use client";
import BloodLoader from "@/components/BloodLoader";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { api, authClient } from "@/lib/client";
export default function RequestTable({ scope = "mine", recent }) {
  const user = authClient.useSession().data?.user;
  const [data, setData] = useState(null), [status, setStatus] = useState(""), [page, setPage] = useState(1), [del, setDel] = useState(null), [err, setErr] = useState("");
  const load = useCallback(() => api(`/requests/${scope}?page=${page}&status=${status}`).then(setData).catch((e) => setErr(e.message)), [scope, page, status]);
  useEffect(() => { load(); }, [load]);
  if (err) return <p className="text-error">{err}</p>;
  if (!data) return <BloodLoader />;
  if (recent && !data.items.length) return null;
  const change = async (id, s) => { try { await api(`/requests/${id}/status`, "PATCH", { status: s }); load(); } catch (e) { alert(e.message); } };
  const volunteer = scope === "all" && user?.role === "volunteer";
  return (<section className="mt-6">
    {recent ? <h2>Recent requests</h2> : <select className="select mb-3" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All status</option>{["pending", "inprogress", "done", "canceled"].map((s) => <option key={s}>{s}</option>)}</select>}
    <div className="overflow-x-auto bg-white rounded-lg"><table className="table"><thead><tr>{["Recipient", "Location", "Date", "Time", "Group", "Status", "Donor", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{data.items.slice(0, recent ? 3 : undefined).map((r) => (<tr key={r._id}>
      <td>{r.recipientName}</td><td>{r.upazila}, {r.district}</td><td>{r.date}</td><td>{r.time}</td><td>{r.bloodGroup}</td>
      <td>{volunteer ? <select className="select select-sm w-32" value={r.status} onChange={(e) => change(r._id, e.target.value)}>{["pending", "inprogress", "done", "canceled"].map((s) => <option key={s}>{s}</option>)}</select> : r.status}</td>
      <td>{r.status === "inprogress" && r.donor ? <>{r.donor.name}<br />{r.donor.email}</> : "-"}</td>
      <td><div className="flex gap-1">
        {!volunteer && r.status === "inprogress" && <><button className="btn btn-xs btn-success" onClick={() => change(r._id, "done")}>Done</button><button className="btn btn-xs" onClick={() => change(r._id, "canceled")}>Cancel</button></>}
        <Link className="btn btn-xs" href={`/donation-requests/${r._id}`}>View</Link>
        {!volunteer && <><Link className="btn btn-xs" href={`/dashboard/create-donation-request?edit=${r._id}`}>Edit</Link><button className="btn btn-xs btn-error" onClick={() => setDel(r._id)}>Delete</button></>}
      </div></td></tr>))}</tbody></table></div>
    {!data.items.length && <p className="mt-3">No requests found.</p>}
    {recent ? <Link className="btn btn-red mt-3" href="/dashboard/my-donation-requests">View my all requests</Link> :
      <div className="join mt-3">{Array.from({ length: data.pages }, (_, i) => <button key={i} className={`btn join-item ${page === i + 1 ? "btn-red" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>)}</div>}
    {del && <div className="modal modal-open"><div className="modal-box"><p>Delete this request?</p><div className="modal-action">
      <button className="btn" onClick={() => setDel(null)}>Keep</button><button className="btn btn-error" onClick={async () => { try { await api(`/requests/${del}`, "DELETE"); if (data.items.length === 1 && page > 1) setPage(page - 1); else load(); } catch (e) { alert(e.message); } setDel(null); }}>Delete</button></div></div></div>}
  </section>);
}
