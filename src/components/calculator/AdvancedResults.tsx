"use client";

import { useState } from "react";
import { BreakdownChart } from "@/components/calculator/BreakdownChart";
import { DetailBreakdown } from "@/components/calculator/DetailBreakdown";
import { ExportActions } from "@/components/calculator/ExportActions";
import { ProgressBars } from "@/components/calculator/ProgressBars";
import { SalaryFlowDiagram } from "@/components/calculator/SalaryFlowDiagram";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { formatCurrency, formatPercent } from "@/lib/format";
import { SalaryBreakdown } from "@/lib/salary-calculator";
import styles from "./AdvancedResults.module.css";

type AdvancedTab = "flow" | "composition";

interface AdvancedResultsProps {
  breakdown: SalaryBreakdown;
}

export function AdvancedResults({ breakdown }: AdvancedResultsProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [visualTab, setVisualTab] = useState<AdvancedTab>("flow");
  const takeHomeRatio = breakdown.netAnnual / breakdown.ral;
  const localTax = breakdown.regionalTax + breakdown.municipalTax;

  return (
    <div className={styles.shell}>
      <div className={styles.summaryGrid}>
        <div className={styles.summaryMonthly}>
          <span className={styles.summaryLabel}>Stipendio netto mensile</span>
          <AnimatedCounter
            value={breakdown.netMonthly}
            prefix="€"
            decimals={2}
            className={styles.summaryAmount}
          />
        </div>

        <div className={styles.summaryAnnual}>
          <span className={styles.summaryLabel}>Netto annuo</span>
          <AnimatedCounter
            value={breakdown.netAnnual}
            prefix="€"
            decimals={2}
            className={styles.summaryAmountDark}
          />
        </div>
      </div>

      <DetailBreakdown breakdown={breakdown} />

      <div className={styles.visualCard}>
        <div className={styles.tabBar} role="tablist" aria-label="Visualizzazione risultati">
          <button
            type="button"
            role="tab"
            aria-selected={visualTab === "flow"}
            className={`${styles.tabBtn} ${visualTab === "flow" ? styles.tabBtnActive : ""}`}
            onClick={() => setVisualTab("flow")}
          >
            Flusso di calcolo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={visualTab === "composition"}
            className={`${styles.tabBtn} ${visualTab === "composition" ? styles.tabBtnActive : ""}`}
            onClick={() => setVisualTab("composition")}
          >
            Composizione
          </button>
        </div>

        <div className={styles.visualTabPanel} role="tabpanel">
          {visualTab === "flow" ? (
            <SalaryFlowDiagram breakdown={breakdown} />
          ) : (
            <BreakdownChart breakdown={breakdown} />
          )}
        </div>
      </div>

      <div className={styles.advancedToggleWrap}>
        <button
          type="button"
          className={styles.advancedToggle}
          aria-expanded={showAdvanced}
          onClick={() => setShowAdvanced((open) => !open)}
        >
          {showAdvanced ? "Nascondi analisi avanzata" : "Mostra analisi avanzata"}
        </button>
      </div>

      {showAdvanced && (
        <div className={styles.advancedPanel}>
          <div className={styles.quickStats}>
            <div className={styles.quickStat}>
              <span>Quota netta</span>
              <strong>{formatPercent(takeHomeRatio, 1)}</strong>
            </div>
            <div className={styles.quickStat}>
              <span>Imponibile IRPEF</span>
              <strong>{formatCurrency(breakdown.imponibile)}</strong>
            </div>
            <div className={styles.quickStat}>
              <span>INPS</span>
              <strong>{formatCurrency(breakdown.inps)}</strong>
            </div>
            <div className={styles.quickStat}>
              <span>Addizionali</span>
              <strong>{formatCurrency(localTax)}</strong>
            </div>
          </div>

          <div className={styles.advancedTabPanel} role="tabpanel">
            <ProgressBars breakdown={breakdown} />
          </div>
        </div>
      )}

      <div className={styles.footerNote}>
        <strong>Nota:</strong> stima basata su regole fiscali 2026 per{" "}
        <strong>{breakdown.regionName}</strong>. I valori reali possono variare in base a CCNL,
        conguagli e detrazioni annuali.
      </div>

      <ExportActions breakdown={breakdown} />
    </div>
  );
}
