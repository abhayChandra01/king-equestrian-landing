"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Mark } from "./Logo";

const IntroCtx = createContext<{ done: boolean }>({ done: true });
export const useIntro = () => useContext(IntroCtx);

const EASE = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.83, 0, 0.17, 1] as const;
const MIN_MS = 3400;
const MAX_MS = 9000;

// A 20 × 40 m dressage arena drawn at 10 px a metre, with its letters.
const W = 200;
const H = 400;
const LETTERS: { l: string; x: number; y: number; at: number }[] = [
  { l: "A", x: 100, y: 412, at: 0 },
  { l: "X", x: 100, y: 200, at: 0.13 },
  { l: "C", x: 100, y: -12, at: 0.26 },
  { l: "M", x: 212, y: 60, at: 0.33 },
  { l: "B", x: 212, y: 200, at: 0.46 },
  { l: "F", x: 212, y: 340, at: 0.6 },
  { l: "K", x: -12, y: 340, at: 0.75 },
  { l: "E", x: -12, y: 200, at: 0.86 },
  { l: "H", x: -12, y: 60, at: 0.97 },
];
// The test: enter at A, down the centre line, track right at C, round the arena, finish at H.
const TEST = "M100 400 L100 200 L100 22 Q100 10 112 10 L178 10 Q190 10 190 22 L190 378 Q190 390 178 390 L22 390 Q10 390 10 378 L10 60";
const STATUS = ["Enter at A, working trot", "Down the centre line", "Track right at C", "Medium walk across the long side", "Canter on the left rein", "Halt at H. Salute."];

/**
 * Homepage loader: a dressage test ridden on a miniature arena. The rider's dot follows the
 * test while the 3D hero compiles, each marker letter lights as it is passed, and the rider only
 * halts at H once HeroScene reports its first frames ("venue:scene-ready"). The stable door then
 * opens: the top half swings up, the bottom half drops away.
 */
