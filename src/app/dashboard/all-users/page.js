"use client";
import { useState } from "react";
import State from "@/components/State";
import { api, useApi } from "@/lib/client";
export default function Users() {
  const [status, setStatus] = useState(""), [page, setPage] = useState(1), [err, setErr] = useState("");
  const { data, error, reload } = useApi(`/users?status=${status}`);
  const set = async (id, body) => { try { await api(`/users/${id}`, "PATCH", body); setErr(""); reload(); } catch (e) { setErr(e.message); } };
  return (<><h2>All users</h2><select className="select mb-3" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All</option><option>active</option><option>blocked</option></select>
    <p className="text-error">{err}</p>
    {!data ? <State error={error} retry={reload} /> : <>
    <div className="overflow-x-auto bg-white rounded-lg min-h-72"><table className="table"><thead><tr>{["Avatar", "Email", "Name", "Role", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{data.slice((page - 1) * 8, page * 8).map((u) => <tr key={u._id}><td><img src={u.image} alt="" className="w-10 h-10 rounded-full" /></td><td>{u.email}</td><td>{u.name}</td><td>{u.role}</td><td>{u.status}</td>
      <td><details className="dropdown dropdown-end"><summary className="btn btn-sm" aria-label="Actions">⋮</summary><ul className="dropdown-content menu bg-white shadow z-10 w-44">
        <li><button onClick={() => set(u._id, { status: u.status === "active" ? "blocked" : "active" })}>{u.status === "active" ? "Block" : "Unblock"}</button></li>
        {u.role === "donor" && <li><button onClick={() => set(u._id, { role: "volunteer" })}>Make volunteer</button></li>}
        {u.role !== "admin" && <li><button onClick={() => set(u._id, { role: "admin" })}>Make admin</button></li>}
      </ul></details></td></tr>)}</tbody></table></div>
    <div className="join mt-3">{Array.from({ length: Math.ceil(data.length / 8) }, (_, i) => <button key={i} className={`btn join-item ${page === i + 1 ? "btn-red" : ""}`} onClick={() => setPage(i + 1)}>{i + 1}</button>)}</div></>}
  </>);
}
