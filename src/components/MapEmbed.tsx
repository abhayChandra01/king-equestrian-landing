"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { VENUE } from "@/lib/data";

/** A drawn map card. The Google Maps embed only loads on tap, so no third-party request on page load. */
export function MapEmbed() {
  const [live, setLive] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-bg-2 ring-1 ring-ink/10">
      {live ? (
        <iframe title="Map to Kings Equestrian" src={VENUE.mapsEmbed} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setLive(true)} className="group absolute inset-0 text-left">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <rect width="400" height="300" fill="#e7dcc7" />
            {Array.from({ length: 7 }).map((_, i) => (
              <rect key={i} x={20 + (i % 4) * 92} y={20 + Math.floor(i / 4) * 140} width="80" height="118" fill="#2b5641" fillOpacity={0.05 + (i % 3) * 0.03} />
            ))}
            <path d="M-10 70 C 80 80, 160 120, 240 150 S 360 200, 420 196" stroke="#fbf7ef" strokeWidth="11" fill="none" />
            <path d="M240 150 C 250 200, 262 240, 276 310" stroke="#fbf7ef" strokeWidth="7" fill="none" />
            <text x="16" y="62" fill="#13281f" fillOpacity="0.55" fontSize="9" fontFamily="monospace">SARJAPURA ↖</text>
            <text x="300" y="186" fill="#13281f" fillOpacity="0.55" fontSize="9" fontFamily="monospace">ATTIBELE →</text>
            <text x="282" y="290" fill="#13281f" fillOpacity="0.45" fontSize="8.5" fontFamily="monospace">KODIYALAM RD</text>
          </svg>
          <span className="absolute left-[64%] top-[56%] -translate-x-1/2 -translate-y-full">
            <span className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-accent/40" />
            <span className="relative grid h-12 w-12 place-items-center rounded-full rounded-br-none bg-accent shadow-lg [transform:rotate(45deg)]">
              <MapPin size={18} className="-rotate-45 text-bg" />
            </span>
          </span>
          <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-[4px] bg-ink/90 px-4 py-3 text-bg backdrop-blur-md">
            <span className="text-[14.5px] font-semibold">Tap to load the live map</span>
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </button>
      )}
      <a href={VENUE.mapsUrl} target="_blank" rel="noreferrer" className="press absolute right-3 top-3 rounded-[4px] bg-paper px-3 py-1.5 text-[12.5px] font-semibold text-ink shadow-sm hover:bg-pop">
        Open in Google Maps
      </a>
    </div>
  );
}
