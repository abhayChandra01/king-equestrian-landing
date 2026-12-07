export const LINKS = [
  { href: "/riding", label: "Riding lessons" },
  { href: "/schools", label: "Schools & camps" },
  { href: "/farm", label: "The farm" },
  { href: "/visit", label: "Visit" },
];

/** Our own extra pages, listed under "More". */
export const MORE = [
  { href: "/about", label: "About us" },
  { href: "/faq", label: "FAQs" },
];

/** The existing Kings Equestrian website (courses, shop, student logins) stays where it is. */
export const WP_ORIGIN = "https://kingsequestrian.in";

export const MAIN_SITE = [
  { href: `${WP_ORIGIN}/courses-2/`, label: "Courses & rider levels" },
  { href: `${WP_ORIGIN}/shop/`, label: "Shop: books & programmes" },
  { href: `${WP_ORIGIN}/empowering-your-educational-journey-student-dashboard-horse-riding/`, label: "Students dashboard" },
  { href: `${WP_ORIGIN}/my-account/`, label: "Log in" },
  { href: `${WP_ORIGIN}/cart/`, label: "Cart" },
];

/** A few deep links into the main site for the footer, so visitors and search engines keep finding them. */
export const MAIN_SITE_FOOTER = [
  { href: `${WP_ORIGIN}/courses-2/`, label: "All courses" },
  { href: `${WP_ORIGIN}/course/english-rider-levels-1-2/`, label: "Rider Level 1" },
  { href: `${WP_ORIGIN}/course/ib-pyp`, label: "IB equestrian programme" },
  { href: `${WP_ORIGIN}/special-riding-memberships-elevate-equestrian-experience/`, label: "Riding memberships" },
  { href: `${WP_ORIGIN}/shop/`, label: "Shop" },
  { href: `${WP_ORIGIN}/empowering-your-educational-journey-student-dashboard-horse-riding/`, label: "Students dashboard" },
  { href: `${WP_ORIGIN}/my-account/`, label: "Log in" },
];
