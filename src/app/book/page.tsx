import type { Metadata } from "next";
import { BookingFlow } from "@/components/BookingFlow";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = { ...pageMeta("/book", "Book a ride", "Book a trial ride, private lesson, trail ride or family farm morning. See open slots and how many horses are free, then confirm on WhatsApp."), robots: { index: false, follow: true } };

export default function Book() {
  return (
    <section className="linen relative min-h-[100svh] pb-24 pt-36 sm:pt-44">
      <div className="relative z-[1] mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">Book a ride</p>
        <h1 className="mt-4 font-display text-[clamp(44px,6.4vw,90px)] font-semibold leading-[0.92]">
          Saddle up in <span className="italic text-accent">four steps.</span>
        </h1>
        <div className="mt-12">
          <BookingFlow />
        </div>
      </div>
    </section>
  );
}
