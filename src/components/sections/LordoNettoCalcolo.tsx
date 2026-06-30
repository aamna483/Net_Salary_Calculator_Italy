"use client";

import { Heading } from "@/components/ui/Heading";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import lordoNettoCalcoloImg from "../../../public/images/lordo-netto-calcolo.jpg";
import styles from "./LordoNettoCalcolo.module.css";

export function LordoNettoCalcolo() {
  return (
    <section id="lordo-netto-calcolo" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.media}>
            <div className={styles.mediaFrame}>
              <Image
                src={lordoNettoCalcoloImg}
                alt="Conversione da stipendio lordo a netto con busta paga e calcolatrice"
                fill
                sizes="(max-width: 1023px) 100vw, 520px"
                className={styles.mediaImage}
              />
              <div className={styles.mediaOverlay} aria-hidden />
            </div>
          </div>

          <FadeIn delay={0.08} className={styles.content}>
            <span className="section-label">Calcolatore Stipendio</span>
            <Heading level={2}>Stipendio Da Lordo a Netto Calcolo</Heading>
            <p>
              La conversione da stipendio lordo a netto è molto importante da comprendere,
              poiché ti aiuterà a calcolare l&apos;importo lordo rimanente dopo le detrazioni
              fiscali. Lo stipendio lordo è l&apos;importo che il dipendente guadagna dal
              datore di lavoro, mentre lo stipendio netto è l&apos;importo che il dipendente
              riceve sul proprio conto bancario. I calcoli dello stipendio lordo-netto sono
              molto importanti e dipendono da vari fattori, come l&apos;imposta IRPEF, i
              contributi INPS, le detrazioni fiscali dei dipendenti e le sovrattasse regionali
              e comunali.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
