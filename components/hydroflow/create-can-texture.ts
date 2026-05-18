import * as THREE from "three";

/** Procedural label texture — no Blender/Spline assets required. */
export function createCanTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#d8d8d8");
  grad.addColorStop(0.45, "#f0f0f0");
  grad.addColorStop(0.55, "#b8b8b8");
  grad.addColorStop(1, "#e0e0e0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#111111";
  ctx.font = "bold 72px monospace";
  ctx.textAlign = "center";
  ctx.fillText("HYDROFLOW", canvas.width / 2, 180);

  ctx.fillStyle = "#E8540A";
  ctx.font = "bold 36px monospace";
  ctx.fillText("Solana Splash", canvas.width / 2, 250);

  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 4;
  ctx.strokeRect(canvas.width - 200, 300, 120, 120);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(canvas.width - 194, 306, 108, 108);
  ctx.fillStyle = "#111111";
  ctx.font = "14px monospace";
  ctx.fillText("QR", canvas.width - 140, 370);

  ctx.fillStyle = "rgba(232, 84, 10, 0.15)";
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.ellipse(120 + i * 100, 400, 40, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
