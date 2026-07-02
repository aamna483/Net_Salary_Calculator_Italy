"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { IRPEF_NON_RESIDENT_INCOME } from "@/lib/irpef-page-data";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefResidency.module.css";

export function IrpefNonResidents() {
  return (
    <section
      id="non-residenza-fiscale"
      className={`section ${styles.section} ${styles.sectionAlt} ${pageStyles.sectionPattern}`}
    >
      <div className="container">
        <IrpefSectionHeader
          label="Non residenti"
          title="Chi è Considerato Non Residente Ai Fini Fiscali? Criteri e Obblighi Fiscali 2026"
          description="Individui che non risiedono in Italia ma percepiscono redditi da fonte italiana: obblighi fiscali e categorie di reddito imponibile nel territorio."
        />

        <div className={`${styles.layout} ${styles.layoutReverse}`}>
          <FadeIn delay={0.08} className={styles.content}>
            <article
              className={`${pageStyles.contentPanel} ${pageStyles.contentPanelAlt} ${pageStyles.proseBlock}`}
            >
              <p>
                Si tratta di individui che non risiedono in Italia ma hanno flussi di reddito in
                Italia e generano reddito attraverso di essi. In questo modo, diventano responsabili
                del pagamento delle tasse.
              </p>
              <p>
                Una persona che non soddisfa i criteri di residenza fiscale italiana durante
                l&apos;anno fiscale è considerata non residente ai fini fiscali italiani. Ecco alcuni
                esempi di redditi di fonte italiana tassabili per queste persone:
              </p>
              <ul className={`${pageStyles.checkList} ${pageStyles.checkListAlt}`}>
                {IRPEF_NON_RESIDENT_INCOME.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={pageStyles.note}>
                Solo i redditi generati in Italia sono soggetti a tassazione, mentre quelli percepiti
                al di fuori dell&apos;Italia non lo sono. La tassazione si limita infatti alla parte
                di reddito connessa all&apos;Italia.
              </p>
            </article>
          </FadeIn>

          <FadeIn direction="none" className={styles.visual}>
            <div className={styles.visualFrame}>
              <Image
                src={IRPEF_IMAGES.nonResidents.src}
                alt={IRPEF_IMAGES.nonResidents.alt}
                title={IRPEF_IMAGES.nonResidents.description}
                fill
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 400px"
                className={styles.visualImage}
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
