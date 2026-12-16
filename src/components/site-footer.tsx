"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "The story" },
  { href: "/music", label: "Music" },
  { href: "/live", label: "Live" },
  { href: "/journal", label: "Journal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/book", label: "Bookings" }
];

export function SiteFooter() {
  return (
    <footer className="footer section-pad" id="contact">
      <div className="section-kicker">LET’S MAKE A MOMENT</div>
      <div className="footer-main">
        <h2>Have a good<br/><em>feeling?</em></h2>
        <Link className="contact-orb" href="/book">LET’S TALK <ArrowUpRight size={18}/></Link>
      </div>
      <div className="footer-links-row">
        <Link href="/" className="wordmark">EW<span>.</span></Link>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>INDEPENDENTLY MADE · EVERYWHERE PLAYED</span>
        <a href="mailto:hello@elliotwrenmusic.com">GET IN TOUCH <ArrowUpRight size={13}/></a>
        <span>© {new Date().getFullYear()} ELLIOT WREN</span>
      </div>
    </footer>
  );
}