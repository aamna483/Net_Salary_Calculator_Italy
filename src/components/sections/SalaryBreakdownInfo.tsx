"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import type { CSSProperties } from "react";
import {
  BadgePercent,
  Building2,
  Gift,
  Landmark,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { toHeadingCase } from "@/lib/heading-case";
import styles from "./SalaryBreakdownInfo.module.css";

const FLOW_STEPS = [
  { label: "RAL lorda", width: "100%", color: "var(--color-text)" },
  { label: "INPS", width: "9.2%", color: "var(--color-inps)" },
  { label: "IRPEF + addizionali", width: "28%", color: "var(--color-irpef)" },
  { label: "Netto stimato", width: "62%", color: "var(--color-net)" },
] as const;

const CARDS = [
  {
    icon: ShieldCheck,
    title: "Contributi Previdenziali INPS",
    stat: "9,19%",
    statLabel: "Aliquota dipendente",
    tag: "Previdenza sociale",
    accent: "#5b8def",
    tint: "#eef3fd",
    content:
      "I dipendenti versano una quota dello stipendio all'INPS per finanziare pensioni, NASpI e altri istituti previdenziali. Il calcolatore applica l'aliquota standard del 9,19% sulla retribuzione lorda (5,84% in apprendistato).",
  },
  {
    icon: Landmark,
    title: "IRPEF Income Tax",
    stat: "23–43%",
    statLabel: "Scaglioni 2026",
    tag: "Imposta nazionale",
    accent: "#0e9f6e",
    tint: "#e7f4ee",
    content:
      "L'IRPEF è l'imposta principale sui redditi da lavoro dipendente, calcolata in modo progressivo sull'imponibile. Le aliquote 2026 sono 23% fino a € 28.000, 33% fino a € 50.000 e 43% oltre tale soglia.",
  },
  {
    icon: BadgePercent,
    title: "Addizionale Regionale IRPEF",
    stat: "fino al 3,33%",
    statLabel: "In base alla regione",
    tag: "Sovrattassa regionale",
    accent: "#0b7a5e",
    tint: "#e7f4ee",
    content:
      "Ogni regione può applicare un'addizionale IRPEF sul reddito imponibile. L'aliquota varia in base alla residenza del contribuente e incide direttamente sull'importo netto in busta paga.",
  },
  {
    icon: Building2,
    title: "Addizionale Comunale IRPEF",
    stat: "fino allo 0,9%",
    statLabel: "Aliquota comunale",
    tag: "Sovrattassa locale",
    accent: "#e0a93f",
    tint: "#fdf6e8",
    content:
      "Molti comuni applicano un'addizionale locale sul reddito. L'importo dipende dal luogo di residenza: il calcolatore utilizza la tua stima comunale o un valore medio per una proiezione realistica.",
  },
  {
    icon: Gift,
    title: "Trattamento Supplementare (Bonus Di €100)",
    stat: "€ 100/mese",
    statLabel: "Se ammissibile",
    tag: "Agevolazione fiscale",
    accent: "#096b52",
    tint: "#e7f4ee",
    content:
      "I dipendenti che rispettano le soglie di reddito possono beneficiare del bonus IRPEF da € 100 mensili. L'ammissibilità dipende dal reddito imponibile e dalle norme fiscali vigenti per il 2026.",
  },
] as const satisfies ReadonlyArray<{
  icon: LucideIcon;
  title: string;
  stat: string;
  statLabel: string;
  tag: string;
  accent: string;
  tint: string;
  content: string;
}>;

export function SalaryBreakdownInfo() {
  return (
    <section id="salary-breakdown" className={`section ${styles.section}`}>
      <div className={styles.backdrop} aria-hidden>
        <div className={styles.backdropGlow} />
        <svg
          className={styles.backdropArc}
          viewBox="0 0 1200 200"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 140 Q400 40 600 60 T1200 120"
            stroke="var(--color-irpef)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
            opacity="0.16"
          />
        </svg>
      </div>

      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Detrazioni E Imposte</span>
          <Heading level={2}>Tasse Incluse Nel Calcolatore Di Stipendio Italiano</Heading>
          <p>
            Il calcolatore stima il tuo stipendio netto applicando la catena completa di
            contributi e imposte che gravano sui lavoratori dipendenti in Italia.
          </p>
        </FadeIn>

        <FadeIn delay={0.06} className={styles.flowPanel}>
          <div className={styles.flowHeader}>
            <span className={styles.flowTitle}>Da RAL a netto — componenti principali</span>
            <span className={styles.flowHint}>Stima indicativa su RAL media</span>
          </div>
          <div className={styles.flowBar} role="img" aria-label="Composizione stimata: INPS, imposte e netto">
            {FLOW_STEPS.map((step) => (
              <span
                key={step.label}
                className={styles.flowSegment}
                style={{ width: step.width, background: step.color }}
                title={step.label}
              />
            ))}
          </div>
          <div className={styles.flowLegend}>
            {FLOW_STEPS.map((step) => (
              <span key={step.label} className={styles.flowLegendItem}>
                <span className={styles.flowDot} style={{ background: step.color }} aria-hidden />
                {step.label}
              </span>
            ))}
          </div>
        </FadeIn>

        <div className={styles.grid}>
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <FadeIn key={card.title} delay={index * 0.07} className={styles.gridItem}>
                <article
                  className={styles.card}
                  style={
                    {
                      "--card-accent": card.accent,
                      "--card-tint": card.tint,
                    } as CSSProperties
                  }
                >
                  <span className={styles.cardIndex} aria-hidden>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className={styles.cardTop}>
                    <div className={styles.iconCircle}>
                      <Icon size={22} strokeWidth={1.75} aria-hidden />
                    </div>
                    <span className={styles.tag}>{card.tag}</span>
                  </div>
                  <div className={styles.statBlock}>
                    <span className={styles.statValue}>{card.stat}</span>
                    <span className={styles.statLabel}>{card.statLabel}</span>
                  </div>
                  <h3>{toHeadingCase(card.title)}</h3>
                  <p>{card.content}</p>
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
