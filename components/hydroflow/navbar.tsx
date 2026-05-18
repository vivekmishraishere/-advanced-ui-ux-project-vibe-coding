"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
];

export function HydroNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 py-2 md:px-6 md:py-3">
      <nav
        className={cn(
          "mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full border border-[#DDDDDD] bg-white/95 px-5 py-3 shadow-sm backdrop-blur-sm transition-shadow md:px-8",
          scrolled && "border-[color-mix(in_srgb,var(--hydro-red)_25%,#DDDDDD)]",
          scrolled && "shadow-md",
        )}
      >
        <a
          href="#home"
          className="hydro-logo font-can text-base tracking-[0.12em] text-[#111111] transition-colors md:text-lg"
        >
          HYDRO
        </a>

        <ul className="hidden items-center gap-8 font-mono text-sm text-[#111111] md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hydro-link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="hydro-btn-primary px-4 py-2 font-mono text-xs md:px-5 md:text-sm"
        >
          Coming Soon
        </button>
      </nav>
    </header>
  );
}
