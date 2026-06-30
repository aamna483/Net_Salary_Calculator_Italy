"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { StepProcess } from "@/components/sections/StepProcess";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section id="how-it-works" className={`section ${styles.section}`}>
      <div className={styles.sectionBackdrop} aria-hidden>
        <div className={styles.glowOrbLeft} />
        <div className={styles.glowOrbRight} />
        <div className={styles.dotGrid} />
      </div>

      <div className="container">
        <FadeIn>
          <div className={styles.infographic}>
          <StepProcess
            hub={
              <div className={styles.hub}>
                <div className={styles.hubRing} aria-hidden />
                <div className={styles.hubInner}>
                  <span className="section-label">Guida Rapida</span>
                  <Heading level={2}>Come Utilizzare Il Calcolatore Dello Stipendio Netto?</Heading>
                  <p>
                    Strumento rapido e facile da usare: segui i passaggi qui intorno
                    per stimare lo stipendio netto dalla RAL al tuo calendario di
                    pagamento.
                  </p>
                </div>
              </div>
            }
          />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
