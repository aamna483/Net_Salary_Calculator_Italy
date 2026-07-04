"use client";

import type { CSSProperties } from "react";
import { Briefcase, CalendarClock, Euro, Receipt } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { TREDICESIMA_PAGE_SLUG } from "@/lib/constants";
import { getExternalReferencesForPath } from "@/lib/external-references";
import { toHeadingCase } from "@/lib/heading-case";
import { TREDICESIMA_FACTORS } from "@/lib/tredicesima-page-data";
import { TREDICESIMA_IMAGES } from "@/lib/tredicesima-images";
import styles from "./TredicesimaFactors.module.css";

const externalRefs = getExternalReferencesForPath(TREDICESIMA_PAGE_SLUG);

const FACTOR_ICONS = [Euro, CalendarClock, Briefcase, Receipt] as const;

const CARD_THEMES = [
  { tint: "#e7f4ee", accent: "#0e9f6e", tagBg: "rgba(14, 159, 110, 0.14)" },
  { tint: "#dff5eb", accent: "#0b7a5e", tagBg: "rgba(11, 122, 94, 0.14)" },
  { tint: "#d4efe4", accent: "#096b52", tagBg: "rgba(9, 107, 82, 0.14)" },
  { tint: "#e8f7f0", accent: "#2ecf98", tagBg: "rgba(46, 207, 152, 0.16)" },
] as const;

function titleTags(title: string): string[] {
  const parts = title.split(/\s+/).filter(Boolean);
  if (parts.length <= 2) return parts;
  const mid = Math.ceil(parts.length / 2);
  return [parts.slice(0, mid).join(" "), parts.slice(mid).join(" ")];
}

export function TredicesimaFactors() {
  return (
    <section id="fattori-tredicesima" className={`section ${styles.section}`}>
      <SectionMediaLayout
        image={TREDICESIMA_IMAGES.factors}
        variant="background"
        className={styles.mediaStage}
        imageClassName={styles.mediaImage}
        overlayClassName={styles.mediaOverlay}
      >
        <div className="container">
          <FadeIn className={styles.header}>
            <span className="section-label">Variabili</span>
            <Heading level={2}>Fattori Che Influenzano La Tredicesima</Heading>
            <p>
              Il calcolo della tredicesima è influenzato da alcuni fattori, che sono i
              seguenti: le informazioni di questa sezione spiegano come il nostro calcolatore
              stima la tredicesima e le voci collegate. Per approfondire il tema della{" "}
              <a
                href={externalRefs.wikipedia.href}
                className={styles.inlineLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {externalRefs.wikipedia.anchor}
              </a>
              , puoi consultare risorse esterne aggiornate. Per chiarimenti su obblighi e
              procedure, rivedi anche le{" "}
              <a
                href={externalRefs.government.href}
                className={styles.inlineLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {externalRefs.government.anchor}
              </a>{" "}
              messe a disposizione online.
            </p>
          </FadeIn>

          <div className={styles.grid}>
          {TREDICESIMA_FACTORS.map((factor, i) => {
            const Icon = FACTOR_ICONS[i];
            const theme = CARD_THEMES[i];
            const tags = titleTags(factor.title);

            return (
              <FadeIn key={factor.title} delay={0.06 * i} className={styles.gridItem}>
                <article
                  className={styles.card}
                  style={
                    {
                      "--card-tint": theme.tint,
                      "--card-accent": theme.accent,
                      "--card-tag-bg": theme.tagBg,
                    } as CSSProperties
                  }
                >
                  <div className={styles.cardBody}>
                    <div className={styles.cardIcon} aria-hidden>
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <h3>{toHeadingCase(factor.title)}</h3>
                    <p>{factor.text}</p>
                    <div className={styles.tags} aria-hidden>
                      {tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.cardFoot}>
                    <span className={styles.cardIndex}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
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
