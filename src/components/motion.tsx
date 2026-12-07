"use client";

import {
  animate,
  motion,
  MotionValue,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export const EASE = [0.23, 1, 0.32, 1] as const;

/* ---------------------------------------------------------- Split heading */

/** Heading whose words rise out of a mask, one after another, when it scrolls into view. */
export function SplitHeading({
  text,
  className = "",
  as = "h2",
  accent = [],
  accentClass = "text-accent",
  delay = 0,
  immediate,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  accent?: string[];
  accentClass?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  const anim = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-60px" } };
  return (
    <Tag className={className} initial="hidden" {...anim} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${accent.includes(w.replace(/[.,!?]/g, "")) ? accentClass : ""}`}
            variants={{ hidden: { y: "112%", rotate: 3 }, show: { y: "0%", rotate: 0 } }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.055 }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ---------------------------------------------------------- Scrubbed words */

function Word({ children, range, progress, accent }: { children: string; range: [number, number]; progress: MotionValue<number>; accent?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span className={`mr-[0.26em] inline-block ${accent ? "text-accent" : ""}`} style={{ opacity, y }}>
      {children}
    </motion.span>
  );
}

/** Paragraph that inks in word by word as it travels up the viewport. */
export function ScrubText({ text, className = "", accent = [] as string[] }: { text: string; className?: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 1.5 / words.length]} accent={accent.includes(w.replace(/[.,]/g, ""))}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

/* ---------------------------------------------------------- Reveal */

/** Fades and lifts its children into place once, with an optional stagger index. */
export function Reveal({ children, className = "", i = 0, y = 28, as = "div" }: { children: React.ReactNode; className?: string; i?: number; y?: number; as?: "div" | "li" | "article" }) {
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: EASE, delay: i * 0.07 }}
    >
      {children}
    </C>
  );
}

/* ---------------------------------------------------------- Parallax */

export function Parallax({ children, speed = 0.2, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed * 200, speed * -200]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------- Count up */

export function CountUp({ to, prefix = "", suffix = "", className = "", duration = 1.6 }: { to: number; prefix?: string; suffix?: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={`tabular ${className}`}>
      {prefix}
      {v.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ---------------------------------------------------------- Velocity marquee */

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** A marquee whose speed and direction follow how fast and which way you scroll. */
export function VelocityMarquee({ children, base = 2 }: { children: React.ReactNode; base?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const dir = useRef(base > 0 ? 1 : -1);
  const xs = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);
  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * Math.abs(base) * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = base > 0 ? -1 : 1;
    else if (f > 0) dir.current = base > 0 ? 1 : -1;
    move += dir.current * Math.abs(move) * Math.abs(f);
    x.set(x.get() + move);
  });
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div className="flex w-max items-center" style={{ x: xs }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
