"use client";

import { cn } from "@/lib/utils";
import { TESTIMONIAL_LAYOUTS } from "./layout-config";
import type { TestimonialLayoutId } from "./types";

type LayoutSwitcherProps = {
  active: TestimonialLayoutId;
  onChange: (id: TestimonialLayoutId) => void;
};

export function TestimonialLayoutSwitcher({
  active,
  onChange,
}: LayoutSwitcherProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center justify-between gap-4 px-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#555555]">
          Layout preview
        </p>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#888888] sm:block">
          {TESTIMONIAL_LAYOUTS.find((l) => l.id === active)?.short}
        </p>
      </div>

      <div
        className="scrollbar-hide -mx-1 flex gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Testimonial layout variations"
      >
        {TESTIMONIAL_LAYOUTS.map((layout) => {
          const isActive = layout.id === active;
          return (
            <button
              key={layout.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`${layout.short} layout`}
              onClick={() => onChange(layout.id)}
              className={cn(
                "group relative flex min-w-[52px] shrink-0 flex-col items-center gap-1 rounded-xl px-3 py-2.5 transition-all duration-200",
                isActive
                  ? "hydro-btn-pill-active shadow-[0_8px_24px_var(--hydro-red-ring)]"
                  : "hydro-btn-pill",
              )}
            >
              <span
                className={cn(
                  "font-mono text-xs font-medium tracking-wider",
                  isActive ? "text-white" : "text-[#111111]",
                )}
              >
                {layout.label}
              </span>
              <span
                className={cn(
                  "max-w-[64px] truncate font-sans text-[9px] uppercase tracking-wide",
                  isActive ? "text-[#CCCCCC]" : "text-[#777777] group-hover:text-[#555555]",
                )}
              >
                {layout.short}
              </span>
              {isActive && (
                <span className="absolute -bottom-px left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[var(--hydro-red)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
