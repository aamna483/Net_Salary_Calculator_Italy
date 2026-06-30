"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { Heading } from "@/components/ui/Heading";
import { HOME_SLUG } from "@/lib/constants";
import { CCNL_HERO_STATS } from "@/lib/ccnl-page-data";
import styles from "./CcnlPageHero.module.css";

const ANCHORS = [
  { href: "#cos-e-ccnl", label: "Cos'è il CCNL" },
  { href: "#tabelle-retributive", label: "Tabelle" },
  { href: "#livelli", label: "Livelli" },
  { href: "#ccnl-metalmeccanico", label: "Metalmeccanico" },
  { href: "#welfare-metalmeccanico", label: "Welfare" },
  { href: "#retribuzione-edr-contingenza", label: "EDR" },
  { href: "#tredicesima-quattordicesima", label: "13ª / 14ª" },
  { href: "#apprendistato", label: "Apprendistato" },
  { href: "#confronto-ccnl", label: "Confronto" },
  { href: "#benefit", label: "Benefit" },
  { href: "#faq", label: "FAQ" },
] as const;

export function CcnlPageHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden>
        <div className={styles.heroGlow} />
      </div>

      <div className="container">
        <FadeIn direction="none" className={styles.inner}>
          <span className={styles.yearBadge}>Guida CCNL 2026</span>
          <Heading level={1} className={styles.headline}>
            Tabelle Retributive, Livelli e Stipendi Del Contratto Collettivo di Lavoro (CCNL)
          </Heading>

          <div className={styles.copy}>
            <p>
              Uno dei contratti di lavoro più importanti in Italia è il{" "}
              <strong>ccnl commercio</strong> che regola i diritti, gli stipendi e le
              condizioni di lavoro di milioni di dipendenti nei settori del commercio al
              dettaglio, all&apos;ingrosso, della distribuzione e dei servizi. È anche noto
              come Contratto Collettivo Nazionale di Lavoro per il Commercio e le Attività
              Terziarie. Stabilisce le norme minime che i datori di lavoro devono rispettare
              in materia di retribuzione, orario di lavoro e contratti.
            </p>
            <p>
              Il quadro fornisce indicazioni dettagliate su ccnl commercio, classificazioni
              dei dipendenti, aumenti contrattuali, apprendistati e procedure di cessazione
              del rapporto di lavoro. Serve anche come punto di riferimento per il confronto
              con altri accordi collettivi, tra cui il cooperativa sociale ccnl. I contratti
              che riguardano il settore manifatturiero, come quelli che determinano un
              contratto metalmeccanico livello
            </p>
          </div>

          <div className={styles.statRow}>
            {CCNL_HERO_STATS.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statSub}>{stat.sub}</span>
              </div>
            ))}
          </div>

          <div className={styles.actions}>
            <Link href="#tabelle-retributive" className={styles.primaryBtn}>
              Vedi tabelle retributive
              <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href={HOME_SLUG} className={styles.secondaryBtn}>
              Calcola stipendio netto
            </Link>
          </div>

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
