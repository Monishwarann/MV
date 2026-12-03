"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 600;

      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
      camera.position.z = 7.4;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Dynamic Blue-Purple Lighting
      scene.add(new THREE.AmbientLight(0x7928ca, 0.9));

      const electricLight = new THREE.PointLight(0x00c8ff, 34, 22);
      electricLight.position.set(4, 3.5, 4);
      scene.add(electricLight);

      const purpleLight = new THREE.PointLight(0xa855f7, 28, 22);
      purpleLight.position.set(-4, -3, 3.5);
      scene.add(purpleLight);

      // 3D Metallic VM Emblem Group in the Core
      const emblemGroup = new THREE.Group();
      const metallicMat = new THREE.MeshStandardMaterial({
        color: 0xdce3ed,
        metalness: 0.88,
        roughness: 0.2,
        emissive: 0x146eff,
        emissiveIntensity: 0.22,
      });
      const blueAccentMat = new THREE.MeshStandardMaterial({
        color: 0x00c8ff,
        metalness: 0.65,
        roughness: 0.2,
        emissive: 0x146eff,
        emissiveIntensity: 0.6,
      });

      const barGeo = new THREE.BoxGeometry(0.24, 1.55, 0.24);
      const shortBarGeo = new THREE.BoxGeometry(0.22, 1.05, 0.22);

      // Stylized 3D "V"
      const vLeft = new THREE.Mesh(barGeo, blueAccentMat);
      vLeft.position.set(-1.15, 0, 0.15);
      vLeft.rotation.z = 0.32;
      emblemGroup.add(vLeft);

      const vRight = new THREE.Mesh(barGeo, blueAccentMat);
      vRight.position.set(-0.55, 0, 0.15);
      vRight.rotation.z = -0.32;
      emblemGroup.add(vRight);

      // Stylized 3D "M"
      const mLeft = new THREE.Mesh(barGeo, metallicMat);
      mLeft.position.set(0.18, 0, 0.15);
      emblemGroup.add(mLeft);

      const mMidL = new THREE.Mesh(shortBarGeo, metallicMat);
      mMidL.position.set(0.55, 0.16, 0.15);
      mMidL.rotation.z = 0.42;
      emblemGroup.add(mMidL);

      const mMidR = new THREE.Mesh(shortBarGeo, metallicMat);
      mMidR.position.set(0.95, 0.16, 0.15);
      mMidR.rotation.z = -0.42;
      emblemGroup.add(mMidR);

      const mRight = new THREE.Mesh(barGeo, metallicMat);
      mRight.position.set(1.32, 0, 0.15);
      emblemGroup.add(mRight);

      rootGroup.add(emblemGroup);

      // Outer Wireframe Geometric Shield
      const cageGeo = new THREE.OctahedronGeometry(2.15, 1);
      const cageMat = new THREE.MeshBasicMaterial({
        color: 0x146eff,
        wireframe: true,
        transparent: true,
        opacity: 0.26,
      });
      const cageMesh = new THREE.Mesh(cageGeo, cageMat);
      rootGroup.add(cageMesh);

      // Electric Blue & Purple Energy Trails (Torus Rings)
      const ringConfigs = [
        { radius: 2.55, tube: 0.02, color: 0x00c8ff, rx: 1.15, ry: 0.32, opacity: 0.75 },
        { radius: 2.95, tube: 0.016, color: 0x7928ca, rx: -0.9, ry: 0.72, opacity: 0.65 },
        { radius: 3.35, tube: 0.012, color: 0xa855f7, rx: 0.45, ry: -1.05, opacity: 0.45 },
      ];

      const rings: THREE.Mesh[] = [];
      ringConfigs.forEach((cfg) => {
        const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 128);
        const mat = new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: cfg.opacity,
        });
        const ring = new THREE.Mesh(geo, mat);
        ring.rotation.x = cfg.rx;
        ring.rotation.y = cfg.ry;
        rings.push(ring);
        rootGroup.add(ring);
      });

      // Orbital Tech Nodes
      const nodeGeo = new THREE.SphereGeometry(0.068, 16, 16);
      const nodeColors = [0x00c8ff, 0x146eff, 0x7928ca, 0xa855f7];
      const satellites: {
        mesh: THREE.Mesh;
        radius: number;
        speed: number;
        offset: number;
        tilt: number;
      }[] = [];

      for (let i = 0; i < 8; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: nodeColors[i % nodeColors.length],
        });
        const mesh = new THREE.Mesh(nodeGeo, mat);
        satellites.push({
          mesh,
          radius: 2.45 + (i % 3) * 0.45,
          speed: 0.36 + (i % 4) * 0.14,
          offset: (i * Math.PI) / 4,
          tilt: (i % 2 === 0 ? 1 : -1) * (0.45 + (i % 3) * 0.22),
        });
        rootGroup.add(mesh);
      }

      // Interactive Particle System
      const particleCount = 280;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const r = 3.1 + ((i * 41) % 100) / 30;
        const theta = (i * 2.39996) % (Math.PI * 2);
        const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x00c8ff,
        size: 0.032,
        transparent: true,
        opacity: 0.65,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);

      let targetX = 0;
      let targetY = 0;
      const onPointerMove = (e: PointerEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        targetX = nx * 0.45;
        targetY = -ny * 0.35;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = entry.contentRect.width;
          const h = entry.contentRect.height;
          if (w > 0 && h > 0 && renderer) {
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          }
        }
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        const factor = prefersReduced ? 0.15 : 1;

        emblemGroup.rotation.y = Math.sin(t * 0.65 * factor) * 0.28;
        emblemGroup.position.y = Math.sin(t * 1.1 * factor) * 0.12;

        cageMesh.rotation.y = -t * 0.14 * factor;
        cageMesh.rotation.z = t * 0.1 * factor;

        rings.forEach((ring, idx) => {
          ring.rotation.z += (0.0028 + idx * 0.0012) * factor * (idx % 2 === 0 ? 1 : -1);
        });

        satellites.forEach((sat) => {
          const angle = t * sat.speed * factor + sat.offset;
          sat.mesh.position.x = Math.cos(angle) * sat.radius;
          sat.mesh.position.y = Math.sin(angle * 0.8) * Math.sin(sat.tilt) * sat.radius * 0.7;
          sat.mesh.position.z = Math.sin(angle) * sat.radius;
        });

        particles.rotation.y = t * 0.045 * factor;

        rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.05;
        rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.05;

        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        resizeObserver.disconnect();
        barGeo.dispose();
        shortBarGeo.dispose();
        metallicMat.dispose();
        blueAccentMat.dispose();
        cageGeo.dispose();
        cageMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        rings.forEach((r) => {
          r.geometry.dispose();
          (r.material as THREE.Material).dispose();
        });
        nodeGeo.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[580px] select-none"
      aria-hidden="true"
    />
  );
}
