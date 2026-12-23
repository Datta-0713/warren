import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { practice } from "@/lib/data/practice";
import { SECTORS, SERVICES } from "@/lib/data/projects";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/PageHero";
import { PracticeSlider } from "@/components/PracticeSlider";
import { ArrowRight, ArrowUpRight, CheckIcon, CloseIcon } from "@/components/Icons";
import styles from "./practice.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Practice",
  description:
    "How Morrow Architects works: 120+ architects, urbanists, researchers and makers in Bengaluru and Hyderabad, designing with culture, climate and craft — and reporting honestly on carbon.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <>
      <PageHero line1="Collective practice" line2="Designing with – not for" tone="laterite" />

      {/* Intro */}
      <section className={`wrap ${styles.intro}`} aria-label="Who we are">
        <div className={styles.side}>
          <p className={`tMd ${styles.sideLine}`}>Culture, climate and craft — the three working materials of every project.</p>
        </div>
        <div className={styles.introBody}>
          <p className={styles.introLead}>{practice.intro[0]}</p>
          {practice.intro.slice(1).map((para) => (
            <p key={para.slice(0, 32)} className={styles.introPara}>
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Slider */}
      <PracticeSlider slides={[...practice.slider]} label="Life in the studio" />

      {/* Services & sectors */}
      <section className={`wrap ${styles.services}`} aria-labelledby="services-title">
        <div className={styles.sectionHead}>
          <h2 id="services-title" className="tLg">
            What we do
          </h2>
          <p className={styles.sectionLead}>
            One studio, many hands. A project team is assembled around the questions a building asks, not around a
            departmental chart &mdash; so a stone carver, a building physicist and a transit planner may all sit at the
            same table.
          </p>
        </div>
        <div className={styles.lists}>
          <div>
            <h3 className={`label ${styles.listHead}`}>Services</h3>
            <ul className={styles.list}>
              {SERVICES.map((s) => (
                <li key={s} className={styles.listItem}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={`label ${styles.listHead}`}>Sectors</h3>
            <ul className={styles.list}>
              {SECTORS.map((s) => (
                <li key={s} className={styles.listItem}>
                  {s}
                </li>
              ))}
            </ul>
            <p className={styles.listNote}>
              Looking for examples?{" "}
              <Link href="/work" className="link">
                Browse the work
                <ArrowUpRight size={15} />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className={`wrap ${styles.pillars}`} aria-labelledby="pillars-title">
        <div className={styles.sectionHead}>
          <h2 id="pillars-title" className="tLg">
            Three threads we weave
          </h2>
          <p className={styles.sectionLead}>
            We design at the intersection of culture, climate and technology. Each one is a promise, and each one is
            measured after handover.
          </p>
        </div>

        {practice.pillars.map((pillar, i) => (
          <article key={pillar.id} className={`${styles.pillar} ${i % 2 === 1 ? styles.pillarFlip : ""}`}>
            <div className={styles.pillarText} data-reveal>
              <h3 className={`tXl ${styles.pillarTitle}`}>{pillar.title}</h3>
              <p className={`tMd ${styles.pillarStatement}`}>{pillar.statement}</p>
              {pillar.paragraphs.map((para) => (
                <p key={para.slice(0, 32)} className={styles.pillarPara}>
                  {para}
                </p>
              ))}
              <figure className={styles.pillarQuote}>
                <blockquote>
                  <p>&ldquo;{pillar.quote.text}&rdquo;</p>
                </blockquote>
                <figcaption>
                  <strong>{pillar.quote.by}</strong> &middot; {pillar.quote.role}
                </figcaption>
              </figure>
              <Link href={pillar.link.href} className="arrowLink">
                {pillar.link.label}
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className={styles.pillarMedia} data-reveal data-parallax-section>
              <div className={styles.pillarMediaInner} data-parallax="8">
                <Image
                  src={`/images/${pillar.image}`}
                  alt={pillar.alt}
                  fill
                  sizes="(min-width: 860px) 46vw, 100vw"
                  className={styles.pillarImg}
                />
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Approach */}
      <section className={`wrap ${styles.approach}`} aria-labelledby="approach-title">
        <div className={styles.sectionHead}>
          <h2 id="approach-title" className="tLg">
            How we work
          </h2>
        </div>
        <div className={styles.approachGrid}>
          <div className={styles.approachText} data-reveal>
            {practice.approach.paragraphs.map((para, i) => (
              <p key={para.slice(0, 32)} className={i === 0 ? styles.introLead : styles.introPara}>
                {para}
              </p>
            ))}
          </div>
          <div className={styles.alwaysNever} data-reveal>
            <div className={styles.anCol}>
              <h3 className={`label ${styles.listHead}`}>We are always</h3>
              <ul className={styles.anList}>
                {practice.approach.always.map((item) => (
                  <li key={item}>
                    <span className={`${styles.anIcon} ${styles.anYes}`} aria-hidden="true">
                      <CheckIcon size={16} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.anCol}>
              <h3 className={`label ${styles.listHead}`}>We are never</h3>
              <ul className={styles.anList}>
                {practice.approach.never.map((item) => (
                  <li key={item}>
                    <span className={`${styles.anIcon} ${styles.anNo}`} aria-hidden="true">
                      <CloseIcon size={15} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Research note */}
      <section className={`wrap ${styles.research}`} aria-labelledby="research-title">
        <div className={styles.researchPanel} data-reveal>
          <div className={styles.researchTop}>
            <p className={styles.researchKicker}>In-house research cell</p>
            <h2 id="research-title" className={`tXl ${styles.researchName}`}>
              {practice.researchNote.name}
            </h2>
            <p className={styles.researchLine}>
              {practice.researchNote.line} Founded <span className="num">{practice.researchNote.founded}</span>.
            </p>
          </div>
          <div className={styles.researchBody}>
            {practice.researchNote.paragraphs.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            <Link href={practice.researchNote.link.href} className="arrowLink linkLight">
              {practice.researchNote.link.label}
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={`wrap ${styles.statsWrap}`} aria-label="Morrow Architects in numbers">
        <ul className={styles.stats}>
          {practice.stats.map((s) => (
            <li key={s.label} className={styles.stat}>
              <span className={`tLg num ${styles.statValue}`}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
