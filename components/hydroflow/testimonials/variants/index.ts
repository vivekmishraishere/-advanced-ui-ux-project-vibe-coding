import type { ComponentType } from "react";
import type { TestimonialLayoutId } from "../types";
import { AccordionLayout } from "./accordion";
import { BentoLayout } from "./bento";
import { CarouselLayout } from "./carousel";
import { FocusLayout } from "./focus";
import { GraphLayout } from "./graph";
import { MarqueeLayout } from "./marquee";
import { MasonryLayout } from "./masonry";
import { OrbitLayout } from "./orbit";
import { PerspectiveLayout } from "./perspective";
import { SplitLayout } from "./split";
import { StackLayout } from "./stack";
import { TerminalLayout } from "./terminal";
import type { VariantProps } from "./types";

export const TESTIMONIAL_LAYOUT_COMPONENTS: Record<
  TestimonialLayoutId,
  ComponentType<VariantProps>
> = {
  carousel: CarouselLayout,
  bento: BentoLayout,
  stack: StackLayout,
  perspective: PerspectiveLayout,
  masonry: MasonryLayout,
  focus: FocusLayout,
  graph: GraphLayout,
  marquee: MarqueeLayout,
  accordion: AccordionLayout,
  terminal: TerminalLayout,
  split: SplitLayout,
  orbit: OrbitLayout,
};
