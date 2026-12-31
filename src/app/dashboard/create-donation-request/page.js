"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Fields from "@/components/Fields";
import { api, authClient } from "@/lib/client";
function Form() {
  const user = authClient.useSession().data?.user, router = useRouter(), id = useSearchParams().get("edit");
  const [init, setInit] = useState(null), [err, setErr] = useState("");
  useEffect(() => { if (id) api(`/requests/${id}`).then(setInit).catch((e) => setErr(e.message)); else setInit({}); }, [id]);
  if (!init || !user) return <p>{err || "Loading..."}</p>;
  if (!id && user.status === "blocked") return <p>Your account is blocked, so you cannot create requests.</p>;
  async function submit(e) {
    e.preventDefault();
    try { await api(id ? `/requests/${id}` : "/requests", id ? "PATCH" : "POST", Object.fromEntries(new FormData(e.target))); router.push("/dashboard/my-donation-requests"); }
    catch (x) { setErr(x.message); }
  }
  const input = (name, label, type = "text") => <input name={name} type={type} className="input" placeholder={label} aria-label={label} defaultValue={init[name]} required />;
  return (<><h2>{id ? "Edit" : "Create"} donation request</h2><form key={id || "new"} onSubmit={submit} className="form">
    <input className="input" readOnly value={user.name} /><input className="input" readOnly value={user.email} />
    {input("recipientName", "Recipient name")}<Fields init={init} />
    {input("hospital", "Hospital name")}{input("address", "Full address")}{input("date", "Donation date", "date")}{input("time", "Donation time", "time")}
    <textarea name="message" className="textarea" placeholder="Why is blood needed?" defaultValue={init.message} required />
    <p className="text-error">{err}</p><button className="btn btn-red">{id ? "Update donation request" : "Request"}</button>
  </form></>);
}
export default function Page() { return <Suspense><Form /></Suspense>; }
