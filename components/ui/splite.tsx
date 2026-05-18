"use client";

import { Suspense, lazy } from "react";
import { cn } from "@/lib/utils";

const Spline = lazy(() => import("@splinetool/react-spline"));

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense
      fallback={
        <div className="flex h-full w-full items-center justify-center">
          <span className="loader" />
        </div>
      }
    >
      <div
        className={cn(
          "relative h-full w-full [&_canvas]:!h-full [&_canvas]:!w-full",
          className,
        )}
      >
        <Spline scene={scene} className="size-full" />
      </div>
    </Suspense>
  );
}
