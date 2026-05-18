"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { NavArrows } from "./nav-arrows";
import { CARD, type VariantProps } from "./types";

export function CarouselLayout({ items }: VariantProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(next, items.length - 1));
      const card = track.querySelectorAll<HTMLElement>("[data-card]")[clamped];
      if (!card) return;
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
      setIndex(clamped);
    },
    [items.length],
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const scrollPos = track.scrollLeft + 8;
    const cards = track.querySelectorAll<HTMLElement>("[data-card]");
    let closest = 0;
    cards.forEach((card, i) => {
      if (card.offsetLeft <= scrollPos) closest = i;
    });
    setIndex(closest);
  }, []);

  return (
    <>
      <section
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide snap-x snap-mandatory"
        aria-label="Testimonial carousel"
      >
        {items.map((t) => (
          <article
            key={t.name}
            data-card
            className={cn(CARD, "w-[min(85vw,300px)] shrink-0 snap-start p-6 md:w-[300px]")}
          >
            <header className="mb-5 flex justify-center">
              <TestimonialAvatar testimonial={t} />
            </header>
            <p className="mb-6 font-sans text-sm leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            <footer>
              <p className="font-sans text-sm font-bold uppercase tracking-wide">{t.name}</p>
              <p className="mt-1 font-sans text-xs text-[#555555]">{t.role}</p>
            </footer>
          </article>
        ))}
      </section>
      <NavArrows
        index={index}
        total={items.length}
        onPrev={() => scrollToIndex(index - 1)}
        onNext={() => scrollToIndex(index + 1)}
      />
    </>
  );
}
