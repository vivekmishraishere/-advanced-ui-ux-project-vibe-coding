"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAN_MODEL_PATH } from "./can-model-config";
import { enhanceCanMaterials, fitCanToScene } from "./can-material-utils";

gsap.registerPlugin(ScrollTrigger);

/** Camera framing — pulled back + look below center so can top stays in frame */
const CAM = { fov: 30, x: 0, y: -0.14, z: 4.95, lookY: -0.38 };
/** Pivot Y: anchors can on headline block (lower = more down in viewport) */
const PIVOT_REST_Y = -0.78;
/** Drop mesh after bbox-centering (can lid makes bbox sit high) */
const MODEL_Y_DROP = 0.26;
const FLOAT_AMP = 0.04;
const FLOAT_SPEED = 0.0011;
/** Slightly larger than text block, centered on headline */
const HERO_CAN_HEIGHT = 2.58;

export function HeroScrollCan() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const W = container.clientWidth;
    const H = container.clientHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.opacity = "0";
    renderer.domElement.className = "hydro-hero-canvas-el";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAM.fov, W / H, 0.01, 100);
    camera.position.set(CAM.x, CAM.y, CAM.z);
    camera.lookAt(0, CAM.lookY, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envMap;

    scene.add(new THREE.AmbientLight(0xffffff, 0.15));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(2, 5, 3);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x6699ff, 2, 20);
    fillLight.position.set(-3, 1, 2);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffffff, 1, 20);
    rimLight.position.set(0, -2, -3);
    scene.add(rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let can: THREE.Object3D | null = null;
    let autoRotating = true;
    let animId = 0;
    let scrollTween: gsap.core.Timeline | null = null;
    let fit = 1;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      if (can) {
        can.rotation.y += 0.0036;
        const float = autoRotating
          ? Math.sin(performance.now() * FLOAT_SPEED) * FLOAT_AMP
          : 0;
        can.position.y = -MODEL_Y_DROP + float;
      }
      renderer.render(scene, camera);
    };
    tick();

    const loader = new GLTFLoader();
    loader.load(
      CAN_MODEL_PATH,
      (gltf) => {
        can = gltf.scene;
        fit = fitCanToScene(can, HERO_CAN_HEIGHT);
        enhanceCanMaterials(can, envMap);
        can.position.y -= MODEL_Y_DROP;

        pivot.add(can);
        pivot.position.y = PIVOT_REST_Y;
        pivot.scale.setScalar(fit);

        gsap.fromTo(
          pivot.position,
          { y: PIVOT_REST_Y - 0.18 },
          { y: PIVOT_REST_Y, duration: 0.9, ease: "power3.out", delay: 0.1 },
        );
        gsap.to(renderer.domElement, {
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        });

        const hero = document.getElementById("hydro-hero");
        if (!hero) return;

        const restY = PIVOT_REST_Y;

        scrollTween = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.15,
            onUpdate: (self) => {
              autoRotating = self.progress < 0.08;
            },
          },
        });

        // Scroll: slight scale up + left tilt at end (never backward on X)
        scrollTween
          .to(
            pivot.scale,
            { x: fit * 1.03, y: fit * 1.03, z: fit * 1.03, duration: 0.4, ease: "power1.inOut" },
            0,
          )
          .to(
            pivot.rotation,
            { x: 0, y: -0.28, z: -0.12, duration: 0.4, ease: "power2.inOut" },
            0.08,
          )
          .to(
            pivot.position,
            { x: -0.04, y: restY - 0.18, duration: 0.4, ease: "power1.inOut" },
            0.08,
          )
          .to(
            pivot.scale,
            { x: fit * 1.04, y: fit * 1.04, z: fit * 1.04, duration: 0.45, ease: "power2.inOut" },
            0.42,
          )
          .to(
            pivot.rotation,
            { x: 0, y: -0.72, z: -0.22, duration: 0.45, ease: "power2.inOut" },
            0.42,
          )
          .to(
            pivot.position,
            { x: -0.08, y: restY - 0.34, duration: 0.45, ease: "power2.inOut" },
            0.42,
          );

        ScrollTrigger.refresh();
      },
      undefined,
      (err) => console.error("[HeroScrollCan] GLB load failed:", err),
    );

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animId);
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === document.getElementById("hydro-hero")) t.kill();
      });
      renderer.dispose();
      envMap.dispose();
      pmrem.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hydro-hero-can-mount h-full w-full" />;
}
