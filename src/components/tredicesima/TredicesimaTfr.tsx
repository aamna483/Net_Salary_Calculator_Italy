"use client";

import { Heading } from "@/components/ui/Heading";
import { FileText, PiggyBank, TrendingUp } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import {
  TFR_CALC_STEPS,
  TFR_EXAMPLE,
  TFR_FORMULA,
  TFR_PAYSLIP_ITEMS,
} from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaTfr.module.css";

export function TredicesimaTfr() {
  return (
    <section id="tfr" className={styles.section}>
      <div className="container">
        <FadeIn className={styles.block}>
          <span className="section-label">Fine rapporto</span>
          <Heading level={2}>Che Cos&apos;è il TFR (indennità di fine rapporto)?</Heading>
          <p>
            Il TFR è un&apos;indennità di fine rapporto che matura durante tutto il rapporto
            di lavoro e viene corrisposta per intero al termine dello stesso. Sia che il
            dipendente si dimetta o venga licenziato, ha generalmente diritto a ricevere
            l&apos;indennità accumulata.
          </p>
          <p>
            Lo scopo del TFR è fornire supporto finanziario alla fine del rapporto di lavoro.
            Si tratta di un reddito separato dal tuo stipendio mensile che ti viene pagato.
            I dipendenti possono scegliere di mantenere il loro TFR in azienda o trasferirlo
            a un fondo pensione TFR come parte di un piano di pensione integrativa. La scelta
            può influenzare i benefici futuri, la tassazione e i rendimenti degli investimenti.
            La liquidazione del TFR, ovvero il pagamento finale, avviene in caso di dimissioni,
            licenziamento o pensionamento.
          </p>
        </FadeIn>
      </div>

      <div className={styles.stripAlt}>
        <div className="container">
          <div id="calcolo-tfr">
            <FadeIn delay={0.06} className={styles.block}>
            <Heading level={2}>Calcolo del TFR</Heading>
            <p>
              Il calcolo del TFR viene effettuato utilizzando lo stipendio lordo e viene
              raccolto anno dopo anno fino alla fine del rapporto di lavoro. Lo standard
              formula TFR è:
            </p>
            <div className={styles.formulaCard}>
              <span className={styles.formulaLabel}>{TFR_FORMULA.label}</span>
              <span className={styles.formulaEquals} aria-hidden>
                =
              </span>
              <span className={styles.formulaExpression}>{TFR_FORMULA.expression}</span>
            </div>

            <div className={styles.exampleCard}>
              <Heading level={3}>Esempio</Heading>
              <p>{TFR_EXAMPLE.scenario}</p>
              <div className={styles.calcBlock}>
                <span className={styles.calcLabel}>Calcolo</span>
                <p className={styles.calcFormula}>
                  {TFR_EXAMPLE.calculation} = <strong>{TFR_EXAMPLE.result}</strong>
                </p>
              </div>
              <p>{TFR_EXAMPLE.outcome}</p>
            </div>
          </FadeIn>
          </div>
        </div>
      </div>

      <div className="container">
        <div id="come-calcolare-tfr">
          <FadeIn delay={0.1} className={styles.block}>
          <Heading level={2}>Come viene calcolato il TFR</Heading>
          <p>
            Per determinare il saldo totale del TFR, i datori di lavoro generalmente seguono
            questi passaggi:
          </p>
          <ol className={styles.steps}>
            {TFR_CALC_STEPS.map((step, index) => (
              <li key={step}>
                <span className={styles.stepNum}>{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </FadeIn>
        </div>
      </div>

      <div className={styles.stripAlt}>
        <div className="container">
          <div id="busta-paga-tfr">
            <FadeIn delay={0.14} className={styles.block}>
            <Heading level={2}>Esempio Di Busta Paga TFR</Heading>
            <p>
              Comprendere un esempio di busta paga TFR può aiutare i dipendenti a verificare
              che la loro indennità di fine rapporto maturata venga calcolata correttamente.
            </p>
            <p>Una busta paga può includere:</p>
            <ul className={styles.payslipList}>
              {TFR_PAYSLIP_ITEMS.map((item) => (
                <li key={item}>
                  <FileText size={18} strokeWidth={1.75} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={styles.noteCard}>
              <TrendingUp size={22} strokeWidth={1.75} aria-hidden />
              <p>
                Molti dipendenti esaminano il TFR mensile sulla busta paga per monitorare la
                crescita nel tempo del loro diritto alla liquidazione. La rivalutazione del
                TFR viene calcolata utilizzando un tasso fisso dell&apos;1,5% più il 75%
                dell&apos;aumento dell&apos;indice del costo della vita ISTAT, che protegge
                l&apos;importo maturato dall&apos;inflazione.
              </p>
            </div>
            <div className={styles.iconBadge} aria-hidden>
              <PiggyBank size={28} strokeWidth={1.5} />
            </div>
          </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
