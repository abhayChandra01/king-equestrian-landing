import { EXPERIENCES, PROGRAMMES, VENUE } from "./data";

/** Public origin used for canonical URLs, sitemap and link previews. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kingsequestrian.in").replace(/\/$/, "");

export const SITE = {
  name: "Kings Equestrian",
  brand: "Kings Equestrian",
  title: "Horse Riding School in Bangalore, Hyderabad, Pune & Hosur | Kings Equestrian",
  description:
    "Horse riding lessons, dressage, show jumping, horse safari and equestrian training on an 8-acre farm off Sarjapura Road, Bengaluru, for riders from 4 years. Book a trial ride: 99808 95533.",
  keywords: [
    "Kings Equestrian",
    "Kings Farm horse riding",
    "horse riding Sarjapur",
    "horse riding lessons Bangalore",
    "horse riding school Bengaluru",
    "riding school Sarjapura Road",
    "show jumping Bangalore",
    "dressage lessons Bangalore",
    "pony party Bangalore",
    "horse livery Bangalore",
    "IB horse riding programme",
    "horse riding for kids Bangalore",
    "horse riding Hyderabad",
    "horse riding Pune",
    "horse riding Hosur",
    "horse safari Bangalore",
  ],
  locale: "en_IN",
};

export function pageMeta(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} · ${SITE.name}`, description, url: path, siteName: SITE.brand, locale: SITE.locale, type: "website" as const },
    twitter: { card: "summary_large_image" as const, title: `${title} · ${SITE.name}`, description },
  };
}

export function venueJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["SportsActivityLocation", "LocalBusiness"],
    "@id": `${SITE_URL}/#yard`,
    name: VENUE.name,
    alternateName: ["Kings Farm Horse Riding School", "Kings Farm Equestrian", "Equine Kings"],
    description: SITE.description,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}/opengraph-image.png`,
    telephone: [VENUE.phone.href.replace("tel:", ""), VENUE.phone2.href.replace("tel:", "")],
    email: VENUE.email.label,
    priceRange: "₹1,500 – ₹1,50,000",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kings Farm, 155–157 Kodiyalam Road",
      addressLocality: "Kodiyalam, Sarjapura",
      addressRegion: "Karnataka–Tamil Nadu border",
      postalCode: "635103",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: VENUE.geo.lat, longitude: VENUE.geo.lng },
    hasMap: VENUE.mapsUrl,
    sameAs: [VENUE.instagram, VENUE.facebook, VENUE.youtube],
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "06:00", closes: "10:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "15:30", closes: "18:30" },
    ],
    amenityFeature: ["Sand arena", "Stables", "Paddocks", "Trails", "Helmets provided", "Parking"].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    makesOffer: [...PROGRAMMES, ...EXPERIENCES].filter((p) => p.price !== undefined).map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "INR",
      url: `${SITE_URL}/${"kind" in p ? "riding" : "farm"}#${p.id}`,
    })),
  };
}
