import Link from "next/link";
export default function Footer() {
  return (<footer className="foot"><div className="wrap grid3">
    <div><h3>RoktoSetu</h3><p>Connecting blood donors with people in need.</p></div>
    <div><h3>Useful links</h3><p><Link href="/donation-requests">Donation requests</Link></p><p><Link href="/search">Find donors</Link></p><p><Link href="/register">Become a donor</Link></p></div>
    <div><h3>Follow us</h3><a href="https://x.com" aria-label="X"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L2.8 2h6.4l4.4 5.8zm-1.1 18h1.7L8.3 3.9H6.500z" /></svg></a></div>
  </div></footer>);
}
