"use client";
import { useState } from "react";
import { groups, useGeo } from "@/lib/client";
export default function Fields({ init = {} }) {
  const { districts, upazilas } = useGeo();
  const [g, setG] = useState(init.bloodGroup || ""), [d, setD] = useState(init.district || ""), [u, setU] = useState(init.upazila || "");
  const id = districts.find((x) => x.name === d)?.id;
  return (<>
    <select name="bloodGroup" className="select" required value={g} onChange={(e) => setG(e.target.value)}><option value="">Blood group</option>{groups.map((x) => <option key={x}>{x}</option>)}</select>
    <select name="district" className="select" required value={d} onChange={(e) => { setD(e.target.value); setU(""); }}><option value="">District</option>{districts.map((x) => <option key={x.id}>{x.name}</option>)}</select>
    <select name="upazila" className="select" required value={u} onChange={(e) => setU(e.target.value)}><option value="">Upazila</option>{upazilas.filter((x) => x.district_id === id).map((x) => <option key={x.id}>{x.name}</option>)}</select>
  </>);
}
