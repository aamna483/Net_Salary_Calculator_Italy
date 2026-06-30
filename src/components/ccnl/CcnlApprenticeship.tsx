"use client";

import { Heading } from "@/components/ui/Heading";
import { Briefcase, FileText, GraduationCap, LogOut } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { CCNL_APPRENTICESHIP_ROWS } from "@/lib/ccnl-page-data";
import styles from "./CcnlApprenticeship.module.css";

const TOPICS = [
  {
    icon: GraduationCap,
    title: "Regolamento sull'apprendistato CCNL in Ambito Commerciale",
    text: "Il Contratto Collettivo di Lavoro consente alle aziende di assumere lavoratori tramite contratti di apprendistato finalizzati alla formazione e allo sviluppo professionale.",
  },
  {
    icon: Briefcase,
    title: "Stipendio e Contributi Dell'Apprendistato",
    text: "I contributi previdenziali sono ridotti rispetto a quelli previsti per un impiego standard, compreso il contributo INPS per gli apprendisti, pari al 5,84%, comunemente citato.",
  },
  {
    icon: FileText,
    title: "Preavviso CCNL Commercio",
    text: "I periodi di preavviso previsti dal Contratto Collettivo di Lavoro dipendono dal livello di inquadramento del dipendente e dall'anzianità di servizio.",
  },
  {
    icon: LogOut,
    title: "Requisiti Per La Comunicazione Di Licenziamento",
    text: "In caso di cessazione del rapporto di lavoro, i datori di lavoro devono rispettare le norme relative al preavviso stabilite dal CCNL e le leggi sul lavoro applicabili.",
  },
] as const;

export function CcnlApprenticeship() {
  return (
    <section id="apprendistato" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Contratti di lavoro</span>
          <Heading level={2}>Contratti di Apprendistato e Di Lavoro</Heading>
          <p>
            Il programma di apprendistato del Commerce CCNL consente alle aziende di assumere
            giovani lavoratori offrendo loro al contempo un percorso di sviluppo professionale
            strutturato. Gli apprendisti ricevono aumenti salariali progressivi, sono soggetti
            a obblighi di formazione formale e godono delle stesse tutele fondamentali
            previste per gli altri dipendenti.
          </p>
        </FadeIn>

        <div className={styles.topicGrid}>
          {TOPICS.map((topic, i) => (
            <FadeIn key={topic.title} delay={0.06 * i}>
              <article className={styles.topicCard}>
                <div className={styles.topicIcon} aria-hidden>
                  <topic.icon size={22} strokeWidth={1.75} />
                </div>
                <h3>{toHeadingCase(topic.title)}</h3>
                <p>{topic.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} className={styles.tableBlock}>
          <Heading level={3}>Retribuzione progressiva e contributi INPS</Heading>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Periodo</th>
                  <th>Retribuzione</th>
                  <th>INPS dipendente</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_APPRENTICESHIP_ROWS.map((row) => (
                  <tr key={row.period}>
                    <td>{row.period}</td>
                    <td>
                      <strong>{row.rate}</strong>
                    </td>
                    <td>
                      <span className={styles.rateBadge}>{row.inps}</span>
                    </td>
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
