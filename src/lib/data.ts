import { FAQ_ALL } from "./faq";
import SHEET from "./sheet-data.json";

/**
 * Everything editable about Kings Equestrian lives here.
 * Prices confirmed by the client on 8 Dec 2026.
 */

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const BASE_VENUE = {
  name: "Kings Equestrian",
  full: "Kings Equestrian · Kings Farm Riding School",
  short: "Kings",
  tagline: "Riding school, livery and show yard on an 8-acre farm off Sarjapura Road.",
  address: ["Kings Farm, 155–157 Kodiyalam Road", "Kodiyalam, off Sarjapura–Attibele Road", "Near Bengaluru, PIN 635103"],
  addressLine: "Kings Farm, 155–157 Kodiyalam Road, Kodiyalam, off Sarjapura–Attibele Road, 635103",
  phone: { label: "+91 99808 95533", href: "tel:+919980895533" },
  phone2: { label: "+91 99807 71166", href: "tel:+919980771166" },
  whatsapp: { label: "WhatsApp the yard", href: "https://wa.me/919980895533?text=Hi%20Kings%20Equestrian%2C%20I%27d%20like%20to%20book%20a%20ride." },
  waNumber: "919980895533",
  email: { label: "kfkingsfarm@gmail.com", href: "mailto:kfkingsfarm@gmail.com" },
  instagram: "https://www.instagram.com/equinekings",
  facebook: "https://www.facebook.com/kingsequestrianfoundation",
  youtube: "https://www.youtube.com/channel/UC5xEJd5DLwyW42yQNbDwubQ",
  geo: { lat: 12.79, lng: 77.78 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kings+Equestrian+Kodiyalam+Sarjapura",
  mapsEmbed: "https://www.google.com/maps?q=Kings+Equestrian+Kodiyalam+Sarjapura&output=embed",
  hours: [
    { d: "Mon to Sun", h: "6:00–11:00 am and 2:00–6:00 pm" },
  ],
  centres: ["Bengaluru (Sarjapura)", "Hosur", "Hyderabad", "Pune"],
};

export const STATS = [
  { n: 8, suffix: " acres", label: "of paddock, arena and trails" },
  { n: 9, suffix: " levels", label: "rider ladder, walk to jumping" },
  { n: 4, suffix: " centres", label: "Bengaluru, Hosur, Hyderabad, Pune" },
  { n: 320, suffix: "+", label: "public reviews from riders and parents" },
];

export type Programme = {
  id: string;
  name: string;
  kind: "lesson" | "course" | "school" | "care";
  price: number;
  was?: number;
  unit: string;
  sample?: boolean;
  length: string;
  age: string;
  blurb: string;
  includes: string[];
};

const BASE_PROGRAMMES: Programme[] = [
  {
    id: "trial",
    name: "Trial ride",
    kind: "lesson",
    price: 1500,
    unit: "per rider",
    length: "45 min in the arena",
    age: "4 years and up",
    blurb: "Meet a horse, learn to mount and halt, and walk and trot on the lead rein with a coach beside you.",
    includes: ["Helmet and body protector", "Grooming before the ride", "Coach on the lead rein", "A plan for your next ten lessons"],
  },
  {
    id: "monthly",
    name: "Monthly riding",
    kind: "lesson",
    price: 10000,
    unit: "per month",
    length: "8 lessons a month",
    age: "Members only, 4 years and up",
    blurb: "Two lessons a week, in a small group of riders at your level. For members only: membership is ₹25,000.",
    includes: ["8 group lessons of 45 min", "Same coach every week", "Level check every month", "Weekend or weekday batches"],
  },
  {
    id: "skills",
    name: "Hone your riding skills",
    kind: "course",
    price: 20500,
    was: 25000,
    unit: "course",
    length: "10 weeks",
    age: "For riders past Level 3",
    blurb: "For riders who can walk, trot and canter on their own and want balance, contact and their first fences.",
    includes: ["Flatwork, poles and grids", "Intro to dressage tests", "Cross-rails up to 60 cm", "Video review every fortnight"],
  },
  {
    id: "horsemanship",
    name: "Horsemanship programme",
    kind: "course",
    price: 12000,
    unit: "for 8 classes",
    length: "8 classes",
    age: "4 years and up",
    blurb: "Eight classes on understanding, handling and caring for horses, on the ground and in the saddle.",
    includes: ["8 classes with a coach", "Handling and grooming", "Tacking up", "Riding basics"],
  },
  {
    id: "membership",
    name: "Membership",
    kind: "course",
    price: 25000,
    unit: "membership",
    length: "For regular riders",
    age: "Riders of every level",
    blurb: "Membership opens monthly riding and the rider certification from Level 1 to Level 9.",
    includes: ["Monthly riding at ₹10,000 a month", "Certification, Levels 1 to 9", "Regular level checks", "Priority on batches"],
  },
  {
    id: "private",
    name: "Private lesson",
    kind: "lesson",
    price: 2500,
    unit: "per lesson",
    length: "45 min, one rider",
    age: "All levels",
    blurb: "One coach, one horse, one rider. Book for dressage, show jumping or to fix one thing that keeps going wrong.",
    includes: ["Dressage or show jumping", "Choice of school horse", "Written notes after", "Arena or trail"],
  },
  {
    id: "ib-pyp",
    name: "IB Primary Years riding",
    kind: "school",
    price: 89000,
    was: 100000,
    unit: "per year",
    length: "School year",
    age: "IB PYP students",
    blurb: "A school-year riding programme written around the IB Primary Years framework, with horse care and reflection logs.",
    includes: ["Weekly lessons", "Stable-management modules", "Term reports for school", "Year-end rider level certificate"],
  },
  {
    id: "ib-myp",
    name: "IB Middle Years equestrian",
    kind: "school",
    price: 120000,
    was: 150000,
    unit: "per year",
    length: "School year",
    age: "IB MYP students",
    blurb: "Riding as a Physical and Health Education option, with dressage, jumping and a personal project in equine care.",
    includes: ["Three classes a week", "Competition entries", "Service-learning hours", "Coach assessments for school"],
  },
  {
    id: "ib-dp",
    name: "IB Diploma riding",
    kind: "school",
    price: 150000,
    was: 200000,
    unit: "per year",
    length: "School year",
    age: "IB DP students",
    blurb: "For Diploma students who ride seriously: CAS hours, a competition calendar and a coach who knows the rubric.",
    includes: ["Three lessons a week", "CAS documentation", "Show calendar and transport", "Leadership with horses"],
  },
  {
    id: "livery",
    name: "Livery and boarding",
    kind: "care",
    price: 50000,
    unit: "per month",
    length: "Monthly",
    age: "Owners",
    blurb: "Full livery for your own horse: a box, paddock turnout, feed, farrier rota and a vet on call.",
    includes: ["Box and daily turnout", "Feed and bedding", "Farrier and deworming rota", "Exercise when you can't ride"],
  },
];

export type Level = { n: number; name: string; can: string; gait: "walk" | "trot" | "canter" | "jump" };

/** The nine-step rider ladder. Every new rider starts at 1. */
export const LEVELS: Level[] = [
  { n: 1, name: "First steps", can: "Groom, lead, mount and dismount safely. Walk on the lead rein.", gait: "walk" },
  { n: 2, name: "Steering", can: "Walk off the lead, halt, turn and ride a circle on your own.", gait: "walk" },
  { n: 3, name: "Rising trot", can: "Rise to the trot in balance. Change rein across the diagonal.", gait: "trot" },
  { n: 4, name: "Sitting trot", can: "Sit the trot without stirrups for a full circle. Ride trotting poles.", gait: "trot" },
  { n: 5, name: "First canter", can: "Ask for canter on the correct lead and come back to trot smoothly.", gait: "canter" },
  { n: 6, name: "Two-point", can: "Hold a jumping position through canter. Ride a grid of poles.", gait: "canter" },
  { n: 7, name: "Cross-rails", can: "Jump a course of cross-rails up to 60 cm on a school horse.", gait: "jump" },
  { n: 8, name: "Dressage test", can: "Ride a preliminary dressage test from memory, and score it.", gait: "canter" },
  { n: 9, name: "Show ready", can: "Jump 80 cm courses and ride your first show with the team.", gait: "jump" },
];

export type Experience = { id: string; name: string; price?: number; unit?: string; time: string; blurb: string; book?: string };

/** `book` is the id of the matching choice on the booking page; without it the item goes through the enquiry form. No price shows "Get in touch". */
const BASE_EXPERIENCES: Experience[] = [
  { id: "trail", name: "Horse safari", price: 1500, unit: "per rider", time: "30 or 60 min", book: "safari30", blurb: "Out past the paddocks on farm tracks, at a walk, with a guide on a lead horse." },
  { id: "pony", name: "Pony party", price: 25000, unit: "up to 15 kids", time: "3 hours", blurb: "Horse riding for every child is included. Decorations, food and everything else are at actual cost." },
  { id: "picnic", name: "Family farm morning", price: 1500, unit: "per person", time: "Weekend mornings", blurb: "Meet the herd, feed the horses, a short lead-rein ride for the kids and breakfast under the trees." },
  { id: "therapy", name: "Equine therapy", price: 3000, unit: "per session", time: "50 min", book: "therapy", blurb: "Gentle, ground-based sessions with calm horses and a trained facilitator. By referral or enquiry." },
  { id: "yoga", name: "Ashwa yoga", price: 1500, unit: "per person", time: "Sunday sunrise", blurb: "Slow yoga in the paddock while the herd grazes around you. Mats provided." },
  { id: "leadership", name: "Leadership with horses", price: 10000, unit: "per person", time: "4 hours", book: "leadership", blurb: "Team days where you lead a horse through a course on the ground. Horses only follow clear, calm leaders." },
  { id: "events", name: "Events at the farm", time: "Birthdays, pre-wedding and more", book: "events", blurb: "Host a birthday, a pre-wedding celebration or a team day on the farm, with the horses as part of it." },
  { id: "photo", name: "Photography", time: "Shoots", book: "photo", blurb: "Brand promos, model shoots and pre-wedding shoots with our horses, on the farm." },
  { id: "lifeskills", name: "Life skills certificate course", time: "With Christ University", book: "lifeskills", blurb: "A certificate course in life skills, taught with horses, run with Christ University." },
  { id: "volunteer", name: "Volunteer", time: "At the yard", book: "volunteer", blurb: "Help with the horses and the yard, and learn horse care as you go." },
];

/* ------------------------------------------------------------------ */
/* Settings from the yard's Google Sheet (see scripts/fetch-sheet.mjs). */
/* The sheet wins where it has a value; otherwise the defaults above stay. */
/* ------------------------------------------------------------------ */

type SheetRow = { name: string; price?: number; per?: string; who?: string; about?: string; show: boolean };
type Sheet = { contact?: Record<string, string>; programmes?: SheetRow[]; services?: SheetRow[] };
const sheet = SHEET as Sheet;
const key = (n: string) => n.toLowerCase().replace(/[^a-z0-9]/g, "");
const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const rows = [...(sheet.programmes ?? []), ...(sheet.services ?? [])];
const rowFor = (name: string) => rows.find((r) => key(r.name) === key(name));

const tenDigits = (v: string) => v.replace(/\D/g, "").slice(-10);
const phoneOf = (v: string | undefined, base: { label: string; href: string }) => {
  const d = v ? tenDigits(v) : "";
  return d.length === 10 ? { label: `+91 ${d.slice(0, 5)} ${d.slice(5)}`, href: `tel:+91${d}` } : base;
};
const c = sheet.contact ?? {};
const waDigits = c["WhatsApp number"] ? tenDigits(c["WhatsApp number"]) : "";
const splitAt = (v: string | undefined, sep: string, base: { d: string; h: string }): { d: string; h: string } => {
  if (!v || !v.includes(sep)) return base;
  const at = v.indexOf(sep);
  return { d: v.slice(0, at).trim(), h: v.slice(at + 1).trim() };
};

export const VENUE = {
  ...BASE_VENUE,
  ...(c["Address"] && c["Address"] !== BASE_VENUE.addressLine ? { address: [c["Address"]], addressLine: c["Address"] } : {}),
  phone: phoneOf(c["Main phone"], BASE_VENUE.phone),
  phone2: phoneOf(c["Second phone"], BASE_VENUE.phone2),
  ...(waDigits.length === 10
    ? { waNumber: `91${waDigits}`, whatsapp: { ...BASE_VENUE.whatsapp, href: BASE_VENUE.whatsapp.href.replace(/wa\.me\/\d+/, `wa.me/91${waDigits}`) } }
    : {}),
  ...(c["Email"] ? { email: { label: c["Email"], href: `mailto:${c["Email"]}` } } : {}),
  ...(c["Instagram link"] ? { instagram: c["Instagram link"] } : {}),
  ...(c["Facebook link"] ? { facebook: c["Facebook link"] } : {}),
  hours: [
    splitAt(c["Open days and times"], ",", BASE_VENUE.hours[0]),
    // A cleared "Closed day note" cell means there is no closed day.
    ...(c["Closed day note"] ? [splitAt(c["Closed day note"], ":", { d: "Note", h: c["Closed day note"] })] : []),
  ],
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayIn = (s: string) =>
  [...s.toLowerCase().matchAll(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*/g)].map((m) => ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(m[1]));

/** Weekdays (0 = Sunday) the yard is open, read from the "Open days and times" text. */
const openDays = (() => {
  const t = VENUE.hours[0].d;
  const ds = dayIn(t);
  if (!ds.length) return [0, 1, 2, 3, 4, 5, 6];
  if (ds.length === 2 && /\bto\b|[–-]/.test(t)) {
    const out: number[] = [];
    for (let i = ds[0]; ; i = (i + 1) % 7) { out.push(i); if (i === ds[1] || out.length > 7) break; }
    return out;
  }
  return ds;
})();
/** Weekdays with no rides: any day not in "Open days and times". */
export const REST_DAYS = [0, 1, 2, 3, 4, 5, 6].filter((i) => !openDays.includes(i));
export const REST_LABEL = REST_DAYS.map((i) => DAY_NAMES[i] + "s").join(" and ");
export const OPEN_DAYS = openDays.map((i) => DAY_NAMES[i]);
/** "Mon to Sun · 6:00–11:00 am and 2:00–6:30 pm" */
export const HOURS_LINE = `${VENUE.hours[0].d} · ${VENUE.hours[0].h}`.replace(/(\d)\s*-\s*(\d)/g, "$1–$2");

/** Opening times as 24-hour pairs, e.g. [["06:00","11:00"],["14:00","18:30"]]. Empty if the text can't be read. */
export const OPEN_TIMES: [string, string][] = [...VENUE.hours[0].h.matchAll(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*[–-]\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)/gi)].map((m) => {
  const to24 = (h: number, mer: string) => (mer.toLowerCase() === "pm" ? (h % 12) + 12 : h % 12);
  const endMer = m[6];
  let sh = to24(+m[1], m[3] || endMer);
  const eh = to24(+m[4], endMer);
  if (!m[3] && sh > eh) sh = +m[1] % 12; // "11–2 pm" starts in the morning
  const f = (h: number, mm?: string) => `${String(h).padStart(2, "0")}:${mm || "00"}`;
  return [f(sh, m[2]), f(eh, m[5])];
});

const ALL_PROGRAMMES: Programme[] = BASE_PROGRAMMES.map((p) => {
  const r = rowFor(p.name);
  return r ? { ...p, price: r.price ?? p.price, age: r.who || p.age } : p;
});
const known = new Set([...BASE_PROGRAMMES, ...BASE_EXPERIENCES].map((x) => key(x.name)));
/** Rows the yard added in the sheet that the site doesn't know yet show up as extra experiences. */
const added: Experience[] = rows
  .filter((r) => r.show && !known.has(key(r.name)))
  .map((r) => ({ id: slug(r.name), name: r.name, price: r.price, unit: r.price ? r.per : undefined, time: r.who || "", blurb: r.about || "" }));

/** Visible programmes. Use programme(id) when one must exist even if hidden. */
export const PROGRAMMES = ALL_PROGRAMMES.filter((p) => rowFor(p.name)?.show ?? true);
export const programme = (id: string) => ALL_PROGRAMMES.find((p) => p.id === id)!;

export const EXPERIENCES: Experience[] = [
  ...BASE_EXPERIENCES.filter((e) => rowFor(e.name)?.show ?? true).map((e) => {
    const r = rowFor(e.name);
    return r ? { ...e, price: r.price ?? e.price, blurb: e.price === undefined && r.about ? r.about : e.blurb } : e;
  }),
  ...added,
];

export const FACILITIES = [
  { k: "Sand arena", v: "60 × 30 m, with a full set of show-jump poles and wings" },
  { k: "Stables", v: "Airy boxes with a tack room, wash bay and feed store" },
  { k: "Paddocks", v: "Daily turnout so horses graze and move like horses" },
  { k: "Trails", v: "Farm tracks between eucalyptus and ragi fields" },
  { k: "Kit", v: "Helmets and body protectors in every size, free to use" },
  { k: "Parents", v: "Shaded seating beside the arena, tea and washrooms" },
];

export const HORSES = [
  { name: "Raja", breed: "Marwari cross", note: "Ears that touch at the tips. Calm with first-timers.", hh: "15.1" },
  { name: "Bella", breed: "Thoroughbred", note: "Ex-racer, now the school's best jumper.", hh: "16.0" },
  { name: "Champ", breed: "Kathiawari cross", note: "Small, sure-footed and patient with kids.", hh: "14.2" },
  { name: "Sultan", breed: "Indian Thoroughbred", note: "Dressage schoolmaster. Rewards a quiet leg.", hh: "16.2" },
];

export const REVIEWS = [
  { q: "My daughter went from scared of horses to cantering in three months. The coaches never rushed her.", who: "Parent of a Level 5 rider" },
  { q: "The horses are well kept and the arena is safe. It's the kind of yard you trust with your kids.", who: "Weekend rider, Sarjapura" },
  { q: "We did a pony party here for my son's seventh birthday. Every kid rode, and every kid went home with a rosette.", who: "Parent, Whitefield" },
];

export const GUIDES = [
  { t: "What to wear for your first ride", d: "Long trousers, closed shoes with a small heel, no loose scarves. We lend helmets and body protectors.", min: 2 },
  { t: "Walk, trot, canter: how the gaits feel", d: "The walk has four beats, the trot two, the canter three. Knowing the rhythm is half of riding it.", min: 4 },
  { t: "How often should a beginner ride?", d: "Twice a week builds balance fastest. Once a week works, but expect each level to take longer.", min: 3 },
];

/** The handful shown on the homepage. The full list lives on /faq. */
const HOME_FAQ = [
  "What is the right age to start horse riding?",
  "Can complete beginners learn horse riding at Kings Equestrian?",
  "What should I wear for my first riding lesson?",
  "How do I book a lesson or experience?",
  "Can families or non-riders visit the farm?",
  "Can I organise a pony party or birthday celebration?",
];
export const FAQ = HOME_FAQ.map((q) => FAQ_ALL.find((f) => f.q === q)!).filter(Boolean);

export const RULES = {
  minDaysAhead: 1,
  maxDaysAhead: 21,
};

/**
 * Bookings go straight into the yard's own Google Form ("Plan Your Experience"),
 * so they land in the same sheet the yard already uses. The option texts below
 * must match the form exactly, spaces included.
 */
export const BOOKING_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSckXsatpktgOYnCYOTaF_k0pTm6daNNOgA2NwoAb4YBHDBEsw/formResponse",
  name: "entry.2000522274",
  email: "entry.826323056",
  phone: "entry.287784168",
  service: "entry.1091284024",
  participants: "entry.1961023862",
  date: "entry.1509628983",
  slots: "entry.610825146",
  consent: "entry.2059662467",
  consentValue: "I Agree",
};

