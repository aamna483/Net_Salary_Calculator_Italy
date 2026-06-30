"use client";

import { SalaryBreakdown } from "@/lib/salary-calculator";
import { breakdownColors } from "@/lib/design-tokens";
import { formatCurrency } from "@/lib/format";
import styles from "./ProgressBars.module.css";

interface ProgressBarsProps {
  breakdown: SalaryBreakdown;
}

export function ProgressBars({ breakdown }: ProgressBarsProps) {
  const localTax = breakdown.regionalTax + breakdown.municipalTax;
  const items = [
    { label: "Contributi INPS", value: breakdown.inps, color: breakdownColors.inps },
    { label: "IRPEF (imposta sul reddito)", value: breakdown.irpefNetta, color: breakdownColors.irpef },
    { label: "Regionali e comunali", value: localTax, color: breakdownColors.local },
    {
      label: "Netto in busta",
      value: breakdown.netAnnual,
      color: breakdownColors.net,
      highlight: true,
    },
  ];

  const maxValue = breakdown.ral;

  return (
    <div className={styles.container}>
      {items.map((item, index) => {
        const pct = (item.value / maxValue) * 100;
        return (
          <div key={item.label} className={styles.row}>
            <div className={styles.labelRow}>
              <span className={item.highlight ? styles.highlight : ""}>
                {item.label}
              </span>
              <span className={styles.amount}>{formatCurrency(item.value)}</span>
            </div>
            <div className={styles.track}>
              <div
                className={styles.fill}
                style={{
                  background: item.color,
                  ["--bar-target" as string]: `${pct}%`,
                  animationDelay: `${index * 0.1}s`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
