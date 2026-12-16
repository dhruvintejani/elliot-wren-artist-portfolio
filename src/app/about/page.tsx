import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "The Story — Elliot Wren",
  description: "Get to know Elliot Wren, his creative roots, influences and approach to making music."
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="inner-hero about-hero">
        <Image src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=2200&q=90" alt="Portrait of a musician" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> THE PERSON BEHIND THE MUSIC</span>
          <h1>The story<br/><em>so far.</em></h1>
          <p>A little less biography. A little more of what makes the music.</p>
        </div>
        <span className="inner-hero-index">01 — THE STORY</span>
      </section>
      <section className="story-block section-pad">
        <Reveal className="section-kicker">ROOTED IN CURIOSITY</Reveal>
        <Reveal className="story-grid">
          <h2>Music has always<br/>been a way <em>home.</em></h2>
          <div className="story-copy">
            <p className="lead">For Elliot, a song is never just a song. It is a place to put a feeling, a way to hold a moment still, and an invitation to feel something together.</p>
            <p>Drawn to honest songwriting, warm arrangements and the electricity of a room full of people, Elliot moves between intimate acoustic performances and full-band shows with the same intention: make every moment matter.</p>
            <p>His sound lives somewhere between the familiar and the unexpected — shaped by the records he grew up with, the places he has travelled, and the people he has met along the way.</p>
          </div>
        </Reveal>
      </section>
      <section className="about-image-section">
        <Reveal className="about-wide-image">
          <Image src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=2200&q=90" alt="Elliot performing in a quiet, intimate venue" fill sizes="100vw"/>
        </Reveal>
        <Reveal className="about-image-caption"><span>THE QUIET BEFORE THE FIRST NOTE</span><span>ON STAGE, IN THE MOMENT</span></Reveal>
      </section>
      <section className="values-section section-pad">
        <Reveal className="section-kicker">THE WAY I SEE IT</Reveal>
        <Reveal className="values-grid">
          <article><span>01</span><h3>Stay curious.</h3><p>Keep listening. Keep learning. Let every new room and every new voice change the way you hear the world.</p></article>
          <article><span>02</span><h3>Make it honest.</h3><p>The best performances are not perfect. They are present, generous and true to the feeling of the moment.</p></article>
          <article><span>03</span><h3>Leave it better.</h3><p>Whether it is a small room or a festival stage, the aim is always to leave a little more warmth behind.</p></article>
        </Reveal>
        <Reveal><Link className="text-link" href="/live">See Elliot live <ArrowUpRight size={16}/></Link></Reveal>
      </section>
      <SiteFooter/>
    </main>
  );
}