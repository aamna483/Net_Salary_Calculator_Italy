"use client";

import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { HOME_SLUG } from "@/lib/constants";
import { TREDICESIMA_ELIGIBILITY_ITEMS } from "@/lib/tredicesima-page-data";
import { TREDICESIMA_IMAGES } from "@/lib/tredicesima-images";
import styles from "./TredicesimaEligibility.module.css";

export function TredicesimaEligibility() {
  return (
    <section id="diritto-tredicesima" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={TREDICESIMA_IMAGES.eligibility}
          variant="split-right"
          className={styles.mediaSplit}
          frameClassName={styles.mediaFrame}
          imageClassName={styles.mediaImage}
          heading={
            <>
              <span className="section-label">Ammissibilità</span>
              <Heading level={2}>Chi ha Diritto Tredicesima Mensilità ?</Heading>
            </>
          }
        >
          <div>
            <div className={styles.content}>
              <p>
                La maggior parte dei dipendenti che lavorano con un contratto di lavoro in
                Italia hanno diritto a ricevere la tredicesima mensilità. I requisiti di
                ammissibilità generalmente includono:
              </p>
              <p>
                Per stimare quanto incide sul reddito complessivo, puoi usare il{" "}
                <Link href={HOME_SLUG} className={styles.inlineLink}>
                  calcolo stipendio netto
                </Link>{" "}
                e confrontare il lordo con il netto in busta paga.
              </p>
            </div>

            <FadeIn delay={0.08} className={styles.grid}>
              {TREDICESIMA_ELIGIBILITY_ITEMS.map((item) => (
                <article key={item} className={styles.card}>
                  <CheckCircle2 size={20} strokeWidth={2} aria-hidden className={styles.checkIcon} />
                  <span>{item}</span>
                </article>
              ))}
            </FadeIn>
          </div>
        </SectionMediaLayout>
      </div>
    </section>
  );
}
