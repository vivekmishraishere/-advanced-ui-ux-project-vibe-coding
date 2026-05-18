"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { VariantProps } from "./types";

function TypeLine({ text, delay }: { text: string; delay: number }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    let i = 0;
    let tick: number | undefined;
    const start = window.setTimeout(() => {
      tick = window.setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length && tick) window.clearInterval(tick);
      }, 12);
    }, delay);
    return () => {
      window.clearTimeout(start);
      if (tick) window.clearInterval(tick);
    };
  }, [text, delay]);

  return <p className="font-mono text-xs leading-relaxed text-[#E8E8E8] md:text-sm">{shown}</p>;
}

export function TerminalLayout({ items }: VariantProps) {
  const [index, setIndex] = useState(0);
  const t = items[index];

  return (
    <section aria-label="Terminal testimonials">
      <article className="overflow-hidden rounded-2xl border border-[#111111] bg-[#1A1A1A] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <header className="flex items-center gap-2 border-b border-[#333333] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#888888]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#AAAAAA]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CCCCCC]" />
          <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-[#777777]">
            hydro@hood — testimonials.sh
          </span>
        </header>
        <section className="space-y-4 p-5 md:p-6">
          <p className="font-mono text-[10px] text-[#666666]">
            $ fetch --profile &quot;{t.name.toLowerCase().replace(/\s+/g, "-")}&quot;
          </p>
          <TypeLine key={`${t.name}-quote`} text={`> "${t.quote}"`} delay={200} />
          <motion.p
            key={`${t.name}-meta`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="font-mono text-[11px] text-[#AAAAAA]"
          >
            author: {t.name} | role: {t.role}
          </motion.p>
          <p className="font-mono text-[10px] text-[#555555]">
            <span className="hydro-accent-text">▸</span> scan complete — 8 voices indexed
          </p>
        </section>
      </article>

      <nav className="mt-4 flex flex-wrap gap-2" aria-label="Select testimonial">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setIndex(i)}
            className={cn(
              "rounded-lg border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
              i === index
                ? "hydro-btn-pill-active border"
                : "hydro-btn-pill text-[#555555]",
            )}
          >
            {item.name.split(" ")[0]}
          </button>
        ))}
      </nav>
    </section>
  );
}
