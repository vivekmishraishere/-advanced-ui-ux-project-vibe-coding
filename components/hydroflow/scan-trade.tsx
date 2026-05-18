"use client";

import { ChevronRight } from "lucide-react";
import { HydroflowTiltCard } from "./hydroflow-tilt-card";
import { GridBackground } from "./grid-background";

const ROLL_CAN_VIDEO = "/Roll_can_move_direction_202605171803.mp4";

const QR_PATTERN = [
  1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1,
];

export function ScanTradeSection() {
  return (
    <GridBackground className="border-t border-[#DDDDDD] px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_4.75rem] md:grid-rows-[minmax(13.5rem,auto)_auto]">
        {/* Left — looping can video */}
        <div className="hydro-reveal relative min-h-[300px] overflow-hidden rounded-2xl border border-[#111111] md:row-span-2 md:min-h-[520px]">
          <video
            src={ROLL_CAN_VIDEO}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            aria-label="HydroFlow can rotating"
          />
        </div>

        {/* Top right — HYDROFLOW tilt card */}
        <div className="hydro-reveal min-h-[13.5rem] [perspective:1000px] md:min-h-[220px]">
          <HydroflowTiltCard className="hydroflow-tilt-surface flex h-full min-h-[13.5rem] flex-col justify-between rounded-2xl border border-[#111111] p-6 md:min-h-[220px]">
            <p className="font-can text-2xl tracking-wide text-[#111111] md:text-3xl">
              HYDROFLOW
            </p>
            <div className="flex justify-end">
              <div className="h-[4.5rem] w-[4.5rem] border-2 border-[#111111] bg-white p-1.5">
                <div className="grid h-full w-full grid-cols-5 grid-rows-5 gap-px bg-[#111111]">
                  {QR_PATTERN.map((filled, i) => (
                    <span
                      key={i}
                      className={filled ? "bg-[#111111]" : "bg-white"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </HydroflowTiltCard>
        </div>

        {/* Top right — arrow strip */}
        <div className="hydro-reveal flex min-h-[13.5rem] items-center justify-center rounded-2xl border border-[#111111] bg-[#F0F0F0] md:min-h-[220px]">
          <button
            type="button"
            className="hydro-btn-icon group h-12 w-12 shrink-0"
            aria-label="View next"
          >
            <ChevronRight
              className="h-6 w-6 transition-colors group-hover:text-white"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* Bottom right — SCAN IT, TRADE IT */}
        <div className="hydro-reveal flex min-h-[10rem] items-center justify-center rounded-2xl border border-[#111111] bg-[#F5F5F5] px-6 py-10 md:col-span-2 md:min-h-[11.5rem]">
          <h2 className="text-center font-can text-[clamp(1.85rem,5.5vw,3rem)] leading-[0.9]">
            <span className="block text-[#111111]">SCAN IT,</span>
            <span className="mt-1 block">
              <span className="hydro-accent-text">TRADE</span>
              <span className="text-[#111111]"> IT</span>
            </span>
          </h2>
        </div>
      </div>
    </GridBackground>
  );
}
