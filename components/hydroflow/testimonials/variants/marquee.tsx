"use client";

import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";
import { cn } from "@/lib/utils";

function MarqueeRow({ items, reverse }: { items: VariantProps["items"]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <ul
      className={cn(
        "flex w-max gap-4",
        reverse ? "hydro-marquee-reverse" : "hydro-marquee",
      )}
    >
      {doubled.map((t, i) => (
        <li key={`${t.name}-${i}`}>
          <article className={cn(CARD, "flex w-[280px] shrink-0 items-center gap-4 p-4 md:w-[320px]")}>
            <TestimonialAvatar testimonial={t} size="sm" />
            <section className="min-w-0">
              <p className="line-clamp-3 font-sans text-xs leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-2 font-sans text-[10px] font-bold uppercase">{t.name}</p>
            </section>
          </article>
        </li>
      ))}
    </ul>
  );
}

export function MarqueeLayout({ items }: VariantProps) {
  return (
    <section className="space-y-4 overflow-hidden py-2" aria-label="Scrolling testimonial marquee">
      <MarqueeRow items={items} />
      <MarqueeRow items={[...items].reverse()} reverse />
    </section>
  );
}
