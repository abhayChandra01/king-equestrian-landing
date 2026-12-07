"use client";

import { useMemo } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ helpers */

function stripeTexture(a: string, b: string, n = 6) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 16;
  const g = c.getContext("2d")!;
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? b : a;
    g.fillRect((i * 512) / n, 0, 512 / n + 1, 16);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/* ------------------------------------------------------------------ horseshoe */

/** A steel horseshoe: an extruded U with a fullered groove and eight nail holes. */
export function Horseshoe({ metal = "#c9a24a" }: { metal?: string }) {
  const geo = useMemo(() => {
    const outer = 1.0;
    const inner = 0.64;
    const s = new THREE.Shape();
    // Outer edge: from the left heel round the toe to the right heel
    s.moveTo(-0.86, -1.05);
    s.bezierCurveTo(-1.18, -0.2, -1.12, 0.92, 0, outer + 0.02);
    s.bezierCurveTo(1.12, 0.92, 1.18, -0.2, 0.86, -1.05);
    // Right heel
    s.quadraticCurveTo(0.72, -1.16, 0.56, -1.0);
    // Inner edge back to the left heel
    s.bezierCurveTo(0.78, -0.2, 0.72, 0.6, 0, inner);
    s.bezierCurveTo(-0.72, 0.6, -0.78, -0.2, -0.56, -1.0);
    s.quadraticCurveTo(-0.72, -1.16, -0.86, -1.05);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 5, curveSegments: 64 });
    g.center();
    return g;
  }, []);
  const holes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const side = i < 4 ? -1 : 1;
      const k = i % 4;
      const t = 0.18 + k * 0.17;
      const ang = Math.PI / 2 + side * (0.55 + t * 2.0);
      pts.push([Math.cos(ang) * 0.86 * (1 - t * 0.06), Math.sin(ang) * 0.86 + 0.06 - t * 0.12, 0.15]);
    }
    return pts;
  }, []);
  return (
    <group>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color={metal} metalness={1} roughness={0.26} clearcoat={0.5} clearcoatRoughness={0.2} />
      </mesh>
      {holes.map((p, i) => (
        <mesh key={i} position={p} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.035, 0.08, 16]} />
          <meshStandardMaterial color="#1b1a16" roughness={0.6} metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ rosette */

function ruffle(r: number, depth: number, waves: number, thickness: number) {
  const g = new THREE.CylinderGeometry(r, r, thickness, 240, 1, false);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const a = Math.atan2(v.z, v.x);
    const len = Math.hypot(v.x, v.z);
    if (len > 0.001) {
      const k = 1 + Math.sin(a * waves) * depth;
      v.x *= k;
      v.z *= k;
      v.y += Math.cos(a * waves) * depth * 0.6;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** A champion's rosette: two pleated rings, a satin button and two swallow-tail ribbons. */
export function Rosette({ main = "#9c2b2f", trim = "#c9a24a" }: { main?: string; trim?: string }) {
  const outer = useMemo(() => ruffle(1.0, 0.07, 36, 0.06), []);
  const middle = useMemo(() => ruffle(0.74, 0.06, 28, 0.08), []);
  const tail = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.22, 0);
    s.lineTo(0.22, 0);
    s.lineTo(0.22, -1.5);
    s.lineTo(0, -1.3);
    s.lineTo(-0.22, -1.5);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false });
  }, []);
  return (
    <group>
      <mesh geometry={tail} position={[-0.2, -0.2, -0.08]} rotation={[0, 0, 0.22]}>
        <meshPhysicalMaterial color={main} roughness={0.35} sheen={1} sheenColor="#ffd2d2" sheenRoughness={0.4} />
      </mesh>
      <mesh geometry={tail} position={[0.2, -0.2, -0.1]} rotation={[0, 0, -0.22]}>
        <meshPhysicalMaterial color={trim} roughness={0.35} sheen={1} sheenColor="#fff2c8" sheenRoughness={0.4} />
      </mesh>
      <mesh geometry={outer} rotation={[Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial color={trim} roughness={0.32} sheen={1} sheenColor="#fff1c0" sheenRoughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={middle} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.05]}>
        <meshPhysicalMaterial color={main} roughness={0.32} sheen={1} sheenColor="#ffc9c9" sheenRoughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.1]} scale={[1, 1, 0.35]}>
        <sphereGeometry args={[0.44, 64, 32]} />
        <meshPhysicalMaterial color="#fbf7ef" roughness={0.25} clearcoat={0.6} />
      </mesh>
      <mesh position={[0, 0, 0.255]}>
        <torusGeometry args={[0.3, 0.025, 16, 80]} />
        <meshPhysicalMaterial color={trim} metalness={1} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ helmet */

