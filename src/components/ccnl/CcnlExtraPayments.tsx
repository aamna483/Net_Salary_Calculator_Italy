"use client";

import { Heading } from "@/components/ui/Heading";
import { Calendar, Gift } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { CCNL_EXTRA_MONTHLY_PAYMENTS } from "@/lib/ccnl-page-data";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlExtraPayments.module.css";

export function CcnlExtraPayments() {
  return (
    <section id="tredicesima-quattordicesima" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={CCNL_IMAGES.extraPayments}
        alt="Tredicesima e quattordicesima mensilità CCNL commercio"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <div className={styles.contentShell}>
          <FadeIn className={styles.header}>
            <span className="section-label">Mensilità aggiuntive</span>
            <Heading level={2}>Tredicesima e Quattordicesima Mensilità</Heading>
            <p>
              Uno dei vantaggi più preziosi offerti nell&apos;ambito del{" "}
              <strong>ccnl commercio</strong> è il diritto al pagamento di uno stipendio
              annuale.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
          <Heading level={3} className={styles.tableTitle}>Pagamento aggiuntivo dello stipendio</Heading>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Pagamento aggiuntivo</th>
                  <th>Scopo</th>
                  <th>Periodo di pagamento tipico</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_EXTRA_MONTHLY_PAYMENTS.map((row, i) => (
                  <tr key={row.payment}>
                    <td>
                      <span className={styles.paymentCell}>
                        {i === 0 ? (
                          <Gift size={16} aria-hidden />
                        ) : (
                          <Calendar size={16} aria-hidden />
                        )}
                        <strong>{row.payment}</strong>
                      </span>
                    </td>
                    <td>{row.purpose}</td>
                    <td className={styles.period}>{row.period}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className={styles.footer}>
            Il tredicesimo e il quattordicesimo stipendio aumentano significativamente i
            guadagni annuali totali e sono spesso considerati un vantaggio importante{" "}
            <strong>ccnl commercio e terziario</strong> rispetto ad altri contratti
            collettivi.
          </p>
        </FadeIn>
          </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
