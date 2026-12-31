import Link from "next/link";
export default function NotFound() {
  return (<main className="wrap lost">
    <div className="lost-code" aria-label="404"><span>4</span><div className="blood-drop"><i /></div><span>4</span></div>
    <svg viewBox="0 0 400 60" className="pulse" aria-hidden="true"><path d="M0 30h130l15-22 22 44 18-34 12 12h203" /></svg>
    <h2>No pulse on this page</h2>
    <p>The page you are looking for was moved or never existed.</p>
    <div className="flex flex-wrap justify-center gap-3"><Link className="btn btn-red" href="/">Back to home</Link><Link className="btn" href="/search">Find a donor</Link></div>
  </main>);
}
