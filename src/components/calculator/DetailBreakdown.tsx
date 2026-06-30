"use client";

import { Heading } from "@/components/ui/Heading";
import { SalaryBreakdown } from "@/lib/salary-calculator";
import { formatCurrency, formatPercent } from "@/lib/format";
import styles from "./DetailBreakdown.module.css";

interface DetailBreakdownProps {
  breakdown: SalaryBreakdown;
}

type RowType = "base" | "deduction" | "benefit" | "total";

interface DetailRow {
  label: string;
  value: number;
  type: RowType;
  sublabel?: string;
}

function buildRows(b: SalaryBreakdown): DetailRow[] {
  const addizionali = b.regionalTax + b.municipalTax;

  return [
    { label: "RAL (lordo annuo)", value: b.ral, type: "base" },
    {
      label: "Contributi INPS dipendente",
      sublabel: formatPercent(b.inpsRate),
      value: -b.inps,
      type: "deduction",
    },
    { label: "Imponibile IRPEF", value: b.imponibile, type: "base" },
    {
      label: "IRPEF lorda (23% · 33% · 43%)",
      value: b.irpefLorda,
      type: "base",
    },
    {
      label: "Addizionali regionali e comunali",
      value: -addizionali,
      type: "deduction",
    },
    {
      label: "Detrazione lavoro dipendente (art. 13 TUIR)",
      value: -b.detrazioneLavoro,
      type: "benefit",
    },
    {
      label: "Detrazione cuneo fiscale",
      value: -b.cuneoDeduction,
      type: "benefit",
    },
    {
      label: "Detrazioni familiari",
      value: -b.detrazioniFamiliari,
      type: "benefit",
    },
    { label: "IRPEF netta", value: -b.irpefNetta, type: "deduction" },
    {
      label: "Somma esente cuneo (≤ €20k)",
      value: b.cuneoExempt,
      type: "benefit",
    },
    { label: "Bonus IRPEF €100", value: b.bonus100, type: "benefit" },
    {
      label: "Welfare / fringe benefit",
      value: b.welfareBenefit,
      type: "benefit",
    },
    { label: "Stipendio netto annuo", value: b.netAnnual, type: "total" },
  ];
}

function formatSignedValue(value: number, type: RowType): string {
  const formatted = formatCurrency(Math.abs(value));
  if (type === "base" || type === "total") return formatted;
  if (value === 0) return formatted;
  return value < 0 ? `− ${formatted}` : `+ ${formatted}`;
}

export function DetailBreakdown({ breakdown }: DetailBreakdownProps) {
  const rows = buildRows(breakdown);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <Heading level={4}>Dettaglio del calcolo</Heading>
        <p>Riga per riga, nella stessa sequenza di una busta paga italiana</p>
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
              {formatSignedValue(row.value, row.type)}
            </span>
          </div>
        ))}
      </div>

      <p className={styles.note}>
        Netto mensile:{" "}
        <strong>{formatCurrency(breakdown.netMonthly)}</strong> ÷{" "}
        {breakdown.monthlyPayments} mensilità · Regione:{" "}
        <strong>{breakdown.regionName}</strong>
      </p>
    </div>
  );
}
