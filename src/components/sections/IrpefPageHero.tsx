"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_SLUG } from "@/lib/constants";
import { IRPEF_HERO_STATS } from "@/lib/irpef-page-data";
import styles from "./IrpefPageHero.module.css";

const ANCHORS = [
  { href: "#scaglioni-2026", label: "Scaglioni 2026" },
  { href: "#residenza-fiscale", label: "Residenza" },
  { href: "#confronto-anni", label: "Confronto anni" },
  { href: "#come-calcolare", label: "Come calcolare" },
  { href: "#faq", label: "FAQ" },
] as const;

const FEATURED_STAT_INDEX = 1;

export function IrpefPageHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden>
        <div className={styles.heroGlow} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <span className={styles.yearBadge}>Guida aggiornata 2026</span>

          <h1 className={styles.headline}>
            {toHeadingCase("IRPEF (imposta sul reddito in Italia)")}
            <br />
            <span className={styles.headlineAccent}>
              {toHeadingCase("scaglioni e aliquote fiscali 2026")}
            </span>
          </h1>

          <p className={styles.lead}>
            L&apos;imposta progressiva sul reddito delle persone fisiche in Italia. Scopri
            gli scaglioni aggiornati, le detrazioni e come calcolare l&apos;IRPEF sul tuo
            stipendio netto.
          </p>

          <div className={styles.statRow}>
            {IRPEF_HERO_STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`${styles.statCard} ${
                  index === FEATURED_STAT_INDEX ? styles.statCardFeatured : ""
                }`}
              >
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{toHeadingCase(stat.label)}</span>
                <span className={styles.statSub}>{stat.sub}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="#scaglioni-2026" className={styles.primaryBtn}>
              Vedi scaglioni 2026
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href={HOME_SLUG} className={styles.secondaryBtn}>
              Calcola stipendio netto
            </Link>
          </div>

          <nav className={styles.anchorNav} aria-label="Sezioni della pagina">
            {ANCHORS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.anchorLink}>
                {link.label}
              </Link>
            ))}
          </nav>
        </FadeIn>
      </div>
    </section>
  );
}
