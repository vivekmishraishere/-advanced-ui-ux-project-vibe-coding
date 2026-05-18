import { cn } from "@/lib/utils";

type CanCSSProps = {
  className?: string;
  spin?: boolean;
  spinOnce?: boolean;
};

/** Instant CSS 3D can — no WebGL, no bundle cost. */
export function CanCSS({ className, spin = false, spinOnce = false }: CanCSSProps) {
  return (
    <div
      className={cn(
        "can-css-scene flex h-full w-full items-center justify-center",
        spin && "can-css-spin",
        spinOnce && "can-css-spin-once",
        className,
      )}
      aria-hidden
    >
      <div className="can-css-can">
        <div className="can-css-lid" />
        <div className="can-css-body">
          <span className="can-css-brand">HYDROFLOW</span>
          <span className="can-css-flavor">Solana Splash</span>
          <span className="can-css-qr" />
        </div>
        <div className="can-css-base" />
      </div>
    </div>
  );
}
