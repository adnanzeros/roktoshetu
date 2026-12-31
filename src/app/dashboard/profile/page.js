"use client";
import { useEffect, useState } from "react";
import Fields from "@/components/Fields";
import State from "@/components/State";
import { api } from "@/lib/client";
import { upload } from "@/lib/upload";
export default function Profile() {
  const [me, setMe] = useState(null), [edit, setEdit] = useState(false), [ver, setVer] = useState(0), [err, setErr] = useState("");
  useEffect(() => { api("/users/me").then(setMe).catch((e) => setErr(e.message)); }, []);
  if (!me) return <State error={err} />;
  async function save(e) {
    e.preventDefault();
    const { avatar, ...v } = Object.fromEntries(new FormData(e.target));
    try {
      if (avatar?.size) v.image = await upload(avatar);
      await api("/users/me", "PATCH", v);
      setMe({ ...me, ...v }); setEdit(false); setVer(ver + 1); setErr("");
    } catch (x) { setErr(x.message); }
  }
  return (<><h2>Profile</h2><img src={me.image} alt={me.name} className="w-24 h-24 rounded-full object-cover mb-3" />
    {!edit && <button className="btn btn-red mb-3" onClick={() => setEdit(true)}>Edit</button>}
    <p className="text-error">{err}</p>
    <form key={ver} onSubmit={save}><fieldset disabled={!edit} className="form">
      <input name="name" className="input" defaultValue={me.name} required /><input name="phone" className="input" placeholder="Phone number" pattern="01[3-9][0-9]{8}" defaultValue={me.phone} /><select name="sharePhone" className="select" defaultValue={me.sharePhone || "no"}><option value="yes">Show my number</option><option value="no">Hide my number</option></select><input className="input" value={me.email} disabled />
      <Fields init={me} />{edit && <><input type="file" name="avatar" accept="image/*" className="file-input" /><button className="btn btn-red">Save</button></>}
    </fieldset></form></>);
}
