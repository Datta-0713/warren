import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { adjacentProjects, getProject, projects } from "@/lib/data/projects";
import { altFor } from "@/lib/alt";
import { pageMetadata } from "@/lib/meta";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import styles from "./project.module.css";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: `${project.line}. ${project.sector}, ${project.city} — ${project.status.toLowerCase()}, ${project.year}.`,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = adjacentProjects(project.slug);

  const facts: { label: string; value: string }[] = [
    { label: "Client", value: project.client },
    { label: "Location", value: project.city },
    { label: "Sector", value: project.sector },
    { label: "Status", value: project.status },
    { label: "Year", value: project.year },
    { label: "Area / length", value: project.area },
  ];

  return (
    <article className={styles.project}>
      {/* Title block */}
      <header className={`wrap ${styles.head}`}>
        <Link href="/work" className={`link linkQuiet ${styles.back}`}>
          <ArrowLeft size={16} />
          All work
        </Link>
        <h1 className={`tHero ${styles.title}`}>{project.title}</h1>
        <p className={`lead ${styles.line}`}>{project.line}</p>
      </header>

      {/* Hero image */}
      <div className={`wrap ${styles.heroWrap}`}>
        <div className={styles.heroMedia}>
          <Image
            src={`/images/${project.image}`}
            alt={project.alt}
            fill
            sizes="100vw"
            className={styles.cover}
            priority
          />
        </div>
      </div>

      {/* Facts */}
      <section className={`wrap ${styles.factsWrap}`} aria-label="Project facts">
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <dt className={styles.factLabel}>{f.label}</dt>
              <dd className={styles.factValue}>{f.value}</dd>
            </div>
          ))}
          <div className={`${styles.fact} ${styles.factWide}`}>
            <dt className={styles.factLabel}>Services</dt>
            <dd className={styles.factValue}>{project.services.join(", ")}</dd>
          </div>
        </dl>
      </section>

      {/* Story */}
      <section className={`wrap ${styles.storyWrap}`} aria-labelledby="story-title">
        <div className={styles.storyGrid}>
          <div className={styles.storySide}>
            <h2 id="story-title" className={`tMd ${styles.storyHead}`}>
              About the project
            </h2>
          </div>
          <div className={styles.storyBody}>
            <p className={`${styles.storyLead} balance`}>{project.story[0]}</p>
            {project.story.slice(1).map((para) => (
              <p key={para.slice(0, 32)} className={styles.storyPara}>
                {para}
              </p>
            ))}

            {project.quote && (
              <figure className={styles.quote}>
                <blockquote className={styles.quoteText}>
                  <p>&ldquo;{project.quote.text}&rdquo;</p>
                </blockquote>
                <figcaption className={styles.quoteBy}>
                  <span className={styles.quoteBar} aria-hidden="true" />
                  <span>
                    <strong>{project.quote.by}</strong>
                    <br />
                    {project.quote.role}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {project.gallery.length > 0 && (
          <div className={styles.gallery}>
            {project.gallery.map((file) => (
              <figure key={file} className={styles.galleryItem} data-parallax-section>
                <div className={styles.galleryMedia}>
                  <Image
                    src={`/images/${file}`}
                    alt={altFor(file)}
                    fill
                    sizes="(min-width: 860px) 46vw, 100vw"
                    className={styles.cover}
                  />
                </div>
                <figcaption className={styles.galleryCap}>{altFor(file)}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Adjacent projects */}
      <nav className={`wrap ${styles.adjacentWrap}`} aria-label="More projects">
        <h2 className="tMd">More projects</h2>
        <ul className={styles.adjacent}>
          {[
            { p: prev, dir: "prev" as const },
            { p: next, dir: "next" as const },
          ].map(({ p, dir }) => (
            <li key={dir} className={styles.adjItem}>
              <Link href={`/work/${p.slug}`} className={styles.adjLink}>
                <div className={styles.adjMedia}>
                  <Image src={`/images/${p.image}`} alt="" fill sizes="(min-width: 860px) 46vw, 100vw" className={styles.cover} />
                </div>
                <span className={styles.adjLabel}>
                  {dir === "prev" ? <ArrowLeft size={16} /> : null}
                  {dir === "prev" ? "Previous project" : "Next project"}
                  {dir === "next" ? <ArrowRight size={16} /> : null}
                </span>
                <span className={`tSm ${styles.adjTitle}`}>{p.title}</span>
                <span className={styles.adjMeta}>
                  {p.city} <span aria-hidden="true">&middot;</span> {p.sector}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.allRow}>
          <Link href="/work" className="arrowLink">
            View all projects
            <ArrowRight size={22} />
          </Link>
        </div>
      </nav>
    </article>
  );
}
