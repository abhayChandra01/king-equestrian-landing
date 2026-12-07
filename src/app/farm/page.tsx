import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/motion";
import { Button, Eyebrow, Price } from "@/components/ui";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { EXPERIENCES, FACILITIES, HORSES, PROGRAMMES } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/farm", "The farm, the herd and experiences", "An 8-acre riding farm with a sand arena, stables, paddocks and trails. Trail rides, pony parties, family farm mornings, equine-assisted therapy, Ashwa yoga and full livery.");

export default function Farm() {
  const livery = PROGRAMMES.find((p) => p.id === "livery")!;
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["The farm", "/farm"]])} />
      <PageHero eyebrow="The farm" title="Eight acres, a herd, and room to ride." accent={["herd,"]} letter="F" intro="Kings Farm sits between ragi fields and eucalyptus off the Sarjapura–Attibele road. There's a sand arena, airy stables, daily turnout and farm tracks for trail rides." />
      <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8">
        <dl className="grid gap-px overflow-hidden rounded-[6px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((f, i) => (
            <Reveal key={f.k} i={i % 3} className="bg-paper p-6 sm:p-7">
              <dt className="font-display text-[28px] font-semibold">{f.k}</dt>
              <dd className="mt-2 text-[15.5px] text-muted">{f.v}</dd>
            </Reveal>
          ))}
        </dl>
      </section>
      <section className="green-field py-24 text-bg sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Eyebrow dark>Experiences</Eyebrow>
          <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]">
            Ways to spend a <span className="italic text-pop">morning</span> with horses.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {EXPERIENCES.map((e, i) => (
              <Reveal key={e.id} i={i % 3} as="article">
                <div id={e.id} className="flex h-full scroll-mt-32 flex-col rounded-[6px] bg-bg/[0.05] p-6 ring-1 ring-bg/10">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-pop">{e.time}</p>
                  <h3 className="mt-3 font-display text-[30px] font-semibold leading-tight">{e.name}</h3>
                  <p className="mt-3 flex-1 text-[15px] text-bg/70">{e.blurb}</p>
                  <Price value={e.price} unit={e.unit} sample={e.sample} dark className="mt-6 text-[18px]" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1320px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-square max-w-[480px]">
          <Image src="/renders/helmet.webp" alt="A velvet riding hat" fill sizes="480px" className="object-contain" />
        </div>
        <div id="livery" className="scroll-mt-28">
          <Eyebrow>Livery for owners</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,64px)] font-semibold leading-[0.95]">Your horse, cared for like ours.</h2>
          <p className="mt-6 max-w-[48ch] text-[16.5px] text-ink/70">{livery.blurb}</p>
          <ul className="mt-6 grid gap-2 text-[15.5px] sm:grid-cols-2">
            {livery.includes.map((x) => (
              <li key={x} className="border-l-2 border-pop pl-3">{x}</li>
            ))}
          </ul>
          <Price value={livery.price} unit={livery.unit} sample className="mt-8 text-[19px]" />
          <div className="mt-6">
            <Button href="/farm?type=livery#enquire" variant="ink">Ask about a box</Button>
          </div>
        </div>
      </section>
      <section className="bg-bg-2 py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Eyebrow>The school horses</Eyebrow>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HORSES.map((h, i) => (
              <Reveal key={h.name} i={i} className="rounded-[6px] bg-paper p-6 ring-1 ring-ink/10">
                <p className="font-display text-[44px] font-semibold italic leading-none">{h.name}</p>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">{h.breed} · {h.hh} hh</p>
                <p className="mt-4 text-[15px] text-muted">{h.note}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-muted">Horse names and details are placeholders. Swap in the real school horses.</p>
        </div>
      </section>
      <section id="enquire" className="mx-auto grid max-w-[1320px] scroll-mt-24 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Enquire</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,68px)] font-semibold leading-[0.95]">Plan a party, a session or a box.</h2>
        </div>
        <EnquiryForm initial="pony" />
      </section>
    </>
  );
}
