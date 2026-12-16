import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { journalEntries } from "@/data/journal";

export const metadata = {
  title: "Journal — Elliot Wren",
  description: "Notes from the road, thoughts on music and moments worth remembering."
};



export default function JournalPage() {
  return (
    <main id="main-content">
      <section className="inner-hero journal-hero">
        <Image src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=90" alt="Open road through a wide landscape" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> NOTES FROM THE ROAD</span>
          <h1>Little<br/><em>moments.</em></h1>
          <p>Stories, sounds and things worth remembering.</p>
        </div>
        <span className="inner-hero-index">04 — THE JOURNAL</span>
      </section>
      <section className="journal-list-section section-pad">
        <Reveal className="section-heading"><div className="section-kicker">A COLLECTION OF THOUGHTS</div><p>Life between<br/>the songs.</p></Reveal>
        <Reveal className="journal-list">
          {journalEntries.map((entry, index) => (
            <Link href={`/journal/${entry.slug}`} className="journal-feature-row" key={entry.slug}>
              <div className="journal-feature-image"><Image src={`https://images.unsplash.com/${entry.image}?auto=format&fit=crop&w=1100&q=85`} alt={entry.imageAlt} fill sizes="(max-width: 760px) 100vw, 42vw"/></div>
              <div className="journal-feature-copy"><span>{entry.category} · {entry.date}</span><h2>{entry.title}</h2><p>{entry.excerpt}</p><span className="text-link">Read the note <ArrowUpRight size={16}/></span></div>
              <span className="journal-feature-index">0{index+1}</span>
            </Link>
          ))}
        </Reveal>
      </section>
      <SiteFooter/>
    </main>
  );
}