"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { IRPEF_BRACKETS_2026 } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefSectionBanner } from "./IrpefSectionBanner";
import { IrpefBracketTable } from "./IrpefBracketTable";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefBrackets.module.css";

export function IrpefBrackets2026() {
  return (
    <section id="scaglioni-2026" className={`section ${styles.section} ${pageStyles.sectionPattern}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Aggiornamento 2026"
          title="Aliquote Fiscali e Fasce Di Reddito IRPEF 2026"
          description="Nel 2026, il sistema fiscale italiano sul reddito delle persone fisiche continua ad operare secondo un modello di tassazione progressiva, il che significa che i redditi più elevati sono tassati con aliquote maggiori."
        />

        <FadeIn className={pageStyles.contentShellNarrow}>
          <div
            className={`${pageStyles.contentPanel} ${pageStyles.panelWithBanner} ${pageStyles.proseBlock}`}
          >
            <IrpefSectionBanner image={IRPEF_IMAGES.brackets} alt="Scaglioni IRPEF 2026" />
            <div className={pageStyles.panelBody}>
              <p>
                Per il 2026, il governo italiano continua ad applicare una struttura a tre livelli
                per gli scaglioni IRPEF, che è stata introdotta nell&apos;ambito degli sforzi di
                riforma fiscale in corso nel paese. L&apos;obiettivo è semplificare il sistema
                fiscale italiano riducendo al contempo il carico tributario per i contribuenti a
                basso e medio reddito. Questi scaglioni di tassazione italiana determinano quanta
                imposta viene pagata su ciascuna parte del reddito imponibile anziché applicare
                un&apos;unica aliquota al totale dei guadagni.
              </p>
              <div className={pageStyles.tableBlock}>
                <IrpefBracketTable rows={IRPEF_BRACKETS_2026} />
              </div>
              <p className={pageStyles.footnote}>
                Le aliquote fiscali IRPEF in Italia per l&apos;anno 2026 sono pari al 23% fino a
                28.000 euro, il 33% da 28.001 a 50.000 euro e il 43% oltre i 50.000 euro.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
