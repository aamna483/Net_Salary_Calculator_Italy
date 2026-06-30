"use client";

import { Baby, Users } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IrpefSectionHeader } from "./IrpefSectionHeader";
import styles from "./IrpefFamilyDeductions.module.css";

const DEDUCTIONS = [
  {
    icon: Baby,
    title: "Detrazioni Per Figli a Carico:",
    amount: "Fino a € 950/anno",
    text: "Per i figli sotto i 18 anni si percepisce l'Assegno Unico mensile. Tra i 21 e i 30 anni è prevista una detrazione fiscale fino a 950 euro all'anno, anche con reddito minimo di 2.840 €.",
  },
  {
    icon: Users,
    title: "Altri Familiari a Carico",
    amount: "€ 750/anno",
    text: "Genitori o nonni conviventi a carico con reddito basso: detrazione di 750 euro all'anno. Dal 2025 non sono più inclusi altri parenti oltre a genitori e nonni.",
  },
] as const;

export function IrpefFamilyDeductions() {
  return (
    <section id="detrazioni-familiari" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.content}>
            <IrpefSectionHeader
              label="Detrazioni 2025"
              title="Detrazioni Per Familiari a Carico (2025)"
              description="Le detrazioni per familiari a carico riducono l'IRPEF lorda calcolata sugli scaglioni. Per il lavoro dipendente si sommano alle detrazioni di lavoro, al cuneo fiscale e ad altre agevolazioni del 2026."
              align="left"
            />
            <div className={styles.bonusBox}>
              <p>
                L&apos;IRPEF lorda può essere ridotta dalle{" "}
                <strong>detrazioni per lavoro dipendente</strong> (art. 13 TUIR), dal{" "}
                <strong>cuneo fiscale</strong> e dal <strong>bonus IRPEF da € 100</strong> per
                redditi entro determinate soglie.
              </p>
            </div>
          </div>

          <div className={styles.cards}>
            {DEDUCTIONS.map((item, i) => (
              <FadeIn key={item.title} delay={0.08 * i}>
                <article className={styles.card}>
                  <div className={styles.cardTop}>
                    <div className={styles.cardIcon} aria-hidden>
                      <item.icon size={22} strokeWidth={2} />
                    </div>
                    <span className={styles.amount}>{item.amount}</span>
                  </div>
                  <h3>{toHeadingCase(item.title)}</h3>
                  <p>{item.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
