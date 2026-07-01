"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import type { CSSProperties } from "react";
import { Building2, GraduationCap, Stethoscope } from "lucide-react";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_IMAGES } from "@/lib/home-images";
import styles from "./PublicSectorSalaries.module.css";

const TOPICS = [
  {
    number: "01",
    icon: GraduationCap,
    accent: "#4fd9a8",
    title: "Insegnanti e Personale Scolastico",
    description:
      "Gli insegnanti delle scuole pubbliche sono retribuiti secondo le tabelle salariali governative per l'istruzione. I loro guadagni generalmente aumentano con gli anni di servizio e con l'avanzamento di carriera.",
  },
  {
    number: "02",
    icon: Stethoscope,
    accent: "#0e9f6e",
    title: "Dipendenti Del Settore Sanitario Pubblico",
    description:
      "Medici, infermieri e personale sanitario che lavorano negli ospedali pubblici possono percepire stipendi diversi a seconda delle qualifiche, delle specializzazioni, dell'esperienza e delle responsabilità lavorative.",
  },
  {
    number: "03",
    icon: Building2,
    accent: "#0b7a5e",
    title: "Stipendi Nel Settore Pubblico",
    description:
      "Gli stipendi della pubblica amministrazione vengono aggiornati regolarmente tramite contratti collettivi e riforme governative. Di conseguenza, sia gli stipendi lordi che quelli netti possono variare nel tempo a causa di variazioni salariali e modifiche fiscali.",
  },
] as const;

export function PublicSectorSalaries() {
  return (
    <section id="public-sector" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={HOME_IMAGES.publicSector}
        alt="Stipendi nel settore pubblico italiano"
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Settore Pubblico</span>
            <Heading level={2}>Stipendio Dell&apos;Amministrazione Pubblica (PA)</Heading>
            <p>
              I dipendenti che lavorano nel settore della Pubblica Amministrazione (PA) in
              Italia: le retribuzioni sono generalmente calcolate in base a contratti
              collettivi nazionali e tabelle salariali pubbliche. Tali retribuzioni possono
              variare a seconda dell&apos;istituzione, della categoria professionale,
              dell&apos;anzianità e della posizione lavorativa.
            </p>
          </FadeIn>

          <div className={styles.grid}>
          {TOPICS.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <FadeIn key={topic.title} delay={index * 0.07} className={styles.gridItem}>
                <article
                  className={styles.card}
                  style={{ "--accent": topic.accent } as CSSProperties}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.arc} aria-hidden />
                    <span className={styles.numberCircle}>{topic.number}</span>
                  </div>

                  <div className={styles.iconWrap}>
                    <Icon className="h-8 w-8" strokeWidth={1.6} aria-hidden />
                  </div>

                  <h3>{toHeadingCase(topic.title)}</h3>
                  <p>{topic.description}</p>

                  <span className={styles.bottomAccent} aria-hidden />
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
