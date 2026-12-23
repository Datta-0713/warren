export type NavItem = { label: string; href: string };

/**
 * Placeholder origin used for absolute URLs in metadata (Open Graph, canonical, sitemap).
 * Replace with the real deployment origin before publishing.
 */
export const SITE_ORIGIN = "https://morrowarchitects.example";

export type Studio = {
  id: string;
  city: string;
  name: string;
  address: string[];
  phone: string;
  phoneHref: string;
  email: string;
  mapsUrl: string;
  since: number;
};

export const studios: Studio[] = [
  {
    id: "bengaluru",
    city: "Bengaluru",
    name: "Bengaluru studio",
    address: ["No. 14, 3rd Cross, Someshwara Layout", "Off Bannerghatta Road", "Bengaluru 560076, Karnataka"],
    phone: "+91 80 4123 7788",
    phoneHref: "tel:+918041237788",
    email: "bengaluru@morrowarchitects.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Someshwara+Layout+Bannerghatta+Road+Bengaluru+560076",
    since: 1994,
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    name: "Hyderabad studio",
    address: ["Plot 42, Road No. 12", "Banjara Hills", "Hyderabad 500034, Telangana"],
    phone: "+91 40 4855 2210",
    phoneHref: "tel:+914048552210",
    email: "hyderabad@morrowarchitects.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Road+No+12+Banjara+Hills+Hyderabad+500034",
    since: 2011,
  },
];

export const site = {
  name: "Morrow Architects",
  shortName: "Morrow",
  tagline: "With ease, with everyone.",
  description:
    "Morrow Architects is a people-first architecture and urban-design practice in Bengaluru and Hyderabad — campuses, public libraries, civic and transit spaces, workplaces and housing, designed with culture, climate and craft.",
  founded: 1994,
  people: "120+",
  studios: 2,
  heroLine: "Buildings for everyday life",
  email: "hello@morrowarchitects.in",
  careersEmail: "careers@morrowarchitects.in",
  mediaEmail: "media@morrowarchitects.in",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] as NavItem[],
  /** First three are the huge links in the menu overlay. */
  primaryNav: [
    { label: "Work", href: "/work" },
    { label: "Practice", href: "/practice" },
    { label: "People", href: "/people" },
  ] as NavItem[],
  secondaryNav: [
    { label: "News", href: "/news" },
    { label: "Perspectives", href: "/news/perspectives" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  nav: [
    { label: "Work", href: "/work" },
    { label: "Practice", href: "/practice" },
    { label: "People", href: "/people" },
    { label: "News", href: "/news" },
    { label: "Perspectives", href: "/news/perspectives" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  legal: [
    { label: "Privacy Statement", href: "/info/privacy" },
    { label: "Supplier Code of Conduct", href: "/info/supplier-code-of-conduct" },
  ] as NavItem[],
  footerNote: "Concept website. Photography is illustrative and openly licensed — see Credits.",
} as const;

/** The rotating words in the home word-strip ("with ___"). */
export const heroWords = [
  "Collective",
  "Consciousness",
  "Conversations",
  "Wisdom",
  "Action",
  "Ambition",
  "Culture",
] as const;
