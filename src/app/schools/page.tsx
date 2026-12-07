import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/motion";
import { Eyebrow, Price } from "@/components/ui";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PROGRAMMES } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/schools", "School riding programmes and camps", "School-year riding programmes written around the IB Primary, Middle Years and Diploma frameworks, plus holiday riding camps and pony parties near Sarjapura.");

const CAMP = [
  ["Day 1", "Meet the herd. Grooming, leading and your first walk."],
  ["Day 2", "Steering and halting. Pole work on the ground."],
  ["Day 3", "Rising trot on the lead. Stable management: feeds and bedding."],
  ["Day 4", "Trotting poles. A short trail ride past the paddocks."],
  ["Day 5", "Mini gymkhana for parents, and a rosette for every rider."],
];

export default function Schools() {
  const schools = PROGRAMMES.filter((p) => p.kind === "school");
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Schools and camps", "/schools"]])} />
      <PageHero eyebrow="Schools, camps and parties" title="Riding that counts towards school." accent={["school."]} letter="S" intro="Year-long programmes written around the IB Primary, Middle Years and Diploma frameworks, with reports your school can use. Plus week-long holiday camps and pony parties." />
      <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {schools.map((p, i) => (
            <Reveal key={p.id} i={i} as="article">
              <div id={p.id} className="stitch flex h-full scroll-mt-32 flex-col rounded-[6px] bg-ink p-6 text-bg sm:p-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-pop">{p.age}</p>
                <h2 className="mt-3 font-display text-[34px] font-semibold leading-none">{p.name}</h2>
                <p className="mt-4 text-[15.5px] text-bg/75">{p.blurb}</p>
                <ul className="mt-5 space-y-2 text-[15px]">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-pop" /> {x}
                    </li>
                  ))}
                </ul>
                <Price value={p.price} was={p.was} unit={p.unit} dark className="mt-auto pt-8 text-[19px]" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-bg-2 py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Holiday riding camp</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]">
              Five mornings. <span className="italic text-accent">One rosette.</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[16.5px] text-ink/70">Camps run in the summer and winter holidays for ages 6 to 14, from 7 to 10:30 am. Small batches, one coach for every four riders.</p>
          </div>
          <ol className="relative border-l border-ink/20 pl-8">
            {CAMP.map(([d, t], i) => (
              <Reveal as="li" key={d} i={i} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full bg-accent ring-4 ring-bg-2" />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{d}</p>
                <p className="mt-1 font-display text-[26px] font-semibold leading-snug">{t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section id="enquire" className="mx-auto grid max-w-[1320px] scroll-mt-24 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Enquire</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]">Tell us about your riders.</h2>
          <p className="mt-6 max-w-[40ch] text-ink/70">Schools, camps, parties and livery are arranged directly with the yard. Fill this in and it turns into a message you can send.</p>
        </div>
        <EnquiryForm initial="ib-pyp" />
      </section>
    </>
  );
}
