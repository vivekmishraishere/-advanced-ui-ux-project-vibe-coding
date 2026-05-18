"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { NavArrows } from "./nav-arrows";
import type { VariantProps } from "./types";

export function FocusLayout({ items }: VariantProps) {
  const [index, setIndex] = useState(0);
  const t = items[index];

  return (
    <>
      <section className="relative min-h-[420px] overflow-hidden rounded-3xl border border-[#111111] md:min-h-[480px]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={t.image}
              alt=""
              fill
              className="object-cover object-top grayscale"
              sizes="(max-width: 768px) 100vw, 1200px"
              priority
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#111111]/92 via-[#111111]/55 to-[#111111]/25" />
          </motion.figure>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={`${t.name}-copy`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="relative z-10 flex min-h-[420px] flex-col justify-end p-8 md:min-h-[480px] md:p-12"
          >
            <p className="max-w-2xl font-sans text-lg leading-relaxed text-[#F5F5F5] md:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-8">
              <cite className="not-italic">
                <p className="font-can text-xl uppercase tracking-wide text-white md:text-2xl">
                  {t.name}
                </p>
                <p className="mt-1 font-sans text-sm text-[#CCCCCC]">{t.role}</p>
              </cite>
            </footer>
          </motion.blockquote>
        </AnimatePresence>

        <ul className="absolute right-6 top-6 z-20 flex gap-1.5">
          {items.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-8 bg-[var(--hydro-red)]" : "w-1.5 bg-white/40 hover:bg-white/70",
                )}
                aria-label={`Show ${item.name}`}
              />
            </li>
          ))}
        </ul>
      </section>
      <NavArrows
        index={index}
        total={items.length}
        onPrev={() => setIndex((i) => Math.max(0, i - 1))}
        onNext={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
      />
    </>
  );
}
