"use client";

import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { HydroCanMesh } from "./hydro-can-mesh";
import { SceneEnvironment } from "./scene-environment";

type CanCanvasProps = {
  rotateTarget: number;
};

export function CanCanvas({ rotateTarget }: CanCanvasProps) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, -0.08, 3.55], fov: 33 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 2]}
      frameloop="always"
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.4;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        if (camera instanceof THREE.PerspectiveCamera) {
          camera.lookAt(0, -0.15, 0);
        }
      }}
    >
      <SceneEnvironment />
      <HydroCanMesh rotateTarget={rotateTarget} variant="product" />
    </Canvas>
  );
}
