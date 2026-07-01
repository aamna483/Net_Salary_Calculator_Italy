"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { toHeadingCase } from "@/lib/heading-case";
import { IRPEF_IMAGES } from "@/lib/irpef-images";
import styles from "./IrpefPageHero.module.css";

const ANCHORS = [
  { href: "#residenza-fiscale", label: "Residenti" },
  { href: "#non-residenza-fiscale", label: "Non residenti" },
  { href: "#scaglioni-2026", label: "Scaglioni 2026" },
  { href: "#scaglioni-2025", label: "Scaglioni 2025" },
  { href: "#scaglioni-2024", label: "Scaglioni 2024" },
  { href: "#storico-irpef", label: "Storico" },
  { href: "#come-calcolare", label: "Come calcolare" },
  { href: "#detrazioni-familiari", label: "Detrazioni" },
  { href: "#tipologie-tasse", label: "Tipologie tasse" },
  { href: "#faq", label: "FAQ" },
] as const;

export function IrpefPageHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden>
        <div className={styles.heroArt}>
          <Image
            className={styles.heroImage}
            src={IRPEF_IMAGES.hero}
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <div className={styles.heroGradient} />
          <div className={styles.heroOverlay} />
        </div>
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <h1 className={styles.headline}>
            {toHeadingCase("IRPEF (imposta sul reddito in Italia)")} –{" "}
            <span className={styles.headlineAccent}>
              {toHeadingCase("scaglioni e aliquote fiscali in Italia")}
            </span>
          </h1>

          <p className={styles.lead}>
            L&apos;IRPEF è l&apos;imposta nazionale sul reddito delle persone fisiche in Italia,
            che opera secondo un modello di tassazione progressiva. In base a questo sistema,
            diverse porzioni del reddito di un contribuente sono tassate con aliquote diverse a
            seconda dei suoi guadagni. Le persone fisiche residenti in Italia o che percepiscono
            un reddito in Italia sono tenute a versare gli scaglioni IRPEF nelle aliquote previste.
          </p>

          <nav className={styles.anchorNav} aria-label="Sezioni della pagina">
            {ANCHORS.map((link) => (
              <Link key={link.href} href={link.href} className={styles.anchorLink}>
                {link.label}
              </Link>
            ))}
          </nav>
        </FadeIn>
      </div>
    </section>
  );
}
