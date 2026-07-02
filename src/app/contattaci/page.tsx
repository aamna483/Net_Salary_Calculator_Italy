import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { CONTACT_PAGE_SLUG, PRIVACY_PAGE_SLUG, SITE_URL } from "@/lib/constants";
import { createSocialMetadata } from "@/lib/og-images";
import { withHomeBreadcrumb } from "@/lib/structured-data";
import styles from "./page.module.css";

const title = "Contattaci";
const description =
  "Contatta NetPay Italia per supporto al calcolatore, feedback, partnership e richieste sulla privacy.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${CONTACT_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${CONTACT_PAGE_SLUG}`,
  }),
};

export default function ContactPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Contattaci",
          path: CONTACT_PAGE_SLUG,
        })}
      />
      <LegalLayout>
      <Heading level={1}>Scrivici per supporto, partnership e feedback</Heading>
      <p>
        Accogliamo domande sul nostro calcolatore italiano di stipendio netto, feedback
        sull&apos;accuratezza, richieste di partnership e richieste relative alla privacy.
        NetPay Italia è pensato per aiutare lavoratori, recruiter e team HR a comprendere
        il netto in busta a partire dalla RAL, con regole fiscali 2026 trasparenti.
      </p>

      <Heading level={2}>Come possiamo aiutarti</Heading>
      <p>
        Il nostro team monitora i messaggi relativi ai risultati del calcolatore, alle
        aliquote fiscali regionali, alle addizionali comunali, alla logica dei contributi
        INPS, agli scaglioni IRPEF, ai benefici del cuneo fiscale e alle funzioni di
        esportazione come report PDF ed email. Se la tua busta paga differisce dalla
        nostra stima, indica regione, tipo di contratto, mensilità e un riepilogo
        anonimizzato così possiamo verificare se aliquote o ipotesi di calcolo vanno
        aggiornate.
      </p>
      <p>
        Rispondiamo anche a richieste media, collaborazioni didattiche e suggerimenti per
        nuovi campi del calcolatore, come orari part-time, preset CCNL o ulteriori benefit
        welfare. Pur non potendo fornire consulenza fiscale o legale personalizzata,
        possiamo spiegare come funzionano le nostre formule e indirizzarti verso
        professionisti qualificati quando opportuno.
      </p>

      <div className={styles.grid}>
        <ContactForm />

        <div className={styles.info}>
          <Heading level={2}>Mettiti in contatto</Heading>
          <div className={styles.infoItem}>
            <strong>Richieste generali</strong>
            <a href="mailto:info@netpayitalia.it">info@netpayitalia.it</a>
          </div>
          <div className={styles.infoItem}>
            <strong>Privacy e dati</strong>
            <a href="mailto:privacy@netpayitalia.it">privacy@netpayitalia.it</a>
          </div>
          <div className={styles.infoItem}>
            <strong>Legale</strong>
            <a href="mailto:legal@netpayitalia.it">legal@netpayitalia.it</a>
          </div>
          <div className={styles.infoItem}>
            <strong>Tempi di risposta</strong>
            <span>Di solito rispondiamo entro 2 giorni lavorativi.</span>
          </div>

          <Heading level={3}>Argomenti più frequenti</Heading>
          <ul>
            <li>Accuratezza del calcolatore rispetto alla busta paga</li>
            <li>Aggiornamenti delle aliquote regionali e comunali</li>
            <li>Richieste di funzionalità (giorni part-time, preset CCNL)</li>
            <li>Partnership e richieste media</li>
            <li>Segnalazioni di bug e problemi tecnici</li>
            <li>Richieste GDPR di accesso o cancellazione dati</li>
          </ul>

          <Heading level={3}>Prima di scriverci</Heading>
          <p>
            Per i calcoli standard, il calcolatore funziona interamente nel tuo browser.
            Non memorizziamo i dati retributivi inseriti sui nostri server, salvo invio
            esplicito tramite modulo di contatto. Per un supporto più rapido, descrivi lo
            scenario testato, il risultato atteso e quello ottenuto. Gli screenshot dei
            report PDF esportati sono utili per segnalare problemi di formattazione.
          </p>

          <Heading level={3}>Consulenza professionale</Heading>
          <p>
            NetPay Italia fornisce stime a scopo informativo. Normativa fiscale, contratti
            collettivi e prassi payroll possono variare. Per indicazioni vincolanti sul
            contratto di lavoro, detrazioni o obblighi dichiarativi, consulta un
            commercialista o un consulente del lavoro qualificato.
          </p>

          <Heading level={3}>Orari e lingua</Heading>
          <p>
            Leggiamo i messaggi dal lunedì al venerdì negli orari lavorativi dell&apos;ora
            dell&apos;Europa centrale. Il supporto è disponibile in italiano e inglese. In
            caso di alto volume, potresti ricevere una conferma automatica di ricezione; un
            membro del team risponderà alle richieste sostanziali il prima possibile.
          </p>

          <Heading level={3}>Segnalazione problemi tecnici</Heading>
          <p>
            Se una pagina non si carica, un grafico non viene visualizzato o l&apos;esportazione
            PDF produce output inattesi, indica browser, tipo di dispositivo e i passaggi
            per riprodurre il problema. Svuotare la cache o usare una finestra privata spesso
            risolve problemi locali di visualizzazione, ma apprezziamo comunque le segnalazioni
            per migliorare la compatibilità su Chrome, Firefox, Safari ed Edge, desktop e mobile.
          </p>

          <Heading level={3}>Partnership e stampa</Heading>
          <p>
            Piattaforme HR, provider payroll e testate media possono contattarci per
            collaborazioni, licenze dati o commenti sulle riforme del payroll italiano.
            Fornisci una breve panoramica dell&apos;organizzazione, del pubblico e della
            tempistica proposta, così possiamo inoltrare il messaggio al referente corretto.
          </p>

          <p className={styles.note}>
            Inviando il modulo di contatto, accetti che possiamo utilizzare il tuo messaggio
            per migliorare il Servizio. Consulta la nostra{" "}
            <a href={PRIVACY_PAGE_SLUG}>Informativa sulla privacy</a> per i dettagli sul
            trattamento dei dati.
          </p>
        </div>
      </div>
    </LegalLayout>
    </>
  );
}
