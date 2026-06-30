"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { TREDICESIMA_EXAMPLES } from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaExamples.module.css";

export function TredicesimaExamples() {
  return (
    <section id="esempio-tredicesima" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Esempio pratico</span>
          <Heading level={2}>Esempio</Heading>
        </FadeIn>

        <div className={styles.grid}>
          {TREDICESIMA_EXAMPLES.map((example, index) => (
            <FadeIn
              key={example.id}
              delay={0.06 * (index + 1)}
              className={index === 0 ? styles.primaryCard : styles.secondaryCard}
            >
              <p className={styles.scenario}>{example.scenario}</p>
              <div className={styles.calcBlock}>
                <span className={styles.calcLabel}>Calcolo</span>
                <p className={styles.calcFormula}>
                  {example.calculation} = <strong>{example.result}</strong>
                </p>
              </div>
              <p className={styles.outcome}>{example.outcome}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
