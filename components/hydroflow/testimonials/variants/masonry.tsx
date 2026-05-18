"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";

export function MasonryLayout({ items }: VariantProps) {
  const columns: (typeof items)[] = [[], [], []];
  items.forEach((t, i) => columns[i % 3].push(t));

  return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Masonry testimonials">
      {columns.map((col, colIdx) => (
        <ul key={colIdx} className="flex flex-col gap-3">
          {col.map((t, i) => (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (colIdx + i) * 0.07 }}
            >
              <article
                className={cn(
                  CARD,
                  "p-5",
                  i % 2 === 0 ? "min-h-[200px]" : "min-h-[260px]",
                )}
              >
                <TestimonialAvatar testimonial={t} size="sm" />
                <p className="mt-4 font-sans text-xs leading-relaxed text-[#333333] md:text-sm">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4">
                  <p className="font-sans text-[11px] font-bold uppercase">{t.name}</p>
                  <p className="font-sans text-[10px] text-[#555555]">{t.role}</p>
                </footer>
              </article>
            </motion.li>
          ))}
        </ul>
      ))}
    </section>
  );
}
