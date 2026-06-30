"use client";

import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_SLUG } from "@/lib/constants";
import { IRPEF_CALC_STEPS } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import styles from "./IrpefCalculationGuide.module.css";

export function IrpefCalculationGuide() {
  return (
    <section id="come-calcolare" className={`section ${styles.section}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Guida Pratica"
          title="Come Calcolare Il Reddito Imponibile IRPEF"
          description="Per stimare correttamente l'imposta sul reddito segui questi passaggi in ordine. Ogni fase riduce o trasforma il reddito lordo fino all'applicazione degli scaglioni."
        />

        <div className={styles.steps}>
          {IRPEF_CALC_STEPS.map((step, i) => (
            <FadeIn key={step.step} delay={0.07 * i} className={styles.stepWrap}>
              <article className={styles.stepCard}>
                <span className={styles.stepNum}>{step.step}</span>
                <h3>{toHeadingCase(step.title)}</h3>
                <p>{step.text}</p>
              </article>
              {i < IRPEF_CALC_STEPS.length - 1 && (
                <div className={styles.connector} aria-hidden>
                  <ArrowRight size={18} />
                </div>
              )}
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} className={styles.cta}>
          <div className={styles.ctaIcon} aria-hidden>
            <Calculator size={24} strokeWidth={1.75} />
          </div>
          <div className={styles.ctaBody}>
            <strong>Calcola automaticamente</strong>
            <p>
              Usa il nostro{" "}
              <Link href={HOME_SLUG}>calcolatore stipendio netto</Link> per stimare IRPEF,
              detrazioni e netto in busta paga con i dati del 2026.
            </p>
            <Link href={`${HOME_SLUG}#calculator`} className={styles.ctaBtn}>
              Vai al calcolatore
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
