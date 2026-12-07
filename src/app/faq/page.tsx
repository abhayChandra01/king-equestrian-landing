import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/ui";
import { JsonLd, breadcrumbs, faqJsonLd } from "@/components/JsonLd";
import { FAQ_ALL, FAQ_GROUPS } from "@/lib/faq";
import { VENUE } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/faq",
  "Horse riding FAQs",
  "Answers about horse riding lessons, safety, trails, pony parties, corporate sessions, bookings and prices at Kings Equestrian near Sarjapur, Bengaluru.",
);

export default function Faq() {
  return (
    <>
      <JsonLd data={breadcrumbs([["FAQs", "/faq"]])} />
      <JsonLd data={faqJsonLd(FAQ_ALL)} />
      <PageHero
        eyebrow="Questions"
        title="Everything people ask before they ride."
        accent={["ride."]}
        letter="Q"
        intro="Lessons, safety, trails, parties, bookings and prices. If your question isn't here, call or WhatsApp the team."
      />
      <section className="mx-auto max-w-[1000px] px-5 pb-24 sm:px-8">
        {FAQ_GROUPS.map((g) => (
          <div key={g.group} className="py-10 first:pt-0">
            <h2 className="mb-5 font-display text-[clamp(28px,3.4vw,40px)] font-semibold leading-tight">{g.group}</h2>
            <Accordion items={g.items} tone="light" />
          </div>
        ))}
        <div className="mt-6 rounded-[6px] bg-ink/[0.04] p-6 sm:p-8">
          <p className="font-display text-[26px] font-semibold">Still have a question?</p>
          <p className="mt-2 text-ink/70">
            Call <a className="font-semibold text-accent" href={VENUE.phone.href}>{VENUE.phone.label}</a> or{" "}
            <a className="font-semibold text-accent" href={VENUE.phone2.href}>{VENUE.phone2.label}</a>, or send a WhatsApp.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/book">Book a trial ride</Button>
            <Button href={VENUE.whatsapp.href} external variant="ghost">WhatsApp</Button>
          </div>
        </div>
      </section>
    </>
  );
}
