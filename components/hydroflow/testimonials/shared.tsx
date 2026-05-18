"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Testimonial } from "./types";

const SIZE_CLASS = {
  sm: "h-10 w-10",
  md: "h-16 w-16",
  lg: "h-24 w-24",
  xl: "h-32 w-32 md:h-40 md:w-40",
} as const;

export function TestimonialAvatar({
  testimonial,
  size = "md",
  className,
}: {
  testimonial: Testimonial;
  size?: keyof typeof SIZE_CLASS;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border border-[#111111] bg-[#E8E8E8]",
        SIZE_CLASS[size],
        className,
      )}
    >
      <Image
        src={testimonial.image}
        alt={testimonial.name}
        width={160}
        height={160}
        className="h-full w-full object-cover grayscale"
      />
    </div>
  );
}
