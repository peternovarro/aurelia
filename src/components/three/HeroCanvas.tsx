"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OBSIDIAN = "#0a0a09";
const IVORY = "#e9e2d2";
const BRASS = "#a88651";
const WINE = "#3c171b";

/** Scroll progress (0–1) across the hero, shared with the scene. */
function useHeroScroll(trigger: string) {
  const progress = useRef(0);
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => st.kill();
  }, [trigger]);
  return progress;
}

/** Ceramic plate built from a lathe profile — an editorial still-life base. */
function Plate({ detail }: { detail: number }) {
  const geometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    // Profile: centre well, gentle rise, wide rim, thin lip.
    points.push(new THREE.Vector2(0, 0.02));
    points.push(new THREE.Vector2(0.55, 0.02));
    points.push(new THREE.Vector2(0.75, 0.06));
    points.push(new THREE.Vector2(1.35, 0.1));
    points.push(new THREE.Vector2(1.42, 0.14));
    points.push(new THREE.Vector2(1.38, 0.16));
    points.push(new THREE.Vector2(0.7, 0.12));
    points.push(new THREE.Vector2(0.5, 0.08));
    points.push(new THREE.Vector2(0, 0.08));
    return new THREE.LatheGeometry(points, detail);
  }, [detail]);

  return (
    <mesh geometry={geometry} position={[0, -0.35, 0]}>
      <meshPhysicalMaterial
        color={IVORY}
        roughness={0.55}
        clearcoat={0.35}
        clearcoatRoughness={0.6}
      />
    </mesh>
  );
}

/** Soft slab under the plate reading as folded linen in low light. */
function Linen() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(5.2, 3.4, 28, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Gentle overlapping folds.
      const z =
        Math.sin(x * 1.7 + 0.4) * 0.06 +
        Math.cos(y * 2.3 + x * 0.8) * 0.05 +
        Math.sin((x + y) * 0.9) * 0.03;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2} position={[0, -0.52, 0]}>
      <meshStandardMaterial color="#26221c" roughness={0.95} metalness={0} />
    </mesh>
  );
}

/** Suspended ingredient forms that drift apart as the visitor scrolls. */
function Suspended({
  progress,
  detail,
}: {
  progress: React.RefObject<number>;
  detail: number;
}) {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(
    () => [
      { base: [0.55, 0.55, 0.2], spread: [1.1, 0.9, 0.3], r: 0.11, color: WINE, rough: 0.35 },
      { base: [-0.5, 0.8, -0.1], spread: [-1.2, 1.3, -0.4], r: 0.08, color: BRASS, rough: 0.3, metal: 0.85 },
      { base: [0.1, 1.05, -0.35], spread: [0.4, 1.7, -0.9], r: 0.06, color: IVORY, rough: 0.6 },
      { base: [-0.25, 0.4, 0.4], spread: [-0.7, 0.7, 1.0], r: 0.05, color: WINE, rough: 0.4 },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    const p = progress.current ?? 0;
    group.current.children.forEach((child, i) => {
      const item = items[i];
      // Drift slowly in place; separate along spread vector with scroll.
      child.position.set(
        item.base[0] + (item.spread[0] - item.base[0]) * p + Math.sin(t * 0.4 + i * 2.1) * 0.04,
        item.base[1] + (item.spread[1] - item.base[1]) * p + Math.sin(t * 0.55 + i * 1.3) * 0.05,
        item.base[2] + (item.spread[2] - item.base[2]) * p + Math.cos(t * 0.45 + i) * 0.04
      );
      child.rotation.y = t * 0.12 + i;
    });
  });

  return (
    <group ref={group}>
      {items.map((item, i) => (
        <mesh key={i}>
          <icosahedronGeometry args={[item.r, detail]} />
          <meshPhysicalMaterial
            color={item.color}
            roughness={item.rough}
            metalness={item.metal ?? 0}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Thin brass ring — the composition's quiet signature. */
function BrassRing({ progress }: { progress: React.RefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const p = progress.current ?? 0;
    ref.current.rotation.x = Math.PI / 2.6 + Math.sin(clock.elapsedTime * 0.15) * 0.03 + p * 0.5;
    ref.current.rotation.z = p * 0.4;
    ref.current.position.y = 0.35 + p * 0.9;
  });
  return (
    <mesh ref={ref} position={[0, 0.35, 0]}>
      <torusGeometry args={[1.05, 0.012, 12, 96]} />
      <meshPhysicalMaterial color={BRASS} metalness={0.9} roughness={0.28} />
    </mesh>
  );
}

/** Camera parallax toward the pointer; lights dim and warm through scroll. */
function Rig({ progress }: { progress: React.RefObject<number> }) {
  const key = useRef<THREE.SpotLight>(null);
  const rim = useRef<THREE.PointLight>(null);
  const target = useMemo(() => new THREE.Vector3(1.6, -0.5, 0), []);

  useFrame(({ camera, pointer }, delta) => {
    const p = progress.current ?? 0;
    const damp = 1 - Math.exp(-2.2 * delta);
    camera.position.x += (0.3 + pointer.x * 0.3 - camera.position.x) * damp;
    camera.position.y += (0.85 + pointer.y * 0.18 + p * 1.5 - camera.position.y) * damp;
    camera.position.z += (5.4 - p * 0.9 - camera.position.z) * damp;
    camera.lookAt(target);
    if (key.current) key.current.intensity = 20 * (1 - p * 0.55);
    if (rim.current) rim.current.intensity = 3 + p * 9;
  });

  return (
    <>
      <ambientLight intensity={0.12} color={IVORY} />
      <spotLight
        ref={key}
        position={[2.4, 4.2, 2.2]}
        angle={0.5}
        penumbra={0.9}
        intensity={26}
        color="#f3e3c3"
        decay={1.6}
      />
      <pointLight ref={rim} position={[-3, 1.2, -2.4]} intensity={3} color={WINE} decay={1.8} />
      <pointLight position={[0, -0.2, 2.8]} intensity={1.1} color={BRASS} decay={2} />
    </>
  );
}

function Scene({ triggerSelector, detail }: { triggerSelector: string; detail: number }) {
  const progress = useHeroScroll(triggerSelector);
  return (
    <>
      <fog attach="fog" args={[OBSIDIAN, 5, 11]} />
      <Rig progress={progress} />
      <group position={[2.1, -0.95, 0]} scale={0.8}>
        <Linen />
        <Plate detail={detail === 0 ? 48 : 96} />
        <Suspended progress={progress} detail={detail} />
        <BrassRing progress={progress} />
      </group>
    </>
  );
}

/**
 * The signature hero canvas. Renders only while in the viewport, caps DPR,
 * lowers geometry detail on weaker devices, and is mounted lazily by
 * HeroVisual behind a static fallback.
 */
export default function HeroCanvas({ triggerSelector }: { triggerSelector: string }) {
  const [active, setActive] = useState(true);
  const wrapper = useRef<HTMLDivElement>(null);

  // Pause the render loop when the hero leaves the viewport.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const weakDevice =
    typeof navigator !== "undefined" && (navigator.hardwareConcurrency ?? 8) <= 4;

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden>
      <Canvas
        camera={{ position: [0.3, 0.85, 5.4], fov: 34 }}
        dpr={[1, weakDevice ? 1.25 : 1.75]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: !weakDevice, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
      >
        <color attach="background" args={[OBSIDIAN]} />
        <Scene triggerSelector={triggerSelector} detail={weakDevice ? 1 : 2} />
      </Canvas>
    </div>
  );
}
