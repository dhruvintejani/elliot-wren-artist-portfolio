import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PerformanceGallery } from "@/components/performance-gallery";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Gallery — Elliot Wren",
  description: "Moments from the stage, the road and everything in between."
};

export default function GalleryPage() {
  return (
    <main id="main-content">
      <section className="inner-hero gallery-hero">
        <Image src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2200&q=90" alt="Live music crowd beneath festival lights" fill priority sizes="100vw"/>
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="inner-hero-copy">
          <span className="eyebrow"><span className="eyebrow-line"/> A LIFE IN MOMENTS</span>
          <h1>Seen<br/><em>and felt.</em></h1>
          <p>Small frames from a life that rarely stands still.</p>
        </div>
        <span className="inner-hero-index">05 — THE GALLERY</span>
      </section>
      <section className="gallery-page-section section-pad">
        <div className="section-heading">
          <div className="section-kicker">ON STAGE · BACKSTAGE · ON THE ROAD</div>
          <p>Every photograph<br/>holds a little sound.</p>
        </div>
        <Reveal><PerformanceGallery/></Reveal>
      </section>
      <SiteFooter/>
    </main>
  );
}