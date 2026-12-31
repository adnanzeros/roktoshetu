"use client";
export default function Error({ reset }) {
  return <main className="wrap"><h2>This page did not load</h2><button className="btn btn-red" onClick={reset}>Try again</button></main>;
}
