# Kings Equestrian: riding school redesign

A full redesign for Kings Equestrian (Kings Farm Horse Riding School), the 8-acre riding farm on Kodiyalam Road off Sarjapura–Attibele Road, near Bengaluru. The look is a show ring on parchment: hunter green, saddle leather, brass and rosette red, set in Cormorant (display), Albert Sans (text) and Azeret Mono (labels).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` if the site is not served from `https://kingsequestrian.in`. It feeds canonical URLs, the sitemap, robots and link previews.

## What was wrong on the old site, and what changed

| Old site | Now |
| --- | --- |
| A line of garbled characters on a blank white page while it loads | A designed loader: a dressage test ridden on a miniature arena, marker letters lighting up as the rider passes them. Fonts are self-hosted through `next/font`, so text never flashes as raw glyphs. The loader waits for the 3D hero to be ready, then the stable door opens. |
| Leftover template text ("Lorem ipsum…", "How real people said about Education WordPress Theme") | Every line is written for Kings Equestrian. The testimonials section is titled "What our riders say". |
| Typo: "Skills Developement" | Gone. The course is "Hone your riding skills". |
| A counter claiming "33336 Videos" | Honest numbers only: 8 acres, 9 rider levels, 4 centres, 320+ public reviews. |
| Newest blog posts from 2020 | Replaced by three short, undated guides for new riders (what to wear, the gaits, how often to ride). |
| Prices hidden or scattered | Every lesson, course, school programme and experience shows its price. Unconfirmed prices carry a "Sample" tag. |

## What's in it

- **Arena loader**: a 20 × 40 m dressage arena with its real marker letters (A, K, E, H, C, M, B, F and X). The rider enters at A, rides the centre line, tracks right at C and halts at H, while a score-sheet counter runs. It lands only once the 3D scene reports its first frames (`venue:scene-ready`). Minimum 3.4 s, maximum 9 s, skipped for reduced motion and on inner pages.
- **3D objects**, built in code with studio lighting and physical materials (no model files): a brass horseshoe with nail holes that swings in like a lucky charm, a pleated red and gold rosette, a velvet riding hat, a show-jump upright with striped poles, and a carrot. `public/renders/*.webp` are stills of the same objects.
- **Gait metronome** (the signature piece): pick Walk, Trot, Canter or Gallop and watch which hoof lands when on a looping stride timeline, while hoofprints stamp along an arena-sand track. Beats per stride and speed update with each gait.
- **Rider ladder**: nine show-jump fences that rise with each level. Hover or tap a fence to see what a rider can do at that level and roughly how many weeks it takes.
- **Home**: stable-door arch hero, velocity marquee, scroll-inked intro with count-ups, gait metronome, ladder, lesson cards, a scroll-driven rail of school horses, experiences, facilities, reviews, guides and FAQ.
- **Pages**: Riding lessons, Schools and camps, The farm, Visit, Policies, Book, 404.
- **Booking**: pick a ride, choose a day (Mondays are rest days) and a time with live "horses free" counts, add riders with ages and a safety check, then get a confirmation card with a WhatsApp hand-off. Nothing is charged online.
- **Custom controls only**: floating-label fields, dropdowns, calendar, steppers, segmented toggles and checkbox. No native selects or date inputs.
- **SEO**: per-page titles, descriptions and canonicals; Open Graph and Twitter images for every route; JSON-LD for the riding school (hours, geo, offers), courses, FAQ and breadcrumbs; sitemap, robots and manifest. The © year updates itself.

## Where the data came from

Everything editable is in `src/lib/data.ts`.

- **From kingsequestrian.in**: address (155–157 Kodiyalam Road, 635103), both phone numbers, email, Instagram, Facebook and YouTube, the 8-acre farm, centres in Bengaluru, Hyderabad, Pune and Hosur, the ₹1,500 trial class, "Hone your riding skills" (₹20,500, was ₹25,000), the three IB programmes and their prices, rider levels 1–9, livery, private lessons, trails, pony parties, therapy, Ashwa yoga and leadership training.
- **From public listings**: the 320+ review count and what reviewers praise.

## To confirm before launch

- **Sample prices**: monthly riding, private lessons, livery and all experiences are estimates and tagged "Sample".
- **Hours**: lesson times (Tue–Sun, 6–10 am and 3:30–6:30 pm, Mondays off) are typical for Bengaluru yards and need confirming.
- **Horses**: Raja, Bella, Champ and Sultan are placeholders. Swap in the real school horses.
- **Reviews**: the quotes paraphrase public reviews. Replace them with named quotes once riders agree.
- **Map pin**: the coordinates are approximate. The map link searches by name.
- **Logo**: `src/components/Logo.tsx` and `src/app/icon.svg` are a stand-in mark (a horseshoe with a crown). Swap in the official logo.
- **Photos**: there are no photos yet, so cards use 3D stills. Real photos of the arena, horses and riders would be the biggest upgrade.
