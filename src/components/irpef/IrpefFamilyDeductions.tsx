"use client";

import { Baby, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import { IrpefSectionSplit } from "./IrpefSectionSplit";
import pageStyles from "./irpef-page.module.css";
import styles from "./IrpefFamilyDeductions.module.css";

const DEDUCTIONS = [
  {
    icon: Baby,
    title: "Detrazioni Per Figli a Carico:",
    text: "Esistono regole definite per tutte le fasce d'età. Per i figli di età inferiore ai 18 anni, i genitori possono ricevere un assegno familiare mensile (Assegno Unico) dallo Stato in sostituzione di una detrazione fiscale. Per i figli di età compresa tra i 21 e i 30 anni, è prevista una detrazione fiscale fino a 950 euro all'anno. Questa tariffa è applicabile anche se il tuo reddito minimo è di 2.840 € all'anno.",
  },
  {
    icon: Users,
    title: "Altri Familiari a Carico",
    text: "Se i tuoi genitori o i tuoi nonni vivono con te e hai un reddito molto basso, hai diritto a una detrazione fiscale di 750 euro all'anno. Prima del 2025, questo sconto si estendeva anche ad altri parenti. Ora, invece, vengono conteggiati solo genitori e nonni.",
  },
] as const;

export function IrpefFamilyDeductions() {
  return (
    <section
      id="detrazioni-familiari"
      className={`section ${styles.section} ${pageStyles.sectionPattern}`}
    >
      <div className="container">
        <IrpefSectionHeader
          label="Detrazioni 2025"
          title="Detrazioni Per Familiari a Carico (2025)"
          description="Nel caso dei familiari, esistono due tipi di detrazioni:"
        />

        <IrpefSectionSplit
          image={IRPEF_IMAGES.family}
          alt="Detrazioni per familiari a carico"
          imagePosition="left"
        >
          <div className={styles.stack}>
            {DEDUCTIONS.map((item, i) => (
              <FadeIn key={item.title} delay={0.08 * i}>
                <article className={`${pageStyles.contentPanel} ${styles.block}`}>
                  <div className={styles.blockHead}>
                    <div className={styles.blockIcon} aria-hidden>
                      <item.icon size={22} strokeWidth={2} />
                    </div>
                    <h3 className={styles.blockTitle}>{toHeadingCase(item.title)}</h3>
                  </div>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </IrpefSectionSplit>
      </div>
    </section>
  );
}
