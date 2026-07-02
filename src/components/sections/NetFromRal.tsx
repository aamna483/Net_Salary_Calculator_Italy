"use client";



import { Heading } from "@/components/ui/Heading";

import Image from "next/image";

import { FadeIn } from "@/components/ui/FadeIn";

import { HOME_IMAGES } from "@/lib/home-images";

import styles from "./NetFromRal.module.css";



export function NetFromRal() {

  const image = HOME_IMAGES.ralConversion;



  return (

    <section id="net-from-ral" className={`section ${styles.section}`}>

      <div className="container">

        <div className={styles.layout}>

          <FadeIn className={styles.content}>

            <span className="section-label">Conversione RAL</span>

            <Heading level={2}>Calcola Lo Stipendio Netto Da RAL</Heading>

            <div className={styles.copy}>

              <p>

                Molti lavori in Italia sono presentati come annuali RAL, il che rende

                importante comprendere la relazione tra il reddito annuo lordo e la

                retribuzione netta mensile.

              </p>

              <p>

                Per calcolare lo stipendio netto da RAL, il reddito lordo annuo viene

                innanzitutto convertito in reddito imponibile. Successivamente, vengono

                applicate le imposte, i contributi previdenziali e le ritenute a carico del

                dipendente per calcolare l&apos;importo netto stimato.

              </p>

            </div>

          </FadeIn>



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

        </div>

      </div>

    </section>

  );

}

