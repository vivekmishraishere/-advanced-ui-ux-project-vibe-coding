"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
const HeroCanCanvas = dynamic(
  () => import("./hero-can-canvas").then((m) => m.HeroCanCanvas),
  { ssr: false },
);

/** Hero can: PNG first, then your GLB (`hydra-can.glb`). */
export function HeroCan() {
  const [showWebGL, setShowWebGL] = useState(false);
  const [rotateTarget, setRotateTarget] = useState(0);

  useEffect(() => {
    const idle = window.requestIdleCallback?.(
      () => setShowWebGL(true),
      { timeout: 1200 },
    );
    const t = window.setTimeout(() => setShowWebGL(true), 600);
    return () => {
      if (idle) window.cancelIdleCallback(idle);
      window.clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!showWebGL) return;
    let raf = 0;
    const loop = () => {
      setRotateTarget((v) => v + 0.004);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [showWebGL]);

  return (
    <div className="hydro-hero-can-wrap" role="img" aria-label="HydroFlow can">
      <div className="hydro-hero-can-shadow" aria-hidden />

      {!showWebGL && (
        <Image
          src="/hydro/hero-can-fallback.png"
          alt=""
          width={380}
          height={720}
          priority
          className="relative z-10 mx-auto h-auto w-[min(58vw,300px)] max-w-none object-contain drop-shadow-[0_32px_56px_rgba(0,0,0,0.25)] sm:w-[min(42vw,360px)] md:w-[400px]"
        />
      )}

      {showWebGL && (
        <div className="absolute inset-0 z-10">
          <HeroCanCanvas rotateTarget={rotateTarget} />
        </div>
      )}
    </div>
  );
}
