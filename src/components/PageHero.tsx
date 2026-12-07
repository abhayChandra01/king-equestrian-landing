import { Eyebrow } from "./ui";
import { SplitHeading } from "./motion";

/** Inner-page header: programme-style double rule, big serif title, italic accent word. */
export function PageHero({ eyebrow, title, accent = [], intro, letter, children }: { eyebrow: string; title: string; accent?: string[]; intro: string; letter: string; children?: React.ReactNode }) {
  return (
    <section className="linen relative overflow-hidden pb-14 pt-36 sm:pt-44">
      <span aria-hidden className="pointer-events-none absolute -right-6 top-16 select-none font-display text-[clamp(220px,34vw,460px)] font-semibold italic leading-none text-ink/[0.045]">
        {letter}
      </span>
      <div className="relative z-[1] mx-auto max-w-[1320px] px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitHeading as="h1" immediate text={title} accent={accent} accentClass="italic text-accent" className="mt-5 max-w-[16ch] font-display text-[clamp(46px,7.4vw,104px)] font-semibold leading-[0.92] tracking-[-0.02em]" />
        <p className="mt-7 max-w-[60ch] text-[18px] text-ink/70">{intro}</p>
        {children}
        <div className="programme-rule mt-14 text-ink/20" />
      </div>
    </section>
  );
}
