"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, useTexture } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Carrot, Helmet, Jump, Rosette } from "./Objects";
import { Studio } from "./Studio";

type V3 = [number, number, number];
type Key = "rosette" | "helmet" | "jump" | "carrot";
type Item = { key: Key; pos: V3; mobile: V3; rot: V3; scale: number; delay: number; hideMobile?: boolean; away: V3 };

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
const easeBack = (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
const scrollP = () => (typeof window !== "undefined" ? Math.min(1.4, window.scrollY / window.innerHeight) : 0);

const ITEMS: Item[] = [
  { key: "jump", pos: [0.3, -2.45, -4.2], mobile: [0, -3.4, -2.4], rot: [0.12, -0.35, 0], scale: 0.85, delay: 0.25, away: [0, -1.2, 0] },
  { key: "rosette", pos: [-1.6, 1.25, 0.6], mobile: [-1.3, 1.7, 0.4], rot: [0.1, 0.4, 0.12], scale: 0.62, delay: 0.5, away: [-1.6, 1.4, 0.6] },
  { key: "helmet", pos: [1.35, -1.55, 1.1], mobile: [1.3, -1.9, 0.6], rot: [0.3, -0.7, 0.05], scale: 0.62, delay: 0.65, away: [1.8, -0.6, 1] },
  { key: "carrot", pos: [1.85, 1.6, -0.6], mobile: [0, 0, 0], rot: [0.2, 0.2, -0.9], scale: 0.55, delay: 0.8, hideMobile: true, away: [1.2, 1.6, 0] },
];

function Piece({ item, startAt, isMobile }: { item: Item; startAt: React.MutableRefObject<number | null>; isMobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const scroll = useRef(0);
  const base = isMobile ? item.mobile : item.pos;
  useFrame((state, dt) => {
    if (!ref.current) return;
    const start = startAt.current;
    const t = start == null ? 0 : Math.min(1, Math.max(0, (state.clock.elapsedTime - start - item.delay) / 1.7));
    const e = easeOut(t);
    scroll.current += (scrollP() - scroll.current) * (1 - Math.exp(-dt * 6));
    const s = scroll.current;
    const off = start == null ? 30 : 0;
    // The jump slides in from depth; the rest rise up.
    const inZ = item.key === "jump" ? -(1 - e) * 8 : 0;
    const inY = item.key === "jump" ? 0 : -(1 - e) * 2.4;
    ref.current.position.set(base[0] + item.away[0] * s, base[1] + inY + item.away[1] * s - off, base[2] + inZ + item.away[2] * s);
    ref.current.rotation.set(item.rot[0] + s * 0.3, item.rot[1] - (1 - e) * 1.2 + s * 0.8, item.rot[2]);
    ref.current.scale.setScalar(item.scale * (0.75 + 0.25 * e) * (isMobile ? 0.8 : 1));
  });
  const C = { rosette: Rosette, helmet: Helmet, jump: Jump, carrot: Carrot }[item.key];
  return (
    <group ref={ref} position={[0, -30, 0]}>
      <Float speed={item.key === "jump" ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.06, 0.06]}>
        <C />
      </Float>
    </group>
  );
}

/** The Kings crest drops in like a medal on a ribbon, settles with a small swing, and drifts back as you scroll. */
function HeroCrest({ startAt, isMobile }: { startAt: React.MutableRefObject<number | null>; isMobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const scroll = useRef(0);
  const tex = useTexture("/crest.png");
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const base: V3 = isMobile ? [0, -0.1, 0] : [0, 0.3, 0];
  const size = isMobile ? 4.1 : 3.9;
  useFrame((state, dt) => {
    if (!ref.current) return;
    const start = startAt.current;
    const t = start == null ? 0 : Math.min(1, Math.max(0, (state.clock.elapsedTime - start) / 1.7));
    const e = easeBack(t);
    scroll.current += (scrollP() - scroll.current) * (1 - Math.exp(-dt * 5));
    const s = scroll.current;
    const time = state.clock.elapsedTime;
    const swing = start == null ? 0 : Math.sin((time - start) * 2.6) * Math.exp(-(time - start) * 1.1) * 0.25;
    ref.current.position.set(base[0], base[1] + (1 - e) * 4 - s * 1.0 + (start == null ? -30 : 0) + Math.sin(time * 0.8) * 0.05, base[2] - s * 1.5);
    ref.current.rotation.set(-0.04 + s * 0.25, Math.sin(time * 0.45) * 0.22, swing);
    ref.current.scale.setScalar(0.7 + 0.3 * Math.min(1, t * 1.3));
  });
  return (
    <group ref={ref} position={[0, -30, 0]}>
      <mesh>
        <planeGeometry args={[size, size]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.02} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, dt) => {
    if (!ref.current) return;
    const k = 1 - Math.exp(-dt * 2.5);
    ref.current.rotation.y += (pointer.x * 0.12 - ref.current.rotation.y) * k;
    ref.current.rotation.x += (-pointer.y * 0.05 - ref.current.rotation.x) * k;
  });
  return <group ref={ref}>{children}</group>;
}

function Ready() {
  const { gl, scene, camera } = useThree();
  const frames = useRef(0);
  useFrame(() => {
    frames.current++;
    if (frames.current === 1) gl.compile(scene, camera);
    if (frames.current === 4) window.dispatchEvent(new Event("venue:scene-ready"));
  });
  return null;
}

function Starter({ started, startAt }: { started: boolean; startAt: React.MutableRefObject<number | null> }) {
  useFrame((state) => {
    if (started && startAt.current == null) startAt.current = state.clock.elapsedTime;
  });
  return null;
}

export default function HeroScene({ started, isMobile, active = true }: { started: boolean; isMobile: boolean; active?: boolean }) {
  const startAt = useRef<number | null>(null);
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 10], fov: isMobile ? 46 : 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.0 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Starter started={started} startAt={startAt} />
      <Suspense fallback={null}>
        <Studio />
        <Ready />
        <Rig>
          <HeroCrest startAt={startAt} isMobile={isMobile} />
          {ITEMS.filter((it) => !(isMobile && it.hideMobile)).map((it) => (
            <Piece key={it.key} item={it} startAt={startAt} isMobile={isMobile} />
          ))}
          <ContactShadows position={[0, isMobile ? -3.9 : -2.75, 0]} scale={10} blur={2.6} opacity={0.5} far={3.5} resolution={512} color="#000000" />
        </Rig>
      </Suspense>
    </Canvas>
  );
}
