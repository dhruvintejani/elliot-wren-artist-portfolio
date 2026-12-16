import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Disc3 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Music — Elliot Wren",
  description: "Explore songs, releases and the sounds behind Elliot Wren."
};

const tracks = [
  { number: "01", title: "Where the Light Gets In", type: "LATEST SINGLE", year: "2026", mood: "An open-window kind of song." },
  { number: "02", title: "All the Quiet Things", type: "SINGLE", year: "2025", mood: "For the words we never quite say." },
  { number: "03", title: "Maps of the Heart", type: "EP TRACK", year: "2025", mood: "A little movement, a little belonging." }
];

export default function MusicPage() {
  return (
    <main id="main-content">
      <section className="inner-hero music-hero">
        <Image src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2200&q=90" alt="Singer on stage beneath warm lights" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> SONGS FOR THE IN-BETWEEN</span>
          <h1>Listen<br/><em>closely.</em></h1>
          <p>New music, old feelings. Always something honest.</p>
        </div>
        <span className="inner-hero-index">02 — THE MUSIC</span>
      </section>
      <section className="release-feature section-pad">
        <Reveal className="section-kicker">THE LATEST RELEASE · 2026</Reveal>
        <Reveal className="release-grid">
          <div className="release-cover">
            <Image src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1300&q=90" alt="Moody evening sky artwork" fill sizes="(max-width: 760px) 100vw, 50vw"/>
            <span>EW / 001</span>
          </div>
          <div className="release-copy">
            <Disc3 size={25} strokeWidth={1}/>
            <span className="tiny-label">SINGLE · 04:12</span>
            <h2>Where the<br/><em>Light Gets In</em></h2>
            <p>A song about finding your way back — to a place, a person, or a version of yourself you thought you had lost.</p>
            <div className="release-actions">
              <a className="text-link" href="https://open.spotify.com/search/Where%20the%20Light%20Gets%20In%20Elliot%20Wren" target="_blank" rel="noreferrer">Find on Spotify <ArrowUpRight size={16}/></a>
              <a className="text-link" href="https://music.apple.com/us/search?term=Where%20the%20Light%20Gets%20In%20Elliot%20Wren" target="_blank" rel="noreferrer">Find on Apple Music <ArrowUpRight size={16}/></a>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="track-section section-pad">
        <Reveal className="section-heading"><div className="section-kicker">A FEW MORE NOTES</div><p>Collected along<br/>the way.</p></Reveal>
        <Reveal className="track-list">
          {tracks.map((track) => (
            <article className="track-row" key={track.number}>
              <span className="track-number">{track.number}</span>
              <div className="track-title"><h3>{track.title}</h3><p>{track.mood}</p></div>
              <span className="track-type">{track.type}</span>
              <span className="track-year">{track.year}</span>
              <a href={`https://open.spotify.com/search/${encodeURIComponent(`${track.title} Elliot Wren`)}`} target="_blank" rel="noreferrer" aria-label={`Search for ${track.title}`}><ArrowUpRight/></a>
            </article>
          ))}
        </Reveal>
        <Reveal><p className="music-note">More songs are always on the way. Follow along for new releases and live sessions.</p></Reveal>
      </section>
      <section className="music-quote"><Reveal><p>“A song should feel like<br/>someone <em>understands.</em>”</p><span>ELLIOT WREN</span></Reveal></section>
      <SiteFooter/>
    </main>
  );
}