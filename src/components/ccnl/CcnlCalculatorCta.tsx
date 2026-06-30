"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_SLUG } from "@/lib/constants";
import styles from "./CcnlCalculatorCta.module.css";

export function CcnlCalculatorCta() {
  return (
    <section className={styles.section}>
      <div className="container">
        <FadeIn className={styles.banner}>
          <div className={styles.bannerGlow} aria-hidden />
          <div className={styles.content}>
            <Calculator size={28} aria-hidden />
            <div>
              <Heading level={2}>Da Minimo Tabellare a Stipendio Netto</Heading>
              <p>
                Conosci il tuo livello CCNL e la RAL indicativa? Usa il nostro calcolatore
                per stimare lo <strong>stipendio netto mensile e annuo</strong> con IRPEF,
                INPS, detrazioni e addizionali del 2026.
              </p>
              <Link href={`${HOME_SLUG}#calculator`} className={styles.cta}>
                Calcola il tuo netto
                <ArrowRight size={18} aria-hidden />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
