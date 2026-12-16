import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Bookings & Enquiries — Elliot Wren",
  description: "Get in touch with Elliot Wren about live performances, collaborations and bookings."
};

export default function BookPage() {
  return (
    <main id="main-content">
      <section className="inner-hero book-hero">
        <Image src="https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2200&q=90" alt="Concert stage waiting for the next performance" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> BOOKINGS & ENQUIRIES</span>
          <h1>Let’s make<br/><em>a moment.</em></h1>
          <p>Tell us what you have in mind. We’ll take it from there.</p>
        </div>
        <span className="inner-hero-index">06 — GET IN TOUCH</span>
      </section>
      <section className="booking-section section-pad">
        <Reveal className="booking-intro">
          <div className="section-kicker">START A CONVERSATION</div>
          <h2>Good things<br/>start with <em>hello.</em></h2>
          <p>For live performances, private events, collaborations, press and everything in between, send a note with a few details. The team will get back to you.</p>
          <a className="booking-email" href="mailto:hello@elliotwrenmusic.com"><Mail size={18}/> hello@elliotwrenmusic.com <ArrowUpRight size={16}/></a>
          <div className="booking-location"><MapPin size={16}/> Based in London · Available worldwide</div>
        </Reveal>
        <Reveal><BookingForm/></Reveal>
      </section>
      <Reveal className="booking-image"><Image src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=2000&q=90" alt="A crowd sharing a live music moment" fill sizes="100vw"/><span>HOPE TO SEE YOU OUT THERE.</span></section>
      <SiteFooter/>
    </main>
  );
}