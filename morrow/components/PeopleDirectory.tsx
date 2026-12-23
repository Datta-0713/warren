"use client";

import { useMemo, useState } from "react";
import type { Person } from "@/lib/data/people";
import { FilterChips } from "./FilterChips";
import { Monogram } from "./Monogram";
import styles from "./PeopleDirectory.module.css";

const ALL = "All";

type View = "list" | "grid";

/**
 * People directory: List / Grid view toggle plus location, position and
 * discipline chips. People appear as monogram tiles (no photographs).
 */
export function PeopleDirectory({
  people,
  studios,
  groups,
  disciplines,
}: {
  people: Person[];
  studios: string[];
  groups: string[];
  disciplines: string[];
}) {
  const [view, setView] = useState<View>("list");
  const [studio, setStudio] = useState(ALL);
  const [group, setGroup] = useState(ALL);
  const [discipline, setDiscipline] = useState(ALL);

  const filtered = useMemo(
    () =>
      people.filter(
        (p) =>
          (studio === ALL || p.studio === studio) &&
          (group === ALL || p.group === group) &&
          (discipline === ALL || p.discipline === discipline),
      ),
    [people, studio, group, discipline],
  );

  const dirty = studio !== ALL || group !== ALL || discipline !== ALL;
  const clear = () => {
    setStudio(ALL);
    setGroup(ALL);
    setDiscipline(ALL);
  };

  return (
    <section className={`wrap ${styles.directory}`} aria-labelledby="people-directory-title">
      <h2 id="people-directory-title" className="srOnly">
        Our people
      </h2>

      <div className={styles.toolbar}>
        <div className={styles.viewToggle} role="group" aria-label="View mode">
          <span className={styles.viewLegend}>View</span>
          <div className={styles.viewButtons}>
            <button
              type="button"
              className={styles.viewBtn}
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              List
            </button>
            <button
              type="button"
              className={styles.viewBtn}
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              Grid
            </button>
          </div>
        </div>
        <div className={styles.filters}>
          <FilterChips label="Location" options={studios} value={studio} onChange={setStudio} />
          <FilterChips label="Position" options={groups} value={group} onChange={setGroup} />
          <FilterChips label="Discipline" options={disciplines} value={discipline} onChange={setDiscipline} />
        </div>
      </div>

      <div className={styles.resultBar}>
        <p className={styles.count} role="status" aria-live="polite">
          Showing <span className="num">{filtered.length}</span> of <span className="num">{people.length}</span> people
        </p>
        {dirty && (
          <button type="button" className={styles.clear} onClick={clear}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty} role="status">
          <p className={`tMd ${styles.emptyTitle}`}>Nobody matches all of those filters.</p>
          <p className={styles.emptyText}>Try a wider combination, or clear the filters to see all {people.length} people.</p>
          <button type="button" className="btn" onClick={clear}>
            Clear filters
          </button>
        </div>
      ) : view === "list" ? (
        <ul className={styles.list}>
          {filtered.map((p) => (
            <li key={p.name} className={styles.row}>
              <Monogram name={p.name} size="md" />
              <div className={styles.rowMain}>
                <h3 className={`tSm ${styles.name}`}>{p.name}</h3>
                <p className={styles.role}>{p.role}</p>
              </div>
              <p className={styles.rowMeta}>
                <span>{p.studio}</span>
                <span className={styles.dot} aria-hidden="true">
                  &middot;
                </span>
                <span>{p.discipline}</span>
                <span className={styles.dot} aria-hidden="true">
                  &middot;
                </span>
                <span className="num">Since {p.since}</span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <ul className={styles.grid}>
          {filtered.map((p) => (
            <li key={p.name} className={styles.card}>
              <div className={styles.tile}>
                <Monogram name={p.name} size="lg" />
              </div>
              <h3 className={`tSm ${styles.name}`}>{p.name}</h3>
              <p className={styles.role}>{p.role}</p>
              <p className={styles.cardMeta}>
                {p.studio} <span aria-hidden="true">&middot;</span> since <span className="num">{p.since}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
