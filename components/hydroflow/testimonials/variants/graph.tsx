"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";

export function GraphLayout({ items }: VariantProps) {
  const [active, setActive] = useState(0);
  const nodes = useMemo(() => items.slice(0, 6), [items]);

  const positions = [
    { x: 50, y: 12 },
    { x: 82, y: 32 },
    { x: 72, y: 68 },
    { x: 28, y: 68 },
    { x: 18, y: 32 },
    { x: 50, y: 48 },
  ];

  const edges: [number, number][] = [
    [0, 5],
    [1, 5],
    [2, 5],
    [3, 5],
    [4, 5],
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
  ];

  const current = nodes[active];

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_320px]" aria-label="Network graph testimonials">
      <figure className="relative aspect-[4/3] min-h-[280px] overflow-hidden rounded-2xl border border-[#111111] bg-[#E0E0E0]/60">
        <svg className="absolute inset-0 h-full w-full" aria-hidden>
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={`${positions[a].x}%`}
              y1={`${positions[a].y}%`}
              x2={`${positions[b].x}%`}
              y2={`${positions[b].y}%`}
              stroke="#999999"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}
        </svg>
        {nodes.map((t, i) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setActive(i)}
            style={{ left: `${positions[i].x}%`, top: `${positions[i].y}%` }}
            className={cn(
              "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-transform",
              active === i
                ? "scale-110 border-[var(--hydro-red)] ring-4 ring-[var(--hydro-red-ring)]"
                : "border-[#BBBBBB] opacity-80 hover:scale-105 hover:border-[var(--hydro-red)]",
            )}
            aria-label={t.name}
            aria-pressed={active === i}
          >
            <TestimonialAvatar testimonial={t} size="sm" />
          </button>
        ))}
      </figure>

      <motion.article
        key={current.name}
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        className={cn(CARD, "flex flex-col justify-between p-6")}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#888888]">
          Node // {String(active + 1).padStart(2, "0")}
        </p>
        <p className="my-5 font-sans text-sm leading-relaxed">&ldquo;{current.quote}&rdquo;</p>
        <footer>
          <p className="font-sans text-sm font-bold uppercase">{current.name}</p>
          <p className="mt-1 font-sans text-xs text-[#555555]">{current.role}</p>
        </footer>
      </motion.article>
    </section>
  );
}
