import type { Metadata } from "next";
import { FULL_TIME_NOTE, careers } from "@/lib/data/careers";
import { practice } from "@/lib/data/practice";
import { site } from "@/lib/data/site";
import { pageMetadata } from "@/lib/meta";
import { PageHero } from "@/components/PageHero";
import { PracticeSlider } from "@/components/PracticeSlider";
import { QuoteCarousel } from "@/components/QuoteCarousel";
import { ArrowDown, ArrowUpRight, MapPinIcon } from "@/components/Icons";
import styles from "./careers.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Work at Morrow Architects in Bengaluru or Hyderabad. Mentoring, a yearly learning budget, paid parental leave for all parents — and roles where you see your detailing built in your first year.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero line1={careers.heroLine1} line2={careers.heroLine2} tone="marigold" />

      {/* Intro */}
      <section className={`wrap ${styles.intro}`} aria-labelledby="careers-intro-title">
        <div className={styles.introText}>
          <h2 id="careers-intro-title" className="tMd">
            Come and build with us
          </h2>
          <p className={styles.introLead}>{careers.intro[0]}</p>
          <p className={styles.introPara}>{careers.intro[1]}</p>
        </div>
        <a href="#open-roles" className={`btn ${styles.introCta}`}>
          View current positions
          <ArrowDown size={18} />
        </a>
      </section>

      {/* Studio slider */}
      <PracticeSlider slides={[...practice.slider]} label="Life in the studio" />

      {/* Join us */}
      <section className={`wrap ${styles.join}`} aria-labelledby="join-title">
        <div className={styles.joinHead}>
          <h2 id="join-title" className="tLg">
            Join us
          </h2>
          <p className={styles.joinLead}>What we promise in return for your best work.</p>
        </div>
        <ul className={styles.joinGrid}>
          {careers.joinBlocks.map((block, i) => (
            <li key={block.title} className={styles.joinCard} data-reveal data-reveal-delay={i * 90}>
              <h3 className={`tMd ${styles.joinTitle}`}>{block.title}</h3>
              <p className={styles.joinText}>{block.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Open roles */}
      <section className={`wrap ${styles.roles}`} id="open-roles" aria-labelledby="roles-title">
        <div className={styles.rolesHead}>
          <h2 id="roles-title" className="tLg">
            Open roles
          </h2>
          <p className={styles.rolesNote}>{FULL_TIME_NOTE}</p>
        </div>
        <ul className={styles.roleList}>
          {careers.roles.map((role) => {
            const subject = `Application: ${role.title} (${role.studio})`;
            const mailto = `mailto:${site.careersEmail}?subject=${encodeURIComponent(subject)}`;
            return (
              <li key={role.id} className={styles.role}>
                <div className={styles.roleMain}>
                  <h3 className={`tMd ${styles.roleTitle}`}>{role.title}</h3>
                  <ul className={styles.roleTags} aria-label="Role details">
                    <li>
                      <MapPinIcon size={15} />
                      {role.studio}
                    </li>
                    <li>{role.type}</li>
                    <li>{role.discipline}</li>
                    <li>{role.experience}</li>
                  </ul>
                  <p className={styles.roleSummary}>{role.summary}</p>
                </div>
                <a href={mailto} className={`arrowLink ${styles.roleApply}`}>
                  Apply by email
                  <ArrowUpRight size={20} />
                  <span className="srOnly"> for {role.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className={styles.rolesFoot}>
          Nothing listed fits you exactly? Send an open application to{" "}
          <a href={`mailto:${site.careersEmail}`} className="link">
            {site.careersEmail}
          </a>{" "}
          and tell us what you would like to build.
        </p>
      </section>

      {/* Team quotes */}
      <section className={styles.team} aria-labelledby="team-title">
        <div className={`wrap ${styles.teamHead}`}>
          <h2 id="team-title" className="tLg">
            Meet some of the team
          </h2>
          <p className={styles.teamLead}>Why people came, and why they stayed.</p>
        </div>
        <QuoteCarousel quotes={[...careers.teamQuotes]} label="Colleagues on working at Morrow" />
      </section>
    </>
  );
}
