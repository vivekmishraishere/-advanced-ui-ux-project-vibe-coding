"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TestimonialAvatar } from "../shared";
import { CARD, type VariantProps } from "./types";

export function StackLayout({ items }: VariantProps) {
  return (
    <ul className="flex max-h-[520px] flex-col gap-3 overflow-y-auto pr-1 scrollbar-hide">
      {items.map((t, i) => (
        <motion.li
          key={t.name}
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ delay: i * 0.06, duration: 0.5 }}
        >
          <article className={cn(CARD, "flex gap-5 p-5 md:p-6")}>
            <TestimonialAvatar testimonial={t} size="md" />
            <section className="min-w-0 flex-1">
              <p className="mb-3 font-sans text-sm leading-relaxed md:text-base">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="font-sans text-xs font-bold uppercase tracking-wide md:text-sm">
                {t.name}
              </p>
              <p className="mt-0.5 font-sans text-[11px] text-[#555555]">{t.role}</p>
            </section>
            <span className="hidden font-mono text-[10px] text-[#AAAAAA] md:block">
              {String(i + 1).padStart(2, "0")}
            </span>
          </article>
        </motion.li>
      ))}
    </ul>
  );
}
