"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Sun } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { HOME_SLUG } from "@/lib/constants";
import {
  QUATTORDICESIMA_EXAMPLE,
  QUATTORDICESIMA_FORMULA,
  QUATTORDICESIMA_PAYMENT_NOTES,
  QUATTORDICESIMA_SECTORS,
} from "@/lib/tredicesima-page-data";
import styles from "./TredicesimaQuattordicesima.module.css";

export function TredicesimaQuattordicesima() {
  return (
    <section id="quattordicesima" className={styles.section}>
      <div className="container">
        <FadeIn className={styles.block}>
          <span className="section-label">14ª mensilità</span>
          <Heading level={2}>Qual è il Quattordicesima Calcolo?</Heading>
          <p>
            La quattordicesima mensilità si tratta di un pagamento annuale aggiuntivo
            concesso ai dipendenti in base a specifici contratti collettivi di lavoro
            (CCNL). Come la tredicesima, viene corrisposta alla fine di ogni anno ed è
            diversa dalla normale retribuzione mensile. L&apos;importo dipende da fattori
            quali il livello salariale, i mesi lavorati e il contratto di lavoro
            applicabile.
          </p>
          <div className={styles.callout}>
            <Sun size={22} strokeWidth={1.75} aria-hidden />
            <div>
              <Heading level={3}>Il 14° mese</Heading>
              <p>
                Lo stipendio viene talvolta chiamato bonus estivo, poiché in genere viene
                pagato a giugno o luglio per contribuire alle spese estive ed è percepito
                dai dipendenti che lavorano solitamente nei settori alimentare e terziario.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className={styles.stripAlt}>
        <div className="container">
          <div id="quattordicesima-chi-riceve">
            <FadeIn delay={0.06} className={styles.block}>
            <Heading level={2}>Chi Può Ricevere La Quattordicesima?</Heading>
            <p>
              I criteri per la quattordicesima mensilità dipendono dal settore in cui il
              dipendente lavora. I dipendenti del settore pubblico non hanno diritto a
              questa indennità, mentre i dipendenti del settore alimentare e commerciale sì.
              I lavoratori che lavorano nei seguenti settori hanno diritto a ricevere la
              quattordicesima mensilità:
            </p>
            <ul className={styles.sectorList}>
              {QUATTORDICESIMA_SECTORS.map((sector) => (
                <li key={sector}>
                  <CheckCircle2 size={18} strokeWidth={2} aria-hidden />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
            <div className={styles.subBlock}>
              <Heading level={3}>Pensionati</Heading>
              <p>
                Alcuni pensionati potrebbero inoltre avere diritto a un quattordicesimo
                pagamento in base a specifici contributi previdenziali. Per i beneficiari di
                pensione, l&apos;ammissibilità può dipendere dai requisiti di età e dalle
                normative applicabili, inclusi il limite reddito quattordicesima 2025 e i
                regolamenti nazionali pertinenti. L&apos;importo e i criteri di ammissibilità
                possono quindi variare significativamente tra i settori, rendendo importante
                rivedere le norme pertinenti alla quattordicesima nei rispettivi CCNL
                (Contratto Collettivo Nazionale di Lavoro). Oltre alla 14ª, i pensionati
                ricevono anche una tredicesima tramite INPS a dicembre.
              </p>
            </div>
          </FadeIn>
          </div>
        </div>
      </div>

      <div className="container">
        <div id="quattordicesima-calcolo">
          <FadeIn delay={0.1} className={styles.block}>
          <Heading level={2}>Come Viene Calcolata la Quattordicesima?</Heading>
          <p>
            Il quattordicesimo calcolo si basa generalmente sullo stipendio mensile lordo
            del dipendente e sul numero di mesi in cui il dipendente ha lavorato. Una
            formula comunemente utilizzata per il calcolo della quattordicesima mensilità
            è la seguente:
          </p>
          <div className={styles.formulaCard}>
            <span className={styles.formulaLabel}>{QUATTORDICESIMA_FORMULA.label}</span>
            <span className={styles.formulaEquals} aria-hidden>
              =
            </span>
            <span className={styles.formulaExpression}>
              {QUATTORDICESIMA_FORMULA.expression}
            </span>
          </div>
          <p>
            I dipendenti che lavorano per l&apos;intero periodo di maturazione hanno
            generalmente diritto a un importo pari a circa una mensilità di stipendio
            lordo. Chi inizia o termina un rapporto di lavoro durante l&apos;anno riceve
            un importo proporzionale ai mesi lavorati.
          </p>

          <div className={styles.exampleCard}>
            <Heading level={3}>Esempio</Heading>
            <p>{QUATTORDICESIMA_EXAMPLE.scenario}</p>
            <div className={styles.calcBlock}>
              <span className={styles.calcLabel}>Calcolo</span>
              <p className={styles.calcFormula}>
                {QUATTORDICESIMA_EXAMPLE.calculation} ={" "}
                <strong>{QUATTORDICESIMA_EXAMPLE.result}</strong>
              </p>
            </div>
            <p>{QUATTORDICESIMA_EXAMPLE.outcome}</p>
          </div>

          <div className={styles.cta}>
            <Calculator size={22} aria-hidden />
            <div>
              <p>
                Per stimare l&apos;importo finale dopo le detrazioni, i dipendenti spesso
                utilizzano un calcolo quattordicesima netta o una simulazione calcolo
                quattordicesima. Puoi anche utilizzare lo strumento di conversione per
                questo calcolo, poiché fornisce risultati corretti in base ai dati inseriti.
              </p>
              <Link href={`${HOME_SLUG}#calculator`} className={styles.ctaBtn}>
                Calcola quattordicesima netta
                <ArrowRight size={18} aria-hidden />
              </Link>
            </div>
          </div>
        </FadeIn>
        </div>
      </div>

      <div className={styles.stripAlt}>
        <div className="container">
          <div id="quattordicesima-pagamento">
            <FadeIn delay={0.14} className={styles.block}>
            <Heading level={2}>Quando Viene Pagato</Heading>
            <p>
              La quattordicesima viene generalmente pagata il 14 giugno o il 14 luglio. La
              data esatta del pagamento dipende dal contratto collettivo di lavoro e dalle
              prassi del datore di lavoro. Di seguito vengono illustrati alcuni casi in cui i
              dipendenti vengono pagati.
            </p>
            <ul className={styles.paymentList}>
              {QUATTORDICESIMA_PAYMENT_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <p>
              Le date di pagamento variano a seconda del reparto; i dipendenti sono invitati
              a consultare il proprio contratto di lavoro o il contratto collettivo per
              determinare la data o i criteri esatti applicabili al loro caso.
            </p>
            <p className={styles.closing}>
              Lo scopo principale della quattordicesima è quello di fornire un sostegno
              finanziario aggiuntivo durante il periodo estivo e rappresenta una componente
              importante della retribuzione annua dei dipendenti nei rispettivi settori in
              cui lavorano.
            </p>
          </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
