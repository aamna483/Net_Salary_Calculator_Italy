"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { BUSTA_PAGA_PAGE_SLUG } from "@/lib/constants";
import grid from "./pageHeroGrid.module.css";
import styles from "./TredicesimaPageHero.module.css";

export function TredicesimaPageHero() {
  return (
    <section className={styles.hero}>
      <div className={grid.backdrop} aria-hidden>
        <div className={grid.mesh} />
        <div className={grid.glow} />
        <div className={grid.vignette} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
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
        </FadeIn>
      </div>
    </section>
  );
}
