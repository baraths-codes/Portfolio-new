import Link from "next/link";
export default function NotFound(){return <main className="not-found"><span>404 / PAGE NOT FOUND</span><h1>This page<br/><em>isn’t here.</em></h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-primary" href="/">Back to home ↗</Link></main>}
