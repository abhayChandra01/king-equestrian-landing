"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Calendar, Minus, Plus } from "lucide-react";

const EASE = [0.23, 1, 0.32, 1] as const;

type Tone = "light" | "dark";

const surface = {
  light: {
    field: "bg-paper/80 border-ink/10 hover:border-ink/20 data-[focus=true]:border-ink/40 data-[focus=true]:bg-paper",
    label: "text-muted",
    value: "text-ink",
    pop: "bg-paper/95 border-ink/10 text-ink shadow-[0_24px_60px_-20px_rgba(22,23,26,0.35),0_0_0_1px_rgba(22,23,26,0.04)]",
    hover: "bg-ink/[0.05]",
    hoverCls: "hover:bg-ink/[0.05]",
    ring: "shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-accent)_18%,transparent)]",
  },
  dark: {
    field: "bg-white/[0.04] border-white/10 hover:border-white/20 data-[focus=true]:border-white/35 data-[focus=true]:bg-white/[0.07]",
    label: "text-bg/45",
    value: "text-bg",
    pop: "bg-ink-2/95 border-white/10 text-bg shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]",
    hover: "bg-white/[0.06]",
    hoverCls: "hover:bg-white/[0.06]",
    ring: "shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-pop)_25%,transparent)]",
  },
};

function useClickOutside(ref: React.RefObject<HTMLElement | null>, on: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const f = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) on();
    };
    document.addEventListener("pointerdown", f);
    return () => document.removeEventListener("pointerdown", f);
  }, [ref, on, active]);
}

/* ----------------------------------------------------------------- TextField */

