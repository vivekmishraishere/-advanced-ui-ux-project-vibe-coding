"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";

export function AccordionLayout({ items }: VariantProps) {
  const [open, setOpen] = useState(0);

  return (
    <ul className="flex flex-col gap-2" aria-label="Accordion testimonials">
      {items.map((t, i) => {
        const isOpen = open === i;
        return (
          <li key={t.name}>
            <article className={cn(CARD, "overflow-hidden")}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-[var(--hydro-red-muted)]"
                aria-expanded={isOpen}
              >
                <TestimonialAvatar testimonial={t} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block font-sans text-sm font-bold uppercase">{t.name}</span>
                  <span className="block font-sans text-[11px] text-[#555555]">{t.role}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#111111] transition-transform duration-300",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.section
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden border-t border-[#CCCCCC]"
                  >
                    <p className="px-5 py-4 font-sans text-sm leading-relaxed text-[#333333]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </motion.section>
                )}
              </AnimatePresence>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
