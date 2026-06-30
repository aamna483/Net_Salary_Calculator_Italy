"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import {
  CCNL_CAREER_PROGRESSION,
  CCNL_CLASSIFICATION_FACTORS,
  CCNL_LEVEL_DETAIL_2026,
} from "@/lib/ccnl-page-data";
import styles from "./CcnlLevels.module.css";

export function CcnlLevels() {
  return (
    <section id="livelli" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Dettaglio livelli</span>
          <Heading level={2}>Livelli CCNL in Commercio 2026: Dettaglio Completo Degli Stipendi (lordi,
            netti e annuali)</Heading>
          <p>
            Ecco una spiegazione dettagliata di tutti i livelli del settore commerciale,
            con i relativi stipendi lordi e mensili in base al numero di ore lavorate.
          </p>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className={styles.tableWrap}>
            <table className={styles.detailTable}>
              <thead>
                <tr>
                  <th>Livello</th>
                  <th>RAL annuale (€)</th>
                  <th>Retribuzione base mensile lorda (€)</th>
                  <th>Salario lordo totale (€)</th>
                  <th>Stipendio netto mensile (€)</th>
                  <th>Ore settimanali</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_LEVEL_DETAIL_2026.map((row) => (
                  <tr key={row.level}>
                    <td>
                      <strong className={styles.levelName}>{row.level}</strong>
                    </td>
                    <td>{row.annualRal}</td>
                    <td>{row.baseMonthlyGross}</td>
                    <td className={styles.gross}>{row.totalMonthlyGross}</td>
                    <td className={styles.net}>{row.netMonthly}</td>
                    <td>{row.weeklyHours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className={styles.subBlock}>
          <Heading level={3}>Classificazione Dei Dipendenti</Heading>
          <p>
            I dipendenti coperti dal <strong>ccnl commercio</strong> vengono assegnati ai
            livelli professionali in base a diversi fattori.
          </p>
          <div className={styles.compactTableWrap}>
            <table className={styles.compactTable}>
              <thead>
                <tr>
                  <th>Fattore di identificazione</th>
                  <th>Descrizione</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_CLASSIFICATION_FACTORS.map((row) => (
                  <tr key={row.factor}>
                    <td>
                      <strong>{row.factor}</strong>
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        <div className={styles.infoGrid}>
          <FadeIn delay={0.12} className={styles.infoCard}>
            <Heading level={3}>CCNL Di Secondo Livello In Ambito Commerciale</Heading>
            <p>
              Lo stipendio netto per il livello 2 del CCNL in ambito commerciale è
              commisurato alle competenze dei lavoratori, che in questa fase non sono più
              considerati principianti. Pertanto, lo stipendio netto mensile si aggira tra
              i <strong>1.750 e i 1.800 euro</strong>.
            </p>
          </FadeIn>

          <FadeIn delay={0.14} className={styles.infoCard}>
            <Heading level={3}>5° Livello CCNL Commercio: Stipendio e Inquadramento</Heading>
            <p>
              Il livello 5 comprende persone con carichi di lavoro e responsabilità
              elevati. Di conseguenza, anche i loro stipendi sono alti. Si aggira tra i{" "}
              <strong>1.250 e i 1.300 euro</strong> per i lavoratori senior ed esperti.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.16} className={styles.subBlock}>
          <Heading level={3}>Progressione Salariale Tra i Livelli</Heading>
          <p>
            Uno dei principali vantaggi degli <strong>ccnl commercio livello</strong>. Il
            sistema rappresenta un&apos;opportunità di crescita professionale. Con esperienza
            e impegno, i lavoratori possono avanzare di livello e ottenere una retribuzione
            più alta.
          </p>
          <div className={styles.compactTableWrap}>
            <table className={styles.compactTable}>
              <thead>
                <tr>
                  <th>Fattore di progressione di carriera</th>
                  <th>Impatto sullo stipendio</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_CAREER_PROGRESSION.map((row) => (
                  <tr key={row.factor}>
                    <td>
                      <strong>{row.factor}</strong>
                    </td>
                    <td>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
