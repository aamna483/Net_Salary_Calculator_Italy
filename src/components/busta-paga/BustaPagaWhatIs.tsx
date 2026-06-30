"use client";

import { Heading } from "@/components/ui/Heading";
import { FileText } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import styles from "./BustaPagaWhatIs.module.css";

export function BustaPagaWhatIs() {
  return (
    <section id="cos-e-busta-paga" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn className={styles.media}>
            <div className={styles.iconCard} aria-hidden>
              <FileText size={32} strokeWidth={1.5} />
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className={styles.content}>
            <span className="section-label">Definizione</span>
            <Heading level={2}>Che Cosa Si Intende Per Busta Paga?</Heading>
            <p>
              La busta paga è un documento ufficiale che attesta i guadagni e le detrazioni di
              un dipendente per un periodo di tempo specifico, emesso dal datore di lavoro.
              Fornisce un dettaglio completo di guadagni, detrazioni, tasse e retribuzione
              lorda mensile del dipendente relativa al periodo di paga.
            </p>
            <p>
              I dipendenti ricevono solitamente la busta paga il giorno del pagamento o poco
              prima. Questo documento li aiuta a verificare il loro stipendio lordo mensile e a
              comprendere le detrazioni salariali. In molti paesi moderni, le buste paga
              vengono fornite ai dipendenti in formato digitale tramite software di gestione
              paghe.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
