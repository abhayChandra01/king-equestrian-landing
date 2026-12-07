"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useIntro } from "../Intro";
import { Button } from "../ui";
import { EASE } from "../motion";
import { inr, PROGRAMMES, VENUE } from "@/lib/data";

const HeroScene = dynamic(() => import("../three/HeroScene"), { ssr: false });
const TRIAL = PROGRAMMES.find((p) => p.id === "trial")!;

function Line({ children, delay, show, className = "" }: { children: React.ReactNode; delay: number; show: boolean; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span className="block" initial={{ y: "110%" }} animate={show ? { y: "0%" } : {}} transition={{ duration: 1.1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const { done } = useIntro();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const f = () => setIsMobile(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const archScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.12]);

  return (
    <section ref={ref} className="linen relative min-h-[100svh] overflow-hidden pt-[110px]">
      <div className="relative z-[1] mx-auto grid min-h-[calc(100svh-110px)] max-w-[1320px] items-center gap-6 px-5 pb-10 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY }} className="relative z-[2] max-lg:pt-4">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={done ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: EASE }} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-7 bg-current" /> Riding school · Sarjapura, Bengaluru
          </motion.p>
          <h1 className="mt-6 font-display text-[clamp(52px,8.4vw,128px)] font-semibold leading-[0.88] tracking-[-0.02em]">
            <Line show={done} delay={0.05}>Learn to ride</Line>
            <Line show={done} delay={0.13}>
              <span className="italic text-accent">properly,</span> at
            </Line>
            <Line show={done} delay={0.21}>any age.</Line>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={done ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }} className="mt-7 max-w-[46ch] text-[18px] text-ink/70">
            Kings Equestrian is an 8-acre riding farm off Sarjapura Road. Start with a {inr(TRIAL.price)} trial ride, then climb a nine-level ladder from your first walk to your first show.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={done ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 0.55 }} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/book" size="lg">
              Book a trial ride · {inr(TRIAL.price)}
            </Button>
            <Button href="/riding" variant="ghost" size="lg">
              Lessons and prices
            </Button>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={done ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 0.75 }} className="mt-12 grid max-w-[520px] max-sm:hidden grid-cols-3 border-t border-ink/15 pt-5">
            {[
              ["Ages", "4 to adult"],
              ["Lessons", "Tue to Sun"],
              ["Kit", "Helmets lent"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 font-display text-[22px] font-semibold leading-tight">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Stable-door arch with the crest and 3D tack inside */}
        <div className="relative h-[min(78svh,720px)] max-lg:h-[62svh] max-lg:-mx-5">
          <motion.div
            style={{ scale: archScale }}
            initial={{ clipPath: "inset(100% 0 0 0 round 400px 400px 0 0)" }}
            animate={done ? { clipPath: "inset(0% 0 0 0 round 400px 400px 0 0)" } : {}}
            transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.05 }}
            className="green-field absolute inset-x-[4%] bottom-0 top-0 overflow-hidden rounded-t-[400px] max-lg:inset-x-5"
          >
            <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden>
              <defs>
                <pattern id="boards" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path d="M0 0 V44" stroke="#f2ebdd" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#boards)" />
            </svg>
            <div className="absolute inset-x-[10%] bottom-[18%] h-px bg-pop/30" />
            <span className="absolute left-1/2 top-[7%] -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-pop/70">Kings Farm · Sarjapura</span>
          </motion.div>
          <div className="absolute inset-0">{isMobile !== null && <HeroScene started={done} isMobile={isMobile} active={visible} />}</div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={done ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 0.9 }} className="absolute bottom-5 left-[8%] right-[8%] flex items-center justify-between rounded-[4px] bg-bg/90 px-4 py-3 text-[14px] shadow-lg backdrop-blur-md max-lg:left-8 max-lg:right-8">
            <span className="flex items-center gap-2">
              <span className="live-dot h-2 w-2 rounded-full bg-hunter" />
              <span className="font-medium">Next trial slots this week</span>
            </span>
            <Link href="/book" className="font-semibold text-accent underline-offset-4 hover:underline">
              Pick a time
            </Link>
          </motion.div>
        </div>
      </div>
      <a href={VENUE.phone.href} className="sr-only">
        Call {VENUE.phone.label}
      </a>
    </section>
  );
}
