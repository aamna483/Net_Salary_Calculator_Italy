import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { ABOUT_PAGE_SLUG, CONTACT_PAGE_SLUG, DISCLAIMER_PAGE_SLUG, HOME_SLUG, PRIVACY_PAGE_SLUG, SITE_NAME, SITE_URL } from "@/lib/constants";
import { createSocialMetadata } from "@/lib/og-images";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const title = "Chi siamo";
const description =
  "Scopri NetPay Italia: la nostra missione per rendere trasparenti e accessibili i calcoli dello stipendio netto in Italia.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${ABOUT_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${ABOUT_PAGE_SLUG}`,
  }),
};

export default function AboutUsPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Chi siamo",
          path: ABOUT_PAGE_SLUG,
        })}
      />
      <LegalLayout>
      <Heading level={1}>{`Chi siamo — ${SITE_NAME}`}</Heading>
      <p>
        {SITE_NAME} nasce da una convinzione semplice: ogni lavoratore in Italia merita di
        capire esattamente quanto del proprio stipendio lordo diventa retribuzione netta,
        senza dover avere una laurea in diritto tributario o passare ore su un foglio di
        calcolo.
      </p>

      <Heading level={2}>La Nostra Missione</Heading>
      <p>
        Il sistema retributivo italiano è tra i più complessi d&apos;Europa. Tra scaglioni
        IRPEF progressivi, contributi INPS, addizionali regionali, addizionali comunali,
        detrazioni per lavoro dipendente, cuneo fiscale e le regole in continua evoluzione
        del bonus da € 100, anche i professionisti esperti faticano a stimare lo stipendio
        netto a partire dalla RAL di un&apos;offerta di lavoro. La nostra missione è
        rendere questo processo chiaro e accessibile, offrendo un calcolatore veloce,
        accurato e ben progettato che chiunque possa usare gratuitamente, senza registrazione
        e con piena riservatezza.
      </p>

      <Heading level={2}>Cosa Facciamo</Heading>
      <p>
        {SITE_NAME} gestisce icalcolostipendionetto.it, un calcolatore avanzato da lordo a
        netto aggiornato per l&apos;anno fiscale 2026. Il nostro strumento accetta RAL,
        tipo di contratto, regione di residenza e numero di mensilità, quindi applica
        l&apos;intera catena della busta paga italiana: contributi INPS, calcolo
        dell&apos;imponibile, IRPEF progressiva al 23%/33%/43%, detrazioni per lavoro
        dipendente (art. 13 TUIR), cuneo fiscale strutturale, addizionali regionali e
        comunali e bonus IRPEF ove applicabile. I risultati sono presentati con
        breakdown animati, grafici a ciambella, barre di progresso e dettaglio riga per
        riga, così da vedere non solo il numero finale, ma anche come è stato calcolato.
      </p>

      <Heading level={2}>La Nostra Metodologia</Heading>
      <p>
        La precisione è la nostra priorità assoluta. Il motore di calcolo è costruito
        direttamente su fonti primarie: Legge di Bilancio 2026, Testo Unico delle Imposte
        sui Redditi (TUIR), circolari INPS sulle aliquote contributive dei dipendenti e
        tabelle MEF per le addizionali regionali IRPEF. Verifichiamo i risultati rispetto a
        buste paga reali su diversi livelli di RAL, regioni e tipologie contrattuali. Quando
        la normativa cambia — come la riduzione della seconda aliquota IRPEF dal 35% al 33%
        nel 2026 — aggiorniamo tempestivamente il motore e documentiamo le modifiche in
        modo trasparente.
      </p>

      <ExternalReferencesLine path={ABOUT_PAGE_SLUG} linkClassName="" />

      <Heading level={3}>Cosa Ci Distingue</Heading>
      <p>
        A differenza dei calcolatori semplificati che applicano una percentuale fissa alla
        RAL, seguiamo la sequenza esatta di una busta paga italiana reale. Calcoliamo
        correttamente l&apos;imponibile (RAL meno INPS) prima di applicare gli scaglioni
        IRPEF — un errore frequente negli strumenti meno accurati. Includiamo il cuneo
        fiscale strutturale 2026 con il suo doppio meccanismo: importi esenti per i redditi
        più bassi e detrazioni fisse per i redditi medi. Applichiamo addizionali specifiche
        per regione anziché una media nazionale. E facciamo tutto questo lato client: i
        tuoi dati retributivi non lasciano mai il browser.
      </p>

      <Heading level={2}>A Chi Ci Rivolgiamo</Heading>
      <p>
        I nostri utenti includono chi cerca lavoro e valuta le offerte, dipendenti in fase
        di negoziazione, professionisti HR che confrontano le retribuzioni, expat che si
        trasferiscono in Italia, studenti che entrano nel mondo del lavoro e giornalisti che
        seguono il mercato del lavoro. Che tu stia confrontando un&apos;offerta da € 28.000
        a Milano con una da € 32.000 a Roma, o che ti chieda perché il netto a dicembre
        sembri più basso (suggerimento: la tredicesima è tassata con aliquote marginali),{" "}
        {SITE_NAME} ti offre la chiarezza di cui hai bisogno.
      </p>

      <Heading level={2}>Trasparenza E Limiti</Heading>
      <p>
        Siamo chiari su ciò che il calcolatore può e non può fare. Fornisce stime
        affidabili per l&apos;impiego standard nel settore privato, ma non può coprire
        ogni contributo specifico di CCNL, benefit aziendale o detrazione in dichiarazione
        dei redditi. Non sostituisce un commercialista o un consulente del lavoro.
        Pubblichiamo un <Link href={DISCLAIMER_PAGE_SLUG}>avvertenze legali</Link> dettagliato e
        incoraggiamo gli utenti a verificare i risultati con la busta paga ufficiale. Quando
        vengono segnalate discrepanze, le analizziamo e miglioriamo i nostri modelli.
      </p>

      <Heading level={2}>Privacy By Design</Heading>
      <p>
        I dati finanziari sono sensibili. Il calcolatore funziona interamente nel tuo
        browser: nessuna RAL, regione o informazione personale viene inviata ai nostri
        server durante il calcolo. Utilizziamo analytics rispettosi della privacy (Google
        Analytics con anonimizzazione IP, Microsoft Clarity) solo per comprendere
        l&apos;utilizzo aggregato e migliorare l&apos;esperienza utente. Leggi la nostra{" "}
        <Link href={PRIVACY_PAGE_SLUG}>Informativa sulla privacy</Link> per i dettagli.
      </p>

      <Heading level={2}>Il Team</Heading>
      <p>
        {SITE_NAME} è sviluppato da un piccolo team di sviluppatori e appassionati di
        fiscalità con sede in Italia. Uniamo competenze di ingegneria del software a una
        ricerca approfondita sulla normativa fiscale italiana per creare strumenti
        tecnicamente precisi e davvero semplici da usare. Siamo indipendenti: non siamo
        affiliati a datori di lavoro, sindacati, studi professionali o enti pubblici.
      </p>

      <Heading level={2}>Prossimi Sviluppi</Heading>
      <p>
        Miglioriamo continuamente {SITE_NAME}. Tra gli sviluppi previsti: preset specifici
        per CCNL (Commercio, Metalmeccanici, Edilizia), ricerca dell&apos;addizionale
        comunale, pro-rata part-time su base giornaliera, calcolo inverso (da netto a
        lordo), aliquote INPS del settore pubblico e ulteriori ottimizzazioni
        dell&apos;interfaccia in italiano. Se hai suggerimenti, scrivici dalla pagina{" "}
        <Link href={CONTACT_PAGE_SLUG}>Contattaci</Link>.
      </p>

      <Heading level={2}>Inizia Ora</Heading>
      <p>
        Pronto a scoprire il tuo stipendio netto? Vai al nostro{" "}
        <Link href={`${HOME_SLUG}#calculator`}>Calcolatore</Link> e inserisci la tua RAL.
        Ci vogliono meno di un minuto, è gratuito e non richiede registrazione. Benvenuto
        nel calcolo trasparente dello stipendio in Italia.
      </p>
    </LegalLayout>
    </>
  );
}
