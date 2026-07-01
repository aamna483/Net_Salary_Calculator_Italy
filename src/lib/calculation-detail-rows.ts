import type { SalaryBreakdown } from "@/lib/salary-calculator";
import { formatPercent } from "@/lib/format";

export type DetailRowType = "base" | "deduction" | "benefit" | "total";

export interface CalculationDetailRow {
  label: string;
  value: number;
  type: DetailRowType;
  sublabel?: string;
  hideWhenZero?: boolean;
}

/** Row order aligned with standard Italian net-salary calculators */
export function buildCalculationDetailRows(b: SalaryBreakdown): CalculationDetailRow[] {
  const addizionali = b.regionalTax + b.municipalTax;

  const rows: CalculationDetailRow[] = [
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
      value: -b.irpefLorda,
      type: "deduction",
    },
    {
      label: "Addizionali regionali e comunali",
      value: -addizionali,
      type: "deduction",
    },
    {
      label: "Detrazioni lavoro dipendente (art. 13 TUIR)",
      value: b.detrazioneLavoro,
      type: "benefit",
      hideWhenZero: true,
    },
    {
      label: "Detrazione cuneo fiscale",
      value: b.cuneoDeduction,
      type: "benefit",
      hideWhenZero: true,
    },
    {
      label: "Detrazioni familiari",
      value: b.detrazioniFamiliari,
      type: "benefit",
      hideWhenZero: true,
    },
    {
      label: "IRPEF netta",
      value: -b.irpefNetta,
      type: "deduction",
    },
    {
      label: "Somma esente cuneo (≤ €20k)",
      value: b.cuneoExempt,
      type: "benefit",
      hideWhenZero: true,
    },
    {
      label: "Bonus IRPEF €100",
      value: b.bonus100,
      type: "benefit",
      hideWhenZero: true,
    },
    {
      label: "Welfare / fringe benefit",
      value: b.welfareBenefit,
      type: "benefit",
      hideWhenZero: true,
    },
    { label: "Stipendio netto annuo", value: b.netAnnual, type: "total" },
  ];

  return rows.filter((row) => !(row.hideWhenZero && row.value === 0));
}

export function formatDetailRowValue(value: number, type: DetailRowType): string {
  const formatted = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));

  if (type === "base" || type === "total") return formatted;
  if (value === 0) return formatted;
  return value < 0 ? `− ${formatted}` : `+ ${formatted}`;
}
