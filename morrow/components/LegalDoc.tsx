import styles from "./LegalDoc.module.css";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Shared layout for policy documents (Privacy Statement, Supplier Code of
 * Conduct): title block, a sticky "on this page" index on desktop and the
 * sections with stable anchor ids.
 */
export function LegalDoc({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  const items = sections.map((s) => ({ ...s, id: slugify(s.heading) }));

  return (
    <article className={styles.doc}>
      <header className={`wrap ${styles.head}`}>
        <h1 className={`tXl ${styles.title}`}>{title}</h1>
        <p className={styles.intro}>{intro}</p>
        <p className={styles.updated}>
          Last updated: <span className="num">{updated}</span>
        </p>
      </header>

      <div className={`wrap ${styles.layout}`}>
        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.tocLabel}>On this page</p>
          <ol>
            {items.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={styles.tocLink}>
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.body}>
          {items.map((s) => (
            <section key={s.id} id={s.id} className={styles.section} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`} className={`tSm ${styles.h2}`}>
                {s.heading}
              </h2>
              {s.paragraphs?.map((p) => (
                <p key={p.slice(0, 36)} className={styles.para}>
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className={styles.list}>
                  {s.list.map((li) => (
                    <li key={li.slice(0, 36)}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
