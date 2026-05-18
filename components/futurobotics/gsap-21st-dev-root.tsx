"use client";

import { useRef } from "react";

import { use21stDevGsap } from "@/hooks/use-21st-dev-gsap";

type Gsap21stDevRootProps = {
  children: React.ReactNode;
};

export function Gsap21stDevRoot({ children }: Gsap21stDevRootProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  use21stDevGsap(rootRef);

  return <div ref={rootRef}>{children}</div>;
}
