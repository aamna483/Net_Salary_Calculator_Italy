"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { BUSTA_PAGA_PAGE_SLUG, HOME_SLUG } from "@/lib/constants";
import { TREDICESIMA_HERO_STATS } from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaPageHero.module.css";

export function TredicesimaPageHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden>
        <div className={styles.heroGlow} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <span className={styles.yearBadge}>Guida aggiornata 2026</span>
          <Heading level={1} className={styles.headline}>Cos&apos;è La Tredicesima?</Heading>

          <div className={styles.copy}>
            <p>
              La tredicesima mensilità è un pagamento mensile aggiuntivo che i dipendenti
              ricevono alla fine dell&apos;anno. Questo pagamento extra è pari a 1/12 dello
              stipendio annuo base dei dipendenti. Viene spesso indicato come gratifica natalizia
              durante il periodo delle festività. Solitamente, la tredicesima mensilità è
              indicata nella{" "}
              <Link href={BUSTA_PAGA_PAGE_SLUG} className={styles.inlineLink}>
                busta paga
              </Link>
              , nella sezione relativa a bonus, bonus annuale o
              compensi aggiuntivi.
            </p>
            <p>
              A differenza dei normali salari mensili, la tredicesima mensilità si differenzia
              dagli altri incentivi che un dipendente riceve. In alcuni paesi, i datori di
              lavoro sono tenuti a pagare la tredicesima mensilità ai propri dipendenti. In
              questo modo, i dipendenti maturano una parte della tredicesima per ogni mese
              lavorato, il che significa che l&apos;importo finale dipende dal periodo di
              impiego e dalla retribuzione lorda del dipendente.
            </p>
          </div>

          <div className={styles.statRow}>
            {TREDICESIMA_HERO_STATS.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statSub}>{stat.sub}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="#diritto-tredicesima" className={styles.primaryBtn}>
              Chi ha diritto
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href={`${HOME_SLUG}#calculator`} className={styles.secondaryBtn}>
              Calcola stipendio netto
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
