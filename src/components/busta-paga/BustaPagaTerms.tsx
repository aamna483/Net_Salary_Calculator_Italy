"use client";

import { Heading } from "@/components/ui/Heading";
import { Clock, Heart, Palmtree, PiggyBank } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { toHeadingCase } from "@/lib/heading-case";
import { BUSTA_PAGA_TERMS } from "@/lib/busta-paga-page-data";
import { BUSTA_PAGA_IMAGES } from "@/lib/busta-paga-images";
import styles from "./BustaPagaTerms.module.css";

const TERM_ICONS = [Clock, Palmtree, PiggyBank, Heart] as const;

export function BustaPagaTerms() {
  return (
    <section id="termini-busta-paga" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={BUSTA_PAGA_IMAGES.terms}
        alt="Termini comuni sulla busta paga italiana"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Glossario</span>
            <Heading level={2}>Termini Importanti Che Potresti Trovare Su Una Busta Paga</Heading>
            <p>
              Sul tuo assegno o stipendio sono riportati altri termini che dovresti conoscere.
              Avendo una conoscenza adeguata di questi termini, potrai interpretare meglio il tuo
              stipendio.
            </p>
          </FadeIn>

          <div className={styles.grid}>
          {BUSTA_PAGA_TERMS.map((term, index) => {
            const Icon = TERM_ICONS[index];
            return (
              <FadeIn key={term.title} delay={0.06 * index}>
                <article className={styles.card}>
                  <div className={styles.iconWrap} aria-hidden>
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <h3>{toHeadingCase(term.title)}</h3>
                  {term.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </article>
              </FadeIn>
            );
          })}
        </div>
        </div>
      </SectionMediaLayout>
    </section>
  );
}
