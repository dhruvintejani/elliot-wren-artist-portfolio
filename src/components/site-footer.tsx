import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer section-pad" id="contact">
      <div className="section-kicker">LET’S MAKE A MOMENT</div>
      <div className="footer-main">
        <h2>Have a good<br/><em>feeling?</em></h2>
        <Link className="contact-orb" href="/book">LET’S TALK <ArrowUpRight size={18}/></Link>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="wordmark">EW<span>.</span></Link>
        <span>INDEPENDENTLY MADE · EVERYWHERE PLAYED</span>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={13}/></a>
        <span>© {new Date().getFullYear()} ELLIOT WREN</span>
      </div>
    </footer>
  );
}