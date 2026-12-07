"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";
import { Carrot, Helmet, Horseshoe, Jump, Rosette } from "./Objects";
import { Studio } from "./Studio";

const MAP = { horseshoe: Horseshoe, rosette: Rosette, helmet: Helmet, jump: Jump, carrot: Carrot };
export type ShowKey = keyof typeof MAP;

/** One object on a turntable. Used for renders and the 404 page. */
export default function Showcase({ obj, spin = true, scale = 1 }: { obj: ShowKey; spin?: boolean; scale?: number }) {
  const C = MAP[obj];
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 34 }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, toneMapping: THREE.NeutralToneMapping }} style={{ position: "absolute", inset: 0 }}>
      <Suspense fallback={null}>
        <Studio />
        <Float speed={spin ? 1.4 : 0} rotationIntensity={0.25} floatIntensity={0.4}>
          <group scale={scale} rotation={[0.15, -0.5, 0]}>
            <C />
          </group>
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={spin} autoRotateSpeed={1.2} />
      </Suspense>
    </Canvas>
  );
}
