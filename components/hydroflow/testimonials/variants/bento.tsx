"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";

const SPANS = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1 md:row-span-2",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-1",
];

export function BentoLayout({ items }: VariantProps) {
  return (
    <section
      className="grid auto-rows-[minmax(140px,auto)] grid-cols-1 gap-3 md:grid-cols-4"
      aria-label="Bento testimonial grid"
    >
      {items.slice(0, 8).map((t, i) => (
        <motion.article
          key={t.name}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: i * 0.04, duration: 0.45 }}
          className={cn(CARD, "flex flex-col justify-between p-5", SPANS[i])}
        >
          <header className="flex items-start justify-between gap-3">
            <TestimonialAvatar testimonial={t} size={i === 0 ? "lg" : "sm"} />
            <span className="font-mono text-[10px] text-[#888888]">
              {String(i + 1).padStart(2, "0")}
            </span>
          </header>
          <p
            className={cn(
              "mt-4 font-sans leading-relaxed text-[#333333]",
              i === 0 ? "text-sm md:text-base" : "line-clamp-4 text-xs",
            )}
          >
            &ldquo;{t.quote}&rdquo;
          </p>
          <footer className="mt-4 border-t border-[#CCCCCC] pt-3">
            <p className="font-sans text-xs font-bold uppercase">{t.name}</p>
            <p className="font-sans text-[10px] text-[#555555]">{t.role}</p>
          </footer>
        </motion.article>
      ))}
    </section>
  );
}
