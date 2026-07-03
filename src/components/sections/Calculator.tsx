"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AdvancedResults } from "@/components/calculator/AdvancedResults";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_IMAGES } from "@/lib/home-images";
import {
  BONUS100_MODES,
  Bonus100Mode,
  CONTRACT_TYPES,
  ContractType,
  HERO_RAL_PREFILL_KEY,
  IRPEF_PAGE_SLUG,
  MONTHLY_PAYMENTS,
} from "@/lib/constants";
import { REGIONS } from "@/lib/regions";
import {
  calculateNetSalary,
  getDefaultInpsRate,
  SalaryBreakdown,
  validateSalaryInput,
} from "@/lib/salary-calculator";
import {
  formatRalDisplay,
  grossMonthlyFromRal,
  parseRalDigits,
} from "@/lib/ral-input";
import { formatCurrency } from "@/lib/format";
import heroStyles from "./Hero.module.css";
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

export function CalculatorSection({ variant }: { variant?: "hero" } = {}) {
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
  const [welfareOpen, setWelfareOpen] = useState(variant === "hero");
  const [welfareInput, setWelfareInput] = useState("0");

  const [result, setResult] = useState<SalaryBreakdown | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [hasCalculated, setHasCalculated] = useState(false);
  const shouldScrollToResults = useRef(false);

  const scrollToCalculator = useCallback(() => {
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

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

  useEffect(() => {
    if (!shouldScrollToResults.current || loading) return;
    if (!result) {
      shouldScrollToResults.current = false;
      return;
    }
    shouldScrollToResults.current = false;
    document.getElementById("calculator-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [loading, result]);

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
    if (variant === "hero") {
      shouldScrollToResults.current = true;
    }
  };

  const formInner = (
    <>
            <div
              className={`${styles.formStack} ${
                variant === "hero" ? styles.formStackTwoCol : ""
              }`}
            >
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

            <div className={styles.formActions}>
            {isFormReady && !hasCalculated && (
              <div className={styles.readyPill}>
                <span className={styles.readyDot} aria-hidden />
                Pronto per il calcolo · Regole fiscali 2026
              </div>
            )}
            {hasCalculated && result && !loading && variant !== "hero" && (
              <p className={styles.recalcHint}>
                Hai modificato i dati? Premi <strong>Ricalcola</strong> per aggiornare il
                risultato.
              </p>
            )}
            {error && <p className={styles.formError}>{error}</p>}

            <button
              type="button"
              className={`${styles.calcBtn} ${
                hasCalculated && variant !== "hero" ? styles.calcBtnRecalc : ""
              }`}
              onClick={handleCalculate}
              disabled={loading || !isFormReady}
            >
              {loading ? (
                <>
                  <span className={styles.spinner} />
                  {hasCalculated ? "Ricalcolo in corso…" : "Calcolo in corso…"}
                </>
              ) : variant === "hero" || !hasCalculated ? (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="4" y="3" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 7H16M8 11H14M8 15H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  Calcola stipendio netto
                </>
              ) : (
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
              )}
            </button>
            </div>

            {!loading && !result && isFormReady && (
              <p className={styles.formHint}>
                Premi <strong>Calcola stipendio netto</strong> per aprire il pannello risultati
                con lordo/netto mensile, grafici e dettaglio busta paga.
              </p>
            )}
            </div>
    </>
  );

  const resultsInner = (
    <>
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
                {variant === "hero" ? (
                  <button
                    type="button"
                    className={styles.backToCalcBtn}
                    onClick={scrollToCalculator}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M19 12H5M5 12L11 6M5 12L11 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Modifica e ricalcola
                  </button>
                ) : (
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
                )}
              </div>
              <AdvancedResults breakdown={result} />
            </FadeIn>
          )}
    </>
  );

  if (variant === "hero") {
    return (
      <>
        <section id="calculator" className={`${heroStyles.hero} ${styles.heroSection}`}>
          <div className={heroStyles.heroBackdrop}>
            <div className={heroStyles.heroMediaPanel}>
              <Image
                className={heroStyles.heroImage}
                src={HOME_IMAGES.hero.src}
                alt={HOME_IMAGES.hero.alt}
                title={HOME_IMAGES.hero.description}
                fill
                priority
                sizes="100vw"
                quality={65}
              />
              <div className={heroStyles.heroOverlayBase} />
              <div className={heroStyles.heroOverlayVignette} />
            </div>
          </div>

          <div className="container">
            <div className={styles.heroLayout}>
              <FadeIn direction="none" className={styles.heroIntro}>
                <h1 className={heroStyles.headline}>
                  <span className={heroStyles.headlineLine}>
                    Calcolo{" "}
                    <span className={heroStyles.headlineKeyword}>
                      Stipendio Netto
                    </span>{" "}
                    in Italia 2026: calcola il tuo stipendio netto
                  </span>
                  <span className={heroStyles.headlineLine}>dopo le tasse</span>
                </h1>
                <div className={`${heroStyles.heroCopy} ${styles.heroIntroCopy}`}>
                  <p>
                    Il calcolo stipendio netto aiuta i dipendenti, chi cerca lavoro e i
                    lavoratori del settore pubblico a valutare le offerte di lavoro e a stimare
                    la loro retribuzione netta dopo le tasse. Se vuoi calcolare lo stipendio
                    netto, lo stipendio da lordo a netto e altre conversioni simili, questo
                    strumento fornisce risultati accurati basati sulle normative fiscali
                    italiane vigenti. Inserendo il tuo stipendio lordo o il tuo reddito annuo,
                    puoi calcolare il
                    tuo reddito netto mensile e annuo stimato. Il calcolatore tiene conto di
                    fattori chiave come la tassazione IRPEF, i contributi INPS, le detrazioni a
                    carico del dipendente e altri elementi che influenzano l&apos;importo finale
                    accreditato sul tuo conto bancario. Applica inoltre le aliquote fiscali{" "}
                    <Link href={IRPEF_PAGE_SLUG} className={heroStyles.inlineLink}>
                      scaglioni IRPEF
                    </Link>{" "}
                    del 2026, dal 23% al 43%, per mostrare esattamente quante tasse si pagano
                    per ogni livello di reddito.
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.05} className={styles.heroFormCard}>
                {formInner}
              </FadeIn>
            </div>
          </div>
        </section>

        {(loading || result) && (
          <section
            id="calculator-results"
            className={`section ${styles.section} ${styles.heroResultsSection}`}
          >
            <div className="container">
              <FadeIn className={styles.heroResultsHeader}>
                <Heading level={2}>Il tuo stipendio netto stimato</Heading>
                <p>
                  Dettaglio completo con grafici, breakdown fiscale e confronto lordo/netto.
                  Modifica i dati nel calcolatore sopra e premi di nuovo{" "}
                  <strong>Calcola stipendio netto</strong> per aggiornare.
                </p>
              </FadeIn>
              {resultsInner}
            </div>
          </section>
        )}
      </>
    );
  }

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
            {formInner}
          </FadeIn>
          {(loading || result) && (
            <div className={styles.resultsArea}>{resultsInner}</div>
          )}
        </div>
      </div>
    </section>
  );
}
