"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/client";
export default function Login() {
  const [err, setErr] = useState("");
  async function submit(e) {
    e.preventDefault();
    const { error } = await authClient.signIn.email(Object.fromEntries(new FormData(e.target)));
    error ? setErr(error.message) : (location.href = "/");
  }
  return (<main className="wrap"><h2>Login</h2><form onSubmit={submit} className="form">
    <input name="email" type="email" className="input" placeholder="Email" required />
    <input name="password" type="password" className="input" placeholder="Password" required />
    <p className="text-error">{err}</p><button className="btn btn-red">Login</button>
    <Link href="/register">New here? Register</Link>
  </form></main>);
}
