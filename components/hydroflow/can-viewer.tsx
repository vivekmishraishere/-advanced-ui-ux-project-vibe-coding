"use client";

import dynamic from "next/dynamic";
import {
  forwardRef,
  useImperativeHandle,
  useState,
  useCallback,
} from "react";
import { cn } from "@/lib/utils";
import { CanCSS } from "./can-css";
import { useInView } from "./use-in-view";

export type CanViewerHandle = {
  rotate: () => void;
};

type CanViewerProps = {
  className?: string;
  height?: string;
  /** When false, never loads WebGL (CSS only). */
  enableWebGL?: boolean;
};

const CanCanvas = dynamic(() => import("./can-canvas").then((m) => m.CanCanvas), {
  ssr: false,
});

export const CanViewer = forwardRef<CanViewerHandle, CanViewerProps>(
  function CanViewer(
    { className, height = "min-h-[420px]", enableWebGL = true },
    ref,
  ) {
    const { ref: containerRef, inView } = useInView("120px");
    const [rotateTarget, setRotateTarget] = useState(0);
    const [cssSpinOnce, setCssSpinOnce] = useState(false);
    const showWebGL = enableWebGL && inView;

    const rotate = useCallback(() => {
      setRotateTarget((t) => t + Math.PI * 2);
      setCssSpinOnce(true);
      window.setTimeout(() => setCssSpinOnce(false), 1600);
    }, []);

    useImperativeHandle(ref, () => ({ rotate }), [rotate]);

    return (
      <div
        ref={containerRef}
        className={cn(
          "product-can-viewer relative w-full overflow-hidden border border-[#DDDDDD] bg-white",
          height,
          className,
        )}
      >
        <CanCSS
          className={cn(
            "absolute inset-0 transition-opacity duration-300",
            showWebGL ? "pointer-events-none opacity-0" : "opacity-100",
          )}
          spin={!showWebGL}
          spinOnce={cssSpinOnce}
        />

        {showWebGL && (
          <div className="absolute inset-0">
            <CanCanvas rotateTarget={rotateTarget} />
          </div>
        )}
      </div>
    );
  },
);
