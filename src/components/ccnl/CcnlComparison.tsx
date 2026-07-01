"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { CCNL_COMPARISON_ROWS } from "@/lib/ccnl-page-data";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlComparison.module.css";

export function CcnlComparison() {
  return (
    <section id="confronto-ccnl" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={CCNL_IMAGES.comparison}
        alt="Confronto tra accordi CCNL in Italia"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Confronto settori</span>
            <Heading level={2}>Confronto Con Altri Importanti Accordi CCNL</Heading>
            <p>
              La tabella seguente confronta i principali contratti collettivi nazionali di
              lavoro in Italia.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className={styles.tableBlock}>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Accordo</th>
                      <th>Settore principale</th>
                      <th>Struttura per l&apos;apprendistato</th>
                      <th>Livelli salariali</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CCNL_COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.agreement}
                        className={row.featured ? styles.featuredRow : undefined}
                      >
                        <td>
                          <strong>{row.agreement}</strong>
                          {row.featured ? (
                            <span className={styles.featuredBadge}>Commercio</span>
                          ) : null}
                        </td>
                        <td className={styles.sector}>{row.sector}</td>
                        <td>
                          <span
                            className={`${styles.apprenticeBadge} ${
                              row.apprenticeship === "SÌ"
                                ? styles.apprenticeYes
                                : styles.apprenticeLimited
                            }`}
                          >
                            {row.apprenticeship}
                          </span>
                        </td>
                        <td>{row.salaryLevels}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
