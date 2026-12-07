"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LEVELS } from "@/lib/data";
import { EASE } from "./motion";

const WEEKS = [0, 3, 6, 9, 13, 17, 22, 28, 36];

/**
 * The nine-level rider ladder, drawn as a line of show-jump fences that rise with each level.
 * Tap or hover a fence to see what a rider at that level can do and how long it usually takes.
 */
export function Ladder({ dark }: { dark?: boolean }) {
  const [sel, setSel] = useState(0);
  const L = LEVELS[sel];
  return (
    <div className={`rounded-[6px] p-5 ring-1 sm:p-8 ${dark ? "bg-bg/[0.04] ring-bg/10" : "bg-paper ring-ink/10"}`}>
      <div className="flex h-[200px] items-end gap-1.5 sm:h-[240px] sm:gap-3" role="tablist" aria-label="Rider levels">
        {LEVELS.map((l, i) => {
          const on = i === sel;
          const done = i < sel;
          const h = 24 + i * 9;
          return (
            <button
              key={l.n}
              role="tab"
              aria-selected={on}
              aria-label={`Level ${l.n}: ${l.name}`}
              onMouseEnter={() => setSel(i)}
              onFocus={() => setSel(i)}
              onClick={() => setSel(i)}
              className="group relative flex h-full flex-1 flex-col items-center justify-end"
            >
              {/* the fence: two wings and a pole set at this level's height */}
              <span className="relative w-full" style={{ height: `${h}%` }}>
                <span className={`absolute bottom-0 left-0 w-[3px] rounded-t-sm transition-colors sm:w-1 ${on ? "bg-accent" : dark ? "bg-bg/30" : "bg-ink/25"}`} style={{ height: "100%" }} />
                <span className={`absolute bottom-0 right-0 w-[3px] rounded-t-sm transition-colors sm:w-1 ${on ? "bg-accent" : dark ? "bg-bg/30" : "bg-ink/25"}`} style={{ height: "100%" }} />
                <motion.span
                  className="absolute left-0 right-0 top-1 h-[5px] rounded-full sm:h-[7px]"
                  animate={{ backgroundColor: on ? "#9c2b2f" : done ? "#c9a24a" : dark ? "rgba(242,235,221,0.25)" : "rgba(19,40,31,0.18)", y: on ? -6 : 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ backgroundImage: on || done ? "repeating-linear-gradient(90deg, transparent 0 10px, rgba(251,247,239,0.85) 10px 20px)" : undefined }}
                />
              </span>
              <span className={`mt-3 font-display text-[22px] font-semibold leading-none transition-colors sm:text-[28px] ${on ? "text-accent" : dark ? "text-bg/50 group-hover:text-bg" : "text-ink/40 group-hover:text-ink"}`}>{l.n}</span>
            </button>
          );
        })}
      </div>
      <div className={`mt-6 border-t pt-6 ${dark ? "border-bg/15" : "border-ink/15"}`}>
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3, ease: EASE }} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${dark ? "text-pop" : "text-accent"}`}>
                Level {L.n} · {L.gait}
              </p>
              <p className="mt-2 font-display text-[clamp(30px,3.6vw,44px)] font-semibold leading-none">{L.name}</p>
              <p className={`mt-3 max-w-[52ch] text-[16.5px] ${dark ? "text-bg/75" : "text-ink/75"}`}>{L.can}</p>
            </div>
            <p className={`text-right font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-bg/55" : "text-muted"}`}>
              {sel === 0 ? "Your first ride" : `About ${WEEKS[sel]} weeks in`}
              <span className="block normal-case tracking-normal opacity-80">riding twice a week</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
