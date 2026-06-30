import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import styles from "./Autore.module.css";

export const metadata: Metadata = {
  title: "Autore",
  description:
    "Scopri chi cura i contenuti editoriali di Calcolo Stipendio: guide, articoli e aggiornamenti sul calcolo dello stipendio netto in Italia.",
};

export default function AutorePage() {
  return (
    <LegalLayout>
      <div className={styles.profile}>
        <div className={styles.avatarWrap}>
          <Image
            src="/images/author-giulia-fontanelli.png"
            alt="Ritratto di Giulia Fontanelli"
            width={200}
            height={200}
            className={styles.avatar}
            priority
          />
        </div>
        <div>
          <p className={styles.role}>Autrice e curatrice dei contenuti</p>
          <Heading level={1}>Giulia Fontanelli</Heading>
        </div>
      </div>

      <p>
        Giulia Fontanelli è la responsabile editoriale di Calcolo Stipendio. Da
        oltre dieci anni si occupa di divulgazione in materia di retribuzione,
        fiscalità del lavoro dipendente e normativa contributiva italiana, con
        l&apos;obiettivo di rendere comprensibili argomenti spesso percepiti come
        complessi.
      </p>

      <Heading level={2}>Il Suo Lavoro Sul Sito</Heading>
      <p>
        Su questo portale Giulia coordina la redazione di guide pratiche, glossari
        e approfondimenti su IRPEF, contributi INPS, busta paga e calcolo dello
        stipendio netto. Verifica le fonti ufficiali, aggiorna i contenuti alle
        novità normative e cura un linguaggio chiaro pensato per chi cerca risposte
        concrete senza tecnicismi superflui.
      </p>

      <Heading level={2}>Formazione E Approccio</Heading>
      <p>
        Laureata in Economia e Management del Lavoro, ha collaborato con studi di
        consulenza del lavoro e redazioni digitali specializzate in finanza
        personale. Il suo approccio unisce rigore informativo e attenzione alle
        esigenze quotidiane di lavoratori, neolaureati e professionisti che
        vogliono capire quanto resterà in busta paga.
      </p>

      <Heading level={2}>Trasparenza</Heading>
      <p>
        I contenuti firmati o revisionati da Giulia hanno finalità esclusivamente
        informative. Per situazioni fiscali o contrattuali specifiche si consiglia
        sempre di rivolgersi a un commercialista o a un consulente del lavoro
        qualificato.
      </p>

      <p>
        Per domande editoriali o segnalazioni puoi scrivere dalla pagina{" "}
        <Link href="/contact">Contattaci</Link>.
      </p>
    </LegalLayout>
  );
}
