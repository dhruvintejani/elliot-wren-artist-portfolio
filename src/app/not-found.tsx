import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <SiteHeader/>
      <section className="not-found-content">
        <span className="section-kicker">A LITTLE OFF THE MAP</span>
        <h1>Lost in<br/><em>the noise.</em></h1>
        <p>That page could not be found. The next good thing might be a song.</p>
        <div className="not-found-actions">
          <Link className="text-link" href="/"><ArrowLeft size={16}/> BACK TO HOME</Link>
          <Link className="text-link" href="/music">FIND THE MUSIC <ArrowUpRight size={16}/></Link>
        </div>
      </section>
      <SiteFooter/>
    </main>
  );
}