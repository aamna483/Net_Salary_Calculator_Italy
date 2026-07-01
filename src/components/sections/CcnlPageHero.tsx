"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import grid from "./pageHeroGrid.module.css";
import styles from "./CcnlPageHero.module.css";

export function CcnlPageHero() {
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
            Tabelle Retributive, Livelli e Stipendi Del Contratto Collettivo di Lavoro (CCNL)
          </Heading>

          <div className={styles.copy}>
            <p>
              Uno dei contratti di lavoro più importanti in Italia è il{" "}
              <strong>ccnl commercio</strong> che regola i diritti, gli stipendi e le
              condizioni di lavoro di milioni di dipendenti nei settori del commercio al
              dettaglio, all&apos;ingrosso, della distribuzione e dei servizi. È anche noto
              come Contratto Collettivo Nazionale di Lavoro per il Commercio e le Attività
              Terziarie. Stabilisce le norme minime che i datori di lavoro devono rispettare
              in materia di retribuzione, orario di lavoro e contratti.
            </p>
            <p>
              Il quadro fornisce indicazioni dettagliate su ccnl commercio, classificazioni
              dei dipendenti, aumenti contrattuali, apprendistati e procedure di cessazione
              del rapporto di lavoro. Serve anche come punto di riferimento per il confronto
              con altri accordi collettivi, tra cui il cooperativa sociale ccnl. I contratti
              che riguardano il settore manifatturiero, come quelli che determinano un
              contratto metalmeccanico livello
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
