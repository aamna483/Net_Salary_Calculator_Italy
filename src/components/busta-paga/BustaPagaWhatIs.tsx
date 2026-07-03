"use client";

import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { HOME_SLUG } from "@/lib/constants";
import { BUSTA_PAGA_IMAGES } from "@/lib/busta-paga-images";
import styles from "./BustaPagaWhatIs.module.css";

export function BustaPagaWhatIs() {
  return (
    <section id="cos-e-busta-paga" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={BUSTA_PAGA_IMAGES.whatIs}
          variant="split-left"
          className={styles.mediaSplit}
          frameClassName={styles.mediaFrame}
          imageClassName={styles.mediaImage}
          fadeDirection="none"
          heading={
            <>
              <span className="section-label">Definizione</span>
              <Heading level={2}>Che Cosa Si Intende Per Busta Paga?</Heading>
            </>
          }
        >
          <div className={styles.content}>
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
            <p>
              Per confrontare i valori del cedolino con una stima aggiornata, usa il{" "}
              <Link href={HOME_SLUG} className={styles.inlineLink}>
                calcolo stipendio netto
              </Link>{" "}
              e verifica subito il netto in busta paga a partire dalla RAL.
            </p>
          </div>
        </SectionMediaLayout>
      </div>
    </section>
  );
}
