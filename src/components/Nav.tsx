"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, MessageCircle, Phone } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Logo } from "./Logo";
import { inr, PROGRAMMES, VENUE } from "@/lib/data";
import { useIntro } from "./Intro";
import { EASE } from "./motion";
import { LINKS, MAIN_SITE, MORE } from "@/lib/nav";

const TRIAL = PROGRAMMES.find((p) => p.id === "trial")!.price;

export function Nav() {
  const pathname = usePathname();
  const { done } = useIntro();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (y < 240) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });
  useEffect(() => setScrolled(window.scrollY > 40), []);
  useEffect(() => setMenu(false), [pathname]);
  const lenis = useLenis();
  useEffect(() => {
    document.documentElement.classList.toggle("menu-lock", menu);
    if (!lenis || !done) return;
    if (menu) lenis.stop();
    else lenis.start();
  }, [menu, lenis, done]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-bg focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={done ? { y: hidden && !menu ? -120 : 0, opacity: 1 } : {}}
        transition={{ duration: 0.55, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Ribbon with hours and phone, collapses once you scroll */}
        <div className={`overflow-hidden bg-ink text-bg/75 transition-[height] duration-500 ${scrolled || menu ? "h-0" : "h-8"}`}>
          <div className="mx-auto flex h-8 max-w-[1320px] items-center justify-between px-5 font-mono text-[10.5px] uppercase tracking-[0.18em] sm:px-8">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-pop" /> <span className="sm:hidden">Tue–Sun · 6–10 am, 3:30–6:30 pm</span><span className="max-sm:hidden">Lessons Tue–Sun · 6–10 am &amp; 3:30–6:30 pm</span>
            </span>
            <a href={VENUE.phone.href} className="hidden hover:text-bg sm:inline">
              {VENUE.phone.label}
            </a>
          </div>
        </div>
        <div className={`relative border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${scrolled && !menu ? "border-ink/10 bg-bg/85 backdrop-blur-xl" : menu ? "border-transparent bg-transparent" : "border-transparent bg-transparent"}`}>
          <nav aria-label="Main" className="mx-auto grid h-[70px] max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8">
            <ul className="hidden items-center gap-1 lg:flex">
              {LINKS.map((l) => {
                const active = pathname.startsWith(l.href);
                return (
                  <li key={l.href}>
                    <Link href={l.href} className={`group relative block px-3 py-2 text-[15px] font-medium transition-colors ${active ? "text-ink" : "text-ink/65 hover:text-ink"}`}>
                      {l.label}
                      <span className={`absolute inset-x-3 bottom-1 h-px origin-left bg-accent transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                    </Link>
                  </li>
                );
              })}
              <li className="group/more relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`flex items-center gap-1 px-3 py-2 text-[15px] font-medium transition-colors ${MORE.some((m) => pathname.startsWith(m.href)) ? "text-ink" : "text-ink/65 hover:text-ink"}`}
                >
                  More <ChevronDown size={15} className="transition-transform duration-300 group-hover/more:rotate-180 group-focus-within/more:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full z-10 pt-2 opacity-0 transition-[opacity,visibility,transform] duration-200 group-hover/more:visible group-hover/more:opacity-100 group-focus-within/more:visible group-focus-within/more:opacity-100">
                  <div className="w-[270px] rounded-[6px] bg-bg p-2 shadow-[0_24px_60px_-20px_rgba(19,40,31,0.45)] ring-1 ring-ink/10">
                    {MORE.map((m) => (
                      <Link key={m.href} href={m.href} className="block rounded-[4px] px-3 py-2.5 text-[15px] font-medium text-ink/80 hover:bg-ink/5 hover:text-ink">
                        {m.label}
                      </Link>
                    ))}
                    <p className="mt-2 border-t border-ink/10 px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Courses, shop &amp; logins</p>
                    {MAIN_SITE.map((m) => (
                      <a key={m.href} href={m.href} className="flex items-center justify-between rounded-[4px] px-3 py-2.5 text-[15px] font-medium text-ink/80 hover:bg-ink/5 hover:text-ink">
                        {m.label} <ArrowUpRight size={14} className="text-ink/40" />
                      </a>
                    ))}
                  </div>
                </div>
              </li>
            </ul>
            <Link href="/" aria-label="Kings Equestrian, home" className="justify-self-start lg:justify-self-center">
              <Logo />
            </Link>
            <div className="col-start-3 flex items-center justify-end gap-2">
              <a href={VENUE.whatsapp.href} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="press hidden h-11 w-11 place-items-center rounded-[4px] text-ink/70 hover:bg-ink/5 hover:text-ink xl:grid">
                <MessageCircle size={18} />
              </a>
              <Link href="/book" className="press hidden h-11 items-center gap-3 rounded-[4px] bg-accent pl-4 pr-2 text-[14.5px] font-semibold text-bg hover:bg-accent-deep sm:inline-flex">
                Book a trial ride
                <span className="rounded-[3px] bg-bg/15 px-2 py-1 font-mono text-[10.5px] font-medium">{inr(TRIAL)}</span>
              </Link>
              <button
                type="button"
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                aria-label={menu ? "Close menu" : "Open menu"}
                className="press relative grid h-11 w-11 place-items-center rounded-[4px] bg-ink text-bg lg:hidden"
              >
                <span className="relative block h-3 w-[18px]">
                  <motion.span className="absolute left-0 top-0 h-[2px] w-full bg-current" animate={menu ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.3, ease: EASE }} />
                  <motion.span className="absolute bottom-0 left-0 h-[2px] w-full bg-current" animate={menu ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }} transition={{ duration: 0.3, ease: EASE }} />
                </span>
              </button>
            </div>
          </nav>
          {scrolled && !menu && <motion.span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-pop" style={{ scaleX: progress }} />}
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="linen fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg px-6 pb-8 pt-28 text-ink lg:hidden"
            initial={{ clipPath: "inset(0 50% 0 50%)" }}
            animate={{ clipPath: "inset(0 0% 0 0%)" }}
            exit={{ clipPath: "inset(0 50% 0 50%)" }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
            data-lenis-prevent
          >
            <ul className="relative z-[2] flex flex-col">
              {[{ href: "/", label: "Home" }, ...LINKS, ...MORE].map((l, i) => (
                <motion.li key={l.href} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55, ease: EASE, delay: 0.16 + i * 0.05 }} className="border-b border-ink/15">
                  <Link href={l.href} className="flex items-baseline justify-between py-4">
                    <span className="font-display text-[34px] font-semibold leading-none">{l.label}</span>
                    <span className="font-display text-lg italic text-accent">{"AKEHCMBFQ"[i]}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div className="relative z-[2] mt-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6, ease: EASE }}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Courses, shop &amp; logins</p>
              <ul className="mt-1 grid grid-cols-1">
                {MAIN_SITE.map((m) => (
                  <li key={m.href}>
                    <a href={m.href} className="flex items-center gap-1 py-2 text-[15.5px] font-medium text-ink/80">
                      {m.label} <ArrowUpRight size={13} className="shrink-0 text-ink/40" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div className="relative z-[2] mt-8 grid gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6, ease: EASE }}>
              <Link href="/book" className="press flex h-14 items-center justify-between rounded-[4px] bg-accent px-5 font-semibold text-bg">
                Book a trial ride <span className="font-mono text-sm">{inr(TRIAL)}</span>
              </Link>
              <div className="grid grid-cols-2 gap-3 text-[15px] font-semibold">
                <a href={VENUE.phone.href} className="press flex h-12 items-center justify-center gap-2 rounded-[4px] border border-ink/25">
                  <Phone size={16} /> Call
                </a>
                <a href={VENUE.whatsapp.href} target="_blank" rel="noreferrer" className="press flex h-12 items-center justify-center gap-2 rounded-[4px] border border-ink/25">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">Tue–Sun · 6–10 am &amp; 3:30–6:30 pm</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
