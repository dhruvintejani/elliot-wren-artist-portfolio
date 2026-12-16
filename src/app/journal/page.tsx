import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Journal — Elliot Wren",
  description: "Notes from the road, thoughts on music and moments worth remembering."
};

const entries = [
  { date: "JUNE 18, 2026", category: "FIELD NOTES", title: "The long way home.", copy: "On taking the scenic route, listening a little longer and letting the road write its own verse.", image: "photo-1500530855697-b586d89ba3ee" },
  { date: "MAY 02, 2026", category: "ON MUSIC", title: "Why the room matters.", copy: "Every space changes a song. A thought on playing softly, listening closely and finding the room's own rhythm.", image: "photo-1516280440614-37939bbacd81" },
  { date: "MARCH 21, 2026", category: "ON THE ROAD", title: "A thousand voices.", copy: "The strange, lovely feeling of hearing a room sing a line back to you.", image: "photo-1470229722913-7c0e2dbbafd3" }
];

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
        <div className="section-heading"><div className="section-kicker">A COLLECTION OF THOUGHTS</div><p>Life between<br/>the songs.</p></div>
        <Reveal className="journal-list">
          {entries.map((entry, index) => (
            <article className="journal-feature-row" key={entry.title}>
              <div className="journal-feature-image"><Image src={`https://images.unsplash.com/${entry.image}?auto=format&fit=crop&w=1100&q=85`} alt={entry.title} fill sizes="(max-width: 760px) 100vw, 42vw"/></div>
              <div className="journal-feature-copy"><span>{entry.category} · {entry.date}</span><h2>{entry.title}</h2><p>{entry.copy}</p><a href="mailto:hello@elliotwrenmusic.com?subject=Elliot%20Wren%20Journal" className="text-link">Continue the conversation <ArrowUpRight size={16}/></a></div>
              <span className="journal-feature-index">0{index+1}</span>
            </article>
          ))}
        </Reveal>
      </section>
      <SiteFooter/>
    </main>
  );
}