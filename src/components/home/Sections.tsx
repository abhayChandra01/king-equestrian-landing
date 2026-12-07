"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { EXPERIENCES, FACILITIES, FAQ, GUIDES, HORSES, inr, PROGRAMMES, REVIEWS, STATS, VENUE } from "@/lib/data";
import { CountUp, Reveal, ScrubText, SplitHeading, VelocityMarquee } from "../motion";
import { Button, Eyebrow, Marker, Price, SampleTag } from "../ui";
import { Ladder } from "../Ladder";
import { Accordion } from "../Accordion";

export function Marquee() {
  const words = ["Walk", "Trot", "Canter", "Dressage", "Show jumping", "Trail rides", "Pony parties", "Livery", "Ashwa yoga"];
  return (
    <div className="border-y border-ink/15 bg-paper py-5">
      <VelocityMarquee base={1.6}>
        {words.map((w) => (
          <span key={w} className="flex items-center">
            <span className="px-7 font-display text-[clamp(30px,4vw,52px)] font-semibold italic">{w}</span>
            <svg viewBox="0 0 20 22" className="h-6 w-6 text-accent" aria-hidden>
              <path d="M4 20 C1 14 1 3 10 2 C19 3 19 14 16 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        ))}
      </VelocityMarquee>
    </div>
  );
}

export function Intro() {
  return (
    <section className="linen relative py-24 sm:py-32">
      <div className="relative z-[1] mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[auto_1fr]">
          <Marker l="A" />
          <div>
            <ScrubText
              text="A riding school should be safe, honest and patient. Calm horses, coaches who stay beside you, a clear ladder of what comes next, and prices you can see before you drive out."
              accent={["safe,", "honest", "patient."]}
              className="max-w-[24ch] font-display text-[clamp(32px,4.6vw,64px)] font-semibold leading-[1.02]"
            />
            <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-ink/15 pt-10 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} i={i}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="font-display text-[clamp(48px,6vw,80px)] font-semibold leading-none">
                      <CountUp to={s.n} />
                    </span>
                    <span className="font-display text-[22px] italic text-accent">{s.suffix}</span>
                    <p className="mt-2 max-w-[22ch] text-[14.5px] text-muted">{s.label}</p>
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LadderSection() {
  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <Marker l="K" />
            <SplitHeading text="Nine fences from your first walk to your first show." accent={["first", "show."]} accentClass="italic text-accent" className="mt-6 font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]" />
            <p className="mt-6 max-w-[44ch] text-[17px] text-ink/70">Every rider starts at Level 1, whatever their age. Coaches move you up only when you can do the next thing safely, and you always know what you&apos;re working on.</p>
            <div className="mt-8">
              <Button href="/riding#ladder" variant="ink">
                How the levels work
              </Button>
            </div>
          </div>
          <Ladder />
        </div>
      </div>
    </section>
  );
}

export function Programmes() {
  const list = PROGRAMMES.filter((p) => ["trial", "monthly", "skills", "private"].includes(p.id));
  return (
    <section className="linen relative py-24 sm:py-32">
      <div className="relative z-[1] mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Lessons and prices</Eyebrow>
            <SplitHeading text="Pick how you'd like to ride." accent={["ride."]} accentClass="italic text-accent" className="mt-5 font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]" />
          </div>
          <Link href="/riding" className="group inline-flex items-center gap-2 font-semibold text-accent">
            All programmes <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[6px] bg-ink/15 ring-1 ring-ink/15 md:grid-cols-2 xl:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} i={i} className="group flex flex-col bg-paper p-6 transition-colors hover:bg-bg sm:p-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">{p.length}</p>
              <h3 className="mt-3 font-display text-[32px] font-semibold leading-[0.98]">{p.name}</h3>
              <p className="mt-3 flex-1 text-[15px] text-muted">{p.blurb}</p>
              <Price value={p.price} was={p.was} unit={p.unit} sample={p.sample} className="mt-6 text-[19px]" />
              <Link href={p.id === "trial" || p.id === "private" ? `/book?ride=${p.id}` : `/riding#${p.id}`} className="press mt-6 inline-flex h-11 items-center justify-between rounded-[4px] border border-ink/20 px-4 text-[14.5px] font-semibold group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
                {p.id === "trial" || p.id === "private" ? "Book this" : "Details"} <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Herd() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-18%"]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-bg-2 py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Marker l="E" />
        <SplitHeading text="Meet a few of the school horses." accent={["school"]} accentClass="italic text-accent" className="mt-6 max-w-[18ch] font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]" />
        <p className="mt-5 max-w-[50ch] text-[17px] text-ink/70">Every horse is matched to riders by size, age and nerve. They get turnout every day and Mondays off.</p>
      </div>
      <motion.div style={{ x }} className="mt-14 flex gap-5 pl-5 sm:pl-8">
        {HORSES.map((h, i) => (
          <article key={h.name} className="stitch relative w-[300px] shrink-0 rounded-[6px] bg-ink p-6 text-bg sm:w-[360px]">
            <div className="flex items-start justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-pop">Box {String(i + 2).padStart(2, "0")}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bg/50">{h.hh} hh</span>
            </div>
            <p className="mt-10 font-display text-[64px] font-semibold italic leading-none">{h.name}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-bg/60">{h.breed}</p>
            <p className="mt-6 text-[15.5px] text-bg/80">{h.note}</p>
            {/* height stick */}
            <div className="mt-6 flex items-end gap-1" aria-hidden>
              {Array.from({ length: 17 }).map((_, k) => (
                <span key={k} className={`w-1.5 rounded-sm ${k < Math.round(parseFloat(h.hh)) ? "bg-pop" : "bg-bg/15"}`} style={{ height: 6 + k * 1.6 }} />
              ))}
            </div>
          </article>
        ))}
        <article className="flex w-[300px] shrink-0 flex-col justify-between rounded-[6px] border border-dashed border-ink/30 p-6 sm:w-[360px]">
          <p className="font-display text-[34px] font-semibold leading-tight">And the rest of the herd, at the yard.</p>
          <Button href="/farm" variant="ghost">
            See the farm
          </Button>
        </article>
      </motion.div>
    </section>
  );
}

export function Experiences() {
  return (
    <section className="linen relative py-24 sm:py-32">
      <div className="relative z-[1] mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Marker l="H" />
            <SplitHeading text="Not here for lessons? Come for a morning." accent={["morning."]} accentClass="italic text-accent" className="mt-6 font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]" />
            <div className="relative mt-10 aspect-square max-w-[420px]">
              <Image src="/renders/rosette.webp" alt="A red and gold show rosette" fill sizes="420px" className="object-contain drop-shadow-[0_30px_40px_rgba(19,40,31,0.25)]" />
            </div>
          </div>
          <ul className="divide-y divide-ink/15 border-y border-ink/15">
            {EXPERIENCES.map((e, i) => (
              <Reveal as="li" key={e.id} i={i}>
                <Link href={["pony", "therapy", "leadership"].includes(e.id) ? `/farm?type=${e.id}#enquire` : `/book?ride=${e.id}`} className="group grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                  <div>
                    <p className="font-display text-[30px] font-semibold leading-tight transition-colors group-hover:text-accent">{e.name}</p>
                    <p className="mt-1 text-[15px] text-muted">{e.blurb}</p>
                  </div>
                  <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1">
                    <span className="font-display text-[26px] font-semibold tabular">{inr(e.price)}</span>
                    <span className="flex items-center gap-2 text-[13px] text-muted">
                      {e.unit} <SampleTag />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="green-field relative overflow-hidden py-24 text-bg sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow dark>From riders and parents</Eyebrow>
            <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]">
              What our riders <span className="italic text-pop">say.</span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-bg/55">320+ public reviews</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={i} i={i} className="flex flex-col rounded-[6px] bg-bg/[0.05] p-6 ring-1 ring-bg/10">
              <Quote size={26} className="text-pop" />
              <p className="mt-4 flex-1 font-display text-[24px] font-medium italic leading-snug">{r.q}</p>
              <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-bg/55">{r.who}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-bg/45">Paraphrased from public reviews. Replace with named quotes once riders agree.</p>
      </div>
    </section>
  );
}

export function Guides() {
  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Eyebrow>Before your first ride</Eyebrow>
        <SplitHeading text="Three short reads for new riders." accent={["new"]} accentClass="italic text-accent" className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {GUIDES.map((g, i) => (
            <Reveal key={g.t} i={i} as="article" className="lift flex flex-col rounded-[6px] bg-paper p-6 ring-1 ring-ink/10">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">{g.min} min read</span>
              <h3 className="mt-4 font-display text-[28px] font-semibold leading-tight">{g.t}</h3>
              <p className="mt-3 text-[15px] text-muted">{g.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  return (
    <section className="relative bg-bg-2 py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Marker l="C" />
          <SplitHeading text="Eight acres, set up for horses first." accent={["horses"]} accentClass="italic text-accent" className="mt-6 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]" />
          <div className="relative mt-10 aspect-[4/3] max-w-[460px]">
            <Image src="/renders/jump.webp" alt="A red and white show-jump fence" fill sizes="460px" className="object-contain" />
          </div>
        </div>
        <dl className="grid gap-px self-start overflow-hidden rounded-[6px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2">
          {FACILITIES.map((f) => (
            <div key={f.k} className="bg-paper p-6">
              <dt className="font-display text-[26px] font-semibold">{f.k}</dt>
              <dd className="mt-2 text-[15px] text-muted">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Questions() {
  return (
    <section className="green-field relative py-24 text-bg sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow dark>Questions parents ask</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]">
            Good <span className="italic text-pop">questions.</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-bg/70">Anything else, call {VENUE.phone.label} or {VENUE.phone2.label} during lesson hours or send a WhatsApp.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/book" variant="pop">
              Book a trial ride
            </Button>
            <Button href={VENUE.whatsapp.href} external variant="ghost-light">
              WhatsApp
            </Button>
          </div>
        </div>
        <div>
          <Accordion items={FAQ} tone="dark" />
          <Link href="/faq" className="mt-6 inline-block text-[15px] font-semibold text-pop underline-offset-4 hover:underline">
            See all questions
          </Link>
        </div>
      </div>
    </section>
  );
}
