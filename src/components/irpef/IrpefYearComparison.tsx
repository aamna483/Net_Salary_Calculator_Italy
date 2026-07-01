"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_BRACKETS_2025, IRPEF_BRACKETS_2026 } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable } from "./IrpefBracketTable";
import styles from "./IrpefYearComparison.module.css";

type YearTab = "2026" | "2025";

const TABS: { id: YearTab; label: string }[] = [
  { id: "2026", label: "2026" },
  { id: "2025", label: "2025" },
];

const TAB_CONTENT: Record<YearTab, { title: string; intro: string }> = {
  "2026": {
    title: "Aliquote Fiscali e Fasce Di Reddito IRPEF 2026",
    intro:
      "Struttura a tre livelli confermata dalla riforma fiscale: la seconda aliquota scende al 33% per i redditi tra 28.001 e 50.000 euro.",
  },
  "2025": {
    title: "Tariffe e Fasce Di Reddito Dell'IRPEF a Partire Dal 2025",
    intro:
      "La seconda fascia resta al 35%: confronto rapido con il 2026 per verificare la differenza di aliquota sui redditi medi.",
  },
};

const BRACKET_MAP = {
  "2026": IRPEF_BRACKETS_2026,
  "2025": IRPEF_BRACKETS_2025,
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
          description="Confronto rapido tra le aliquote IRPEF 2025 e 2026. Per il dettaglio completo di ogni anno, consulta le sezioni dedicate sopra."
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
              rateHeader="Aliquota IRPEF"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
