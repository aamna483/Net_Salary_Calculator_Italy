"use client";

import { Heading } from "@/components/ui/Heading";
import { CalendarRange } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { TREDICESIMA_PARTIAL_YEAR_EXAMPLE } from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaPartialYear.module.css";

const MATURATION_MONTHS = [
  "Gen",
  "Feb",
  "Mar",
  "Apr",
  "Mag",
  "Giu",
  "Lug",
  "Ago",
  "Set",
  "Ott",
  "Nov",
  "Dic",
] as const;

export function TredicesimaPartialYear() {
  const example = TREDICESIMA_PARTIAL_YEAR_EXAMPLE;
  const activeFromIndex = 6;

  return (
    <section id="esempio-meno-12-mesi" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn className={styles.content}>
            <span className="section-label">Maturazione parziale</span>
            <Heading level={2}>Esempio di Un Dipendente Che ha Lavorato Per Meno Di 12 Mesi</Heading>
            <p>{example.scenario}</p>

            <div className={styles.calcBlock}>
              <span className={styles.calcLabel}>Calcolo</span>
              <p className={styles.calcFormula}>
                {example.calculation} = <strong>{example.result}</strong>
              </p>
            </div>

            <p className={styles.outcome}>{example.outcome}</p>
          </FadeIn>

          <FadeIn delay={0.08} className={styles.visual}>
            <div className={styles.visualCard}>
              <div className={styles.visualHeader}>
                <CalendarRange size={22} strokeWidth={1.75} aria-hidden />
                <span>
                  {example.monthsWorked} mesi maturati da {example.startMonth}
                </span>
              </div>
              <div className={styles.monthGrid} role="list" aria-label="Mesi di maturazione">
                {MATURATION_MONTHS.map((month, index) => {
                  const isActive = index >= activeFromIndex;
                  return (
                    <span
                      key={month}
                      role="listitem"
                      className={`${styles.month} ${isActive ? styles.monthActive : styles.monthInactive}`}
                    >
                      {month}
                    </span>
                  );
                })}
              </div>
              <p className={styles.visualNote}>
                Solo i mesi lavorati dal 1° luglio concorrono al calcolo proporzionale.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
