import type { IrpefBracketRow, IrpefProgressiveRow } from "@/lib/irpef-page-data";
import styles from "./IrpefBracketTable.module.css";

interface IrpefBracketTableProps {
  rows: readonly IrpefBracketRow[];
  incomeHeader?: string;
  rateHeader?: string;
  variant?: "default" | "compact";
}

export function IrpefBracketTable({
  rows,
  incomeHeader = "Reddito imponibile annuo",
  rateHeader = "Aliquota fiscale",
  variant = "default",
}: IrpefBracketTableProps) {
  return (
    <div className={`${styles.wrap} ${variant === "compact" ? styles.wrapCompact : ""}`}>
      <table className={`${styles.table} ${styles.tableBracket}`}>
        <thead>
          <tr>
            <th>{incomeHeader}</th>
            <th>{rateHeader}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.range}>
              <td>{row.range}</td>
              <td>
                <span className={styles.rateBadge}>{row.rate}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IrpefProgressiveTable({ rows }: { rows: readonly IrpefProgressiveRow[] }) {
  return (
    <div className={styles.wrap}>
      <table className={`${styles.table} ${styles.tableWide}`}>
        <thead>
          <tr>
            <th>Fascia di reddito</th>
            <th>Aliquota (%)</th>
            <th>Reddito (€)</th>
            <th>Calcolo imposte (€)</th>
            <th>Aliquota effettiva (%)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.band}>
              <td>{row.band}</td>
              <td>
                <span className={styles.rateBadge}>{row.rate}</span>
              </td>
              <td>{row.income}</td>
              <td className={styles.mono}>{row.taxCalc}</td>
              <td>{row.effectiveRate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
