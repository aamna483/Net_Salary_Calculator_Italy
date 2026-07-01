"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { TREDICESIMA_TAX_COMPARISON } from "@/lib/tredicesima-page-data";
import { TREDICESIMA_IMAGES } from "@/lib/tredicesima-images";
import styles from "./TredicesimaTaxation.module.css";

export function TredicesimaTaxation() {
  return (
    <section id="tassazione" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={TREDICESIMA_IMAGES.taxation}
        alt="Tassazione tredicesima, quattordicesima e TFR"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Fiscalità</span>
            <Heading level={2}>
              Tassazione Della Tredicesima Mensilità, Della Quattordicesima Mensilità e Del TFR
            </Heading>
            <p>
              Il TFR non è tassato come un normale stipendio. In Italia, infatti, si applica un
              sistema fiscale speciale che calcola l&apos;aliquota in base alla media dei redditi
              percepiti negli ultimi 5 anni di lavoro. Di conseguenza, l&apos;aliquota è
              generalmente inferiore a quella dell&apos;imposta sul reddito ordinaria. Ad esempio,
              su un&apos;indennità lorda di 10.000 euro, l&apos;importo netto dopo questa
              tassazione separata potrebbe aggirarsi tra i 7.500 e gli 8.500 euro, a seconda della
              storia contributiva.
            </p>
          </FadeIn>

          <p className={styles.tableIntro}>
            Ecco un rapido confronto affiancato delle differenze tra il 13° stipendio, il 14°
            stipendio e il TFR.
          </p>

          <FadeIn delay={0.08}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Caratteristica</th>
                    <th>13° stipendio</th>
                    <th>14° stipendio</th>
                    <th>TFR (Indennità di fine rapporto)</th>
                  </tr>
                </thead>
                <tbody>
                  {TREDICESIMA_TAX_COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className={styles.featureCell}>
                        {row.feature}
                      </th>
                      <td>{row.thirteenth}</td>
                      <td>{row.fourteenth}</td>
                      <td>{row.tfr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
