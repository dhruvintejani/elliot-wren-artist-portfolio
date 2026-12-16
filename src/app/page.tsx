"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Instagram, Menu, Play, X } from "lucide-react";
import { useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } }
  };

  return (
    <main>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Elliot Wren home">EW<span>.</span></Link>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <Link href="/about" onClick={() => setMenuOpen(false)}>The story</Link>
          <Link href="/music" onClick={() => setMenuOpen(false)}>Music</Link>
          <Link href="/live" onClick={() => setMenuOpen(false)}>Live</Link>
          <Link href="/journal" onClick={() => setMenuOpen(false)}>Journal</Link>
          <Link href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link>
        </nav>
        <Link className="header-cta" href="/book">Let’s talk <ArrowUpRight size={15}/></Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      <section className="hero" aria-label="Elliot Wren introduction">
        <div className="hero-image">
          <Image
            src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2400&q=90"
            alt="A live audience illuminated by concert lights"
            fill priority sizes="100vw"
            className="hero-photo"
          />
        </div>
        <div className="hero-shade"/>
        <div className="hero-topline"><span>INDEPENDENT ARTIST · LONDON / EVERYWHERE</span><span>EST. IN SOUND & SOUL</span></div>
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={reveal}>
          <p className="eyebrow"><span className="eyebrow-line"/> SINGER · PERFORMER · STORYTELLER</p>
          <h1>Elliot<br/><em>Wren.</em></h1>
          <div className="hero-bottom">
            <p>Some songs find their way<br/>to places words cannot.</p>
            <a className="round-play" href="#music" aria-label="Explore the music"><Play size={17} fill="currentColor"/></a>
            <span className="hero-index">01 — 04</span>
          </div>
        </motion.div>
        <a className="scroll-cue" href="#story"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro section-pad" id="story">
        <motion.div className="section-kicker" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>01 / A LITTLE ABOUT ME</motion.div>
        <div className="intro-grid">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>A life lived<br/>between <em>notes.</em></motion.h2>
          <motion.div className="intro-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <p className="lead">I make music for the in-between moments — the late-night drives, the rooms full of strangers, the seconds that somehow become memories.</p>
            <p>From intimate acoustic sets to festival stages, every performance begins with the same belief: music is a place we can meet, wherever we come from.</p>
            <a className="text-link" href="#contact">A little more about Elliot <ArrowUpRight size={16}/></a>
          </motion.div>
        </div>
      </section>

      <section className="music section-pad" id="music">
        <div className="section-heading">
          <div className="section-kicker">02 / THE SOUND</div>
          <p>New music, old feelings.<br/>Always something honest.</p>
        </div>
        <div className="music-feature">
          <div className="music-art">
            <Image src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=85" alt="Singer performing into a microphone" fill sizes="(max-width: 760px) 100vw, 55vw"/>
            <span className="art-label">LATEST RELEASE · 2026</span>
          </div>
          <div className="music-info">
            <span className="tiny-label">A NEW CHAPTER</span>
            <h3>Where the<br/><em>light gets in</em></h3>
            <p>A collection of songs about finding your way back — to a place, a person, or a version of yourself you thought you had lost.</p>
            <a className="circle-link" href="#contact"><ArrowUpRight size={22}/></a>
            <span className="track-meta">SINGLE / 04:12 / 2026</span>
          </div>
        </div>
      </section>

      <section className="live" id="live">
        <div className="live-image">
          <Image src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=2000&q=90" alt="Atmospheric live concert stage" fill sizes="100vw"/>
        </div>
        <div className="live-overlay"/>
        <motion.div className="live-content" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
          <span className="eyebrow"><span className="eyebrow-line"/> THE LIVE EXPERIENCE</span>
          <h2>More than<br/>a <em>setlist.</em></h2>
          <p>Every room has a rhythm. Every crowd has a story. I want to find both.</p>
          <a className="light-link" href="#contact">Bring the music to you <ArrowUpRight size={17}/></a>
        </motion.div>
        <span className="live-caption">ON STAGE · IN THE MOMENT · WITH YOU</span>
      </section>

      <section className="journal section-pad" id="journal">
        <div className="section-heading">
          <div className="section-kicker">03 / NOTES FROM THE ROAD</div>
          <a className="text-link" href="#contact">All stories <ArrowUpRight size={16}/></a>
        </div>
        <div className="journal-grid">
          <article className="journal-card">
            <div className="journal-image"><Image src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85" alt="Open road through a quiet landscape" fill sizes="(max-width: 760px) 100vw, 33vw"/></div>
            <span>FIELD NOTES · 06.18.26</span><h3>The long way<br/>home.</h3><a href="#contact" aria-label="Read The long way home"><ArrowUpRight/></a>
          </article>
          <article className="journal-card">
            <div className="journal-image"><Image src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85" alt="A musician sharing a song on stage" fill sizes="(max-width: 760px) 100vw, 33vw"/></div>
            <span>ON MUSIC · 05.02.26</span><h3>Why the room<br/>matters.</h3><a href="#contact" aria-label="Read Why the room matters"><ArrowUpRight/></a>
          </article>
          <article className="journal-card">
            <div className="journal-image"><Image src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85" alt="Crowd at a music festival" fill sizes="(max-width: 760px) 100vw, 33vw"/></div>
            <span>ON THE ROAD · 03.21.26</span><h3>A thousand<br/>voices.</h3><a href="#contact" aria-label="Read A thousand voices"><ArrowUpRight/></a>
          </article>
        </div>
      </section>

      <footer className="footer section-pad" id="contact">
        <div className="section-kicker">04 / LET’S MAKE A MOMENT</div>
        <div className="footer-main"><h2>Have a good<br/><em>feeling?</em></h2><a className="contact-orb" href="mailto:hello@elliotwrenmusic.com">LET’S TALK <ArrowUpRight size={18}/></a></div>
        <div className="footer-bottom"><Link href="/" className="wordmark">EW<span>.</span></Link><span>INDEPENDENTLY MADE · EVERYWHERE PLAYED</span><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={13}/></a><span>© 2026 ELLIOT WREN</span></div>
      </footer>
    </main>
  );
}