"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { BookDemoDialog } from "@/components/futurobotics/book-demo-dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "Solutions", href: "#demand" },
  { label: "Robotics", href: "#demand" },
  { label: "Fleet AI", href: "#demand" },
  { label: "Company", href: "#footer" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/21st-dev"
          className="text-sm font-bold tracking-[0.2em] text-white sm:text-base"
        >
          FUTUROBOTICS.AI
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            variant="outline"
            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="#footer" className="hover:text-white">
              Contact
            </Link>
          </Button>
          <BookDemoDialog />
        </div>

        <button
          type="button"
          className="inline-flex text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-white/10 bg-black md:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <BookDemoDialog
            triggerClassName="mt-2 w-full"
            onOpenChange={(isOpen) => {
              if (!isOpen) setOpen(false);
            }}
          />
        </nav>
      </div>
    </header>
  );
}
