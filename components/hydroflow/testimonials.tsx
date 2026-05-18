"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { TESTIMONIALS } from "./data";
import { GridBackground } from "./grid-background";
import { TestimonialLayoutSwitcher } from "./testimonials/layout-switcher";
import { TESTIMONIAL_LAYOUT_COMPONENTS } from "./testimonials/variants";
import type { TestimonialLayoutId } from "./testimonials/types";

export function Testimonials() {
  const [layout, setLayout] = useState<TestimonialLayoutId>("carousel");
  const LayoutView = TESTIMONIAL_LAYOUT_COMPONENTS[layout];

  return (
    <GridBackground
      id="testimonials"
      className="border-t border-[#DDDDDD] px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <TestimonialLayoutSwitcher active={layout} onChange={setLayout} />

        <h2 className="hydro-reveal mb-12 text-center font-can text-3xl leading-[0.92] text-[#111111] md:text-5xl">
          BECOME PART
          <br />
          BE THE FIRST OF OUR HOOD
        </h2>

        <AnimatePresence mode="wait">
          <motion.section
            key={layout}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            aria-label={`Testimonials — ${layout} layout`}
          >
            <LayoutView items={TESTIMONIALS} />
          </motion.section>
        </AnimatePresence>
      </div>
    </GridBackground>
  );
}
