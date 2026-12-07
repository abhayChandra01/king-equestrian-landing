"use client";

import { AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Eyebrow } from "../ui";
import { EASE } from "../motion";

type Leg = "LF" | "RF" | "LH" | "RH";
type Gait = { id: string; name: string; beats: number; stride: number; kmh: string; feel: string; level: string; hits: Record<Leg, number[]> };

// When each hoof lands, as a fraction of one stride.
const GAITS: Gait[] = [
  { id: "walk", name: "Walk", beats: 4, stride: 1.6, kmh: "≈ 6 km/h", feel: "Four even beats. The horse always has two or three feet on the ground, so it's the gait every rider starts in.", level: "Levels 1–2", hits: { LH: [0], LF: [0.25], RH: [0.5], RF: [0.75] } },
  { id: "trot", name: "Trot", beats: 2, stride: 0.9, kmh: "≈ 13 km/h", feel: "Two beats, diagonal pairs landing together. It's bouncy, which is why you learn to rise with it.", level: "Levels 3–4", hits: { LH: [0], RF: [0], RH: [0.5], LF: [0.5] } },
  { id: "canter", name: "Canter", beats: 3, stride: 0.8, kmh: "≈ 20 km/h", feel: "Three beats and a moment of flight. It rocks rather than bounces. Most riders say it's the best feeling in riding.", level: "Levels 5–8", hits: { RH: [0], LH: [0.33], RF: [0.33], LF: [0.62] } },
  { id: "gallop", name: "Gallop", beats: 4, stride: 0.55, kmh: "≈ 45 km/h", feel: "Four fast beats, then all four feet off the ground. Only on trails and only with experienced riders.", level: "Level 9 and trails", hits: { RH: [0], LH: [0.12], RF: [0.3], LF: [0.42] } },
];
const LEGS: { k: Leg; label: string }[] = [
  { k: "LF", label: "Left fore" },
  { k: "RF", label: "Right fore" },
  { k: "LH", label: "Left hind" },
  { k: "RH", label: "Right hind" },
];

type Print = { id: number; x: number; leg: Leg };

