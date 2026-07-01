"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { CCNL_COMMERCIO_PAGE_SLUG } from "@/lib/constants";
import { IRPEF_INCOME_CATEGORIES, IRPEF_RESIDENT_CRITERIA } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefResidency.module.css";

export function IrpefResidents() {
  return (
    <section id="residenza-fiscale" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={IRPEF_IMAGES.residents}
        alt="Residenza fiscale in Italia"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <IrpefSectionHeader
            label="Residenza Fiscale"
            title="Tassazione Delle Persone Fisiche Residenti"
            description="Il sistema imponibile italiano distingue tra residenti e non residenti: la portata della tassazione e le categorie di reddito imponibile cambiano in base allo status fiscale."
          />

          <FadeIn delay={0.08} className={styles.contentStack}>
            <article
              className={`${pageStyles.contentPanel} ${pageStyles.contentPanelCentered} ${pageStyles.proseBlock}`}
            >
              <p>
                Nel quadro del sistema imponibile fiscale italiano, le persone fisiche residenti ai
                fini fiscali sono generalmente soggette all&apos;imposta sul reddito personale sul
                loro reddito mondiale. Ciò significa che il reddito guadagnato sia in Italia che
                all&apos;estero può essere tassabile in Italia, indipendentemente da dove sia stato
                generato.
              </p>
              <p>
                I dipendenti coperti da un CCNL (
                <Link href={CCNL_COMMERCIO_PAGE_SLUG} className={pageStyles.inlineLink}>
                  ccnl commercio
                </Link>
                ) possono avere componenti salariali e indennità definite dal loro contratto
                collettivo, ma l&apos;IRPEF viene sempre calcolato sulla base del reddito imponibile
                secondo la normativa fiscale italiana.
              </p>
              <p>
                Una persona fisica è generalmente considerata residente fiscale in Italia se soddisfa
                almeno una delle seguenti condizioni per più di 183 giorni durante l&apos;anno
                fiscale (184 giorni negli anni bisestili):
              </p>
              <ul className={pageStyles.checkList}>
                {IRPEF_RESIDENT_CRITERIA.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Per persone fisiche residenti ai fini fiscali l&apos;ambito di applicazione della
                tassazione si estende a varie categorie di reddito, tra cui:
              </p>
              <ul className={pageStyles.tagList}>
                {IRPEF_INCOME_CATEGORIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={pageStyles.note}>
                Poiché l&apos;Italia utilizza un regime fiscale progressivo, i residenti sono tassati
                secondo gli scaglioni IRPEF applicabili. Oltre all&apos;imposta nazionale, i residenti
                possono anche essere ritenuti responsabili per addizionali regionali e addizionali
                comunali, che variano a seconda della regione e del comune.
              </p>
            </article>
          </FadeIn>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
