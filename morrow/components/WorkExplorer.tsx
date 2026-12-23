"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/data/projects";
import { FilterChips } from "./FilterChips";
import styles from "./WorkExplorer.module.css";

const ALL = "All";

/**
 * Work index: chip filters by service and sector over the full project list,
 * with a live count and a large two-column card grid (image, editorial line
 * above the name, meta line).
 */
export function WorkExplorer({
  projects,
  services,
  sectors,
}: {
  projects: Project[];
  services: string[];
  sectors: string[];
}) {
  const [service, setService] = useState(ALL);
  const [sector, setSector] = useState(ALL);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (service === ALL || (p.services as string[]).includes(service)) &&
          (sector === ALL || p.sector === sector),
      ),
    [projects, service, sector],
  );

  const dirty = service !== ALL || sector !== ALL;
  const clear = () => {
    setService(ALL);
    setSector(ALL);
  };

  return (
    <section className={`wrap ${styles.section}`} aria-labelledby="work-index-title">
      <div className={styles.intro}>
        <h2 id="work-index-title" className="tMd">
          Selected work, 1994&ndash;2026
        </h2>
        <p className={styles.introText}>
          Campuses and libraries, stations and streets, workplaces and homes &mdash; each one made with the people who
          use it. Filter by what we did or by the kind of building.
        </p>
      </div>

      <div className={styles.filters}>
        <FilterChips label="Services" options={services} value={service} onChange={setService} />
        <FilterChips label="Sectors" options={sectors} value={sector} onChange={setSector} />
      </div>

      <div className={styles.resultBar}>
        <p className={styles.count} role="status" aria-live="polite">
          Showing <span className="num">{filtered.length}</span> of <span className="num">{projects.length}</span>{" "}
          {projects.length === 1 ? "project" : "projects"}
        </p>
        {dirty && (
          <button type="button" className={styles.clear} onClick={clear}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <ul className={styles.grid}>
          {filtered.map((p) => (
            <li key={p.slug} className={styles.item}>
              <Link href={`/work/${p.slug}`} className={styles.card}>
                <div className={styles.media}>
                  <Image
                    src={`/images/${p.image}`}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 860px) 46vw, 100vw"
                    className={styles.img}
                  />
                </div>
                <p className={styles.line}>{p.line}</p>
                <h3 className={`tSm ${styles.name}`}>{p.title}</h3>
                <p className={styles.meta}>
                  {p.city} <span aria-hidden="true">&middot;</span> {p.sector}{" "}
                  <span aria-hidden="true">&middot;</span> {p.year}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty} role="status">
          <p className={`tMd ${styles.emptyTitle}`}>No projects match both filters yet.</p>
          <p className={styles.emptyText}>
            Try a different service or sector, or clear the filters to see all {projects.length} projects.
          </p>
          <button type="button" className="btn" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
