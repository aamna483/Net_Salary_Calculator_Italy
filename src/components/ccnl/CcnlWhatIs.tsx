"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { FileText } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_SLUG } from "@/lib/constants";
import styles from "./CcnlWhatIs.module.css";

export function CcnlWhatIs() {
  return (
    <section id="cos-e-ccnl" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <FadeIn className={styles.media}>
            <div className={styles.iconCard} aria-hidden>
              <FileText size={32} strokeWidth={1.5} />
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className={styles.content}>
            <span className="section-label">Definizione</span>
            <Heading level={2}>Che Cos&apos;è il CCNL Commercio ?</Heading>
            <p>
              Il <strong>ccnl commercio</strong>, la CCNL (Convenzione Nazionale di Lavoro),
              è un contratto collettivo nazionale di lavoro tra associazioni di datori di lavoro
              e sindacati per regolamentare i rapporti di lavoro nei settori commerciale e
              terziario in Italia. Stabilisce norme minime giuridicamente vincolanti che i
              datori di lavoro devono rispettare in fase di assunzione e gestione dei
              dipendenti. L&apos;accordo disciplina questioni relative al lavoro,{" "}
              <Link href={HOME_SLUG} className={styles.inlineLink}>
                calcolo stipendio netto
              </Link>
              , come salari minimi, orari di lavoro, norme sugli straordinari, contratti di
              apprendistato e periodi di preavviso per le dimissioni.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
