import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Ladder } from "@/components/Ladder";
import { Reveal } from "@/components/motion";
import { Button, Eyebrow, Price } from "@/components/ui";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { PROGRAMMES } from "@/lib/data";

const BOOKABLE = ["trial", "monthly", "private", "horsemanship", "membership"];
import { pageMeta, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta("/riding", "Riding lessons and prices", "Trial rides from ₹1,500, monthly group lessons, private dressage and show-jumping coaching, and a nine-level rider ladder. Every price on one page.");

export default function Riding() {
  const lessons = PROGRAMMES.filter((p) => p.kind === "lesson" || p.kind === "course");
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Riding lessons", "/riding"]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: lessons.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Course", name: p.name, description: p.blurb, provider: { "@type": "Organization", name: "Kings Equestrian", sameAs: SITE_URL }, offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", category: p.unit } } })),
        }}
      />
      <PageHero eyebrow="Riding lessons" title="Lessons for the rider you are today." accent={["today."]} letter="R" intro="Start with a trial ride. If you like it, join a monthly batch or book a private coach. Prices are below, so you know before you drive out." />
      <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {lessons.map((p, i) => (
            <Reveal key={p.id} i={i % 2} as="article">
              <div id={p.id} className="flex h-full scroll-mt-32 flex-col rounded-[6px] bg-paper p-6 ring-1 ring-ink/10 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-[clamp(32px,3.6vw,44px)] font-semibold leading-none">{p.name}</h2>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">{p.age}</span>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{p.length}</p>
                <p className="mt-4 text-[16.5px] text-ink/75">{p.blurb}</p>
                <ul className="mt-5 grid gap-2 text-[15px] sm:grid-cols-2">
                  {p.includes.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check size={16} className="mt-1 shrink-0 text-hunter" /> {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                  <Price value={p.price} was={p.was} unit={p.unit} sample={p.sample} className="text-[19px]" />
                  <Button href={BOOKABLE.includes(p.id) ? `/book?ride=${p.id}` : `/schools?type=${p.id}#enquire`} variant={p.id === "trial" ? "accent" : "ink"}>
                    {BOOKABLE.includes(p.id) ? "Book" : "Enquire"}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="ladder" className="green-field scroll-mt-20 py-24 text-bg sm:py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Eyebrow dark>The rider ladder</Eyebrow>
          <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(40px,5.4vw,76px)] font-semibold leading-[0.94]">
            Nine levels. <span className="italic text-pop">One at a time.</span>
          </h2>
          <p className="mt-6 max-w-[56ch] text-[17px] text-bg/70">Coaches check your level every month. You get a card with what you can do now and what you&apos;re working on next, so progress is never a guess. Certification for Levels 1 to 9 is open to members.</p>
          <div className="mt-12">
            <Ladder dark />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            ["What to wear", "Long trousers, closed shoes with a small heel, no loose scarves or jewellery. Helmets and body protectors are lent free."],
            ["When to arrive", "Fifteen minutes before your slot, so you can meet your horse and help groom and tack up."],
            ["Weather", "Light rain, we ride. Heavy rain or lightning, we switch to stable management or reschedule at no cost."],
          ].map(([t, d], i) => (
            <Reveal key={t} i={i}>
              <p className="font-display text-[30px] font-semibold">{t}</p>
              <p className="mt-2 text-[15.5px] text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-14 text-[15px] text-muted">
          Riding with a school group or planning a party? See <Link href="/schools" className="font-semibold text-accent underline-offset-4 hover:underline">schools and camps</Link>.
        </p>
      </section>
    </>
  );
}
