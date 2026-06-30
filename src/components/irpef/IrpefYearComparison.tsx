"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import {
  IRPEF_BRACKETS_2024,
  IRPEF_BRACKETS_2025,
  IRPEF_BRACKETS_2026,
  IRPEF_PROGRESSIVE_2025,
} from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable, IrpefProgressiveTable } from "./IrpefBracketTable";
import styles from "./IrpefYearComparison.module.css";

type YearTab = "2026" | "2025" | "2024";

const TABS: { id: YearTab; label: string }[] = [
  { id: "2026", label: "2026" },
  { id: "2025", label: "2025" },
  { id: "2024", label: "2024" },
];

const TAB_CONTENT: Record<
  YearTab,
  { title: string; intro: string; outro?: string; showProgressive?: boolean }
> = {
  "2026": {
    title: "Aliquote Fiscali e Fasce Di Reddito IRPEF 2026",
    intro:
      "Struttura a tre livelli confermata dalla riforma fiscale: la seconda aliquota scende al 33% per i redditi tra 28.001 e 50.000 euro.",
  },
  "2025": {
    title: "Tariffe e Fasce Di Reddito Dell'IRPEF a Partire Dal 2025",
    intro:
      "La riforma 2025 ha ridotto l'aliquota della seconda fascia al 35%, con maggiori sgravi per dipendenti e pensionati a reddito medio.",
    outro:
      "Il trattamento integrativo per redditi fino a 15.000 euro è stato confermato anche per il 2025.",
    showProgressive: true,
  },
  "2024": {
    title: "Tariffe e Fasce Di Reddito IRPEF per il 2024",
    intro:
      "Con il decreto legge n. 216 il governo ha ridotto il numero di fasce e ampliato la fascia più bassa, abbassando l'aliquota effettiva per molti contribuenti.",
    outro:
      "Rispetto agli anni precedenti, la modifica ha semplificato il sistema e favorito i redditi medi.",
  },
};

const BRACKET_MAP = {
  "2026": IRPEF_BRACKETS_2026,
  "2025": IRPEF_BRACKETS_2025,
  "2024": IRPEF_BRACKETS_2024,
};

export function IrpefYearComparison() {
  const [active, setActive] = useState<YearTab>("2026");
  const content = TAB_CONTENT[active];

  return (
    <section id="confronto-anni" className={`section ${styles.section}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Confronto Annuale"
          title="Scaglioni IRPEF Per Anno Fiscale"
          description="Confronta le aliquote e le fasce di reddito IRPEF dal 2024 al 2026. Seleziona l'anno per visualizzare la tabella aggiornata."
        />

        <FadeIn delay={0.08}>
          <div className={styles.tabBar} role="tablist" aria-label="Anno fiscale">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active === tab.id}
                className={`${styles.tab} ${active === tab.id ? styles.tabActive : ""}`}
                onClick={() => setActive(tab.id)}
              >
                <CalendarDays size={16} aria-hidden />
                {tab.label}
                {tab.id === "2026" && <span className={styles.tabBadge}>Attuale</span>}
              </button>
            ))}
          </div>

          <div className={styles.panel} role="tabpanel">
            <h2 className={styles.panelTitle}>{toHeadingCase(content.title)}</h2>
            <p className={styles.intro}>{content.intro}</p>
            <IrpefBracketTable
              rows={BRACKET_MAP[active]}
              rateHeader={active === "2026" ? "Aliquota IRPEF" : "Aliquota fiscale"}
            />
            {content.showProgressive && (
              <div className={styles.progressiveBlock}>
                <h3 className={styles.progressiveTitle}>
                  Calcolo progressivo dell&apos;imposta sul reddito (2025)
                </h3>
                <IrpefProgressiveTable rows={IRPEF_PROGRESSIVE_2025} />
              </div>
            )}
            {content.outro && <p className={styles.outro}>{content.outro}</p>}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
