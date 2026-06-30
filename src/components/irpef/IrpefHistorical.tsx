"use client";

import { useState } from "react";
import { ChevronDown, History } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import {
  IRPEF_BRACKETS_2022_FIVE,
  IRPEF_BRACKETS_2022_FOUR,
  IRPEF_BRACKETS_2023,
} from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable } from "./IrpefBracketTable";
import styles from "./IrpefHistorical.module.css";

const PERIODS = [
  {
    id: "2022-5",
    label: "2022 — 5 scaglioni",
    title: "Fino all'anno 2022, 5 scaglioni di imposta",
    rows: IRPEF_BRACKETS_2022_FIVE,
  },
  {
    id: "2022-4",
    label: "2022 — 4 scaglioni",
    title: "Scaglioni Di Imposta a Partire Dal 1° Gennaio 2022 (4 scaglioni)",
    rows: IRPEF_BRACKETS_2022_FOUR,
  },
  {
    id: "2023",
    label: "2023",
    title: "Fasce di Tassazione Per il 2023",
    rows: IRPEF_BRACKETS_2023,
  },
] as const;

export function IrpefHistorical() {
  const [openId, setOpenId] = useState<string | null>("2023");

  return (
    <section id="storico-irpef" className={`section ${styles.section}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Storico"
          title="Tassi Storici Di IRPEF In Italia"
          description="L'evoluzione delle aliquote fiscali mostra come gli scaglioni IRPEF si sono semplificati negli ultimi anni verso la struttura attuale a tre fasce."
        />

        <div className={styles.accordion}>
          {PERIODS.map((period, i) => {
            const isOpen = openId === period.id;
            return (
              <FadeIn key={period.id} delay={0.05 * i}>
                <div className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : period.id)}
                  >
                    <span className={styles.periodLabel}>
                      <History size={14} aria-hidden />
                      {period.label}
                    </span>
                    <span className={styles.triggerTitle}>{toHeadingCase(period.title)}</span>
                    <ChevronDown
                      size={20}
                      className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                      aria-hidden
                    />
                  </button>
                  {isOpen && (
                    <div className={styles.body}>
                      <IrpefBracketTable
                        rows={period.rows}
                        incomeHeader="Reddito annuo (€)"
                        rateHeader="Aliquota fiscale (%)"
                        variant="compact"
                      />
                    </div>
                  )}
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
