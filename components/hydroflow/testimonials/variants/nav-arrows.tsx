"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function NavArrows({
  index,
  total,
  onPrev,
  onNext,
}: {
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <nav className="mt-8 flex justify-center gap-3" aria-label="Testimonial navigation">
      <button
        type="button"
        onClick={onPrev}
        disabled={index === 0}
        className={cn(
          "hydro-nav-arrow-prev flex h-9 w-9 items-center justify-center rounded-full transition-colors",
          "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#e8e8e8] disabled:hover:text-[#111111]",
        )}
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={index >= total - 1}
        className={cn(
          "hydro-nav-arrow-next flex h-9 w-9 items-center justify-center rounded-full transition-colors",
          "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[var(--hydro-red)]",
        )}
        aria-label="Next testimonial"
      >
        <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
      </button>
    </nav>
  );
}
