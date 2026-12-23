import type { Metadata } from "next";
import Link from "next/link";
import { site, studios } from "@/lib/data/site";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/PageHero";
import { ArrowRight, ArrowUpRight, MapPinIcon, InstagramIcon, LinkedInIcon } from "@/components/Icons";
import styles from "./contact.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Morrow Architects — studios in Bengaluru and Hyderabad. General enquiries, new projects, media and careers, with direct phone and email links.",
  path: "/contact",
});

const ENQUIRIES = [
  {
    label: "New projects & general enquiries",
    text: "Tell us what you are hoping to build, where, and roughly when. A principal reads every message and we reply within three working days.",
    email: site.email,
  },
  {
    label: "Media",
    text: "For interviews, images, drawings or comments on news stories and awards.",
    email: site.mediaEmail,
  },
  {
    label: "Careers",
    text: "Send a portfolio and a short note about the work you would like to do. Open roles are listed on the careers page.",
    email: site.careersEmail,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero line1="Contact" line2="Two studios, one table" tone="spectrum" />

      <section className={`wrap ${styles.intro}`} aria-labelledby="contact-intro-title">
        <h2 id="contact-intro-title" className="tMd">
          Write, call, or drop in for chai
        </h2>
        <p className={styles.introText}>
          We work from two studios &mdash; one off Bannerghatta Road in Bengaluru, one in Banjara Hills in Hyderabad.
          Visitors are welcome; a note beforehand helps us make sure the right person is at the table.
        </p>
      </section>

      {/* Studios */}
      <section className={`wrap ${styles.studios}`} aria-labelledby="studios-title">
        <h2 id="studios-title" className="srOnly">
          Our studios
        </h2>
        <div className={styles.studioGrid}>
          {studios.map((s) => (
            <article key={s.id} className={styles.studio} data-reveal>
              <div className={styles.studioHead}>
                <h3 className={`tXl ${styles.city}`}>{s.city}</h3>
                <p className={styles.since}>
                  <span aria-hidden="true">&middot;</span> since <span className="num">{s.since}</span>
                </p>
              </div>
              <address className={styles.addr}>
                {s.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <ul className={styles.contactList}>
                <li>
                  <span className={styles.clabel}>Phone</span>
                  <a href={s.phoneHref} className="link">
                    {s.phone}
                  </a>
                </li>
                <li>
                  <span className={styles.clabel}>Email</span>
                  <a href={`mailto:${s.email}`} className="link">
                    {s.email}
                  </a>
                </li>
                <li>
                  <span className={styles.clabel}>Map</span>
                  <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
                    <MapPinIcon size={16} />
                    Open in Google Maps
                    <span className="srOnly"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Enquiries */}
      <section className={`wrap ${styles.enquiries}`} aria-labelledby="enquiries-title">
        <h2 id="enquiries-title" className="tLg">
          Who to ask
        </h2>
        <ul className={styles.enqList}>
          {ENQUIRIES.map((e) => (
            <li key={e.email} className={styles.enq}>
              <h3 className={`tSm ${styles.enqLabel}`}>{e.label}</h3>
              <p className={styles.enqText}>{e.text}</p>
              <a href={`mailto:${e.email}`} className="arrowLink">
                {e.email}
                <ArrowUpRight size={20} />
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.enqNote}>
          Looking for a job rather than an email address?{" "}
          <Link href="/careers" className="link">
            See open roles and how we hire
            <ArrowRight size={16} />
          </Link>
        </p>
      </section>

      {/* Follow */}
      <section className={`wrap ${styles.follow}`} aria-labelledby="follow-title">
        <h2 id="follow-title" className="tLg">
          Follow the studio
        </h2>
        <ul className={styles.followList}>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.followLink}>
                <span className={styles.followIcon}>
                  {s.label === "Instagram" ? <InstagramIcon size={24} /> : <LinkedInIcon size={24} />}
                </span>
                <span className={styles.followName}>{s.label}</span>
                <ArrowUpRight size={24} className={styles.followArrow} />
                <span className="srOnly"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.conceptNote}>
          {site.name} is a concept website: the addresses, phone numbers and email addresses above are illustrative
          and do not reach a real practice.
        </p>
      </section>
    </>
  );
}
