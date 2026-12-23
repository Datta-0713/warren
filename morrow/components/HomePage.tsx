import Link from "next/link";
import { featuredProjects } from "@/lib/data/projects";
import { news } from "@/lib/data/news";
import { BarWeave } from "./BarWeave";
import { WordStrip } from "./WordStrip";
import { ProjectRail } from "./ProjectRail";
import { SnakeFeature, type SnakeFeatureProps } from "./SnakeFeature";
import { SubscribeStrip } from "./SubscribeStrip";
import { NewsRail } from "./NewsRail";
import { ArrowRight } from "./Icons";
import styles from "./HomePage.module.css";

/**
 * The four photo features, in the reference's own order and form: an award
 * story, a project, a conversation, a guide. Each is a wide or indented
 * photograph with colour bars tucked behind its top edge (the "snake" grid),
 * a large plain headline and a quiet grey link — never captions on the image.
 */
const FEATURES: SnakeFeatureProps[] = [
  {
    id: "feature-award",
    title: "Bengaluru City Library named Best Public Building at the Indian Architecture Awards 2026",
    href: "/news/bengaluru-city-library-named-best-public-building",
    cta: "Read More",
    image: "library-int.webp",
    alt: "A grand multi-storey library hall lined with tall wooden bookshelves beneath arched skylights",
    layout: "wide",
    gap: "lg",
    bars: [
      { c: 2, s: 3, k: "forest", pos: "top" },
      { c: 2, k: "blue", pos: "full" },
    ],
  },
  {
    id: "feature-campus",
    title: "Connected to its lake \u2014 Kaveri Lakefront Campus handed over ahead of the new term",
    href: "/work/kaveri-lakefront-campus",
    cta: "View Project",
    image: "thejas-campus.webp",
    alt: "Brick university buildings with steep gables reflected in a still ornamental lake",
    layout: "indent",
    gap: "sm",
    bars: [
      { c: 0, s: 2, k: "pink", pos: "top" },
      { c: 2, k: "yellow", pos: "full" },
      { c: 4, k: "maroon", pos: "full" },
      { c: 1, k: "red", pos: "full" },
      { c: 2, s: 3, k: "orange", pos: "top" },
    ],
  },
  {
    id: "feature-ease",
    title: "Designing with ease \u2014 the case for a slower architecture",
    href: "/news/designing-with-ease",
    cta: "Read More",
    image: "tiled-roof.webp",
    alt: "Overlapping dark tiled roofs on old whitewashed buildings, one frame edged with climbing vines",
    layout: "wide",
    gap: "sm",
    bars: [
      { c: 0, s: 2.66, k: "aqua", pos: "top" },
      { c: 2, k: "pink", pos: "full" },
    ],
  },
  {
    id: "feature-guide",
    title: "Our \u2018Go Natural\u2019 guide \u2014 a practical fieldbook for climate-responsive buildings",
    href: "/news/go-natural-guide",
    cta: "Read More",
    image: "banyan.webp",
    alt: "The dense curtain of hanging aerial roots and trunks of an enormous old tree",
    layout: "indent",
    gap: "lg",
    bars: [
      { c: 2, s: 4, k: "orange", pos: "top" },
      { c: 0, k: "orange", pos: "full" },
      { c: 0, s: 2, k: "maroon", pos: "top" },
      { c: 2, k: "aqua", pos: "full" },
      { c: 1, k: "yellow", pos: "full" },
    ],
  },
];

/** The home page: hero bar-grid → with-strip → projects → partnership → 4 snake-parallax features → subscribe → news rail → accolade. */
export function HomePage() {
  const railNews = news
    .filter((n) => !["bengaluru-city-library-named-best-public-building", "designing-with-ease", "go-natural-guide"].includes(n.slug))
    .slice(0, 9);

  return (
    <>
      {/* 1 — Hero: the bar-grid artwork, then the statement beneath it (as on the reference) */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroArt} aria-hidden="true">
          <BarWeave layout="hero" className={styles.heroWeave} />
        </div>
        <div className={`wrap ${styles.heroCopy}`}>
          <h1 id="hero-title" className={styles.heroTitle}>
            Buildings for everyday life.
          </h1>
        </div>
      </section>

      {/* 2 — Word strip + intro */}
      <WordStrip />

      {/* 3 — Project rail */}
      <ProjectRail projects={featuredProjects} />

      {/* 4 — Partnership statements: bar artwork on the left, two statements on the right */}
      <section className={styles.pair} aria-label="Who we work with and how">
        <div className={`wrap ${styles.pairGrid}`}>
          <div className={styles.pairWeave} aria-hidden="true">
            <BarWeave layout="pair" tone="spectrum" className={styles.pairWeaveInner} />
          </div>
          <div className={styles.pairMain}>
            <article className={styles.pairItem} data-reveal>
              <h2 className="tXl">Nothing great is made alone</h2>
              <p className={styles.pairText}>
                Design is a partnership. We work with — not for — the people who use what we make: librarians, teachers,
                commuters, masons and the neighbours who walk past every day.
              </p>
              <Link href="/people" className="arrowLink">
                Meet the team
                <ArrowRight size={22} />
              </Link>
            </article>

            <article className={styles.pairItem} data-reveal>
              <h2 className="tXl">Architecture at the intersection</h2>
              <p className={styles.pairText}>
                We design at the intersection of culture, climate and craft. Held together, these three threads let a
                building make a quiet contribution to the place it stands in.
              </p>
              <Link href="/practice" className="arrowLink">
                Our approach
                <ArrowRight size={22} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 5–8 — Snake-parallax features: photograph, bars behind its top edge, huge headline, grey link */}
      {FEATURES.map((f) => (
        <SnakeFeature key={f.id} {...f} />
      ))}

      {/* 9–10 — Subscribe strip */}
      <SubscribeStrip />

      {/* 11 — News rail */}
      <NewsRail items={railNews} />

      {/* 12 — Accolade line */}
      <section className={styles.accolade} aria-label="Recognition">
        <div className={`wrap ${styles.accoladeInner}`} data-reveal>
          <p className={`tMd ${styles.accoladeText}`}>
            Named one of India&rsquo;s ten most influential practices in public architecture by the Indian Design Council,
            and three times a winner at the Indian Architecture Awards.
          </p>
          <p className={styles.accoladeMeta}>Bengaluru &amp; Hyderabad · Since 1994</p>
        </div>
      </section>
    </>
  );
}
