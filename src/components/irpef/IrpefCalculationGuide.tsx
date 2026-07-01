"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_CALC_STEPS } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefSectionSplit } from "./IrpefSectionSplit";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefCalculationGuide.module.css";

export function IrpefCalculationGuide() {
  return (
    <section id="come-calcolare" className={`section ${styles.section} ${pageStyles.sectionPattern}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Guida Pratica"
          title="Come Calcolare Il Reddito Imponibile IRPEF"
          description="Per calcolare il tuo reddito imponibile, segui questi passaggi."
        />

        <IrpefSectionSplit
          image={IRPEF_IMAGES.calculation}
          alt="Calcolo del reddito imponibile IRPEF"
          imagePosition="right"
        >
          <div className={styles.stack}>
            <div className={styles.timeline}>
              {IRPEF_CALC_STEPS.map((step, i) => (
                <FadeIn key={step.step} delay={0.05 * i} className={styles.timelineItem}>
                  <div className={styles.stepMarker} aria-hidden>
                    {step.step}
                  </div>
                  <article className={`${pageStyles.contentPanel} ${styles.stepCard}`}>
                    <h3>{toHeadingCase(step.title)}</h3>
                  </article>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.2}>
              <div className={`${pageStyles.contentPanel} ${pageStyles.proseBlock} ${styles.ctaPanel}`}>
                <p>
                  Utilizza il nostro calcolatore IRPEF (calcolatore IRPEF) per calcolare
                  l&apos;IRPEF (calcola IRPEF) per il tuo livello di reddito.
                </p>
              </div>
            </FadeIn>
          </div>
        </IrpefSectionSplit>
      </div>
    </section>
  );
}
