"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Plus } from "lucide-react";

const EASE = [0.23, 1, 0.32, 1] as const;

/** One-open-at-a-time FAQ list with a smooth height reveal and a rotating plus. */
export function Accordion({ items, tone = "dark" }: { items: { q: string; a: string }[]; tone?: "dark" | "light" }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  const line = tone === "dark" ? "border-white/10" : "border-ink/12";
  const sub = tone === "dark" ? "text-bg/65" : "text-muted";
  return (
    <ul className={`border-t ${line}`}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className={`border-b ${line}`}>
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(on ? null : i)}
              className="group flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-display text-[17px] font-medium tracking-[-0.02em] sm:text-[19px]">{it.q}</span>
              <motion.span
                animate={{ rotate: on ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-[10px] transition-colors ${on ? "bg-accent text-bg" : tone === "dark" ? "bg-white/[0.06] group-hover:bg-white/10" : "bg-ink/5 group-hover:bg-ink/10"}`}
              >
                <Plus size={16} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`${id}-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className={`max-w-xl pb-6 pr-12 leading-relaxed ${sub}`}>{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
