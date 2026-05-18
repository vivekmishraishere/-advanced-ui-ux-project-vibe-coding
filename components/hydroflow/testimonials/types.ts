import type { TESTIMONIALS } from "../data";

export type Testimonial = (typeof TESTIMONIALS)[number];

export type TestimonialLayoutId =
  | "carousel"
  | "bento"
  | "stack"
  | "perspective"
  | "masonry"
  | "focus"
  | "graph"
  | "marquee"
  | "accordion"
  | "terminal"
  | "split"
  | "orbit";

export type TestimonialLayoutConfig = {
  id: TestimonialLayoutId;
  label: string;
  short: string;
};
