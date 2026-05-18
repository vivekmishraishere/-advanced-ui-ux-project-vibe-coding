"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { NavArrows } from "./nav-arrows";
import { CARD, type VariantProps } from "./types";

export function PerspectiveLayout({ items }: VariantProps) {
  const [index, setIndex] = useState(0);

  return (
    <>
      <section
        className="relative mx-auto flex h-[340px] max-w-lg items-center justify-center [perspective:1200px] md:h-[380px] md:max-w-2xl"
        aria-label="3D testimonial carousel"
      >
        {items.map((t, i) => {
          const offset = i - index;
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          return (
            <motion.article
              key={t.name}
              animate={{
                x: offset * 120,
                z: -abs * 80,
                rotateY: offset * -18,
                scale: 1 - abs * 0.12,
                opacity: abs === 0 ? 1 : 0.45 - abs * 0.1,
                zIndex: 10 - abs,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className={cn(
                CARD,
                "absolute w-[min(88vw,320px)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]",
                "[transform-style:preserve-3d]",
              )}
              style={{ pointerEvents: abs === 0 ? "auto" : "none" }}
            >
              <header className="mb-4 flex justify-center">
                <TestimonialAvatar testimonial={t} />
              </header>
              <p className="mb-5 line-clamp-5 text-center font-sans text-sm leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="text-center">
                <p className="font-sans text-xs font-bold uppercase">{t.name}</p>
                <p className="mt-1 font-sans text-[10px] text-[#555555]">{t.role}</p>
              </footer>
            </motion.article>
          );
        })}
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
