import Link from "next/link";
import { Facebook, Instagram, Youtube } from "./Social";
import { Logo } from "./Logo";
import { Year } from "./Year";
import { VENUE } from "@/lib/data";
import { LINKS, MAIN_SITE_FOOTER, MORE } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="green-field relative overflow-hidden text-bg">
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 border-b border-bg/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="bg" />
            <p className="mt-5 max-w-sm text-[15.5px] text-bg/70">{VENUE.tagline} Lessons for every age, from a first lead-rein walk to an 80 cm course.</p>
            <div className="mt-6 flex gap-2">
              {[
                { href: VENUE.instagram, I: Instagram, l: "Instagram" },
                { href: VENUE.facebook, I: Facebook, l: "Facebook" },
                { href: VENUE.youtube, I: Youtube, l: "YouTube" },
              ].map(({ href, I, l }) => (
                <a key={l} href={href} target="_blank" rel="noreferrer" aria-label={l} className="press grid h-11 w-11 place-items-center rounded-[4px] border border-bg/20 text-bg/80 hover:border-pop hover:text-pop">
                  <I size={17} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pop">Pages</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {[...LINKS, ...MORE, { href: "/book", label: "Book a ride" }, { href: "/policies", label: "Policies" }].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-bg/75 hover:text-bg">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pop">Courses &amp; shop</p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {MAIN_SITE_FOOTER.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} className="text-bg/75 hover:text-bg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pop">The yard</p>
            <address className="mt-4 space-y-1 text-[15px] not-italic text-bg/75">
              {VENUE.address.map((a) => (
                <span key={a} className="block">
                  {a}
                </span>
              ))}
            </address>
            <a href={VENUE.mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[14px] font-semibold text-pop underline-offset-4 hover:underline">
              Directions
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pop">Talk to us</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-bg/75">
              <li><a href={VENUE.phone.href} className="hover:text-bg">{VENUE.phone.label}</a></li>
              <li><a href={VENUE.phone2.href} className="hover:text-bg">{VENUE.phone2.label}</a></li>
              <li><a href={VENUE.email.href} className="break-all hover:text-bg">{VENUE.email.label}</a></li>
              {VENUE.hours.map((h) => (
                <li key={h.d} className="text-[13.5px] text-bg/55">
                  <span className="text-bg/80">{h.d}:</span> {h.h}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p aria-hidden className="pointer-events-none select-none py-8 whitespace-nowrap text-center font-display text-[clamp(44px,10.5vw,170px)] font-semibold italic leading-[0.85] text-bg/[0.06]">
          Kings Equestrian
        </p>
        <div className="flex flex-col justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-bg/45 sm:flex-row">
          <span>© <Year /> Kings Equestrian · Kings Farm</span>
          <span>Centres in {VENUE.centres.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}
