"use client";

import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { IRPEF_PAGE_SLUG } from "@/lib/constants";
import { CCNL_SALARY_TABLE_2026 } from "@/lib/ccnl-page-data";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlSalaryTable.module.css";

export function CcnlSalaryTable() {
  return (
    <section id="tabelle-retributive" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={CCNL_IMAGES.salaryTable}
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Tabelle 2026</span>
            <Heading level={2}>
              Tabelle Retributive CCNL Commerce 2026: Stipendio Netto Con Livelli
            </Heading>
            <div className={styles.intro}>
              <p>
                Questo accordo CCNL è uno degli accordi comunemente utilizzati in Italia da un
                grande gruppo di persone.
              </p>
              <p>
                Il quadro salariale previsto dal <strong>ccnl commercio e terziario</strong> è
                stato concepito per garantire una retribuzione equa a tutti i livelli
                professionali.
              </p>
              <p>
                Di seguito è riportato lo stipendio netto per i dipendenti di ciascun livello di
                inquadramento.
              </p>
              <p>
                Gli importi netti stimati dipendono anche dalla tassazione IRPEF: per capire
                aliquote e calcolo, consulta la guida agli{" "}
                <Link href={IRPEF_PAGE_SLUG} className={styles.inlineLink}>
                  scaglioni IRPEF
                </Link>
                .
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className={styles.content}>
              <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Livello</th>
                    <th>Qualifica tipica</th>
                    <th>Lordo mensile</th>
                    <th>Netto stimato</th>
                  </tr>
                </thead>
                <tbody>
                  {CCNL_SALARY_TABLE_2026.map((row) => (
                    <tr key={row.level}>
                      <td>
                        <span
                          className={`${styles.levelBadge} ${
                            row.level === "1" ? styles.levelBadgeTop : ""
                          }`}
                        >
                          {row.level}
                        </span>
                      </td>
                      <td>
                        <strong>{row.role}</strong>
                      </td>
                      <td className={styles.gross}>{row.monthlyGross}</td>
                      <td className={styles.net}>{row.netEstimate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.note}>
              <strong>Nota:</strong> gli importi netti sono stime indicative e possono variare in
              base a regione, addizionali comunali, detrazioni, mensilità e benefit. Usa il
              calcolatore per una stima personalizzata sulla tua RAL.
            </p>
            </div>
          </FadeIn>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
