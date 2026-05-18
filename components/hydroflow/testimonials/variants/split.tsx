"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CARD, type VariantProps } from "./types";

export function SplitLayout({ items }: VariantProps) {
  return (
    <ul className="flex flex-col gap-8" aria-label="Split screen testimonials">
      {items.slice(0, 6).map((t, i) => {
        const imageRight = i % 2 === 1;
        return (
          <motion.li
            key={t.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
          >
            <article
              className={cn(
                CARD,
                "grid overflow-hidden md:grid-cols-2",
                imageRight && "md:[direction:rtl] md:*:[direction:ltr]",
              )}
            >
              <figure className="relative min-h-[220px] bg-[#DDDDDD] md:min-h-[280px]">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  className="object-cover object-top grayscale"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </figure>
              <section className="flex flex-col justify-center p-8 md:p-10">
                <span className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#888888]">
                  Voice {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-sans text-sm leading-relaxed md:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#CCCCCC] pt-4">
                  <p className="font-sans text-sm font-bold uppercase">{t.name}</p>
                  <p className="mt-1 font-sans text-xs text-[#555555]">{t.role}</p>
                </footer>
              </section>
            </article>
          </motion.li>
        );
      })}
    </ul>
  );
}
