"use client";

import { useCallback, useEffect, useState } from "react";
import { AdvancedResults } from "@/components/calculator/AdvancedResults";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import {
  BONUS100_MODES,
  Bonus100Mode,
  CONTRACT_TYPES,
  ContractType,
  MONTHLY_PAYMENTS,
} from "@/lib/constants";
import { REGIONS } from "@/lib/regions";
import {
  calculateNetSalary,
  getDefaultInpsRate,
  SalaryBreakdown,
  validateSalaryInput,
} from "@/lib/salary-calculator";
import { HERO_RAL_PREFILL_KEY } from "@/components/sections/Hero";
import {
  formatRalDisplay,
  grossMonthlyFromRal,
  parseRalDigits,
} from "@/lib/ral-input";
import { formatCurrency } from "@/lib/format";
import styles from "./Calculator.module.css";

const QUICK_RAL = ["25000", "30000", "35000", "40000", "50000"] as const;

function InfoTip({ text }: { text: string }) {
  return (
    <span className={styles.infoTip} title={text} aria-label={text}>
      i
    </span>
  );
}

function FormSection({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.formSection}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionNumber}>{step}</span>
        <h3>{toHeadingCase(title)}</h3>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </div>
  );
}

export function CalculatorSection() {
  const [ralInput, setRalInput] = useState("30000");
  const [ral, setRal] = useState(30000);
  const [monthlyPayments, setMonthlyPayments] = useState(13);
  const [contractType, setContractType] =
    useState<ContractType>("full-time-permanent");
  const [regionId, setRegionId] = useState("");
  const [municipalRateInput, setMunicipalRateInput] = useState("0.8");
  const [inpsRateInput, setInpsRateInput] = useState("9.19");
  const [bonus100Mode, setBonus100Mode] = useState<Bonus100Mode>("auto");
  const [hasSpouse, setHasSpouse] = useState(false);
  const [dependentChildren, setDependentChildren] = useState(0);
  const [disabledChildren, setDisabledChildren] = useState(0);
  const [welfareOpen, setWelfareOpen] = useState(false);
  const [welfareInput, setWelfareInput] = useState("0");

  const [result, setResult] = useState<SalaryBreakdown | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [hasCalculated, setHasCalculated] = useState(false);

  const parsePercent = (value: string): number => {
    const num = parseFloat(value.replace(",", "."));
    return isNaN(num) ? 0 : num / 100;
  };

  const handleContractChange = (value: ContractType) => {
    setContractType(value);
    const defaultRate = getDefaultInpsRate(value);
    setInpsRateInput((defaultRate * 100).toFixed(2));
  };

  const handleRalInput = (value: string) => {
    const digits = value.replace(/\D/g, "");
    setRalInput(digits);
    setRal(parseRalDigits(digits));
  };

  const grossMonthlyPreview = grossMonthlyFromRal(ral, monthlyPayments);
  const isFormReady = ral > 0 && Boolean(regionId) && Boolean(contractType);

  useEffect(() => {
    const prefill = sessionStorage.getItem(HERO_RAL_PREFILL_KEY);
    if (!prefill) return;
    sessionStorage.removeItem(HERO_RAL_PREFILL_KEY);
    handleRalInput(prefill);
  }, []);

  const buildInput = useCallback(
    () => ({
      ral,
      contractType,
      regionId,
      monthlyPayments,
      municipalRate: parsePercent(municipalRateInput),
      inpsRate: parsePercent(inpsRateInput),
      bonus100Mode,
      hasSpouse,
      dependentChildren,
      disabledChildren,
      welfareBenefit: parseFloat(welfareInput.replace(",", ".")) || 0,
    }),
    [
      ral,
      contractType,
      regionId,
      monthlyPayments,
      municipalRateInput,
      inpsRateInput,
      bonus100Mode,
      hasSpouse,
      dependentChildren,
      disabledChildren,
      welfareInput,
    ]
  );

  const runCalculation = useCallback(
    (showLoading = true) => {
      const input = buildInput();
      const validationError = validateSalaryInput(input);

      if (validationError) {
        setError(validationError);
        setFieldErrors({
          ral: ral <= 0,
          region: !regionId,
          contract: !contractType,
        });
        if (showLoading || hasCalculated) {
          setResult(null);
        }
        return;
      }

      setFieldErrors({});
      setError(null);
      setResult(calculateNetSalary(input));
    },
    [buildInput, ral, regionId, contractType, hasCalculated]
  );

  useEffect(() => {
    if (!hasCalculated) return;
    runCalculation(false);
  }, [hasCalculated, runCalculation]);

  const handleCalculate = async () => {
    const isRecalc = hasCalculated && result !== null;
    setLoading(true);
    if (!isRecalc) {
      setResult(null);
    }
    await new Promise((r) => setTimeout(r, isRecalc ? 280 : 500));
    runCalculation(true);
    setHasCalculated(true);
    setLoading(false);
  };

  return (
    <section id="calculator" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <Heading level={2}>Calcolatore Stipendio Netto</Heading>
          <p>
            Inserisci la tua RAL e i dati fiscali per ottenere una stima immediata dello
            stipendio netto mensile e annuo.
          </p>
        </FadeIn>

        <div
          className={`${styles.calculatorShell} ${
            loading || result ? styles.shellSplit : styles.shellSingle
          }`}
        >
          <FadeIn delay={0.05} className={styles.formArea}>
            <div className={styles.formStack}>
              <FormSection step={1} title="Retribuzione">
              <div className={styles.field}>
                <label htmlFor="ral">
                  RAL (Retribuzione annua lorda)
                  <InfoTip text="Importo annuo lordo del contratto, già comprensivo di mensilità aggiuntive se previste dal CCNL." />
                </label>
                <div className={styles.inputWithPrefix}>
                  <span>€</span>
                  <input
                    id="ral"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    className={fieldErrors.ral ? styles.inputError : ""}
                    value={formatRalDisplay(ralInput)}
                    onChange={(e) => handleRalInput(e.target.value)}
                    placeholder="es. 30.000"
                  />
                </div>
                <div className={styles.quickAmounts} role="group" aria-label="RAL rapide">
                  {QUICK_RAL.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`${styles.quickBtn} ${ralInput === amount ? styles.quickBtnActive : ""}`}
                      onClick={() => handleRalInput(amount)}
                    >
                      €{(Number(amount) / 1000).toFixed(0)}k
                    </button>
                  ))}
                </div>
                {ral > 0 && (
                  <p className={styles.fieldHint}>
                    Lordo mensile stimato: <strong>{formatCurrency(grossMonthlyPreview)}</strong> su{" "}
                    {monthlyPayments} mensilità
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label>
                  Mensilità incluse nella RAL
                  <InfoTip text="Se la RAL include tredicesima o quattordicesima, seleziona 13 o 14. Il netto mensile viene diviso per questo numero." />
                </label>
                <div className={styles.segmented} role="group" aria-label="Mensilità">
                  {MONTHLY_PAYMENTS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={
                        monthlyPayments === m ? styles.segmentActive : ""
                      }
                      onClick={() => setMonthlyPayments(m)}
                      aria-pressed={monthlyPayments === m}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contract">
                  Tipo di contratto
                  <InfoTip text="Il tipo di contratto influisce sull'aliquota contributiva INPS." />
                </label>
                <select
                  id="contract"
                  className={fieldErrors.contract ? styles.inputError : ""}
                  value={contractType}
                  onChange={(e) =>
                    handleContractChange(e.target.value as ContractType)
                  }
                >
                  {CONTRACT_TYPES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </FormSection>

            <FormSection step={2} title="Tasse e contributi">
              <div className={styles.field}>
                <label htmlFor="region">
                  Regione di residenza
                  <InfoTip text="L'addizionale regionale IRPEF varia in base alla regione." />
                </label>
                <select
                  id="region"
                  className={fieldErrors.region ? styles.inputError : ""}
                  value={regionId}
                  onChange={(e) => setRegionId(e.target.value)}
                >
                  <option value="">Seleziona regione</option>
                  {REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor="municipal">
                    Addizionale comunale
                    <InfoTip text="Addizionale comunale IRPEF media (~0,8%)." />
                  </label>
                  <div className={styles.inputWithSuffix}>
                    <input
                      id="municipal"
                      type="text"
                      inputMode="decimal"
                      value={municipalRateInput}
                      onChange={(e) => setMunicipalRateInput(e.target.value)}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="inps">
                    Aliquota INPS
                    <InfoTip text="L'aliquota INPS standard del dipendente è 9,19%; per l'apprendistato è 5,84%." />
                  </label>
                  <div className={styles.inputWithSuffix}>
                    <input
                      id="inps"
                      type="text"
                      inputMode="decimal"
                      value={inpsRateInput}
                      onChange={(e) => setInpsRateInput(e.target.value)}
                    />
                    <span>%</span>
                  </div>
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="bonus">
                  Bonus €100
                  <InfoTip text="Automatico applica le regole di eleggibilità; forza Sì/No per sovrascrivere." />
                </label>
                <select
                  id="bonus"
                  value={bonus100Mode}
                  onChange={(e) =>
                    setBonus100Mode(e.target.value as Bonus100Mode)
                  }
                >
                  {BONUS100_MODES.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
            </FormSection>

              <FormSection step={3} title="Detrazioni familiari">
              <div className={styles.field}>
                <label>
                  Coniuge a carico
                  <InfoTip text="Detrazione per coniuge a carico applicata all'IRPEF." />
                </label>
                <div className={styles.toggle} role="group" aria-label="Coniuge a carico">
                  <button
                    type="button"
                    className={!hasSpouse ? styles.toggleActive : ""}
                    onClick={() => setHasSpouse(false)}
                    aria-pressed={!hasSpouse}
                  >
                    No
                  </button>
                  <button
                    type="button"
                    className={hasSpouse ? styles.toggleActive : ""}
                    onClick={() => setHasSpouse(true)}
                    aria-pressed={hasSpouse}
                  >
                    Sì
                  </button>
                </div>
              </div>

              <div className={styles.field}>
                <label>
                  Figli a carico (21–30)
                  <InfoTip text="Numero di figli a carico di età compresa tra 21 e 30 anni." />
                </label>
                <div className={styles.stepper}>
                  <button
                    type="button"
                    aria-label="Diminuisci figli a carico"
                    onClick={() =>
                      setDependentChildren((n) => {
                        const next = Math.max(0, n - 1);
                        setDisabledChildren((d) => Math.min(d, next));
                        return next;
                      })
                    }
                  >
                    −
                  </button>
                  <span>{dependentChildren}</span>
                  <button
                    type="button"
                    aria-label="Aumenta figli a carico"
                    onClick={() =>
                      setDependentChildren((n) => Math.min(10, n + 1))
                    }
                  >
                    +
                  </button>
                </div>
                <p className={styles.fieldHint}>
                  I figli under 21 sono coperti dall&apos;Assegno Unico e non danno
                  detrazione IRPEF.
                </p>
              </div>

              {dependentChildren > 0 && (
                <div className={styles.field}>
                  <label>
                    Di cui con disabilità
                    <InfoTip text="Figli a carico (21+) con disabilità certificata: danno una maggiorazione di 400€ alla detrazione (art. 12 TUIR)." />
                  </label>
                  <div className={styles.stepper}>
                    <button
                      type="button"
                      aria-label="Diminuisci figli con disabilità"
                      onClick={() =>
                        setDisabledChildren((n) => Math.max(0, n - 1))
                      }
                    >
                      −
                    </button>
                    <span>{Math.min(disabledChildren, dependentChildren)}</span>
                    <button
                      type="button"
                      aria-label="Aumenta figli con disabilità"
                      onClick={() =>
                        setDisabledChildren((n) =>
                          Math.min(dependentChildren, n + 1)
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </FormSection>

            <div className={styles.formSection}>
              <button
                type="button"
                className={styles.accordionHeader}
                onClick={() => setWelfareOpen(!welfareOpen)}
                aria-expanded={welfareOpen}
              >
                <div className={styles.sectionHeader}>
                  <span className={styles.sectionNumber}>4</span>
                  <Heading level={3}>Benefit e welfare aziendale</Heading>
                </div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={welfareOpen ? styles.chevronOpen : ""}
                  aria-hidden
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {welfareOpen && (
                <div className={styles.sectionBody}>
                  <div className={styles.field}>
                    <label htmlFor="welfare">
                      Welfare / benefit annuo
                      <InfoTip text="Welfare aziendale o fringe benefit annuali aggiunti al netto." />
                    </label>
                    <div className={styles.inputWithPrefix}>
                      <span>€</span>
                      <input
                        id="welfare"
                        type="text"
                        inputMode="decimal"
                        value={welfareInput}
                        onChange={(e) => setWelfareInput(e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            </div>

            <div className={styles.formActions}>
            {isFormReady && !hasCalculated && (
              <div className={styles.readyPill}>
                <span className={styles.readyDot} aria-hidden />
                Pronto per il calcolo · Regole fiscali 2026
              </div>
            )}
            {hasCalculated && result && !loading && (
              <p className={styles.recalcHint}>
                Hai modificato i dati? Premi <strong>Ricalcola</strong> per aggiornare il
                risultato.
              </p>
            )}
            {error && <p className={styles.formError}>{error}</p>}

            <button
              type="button"
              className={`${styles.calcBtn} ${hasCalculated ? styles.calcBtnRecalc : ""}`}
              onClick={handleCalculate}
              disabled={loading || !isFormReady}
            >
              {loading ? (
                <>
                  <span className={styles.spinner} />
                  {hasCalculated ? "Ricalcolo in corso…" : "Calcolo in corso…"}
                </>
              ) : hasCalculated ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M20 12a8 8 0 1 1-2.34-5.66"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M20 4v6h-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Ricalcola stipendio netto
                </>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 7H16M8 11H14M8 15H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Calcola stipendio netto
                </>
              )}
            </button>
            </div>

            {!loading && !result && (
              <p className={styles.formHint}>
                {isFormReady ? (
                  <>
                    Premi <strong>Calcola stipendio netto</strong> per aprire il pannello risultati
                    con lordo/netto mensile, grafici e dettaglio busta paga.
                  </>
                ) : (
                  <>
                    Inserisci RAL valida e seleziona la <strong>regione</strong> per abilitare il
                    calcolo.
                  </>
                )}
              </p>
            )}
          </FadeIn>

          {(loading || result) && (
          <div className={styles.resultsArea}>
          {loading && (
            <div className={styles.outputPanel}>
              <div className={styles.loadingState}>
                <div className={`skeleton ${styles.skeletonHero}`} />
                <div className={styles.loadingGrid}>
                  <div className={`skeleton ${styles.skeletonCard}`} />
                  <div className={`skeleton ${styles.skeletonCard}`} />
                  <div className={`skeleton ${styles.skeletonCard}`} />
                  <div className={`skeleton ${styles.skeletonCard}`} />
                </div>
                <div className={`skeleton ${styles.skeletonBar}`} />
                <div className={`skeleton ${styles.skeletonBar}`} />
              </div>
            </div>
          )}

          {!loading && result && (
            <FadeIn delay={0.1} className={styles.outputPanel}>
              <div className={styles.resultsToolbar}>
                <div className={styles.resultsToolbarText}>
                  <span className={styles.resultsToolbarLabel}>Risultato</span>
                  <span className={styles.resultsToolbarMeta}>
                    {formatCurrency(result.netMonthly)}/mese · {result.regionName}
                  </span>
                </div>
                <button
                  type="button"
                  className={styles.recalcBtn}
                  onClick={handleCalculate}
                  disabled={loading || !isFormReady}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M20 12a8 8 0 1 1-2.34-5.66"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M20 4v6h-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Ricalcola
                </button>
              </div>
              <AdvancedResults breakdown={result} />
            </FadeIn>
          )}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
