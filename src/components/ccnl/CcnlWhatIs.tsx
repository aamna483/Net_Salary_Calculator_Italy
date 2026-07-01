"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { SectionMediaLayout } from "@/components/ui/SectionMediaLayout";
import { HOME_SLUG } from "@/lib/constants";
import { CCNL_IMAGES } from "@/lib/ccnl-images";
import styles from "./CcnlWhatIs.module.css";

export function CcnlWhatIs() {
  return (
    <section id="cos-e-ccnl" className={`section ${styles.section}`}>
      <div className="container">
        <SectionMediaLayout
          image={CCNL_IMAGES.whatIs}
          alt="Contratto collettivo nazionale di lavoro commercio e terziario"
          variant="split-left"
          className={styles.splitLayout}
          frameClassName={styles.visualFrame}
          imageClassName={styles.visualImage}
        >
          <div className={styles.content}>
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
          </div>
        </SectionMediaLayout>
      </div>
    </section>
  );
}
