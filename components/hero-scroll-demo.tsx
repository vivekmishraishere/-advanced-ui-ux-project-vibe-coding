"use client";

import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <section className="-mt-4 flex flex-col bg-black md:-mt-6">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-4xl font-semibold text-white">
              Unleash the Power of
              <br />
              <span className="mt-1 break-words text-4xl font-bold leading-none text-white md:text-[6rem]">
                AI Robots
              </span>
            </h2>
          </>
        }
      >
        <video
          src="/Robots_walk_forward_drones_move_202605171606.mp4"
          className="mx-auto h-full w-full rounded-2xl object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Robots walking forward with drones overhead"
        />
      </ContainerScroll>
    </section>
  );
}
