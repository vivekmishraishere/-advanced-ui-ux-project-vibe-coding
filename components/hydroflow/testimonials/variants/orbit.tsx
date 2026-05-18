"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { NavArrows } from "./nav-arrows";
import { CARD, type VariantProps } from "./types";

export function OrbitLayout({ items }: VariantProps) {
  const [index, setIndex] = useState(0);
  const orbitItems = useMemo(() => items.slice(0, 8), [items]);
  const active = orbitItems[index];
  const count = orbitItems.length;
  const radius = 42;

  return (
    <>
      <section
        className="relative mx-auto flex min-h-[380px] max-w-xl items-center justify-center md:min-h-[420px] md:max-w-2xl"
        aria-label="Orbital testimonial selector"
      >
        <ul className="absolute inset-0">
          {orbitItems.map((t, i) => {
            const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            const isActive = i === index;
            return (
              <li key={t.name}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300",
                    isActive ? "z-20 scale-110" : "z-10 scale-90 opacity-70 hover:opacity-100",
                  )}
                  aria-label={t.name}
                  aria-pressed={isActive}
                >
                  <TestimonialAvatar testimonial={t} size={isActive ? "md" : "sm"} />
                </button>
              </li>
            );
          })}
        </ul>

        <motion.article
          key={active.name}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            CARD,
            "relative z-30 mx-6 max-w-sm p-6 text-center shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:max-w-md md:p-8",
          )}
        >
          <p className="mb-5 font-sans text-sm leading-relaxed md:text-base">
            &ldquo;{active.quote}&rdquo;
          </p>
          <footer>
            <p className="font-sans text-xs font-bold uppercase md:text-sm">{active.name}</p>
            <p className="mt-1 font-sans text-[11px] text-[#555555]">{active.role}</p>
          </footer>
        </motion.article>
      </section>
      <NavArrows
        index={index}
        total={orbitItems.length}
        onPrev={() => setIndex((i) => Math.max(0, i - 1))}
        onNext={() => setIndex((i) => Math.min(orbitItems.length - 1, i + 1))}
      />
    </>
  );
}