function Shoe({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 20 22" className={className} style={style} aria-hidden>
      <path d="M4 20 C1 14 1 3 10 2 C19 3 19 14 16 20" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The gait metronome. Pick a gait and watch which hoof lands when, on a looping stride timeline,
 * while hoofprints stamp out along the track below. It's the rhythm coaches teach you to feel.
 */
export function Gaits() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px" });
  const [gid, setGid] = useState("walk");
  const gait = GAITS.find((g) => g.id === gid)!;
  const phase = useMotionValue(0);
  const playX = useTransform(phase, (p) => `${p * 100}%`);
  const [flash, setFlash] = useState<Record<Leg, number>>({ LF: 0, RF: 0, LH: 0, RH: 0 });
  const [prints, setPrints] = useState<Print[]>([]);
  const last = useRef(0);
  const dist = useRef(0);
  const nid = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!inView || reduce) return;
    const dt = Math.min(delta, 50) / 1000;
    const prev = phase.get();
    let p = prev + dt / gait.stride;
    const wrapped = p >= 1;
    if (wrapped) p -= 1;
    phase.set(p);
    dist.current += dt * (gait.id === "walk" ? 6 : gait.id === "trot" ? 11 : gait.id === "canter" ? 15 : 22);
    const landed: Leg[] = [];
    (Object.keys(gait.hits) as Leg[]).forEach((leg) => {
      gait.hits[leg].forEach((h) => {
        const crossed = wrapped ? h >= prev || h < p : h >= prev && h < p;
        if (crossed) landed.push(leg);
      });
    });
    if (landed.length) {
      const now = performance.now();
      setFlash((f) => {
        const n = { ...f };
        landed.forEach((l) => (n[l] = now));
        return n;
      });
      setPrints((ps) => [...ps.slice(-15), ...landed.map((leg) => ({ id: nid.current++, x: dist.current, leg }))]);
    }
    last.current = p;
  });

  const offset = prints.length ? prints[prints.length - 1].x : 0;

  return (
    <section ref={ref} className="green-field relative overflow-hidden py-24 text-bg sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <Eyebrow dark>Feel the rhythm</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(42px,6vw,84px)] font-semibold leading-[0.92]">
              Every gait has a <span className="italic text-pop">beat.</span> Riding is learning to hear it.
            </h2>
          </div>
          <p className="max-w-[52ch] text-[17px] text-bg/70 lg:justify-self-end">
            Pick a gait. The lanes show which hoof lands when, over one stride, and the track below prints each footfall. Coaches teach you to count these out loud on your first rides.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Gaits">
          {GAITS.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === gid}
              onClick={() => {
                setGid(g.id);
                setPrints([]);
              }}
              className={`press relative h-12 rounded-[4px] px-5 font-display text-[22px] font-semibold transition-colors ${g.id === gid ? "text-ink" : "text-bg/70 ring-1 ring-bg/20 hover:text-bg hover:ring-bg/50"}`}
            >
              {g.id === gid && <motion.span layoutId="gait-tab" className="absolute inset-0 rounded-[4px] bg-pop" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />}
              <span className="relative">{g.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-[6px] bg-bg/[0.04] p-4 ring-1 ring-bg/10 sm:p-6">
            <div className="relative">
              {LEGS.map(({ k, label }) => {
                return (
                  <div key={k} className="flex items-center gap-3 border-b border-bg/10 py-3 last:border-b-0">
                    <span className="w-24 shrink-0 font-mono text-[10.5px] uppercase tracking-[0.14em] text-bg/55 sm:w-28">{label}</span>
                    <div className="relative h-8 flex-1">
                      <div className="absolute inset-y-1/2 left-0 right-0 h-px bg-bg/15" />
                      <motion.div aria-hidden className="pointer-events-none absolute -bottom-3 -top-3 w-px bg-accent" style={{ left: playX }} />
                      {gait.hits[k].map((h) => (
                        <motion.span key={`${gid}${k}${h}`} layout initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${h * 100}%` }}>
                          <span key={flash[k]} className="hit-shoe block text-bg/45">
                            <Shoe className="h-7 w-7" />
                          </span>
                        </motion.span>
                      ))}
                    </div>
                    <span key={flash[k]} className="hit-dot h-7 w-7 shrink-0 rounded-full bg-bg/10" />
                  </div>
                );
              })}
            </div>
            {/* the track */}
            <div className="relative mt-6 h-24 overflow-hidden rounded-[4px] bg-[#d9c7a3] text-[#7a5a35]" aria-hidden>
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#7a5a35 0.8px, transparent 1px)", backgroundSize: "7px 7px" }} />
              <AnimatePresence initial={false}>
                {prints.map((pr) => {
                  const left = pr.leg[0] === "L";
                  const fore = pr.leg[1] === "F";
                  return (
                    <motion.span
                      key={pr.id}
                      initial={{ opacity: 0, scale: 1.6 }}
                      animate={{ opacity: 0.85, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute"
                      style={{ right: `calc(${(offset - pr.x) * 14}px + 8%)`, top: left ? "22%" : "58%" }}
                    >
                      <Shoe className="h-5 w-5" style={{ transform: `rotate(90deg) translateY(${fore ? 0 : 6}px)` }} />
                    </motion.span>
                  );
                })}
              </AnimatePresence>
              <span className="absolute bottom-2 left-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7a5a35]/70">Arena sand · direction of travel →</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={gid} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }} className="flex flex-col">
              <p className="font-display text-[clamp(90px,11vw,150px)] font-semibold italic leading-[0.8] text-pop">{gait.beats}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-bg/55">beats per stride · {gait.kmh}</p>
              <p className="mt-6 text-[17px] text-bg/80">{gait.feel}</p>
              <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-pop">Taught at {gait.level}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
