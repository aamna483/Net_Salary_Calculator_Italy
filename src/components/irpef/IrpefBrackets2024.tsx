"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { IRPEF_BRACKETS_2024 } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefBrackets.module.css";

export function IrpefBrackets2024() {
  return (
    <section id="scaglioni-2024" className={`section ${styles.section} ${pageStyles.sectionPattern}`}>
      <div className={`container ${styles.sectionBody}`}>
        <IrpefSectionHeader
          label="Riforma 2024"
          title="Tariffe e Fasce Di Reddito IRPEF per il 2024"
          description="Nell'anno 2024, il governo ha attuato riforme secondo il decreto legge n. 216, progettato per ridurre la complessità e creare una struttura più raffinata per l'imponibile fiscale in Italia."
        />

        <div className={styles.cardsColumn}>
          <FadeIn className={styles.cardItem}>
            <div
              className={`${pageStyles.contentPanel} ${pageStyles.contentPanelCentered} ${pageStyles.proseBlock} ${styles.cardPanel}`}
            >
              <p>Le aliquote IRPEF 2024 erano le seguenti:</p>
              <div className={pageStyles.tableBlock}>
                <IrpefBracketTable rows={IRPEF_BRACKETS_2024} />
              </div>
              <p className={pageStyles.footnote}>
                Rispetto agli anni precedenti, la modifica ha ridotto il numero di fasce di imposta
                e ampliato l&apos;ambito della fascia di imposta più bassa. Di conseguenza, molti
                contribuenti hanno sperimentato un&apos;aliquota effettiva inferiore sulle aliquote
                fiscali in Italia, in particolare quelle appartenenti alla fascia di reddito media.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
