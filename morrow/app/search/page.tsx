import type { Metadata } from "next";
import { SearchClient, type SearchEntry } from "@/components/SearchClient";
import { projects } from "@/lib/data/projects";
import { news } from "@/lib/data/news";
import { people } from "@/lib/data/people";
import { practice } from "@/lib/data/practice";
import { careers } from "@/lib/data/careers";
import { pageMetadata } from "@/lib/meta";
import styles from "@/components/NewsExplorer.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Search",
  description: "Search Morrow Architects — projects, news and Perspectives essays, people, and pages across the studio site.",
  path: "/search",
});

/* Built once at build time and passed to the client component as plain data. */
const entries: SearchEntry[] = [
  ...projects.map((p) => ({
    title: p.title,
    href: `/work/${p.slug}`,
    kind: "Project",
    meta: `${p.sector} · ${p.city} · ${p.year}`,
    text: [p.line, p.client, p.services.join(", "), ...p.story].join(" "),
  })),
  ...news.map((n) => ({
    title: n.title,
    href: `/news/${n.slug}`,
    kind: n.category,
    meta: `${n.dateLabel} · ${n.category}`,
    text: [n.excerpt, ...n.body.flatMap((b) => [...b.paragraphs, b.heading ?? "", b.quote?.text ?? ""])].join(" "),
  })),
  ...people.map((p) => ({
    title: p.name,
    href: "/people",
    kind: "People",
    meta: `${p.role} · ${p.studio}`,
    text: `${p.discipline} ${p.group} since ${p.since} ${p.note ?? ""}`,
  })),
  {
    title: "Home",
    href: "/",
    kind: "Page",
    meta: "Morrow Architects",
    text: "With ease, together. People-first architecture and urban design from Bengaluru and Hyderabad. Culture, climate and craft.",
  },
  {
    title: "Work",
    href: "/work",
    kind: "Page",
    meta: "Selected projects, 1994–2026",
    text: "Campuses and libraries, transit interchanges and streets, workplaces, housing, conservation and craft. Filter by service or sector.",
  },
  {
    title: "Practice",
    href: "/practice",
    kind: "Page",
    meta: "How we work",
    text: [
      ...practice.intro,
      "Services and sectors.",
      ...practice.pillars.flatMap((p) => [p.title, p.statement, ...p.paragraphs]),
      ...practice.approach.paragraphs,
      ...practice.approach.always,
      ...practice.approach.never,
      practice.researchNote.name,
      practice.researchNote.line,
      ...practice.researchNote.paragraphs,
    ].join(" "),
  },
  {
    title: "People",
    href: "/people",
    kind: "Page",
    meta: "Our people",
    text: "Architects, urbanists, researchers, interior designers and makers — 120+ colleagues across Bengaluru and Hyderabad.",
  },
  {
    title: "News",
    href: "/news",
    kind: "Page",
    meta: "Studio news",
    text: "Awards, project openings, research briefs and studio news from Morrow Architects.",
  },
  {
    title: "Perspectives",
    href: "/news/perspectives",
    kind: "Page",
    meta: "Essays",
    text: "Long-form essays by the people of Morrow on designing with ease, drawing by hand and the bus-stop test.",
  },
  {
    title: "Careers",
    href: "/careers",
    kind: "Page",
    meta: "Work at Morrow",
    text: [
      careers.heroLine1,
      careers.heroLine2,
      ...careers.intro,
      ...careers.joinBlocks.flatMap((b) => [b.title, b.text]),
      ...careers.roles.flatMap((r) => [r.title, r.studio, r.type, r.discipline, r.experience, r.summary]),
    ].join(" "),
  },
  {
    title: "Contact",
    href: "/contact",
    kind: "Page",
    meta: "Bengaluru and Hyderabad studios",
    text: "Write, call or visit our studios off Bannerghatta Road in Bengaluru and in Banjara Hills, Hyderabad. Enquiries for new projects, media and careers.",
  },
  {
    title: "Privacy Statement",
    href: "/info/privacy",
    kind: "Page",
    meta: "Policies",
    text: "How Morrow Architects handles personal information: what we collect, cookies and local storage, sharing, retention and your rights under the DPDP Act, 2023.",
  },
  {
    title: "Supplier Code of Conduct",
    href: "/info/supplier-code-of-conduct",
    kind: "Page",
    meta: "Policies",
    text: "Standards we expect of contractors, makers, consultants and suppliers: fair treatment, wages, no child or forced labour, health and safety, environmental care, raising a concern.",
  },
  {
    title: "Credits",
    href: "/credits",
    kind: "Page",
    meta: "Colophon",
    text: "Photography credits and licences. Every photograph is from Wikimedia Commons.",
  },
];

export default function SearchPage() {
  return (
    <>
      <header className={`wrap ${styles.pageHead}`}>
        <p className={styles.pageKicker}>Search</p>
        <h1 className={styles.pageTitle}>Looking for something?</h1>
        <p className={styles.pageIntro}>
          One box for everything on this site: {projects.length} projects, {news.length} news stories and essays,{" "}
          {people.length} people and every page in between.
        </p>
      </header>
      <SearchClient entries={entries} />
    </>
  );
}
