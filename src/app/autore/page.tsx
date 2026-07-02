import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import {
  AUTHOR_PAGE_SLUG,
  BRAND_NAME,
  CONTACT_PAGE_SLUG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { AUTHOR_IMAGE } from "@/lib/author-image";
import { createSocialMetadata } from "@/lib/og-images";
import styles from "./Autore.module.css";

const title = "Autore";
const description =
  "Scopri chi cura i contenuti editoriali di Calcolo Stipendio: guide, articoli e aggiornamenti sul calcolo dello stipendio netto in Italia.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
  }),
};

const authorSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: title,
  description,
  url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
  inLanguage: "it-IT",
  mainEntity: {
    "@type": "Person",
    name: "Giulia Fontanelli",
    url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
    image: `${SITE_URL}${AUTHOR_IMAGE.src}`,
    jobTitle: "Autrice e curatrice dei contenuti",
    worksFor: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    affiliation: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    knowsAbout: [
      "Calcolo stipendio netto",
      "Retribuzione lorda e netta",
      "Fiscalita del lavoro dipendente",
      "Contributi INPS",
      "IRPEF",
      "Busta paga",
    ],
  },
};

export default function AutorePage() {
  return (
    <LegalLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(authorSchema),
        }}
      />
      <div className={styles.profile}>
        <div className={styles.avatarWrap}>
          <Image
            src={AUTHOR_IMAGE.src}
            alt={AUTHOR_IMAGE.alt}
            title={AUTHOR_IMAGE.description}
            width={200}
            height={200}
            className={styles.avatar}
            loading="lazy"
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
        <Link href={CONTACT_PAGE_SLUG}>Contattaci</Link>.
      </p>
    </LegalLayout>
  );
}
