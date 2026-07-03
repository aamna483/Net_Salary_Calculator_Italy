"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { IRPEF_PAGE_SLUG } from "@/lib/constants";
import { toHeadingCase } from "@/lib/heading-case";
import {
  IRPEF_BRACKETS_2022_FIVE,
  IRPEF_BRACKETS_2022_FOUR,
  IRPEF_BRACKETS_2023,
} from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefHistorical.module.css";

const HISTORICAL_PERIODS = [
  {
    id: "2022-5",
    title: "Fino all'anno 2022, 5 scaglioni di imposta",
    intro: "Per l'anno 2022, i dettagli relativi alle aliquote fiscali sono i seguenti:",
    rows: IRPEF_BRACKETS_2022_FIVE,
  },
  {
    id: "2022-4",
    title: "Scaglioni Di Imposta a Partire Dal 1° Gennaio 2022 (4 scaglioni)",
    rows: IRPEF_BRACKETS_2022_FOUR,
  },
  {
    id: "2023",
    title: "Fasce di Tassazione Per il 2023",
    intro: "Di seguito i dettagli relativi alle fasce di tassazione per l'anno 2023:",
    rows: IRPEF_BRACKETS_2023,
  },
] as const;

export function IrpefHistorical() {
  return (
    <section id="storico-irpef" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={IRPEF_IMAGES.historical}
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <IrpefSectionHeader
            label="Storico"
            title="Tassi Storici Di IRPEF in Italia"
            description="Comprendere l'evoluzione di aliquote fiscali fornisce una preziosa panoramica di come le aliquote fiscali italiane si sono sviluppate nel tempo."
          />

          <ExternalReferencesLine
            path={IRPEF_PAGE_SLUG}
            className={styles.externalRefs}
            linkClassName={pageStyles.inlineLink}
          />

          <div className={styles.periodStack}>
            {HISTORICAL_PERIODS.map((period, i) => (
              <FadeIn key={period.id} delay={0.05 * i}>
                <article className={`${pageStyles.contentPanel} ${styles.periodCard}`}>
                  <div className={styles.periodHead}>
                    <span className={styles.periodNum} aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={styles.periodTitle}>{toHeadingCase(period.title)}</h3>
                  </div>
                  {"intro" in period && period.intro ? (
                    <p className={styles.periodIntro}>{period.intro}</p>
                  ) : null}
                  <div className={pageStyles.tableBlock}>
                    <IrpefBracketTable
                      rows={period.rows}
                      incomeHeader="Reddito annuo (€)"
                      rateHeader="Aliquota fiscale (%)"
                      variant="compact"
                    />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
