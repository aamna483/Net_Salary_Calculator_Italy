"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_SLUG } from "@/lib/constants";
import styles from "./IrpefReformsCta.module.css";

export function IrpefReformsCta() {
  return (
    <section id="riforme-2026" className={styles.section}>
      <div className="container">
        <FadeIn className={styles.banner}>
          <div className={styles.bannerGlow} aria-hidden />
          <div className={styles.bannerContent}>
            <span className={styles.badge}>
              <Sparkles size={14} aria-hidden />
              Legge di Bilancio 2026
            </span>
            <Heading level={2}>Ultime Riforme Fiscali IRPEF</Heading>
            <p>
              La seconda aliquota IRPEF è scesa dal <strong>35% al 33%</strong> per redditi tra
              € 28.001 e € 50.000. Confermati il cuneo fiscale strutturale e il bonus IRPEF da
              € 100 per redditi entro determinate soglie, con impatto diretto sullo stipendio
              netto in busta paga.
            </p>
            <Link href={HOME_SLUG} className={styles.cta}>
              Calcola il tuo stipendio netto
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <div className={styles.stats} aria-hidden>
            <div className={styles.stat}>
              <span className={styles.statValue}>33%</span>
              <span className={styles.statLabel}>2ª fascia 2026</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>€ 100</span>
              <span className={styles.statLabel}>Bonus IRPEF</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>3</span>
              <span className={styles.statLabel}>Scaglioni attivi</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
