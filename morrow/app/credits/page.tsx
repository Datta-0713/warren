import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { credits } from "@/lib/data/credits";
import { pageMetadata } from "@/lib/meta";
import { ArrowUpRight } from "@/components/Icons";
import styles from "./credits.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Credits",
  description:
    "Photography and video credits and licences for the Morrow Architects concept website: 66 photographs from Unsplash under the Unsplash License, and an ocean clip from Pexels under the Pexels License.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <article className={styles.page}>
      <header className={`wrap ${styles.head}`}>
        <h1 className={`tHero ${styles.title}`}>Credits</h1>
        <p className={styles.intro}>
          Morrow Architects is a concept website. The buildings in our copy are imagined, and so are the people; the
          photographs are real, and they are borrowed with thanks.
        </p>
        <div className={styles.notes}>
          <p>
            Every photograph on this site comes from{" "}
            <a href="https://unsplash.com/" target="_blank" rel="noopener noreferrer" className="link">
              Unsplash
            </a>{" "}
            and is used under the{" "}
            <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="link">
              Unsplash License
            </a>
            . Each file was resized to 1600&nbsp;px on the long edge and converted to WebP; no other changes were made.
            Photographers are credited by name beside each image, with thanks. Alt text describes what each photograph
            shows; it is not a claim that the pictured building was designed by this practice.
          </p>
          <p>
            The opening film clip is by Peter Fowler, from{" "}
            <a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer" className="link">
              Pexels
            </a>
            , used under the{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" className="link">
              Pexels License
            </a>
            . Typefaces are Inter and Inter Tight (SIL Open Font License). The brand mark, icons, bar-grid patterns and
            the open-graph image were drawn for this project. No photographs of people are used &mdash; colleagues
            appear as monogram tiles.
          </p>
        </div>
        <p className={styles.count}>
          <span className="num">{credits.length}</span> photographs
        </p>
      </header>

      <section className={`wrap ${styles.gridWrap}`} aria-label="Photography credits">
        <ol className={styles.grid}>
          {credits.map((c) => (
            <li key={c.file} className={styles.card}>
              <div className={styles.media}>
                <Image
                  src={`/images/${c.file}`}
                  alt=""
                  fill
                  sizes="(min-width: 1100px) 23vw, (min-width: 700px) 46vw, 92vw"
                  className={styles.img}
                />
              </div>
              <p className={styles.orig}>{c.original.replace(/\.[a-z0-9]+$/i, "").replace(/_/g, " ")}</p>
              <dl className={styles.meta}>
                <div>
                  <dt>Photographer</dt>
                  <dd>{c.author}</dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="link">
                      {c.license}
                      <span className="srOnly"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Source</dt>
                  <dd>
                    <a href={c.sourcePage} target="_blank" rel="noopener noreferrer" className="link">
                      Unsplash
                      <ArrowUpRight size={14} />
                      <span className="srOnly"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>

      <section className={`wrap ${styles.videoWrap}`} aria-labelledby="moving-image">
        <h2 id="moving-image" className={styles.subhead}>
          Moving image
        </h2>
        <div className={styles.videoCard}>
          <div className={styles.media}>
            <Image
              src="/media/hero-waves.jpg"
              alt=""
              fill
              sizes="(min-width: 700px) 340px, 92vw"
              className={styles.img}
            />
          </div>
          <div className={styles.videoMeta}>
            <p className={styles.orig}>Water Crashing Over The Rocks</p>
            <dl className={styles.meta}>
              <div>
                <dt>Filmmaker</dt>
                <dd>Peter Fowler</dd>
              </div>
              <div>
                <dt>Licence</dt>
                <dd>
                  <a
                    href="https://www.pexels.com/license/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Pexels License
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>
                  <a
                    href="https://www.pexels.com/video/water-crashing-over-the-rocks-1093662/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    Pexels
                    <ArrowUpRight size={14} />
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt>Used in</dt>
                <dd>The opening panel: the ocean clip plays inside the &ldquo;M&rdquo; bars, muted and looping.</dd>
              </div>
              <div>
                <dt>Changes</dt>
                <dd>Resized to 1280&nbsp;px, re-encoded to H.264, audio removed, 8&nbsp;s. Poster is a frame at 2.4&nbsp;s.</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className={`wrap ${styles.foot}`}>
        <Link href="/" className="arrowLink">
          Back to the home page
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </article>
  );
}
