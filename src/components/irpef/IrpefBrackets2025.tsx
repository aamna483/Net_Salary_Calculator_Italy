"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_BRACKETS_2025, IRPEF_PROGRESSIVE_2025 } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable, IrpefProgressiveTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefBrackets.module.css";

export function IrpefBrackets2025() {
  return (
    <section id="scaglioni-2025" className={`section ${styles.sectionAlt} ${pageStyles.sectionPattern}`}>
      <div className={`container ${styles.sectionBody}`}>
        <IrpefSectionHeader
          label="Riforma 2025"
          title="Tariffe e Fasce Di Reddito Dell'IRPEF a Partire Dal 2025"
          description="Gli scaglioni IRPEF 2025 hanno introdotto cambiamenti significativi all'aliquota dell'imposta sul reddito italiana attraverso recenti riforme fiscali. La riforma è stata concepita per fornire maggiori sgravi fiscali a dipendenti e pensionati."
        />

        <div className={styles.cardsColumn}>
          <FadeIn className={styles.cardItem}>
            <div
              className={`${pageStyles.contentPanel} ${pageStyles.contentPanelCentered} ${pageStyles.proseBlock} ${styles.cardPanel}`}
            >
              <p>Gli scaglioni IRPEF applicabili nel 2025 sono i seguenti:</p>
              <div className={pageStyles.tableBlock}>
                <IrpefBracketTable rows={IRPEF_BRACKETS_2025} rateHeader="Aliquota IRPEF" />
              </div>
              <p className={pageStyles.footnote}>
                Questo aggiustamento ha ridotto l&apos;effettivo onere dell&apos;imposta sul reddito
                personale per molti contribuenti a reddito medio in Italia.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className={styles.cardItem}>
            <div
              className={`${pageStyles.contentPanel} ${pageStyles.contentPanelCentered} ${pageStyles.proseBlock} ${styles.cardPanel}`}
            >
              <h3 className={pageStyles.subsectionTitle}>
                {toHeadingCase("Calcolo progressivo dell'imposta sul reddito")}
              </h3>
              <p className={pageStyles.subsectionIntro}>
                Per l&apos;anno 2025, si applicano i seguenti tassi di progressione:
              </p>
              <div className={pageStyles.tableBlock}>
                <IrpefProgressiveTable rows={IRPEF_PROGRESSIVE_2025} />
              </div>
              <p className={pageStyles.footnote}>
                Il &ldquo;trattamento integrativo&rdquo; per i redditi fino alla somma di 15.000 euro è
                stato preso in considerazione e richiesto anche per il 2025.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
