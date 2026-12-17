"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";

const photographs = [
  { id: 1, category: "On stage", title: "Under the lights", image: "photo-1501386761578-eac5c94b800a" },
  { id: 2, category: "On stage", title: "The room comes alive", image: "photo-1459749411175-04bf5292ceea" },
  { id: 3, category: "Backstage", title: "Before the first note", image: "photo-1506157786151-b8491531f063" },
  { id: 4, category: "On stage", title: "A thousand voices", image: "photo-1470229722913-7c0e2dbbafd3" },
  { id: 5, category: "Portraits", title: "Between the songs", image: "photo-1500648767791-00dcc994a43e" },
  { id: 6, category: "Backstage", title: "The quiet in between", image: "photo-1516280440614-37939bbacd81" },
  { id: 7, category: "On stage", title: "A night to remember", image: "photo-1501612780327-45045538702b" },
  { id: 8, category: "Portraits", title: "A little more Elliot", image: "photo-1506794778202-cad84cf45f1d" },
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
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        setActive((current) => {
          if (!current) return current;
          const currentIndex = photographs.findIndex((photo) => photo.id === current.id);
          const nextIndex = (currentIndex + direction + photographs.length) % photographs.length;
          return photographs[nextIndex];
        });
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLButtonElement>('button:not([disabled])')
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  function movePhoto(direction: number) {
    setActive((current) => {
      if (!current) return current;
      const currentIndex = photographs.findIndex((photo) => photo.id === current.id);
      const nextIndex = (currentIndex + direction + photographs.length) % photographs.length;
      return photographs[nextIndex];
    });
  }

  return (
    <div className="gallery-experience">
      <div className="gallery-filters" role="group" aria-label="Filter photographs">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "gallery-filter active" : "gallery-filter"}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="gallery-masonry">
        {filtered.map((photo, index) => (
          <button
            type="button"
            className={`gallery-tile gallery-tile-${index % 3}`}
            key={photo.id}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActive(photo);
            }}
            aria-label={`View ${photo.title}`}
          >
            <Image
              src={`https://images.unsplash.com/${photo.image}?auto=format&fit=crop&w=1200&q=88`}
              alt={photo.title}
              fill
              sizes="(max-width: 700px) 100vw, 33vw"
            />
            <span className="gallery-tile-meta">
              <span>{photo.category} / {photo.title}</span>
              <ArrowUpRight size={17}/>
            </span>
          </button>
        ))}
      </div>
      {active && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-dialog-title"
          ref={dialogRef}
          onClick={() => setActive(null)}
        >
          <button
            ref={closeButtonRef}
            className="gallery-close"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActive(null);
            }}
            aria-label="Close image"
          >
            <X/>
          </button>
          <button
            className="gallery-navigation gallery-previous"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              movePhoto(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft/>
          </button>
          <div className="gallery-lightbox-image" onClick={(event) => event.stopPropagation()}>
            <Image
              src={`https://images.unsplash.com/${active.image}?auto=format&fit=crop&w=2200&q=90`}
              alt={active.title}
              fill
              sizes="(max-width: 700px) 100vw, 90vw"
              priority
            />
          </div>
          <div className="gallery-lightbox-caption">
            <span>{active.category}</span>
            <strong id="gallery-dialog-title">{active.title}</strong>
          </div>
          <button
            className="gallery-navigation gallery-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              movePhoto(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight/>
          </button>
        </div>
      )}
    </div>
  );
}
