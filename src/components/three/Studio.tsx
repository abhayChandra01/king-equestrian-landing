"use client";

import { Environment, Lightformer } from "@react-three/drei";

// Tack-room lighting: a warm skylight overhead, two tall strips for the brass and steel
// edges, a parchment bounce from the front and a hunter-green kicker from behind.
export function Studio({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.2 * intensity} />
      <directionalLight position={[4, 6, 5]} intensity={1.6 * intensity} color="#fff5e4" />
      <directionalLight position={[-5, 1, -4]} intensity={0.8 * intensity} color="#9fd1b3" />
      <Environment resolution={512} frames={1}>
        <color attach="background" args={["#0e1310"]} />
        <Lightformer form="rect" intensity={4.2} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 6, 1]} color="#fff8ea" />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[1.2, 8, 1]} color="#f4f1ff" />
        <Lightformer form="rect" intensity={2.4} position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[1.2, 8, 1]} color="#ffe2b0" />
        <Lightformer form="rect" intensity={1.2} position={[0, 0, 7]} scale={[8, 2, 1]} color="#f2ebdd" />
        <Lightformer form="ring" intensity={1.5} position={[-4, -2, -5]} scale={4} color="#2b5641" />
        <Lightformer form="rect" intensity={0.6} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#c9a24a" />
      </Environment>
    </>
  );
}
