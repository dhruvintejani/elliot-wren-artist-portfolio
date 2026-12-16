import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Live — Elliot Wren",
  description: "Discover Elliot Wren's live performance formats, stage moments and booking information."
};

const formats = [
  { no: "01", title: "The full-band show", copy: "A bigger sound for festival stages, headline rooms and nights made for singing along." },
  { no: "02", title: "Stripped back", copy: "Voice, guitar and the space between notes. An intimate set for listening rooms and special gatherings." },
  { no: "03", title: "Made for the moment", copy: "A considered live set shaped around the room, the occasion and the people in it." }
];

export default function LivePage() {
  return (
    <main id="main-content">
      <section className="inner-hero live-hero">
        <Image src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=2200&q=90" alt="Crowd watching a live music performance" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> THE LIVE EXPERIENCE</span>
          <h1>Feel it<br/><em>live.</em></h1>
          <p>Every room has a rhythm. Every crowd has a story.</p>
        </div>
        <span className="inner-hero-index">03 — ON STAGE</span>
      </section>
      <section className="showreel-section section-pad">
        <Reveal className="section-kicker">A MOMENT, IN MOTION</Reveal>
        <Reveal className="showreel-frame">
          <Image src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1900&q=90" alt="Wide view of an audience at a live concert" fill sizes="100vw"/>
          <div className="showreel-tint"/>
          <a className="showreel-play" href="https://www.youtube.com/results?search_query=Elliot+Wren+live+performance" target="_blank" rel="noreferrer" aria-label="Explore live performance videos"><Play fill="currentColor" size={22}/></a>
          <span>LIVE SESSION / SELECTED MOMENTS</span>
        </Reveal>
        <Reveal><p className="showreel-caption">A live show should never feel like watching from the outside. It should feel like being part of something.</p></Reveal>
      </section>
      <section className="formats-section section-pad">
        <Reveal className="section-heading"><div className="section-kicker">DIFFERENT ROOMS. SAME HEART.</div><p>One voice.<br/>A few ways to share it.</p></Reveal>
        <Reveal className="formats-grid">
          {formats.map((item) => <article key={item.no}><span>{item.no}</span><h3>{item.title}</h3><p>{item.copy}</p><Link href="/book" aria-label={`Enquire about ${item.title}`}><ArrowUpRight/></Link></article>)}
        </Reveal>
      </section>
      <Reveal className="live-gallery">
        <div className="gallery-tall"><Image src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1300&q=90" alt="Festival crowd enjoying live music" fill sizes="50vw"/></div>
        <div className="gallery-stack"><div><Image src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1000&q=85" alt="Stage lights during a concert" fill sizes="40vw"/></div><div><Image src="https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1000&q=85" alt="Musician performing with guitar" fill sizes="40vw"/></div></div>
      </Reveal>
      <Reveal className="live-cta section-pad"><p>Have a room<br/>that needs a <em>soundtrack?</em></p><Link className="text-link" href="/book">Talk about a booking <ArrowUpRight size={16}/></Link></Reveal>
      <SiteFooter/>
    </main>
  );
}