/** A velvet riding hat: a domed shell, a short peak, a top button and a harness strap. */
export function Helmet({ shell = "#13281f" }: { shell?: string }) {
  return (
    <group>
      <mesh scale={[1, 0.92, 1.12]}>
        <sphereGeometry args={[1, 96, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color={shell} roughness={0.85} sheen={1} sheenColor="#5d8f74" sheenRoughness={0.6} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[0.12, 0, 0]} scale={[1, 1, 1.12]}>
        <cylinderGeometry args={[1.22, 1.22, 0.04, 64, 1, false, -0.85, 1.7]} />
        <meshPhysicalMaterial color={shell} roughness={0.45} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, 0.93, 0]}>
        <sphereGeometry args={[0.08, 24, 16]} />
        <meshPhysicalMaterial color={shell} roughness={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} scale={[1, 1.12, 1]}>
        <torusGeometry args={[1.0, 0.035, 12, 120]} />
        <meshPhysicalMaterial color="#c9a24a" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ show jump */

/** A small upright: two striped wings, two painted poles and cups. */
export function Jump() {
  const poleTex = useMemo(() => (typeof document === "undefined" ? null : stripeTexture("#fbf7ef", "#9c2b2f", 8)), []);
  const wingTex = useMemo(() => (typeof document === "undefined" ? null : stripeTexture("#fbf7ef", "#2b5641", 6)), []);
  return (
    <group>
      {[-1.5, 1.5].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[1.6, 0.16, 0.16]} />
            <meshStandardMaterial map={wingTex ?? undefined} roughness={0.55} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.5, 0.06, 0.5]} />
            <meshStandardMaterial color="#2b5641" roughness={0.6} />
          </mesh>
        </group>
      ))}
      {[0.35, 0.95].map((y, i) => (
        <mesh key={y} position={[0, y, 0.1]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 3.0, 32]} />
          <meshStandardMaterial map={poleTex ?? undefined} roughness={0.4} color={i ? "#ffffff" : "#ffffff"} />
        </mesh>
      ))}
      {[-1.42, 1.42].flatMap((x) => [0.35, 0.95].map((y) => (
        <mesh key={`${x}${y}`} position={[x, y - 0.06, 0.1]}>
          <boxGeometry args={[0.12, 0.08, 0.18]} />
          <meshPhysicalMaterial color="#c9a24a" metalness={0.9} roughness={0.3} />
        </mesh>
      )))}
    </group>
  );
}

/* ------------------------------------------------------------------ carrot */

/** A carrot, for the pony-party crowd. */
export function Carrot() {
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push(new THREE.Vector2(0.3 * Math.pow(Math.sin((t * Math.PI) / 2 + 0.05), 0.8) * (1 - t * 0.85) + 0.005, t * 1.6 - 0.8));
    }
    return new THREE.LatheGeometry(pts.reverse(), 48);
  }, []);
  return (
    <group rotation={[0, 0, Math.PI]}>
      <mesh geometry={geo}>
        <meshPhysicalMaterial color="#e2742c" roughness={0.45} clearcoat={0.3} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.sin(i * 1.6) * 0.05, -0.95, Math.cos(i * 1.6) * 0.05]} rotation={[Math.sin(i) * 0.4, i, Math.cos(i * 2) * 0.4]}>
          <coneGeometry args={[0.05, 0.5, 8]} />
          <meshStandardMaterial color="#3f7d3a" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}
