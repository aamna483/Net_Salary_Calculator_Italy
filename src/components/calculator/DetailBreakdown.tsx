"use client";

import { TrendingUp } from "lucide-react";
import { SalaryBreakdown } from "@/lib/salary-calculator";
import {
  buildCalculationDetailRows,
  formatDetailRowValue,
} from "@/lib/calculation-detail-rows";
import { formatCurrency } from "@/lib/format";
import styles from "./DetailBreakdown.module.css";

interface DetailBreakdownProps {
  breakdown: SalaryBreakdown;
}

export function DetailBreakdown({ breakdown }: DetailBreakdownProps) {
  const rows = buildCalculationDetailRows(breakdown);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.headerIcon} aria-hidden>
          <TrendingUp size={18} strokeWidth={2} />
        </div>
        <div>
          <h3 className={styles.headerTitle}>Dettaglio del calcolo</h3>
          <p>Voce per voce, come nei principali calcolatori di stipendio netto</p>
        </div>
      </div>

      <div className={styles.table}>
        <div className={styles.tableHead}>
          <span>Voce</span>
          <span>Importo annuo</span>
        </div>

        {rows.map((row) => (
          <div
            key={row.label}
            className={`${styles.tableRow} ${styles[row.type]}`}
          >
            <span className={styles.label}>
              {row.label}
              {row.sublabel && (
                <span className={styles.sublabel}>{row.sublabel}</span>
              )}
            </span>
            <span className={styles.value}>
              {formatDetailRowValue(row.value, row.type)}
            </span>
          </div>
        ))}
      </div>

      <p className={styles.note}>
        Netto mensile: <strong>{formatCurrency(breakdown.netMonthly)}</strong> · Lordo mensile:{" "}
        <strong>{formatCurrency(breakdown.grossMonthly)}</strong> · {breakdown.monthlyPayments}{" "}
        mensilità · Regione: <strong>{breakdown.regionName}</strong>
      </p>
    </div>
  );
}
