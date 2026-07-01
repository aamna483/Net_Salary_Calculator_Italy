"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { HOME_SLUG } from "@/lib/constants";
import grid from "./pageHeroGrid.module.css";
import styles from "./BustaPagaPageHero.module.css";

export function BustaPagaPageHero() {
  return (
    <section className={styles.hero}>
      <div className={grid.backdrop} aria-hidden>
        <div className={grid.mesh} />
        <div className={grid.glow} />
        <div className={grid.vignette} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <Heading level={1} className={styles.headline}>
            Come Leggere Busta Paga: Comprendere Stipendio, Detrazioni E Codici Fiscali
          </Heading>

          <div className={styles.copy}>
            <p>
              Comprendere la propria busta paga aiuta a verificare lo stipendio, controllare le
              detrazioni fiscali e assicurarsi che il datore di lavoro abbia pagato
              correttamente. I datori di lavoro forniscono le buste paga affinché i dipendenti
              possano verificare che il loro stipendio sia stato calcolato con precisione. Se
              il tuo datore di lavoro ti{" "}
              <Link href={`${HOME_SLUG}#calculator`} className={styles.inlineLink}>
                calcola la tredicesima
              </Link>
              , questa potrebbe apparire sulla
              tua busta paga come bonus, pagamento aggiuntivo o retribuzione annuale, a seconda
              delle prassi locali in materia di retribuzioni.
            </p>
            <p>
              Una busta paga tipica contiene informazioni su stipendio, tasse, contributi
              previdenziali, bonus e altre detrazioni. Il datore di lavoro dovrebbe fornire
              tutte le informazioni necessarie che un dipendente deve conoscere in merito alla
              propria retribuzione. Oggi, la maggior parte dei datori di lavoro fornisce buste
              paga digitali che i dipendenti possono consultare e scaricare tramite software di
              gestione paghe o portali self-service per i dipendenti. Ma per comprenderla, è
              necessario anche saper leggere una busta paga.
            </p>
            <p>
              Questa guida illustra le sezioni più comuni presenti nella maggior parte delle
              buste paga. Poiché le normative in materia di retribuzione variano da paese a
              paese, alcune detrazioni e voci fiscali possono differire a seconda del datore di
              lavoro e delle leggi fiscali locali.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
