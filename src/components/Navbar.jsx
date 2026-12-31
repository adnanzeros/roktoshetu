"use client";
import Link from "next/link";
import Language from "./Language";
import { authClient } from "@/lib/client";
export default function Navbar() {
  const user = authClient.useSession().data?.user;
  return (
    <nav className="nav">
      <Link href="/"><img className="logo" src="/logo.svg" alt="RoktoSetu" /></Link>
      <div className="flex items-center gap-4"><Language />
        <Link href="/donation-requests">Donation requests</Link>
        {!user ? <Link className="btn btn-red" href="/login">Login</Link> : <>
          <Link href="/funding">Funding</Link>
          <details className="dropdown dropdown-end">
            <summary className="avatar cursor-pointer"><img src={user.image} alt={user.name} className="!w-10 h-10 rounded-full" /></summary>
            <ul className="dropdown-content menu bg-white shadow z-10 w-40">
              <li><Link href="/dashboard">Dashboard</Link></li>
              <li><button onClick={() => authClient.signOut()}>Logout</button></li>
            </ul>
          </details>
        </>}
      </div>
    </nav>
  );
}
