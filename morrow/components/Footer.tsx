"use client";

import Link from "next/link";
import { useUI } from "./UIContext";
import { site, studios } from "@/lib/data/site";
import { ArrowRight, ArrowUpRight, InstagramIcon, LinkedInIcon, MapPinIcon, ArrowUp } from "./Icons";
import { BarWeave } from "./BarWeave";
import styles from "./Footer.module.css";

const SOCIAL_ICONS: Record<string, typeof InstagramIcon> = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
};

/**
 * Ink footer: "Follow" + socials + subscribe on the left, the two studios on
 * the right, the bar-weave skyline filling the bottom, then legal links.
 */
export function Footer() {
  const { openSubscribe } = useUI();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.top}`}>
        <div className={styles.follow}>
          <p className={styles.kicker}>Follow</p>
          <ul className={styles.socials}>
            {site.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label] ?? ArrowUpRight;
              return (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <span className={styles.socialIcon}>
                      <Icon size={22} />
                    </span>
                    {s.label}
                    <ArrowUpRight size={22} className={styles.socialArrow} />
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <button type="button" className={`${styles.subscribe} jsOnly`} onClick={openSubscribe}>
            <span>Subscribe for updates</span>
            <ArrowRight size={24} />
          </button>
          <noscript>
            <a href={`mailto:${site.email}?subject=Subscribe`} className={styles.subscribe}>
              <span>Subscribe for updates</span>
              <ArrowRight size={24} />
            </a>
          </noscript>
        </div>

        <div className={styles.studios} aria-label="Studios">
          {studios.map((s) => (
            <div key={s.id} className={styles.studio}>
              <p className={styles.studioCity}>
                {s.city} <span className="num">· since {s.since}</span>
              </p>
              <address className={styles.studioAddr}>
                {s.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <div className={styles.studioLinks}>
                <a href={s.phoneHref} className="link linkLight linkQuiet">
                  {s.phone}
                </a>
                <a href={`mailto:${s.email}`} className="link linkLight linkQuiet">
                  {s.email}
                </a>
                <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="link linkLight linkQuiet">
                  <MapPinIcon size={16} />
                  View on map<span className="srOnly"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.weaveWrap} aria-hidden="true">
        <BarWeave layout="footer" className={styles.weave} />
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Morrow Architects · Concept website · <Link href="/credits" className={styles.bottomLink}>Photo credits</Link>
        </p>
        <nav aria-label="Legal" className={styles.legal}>
          {site.legal.map((l) => (
            <Link key={l.href} href={l.href} className={styles.bottomLink}>
              {l.label}
            </Link>
          ))}
          <a href="#main" className={styles.toTop} aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
