/** Animated dashed rule — thick, long, dashes move right → left */
export function HeroDashLine({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 8"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <line
        x1="0"
        y1="4"
        x2="320"
        y2="4"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeDasharray="14 10"
        strokeLinecap="butt"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-48"
          dur="1.1s"
          repeatCount="indefinite"
        />
      </line>
    </svg>
  );
}
