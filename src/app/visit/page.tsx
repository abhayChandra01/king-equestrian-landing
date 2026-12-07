import type { Metadata } from "next";
import { Car, Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MapEmbed } from "@/components/MapEmbed";
import { Reveal } from "@/components/motion";
import { Eyebrow } from "@/components/ui";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { VENUE } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/visit", "Visit the yard", "How to reach Kings Equestrian on Kodiyalam Road off Sarjapura–Attibele Road, lesson hours, phone, WhatsApp and email.");

const ROUTES = [
  { from: "Sarjapura town", t: "≈ 15 min", how: "South on Sarjapura–Attibele Road, then left onto Kodiyalam Road." },
  { from: "HSR Layout / Bellandur", t: "≈ 50 min", how: "Sarjapura Road through Dommasandra to Sarjapura, then towards Attibele." },
  { from: "Electronic City", t: "≈ 45 min", how: "Hosur Road to Chandapura, then Chandapura–Anekal and on to Attibele Road." },
  { from: "Hosur", t: "≈ 35 min", how: "NH 44 to Attibele, then north on Attibele–Sarjapura Road." },
];

export default function Visit() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Visit", "/visit"]])} />
      <PageHero eyebrow="Visit" title="Come and meet the horses." accent={["horses."]} letter="V" intro="The yard is open for lessons Tuesday to Sunday, mornings and late afternoons. Visitors are welcome to watch from the arena seating. Message first so someone can show you round." />
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <MapEmbed />
        <div className="grid gap-4 self-start">
          <div className="rounded-[6px] bg-paper p-6 ring-1 ring-ink/10">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent">Address</p>
            <address className="mt-2 text-[17px] not-italic">
              {VENUE.address.map((a) => (
                <span key={a} className="block">{a}</span>
              ))}
            </address>
          </div>
          <div className="rounded-[6px] bg-paper p-6 ring-1 ring-ink/10">
            <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-accent"><Clock size={14} /> Hours</p>
            {VENUE.hours.map((h) => (
              <p key={h.d} className="mt-2 flex flex-wrap justify-between gap-2 text-[16px]"><span className="font-semibold">{h.d}</span><span className="text-muted">{h.h}</span></p>
            ))}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { href: VENUE.phone.href, I: Phone, l: VENUE.phone.label },
              { href: VENUE.phone2.href, I: Phone, l: VENUE.phone2.label },
              { href: VENUE.whatsapp.href, I: MessageCircle, l: "WhatsApp" },
              { href: VENUE.email.href, I: Mail, l: "Email the yard" },
            ].map(({ href, I, l }) => (
              <a key={l} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="press flex h-14 items-center gap-3 rounded-[4px] bg-ink px-4 text-[15px] font-semibold text-bg hover:bg-hunter">
                <I size={17} className="text-pop" /> {l}
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-bg-2 py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Eyebrow>Getting here</Eyebrow>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ROUTES.map((r, i) => (
              <Reveal key={r.from} i={i} className="rounded-[6px] bg-paper p-6 ring-1 ring-ink/10">
                <Car size={20} className="text-accent" />
                <p className="mt-4 font-display text-[26px] font-semibold leading-tight">{r.from}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{r.t} by car</p>
                <p className="mt-3 text-[15px] text-muted">{r.how}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[13px] text-muted">Drive times are estimates for a weekday morning. There&apos;s free parking at the yard.</p>
        </div>
      </section>
    </>
  );
}