export function IntroProvider({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [phase, setPhase] = useState<"loading" | "landed" | "leaving" | "gone">(isHome ? "loading" : "gone");
  const [done, setDone] = useState(!isHome);
  const [p, setP] = useState(0);
  const [pt, setPt] = useState({ x: 100, y: 400, a: -90 });
  const pathRef = useRef<SVGPathElement>(null);
  const ready = useRef(false);
  const ran = useRef(false);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    const f = () => (ready.current = true);
    window.addEventListener("venue:scene-ready", f);
    return () => window.removeEventListener("venue:scene-ready", f);
  }, []);

  useEffect(() => {
    if (ran.current && phaseRef.current === "gone") return;
    ran.current = true;
    if (!isHome || reduce) {
      setPhase("gone");
      setDone(true);
      document.documentElement.dataset.intro = "done";
      return;
    }
    document.documentElement.classList.add("intro-lock");
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let last = start;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const tick = (now: number) => {
      const el = now - start;
      const dt = Math.min(100, now - last);
      last = now;
      const timeP = Math.min(1, el / MIN_MS);
      const curve = timeP < 0.5 ? 2 * timeP * timeP : 1 - Math.pow(-2 * timeP + 2, 2) / 2;
      const cap = ready.current || el > MAX_MS ? 1 : 0.92;
      const target = Math.min(cap, curve);
      shown += (target - shown) * (1 - Math.exp(-dt / 120));
      if (target === 1 && (shown > 0.996 || el > MAX_MS + 600)) shown = 1;
      setP(shown);
      if (shown < 1) raf = requestAnimationFrame(tick);
      else {
        timers.push(setTimeout(() => setPhase("landed"), 100));
        timers.push(setTimeout(() => setPhase("leaving"), 1000));
        timers.push(setTimeout(() => setDone(true), 1350));
        timers.push(
          setTimeout(() => {
            setPhase("gone");
            document.documentElement.classList.remove("intro-lock");
            document.documentElement.dataset.intro = "done";
          }, 2300)
        );
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [isHome, reduce]);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const a = path.getPointAtLength(p * len);
    const b = path.getPointAtLength(Math.min(len, p * len + 2));
    setPt({ x: a.x, y: a.y, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI });
  }, [p]);

  const landed = phase === "landed" || phase === "leaving";
  const leaving = phase === "leaving";
  const passed = LETTERS.filter((L) => p >= L.at - 0.005);
  const current = landed ? "H" : passed[passed.length - 1]?.l ?? "A";
  const status = landed ? STATUS[5] : STATUS[Math.min(4, Math.floor(p * 5))];

  return (
    <IntroCtx.Provider value={{ done }}>
      {children}
      {phase !== "gone" && (
        <div className="fixed inset-0 z-[100] overflow-hidden text-bg" aria-hidden>
          {/* Dutch stable door: two halves */}
          <motion.div className="green-field absolute inset-x-0 top-0 h-[50.5%]" initial={false} animate={leaving ? { y: "-102%" } : { y: "0%" }} transition={{ duration: 1.05, ease: EASE_IN_OUT }}>
            <div className="absolute inset-x-6 bottom-0 h-px bg-pop/40" />
          </motion.div>
          <motion.div className="green-field absolute inset-x-0 bottom-0 h-[50%]" initial={false} animate={leaving ? { y: "102%" } : { y: "0%" }} transition={{ duration: 1.05, ease: EASE_IN_OUT, delay: 0.06 }} />

          <motion.div className="absolute inset-0 flex flex-col" animate={leaving ? { opacity: 0, scale: 0.97 } : { opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="flex items-center justify-between px-5 pt-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-bg/50 sm:px-8 sm:pt-7">
              <span className="flex items-center gap-2.5">
                <Mark className="h-8 w-8" tone="pop" />
                Kings Equestrian
              </span>
              <span className="hidden sm:inline">Preliminary test · 20 × 40 m</span>
            </div>

            <div className="flex flex-1 items-center justify-center gap-[6vw] px-6 max-sm:flex-col max-sm:gap-6">
              <svg viewBox="-34 -34 268 468" className="h-[min(58vh,520px)] w-auto max-sm:h-[44vh]" fill="none">
                <motion.rect x="0" y="0" width={W} height={H} rx="2" stroke="#f2ebdd" strokeOpacity="0.5" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: EASE }} />
                <rect x="4" y="4" width={W - 8} height={H - 8} fill="#c9a24a" fillOpacity="0.06" />
                <path d="M100 0 V400" stroke="#f2ebdd" strokeOpacity="0.1" strokeDasharray="3 6" />
                <path d="M0 200 H200" stroke="#f2ebdd" strokeOpacity="0.08" strokeDasharray="3 6" />
                {/* the test line, ghosted, then inked in brass as it's ridden */}
                <path d={TEST} stroke="#f2ebdd" strokeOpacity="0.14" strokeWidth="1.5" />
                <path ref={pathRef} d={TEST} stroke="#c9a24a" strokeWidth="2.5" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
                {/* hoofprints trailing behind the rider */}
                {LETTERS.map((L) => {
                  const lit = p >= L.at - 0.005 || landed;
                  const isX = L.l === "X";
                  return (
                    <g key={L.l}>
                      {isX ? (
                        <circle cx={L.x} cy={L.y} r={lit ? 5 : 3} fill={lit ? "#c9a24a" : "#f2ebdd"} fillOpacity={lit ? 1 : 0.3} style={{ transition: "all .4s" }} />
                      ) : (
                        <>
                          <rect x={L.x - 11} y={L.y - 13} width="22" height="26" rx="2" fill={lit ? "#f2ebdd" : "transparent"} stroke="#f2ebdd" strokeOpacity={lit ? 1 : 0.35} style={{ transition: "all .4s" }} />
                          <text x={L.x} y={L.y + 6} textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-cormorant), serif" fill={lit ? "#13281f" : "#f2ebdd"} fillOpacity={lit ? 1 : 0.5} style={{ transition: "all .4s" }}>
                            {L.l}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
                <g transform={`translate(${pt.x} ${pt.y}) rotate(${pt.a})`}>
                  <ellipse cx="0" cy="0" rx="9" ry="4.5" fill="#f2ebdd" />
                  <circle cx="9" cy="0" r="3" fill="#f2ebdd" />
                  <circle cx="0" cy="0" r="2.6" fill="#9c2b2f" />
                </g>
                {landed && <motion.circle cx="10" cy="60" r="10" stroke="#c9a24a" strokeWidth="2" initial={{ scale: 0.3, opacity: 1 }} animate={{ scale: 3.2, opacity: 0 }} transition={{ duration: 0.9, ease: EASE }} style={{ transformOrigin: "10px 60px" }} />}
              </svg>

              <div className="flex flex-col items-start max-sm:items-center">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bg/45">At marker</p>
                <div className="relative h-[clamp(110px,22vmin,200px)] w-[clamp(90px,17vmin,160px)] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={current}
                      className="absolute inset-0 font-display text-[clamp(110px,22vmin,200px)] font-semibold italic leading-none text-pop max-sm:text-center"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%", transition: { duration: 0.5, ease: EASE } }}
                      exit={{ y: "-100%", transition: { duration: 0.3, ease: "easeIn" } }}
                    >
                      {current}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="relative mt-2 h-5 w-72 overflow-hidden max-sm:text-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={status}
                      className={`absolute inset-0 font-mono text-[11px] uppercase tracking-[0.2em] ${landed ? "text-pop" : "text-bg/60"}`}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1, transition: { duration: 0.35, ease: EASE } }}
                      exit={{ y: "-100%", opacity: 0, transition: { duration: 0.18 } }}
                    >
                      {status}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="mt-5 h-px w-56 bg-bg/15 max-sm:w-48">
                  <div className="h-full bg-pop" style={{ width: `${p * 100}%` }} />
                </div>
                <p className="mt-2 font-mono text-[10.5px] tabular tracking-[0.2em] text-bg/40">{String(Math.round(p * 100)).padStart(3, "0")} / 100 · score sheet</p>
              </div>
            </div>

            <div className="flex items-center justify-between px-5 pb-6 font-mono text-[10.5px] uppercase tracking-[0.22em] text-bg/35 sm:px-8">
              <span>Off Sarjapura Road</span>
              <span className="hidden sm:inline">Riders of every age</span>
              <span className="hidden sm:inline">8 acres · 4 centres</span>
            </div>
          </motion.div>
        </div>
      )}
    </IntroCtx.Provider>
  );
}
