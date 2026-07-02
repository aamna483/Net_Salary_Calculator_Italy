"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { HOME_IMAGES } from "@/lib/home-images";
import { IRPEF_PAGE_SLUG } from "@/lib/constants";
import styles from "./Hero.module.css";

const QUICK_RAL = ["25000", "30000", "35000", "40000"] as const;

export const HERO_RAL_PREFILL_KEY = "netpay-prefill-ral";

function formatRalDisplay(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("it-IT");
}

export function Hero() {
  const [ralInput, setRalInput] = useState("30000");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = ralInput.replace(/\D/g, "");
    if (digits) {
      sessionStorage.setItem(HERO_RAL_PREFILL_KEY, digits);
    }
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  };

  const setQuickRal = (value: string) => {
    setRalInput(value);
  };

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

          <div className={styles.inputStage}>
            <div className={styles.inputZone}>
            <form className={styles.inputCard} onSubmit={handleSubmit}>
              <label htmlFor="hero-ral" className={styles.inputLabel}>
                Retribuzione annua lorda (RAL)
              </label>

              <div className={styles.inputRow}>
                <span className={styles.currency} aria-hidden>
                  €
                </span>
                <input
                  id="hero-ral"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="es. 30.000"
                  className={styles.ralInput}
                  value={formatRalDisplay(ralInput)}
                  onChange={(event) => setRalInput(event.target.value.replace(/\D/g, ""))}
                />
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.quickAmounts} role="group" aria-label="Importi RAL rapidi">
                  {QUICK_RAL.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`${styles.quickBtn} ${ralInput === amount ? styles.quickBtnActive : ""}`}
                      onClick={() => setQuickRal(amount)}
                    >
                      €{(Number(amount) / 1000).toFixed(0)}k
                    </button>
                  ))}
                </div>

                <div className={styles.footerRight}>
                  <span className={styles.rulesPill}>
                    <span className={styles.rulesDot} aria-hidden />
                    Regole 2026
                  </span>
                  <button type="submit" className={styles.submitBtn}>
                    <span>Calcola netto</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M12 19V5M12 5L6 11M12 5L18 11"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
