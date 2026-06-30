"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { CCNL_BENEFITS } from "@/lib/ccnl-page-data";
import styles from "./CcnlBenefits.module.css";

export function CcnlBenefits() {
  return (
    <section id="benefit" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Welfare</span>
          <Heading level={2}>Benefit e Componenti Aggiuntive</Heading>
          <p>
            Oltre al minimo tabellare, la retribuzione nel CCNL Commercio può includere
            elementi aggiuntivi che incidono sul netto in busta paga e sul pacchetto
            complessivo per il lavoratore.
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {CCNL_BENEFITS.map((item, i) => (
            <FadeIn key={item.title} delay={0.06 * i}>
              <article className={styles.card}>
                <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{toHeadingCase(item.title)}</h3>
                <p>{item.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
