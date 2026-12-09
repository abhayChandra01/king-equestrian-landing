"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { BOOKING_FORM, EXPERIENCES, FORM_SERVICE, inr, PROGRAMMES, REST_DAYS, REST_LABEL, RULES, SLOTS, VENUE } from "@/lib/data";
import { Checkbox, NumberField, TextField } from "./controls";
import { EASE } from "./motion";

const STEPS = ["Choose", "Day and time", "Your details", "Sent"];
const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const iso = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

type Ride = { id: string; name: string; price?: number; unit: string; time: string; blurb: string; form: string };

/** Everything that can be booked here, each tied to its choice in the yard's Google Form. */
const RIDES: Ride[] = (() => {
  const prog = (id: string, form: string): Ride[] => {
    const p = PROGRAMMES.find((x) => x.id === id);
    return p ? [{ id: p.id, name: p.name, price: p.price, unit: p.unit, time: p.length, blurb: p.blurb, form }] : [];
  };
  const exp = (id: string, form: string, extra: Partial<Ride> = {}): Ride[] => {
    const e = EXPERIENCES.find((x) => x.id === id);
    return e ? [{ id: e.book ?? e.id, name: e.name, price: e.price, unit: e.unit ?? "", time: e.time, blurb: e.blurb, form, ...extra }] : [];
  };
  return [
    ...prog("trial", FORM_SERVICE.training),
    ...prog("monthly", FORM_SERVICE.training),
    ...prog("private", FORM_SERVICE.training),
    ...prog("horsemanship", FORM_SERVICE.training),
    ...exp("trail", FORM_SERVICE.safariShort, { id: "safari30", name: "Horse safari, 30 min", time: "30 min" }),
    ...exp("trail", FORM_SERVICE.safariLong, { id: "safari60", name: "Horse safari, 60 min", time: "60 min", price: undefined, unit: "" }),
    ...exp("therapy", FORM_SERVICE.therapy),
    ...exp("leadership", FORM_SERVICE.leadership),
    ...exp("events", FORM_SERVICE.events),
    ...exp("photo", FORM_SERVICE.photo),
    ...exp("lifeskills", FORM_SERVICE.lifeskills),
    ...prog("membership", FORM_SERVICE.membership),
    ...exp("volunteer", FORM_SERVICE.volunteer),
  ];
})();

/** Sends the booking into the yard's Google Form. Google doesn't let a browser read its reply, so a sent request counts as delivered. */
async function sendToForm(fields: [string, string][]) {
  const body = new URLSearchParams(fields);
  await fetch(BOOKING_FORM.action, { method: "POST", mode: "no-cors", body });
}

