"use client";
import { useEffect, useState } from "react";
import Chart from "@/components/Chart";
import RequestTable from "@/components/RequestTable";
import State from "@/components/State";
import { api, authClient } from "@/lib/client";
export default function Home() {
  const user = authClient.useSession().data?.user;
  const staff = user && user.role !== "donor";
  const [s, setS] = useState(null), [err, setErr] = useState("");
  useEffect(() => {
    if (staff) Promise.all([api("/users/stats"), api("/funding").catch(() => [])])
      .then(([a, f]) => setS({ ...a, funds: f.reduce((t, x) => t + x.amount, 0) })).catch((e) => setErr(e.message));
  }, [staff]);
  return (<><h2>Welcome, {user?.name}</h2>
    {!staff ? <RequestTable recent /> : !s ? <State error={err} /> : <>
      <div className="grid3">{[["👥 Total donors", s.donors], ["💰 Total funding (BDT)", s.funds], ["🩸 Total requests", s.requests]].map(([t, n]) => <div className="box" key={t}><p>{t}</p><h2>{n}</h2></div>)}</div>
      <Chart /></>}
  </>);
}
