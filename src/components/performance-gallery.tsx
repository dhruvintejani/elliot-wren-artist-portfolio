"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const photographs = [
  { id: 1, category: "On stage", title: "Under the lights", image: "photo-1501386761578-eac5c94b800a" },
  { id: 2, category: "On stage", title: "The room comes alive", image: "photo-1459749411175-04bf5292ceea" },
  { id: 3, category: "Backstage", title: "Before the first note", image: "photo-1506157786151-b8491531f063" },
  { id: 4, category: "On stage", title: "A thousand voices", image: "photo-1470229722913-7c0e2dbbafd3" },
  { id: 5, category: "Portraits", title: "Between the songs", image: "photo-1500648767791-00dcc994a43e" },
  { id: 6, category: "Backstage", title: "The quiet in between", image: "photo-1516280440614-37939bbacd81" },
  { id: 7, category: "On stage", title: "A night to remember", image: "photo-1501612780327-45045538702b" },
  { id: 8, category: "Portraits", title: "A little more Elliot", image: "photo-1534528741775-53994a69daeb" },
  { id: 9, category: "Backstage", title: "Road notes", image: "photo-1500530855697-b586d89ba3ee" }
];

const categories = ["All", "On stage", "Backstage", "Portraits"];

export function PerformanceGallery() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<(typeof photographs)[number] | null>(null);
  const filtered = useMemo(
    () => category === "All" ? photographs : photographs.filter((photo) => photo.category === category),
    [category]
  );

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const currentIndex = photographs.findIndex((photo) => photo.id === active.id);
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentIndex + direction + photographs.length) % photographs.length;
        setActive(photographs[nextIndex]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  return (
    <div className="gallery-experience">
      <div className="gallery-filters" role="group" aria-label="Filter photographs">
        {categories.map((item) => (
          <button key={item} type="button" className={category === item ? "gallery-filter active" : "gallery-filter"} onClick={() => setCategory(item)} aria-pressed={category === item}>
            {item}
          </button>
        ))}
      </div>
      <div className="gallery-masonry">
        {filtered.map((photo, index) => (
          <button type="button" className={`gallery-tile gallery-tile-${index % 3}`} key={photo.id} onClick={() => setActive(photo)} aria-label={`View ${photo.title}`}>
            <Image src={`https://images.unsplash.com/${photo.image}?auto=format&fit=crop&w=1200&q=88`} alt={photo.title} fill sizes="(max-width: 700px) 100vw, 33vw"/>
            <span className="gallery-tile-meta"><span>{photo.category} / {photo.title}</span><ArrowUpRight size={17}/></span>
          </button>
        ))}
      </div>
      {active && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <button className="gallery-close" type="button" onClick={() => setActive(null)} aria-label="Close image"><X/></button>
          <div className="gallery-lightbox-image" onClick={(event) => event.stopPropagation()}>
            <Image src={`https://images.unsplash.com/${active.image}?auto=format&fit=crop&w=2200&q=90`} alt={active.title} fill sizes="90vw"/>
            <div className="gallery-lightbox-caption"><span>{active.category}</span><strong>{active.title}</strong></div>
          </div>
        </div>
      )}
    </div>
  );
}