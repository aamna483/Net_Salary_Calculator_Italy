"use client";

import { Heading } from "@/components/ui/Heading";
import { Heart, Shield } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { CCNL_METALMECCANICO_WELFARE } from "@/lib/ccnl-page-data";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlMetalmeccanicoWelfare.module.css";

export function CcnlMetalmeccanicoWelfare() {
  return (
    <section id="welfare-metalmeccanico" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={CCNL_IMAGES.welfare}
        alt="Welfare e prestazioni assistenziali metalmeccanici 2026"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <div className={styles.layout}>
            <FadeIn className={styles.content}>
              <span className="section-label">Welfare 2026</span>
              <Heading level={2}>Benessere dei Metalmeccanici 2026</Heading>
              <p>
                Una delle caratteristiche più preziose del CCNL Metalmeccanico è il sistema di
                welfare completo a disposizione dei dipendenti.
              </p>
              <p>
                <strong>Welfare metalmeccanici 2026.</strong> Le iniziative sono progettate per
                apportare cambiamenti vantaggiosi al benessere dei dipendenti al di là della
                tradizionale retribuzione salariale. Questi benefici spesso integrano la
                remunerazione fornita attraverso le{" "}
                <strong>tabelle ccnl metalmeccanico</strong>.
              </p>
            </FadeIn>

            <FadeIn delay={0.1} className={styles.panel}>
              <div className={styles.panelHead}>
                <div className={styles.panelIcon} aria-hidden>
                  <Heart size={22} strokeWidth={1.75} />
                </div>
                <Heading level={3}>Principali Prestazioni Assistenziali</Heading>
              </div>

              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Area di assistenza sociale</th>
                      <th>Beneficio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CCNL_METALMECCANICO_WELFARE.map((row) => (
                      <tr key={row.area}>
                        <td>
                          <span className={styles.areaCell}>
                            <Shield size={14} aria-hidden />
                            <strong>{row.area}</strong>
                          </span>
                        </td>
                        <td>{row.benefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>
          </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