function DateStrip({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const days = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    const offset = (t.getDay() + 6) % 7;
    return Array.from({ length: 28 }, (_, i) => {
      const d = new Date(t);
      d.setDate(t.getDate() - offset + i);
      const ahead = Math.round((d.getTime() - t.getTime()) / 86400000);
      const rest = REST_DAYS.includes(d.getDay());
      return { d, ahead, rest, ok: !rest && ahead >= RULES.minDaysAhead && ahead <= RULES.maxDaysAhead };
    });
  }, []);
  return (
    <div className="rounded-[6px] bg-paper p-3 ring-1 ring-ink/10 sm:p-4">
      <div className="flex items-center justify-between px-1 pb-3">
        <p className="font-display text-[22px] font-semibold">{days[7].d.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>
        {REST_LABEL && <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{REST_LABEL}: no rides</p>}
      </div>
      <div className="grid grid-cols-7 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
        {WEEK.map((w) => (
          <span key={w} className="py-1.5">
            {w}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map(({ d, ok, ahead, rest }) => {
          const k = iso(d);
          const sel = value === k;
          return (
            <button
              type="button"
              key={k}
              disabled={!ok}
              onClick={() => onChange(k)}
              aria-pressed={sel}
              aria-label={`${d.toDateString()}${rest ? ", rest day" : ""}`}
              className={`press relative flex aspect-square flex-col items-center justify-center rounded-[4px] text-[15px] transition-colors disabled:cursor-not-allowed disabled:opacity-30 sm:aspect-[1/0.8] ${sel ? "" : ok ? "bg-hunter/[0.07] hover:bg-hunter/15" : ""}`}
            >
              {sel && <motion.span layoutId="book-date" className="absolute inset-0 rounded-[4px] bg-ink" transition={{ type: "spring", duration: 0.35, bounce: 0.15 }} />}
              <span className={`relative font-semibold tabular ${sel ? "text-bg" : ""}`}>{d.getDate()}</span>
              {ahead === 0 && <span className={`relative font-mono text-[8.5px] uppercase ${sel ? "text-pop" : "text-muted"}`}>Today</span>}
              {rest && ahead > 0 && <span className="relative font-mono text-[8.5px] uppercase text-muted">Rest</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BookingFlow() {
  const [step, setStep] = useState(0);
  const [rideId, setRideId] = useState("trial");
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [riders, setRiders] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("ride");
    if (r && RIDES.some((x) => x.id === r)) setRideId(r);
  }, []);

  const ride = RIDES.find((r) => r.id === rideId) ?? RIDES[0];
  const perGroup = /^per (rider|person|lesson|session)/.test(ride.unit);
  const total = ride.price === undefined ? undefined : perGroup ? ride.price * riders : ride.price;
  const digits = phone.replace(/\D/g, "").slice(-10);
  const phoneOk = /^[6-9]\d{9}$/.test(digits);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const canNext = [true, !!date && slots.length > 0, name.trim().length > 1 && emailOk && phoneOk && agree, true][step];
  const slotLabels = SLOTS.filter((s) => slots.includes(s.value)).map((s) => s.label);
  const when = slotLabels.length ? (slotLabels.length > 2 ? `${slotLabels.length} slots` : slotLabels.join(", ")) : "—";
  const toggleSlot = (v: string) => setSlots((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));

  const next = async () => {
    if (!canNext) {
      toast.error(step === 1 ? "Pick a day and at least one time" : "A few details are missing", {
        description: step === 1 ? "You can pick more than one time slot." : !emailOk ? "Add an email address." : !phoneOk ? "Add a 10-digit mobile number." : !agree ? "Please tick the agreement." : "Add your name.",
      });
      return;
    }
    if (step === 2) {
      setSending(true);
      const [y, m, d] = date.split("-");
      try {
        await sendToForm([
          [BOOKING_FORM.name, name.trim()],
          [BOOKING_FORM.email, email.trim()],
          [BOOKING_FORM.phone, digits],
          [BOOKING_FORM.service, ride.form],
          [BOOKING_FORM.participants, String(riders)],
          [`${BOOKING_FORM.date}_year`, y],
          [`${BOOKING_FORM.date}_month`, String(Number(m))],
          [`${BOOKING_FORM.date}_day`, String(Number(d))],
          ...slots.map((s) => [BOOKING_FORM.slots, s] as [string, string]),
          [BOOKING_FORM.consent, BOOKING_FORM.consentValue],
        ]);
      } catch {
        setSending(false);
        toast.error("Couldn't send your request", { description: "Check your internet and try again, or send it on WhatsApp." });
        return;
      }
      setSending(false);
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const summary = [
    `Booking request: ${ride.name}`,
    `${date && new Date(date + "T12:00:00").toDateString()} · ${slotLabels.join(", ")}`,
    `People: ${riders}`,
    `Name: ${name} · ${phone} · ${email}`,
  ].join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <ol className="mb-8 flex flex-wrap gap-2" aria-label="Booking steps">
          {STEPS.map((s, i) => (
            <li key={s} className={`flex items-center gap-2 rounded-[4px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${i === step ? "bg-ink text-bg" : i < step ? "bg-hunter/10 text-hunter" : "text-muted ring-1 ring-ink/10"}`}>
              <span className="font-display text-[15px] font-bold normal-case italic">{"ACEH"[i]}</span>
              {s}
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4, ease: EASE }}>
            {step === 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {RIDES.map((r) => {
                  const on = r.id === rideId;
                  return (
                    <button type="button" key={r.id} onClick={() => setRideId(r.id)} aria-pressed={on} className={`press relative rounded-[6px] p-5 text-left ring-1 transition-colors ${on ? "bg-ink text-bg ring-ink" : "bg-paper ring-ink/10 hover:ring-ink/30"}`}>
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-[24px] font-semibold leading-tight">{r.name}</p>
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ring-1 ${on ? "bg-pop text-ink ring-pop" : "ring-ink/25"}`}>{on && <Check size={14} />}</span>
                      </div>
                      <p className={`mt-1 font-mono text-[11px] uppercase tracking-[0.12em] ${on ? "text-pop" : "text-accent"}`}>{r.time}</p>
                      <p className={`mt-3 text-[14.5px] ${on ? "text-bg/70" : "text-muted"}`}>{r.blurb}</p>
                      <p className="mt-4 flex items-baseline gap-2">
                        <span className="font-display text-[26px] font-semibold tabular">{r.price === undefined ? "Price on request" : inr(r.price)}</span>
                        {r.price !== undefined && <span className={`text-[13px] ${on ? "text-bg/60" : "text-muted"}`}>{r.unit}</span>}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-6">
                <DateStrip
                  value={date}
                  onChange={(v) => {
                    setDate(v);
                  }}
                />
                {date && (
                  <div className="grid gap-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      Times on {new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" })} · pick one or more
                    </p>
                    {(["Morning", "Afternoon"] as const).map((part) => (
                      <div key={part}>
                        <p className="mb-2 text-[14px] font-semibold">{part}</p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {SLOTS.filter((s) => s.part === part).map((s) => {
                            const on = slots.includes(s.value);
                            return (
                              <button type="button" key={s.value} onClick={() => toggleSlot(s.value)} aria-pressed={on} className={`press flex items-center justify-between gap-2 rounded-[4px] px-3 py-2.5 text-left ring-1 transition-colors ${on ? "bg-accent text-bg ring-accent" : "bg-paper ring-ink/10 hover:ring-ink/30"}`}>
                                <span className="font-display text-[19px] font-semibold tabular">{s.label}</span>
                                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[3px] ring-1 ${on ? "bg-bg text-accent ring-bg" : "ring-ink/25"}`}>{on && <Check size={13} />}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[6px] bg-paper p-4 ring-1 ring-ink/10">
                  <span className="text-[15px] font-medium">How many people?</span>
                  <div className="w-44">
                    <NumberField label="People" value={riders} onChange={setRiders} min={1} max={50} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="Your name" value={name} onChange={setName} required autoComplete="name" name="name" />
                  <TextField label="Mobile number" value={phone} onChange={(v) => setPhone(v.replace(/[^\d+ ]/g, "").slice(0, 14))} type="tel" inputMode="tel" autoComplete="tel" prefix="+91" required name="tel" />
                </div>
                <TextField label="Email" value={email} onChange={setEmail} type="email" inputMode="email" autoComplete="email" required name="email" />
                <Checkbox checked={agree} onChange={setAgree}>
                  I agree to be contacted about this booking and to the yard&apos;s{" "}
                  <Link href="/policies" className="font-semibold underline underline-offset-2">
                    safety rules
                  </Link>
                  . Riders must be 4 or older and under 85 kg.
                </Checkbox>
              </div>
            )}

            {step === 3 && (
              <div className="relative overflow-hidden rounded-[6px] bg-ink p-6 text-bg sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-pop">Request sent</p>
                    <h3 className="mt-3 font-display text-[clamp(34px,4.5vw,50px)] font-semibold leading-[0.95]">See you at the yard, {name.split(" ")[0]}.</h3>
                  </div>
                  <motion.svg viewBox="0 0 80 110" className="h-24 w-16 shrink-0" initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14 }} aria-hidden>
                    <path d="M28 52 L18 106 L32 96 L40 108 L44 52 Z" fill="#c9a24a" />
                    <path d="M52 52 L62 106 L48 96 L40 108 L36 52 Z" fill="#9c2b2f" />
                    {Array.from({ length: 20 }).map((_, i) => (
                      <circle key={i} cx={40 + Math.cos((i / 20) * Math.PI * 2) * 30} cy={36 + Math.sin((i / 20) * Math.PI * 2) * 30} r="9" fill="#c9a24a" />
                    ))}
                    <circle cx="40" cy="36" r="27" fill="#9c2b2f" />
                    <circle cx="40" cy="36" r="17" fill="#fbf7ef" />
                    <text x="40" y="42" textAnchor="middle" fontSize="16" fontWeight="700" fill="#13281f" fontFamily="serif">1st</text>
                  </motion.svg>
                </div>
                <dl className="mt-6 grid gap-x-6 gap-y-3 border-t border-bg/15 pt-6 text-[15px] sm:grid-cols-2">
                  {[
                    ["Booking", ride.name],
                    ["When", `${new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} · ${slotLabels.join(", ")}`],
                    ["People", String(riders)],
                    ["Pay at the yard", total === undefined ? "The yard will confirm the price" : inr(total)],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-bg/50">{k}</dt>
                      <dd className="mt-0.5 font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-[14px] text-bg/65">The yard will call or message you to confirm. Arrive 15 minutes early in long trousers and closed shoes. Helmets are provided.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`https://wa.me/${VENUE.waNumber}?text=${encodeURIComponent(summary)}`} target="_blank" rel="noreferrer" className="press inline-flex h-12 items-center gap-2 rounded-[4px] bg-pop px-5 text-[15px] font-semibold text-ink">
                    <MessageCircle size={16} /> Message the yard on WhatsApp
                  </a>
                  <Link href="/riding" className="press inline-flex h-12 items-center rounded-[4px] border border-bg/25 px-5 text-[15px] font-semibold hover:border-bg">
                    See the rider ladder
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {step < 3 && (
          <div className="mt-8 flex items-center justify-between">
            <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="press inline-flex h-12 items-center gap-2 rounded-[4px] px-4 text-[15px] font-semibold text-muted hover:text-ink disabled:opacity-0">
              <ArrowLeft size={16} /> Back
            </button>
            <button type="button" onClick={next} disabled={sending} className={`press inline-flex h-12 items-center gap-2 rounded-[4px] px-6 text-[15px] font-semibold ${canNext ? "bg-accent text-bg hover:bg-accent-deep" : "bg-ink/10 text-ink/50"}`}>
              {step === 2 ? (sending ? "Sending…" : "Send request") : "Continue"} <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Running summary, like an entry card at a show */}
      <aside className="h-fit rounded-[6px] bg-paper p-5 ring-1 ring-ink/10 lg:sticky lg:top-28">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-accent">Entry card</p>
        <p className="mt-2 font-display text-[28px] font-semibold leading-tight">{ride.name}</p>
        <p className="text-[14px] text-muted">{ride.time}</p>
        <dl className="mt-5 space-y-2.5 border-t border-dashed border-ink/20 pt-4 text-[14.5px]">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Day</dt>
            <dd className="text-right font-medium">{date ? new Date(date + "T12:00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Time</dt>
            <dd className="text-right font-medium">{when}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">People</dt>
            <dd className="font-medium tabular">{riders}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Price</dt>
            <dd className="text-right font-medium tabular">{ride.price === undefined ? "On request" : `${inr(ride.price)} ${ride.unit}`}</dd>
          </div>
        </dl>
        <div className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-4">
          <span className="font-semibold">Total</span>
          <span className="font-display text-[32px] font-semibold tabular">{total === undefined ? "—" : inr(total)}</span>
        </div>
        <p className="mt-4 text-[12.5px] text-muted">Nothing is charged online. Pay at the yard by UPI or cash. Free reschedule up to 24 hours before.</p>
      </aside>
    </div>
  );
}
