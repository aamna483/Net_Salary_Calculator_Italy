"use client";

import { Heading } from "@/components/ui/Heading";
import { Briefcase, CalendarClock, Euro, Receipt } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { TREDICESIMA_FACTORS } from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaFactors.module.css";

const FACTOR_ICONS = [Euro, CalendarClock, Briefcase, Receipt] as const;

export function TredicesimaFactors() {
  return (
    <section id="fattori-tredicesima" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Variabili</span>
          <Heading level={2}>Fattori Che Influenzano La Tredicesima</Heading>
          <p>
            Il calcolo della tredicesima è influenzato da alcuni fattori, che sono i
            seguenti:
          </p>
        </FadeIn>

        <div className={styles.grid}>
          {TREDICESIMA_FACTORS.map((factor, i) => {
            const Icon = FACTOR_ICONS[i];
            return (
              <FadeIn key={factor.title} delay={0.06 * i}>
                <article className={styles.card}>
                  <div className={styles.iconWrap} aria-hidden>
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <h3>{toHeadingCase(factor.title)}</h3>
                  <p>{factor.text}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
