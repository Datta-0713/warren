"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { NewsItem } from "@/lib/data/news";
import { FilterChips } from "./FilterChips";
import { SubscribeStrip } from "./SubscribeStrip";
import { ArrowUpRight } from "./Icons";
import styles from "./NewsExplorer.module.css";

const ALL = "All";

function NewsRow({ item }: { item: NewsItem }) {
  return (
    <li className={styles.rowItem}>
      <Link href={`/news/${item.slug}`} className={styles.row}>
        <span className={styles.rowMeta}>
          <span className={styles.rowDate}>{item.dateLabel}</span>
          <span className={styles.rowCat}>{item.category}</span>
        </span>
        <span className={styles.rowTitle}>{item.title}</span>
        <span className={styles.rowArrow} aria-hidden="true">
          <ArrowUpRight size={22} />
        </span>
      </Link>
    </li>
  );
}

/**
 * News index body (used by /news and /news/perspectives): category chips, a
 * two-up featured row, dated rows, a mid-list subscribe strip, then the rest.
 * When only one category is offered the chips are hidden.
 */
export function NewsExplorer({
  items,
  categories,
  initialCategory = ALL,
}: {
  items: NewsItem[];
  categories: string[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const showChips = categories.length > 1;

  const filtered = useMemo(
    () => (category === ALL ? items : items.filter((n) => n.category === category)),
    [items, category],
  );
  const featured = filtered.filter((n) => n.featured).slice(0, 2);
  const rest = filtered.filter((n) => !featured.includes(n));
  const firstRows = rest.slice(0, 3);
  const moreRows = rest.slice(3);

  return (
    <div>
      <section className={`wrap ${styles.top}`} aria-labelledby="news-listing-title">
        <h2 id="news-listing-title" className="srOnly">
          {initialCategory === ALL
            ? "Latest stories"
            : initialCategory === "Perspectives"
              ? "Perspectives essays"
              : `${initialCategory} stories`}
        </h2>
        {showChips && (
          <div className={styles.filters}>
            <FilterChips label="Filter" options={categories} value={category} onChange={setCategory} />
          </div>
        )}

        <p className={styles.count} role="status" aria-live="polite">
          {filtered.length === 1 ? "1 story" : `${filtered.length} stories`}
          {category !== ALL ? ` in ${category}` : ""}
        </p>

        {featured.length > 0 && (
          <ul className={styles.featured}>
            {featured.map((item) => (
              <li key={item.slug} className={styles.featItem}>
                <Link href={`/news/${item.slug}`} className={styles.featCard}>
                  <div className={styles.featMedia}>
                    <Image
                      src={`/images/${item.image}`}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 860px) 46vw, 100vw"
                      className={styles.img}
                    />
                    <span className={styles.featArrow} aria-hidden="true">
                      <ArrowUpRight size={22} />
                    </span>
                  </div>
                  <h3 className={styles.featTitle}>{item.title}</h3>
                  <p className={styles.featMeta}>
                    <span className="num">{item.dateLabel}</span>: {item.category}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {firstRows.length > 0 && (
          <ul className={styles.rows}>
            {firstRows.map((item) => (
              <NewsRow key={item.slug} item={item} />
            ))}
          </ul>
        )}
      </section>

      {moreRows.length > 0 ? (
        <>
          <SubscribeStrip />
          <section className={`wrap ${styles.more}`} aria-label="More stories">
            <ul className={styles.rows}>
              {moreRows.map((item) => (
                <NewsRow key={item.slug} item={item} />
              ))}
            </ul>
          </section>
        </>
      ) : (
        <div className={styles.stripAlone}>
          <SubscribeStrip />
        </div>
      )}
    </div>
  );
}
