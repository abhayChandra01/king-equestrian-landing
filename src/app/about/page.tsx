import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Button, Eyebrow } from "@/components/ui";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { VENUE } from "@/lib/data";
import { pageMeta, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMeta(
  "/about",
  "About us",
  "Kings Equestrian was founded by Kalidindi Vivek Varma, an equestrian devoted to dressage, show jumping and the well-being of horses.",
);

const FOUNDER = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kalidindi Vivek Varma",
  jobTitle: "Founder",
  worksFor: { "@id": `${SITE_URL}/#yard` },
  knowsAbout: ["Dressage", "Show jumping", "Horse welfare", "Equestrian sport"],
};

const AREAS = ["Sport for young people", "Relief for families in need", "Health and wellbeing", "Rehabilitation and skills, including careers with horses", "Education and leadership"];

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbs([["About us", "/about"]])} />
      <JsonLd data={FOUNDER} />
      <PageHero
        eyebrow="About us"
        title="A riding school built by a rider."
        accent={["rider."]}
        letter="V"
        intro="Kings Equestrian is a riding school, livery and show yard on an 8-acre farm off Sarjapura Road, near Bengaluru."
      />

      <section className="mx-auto grid max-w-[1320px] items-start gap-12 px-5 pb-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="green-field relative grid aspect-[4/5] place-items-center overflow-hidden rounded-t-[400px] lg:sticky lg:top-28">
          <Image src="/crest.png" alt="The Kings Equestrian crest: a gold horse's head in a shield under a crown" width={420} height={420} className="w-[62%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" />
          <span className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-pop/80">Founder · Kalidindi Vivek Varma</span>
        </div>

        <div>
          <Eyebrow>Our founder</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(38px,5vw,64px)] font-semibold leading-[0.95]">
            Kalidindi <span className="italic text-accent">Vivek Varma</span>
          </h2>
          <div className="mt-7 max-w-[62ch] space-y-5 text-[17.5px] leading-relaxed text-ink/80">
            <p>
              Vivek is a dedicated equestrian with a deep passion for dressage and show jumping. He has given himself to advancing equestrian sport and to the
              well-being of horses, and that is the spirit Kings Equestrian is run in: riders learn properly, and horses are cared for first.
            </p>
            <p>
              He is also the founder and a director of the Kingsequestrian Foundation, a not-for-profit company in Bengaluru that brings sport, learning and
              skills to children and young people from families in need, to people with disabilities and to older people, through rescued horses. He leads it
              with his co-founder and fellow director, Kalidindi Lakshmi.
            </p>
            <p>He believes the care and calm that horses ask of us help people build confidence, responsibility and skills.</p>
          </div>

          <div className="mt-12 border-t border-ink/15 pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">The Foundation&apos;s five areas of work</p>
            <ul className="mt-4 grid gap-2.5 text-[16px] text-ink/80 sm:grid-cols-2">
              {AREAS.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/book">Book a trial ride</Button>
            <Button href="https://kingsequestrianfoundation.com/" external variant="ghost">
              Visit the Foundation
            </Button>
          </div>
          <p className="mt-6 text-[14px] text-muted">
            To speak to Vivek, call <a className="font-semibold text-accent" href={VENUE.phone2.href}>{VENUE.phone2.label}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
