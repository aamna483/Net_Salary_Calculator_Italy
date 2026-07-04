"use client";

import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import { CCNL_COMMERCIO_PAGE_SLUG } from "@/lib/constants";
import { getExternalReferencesForPath } from "@/lib/external-references";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import {
  CCNL_CAREER_PROGRESSION,
  CCNL_CLASSIFICATION_FACTORS,
  CCNL_LEVEL_DETAIL_2026,
} from "@/lib/ccnl-page-data";
import styles from "./CcnlLevels.module.css";

const externalRefs = getExternalReferencesForPath(CCNL_COMMERCIO_PAGE_SLUG);

function levelBadgeLabel(level: string): string {
  if (/quadro/i.test(level)) return "Q";
  const match = level.match(/(\d+)/);
  return match ? match[1] : "·";
}

function isQuadroLevel(level: string): boolean {
  return /quadro/i.test(level);
}

export function CcnlLevels() {
  return (
    <section id="livelli" className={`section ${styles.section}`}>
      <div className="container">
        <FadeIn className={styles.header}>
          <span className="section-label">Dettaglio livelli</span>
          <Heading level={2}>Livelli CCNL in Commercio 2026: Dettaglio Completo Degli Stipendi (lordi,
            netti e annuali)</Heading>
          <p>
            Ecco una spiegazione dettagliata di tutti i livelli del settore commerciale,
            con i relativi stipendi lordi e mensili in base al numero di ore lavorate. Le
            tabelle e le spiegazioni riportate qui riflettono i criteri che il nostro
            strumento applica al CCNL Commercio. Se vuoi saperne di più sul{" "}
            <a
              href={externalRefs.wikipedia.href}
              className={styles.inlineLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {externalRefs.wikipedia.anchor}
            </a>
            , puoi approfondire con fonti esterne dedicate al settore. Per verificare testi
            ufficiali e aggiornamenti, consulta anche la{" "}
            <a
              href={externalRefs.government.href}
              className={styles.inlineLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {externalRefs.government.anchor}
            </a>{" "}
            pubblicata dall&apos;ente competente.
          </p>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className={styles.tableBlock}>
          <div className={styles.tableWrap}>
            <div className={styles.tableBanner}>
              <Image
                src={CCNL_IMAGES.levels.src}
                alt={CCNL_IMAGES.levels.alt}
                title={CCNL_IMAGES.levels.description}
                fill
                loading="lazy"
                sizes="(max-width: 1180px) 100vw, 1180px"
                className={styles.bannerImage}
              />
              <div className={styles.bannerFade} aria-hidden />
            </div>
            <div className={styles.tableScroll}>
            <table className={styles.detailTable}>
              <thead>
                <tr>
                  <th scope="col">Livello</th>
                  <th scope="col">RAL annuale (€)</th>
                  <th scope="col">Retribuzione base mensile lorda (€)</th>
                  <th scope="col">Salario lordo totale (€)</th>
                  <th scope="col">Stipendio netto mensile (€)</th>
                  <th scope="col">Ore settimanali</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_LEVEL_DETAIL_2026.map((row) => {
                  const quadro = isQuadroLevel(row.level);
                  return (
                  <tr
                    key={row.level}
                    className={quadro ? styles.featuredRow : undefined}
                  >
                    <td className={styles.levelCell}>
                      <span
                        className={`${styles.levelBadge} ${
                          quadro ? styles.levelBadgeTop : ""
                        }`}
                      >
                        {levelBadgeLabel(row.level)}
                      </span>
                      <strong className={styles.levelName}>{row.level}</strong>
                    </td>
                    <td className={styles.amount}>{row.annualRal}</td>
                    <td className={styles.amount}>{row.baseMonthlyGross}</td>
                    <td className={styles.gross}>{row.totalMonthlyGross}</td>
                    <td className={styles.net}>
                      <span className={styles.netPill}>{row.netMonthly}</span>
                    </td>
                    <td className={styles.hours}>{row.weeklyHours}</td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
          <p className={styles.tableNote}>
            <strong>Nota:</strong> gli importi netti sono stime indicative e possono variare in
            base a detrazioni, addizionali e mensilità.
          </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className={`${styles.subBlock} ${styles.subBlockCenter}`}>
          <Heading level={3}>Classificazione Dei Dipendenti</Heading>
          <p>
            I dipendenti coperti dal <strong>ccnl commercio</strong> vengono assegnati ai
            livelli professionali in base a diversi fattori.
          </p>
          <div className={styles.compactTableWrap}>
            <table className={styles.compactTable}>
              <thead>
                <tr>
                  <th>Fattore di identificazione</th>
                  <th>Descrizione</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_CLASSIFICATION_FACTORS.map((row) => (
                  <tr key={row.factor}>
                    <td>
                      <strong>{row.factor}</strong>
                    </td>
                    <td>{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        <div className={styles.infoGrid}>
          <FadeIn delay={0.12} className={styles.infoCard}>
            <Heading level={3}>CCNL Di Secondo Livello In Ambito Commerciale</Heading>
            <p>
              Lo stipendio netto per il livello 2 del CCNL in ambito commerciale è
              commisurato alle competenze dei lavoratori, che in questa fase non sono più
              considerati principianti. Pertanto, lo stipendio netto mensile si aggira tra
              i <strong>1.750 e i 1.800 euro</strong>.
            </p>
          </FadeIn>

          <FadeIn delay={0.14} className={styles.infoCard}>
            <Heading level={3}>5° Livello CCNL Commercio: Stipendio e Inquadramento</Heading>
            <p>
              Il livello 5 comprende persone con carichi di lavoro e responsabilità
              elevati. Di conseguenza, anche i loro stipendi sono alti. Si aggira tra i{" "}
              <strong>1.250 e i 1.300 euro</strong> per i lavoratori senior ed esperti.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.16} className={`${styles.subBlock} ${styles.subBlockCenter}`}>
          <Heading level={3}>Progressione Salariale Tra i Livelli</Heading>
          <p>
            Uno dei principali vantaggi degli <strong>ccnl commercio livello</strong>. Il
            sistema rappresenta un&apos;opportunità di crescita professionale. Con esperienza
            e impegno, i lavoratori possono avanzare di livello e ottenere una retribuzione
            più alta.
          </p>
          <div className={styles.compactTableWrap}>
            <table className={styles.compactTable}>
              <thead>
                <tr>
                  <th>Fattore di progressione di carriera</th>
                  <th>Impatto sullo stipendio</th>
                </tr>
              </thead>
              <tbody>
                {CCNL_CAREER_PROGRESSION.map((row) => (
                  <tr key={row.factor}>
                    <td>
                      <strong>{row.factor}</strong>
                    </td>
                    <td>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
