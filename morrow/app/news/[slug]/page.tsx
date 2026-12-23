import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getNewsItem, news, relatedNews } from "@/lib/data/news";
import { getProject } from "@/lib/data/projects";
import { absUrl, pageMetadata } from "@/lib/meta";
import { Monogram } from "@/components/Monogram";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/Icons";
import styles from "./article.module.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.excerpt,
    path: `/news/${item.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const item = getNewsItem(slug);
  if (!item) notFound();

  const related = relatedNews(item.slug, 3);
  const relatedProjects = (item.relatedProjects ?? [])
    .map((s) => getProject(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const shareUrl = encodeURIComponent(absUrl(`/news/${item.slug}`));

  return (
    <article className={styles.article}>
      <header className={`wrap ${styles.head}`}>
        <Link href={item.category === "Perspectives" ? "/news/perspectives" : "/news"} className={`link linkQuiet ${styles.back}`}>
          <ArrowLeft size={16} />
          {item.category === "Perspectives" ? "Perspectives" : "News"}
        </Link>
        <p className={styles.topline}>
          <span className={styles.topInk}>News</span>{" "}
          <span className={styles.topGrey}>{item.category}</span>
        </p>
        <h1 className={`${styles.title} balance`}>{item.title}</h1>
        <p className={styles.meta}>
          <span className="num">{item.dateLabel}</span>
          {item.readingTime ? (
            <>
              <span aria-hidden="true"> &middot; </span>
              {item.readingTime}
            </>
          ) : null}
        </p>
      </header>

      <div className={styles.hero}>
        <Image src={`/images/${item.image}`} alt={item.alt} fill sizes="100vw" className={styles.heroImg} priority />
      </div>

      <div className={`wrap ${styles.layout}`}>
        <aside className={styles.aside} aria-label="About this article">
          {item.author && (
            <div className={styles.author}>
              <Monogram name={item.author.name} size="md" />
              <div>
                <p className={styles.authorName}>{item.author.name}</p>
                <p className={styles.authorRole}>{item.author.role}</p>
              </div>
            </div>
          )}
          <dl className={styles.details}>
            <div>
              <dt>Published</dt>
              <dd>{item.dateLabel}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            {item.readingTime && (
              <div>
                <dt>Reading time</dt>
                <dd>{item.readingTime}</dd>
              </div>
            )}
          </dl>
          <div className={styles.share}>
            <p className={styles.shareLabel}>Share</p>
            <div className={styles.shareLinks}>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shareBtn}
              >
                LinkedIn
                <ArrowUpRight size={16} />
                <span className="srOnly"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:?subject=${encodeURIComponent(item.title)}&body=${shareUrl}`} className={styles.shareBtn}>
                Email
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </aside>

        <div className={styles.body}>
          <p className={`${styles.lead} balance`}>{item.excerpt}</p>

          {item.body.map((section, i) => (
            <section key={`${item.slug}-s${i}`} className={styles.section}>
              {section.heading && <h2 className={`tMd ${styles.h2}`}>{section.heading}</h2>}
              {section.paragraphs.map((para) => (
                <p key={para.slice(0, 40)} className={styles.para}>
                  {para}
                </p>
              ))}
              {section.quote && (
                <figure className={styles.quote}>
                  <span className={styles.quoteMark} aria-hidden="true">
                    &ldquo;
                  </span>
                  <blockquote className={styles.quoteText}>
                    <p>{section.quote.text}</p>
                  </blockquote>
                  <figcaption className={styles.quoteBy}>{section.quote.by}</figcaption>
                </figure>
              )}
            </section>
          ))}

          {relatedProjects.length > 0 && (
            <aside className={styles.relatedProjects} aria-labelledby="related-projects-title">
              <h2 id="related-projects-title" className="label muted">
                Related projects
              </h2>
              <ul>
                {relatedProjects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}`} className={styles.projectLink}>
                      <span className={styles.projectThumb}>
                        <Image src={`/images/${p.image}`} alt="" fill sizes="112px" className={styles.cover} />
                      </span>
                      <span className={styles.projectText}>
                        <span className={`tSm ${styles.projectName}`}>{p.title}</span>
                        <span className={styles.projectLine}>{p.line}</span>
                      </span>
                      <ArrowRight size={20} />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className={`wrap ${styles.related}`} aria-labelledby="related-news-title">
          <div className={styles.relatedHead}>
            <h2 id="related-news-title" className="tMd">
              More from the studio
            </h2>
            <Link href="/news" className="arrowLink">
              All news
              <ArrowRight size={20} />
            </Link>
          </div>
          <ul className={styles.relatedGrid}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/news/${r.slug}`} className={styles.relCard}>
                  <div className={styles.relMedia}>
                    <Image
                      src={`/images/${r.image}`}
                      alt={r.alt}
                      fill
                      sizes="(min-width: 860px) 30vw, 100vw"
                      className={styles.cover}
                    />
                  </div>
                  <span className={styles.relMeta}>
                    {r.category} <span aria-hidden="true">&middot;</span> {r.dateLabel}
                  </span>
                  <span className={`tSm ${styles.relTitle}`}>{r.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
