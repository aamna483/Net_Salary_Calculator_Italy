"use client";

import { Heading } from "@/components/ui/Heading";
import { CheckCircle2, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { TREDICESIMA_ELIGIBILITY_ITEMS } from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaEligibility.module.css";

export function TredicesimaEligibility() {
  return (
    <section id="diritto-tredicesima" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn className={styles.content}>
            <span className="section-label">Ammissibilità</span>
            <Heading level={2}>Chi ha Diritto Tredicesima Mensilità ?</Heading>
            <p>
              La maggior parte dei dipendenti che lavorano con un contratto di lavoro in
              Italia hanno diritto a ricevere la tredicesima mensilità. I requisiti di
              ammissibilità generalmente includono:
            </p>
          </FadeIn>

          <FadeIn delay={0.08} className={styles.grid}>
            {TREDICESIMA_ELIGIBILITY_ITEMS.map((item) => (
              <article key={item} className={styles.card}>
                <CheckCircle2 size={20} strokeWidth={2} aria-hidden className={styles.checkIcon} />
                <span>{item}</span>
              </article>
            ))}
          </FadeIn>

          <FadeIn delay={0.12} className={styles.aside} aria-hidden>
            <div className={styles.iconCard}>
              <Users size={32} strokeWidth={1.5} />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
