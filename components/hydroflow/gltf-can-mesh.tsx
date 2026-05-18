"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { CAN_MODEL_PATH } from "./can-model-config";
import { enhanceCanMaterials, fitCanToScene } from "./can-material-utils";

type GltfCanMeshProps = {
  rotateTarget: number;
  targetSize?: number;
  scale?: number;
  yLift?: number;
  enableFloat?: boolean;
  /** Pin can top near container top (product section) */
  alignTop?: boolean;
};

export function GltfCanMesh({
  rotateTarget,
  targetSize = 1.8,
  scale = 1,
  yLift = 0,
  enableFloat = false,
  alignTop = false,
}: GltfCanMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const currentY = useRef(0);
  const invalidate = useThree((s) => s.invalidate);
  const scene = useThree((s) => s.scene);
  const { scene: gltfScene } = useGLTF(CAN_MODEL_PATH);

  const model = useMemo(() => {
    const clone = gltfScene.clone(true);
    fitCanToScene(clone, targetSize, alignTop ? { align: "top", topY: 0.68 } : undefined);
    if (scale !== 1) clone.scale.multiplyScalar(scale);
    return clone;
  }, [gltfScene, targetSize, scale, alignTop]);

  useEffect(() => {
    enhanceCanMaterials(model, scene.environment);
  }, [model, scene.environment]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const prev = currentY.current;
    currentY.current += (rotateTarget - currentY.current) * Math.min(1, delta * 3.5);
    groupRef.current.rotation.y = currentY.current;

    const floatY = enableFloat
      ? Math.sin(state.clock.elapsedTime * 0.95) * (alignTop ? 0.025 : 0.05)
      : 0;
    groupRef.current.position.y = yLift + floatY;

    if (
      enableFloat ||
      Math.abs(currentY.current - prev) > 0.0001 ||
      Math.abs(rotateTarget - currentY.current) > 0.01
    ) {
      invalidate();
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={model} />
    </group>
  );
}

useGLTF.preload(CAN_MODEL_PATH);
