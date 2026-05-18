"use client";

import { GltfCanMesh } from "./gltf-can-mesh";

type HeroCanSceneProps = {
  rotateTarget: number;
};

export function HeroCanScene({ rotateTarget }: HeroCanSceneProps) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 5]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#c8d8ff" />
      <pointLight position={[0, 2, 4]} intensity={0.8} color="#ffffff" />
      <GltfCanMesh
        rotateTarget={rotateTarget}
        targetSize={2}
        scale={1.05}
        enableFloat
      />
    </>
  );
}
