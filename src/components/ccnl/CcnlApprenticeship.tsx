"use client";

import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { Briefcase, FileText, GraduationCap, LogOut } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlApprenticeship.module.css";

const TOPICS = [
  {
    icon: GraduationCap,
    title: "Regolamento sull'apprendistato CCNL in Ambito Commerciale",
    text: "Il Contratto Collettivo di Lavoro consente alle aziende di assumere lavoratori tramite contratti di apprendistato finalizzati alla formazione e allo sviluppo professionale.",
  },
  {
    icon: Briefcase,
    title: "Stipendio e Contributi Dell'Apprendistato",
    text: "I contributi previdenziali sono ridotti rispetto a quelli previsti per un impiego standard, compreso il contributo INPS per gli apprendisti, pari al 5,84%, comunemente citato.",
  },
  {
    icon: FileText,
    title: "Preavviso CCNL Commercio",
    text: "I periodi di preavviso previsti dal Contratto Collettivo di Lavoro dipendono dal livello di inquadramento del dipendente e dall'anzianità di servizio.",
  },
  {
    icon: LogOut,
    title: "Requisiti Per La Comunicazione Di Licenziamento",
    text: "In caso di cessazione del rapporto di lavoro, i datori di lavoro devono rispettare le norme relative al preavviso stabilite dal CCNL e le leggi sul lavoro applicabili.",
  },
] as const;

export function CcnlApprenticeship() {
  return (
    <section id="apprendistato" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn direction="none" className={styles.leftColumn}>
            <div className={styles.header}>
              <span className="section-label">Contratti di lavoro</span>
              <Heading level={2}>Contratti di Apprendistato e Di Lavoro</Heading>
              <p>
                Il programma di apprendistato del Commerce CCNL consente alle aziende di assumere
                giovani lavoratori offrendo loro al contempo un percorso di sviluppo professionale
                strutturato. Gli apprendisti ricevono aumenti salariali progressivi, sono soggetti
                a obblighi di formazione formale e godono delle stesse tutele fondamentali
                previste per gli altri dipendenti.
              </p>
            </div>

            <div className={styles.mediaFrame}>
              <Image
                src={CCNL_IMAGES.apprenticeship.src}
                alt={CCNL_IMAGES.apprenticeship.alt}
                title={CCNL_IMAGES.apprenticeship.description}
                fill
                loading="lazy"
                sizes="(max-width: 900px) 100vw, 44vw"
                className={styles.mediaImage}
              />
            </div>
          </FadeIn>

          <div className={styles.topicGrid}>
            {TOPICS.map((topic, i) => (
              <FadeIn key={topic.title} delay={0.06 * i}>
                <article className={styles.topicCard}>
                  <div className={styles.topicIcon} aria-hidden>
                    <topic.icon size={22} strokeWidth={1.75} />
                  </div>
                  <h3>{topic.title}</h3>
                  <p>{topic.text}</p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
