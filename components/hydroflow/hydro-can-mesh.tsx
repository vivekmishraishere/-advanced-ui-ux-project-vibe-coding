"use client";

import { GltfCanMesh } from "./gltf-can-mesh";

type HydroCanMeshProps = {
  rotateTarget: number;
  variant?: "hero" | "product";
};

export function HydroCanMesh({ rotateTarget, variant = "product" }: HydroCanMeshProps) {
  const isProduct = variant === "product";

  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[2, 5, 3]} intensity={3} />
      <pointLight position={[-3, 1, 2]} intensity={2} color="#6699ff" distance={20} />
      <pointLight position={[0, -2, -3]} intensity={1} distance={20} />
      <GltfCanMesh
        rotateTarget={rotateTarget}
        targetSize={isProduct ? 1.48 : 2}
        yLift={0}
        alignTop={isProduct}
        enableFloat={isProduct}
      />
    </>
  );
}
