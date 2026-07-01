"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { HOME_SLUG } from "@/lib/constants";
import { TREDICESIMA_FORMULA } from "@/lib/tredicesima-page-data";
import { TREDICESIMA_IMAGES } from "@/lib/tredicesima-images";
import styles from "./TredicesimaCalculation.module.css";

export function TredicesimaCalculation() {
  return (
    <section id="calcolo-tredicesima" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={TREDICESIMA_IMAGES.calculation}
          alt="Formula di calcolo della tredicesima mensilità"
          variant="split-left"
          className={styles.mediaSplit}
          frameClassName={styles.mediaFrame}
          imageClassName={styles.mediaImage}
        >
          <div className={styles.contentStack}>
            <div className={styles.intro}>
              <span className="section-label">Formula</span>
              <Heading level={2}>Come Viene Calcolata La Tredicesima?</Heading>
              <p>
                Il calcolo della tredicesima viene generalmente effettuato utilizzando la
                retribuzione lorda mensile annua. Una formula comune utilizzata per il calcolo
                della tredicesima è la seguente:
              </p>
            </div>

            <FadeIn delay={0.08} className={styles.formulaWrap}>
              <div className={styles.formulaCard}>
                <span className={styles.formulaLabel}>{TREDICESIMA_FORMULA.label}</span>
                <span className={styles.formulaEquals} aria-hidden>
                  =
                </span>
                <span className={styles.formulaExpression}>{TREDICESIMA_FORMULA.expression}</span>
              </div>
            </FadeIn>
          </div>
        </SectionMediaLayout>

        <FadeIn delay={0.12} className={styles.body}>
          <p>
            Se un dipendente entra o esce dall&apos;azienda durante l&apos;anno, l&apos;importo
            viene calcolato proporzionalmente in base ai mesi lavorati. I dipendenti con
            un&apos;anzianità di servizio inferiore a un anno hanno comunque diritto alla
            tredicesima.
          </p>
        </FadeIn>

        <FadeIn delay={0.16} className={styles.cta}>
          <Calculator size={24} aria-hidden />
          <div className={styles.ctaContent}>
            <p>
              Puoi anche utilizzare il nostro calcolatore della tredicesima per calcolare il
              tuo stipendio, in quanto fornisce risultati precisi, affidabili e rapidi.
              Inserendo semplicemente le informazioni corrette, potrai ottenere i risultati
              immediatamente.
            </p>
            <Link href={`${HOME_SLUG}#calculator`} className={styles.ctaBtn}>
              Calcola la tredicesima
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
