import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd, breadcrumbs } from "@/components/JsonLd";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta("/policies", "Policies", "Safety, booking, cancellation, payment and privacy at Kings Equestrian.");

const SECTIONS = [
  ["Safety", ["Every rider wears a certified helmet. Body protectors are required for jumping and for riders under 12.", "Riders must be 4 or older. Riders over 85 kg, tell us when booking so we can match a horse.", "Follow your coach's instructions at all times. Coaches may stop a ride if conditions aren't safe.", "Visitors stay outside the arena fence and don't feed horses without asking."]],
  ["Bookings and cancellations", ["Trial rides and private lessons are confirmed on WhatsApp after you request them online.", "Reschedule free up to 24 hours before your slot. Later than that, the lesson counts as taken.", "If we cancel because of weather or a horse's health, you choose a new slot or a full refund.", "Monthly programme fees are paid in advance and carry over up to two missed lessons a month."]],
  ["Payment", ["Pay at the yard by UPI or cash. Nothing is charged on this website.", "School programmes can be paid per term. Ask for a payment plan."]],
  ["Privacy", ["We use your name and number only to manage your booking and lessons.", "We don't share your details or add you to any list without asking.", "Photos of riders are only posted with a parent's or rider's permission."]],
] as const;

export default function Policies() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Policies", "/policies"]])} />
      <PageHero eyebrow="Policies" title="The house rules, in plain words." accent={["plain"]} letter="P" intro="Short and clear, so you know what to expect before your first ride." />
      <section className="mx-auto max-w-[900px] px-5 pb-24 sm:px-8">
        {SECTIONS.map(([t, items]) => (
          <div key={t} className="border-b border-ink/15 py-10 first:pt-0">
            <h2 className="font-display text-[36px] font-semibold">{t}</h2>
            <ul className="mt-4 space-y-3 text-[16.5px] text-ink/80">
              {items.map((x) => (
                <li key={x} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{x}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="pt-8 text-[13px] text-muted">These policies are a draft for the yard to confirm.</p>
      </section>
    </>
  );
}
