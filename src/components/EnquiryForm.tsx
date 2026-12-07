"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Mail, MessageCircle } from "lucide-react";
import { EXPERIENCES, PROGRAMMES, VENUE, inr } from "@/lib/data";
import { DatePicker, NumberField, Select, TextField } from "./controls";
import { EASE } from "./motion";

const TYPES = [
  ...PROGRAMMES.filter((p) => p.kind === "school" || p.kind === "care").map((p) => ({ value: p.id, label: p.name, hint: `${inr(p.price)} ${p.unit}` })),
  ...EXPERIENCES.filter((e) => ["pony", "therapy", "leadership"].includes(e.id)).map((e) => ({ value: e.id, label: e.name, hint: `${e.time} · ${inr(e.price)} ${e.unit} (sample)` })),
  { value: "camp", label: "Summer or winter camp", hint: "Week-long day camps for kids" },
  { value: "other", label: "Something else", hint: "Shoots, lease, a horse to sell" },
];

/** Enquiry for schools, parties, livery and therapy. Builds a ready-to-send email or WhatsApp. */
export function EnquiryForm({ initial = "pony" }: { initial?: string }) {
  const [type, setType] = useState(initial);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(10);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && TYPES.some((x) => x.value === t)) setType(t);
  }, []);

  const phoneOk = /^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10));
  const emailOk = email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const valid = name.trim().length > 1 && phoneOk && emailOk;

  const summary = [
    `Enquiry: ${TYPES.find((t) => t.value === type)?.label}`,
    date && `Preferred start: ${new Date(date + "T12:00:00").toDateString()}`,
    `Riders or guests: ${people}`,
    `Name: ${name}${org ? `, ${org}` : ""}`,
    `Phone: ${phone}`,
    email && `Email: ${email}`,
    notes && `Notes: ${notes}`,
  ]
    .filter(Boolean)
    .join("\n");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) {
      toast.error("A few details are missing", { description: !phoneOk ? "Add a 10-digit mobile number." : "Check your name and email." });
      return;
    }
    setSent(true);
    toast.success("Enquiry ready", { description: "Send it by email or WhatsApp and the yard will reply." });
  };

  return (
    <form onSubmit={submit} noValidate className="stitch relative overflow-hidden rounded-[6px] bg-paper p-5 shadow-[0_30px_70px_-40px_rgba(19,40,31,0.5)] ring-1 ring-ink/10 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }} className="grid gap-4">
            <Select label="What are you asking about?" value={type} onChange={setType} options={TYPES} />
            <div className="grid gap-4 sm:grid-cols-2">
              <DatePicker label="Preferred date or start" value={date} onChange={setDate} />
              <NumberField label="Riders or guests" value={people} onChange={setPeople} min={1} max={200} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Your name" value={name} onChange={setName} required autoComplete="name" name="name" />
              <TextField label="School or company (optional)" value={org} onChange={setOrg} autoComplete="organization" name="organization" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Mobile number" value={phone} onChange={(v) => setPhone(v.replace(/[^\d+ ]/g, "").slice(0, 14))} type="tel" inputMode="tel" autoComplete="tel" prefix="+91" required name="tel" hint={tried && !phoneOk ? "Enter a 10-digit Indian mobile number." : undefined} />
              <TextField label="Email" value={email} onChange={setEmail} type="email" inputMode="email" autoComplete="email" name="email" hint={tried && !emailOk ? "That email doesn't look right." : undefined} />
            </div>
            <TextField label="Ages, riding experience, anything else" value={notes} onChange={setNotes} multiline maxLength={600} name="notes" />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xs text-[13px] text-muted">Your details are only used to answer this enquiry.</p>
              <button type="submit" className="press inline-flex h-12 items-center gap-2 rounded-[4px] bg-ink px-6 text-[15px] font-semibold text-bg hover:bg-hunter">
                Send enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }} className="py-4">
            <motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }} className="grid h-14 w-14 place-items-center rounded-full bg-accent text-bg ring-4 ring-pop">
              <Check size={24} />
            </motion.span>
            <h3 className="mt-5 font-display text-[32px] font-semibold">Nearly there, {name.split(" ")[0]}.</h3>
            <p className="mt-2 max-w-md text-muted">Send this to the yard by email or WhatsApp. They reply the same day during lesson hours.</p>
            <pre className="mt-5 whitespace-pre-wrap rounded-[4px] bg-bg p-4 font-mono text-[12px] leading-relaxed text-ink/80">{summary}</pre>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`${VENUE.email.href}?subject=${encodeURIComponent("Enquiry from the website")}&body=${encodeURIComponent(summary)}`} className="press inline-flex h-12 items-center gap-2 rounded-[4px] bg-ink px-5 text-[15px] font-semibold text-bg hover:bg-hunter">
                <Mail size={16} /> Email the yard
              </a>
              <a href={`https://wa.me/${VENUE.waNumber}?text=${encodeURIComponent(summary)}`} target="_blank" rel="noreferrer" className="press inline-flex h-12 items-center gap-2 rounded-[4px] border border-ink/25 px-5 text-[15px] font-semibold hover:border-ink">
                <MessageCircle size={16} /> Send on WhatsApp
              </a>
              <button type="button" onClick={() => setSent(false)} className="press h-12 rounded-[4px] px-4 text-[15px] font-semibold text-muted hover:text-ink">
                Edit details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
