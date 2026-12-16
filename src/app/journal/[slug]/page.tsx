import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { journalEntries } from "@/data/journal";

type JournalStoryProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: JournalStoryProps) {
  const { slug } = await params;
  const entry = journalEntries.find((item) => item.slug === slug);

  if (!entry) {
    return { title: "Story not found — Elliot Wren" };
  }

  return {
    title: `${entry.title} — Journal — Elliot Wren`,
    description: entry.excerpt,
    openGraph: {
      title: `${entry.title} — Elliot Wren`,
      description: entry.excerpt,
      images: [
        {
          url: `https://images.unsplash.com/${entry.image}?auto=format&fit=crop&w=1600&q=90`,
          width: 1600,
          height: 1000,
          alt: entry.imageAlt
        }
      ]
    }
  };
}

export default async function JournalStoryPage({ params }: JournalStoryProps) {
  const { slug } = await params;
  const entryIndex = journalEntries.findIndex((item) => item.slug === slug);
  const entry = journalEntries[entryIndex];

  if (!entry) notFound();

  const related = journalEntries.filter((item) => item.slug !== entry.slug).slice(0, 2);

  return (
    <main id="main-content">
      <section className="story-hero">
        <Image
          src={`https://images.unsplash.com/${entry.image}?auto=format&fit=crop&w=2200&q=90`}
          alt={entry.imageAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className="inner-hero-shade"/>
        <SiteHeader/>
        <div className="story-hero-copy">
          <Link className="story-back-link" href="/journal"><ArrowLeft size={15}/> BACK TO JOURNAL</Link>
          <span className="eyebrow"><span className="eyebrow-line"/> {entry.category} · {entry.date}</span>
          <h1>{entry.title}</h1>
          <p>{entry.excerpt}</p>
        </div>
        <span className="inner-hero-index">{String(entryIndex + 1).padStart(2, "0")} — NOTES FROM THE ROAD</span>
      </section>

      <article className="story-article">
        <Reveal className="story-article-meta">
          <span>ELLIOT WREN</span>
          <span>{entry.readingTime}</span>
        </Reveal>
        <Reveal className="story-article-body">
          <p className="story-article-intro">{entry.excerpt}</p>
          {entry.paragraphs.slice(0, 2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <blockquote>{entry.pullQuote}</blockquote>
          {entry.paragraphs.slice(2).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="story-article-end"><span/> END OF NOTE <span/></div>
        </Reveal>
        <Reveal className="story-article-nav">
          <Link href="/journal"><ArrowLeft size={15}/> ALL JOURNAL NOTES</Link>
          <Link href="/book">SAY HELLO <ArrowUpRight size={15}/></Link>
        </Reveal>
      </article>

      <section className="related-stories section-pad">
        <Reveal className="section-heading">
          <div className="section-kicker">KEEP WANDERING</div>
          <p>A couple more<br/>things to read.</p>
        </Reveal>
        <Reveal className="related-stories-grid">
          {related.map((item) => (
            <Link href={`/journal/${item.slug}`} className="related-story-card" key={item.slug}>
              <div className="related-story-image">
                <Image src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85`} alt={item.imageAlt} fill sizes="(max-width: 700px) 100vw, 45vw"/>
              </div>
              <span>{item.category} · {item.date}</span>
              <h2>{item.title}</h2>
              <p>{item.excerpt}</p>
              <span className="related-story-link">READ THE NOTE <ArrowUpRight size={16}/></span>
            </Link>
          ))}
        </Reveal>
      </section>
      <SiteFooter/>
    </main>
  );
}