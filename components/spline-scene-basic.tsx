"use client";

import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

export function SplineSceneBasic() {
  return (
    <section className="relative flex min-h-[95vh] w-full max-w-full flex-col overflow-x-hidden bg-black lg:flex-row">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="white"
      />

      {/* Left — hero copy */}
      <div className="relative z-10 flex shrink-0 flex-col justify-center px-8 py-16 sm:px-12 lg:w-[42%] lg:max-w-xl lg:py-0 xl:px-16">
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
          Ship 10x
          <br />
          Faster with NS
        </h1>
        <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Highly customizable components for building modern websites and
          applications that look and feel the way you mean it.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
          >
            Start Building
          </button>
          <button
            type="button"
            className="rounded-lg border border-white/10 bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            Request a demo
          </button>
        </div>
      </div>

      {/* Right — 3D robot (wider column, no clipping) */}
      <div className="relative min-h-[420px] w-full min-w-0 flex-1 overflow-hidden lg:min-h-0">
        <div className="absolute inset-0 flex items-center justify-center">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="h-full min-h-[420px] w-full lg:min-h-full"
          />
        </div>
      </div>
    </section>
  );
}
