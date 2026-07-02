"use client";

import { Heading } from "@/components/ui/Heading";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_IMAGES } from "@/lib/home-images";
import styles from "./NetSalaryImportance.module.css";

export function NetSalaryImportance() {
  const image = HOME_IMAGES.netImportance;

  return (
    <section id="perche-calcolare-stipendio-netto" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.media}>
            <div className={styles.mediaFrame}>
              <Image
                src={image.src}
                alt={image.alt}
                title={image.description}
                fill
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 520px"
                className={styles.mediaImage}
              />
              <div className={styles.mediaOverlay} aria-hidden />
            </div>
          </div>

          <FadeIn delay={0.08} className={styles.content}>
            <span className="section-label">Pianificazione</span>
            <Heading level={2}>Perché è Importante Calcolare il Proprio Stipendio Netto Mensile?</Heading>
            <p>
              Un calcolo preciso dello stipendio netto può aiutarti a scegliere l&apos;offerta di
              lavoro migliore, gestire tutte le tue finanze in modo efficiente e comprendere
              l&apos;impatto delle tasse sul tuo stipendio lordo. Puoi anche pianificare le spese
              mensili e pensare al risparmio. In base a ciò, puoi creare un budget adeguato.
              Quindi, questo calcolo dello stipendio ti è di grande aiuto e offre numerosi
              vantaggi.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
