"use client";

import type { CSSProperties } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { IRPEF_BRACKETS_2026 } from "@/lib/irpef-page-data";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefBracketTable } from "./IrpefBracketTable";
import styles from "./IrpefBrackets2026.module.css";

const RATE_CARDS = [
  {
    rate: "23%",
    range: "Fino a € 28.000",
    desc: "Fascia base per redditi fino a 28.000 euro di reddito imponibile annuo.",
    accent: "#4fd9a8",
    highlight: false,
  },
  {
    rate: "33%",
    range: "€ 28.001 – 50.000",
    desc: "Seconda fascia ridotta dal 35% al 33% con la riforma fiscale 2026.",
    accent: "#ffffff",
    highlight: true,
  },
  {
    rate: "43%",
    range: "Oltre € 50.000",
    desc: "Aliquota massima sulla porzione di reddito eccedente i 50.000 euro.",
    accent: "#096b52",
    highlight: false,
  },
] as const;

export function IrpefBrackets2026() {
  return (
    <section id="scaglioni-2026" className={`section ${styles.section}`}>
      <div className="container">
        <IrpefSectionHeader
          label="Aggiornamento 2026"
          title="Aliquote Fiscali e Fasce Di Reddito IRPEF 2026"
          description="Nel 2026 il sistema fiscale italiano opera con tassazione progressiva: ogni fascia è tassata con la propria aliquota, non sull'intero reddito."
        />

        <div className={styles.cardGrid}>
          {RATE_CARDS.map((card, i) => (
            <FadeIn key={card.rate} delay={0.06 * i} className={styles.cardWrap}>
              <article
                className={`${styles.rateCard} ${card.highlight ? styles.rateCardFeatured : ""}`}
                style={{ "--card-accent": card.accent } as CSSProperties}
              >
                <span className={styles.rateValue}>{card.rate}</span>
                <span className={styles.rateRange}>{card.range}</span>
                <p>{card.desc}</p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.15} className={styles.tableBlock}>
          <IrpefBracketTable rows={IRPEF_BRACKETS_2026} rateHeader="Aliquota IRPEF" />
          <p className={styles.footnote}>
            Le aliquote IRPEF 2026 sono pari al 23% fino a 28.000 euro, il 33% da 28.001 a
            50.000 euro e il 43% oltre i 50.000 euro.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
