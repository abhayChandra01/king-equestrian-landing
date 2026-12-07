import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="linen relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="relative z-[2] mx-auto grid max-w-[1100px] items-center gap-10 px-5 py-32 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">404 · refusal at this fence</p>
          <h1 className="mt-4 font-display text-[clamp(48px,8vw,110px)] font-semibold leading-[0.9]">
            This page <span className="italic text-accent">ran out.</span>
          </h1>
          <p className="mt-6 max-w-md text-[17px] text-ink/70">It may have moved. Circle back to the start, or go straight to lessons.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="ink">Back to the yard</Button>
            <Button href="/riding" variant="ghost">Riding lessons</Button>
          </div>
        </div>
        <div className="sway relative mx-auto h-64 w-64 md:h-80 md:w-80">
          <Image src="/renders/horseshoe.webp" alt="" fill sizes="320px" className="object-contain" />
        </div>
      </div>
    </section>
  );
}
