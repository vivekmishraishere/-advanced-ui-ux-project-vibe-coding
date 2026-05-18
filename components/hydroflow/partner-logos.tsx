/** Monochrome partner marks for the hero logo bar */
export function ChainlinkLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M16 2 4 9v14l12 7 12-7V9L16 2zm0 3.2 8.5 4.9v9.8L16 24.8l-8.5-4.9V10.1L16 5.2z"
      />
    </svg>
  );
}

export function TronLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path fill="currentColor" d="M16 3 5 27h6.5l4.5-11 4.5 11H27L16 3z" />
    </svg>
  );
}

export function BnbLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M16 4 10 10l6 6-6 6 6 6 6-6-6-6 6-6-6-6zm-9 9 3-3 3 3-3 3-3-3zm18 0 3-3 3 3-3 3-3-3zM16 19l-3-3 3-3 3 3-3 3z"
      />
    </svg>
  );
}

export function OkxLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="4" y="4" width="10" height="10" fill="currentColor" />
      <rect x="18" y="4" width="10" height="10" fill="currentColor" />
      <rect x="4" y="18" width="10" height="10" fill="currentColor" />
      <rect x="18" y="18" width="10" height="10" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}
