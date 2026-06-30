"use client";

import { Heading } from "@/components/ui/Heading";
import { CheckCircle2, Globe, Home } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import {
  IRPEF_INCOME_CATEGORIES,
  IRPEF_NON_RESIDENT_INCOME,
  IRPEF_RESIDENT_CRITERIA,
} from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import styles from "./IrpefResidency.module.css";

export function IrpefResidency() {
  return (
    <section id="residenza-fiscale" className={`section ${styles.section}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Residenza Fiscale"
          description="Il sistema imponibile italiano distingue tra residenti e non residenti: la portata della tassazione e le categorie di reddito imponibile cambiano in base allo status fiscale."
        />

        <div className={styles.grid}>
          <FadeIn className={styles.panel}>
            <div className={styles.panelHead}>
              <div className={styles.panelIcon} aria-hidden>
                <Home size={22} strokeWidth={2} />
              </div>
              <Heading level={2} className={styles.sectionTitle}>
                Tassazione Delle Persone Fisiche Residenti
              </Heading>
            </div>
            <article className={styles.card}>
              <p>
                Le persone fisiche residenti sono soggette all&apos;IRPEF sul reddito mondiale:
                redditi percepiti in Italia e all&apos;estero possono essere tassabili in Italia.
              </p>
              <p className={styles.subLabel}>Criteri di residenza (oltre 183 giorni/anno)</p>
              <ul className={styles.list}>
                {IRPEF_RESIDENT_CRITERIA.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.subLabel}>Categorie di reddito imponibile</p>
              <ul className={styles.tagList}>
                {IRPEF_INCOME_CATEGORIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.note}>
                Oltre all&apos;IRPEF nazionale, i residenti possono pagare addizionali regionali
                e comunali in base al luogo di residenza.
              </p>
            </article>
          </FadeIn>

          <FadeIn delay={0.1} className={styles.panel}>
            <div className={styles.panelHead}>
              <div className={`${styles.panelIcon} ${styles.panelIconAlt}`} aria-hidden>
                <Globe size={22} strokeWidth={2} />
              </div>
              <Heading level={2} className={styles.sectionTitle}>
                Chi è Considerato Non Residente Ai Fini Fiscali? Criteri e Obblighi Fiscali 2026
              </Heading>
            </div>
            <article className={`${styles.card} ${styles.cardAlt}`}>
              <p>
                Chi non soddisfa i criteri di residenza fiscale italiana è considerato non
                residente: la tassazione si limita ai redditi di fonte italiana.
              </p>
              <p className={styles.subLabel}>Esempi di redditi tassabili in Italia</p>
              <ul className={styles.list}>
                {IRPEF_NON_RESIDENT_INCOME.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>
                I redditi percepiti all&apos;estero non sono soggetti a IRPEF italiana per i non
                residenti; resta imponibile solo la parte connessa al territorio italiano.
              </p>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
