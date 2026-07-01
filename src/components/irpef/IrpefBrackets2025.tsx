"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_BRACKETS_2025, IRPEF_PROGRESSIVE_2025 } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefSectionBanner } from "./IrpefSectionBanner";
import { IrpefBracketTable, IrpefProgressiveTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefBrackets.module.css";

export function IrpefBrackets2025() {
  return (
    <section id="scaglioni-2025" className={`section ${styles.sectionAlt} ${pageStyles.sectionPattern}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Riforma 2025"
          title="Tariffe e Fasce Di Reddito Dell'IRPEF a Partire Dal 2025"
          description="Gli scaglioni IRPEF 2025 hanno introdotto cambiamenti significativi all'aliquota dell'imposta sul reddito italiana attraverso recenti riforme fiscali. La riforma è stata concepita per fornire maggiori sgravi fiscali a dipendenti e pensionati."
        />

        <FadeIn className={pageStyles.contentShellNarrow}>
          <div
            className={`${pageStyles.contentPanel} ${pageStyles.panelWithBanner} ${pageStyles.proseBlock}`}
          >
            <IrpefSectionBanner image={IRPEF_IMAGES.brackets} alt="Scaglioni IRPEF 2025" />
            <div className={pageStyles.panelBody}>
              <p>Gli scaglioni IRPEF applicabili nel 2025 sono i seguenti:</p>
              <div className={pageStyles.tableBlock}>
                <IrpefBracketTable rows={IRPEF_BRACKETS_2025} rateHeader="Aliquota IRPEF" />
              </div>
              <p className={pageStyles.footnote}>
                Questo aggiustamento ha ridotto l&apos;effettivo onere dell&apos;imposta sul reddito
                personale per molti contribuenti a reddito medio in Italia.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className={`${pageStyles.contentShellNarrow} ${styles.progressiveShell}`}>
          <div className={`${pageStyles.contentPanel} ${pageStyles.proseBlock}`}>
            <h3 className={pageStyles.subsectionTitle}>
              {toHeadingCase("Calcolo progressivo dell'imposta sul reddito")}
            </h3>
            <p className={pageStyles.subsectionIntro}>
              Per l&apos;anno 2025, si applicano i seguenti tassi di progressione:
            </p>
            <IrpefProgressiveTable rows={IRPEF_PROGRESSIVE_2025} />
            <p className={pageStyles.footnote}>
              Il &ldquo;trattamento integrativo&rdquo; per i redditi fino alla somma di 15.000 euro è
              stato preso in considerazione e richiesto anche per il 2025.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
