import Link from "next/link";
export default function NotFound() {
  return <main className="wrap"><h2>Page not found</h2><Link className="btn btn-red" href="/">Back to home</Link></main>;
}
