import type { Metadata } from "next";
import { NEWS_CATEGORIES, news } from "@/lib/data/news";
import { pageMetadata } from "@/lib/meta";
import { NewsExplorer } from "@/components/NewsExplorer";
import styles from "@/components/NewsExplorer.module.css";

export const metadata: Metadata = pageMetadata({
  title: "News",
  description:
    "Awards, project openings, research briefs and studio news from Morrow Architects in Bengaluru and Hyderabad — plus Perspectives, our long-form essays on architecture in India.",
  path: "/news",
});

const sorted = [...news].sort((a, b) => (a.date < b.date ? 1 : -1));

export default function NewsPage() {
  return (
    <>
      <header className={`wrap ${styles.pageHead}`}>
        <h1 className={styles.pageTitle}>News</h1>
        <p className={styles.pageIntro}>
          What we are building, measuring and thinking about. Awards and openings, research briefs from The Ground
          Floor, studio notes &mdash; and essays in Perspectives.
        </p>
      </header>
      <NewsExplorer items={sorted} categories={["All", ...NEWS_CATEGORIES]} />
    </>
  );
}