export const FORM_SERVICE = {
  safariShort: "Horse Safari - Short (30 minutes)",
  safariLong: "Horse Safari - Long (60 minutes)",
  photo: "Photography (Brand promos , Model Shoots , Pre wedding Shoots)",
  training: "Training (Beginner , Intermediate , Advanced )",
  events: "Events (Birthday , Pre wedding  etc.,)",
  leadership: "Leadership Training with horses",
  therapy: "Equine (Horse) Therapy",
  lifeskills: "Certificate Course on Life Skills (Christ University)",
  membership: "Membership",
  volunteer: "Volunteer",
};

/** Time slots exactly as the form lists them, with a friendlier label for the site. */
const FORM_SLOTS = [
  "6:00 - 6:30", "6:30 - 7:00", "7:00 - 7:30", "7:30 - 8:00", "8:00 - 8:30", "8:30 - 9:00", "9:00 - 9:30", "9:30 - 10:00",
  "10:00 - 10:30", "10:30 - 11:00", "11:00 - 11:30",
  "14:30 - 15:00", "15:00 - 15:30", "15:30 - 16:00", "16:00 -16:30", "16:30 - 17:00", "17:00 -17:30", "17:30 - 18:00",
];
const clock = (t: string) => {
  const [h, m] = t.trim().split(":").map(Number);
  return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, "0")}`;
};
const mins = (t: string) => {
  const [h, m] = t.trim().split(":").map(Number);
  return h * 60 + (m || 0);
};
/** Only the form's slots that fall inside the opening times in the sheet. */
const OPEN_SLOTS = OPEN_TIMES.length
  ? FORM_SLOTS.filter((v) => {
      const [a, b] = v.split("-").map(mins);
      return OPEN_TIMES.some(([o, c]) => a >= mins(o) && b <= mins(c));
    })
  : FORM_SLOTS;
export const SLOTS = OPEN_SLOTS.map((value) => {
  const [a, b] = value.split("-");
  const pm = Number(a.trim().split(":")[0]) >= 12;
  return { value, label: `${clock(a)} – ${clock(b)}`, part: pm ? "Afternoon" : "Morning" } as const;
});