export function TextField({
  label,
  value,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
  prefix,
  hint,
  required,
  tone = "light",
  multiline,
  maxLength,
  name,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: "numeric" | "text" | "email" | "tel";
  autoComplete?: string;
  prefix?: string;
  hint?: string;
  required?: boolean;
  tone?: Tone;
  multiline?: boolean;
  maxLength?: number;
  name?: string;
}) {
  const id = useId();
  const [focus, setFocus] = useState(false);
  const s = surface[tone];
  const floated = focus || value.length > 0;
  const common = {
    id,
    name,
    value,
    required,
    maxLength,
    autoComplete,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className: `peer w-full bg-transparent text-[15px] outline-none ${s.value} ${multiline ? "min-h-[96px] resize-none px-4 pb-3 pt-7" : "h-full px-4 pt-4"} ${prefix ? "pl-[3.25rem]" : ""}`,
  };
  return (
    <div>
      <div
        data-focus={focus}
        className={`relative rounded-[var(--r-field)] border transition-[border-color,background-color,box-shadow] duration-200 ${s.field} ${focus ? s.ring : ""} ${multiline ? "" : "h-[58px]"}`}
      >
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 origin-left transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${s.label} ${
            floated ? "top-2.5 text-[11px] font-medium tracking-wide" : multiline ? "top-4 text-[15px]" : "top-1/2 -translate-y-1/2 text-[15px]"
          }`}
        >
          {label}
          {required && <span className="ml-0.5 opacity-60">*</span>}
        </label>
        {prefix && (
          <span className={`pointer-events-none absolute left-4 font-mono text-sm transition-opacity ${s.label} ${multiline ? "top-7" : "top-[30px]"} ${floated ? "opacity-100" : "opacity-0"}`}>
            {prefix}
          </span>
        )}
        {multiline ? (
          <textarea {...common} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input {...common} type={type} inputMode={inputMode} onChange={(e) => onChange(e.target.value)} />
        )}
      </div>
      {hint && <p className={`mt-1.5 px-1 text-xs ${s.label}`}>{hint}</p>}
    </div>
  );
}

/* ----------------------------------------------------------------- Select */

export type Option = { value: string; label: string; hint?: string };

export function Select({
  label,
  value,
  onChange,
  options,
  tone = "light",
  compact,
  placeholder = "Choose",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  tone?: Tone;
  compact?: boolean;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();
  const s = surface[tone];
  const current = options.find((o) => o.value === value);
  useClickOutside(ref, () => setOpen(false), open);

  useEffect(() => {
    if (open) setActive(Math.max(0, options.findIndex((o) => o.value === value)));
  }, [open, options, value]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) {
        onChange(options[active].value);
        setOpen(false);
      } else setOpen(true);
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        data-focus={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className={`press flex w-full items-center justify-between gap-3 rounded-[var(--r-field)] border text-left transition-[border-color,background-color,box-shadow] duration-200 ${s.field} ${open ? s.ring : ""} ${compact ? "h-11 rounded-full px-4" : "h-[58px] px-4"}`}
      >
        {compact ? (
          <span className={`text-sm font-medium ${s.value}`}>
            <span className={s.label}>{label}: </span>
            {current?.label ?? placeholder}
          </span>
        ) : (
          <span className="flex flex-col">
            <span className={`text-[11px] font-medium tracking-wide ${s.label}`}>{label}</span>
            <span className={`text-[15px] ${current ? s.value : s.label}`}>{current?.label ?? placeholder}</span>
          </span>
        )}
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25, ease: EASE }} className={s.label}>
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.97, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, scale: 0.98, filter: "blur(2px)", transition: { duration: 0.12 } }}
            transition={{ duration: 0.2, ease: EASE }}
            style={{ transformOrigin: "top center" }}
            className={`absolute left-0 right-0 z-30 mt-2 min-w-[200px] overflow-hidden rounded-[var(--r-field)] border p-1.5 backdrop-blur-xl ${s.pop}`}
          >
            {options.map((o, i) => {
              const selected = o.value === value;
              return (
                <li
                  key={o.value}
                  role="option"
                  aria-selected={selected}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className="relative flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm"
                >
                  {active === i && <motion.span layoutId={`${listId}-hl`} className={`absolute inset-0 rounded-xl ${s.hover}`} transition={{ type: "spring", duration: 0.25, bounce: 0 }} />}
                  <span className="relative">
                    <span className="block font-medium">{o.label}</span>
                    {o.hint && <span className={`block text-xs ${s.label}`}>{o.hint}</span>}
                  </span>
                  {selected && <Check size={15} className="relative text-accent" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------------------------------------------- DatePicker */

const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function iso(d: Date) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}

export function DatePicker({ label, value, onChange, tone = "light" }: { label: string; value: string; onChange: (v: string) => void; tone?: Tone }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const s = surface[tone];
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [dir, setDir] = useState(1);
  useClickOutside(ref, () => setOpen(false), open);

  const days = useMemo(() => {
    const first = new Date(view);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))];
  }, [view]);

  const shown = value ? new Date(value + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        data-focus={open}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`press flex h-[58px] w-full items-center justify-between rounded-[var(--r-field)] border px-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${s.field} ${open ? s.ring : ""}`}
      >
        <span className="flex flex-col">
          <span className={`text-[11px] font-medium tracking-wide ${s.label}`}>{label}</span>
          <span className={`text-[15px] ${shown ? s.value : s.label}`}>{shown || "Pick a date"}</span>
        </span>
        <Calendar size={16} className={s.label} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Choose a date"
            initial={{ opacity: 0, y: -4, scale: 0.97, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.22, ease: EASE }}
            style={{ transformOrigin: "top left" }}
            className={`absolute left-0 z-30 mt-2 w-[300px] rounded-[var(--r-field)] border p-3 backdrop-blur-xl ${s.pop}`}
          >
            <div className="flex items-center justify-between px-1 pb-2">
              <button
                type="button"
                disabled={!canPrev}
                onClick={() => {
                  setDir(-1);
                  setView(new Date(view.getFullYear(), view.getMonth() - 1, 1));
                }}
                className={`press grid h-8 w-8 place-items-center rounded-full disabled:opacity-25 ${s.hoverCls}`}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="relative h-5 flex-1 overflow-hidden text-center text-sm font-semibold">
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.span
                    key={view.toISOString()}
                    custom={dir}
                    initial={{ x: dir * 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: dir * -30, opacity: 0 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="absolute inset-0"
                  >
                    {view.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDir(1);
                  setView(new Date(view.getFullYear(), view.getMonth() + 1, 1));
                }}
                className={`press grid h-8 w-8 place-items-center rounded-full ${s.hoverCls}`}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className={`grid grid-cols-7 text-center text-[11px] font-medium ${s.label}`}>
              {WEEK.map((w) => (
                <span key={w} className="py-1.5">
                  {w}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-0.5">
              {days.map((d, i) => {
                if (!d) return <span key={`e${i}`} />;
                const past = d < today;
                const sel = value === iso(d);
                const isToday = iso(d) === iso(today);
                return (
                  <button
                    type="button"
                    key={iso(d)}
                    disabled={past}
                    onClick={() => {
                      onChange(iso(d));
                      setOpen(false);
                    }}
                    className={`press relative grid aspect-square place-items-center rounded-xl text-sm tabular transition-colors disabled:opacity-25 ${sel ? "" : `${s.hoverCls}`}`}
                  >
                    {sel && <motion.span layoutId="date-sel" className="absolute inset-0 rounded-xl bg-accent" transition={{ type: "spring", duration: 0.3, bounce: 0.15 }} />}
                    <span className={`relative ${sel ? "font-semibold text-white" : ""}`}>{d.getDate()}</span>
                    {isToday && !sel && <span className="absolute bottom-1 h-1 w-1 rounded-full bg-accent" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ----------------------------------------------------------------- NumberField */

export function NumberField({
  label,
  value,
  onChange,
  min = 1,
  max = 500,
  step = 1,
  tone = "light",
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  tone?: Tone;
}) {
  const s = surface[tone];
  const [dir, setDir] = useState(1);
  const set = (v: number) => {
    setDir(v > value ? 1 : -1);
    onChange(Math.max(min, Math.min(max, v)));
  };
  return (
    <div className={`flex h-[58px] items-center justify-between rounded-[var(--r-field)] border pl-4 pr-2 ${s.field}`}>
      <span className="flex flex-col">
        <span className={`text-[11px] font-medium tracking-wide ${s.label}`}>{label}</span>
        <span className={`relative h-[22px] overflow-hidden font-mono text-[15px] tabular ${s.value}`}>
          <AnimatePresence mode="popLayout" initial={false} custom={dir}>
            <motion.span
              key={value}
              className="inline-block"
              initial={{ y: dir * 14, opacity: 0, filter: "blur(2px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: dir * -14, opacity: 0, filter: "blur(2px)" }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
      <span className="flex gap-1">
        <button type="button" onClick={() => set(value - step)} disabled={value <= min} className={`press grid h-10 w-10 place-items-center rounded-xl disabled:opacity-30 ${tone === "dark" ? "bg-white/[0.06] hover:bg-white/10" : "bg-ink/5 hover:bg-ink/10"}`} aria-label={`Fewer ${label.toLowerCase()}`}>
          <Minus size={15} />
        </button>
        <button type="button" onClick={() => set(value + step)} disabled={value >= max} className={`press grid h-10 w-10 place-items-center rounded-xl disabled:opacity-30 ${tone === "dark" ? "bg-white/[0.06] hover:bg-white/10" : "bg-ink/5 hover:bg-ink/10"}`} aria-label={`More ${label.toLowerCase()}`}>
          <Plus size={15} />
        </button>
      </span>
    </div>
  );
}

/* ----------------------------------------------------------------- Checkbox */

export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`press mt-px grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[7px] border-[1.5px] transition-colors duration-200 ${checked ? "border-ink bg-ink" : "border-ink/25 bg-paper/70 hover:border-ink/50"}`}
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3">
          <motion.path
            d="M2.4 6.4l2.3 2.2L9.6 3.6"
            fill="none"
            stroke="#f5eee2"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          />
        </svg>
      </button>
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}

/* ----------------------------------------------------------------- Segmented */

export function Segmented<T extends string>({ options, value, onChange, id }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; id: string }) {
  return (
    <div role="radiogroup" className="inline-flex h-11 items-center rounded-[var(--r-field)] border border-ink/10 bg-paper/70 p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`press relative h-full rounded-[10px] px-3.5 text-[13px] font-medium transition-colors ${active ? "text-bg" : "text-ink/70 hover:text-ink"}`}
          >
            {active && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-[10px] bg-ink" transition={{ type: "spring", duration: 0.35, bounce: 0.12 }} />}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
