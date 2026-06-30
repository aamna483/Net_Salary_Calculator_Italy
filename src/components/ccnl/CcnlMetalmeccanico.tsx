"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { CCNL_METALMECCANICO_2026 } from "@/lib/ccnl-page-data";
import styles from "./CcnlMetalmeccanico.module.css";

export function CcnlMetalmeccanico() {
  return (
    <section id="ccnl-metalmeccanico" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Confronto settori</span>
          <Heading level={2}>CCNL Metalmeccanico e Tabelle Salariali 2026</Heading>
          <div className={styles.intro}>
            <p>
              Il <strong>CCNL Metalmeccanico</strong> è uno dei più importanti contratti
              collettivi di lavoro italiani, che disciplina i dipendenti dei settori
              meccanico, ingegneristico, manifatturiero e metallurgico. Il contratto
              stabilisce le classificazioni salariali, i diritti dei lavoratori, le
              prestazioni assistenziali, le condizioni di lavoro e le norme per la
              progressione di carriera in tutto il settore.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className={styles.subHeader}>
          <Heading level={3}>Tariffe Minime a Partire Dal 1° Giugno 2026</Heading>
          <p>
            La tabella retribuzione metalmeccanico per il 2026 stabilisce i salari minimi
            contrattuali applicabili ai lavoratori coperti dall&apos;accordo nazionale. Tali
            tariffe variano in base alla classificazione professionale del dipendente e
            all&apos;assegnazione del livello di contratto di lavorazione dei metalli.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Livello</th>
                  <th>Aumento (€)</th>
                  <th>Salario minimo (€)</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_METALMECCANICO_2026.map((row) => (
                  <tr key={row.level}>
                    <td>
                      <strong className={styles.levelName}>{row.level}</strong>
                    </td>
                    <td className={styles.increase}>+ € {row.increase}</td>
                    <td className={styles.minimum}>€ {row.minimumSalary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            <strong>Nota:</strong> importi riferiti ai minimi tabellari CCNL Metalmeccanico
            aggiornati dal 1° giugno 2026. Per il calcolo del netto in busta paga usa il
            nostro calcolatore con la RAL corrispondente.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
