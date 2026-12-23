"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, SearchIcon } from "./Icons";
import styles from "./SearchClient.module.css";

export type SearchEntry = {
  title: string;
  href: string;
  /** "Project", "Perspective", "News", "People", a news category, or "Page" */
  kind: string;
  meta: string;
  text: string;
};

const SUGGESTIONS = ["Library", "Transit", "Housing", "Climate", "Hyderabad", "Craft", "Careers"];

function tokenise(input: string): string[] {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

function snippet(text: string, tokens: string[]): string {
  if (!text) return "";
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of tokens) {
    const i = lower.indexOf(t);
    if (i !== -1 && (at === -1 || i < at)) at = i;
  }
  const start = Math.max(0, at - 40);
  const cut = text.slice(start, start + 170).trim();
  return `${start > 0 ? "…" : ""}${cut}${start + 170 < text.length ? "…" : ""}`;
}

/**
 * Client-side search over a small pre-built index (projects, news and
 * Perspectives, people, and static pages). Every token must match; title
 * matches score higher than body matches. The query is mirrored to the URL
 * (`?q=`) with replaceState so a search can be shared or reloaded.
 */
export function SearchClient({ entries }: { entries: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  /* Read ?q= just after mount so the page can be fully static (no useSearchParams). */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q") ?? "";
    if (!q) return;
    const id = window.setTimeout(() => {
      setQuery(q);
      setSubmitted(q);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const syncUrl = (q: string) => {
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set("q", q.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url.toString());
  };

  const results = useMemo(() => {
    const tokens = tokenise(submitted);
    if (tokens.length === 0) return [];
    const scored: { entry: SearchEntry; score: number }[] = [];
    for (const entry of entries) {
      const title = entry.title.toLowerCase();
      const meta = entry.meta.toLowerCase();
      const text = entry.text.toLowerCase();
      let score = 0;
      let all = true;
      for (const t of tokens) {
        let s = 0;
        if (title.includes(t)) s += 6;
        if (meta.includes(t)) s += 2;
        if (text.includes(t)) s += 1;
        if (s === 0) {
          all = false;
          break;
        }
        score += s;
      }
      if (!all) continue;
      if (title.startsWith(tokens[0] ?? "")) score += 4;
      scored.push({ entry, score });
    }
    return scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title)).slice(0, 40);
  }, [entries, submitted]);

  const run = (q: string) => {
    setQuery(q);
    setSubmitted(q);
    syncUrl(q);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(inputRef.current?.value ?? query);
  };

  const tokens = tokenise(submitted);
  const hasQuery = submitted.trim().length > 0;

  return (
    <section className={`wrap ${styles.search}`} aria-labelledby="search-form-title">
      <h2 id="search-form-title" className="srOnly">
        Search Morrow Architects
      </h2>

      <form className={styles.form} role="search" onSubmit={onSubmit}>
        <label htmlFor="site-search" className={styles.label}>
          Search the site
        </label>
        <div className={styles.field}>
          <SearchIcon size={24} className={styles.fieldIcon} />
          <input
            ref={inputRef}
            id="site-search"
            name="q"
            type="search"
            className={styles.input}
            placeholder="Projects, people, essays, places…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
            aria-describedby="search-hint"
          />
          <button type="submit" className={`btn ${styles.submit}`}>
            Search
          </button>
        </div>
        <p id="search-hint" className={styles.hint}>
          Try a place, a building type or a subject. Results update when you press Search or Enter.
        </p>
      </form>

      <div className={styles.suggest} role="group" aria-label="Suggested searches">
        <span className={styles.suggestLabel}>Try</span>
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" className={styles.chip} onClick={() => run(s)}>
            {s}
          </button>
        ))}
      </div>

      <p className={styles.status} role="status" aria-live="polite">
        {hasQuery
          ? results.length === 0
            ? `No results for “${submitted.trim()}”`
            : `${results.length} ${results.length === 1 ? "result" : "results"} for “${submitted.trim()}”`
          : ""}
      </p>

      {hasQuery && results.length > 0 && (
        <ol className={styles.results}>
          {results.map(({ entry }) => (
            <li key={`${entry.kind}-${entry.href}-${entry.title}`} className={styles.item}>
              <Link href={entry.href} className={styles.row}>
                <span className={styles.rowKind} data-kind={entry.kind}>
                  {entry.kind}
                </span>
                <span className={styles.rowMain}>
                  <span className={`tMd ${styles.rowTitle}`}>{entry.title}</span>
                  <span className={styles.rowMeta}>{entry.meta}</span>
                  <span className={styles.rowSnippet}>{snippet(entry.text, tokens)}</span>
                </span>
                <span className={styles.rowArrow} aria-hidden="true">
                  <ArrowRight size={22} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}

      {hasQuery && results.length === 0 && (
        <div className={styles.empty} role="region" aria-label="No results">
          <p className={`tMd ${styles.emptyTitle}`}>Nothing matched “{submitted.trim()}” &mdash; not yet.</p>
          <p className={styles.emptyText}>
            Check the spelling, try a broader word such as &ldquo;library&rdquo; or &ldquo;Bengaluru&rdquo;, or browse
            the full index instead.
          </p>
          <div className={styles.emptyLinks}>
            <Link href="/work" className="btn">
              Browse all work
              <ArrowRight size={18} />
            </Link>
            <Link href="/news" className="arrowLink">
              Read the news
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      )}

      {!hasQuery && (
        <div className={styles.start} aria-hidden="true">
          <p className={styles.startNum}>
            <span className="num">{entries.length}</span>
          </p>
          <p className={styles.startText}>entries indexed: every project, story, essay, person and page on this site.</p>
        </div>
      )}

      <noscript>
        <p className={styles.noscript}>
          Search runs in your browser and needs JavaScript. You can still browse{" "}
          <Link href="/work" className="link">
            all work
          </Link>{" "}
          and{" "}
          <Link href="/news" className="link">
            all news
          </Link>{" "}
          directly.
        </p>
      </noscript>
    </section>
  );
}
