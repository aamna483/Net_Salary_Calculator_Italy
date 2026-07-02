"use client";

import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import type { CSSProperties } from "react";
import { Coins, PiggyBank, TrendingUp } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlSalaryComponents.module.css";

const COMPONENTS = [
  {
    icon: Coins,
    title: "Retribuzione base:",
    text: 'Viene anche chiamato "salario minimo", in quanto rappresenta l\'importo più basso stabilito dal Contratto Collettivo Nazionale di Lavoro (CCNL). Non può essere inferiore a quello standard. Si tratta di un salario minimo contrattuale e viene aggiornato a ogni rinnovo di contratto.',
    accent: "#0e9f6e",
  },
  {
    icon: TrendingUp,
    title: "EDR (Elemento Distinto Della Remunerazione):",
    text: "Nella retribuzione mensile è inclusa una componente fissa di compensazione pari a 10,33 euro al mese. Introdotta nel 1992, tale componente è applicata a tutti i dipendenti nella stessa misura.",
    accent: "#0b7a5e",
  },
  {
    icon: PiggyBank,
    title: "Indennità Per Imprevisti (o Indennità Di Costo Della Vita):",
    text: 'Si tratta di una componente salariale storica legata all\'inflazione che adegua automaticamente gli stipendi in caso di inflazione. L\'importo rimane "fisso" o "congelato" durante il periodo di inflazione e viene aggiunto alla retribuzione base al termine di tale periodo.',
    accent: "#096b52",
  },
] as const satisfies ReadonlyArray<{
  icon: typeof Coins;
  title: string;
  text: string;
  accent: string;
}>;

export function CcnlSalaryComponents() {
  return (
    <section id="retribuzione-edr-contingenza" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn direction="none" className={styles.leftColumn}>
            <div className={styles.header}>
              <span className="section-label">Componenti retributive</span>
              <Heading level={2}>Retribuzione Base, EDR e Contingenza</Heading>
              <p>
                Diversi fattori contribuiscono al calcolo dello stipendio lordo. Conoscendo questi
                elementi, è possibile valutare se la retribuzione percepita è corretta o meno.
              </p>
            </div>

            <div className={styles.mediaFrame}>
              <Image
                src={CCNL_IMAGES.salaryComponents.src}
                alt={CCNL_IMAGES.salaryComponents.alt}
                title={CCNL_IMAGES.salaryComponents.description}
                fill
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 44vw"
                className={styles.mediaImage}
              />
            </div>
          </FadeIn>

          <div className={styles.grid}>
            {COMPONENTS.map((item, i) => (
              <FadeIn key={item.title} delay={0.07 * i} className={styles.gridItem}>
                <article
                  className={styles.card}
                  style={{ "--card-accent": item.accent } as CSSProperties}
                >
                  <div className={styles.icon} aria-hidden>
                    <item.icon size={24} strokeWidth={1.75} />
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
