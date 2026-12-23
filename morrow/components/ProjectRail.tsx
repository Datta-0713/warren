"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/data/projects";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRail } from "@/lib/useRail";
import { ArrowLeft, ArrowRight } from "./Icons";
import styles from "./ProjectRail.module.css";

/**
 * Home project rail: a horizontal, draggable, auto-advancing carousel of the
 * featured projects with a live counter ("1 of 17") and a link to /work.
 */
export function ProjectRail({ projects }: { projects: Project[] }) {
  const reduced = useReducedMotion();
  const rail = useRail({
    count: projects.length,
    autoMs: 5500,
    reduced,
    labelFor: (i) => projects[i]?.title ?? "",
  });
  const { index, status, viewportRef, trackRef, dragHandlers } = rail;

  return (
    <section
      className={styles.section}
      aria-labelledby="rail-title"
      onPointerEnter={() => rail.setPaused(true)}
      onPointerLeave={() => rail.setPaused(false)}
      onFocusCapture={() => rail.setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rail.setPaused(false);
      }}
    >
      <div className={`wrap ${styles.head}`}>
        <div className={styles.headMain}>
          <p className={styles.counter} aria-hidden="true">
            <span className="num">{index + 1}</span> of <span className="num">{projects.length}</span>
          </p>
          <h2 id="rail-title" className={`${styles.title} tLg`}>
            <span className={styles.titleInk}>It is not what we make.</span>{" "}
            <span className={styles.titleGrey}>It is what we make possible.</span>
          </h2>
        </div>
        <p className="srOnly" role="status" aria-live="polite">
          {status}
        </p>
      </div>

      <div
        ref={viewportRef}
        className={styles.viewport}
        role="group"
        aria-roledescription="carousel"
        aria-label="Selected projects — use the arrow keys or the previous and next buttons"
        tabIndex={0}
        {...dragHandlers}
      >
        <ul ref={trackRef as unknown as React.RefObject<HTMLUListElement>} className={styles.track}>
          {projects.map((p, i) => (
            <li key={p.slug} className={styles.slide} aria-roledescription="slide" aria-label={`${i + 1} of ${projects.length}: ${p.title}`}>
              <Link href={`/work/${p.slug}`} className={styles.card} draggable={false}>
                <div className={styles.media}>
                  <Image
                    src={`/images/${p.image}`}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1100px) 60vw, 82vw"
                    className={styles.img}
                    draggable={false}
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                </div>
                <div className={styles.meta}>
                  <h3 className="tSm">{p.title}</h3>
                  <p className={styles.line}>{p.line}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={`wrap ${styles.controls}`}>
        <div className={styles.buttons}>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.prev(true)} aria-label="Previous project">
            <ArrowLeft size={20} />
          </button>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.next(true)} aria-label="Next project">
            <ArrowRight size={20} />
          </button>
        </div>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.progressBar} style={{ width: `${((index + 1) / projects.length) * 100}%` }} />
        </div>
        <Link href="/work" className={`arrowLink ${styles.all}`}>
          View all projects
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}
