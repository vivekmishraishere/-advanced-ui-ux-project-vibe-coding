import * as THREE from "three";

/** Keep GLB textures/colors; add env reflections so metal reads silver, not black. */
export function enhanceCanMaterials(
  root: THREE.Object3D,
  envMap?: THREE.Texture | null,
) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    const materials = Array.isArray(child.material)
      ? child.material
      : [child.material];

    for (const mat of materials) {
      if (!(mat instanceof THREE.MeshStandardMaterial)) continue;

      if (mat.map) {
        mat.color.setHex(0xffffff);
      } else {
        const hsl = { h: 0, s: 0, l: 0 };
        mat.color.getHSL(hsl);
        if (hsl.l < 0.45) {
          mat.color.setHex(0xd8d8d8);
        }
      }

      mat.metalness = THREE.MathUtils.clamp(
        Math.max(mat.metalness, 0.75),
        0,
        0.95,
      );
      mat.roughness = THREE.MathUtils.clamp(
        Math.min(mat.roughness, 0.12),
        0.04,
        0.25,
      );
      mat.envMapIntensity = 1.5;
      if (envMap) mat.envMap = envMap;
      mat.needsUpdate = true;
    }
  });
}

export type FitCanOptions = {
  /** Center in frame (hero) or pin top near upper edge (product box) */
  align?: "center" | "top";
  /** World-space Y for the top of the can when align is "top" */
  topY?: number;
};

export function fitCanToScene(
  can: THREE.Object3D,
  targetHeight = 1.85,
  options?: FitCanOptions,
): number {
  const { align = "center", topY = 0.62 } = options ?? {};

  const box = new THREE.Box3().setFromObject(can);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const fit = targetHeight / maxDim;

  can.position.sub(center);
  can.scale.setScalar(fit);

  if (align === "top") {
    can.updateMatrixWorld(true);
    const fitted = new THREE.Box3().setFromObject(can);
    can.position.y += topY - fitted.max.y;
  }

  return fit;
}
