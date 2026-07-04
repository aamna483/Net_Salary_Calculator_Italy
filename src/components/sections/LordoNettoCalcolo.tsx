"use client";

import Link from "next/link";
import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { TREDICESIMA_PAGE_SLUG } from "@/lib/constants";
import { getExternalReferencesForPath } from "@/lib/external-references";
import { HOME_IMAGES } from "@/lib/home-images";
import styles from "./LordoNettoCalcolo.module.css";

const externalRefs = getExternalReferencesForPath("/");

export function LordoNettoCalcolo() {
  const image = HOME_IMAGES.lordoNetto;

  return (
    <section id="lordo-netto-calcolo" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.media}>
            <div className={styles.mediaFrame}>
              <Image
                src={image.src}
                alt={image.alt}
                title={image.description}
                fill
                loading="lazy"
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
              e comunali. Per completare il quadro retributivo, consulta anche{" "}
              <Link href={TREDICESIMA_PAGE_SLUG} className={styles.inlineLink}>
                Calcola la tredicesima
              </Link>{" "}
              con stime della 13ª e 14ª mensilità, del TFR e della relativa tassazione. Le
              informazioni presenti in questa pagina riassumono i dati e le regole che il nostro
              strumento utilizza per stimare lo stipendio netto. Se desideri approfondire, puoi
              consultare fonti aggiornate sulla{" "}
              <a
                href={externalRefs.wikipedia.href}
                className={styles.inlineLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {externalRefs.wikipedia.anchor}
              </a>{" "}
              e sui concetti collegati al calcolo del reddito da lavoro dipendente. Per
              verificare aliquote, scadenze e adempimenti, ti consigliamo di rivedere anche la
              documentazione ufficiale sui{" "}
              <a
                href={externalRefs.government.href}
                className={styles.inlineLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {externalRefs.government.anchor}
              </a>
              .
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
