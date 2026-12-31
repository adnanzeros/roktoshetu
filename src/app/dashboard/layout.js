"use client";
import BloodLoader from "@/components/BloodLoader";
import Link from "next/link";
import Language from "@/components/Language";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/client";
export default function Dash({ children }) {
  const { data, isPending } = authClient.useSession(), router = useRouter(), path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => { if (!isPending && !data) router.replace("/login"); }, [isPending, data, router]);
  useEffect(() => setOpen(false), [path]);
  if (!data) return <BloodLoader />;
  const role = data.user.role;
  const links = [["", "Home"], ["/profile", "Profile"], ["/my-donation-requests", "My requests"], ["/create-donation-request", "Create request"],
    ...(role === "admin" ? [["/all-users", "All users"]] : []), ...(role !== "donor" ? [["/all-blood-donation-request", "All requests"]] : [])];
  return (<div className="dash">
    <button className="btn btn-red toggle" onClick={() => setOpen(!open)}>Menu</button>
    <aside className={open ? "side open" : "side"}><Language />
      <Link href="/"><img src="/logo.svg" alt="RoktoSetu" width="150" className="bg-white rounded p-1" /></Link>
      {links.map(([h, t]) => <Link key={t} href={"/dashboard" + h} className={path === "/dashboard" + h ? "on" : ""}>{t}</Link>)}
      <button className="btn" onClick={async () => { await authClient.signOut(); location.href = "/"; }}>Logout</button>
    </aside>
    <main className="content">{children}</main>
  </div>);
}
