"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { INGREDIENTS } from "./data";
import type { CanViewerHandle } from "./can-viewer";
import { CanCSS } from "./can-css";

const CanViewer = dynamic(
  () => import("./can-viewer").then((m) => m.CanViewer),
  { ssr: false, loading: () => <CanViewerPlaceholder /> },
);

function CanViewerPlaceholder() {
  return (
    <div className="min-h-[480px] w-full border border-[#DDDDDD] bg-white">
      <CanCSS spin className="min-h-[480px]" />
    </div>
  );
}

export function ProductDetail() {
  const canRef = useRef<CanViewerHandle>(null);

  return (
    <section
      id="about"
      className="border-t border-[#DDDDDD] bg-[#EBEBEB] px-4 py-20 md:px-6 md:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-8">
        <div className="hydro-reveal space-y-6">
          <p className="font-mono text-xs tracking-widest text-[#555555]">
            Pre-Trade Energy
          </p>
          <h2 className="font-can text-4xl leading-[0.92] text-[#111111] md:text-5xl">
            SOLANA
            <br />
            SPLASH
          </h2>
          <p className="font-mono text-sm text-[#111111]">330ml with Zero Sugar</p>
          <div>
            <p className="mb-3 font-mono text-xs font-bold tracking-widest">
              INGREDIENTS:
            </p>
            <ul className="space-y-1 text-sm text-[#555555]">
              {INGREDIENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hydro-reveal">
          <CanViewer ref={canRef} height="min-h-[480px]" />
        </div>

        <div className="hydro-reveal flex flex-col justify-center space-y-6">
          <h3 className="font-mono text-2xl text-[#111111]">
            INTRODUCTION TO DRINK
          </h3>
          <p className="text-sm leading-relaxed text-[#555555]">
            HydroFlow is a blockchain-powered energy drink built for traders,
            builders, and athletes. Each can ships with a scannable QR that
            mints perks on Solana — from loyalty points to limited edition
            digital collectibles. Zero sugar, maximum voltage.
          </p>
          <button
            type="button"
            onClick={() => canRef.current?.rotate()}
            className="hydro-btn-outline w-fit px-5 py-3 font-mono text-sm"
          >
            Rotate HydroFlow
          </button>
        </div>
      </div>
    </section>
  );
}
