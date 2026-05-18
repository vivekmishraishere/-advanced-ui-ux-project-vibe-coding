"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FAQ_ITEMS } from "./data";
import { GridBackground } from "./grid-background";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <GridBackground
      id="faq"
      className="border-t border-[#DDDDDD] px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-[800px]">
        <h2 className="mb-12 text-center font-can text-3xl leading-[0.92] text-[#111111] md:text-5xl">
          FREQUENTLY ASKED
          <br />
          QUESTIONS
        </h2>

        <ul className="flex flex-col gap-3 md:gap-4">
          {FAQ_ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <li
                key={item.question}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-[#F5F5F5] transition-colors",
                  open ? "border-[var(--hydro-red)]" : "border-[#111111]",
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className={cn(
                    "flex w-full gap-4 px-5 py-5 text-left md:px-6 md:py-6",
                    open ? "items-start" : "items-center",
                  )}
                  aria-expanded={open}
                >
                  <span className="min-w-0 flex-1 font-can text-sm uppercase leading-snug tracking-wide text-[#111111] md:text-base">
                    {item.question}
                  </span>
                  <span
                    className="hydro-faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    aria-hidden
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 font-sans text-sm leading-relaxed text-[#111111] md:px-6 md:pb-6 md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </GridBackground>
  );
}
