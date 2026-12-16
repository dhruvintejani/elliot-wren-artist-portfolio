import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Bookings & Enquiries — Elliot Wren",
  description: "Get in touch with Elliot Wren about live performances, collaborations and bookings."
};

export default function BookPage() {
  return (
    <main>
      <section className="inner-hero book-hero">
        <Image src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2200&q=90" alt="Concert stage waiting for the next performance" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> BOOKINGS & ENQUIRIES</span>
          <h1>Let’s make<br/><em>a moment.</em></h1>
          <p>Tell us what you have in mind. We’ll take it from there.</p>
        </div>
        <span className="inner-hero-index">05 — GET IN TOUCH</span>
      </section>
      <section className="booking-section section-pad">
        <div className="booking-intro">
          <div className="section-kicker">START A CONVERSATION</div>
          <h2>Good things<br/>start with <em>hello.</em></h2>
          <p>For live performances, private events, collaborations, press and everything in between, send a note with a few details. The team will get back to you.</p>
          <a className="booking-email" href="mailto:hello@elliotwrenmusic.com"><Mail size={18}/> hello@elliotwrenmusic.com <ArrowUpRight size={16}/></a>
          <div className="booking-location"><MapPin size={16}/> Based in London · Available worldwide</div>
        </div>
        <div className="booking-card">
          <span className="tiny-label">A FEW DETAILS HELP</span>
          <h3>What are you<br/><em>planning?</em></h3>
          <p>Share your event date, location, format and a little about the occasion in your email.</p>
          <a className="booking-button" href="mailto:hello@elliotwrenmusic.com?subject=Performance%20Enquiry&body=Hello%20Elliot%20team%2C%0A%0AI'd%20love%20to%20enquire%20about%20a%20performance.%0A%0AEvent%20type%3A%0ADate%3A%0ALocation%3A%0AAudience%20size%3A%0APerformance%20format%3A%0A%0AAdditional%20details%3A%0A">MAKE AN ENQUIRY <ArrowUpRight size={17}/></a>
        </div>
      </section>
      <section className="booking-image"><Image src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=2000&q=90" alt="A crowd sharing a live music moment" fill sizes="100vw"/><span>HOPE TO SEE YOU OUT THERE.</span></section>
      <SiteFooter/>
    </main>
  );
}