import type { Metadata } from "next";
import Link from "next/link";
import { perspectives } from "@/lib/data/news";
import { pageMetadata } from "@/lib/meta";
import { NewsExplorer } from "@/components/NewsExplorer";
import { ArrowUpRight } from "@/components/Icons";
import styles from "@/components/NewsExplorer.module.css";
import local from "./perspectives.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Perspectives",
  description:
    "Long-form essays by the people of Morrow Architects — on designing with ease, drawing by hand, and what a city's bus stops say about it.",
  path: "/news/perspectives",
});

const sorted = [...perspectives].sort((a, b) => (a.date < b.date ? 1 : -1));

export default function PerspectivesPage() {
  return (
    <>
      <header className={`wrap ${styles.pageHead}`}>
        <h1 className={styles.pageTitle}>Perspectives</h1>
        <div className={local.introRow}>
          <p className={styles.pageIntro}>
            Essays, conversations and working notes from the people of Morrow. Long enough to argue with, short enough
            to read with a cup of chai.
          </p>
          <Link href="/news" className="arrowLink">
            All news
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </header>
      <NewsExplorer items={sorted} categories={["Perspectives"]} />
    </>
  );
}
