"use client";

import { Heading } from "@/components/ui/Heading";
import { useState } from "react";
import { BreakdownChart } from "@/components/calculator/BreakdownChart";
import { DetailBreakdown } from "@/components/calculator/DetailBreakdown";
import { ExportActions } from "@/components/calculator/ExportActions";
import { ProgressBars } from "@/components/calculator/ProgressBars";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { breakdownColors } from "@/lib/design-tokens";
import { formatCurrency, formatPercent } from "@/lib/format";
import { SalaryBreakdown } from "@/lib/salary-calculator";
import styles from "./AdvancedResults.module.css";

type ResultsTab = "overview" | "detail" | "charts";

interface AdvancedResultsProps {
  breakdown: SalaryBreakdown;
}

function CompositionBar({ breakdown }: { breakdown: SalaryBreakdown }) {
  const localTax = breakdown.regionalTax + breakdown.municipalTax;
  const segments = [
    { key: "net", label: "Netto", value: breakdown.netAnnual, color: breakdownColors.net },
    { key: "irpef", label: "IRPEF", value: breakdown.irpefNetta, color: breakdownColors.irpef },
    { key: "inps", label: "INPS", value: breakdown.inps, color: breakdownColors.inps },
    { key: "local", label: "Locali", value: localTax, color: breakdownColors.local },
  ];

  return (
    <div className={styles.composition}>
      <div className={styles.compositionTrack} role="img" aria-label="Composizione RAL">
        {segments.map((segment) => (
          <div
            key={segment.key}
            className={styles.compositionSegment}
            style={{
              width: `${(segment.value / breakdown.ral) * 100}%`,
              background: segment.color,
            }}
            title={`${segment.label}: ${formatCurrency(segment.value)}`}
          />
        ))}
      </div>
      <div className={styles.compositionLegend}>
        {segments.map((segment) => (
          <span key={segment.key} className={styles.compositionLegendItem}>
            <span className={styles.compositionDot} style={{ background: segment.color }} />
            {segment.label} {formatPercent(segment.value / breakdown.ral)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AdvancedResults({ breakdown }: AdvancedResultsProps) {
  const [activeTab, setActiveTab] = useState<ResultsTab>("overview");
  const takeHomeRatio = breakdown.netAnnual / breakdown.ral;
  const deductionRatio = breakdown.totalDeductions / breakdown.ral;
  const localTax = breakdown.regionalTax + breakdown.municipalTax;
  const netPerDay = breakdown.netAnnual / 365;
  const netPerHour = breakdown.netAnnual / 2080;
  const thirteenthMonthly = breakdown.netAnnual / breakdown.monthlyPayments;

  const tabs: { id: ResultsTab; label: string }[] = [
    { id: "overview", label: "Panoramica" },
    { id: "detail", label: "Dettaglio busta" },
    { id: "charts", label: "Analisi grafica" },
  ];

  return (
    <div className={styles.shell}>
      <div className={styles.dashboardHero}>
        <div className={styles.heroGlow} aria-hidden />

        <div className={styles.heroTop}>
          <div className={styles.heroBadges}>
            <span className={styles.heroBadge}>Risultato 2026</span>
            <span className={styles.heroBadgeMuted}>{breakdown.regionName}</span>
            <span className={styles.heroBadgeMuted}>{breakdown.monthlyPayments} mensilità</span>
          </div>
          <div className={styles.takeHomeRing}>
            <svg viewBox="0 0 44 44" className={styles.takeHomeSvg} aria-hidden>
              <circle cx="22" cy="22" r="18" className={styles.takeHomeTrack} />
              <circle
                cx="22"
                cy="22"
                r="18"
                className={styles.takeHomeFill}
                style={{
                  strokeDasharray: `${takeHomeRatio * 113} 113`,
                }}
              />
            </svg>
            <div className={styles.takeHomeCenter}>
              <span className={styles.takeHomeValue}>{formatPercent(takeHomeRatio, 1)}</span>
              <span className={styles.takeHomeLabel}>Netto</span>
            </div>
          </div>
        </div>

        <div className={styles.heroMain}>
          <div className={styles.heroPrimary}>
            <span className={styles.heroEyebrow}>Stipendio netto mensile</span>
            <AnimatedCounter
              value={breakdown.netMonthly}
              prefix="€"
              decimals={0}
              className={styles.heroMonthly}
            />
            <span className={styles.heroSub}>
              ≈ {formatCurrency(thirteenthMonthly)} per mensilità su {breakdown.monthlyPayments} rate
            </span>
          </div>
          <div className={styles.heroSecondary}>
            <span className={styles.heroEyebrow}>Stipendio netto annuo</span>
            <AnimatedCounter
              value={breakdown.netAnnual}
              prefix="€"
              decimals={0}
              className={styles.heroAnnual}
            />
            <span className={styles.heroSub}>
              Da RAL {formatCurrency(breakdown.ral)} · Detrazioni {formatCurrency(breakdown.totalDeductions)}
            </span>
          </div>
        </div>

        <CompositionBar breakdown={breakdown} />
      </div>

      <div className={styles.quickStats}>
        <div className={styles.quickStat}>
          <span>Netto / giorno</span>
          <strong>{formatCurrency(netPerDay)}</strong>
        </div>
        <div className={styles.quickStat}>
          <span>Netto / ora</span>
          <strong>{formatCurrency(netPerHour)}</strong>
        </div>
        <div className={styles.quickStat}>
          <span>Carico fiscale</span>
          <strong>{formatPercent(deductionRatio)}</strong>
        </div>
        <div className={styles.quickStat}>
          <span>Imponibile IRPEF</span>
          <strong>{formatCurrency(breakdown.imponibile)}</strong>
        </div>
      </div>

      <div className={styles.metricsGrid}>
        <article className={`${styles.metricCard} ${styles.metricGross}`}>
          <span className={styles.metricLabel}>RAL lorda</span>
          <strong>{formatCurrency(breakdown.ral)}</strong>
          <span className={styles.metricHint}>Base annua</span>
        </article>
        <article className={`${styles.metricCard} ${styles.metricInps}`}>
          <span className={styles.metricLabel}>INPS</span>
          <strong>{formatCurrency(breakdown.inps)}</strong>
          <span className={styles.metricHint}>{formatPercent(breakdown.inpsRate)} contributo</span>
        </article>
        <article className={`${styles.metricCard} ${styles.metricIrpef}`}>
          <span className={styles.metricLabel}>IRPEF netta</span>
          <strong>{formatCurrency(breakdown.irpefNetta)}</strong>
          <span className={styles.metricHint}>Lorda {formatCurrency(breakdown.irpefLorda)}</span>
        </article>
        <article className={`${styles.metricCard} ${styles.metricLocal}`}>
          <span className={styles.metricLabel}>Addizionali</span>
          <strong>{formatCurrency(localTax)}</strong>
          <span className={styles.metricHint}>Regionali + comunali</span>
        </article>
        <article className={`${styles.metricCard} ${styles.metricBenefit}`}>
          <span className={styles.metricLabel}>Detrazioni</span>
          <strong>
            {formatCurrency(
              breakdown.detrazioneLavoro +
                breakdown.detrazioniFamiliari +
                breakdown.cuneoDeduction
            )}
          </strong>
          <span className={styles.metricHint}>Lavoro, famiglia, cuneo</span>
        </article>
        <article className={`${styles.metricCard} ${styles.metricNet}`}>
          <span className={styles.metricLabel}>Quota netta</span>
          <strong>{formatPercent(takeHomeRatio, 1)}</strong>
          <span className={styles.metricHint}>Del lordo annuo</span>
        </article>
      </div>

      <div className={styles.tabBar} role="tablist" aria-label="Sezioni risultato">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className={styles.tabPanel} role="tabpanel">
          <div className={styles.insightGrid}>
            <article className={styles.insightCard}>
              <Heading level={4}>Come si legge il risultato</Heading>
              <p>
                Su una RAL di <strong>{formatCurrency(breakdown.ral)}</strong>, il netto in busta è{" "}
                <strong>{formatPercent(takeHomeRatio, 1)}</strong> del lordo. Restano{" "}
                <strong>{formatCurrency(breakdown.totalDeductions)}</strong> tra imposte e contributi.
              </p>
            </article>
            <article className={styles.insightCard}>
              <Heading level={4}>Scaglione IRPEF</Heading>
              <p>
                {breakdown.imponibile <= 28000
                  ? "L'imponibile rientra nel primo scaglione al 23%."
                  : breakdown.imponibile <= 50000
                    ? "L'imponibile attraversa i primi due scaglioni (23% e 33%)."
                    : "L'imponibile supera €50.000: si applicano tutti e tre gli scaglioni IRPEF."}
              </p>
            </article>
            <article className={styles.insightCard}>
              <Heading level={4}>Stima mensile</Heading>
              <p>
                Con <strong>{breakdown.monthlyPayments} mensilità</strong>, ricevi circa{" "}
                <strong>{formatCurrency(breakdown.netMonthly)}</strong> al mese, pari a{" "}
                <strong>{formatCurrency(netPerDay)}</strong> al giorno lavorativo medio.
              </p>
            </article>
          </div>
        </div>
      )}

      {activeTab === "detail" && (
        <div className={styles.tabPanel} role="tabpanel">
          <DetailBreakdown breakdown={breakdown} />
        </div>
      )}

      {activeTab === "charts" && (
        <div className={styles.tabPanel} role="tabpanel">
          <div className={styles.chartsGrid}>
            <div className={styles.chartCard}>
              <div className={styles.chartCardHead}>
                <Heading level={4}>Composizione stipendio</Heading>
                <p>Distribuzione annua per categoria</p>
              </div>
              <BreakdownChart breakdown={breakdown} />
            </div>
            <div className={styles.chartCard}>
              <div className={styles.chartCardHead}>
                <Heading level={4}>Quota sulla RAL</Heading>
                <p>Confronto percentuale per voce</p>
              </div>
              <ProgressBars breakdown={breakdown} />
            </div>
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
