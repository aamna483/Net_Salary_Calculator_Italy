import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_IMAGES } from "@/lib/home-images";
import { IRPEF_PAGE_SLUG } from "@/lib/constants";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackdrop}>
        <div className={styles.heroMediaPanel}>
          <Image
            className={styles.heroImage}
            src={HOME_IMAGES.hero.src}
            alt={HOME_IMAGES.hero.alt}
            title={HOME_IMAGES.hero.description}
            fill
            priority
            sizes="100vw"
            quality={65}
          />
          <div className={styles.heroOverlayBase} />
          <div className={styles.heroOverlayVignette} />
        </div>
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <div className={styles.heroIntro}>
            <h1 className={styles.headline}>
              <span className={styles.headlineLine}>
                {toHeadingCase("Calcolo ")}{" "}
                <span className={styles.headlineKeyword}>
                  {toHeadingCase("stipendio netto")}
                </span>{" "}
                {toHeadingCase("in Italia 2026: netto dopo le tasse")}
              </span>
              <span className={styles.headlineLine}>
                {toHeadingCase("calcola il tuo stipendio netto")}
              </span>
            </h1>

            <div className={styles.heroCopy}>
              <p>
                Il calcolo stipendio netto aiuta i dipendenti, chi cerca lavoro e i lavoratori
                del settore pubblico a valutare le offerte di lavoro e a stimare la loro
                retribuzione netta dopo le tasse. Se vuoi calcolare lo stipendio netto, lo
                stipendio da lordo a netto e altre conversioni simili, questo strumento fornisce
                risultati accurati basati sulle normative fiscali italiane vigenti. Inserendo il
                tuo stipendio lordo o il tuo reddito annuo, puoi calcolare il tuo reddito netto
                mensile e annuo stimato. Il calcolatore tiene conto di fattori chiave come la
                tassazione IRPEF, i contributi INPS, le detrazioni a carico del dipendente e altri
                elementi che influenzano l&apos;importo finale accreditato sul tuo conto bancario.
                Applica inoltre le aliquote fiscali{" "}
                <Link href={IRPEF_PAGE_SLUG} className={styles.inlineLink}>
                  scaglioni irpef
                </Link>{" "}
                del 2026, dal 23% al 43%, per mostrare esattamente quante tasse si pagano per
                ogni livello di reddito.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
