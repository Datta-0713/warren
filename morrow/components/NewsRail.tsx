"use client";

import Link from "next/link";
import Image from "next/image";
import type { NewsItem } from "@/lib/data/news";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRail } from "@/lib/useRail";
import { ArrowLeft, ArrowRight } from "./Icons";
import styles from "./NewsRail.module.css";

/**
 * Horizontal news rail (home + perspectives): image cards with category,
 * date and title; auto-advances, pauses on hover/focus and supports drag
 * and arrow keys.
 */
export function NewsRail({
  items,
  viewAll = { label: "All news", href: "/news" },
}: {
  items: NewsItem[];
  viewAll?: { label: string; href: string };
}) {
  const reduced = useReducedMotion();
  const rail = useRail({
    count: items.length,
    autoMs: 5200,
    reduced,
    labelFor: (i) => items[i]?.title ?? "",
  });
  const { status, viewportRef, trackRef, dragHandlers } = rail;

  return (
    <section
      className={styles.section}
      aria-labelledby="news-rail-title"
      onPointerEnter={() => rail.setPaused(true)}
      onPointerLeave={() => rail.setPaused(false)}
      onFocusCapture={() => rail.setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rail.setPaused(false);
      }}
    >
      <div className={`wrap ${styles.head}`}>
        <div>
          <h2 id="news-rail-title" className="tLg">
            News &amp; Perspectives
          </h2>
        </div>
        <div className={styles.headActions}>
          <div className={styles.buttons}>
            <button type="button" className={styles.arrowBtn} onClick={() => rail.prev(true)} aria-label="Previous news item">
              <ArrowLeft size={20} />
            </button>
            <button type="button" className={styles.arrowBtn} onClick={() => rail.next(true)} aria-label="Next news item">
              <ArrowRight size={20} />
            </button>
          </div>
          <Link href={viewAll.href} className={`arrowLink ${styles.all}`}>
            {viewAll.label}
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
      <p className="srOnly" role="status" aria-live="polite">
        {status}
      </p>

      <div
        ref={viewportRef}
        className={styles.viewport}
        role="group"
        aria-roledescription="carousel"
        aria-label="News and perspectives — use the arrow keys or the previous and next buttons"
        tabIndex={0}
        {...dragHandlers}
      >
        <ul ref={trackRef as unknown as React.RefObject<HTMLUListElement>} className={styles.track}>
          {items.map((item) => (
            <li key={item.slug} className={styles.slide}>
              <Link href={`/news/${item.slug}`} className={styles.card} draggable={false}>
                <div className={styles.media}>
                  <Image
                    src={`/images/${item.image}`}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 900px) 30vw, 80vw"
                    className={styles.img}
                    draggable={false}
                  />
                </div>
                <div className={styles.meta}>
                  <span className={`label ${styles.cat}`}>
                    {item.category} <span aria-hidden="true">·</span> {item.dateLabel}
                  </span>
                  <h3 className={styles.title}>{item.title}</h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
