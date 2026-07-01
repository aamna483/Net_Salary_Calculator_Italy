"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import grid from "./pageHeroGrid.module.css";
import styles from "./IrpefPageHero.module.css";

export function IrpefPageHero() {
  return (
    <section className={styles.hero}>
      <div className={grid.backdrop} aria-hidden>
        <div className={grid.mesh} />
        <div className={grid.glow} />
        <div className={grid.vignette} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <h1 className={styles.headline}>
            {toHeadingCase("IRPEF (imposta sul reddito in Italia)")} –{" "}
            <span className={styles.headlineAccent}>
              {toHeadingCase("scaglioni e aliquote fiscali in Italia")}
            </span>
          </h1>

          <p className={styles.lead}>
            L&apos;IRPEF è l&apos;imposta nazionale sul reddito delle persone fisiche in Italia,
            che opera secondo un modello di tassazione progressiva. In base a questo sistema,
            diverse porzioni del reddito di un contribuente sono tassate con aliquote diverse a
            seconda dei suoi guadagni. Le persone fisiche residenti in Italia o che percepiscono
            un reddito in Italia sono tenute a versare gli scaglioni IRPEF nelle aliquote previste.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
