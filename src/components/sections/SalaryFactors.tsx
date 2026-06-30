"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import type { CSSProperties } from "react";
import {
  Briefcase,
  Clock,
  MapPin,
  Percent,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { toHeadingCase } from "@/lib/heading-case";
import styles from "./SalaryFactors.module.css";

const FACTORS = [
  "Livello Di Reddito Annuo E Fascia Di Tassazione",
  "Tipo Di Contratto Di Lavoro",
  "Lavoro A Tempo Pieno O A Tempo Parziale",
  "Detrazioni E Crediti D'Imposta Applicabili",
  "Aliquote Fiscali Regionali E Comunali",
] as const;

const FACTOR_ICONS: LucideIcon[] = [TrendingUp, Briefcase, Clock, Percent, MapPin];

/** Verde Trust shades, left → right. */
const CARD_GREENS = [
  "#4fd9a8",
  "#2ecf98",
  "#0e9f6e",
  "#0b7a5e",
  "#096b52",
] as const;

export function SalaryFactors() {
  return (
    <section id="salary-factors" className={`section ${styles.section}`}>
      <div className={styles.backdrop} aria-hidden>
        <div className={styles.backdropGlow} />
        <svg
          className={styles.backdropArc}
          viewBox="0 0 1200 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120 Q300 20 600 40 T1200 100"
            stroke="var(--color-irpef)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            opacity="0.18"
          />
        </svg>
      </div>

      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Fattori Chiave</span>
          <Heading level={2}>Fattori Che Influenzano Il Calcolo Dello Stipendio Netto</Heading>
          <p>
            È del tutto possibile che anche i dipendenti con lo stesso stipendio lordo
            ricevano importi netti diversi a seconda della loro situazione. Nel calcolo dello
            stipendio netto, ecco alcuni fattori da tenere in considerazione.
          </p>
        </FadeIn>

        <div className={styles.grid} role="list">
          {FACTORS.map((factor, index) => {
            const Icon = FACTOR_ICONS[index];
            return (
              <FadeIn key={factor} delay={index * 0.07} className={styles.gridItem}>
                <article
                  className={styles.card}
                  role="listitem"
                  style={
                    {
                      "--card-accent": CARD_GREENS[index],
                      "--card-tint": `${CARD_GREENS[index]}18`,
                    } as CSSProperties
                  }
                >
                  <span className={styles.cardIndex} aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.iconCircle}>
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3>{toHeadingCase(factor)}</h3>
                  <span className={styles.cardShine} aria-hidden />
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
