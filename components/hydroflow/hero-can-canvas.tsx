"use client";

import { Canvas } from "@react-three/fiber";
import { HeroCanScene } from "./hero-can-scene";

type HeroCanCanvasProps = {
  rotateTarget: number;
};

export function HeroCanCanvas({ rotateTarget }: HeroCanCanvasProps) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0.2, 3.4], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      frameloop="always"
    >
      <HeroCanScene rotateTarget={rotateTarget} />
    </Canvas>
  );
}
