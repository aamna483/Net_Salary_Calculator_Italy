"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { IRPEF_BRACKETS_2024 } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefSectionBanner } from "./IrpefSectionBanner";
import { IrpefBracketTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefBrackets.module.css";

export function IrpefBrackets2024() {
  return (
    <section id="scaglioni-2024" className={`section ${styles.section} ${pageStyles.sectionPattern}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Riforma 2024"
          title="Tariffe e Fasce Di Reddito IRPEF per il 2024"
          description="Nell'anno 2024, il governo ha attuato riforme secondo il decreto legge n. 216, progettato per ridurre la complessità e creare una struttura più raffinata per l'imponibile fiscale in Italia."
        />

        <FadeIn className={pageStyles.contentShellNarrow}>
          <div
            className={`${pageStyles.contentPanel} ${pageStyles.panelWithBanner} ${pageStyles.proseBlock}`}
          >
            <IrpefSectionBanner image={IRPEF_IMAGES.brackets} alt="Scaglioni IRPEF 2024" />
            <div className={pageStyles.panelBody}>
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
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
