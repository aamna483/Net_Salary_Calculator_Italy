import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { CONTACT_PAGE_SLUG, SITE_URL, TERMS_PAGE_SLUG } from "@/lib/constants";
import { createSocialMetadata } from "@/lib/og-images";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const title = "Termini e condizioni";
const description =
  "Termini e condizioni che regolano l'uso del calcolatore di stipendio e del sito web NetPay Italia.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${TERMS_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${TERMS_PAGE_SLUG}`,
  }),
};

export default function TermsPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Termini e condizioni",
          path: TERMS_PAGE_SLUG,
        })}
      />
      <LegalLayout>
      <Heading level={1}>Condizioni d&apos;uso del calcolatore e del sito</Heading>
      <p>
        <strong>Ultimo aggiornamento:</strong> 21 maggio 2026
      </p>

      <p>
        Benvenuto su NetPay Italia. I presenti Termini e Condizioni (&quot;Termini&quot;)
        regolano il tuo accesso e l&apos;uso del sito web{" "}
        {SITE_URL.replace("https://", "")} e di tutti i servizi correlati, incluso
        il nostro calcolatore italiano da stipendio lordo a netto (collettivamente,
        il &quot;Servizio&quot;). Accedendo o utilizzando il Servizio, accetti di essere
        vincolato da questi Termini. Se non accetti integralmente questi Termini, non
        devi utilizzare il Servizio.
      </p>

      <Heading level={2}>1. Accettazione dei Termini</Heading>
      <p>
        Utilizzando il nostro sito web e il calcolatore, confermi di avere almeno 18
        anni, o l&apos;età della maggiore età legale nella tua giurisdizione, e di avere
        la capacità giuridica di accettare questi Termini. Se utilizzi il Servizio
        per conto di un&apos;organizzazione, dichiari di avere l&apos;autorità per vincolare
        tale organizzazione a questi Termini.
      </p>

      <Heading level={2}>2. Descrizione del Servizio</Heading>
      <p>
        NetPay Italia fornisce uno strumento online che stima lo stipendio netto
        italiano (stipendio netto) in base ai dati forniti dall&apos;utente, tra cui
        RAL, tipo di contratto, regione di residenza e altri parametri. Il Servizio
        applica norme fiscali pubblicamente disponibili, inclusi gli scaglioni IRPEF,
        le aliquote contributive INPS, le addizionali regionali e comunali, le
        detrazioni per lavoro dipendente e le disposizioni del cuneo fiscale 2026.
        Il Servizio è fornito gratuitamente per uso personale e informativo non
        commerciale.
      </p>

      <Heading level={2}>3. Nessuna consulenza professionale</Heading>
      <p>
        Le informazioni e i calcoli forniti da NetPay Italia hanno esclusivamente
        scopi informativi e didattici generali. Non costituiscono consulenza fiscale,
        legale, finanziaria o contabile. Il Servizio non sostituisce la consulenza
        professionale di un commercialista qualificato, consulente fiscale o consulente
        del lavoro. Non dovresti fare affidamento esclusivamente sui risultati del
        nostro calcolatore per decisioni lavorative, finanziarie o fiscali. Verifica
        sempre i calcoli rispetto al tuo cedolino/busta paga ufficiale e consulta un
        professionista per la tua situazione specifica.
      </p>

      <ExternalReferencesLine path={TERMS_PAGE_SLUG} linkClassName="" />

      <Heading level={2}>4. Accuratezza e limitazioni</Heading>
      <p>
        Pur impegnandoci a mantenere calcoli accurati e aggiornati sulla base della
        legislazione fiscale italiana vigente (Legge di Bilancio 2026, TUIR,
        normativa INPS), non forniamo garanzie in merito all&apos;accuratezza, completezza
        o affidabilità dei risultati del calcolo. Lo stipendio netto effettivo può
        differire per fattori tra cui, a titolo esemplificativo: specifiche
        disposizioni CCNL (contratti collettivi), contributi INPS aggiuntivi, fringe
        benefit, erogazioni welfare, conguagli, altre fonti di reddito, detrazioni
        per spese mediche o mutui, variazioni della situazione familiare e diverse
        aliquote comunali. Aggiorniamo periodicamente il calcolatore ma non possiamo
        garantire l&apos;allineamento in tempo reale con ogni modifica legislativa.
      </p>

      <Heading level={2}>5. Responsabilità dell&apos;utente</Heading>
      <p>L&apos;utente si impegna a:</p>
      <ul>
        <li>Fornire informazioni accurate quando utilizza il calcolatore e i moduli di contatto</li>
        <li>Utilizzare il Servizio solo per scopi leciti e in conformità con le leggi applicabili</li>
        <li>Non tentare di ottenere accesso non autorizzato ai nostri sistemi o reti</li>
        <li>Non utilizzare strumenti automatizzati (bot, scraper) per accedere al Servizio senza autorizzazione</li>
        <li>Non riprodurre, duplicare, copiare o rivendere alcuna parte del Servizio senza consenso scritto</li>
        <li>Non utilizzare il Servizio per fornire servizi commerciali di payroll o consulenza fiscale senza autorizzazione</li>
      </ul>

      <Heading level={2}>6. Proprietà intellettuale</Heading>
      <p>
        Tutti i contenuti del Servizio, inclusi testi, grafica, loghi, icone, immagini,
        software, algoritmi di calcolo e design, sono di proprietà di NetPay Italia o
        dei suoi licenzianti e sono protetti dalle leggi italiane e internazionali
        sul diritto d&apos;autore, sui marchi e sulla proprietà intellettuale. Non è
        consentito modificare, riprodurre, distribuire o creare opere derivate dai
        nostri contenuti senza previa autorizzazione scritta. È consentito un uso
        personale limitato per scopi non commerciali.
      </p>

      <Heading level={2}>7. Link e servizi di terze parti</Heading>
      <p>
        Il Servizio può contenere link a siti web o servizi di terze parti (ad es.
        INPS, Agenzia delle Entrate, MEF) non di proprietà o controllati da NetPay
        Italia. Non abbiamo alcun controllo e non ci assumiamo responsabilità per i
        contenuti, le informative sulla privacy o le pratiche di siti di terze parti.
        Utilizziamo inoltre servizi analitici di terze parti (Google Analytics,
        Microsoft Clarity) soggetti ai rispettivi termini di servizio.
      </p>

      <Heading level={2}>8. Esclusione di garanzie</Heading>
      <p>
        IL SERVIZIO È FORNITO &quot;COSÌ COM&apos;È&quot; E &quot;COME DISPONIBILE&quot; SENZA GARANZIE DI
        ALCUN TIPO, ESPLICITE O IMPLICITE, INCLUSE MA NON LIMITATE A GARANZIE
        IMPLICITE DI COMMERCIABILITÀ, IDONEITÀ A UN PARTICOLARE SCOPO, NON VIOLAZIONE
        E ACCURATEZZA. NON GARANTIAMO CHE IL SERVIZIO SARÀ ININTERROTTO, ESENTE DA
        ERRORI, SICURO O PRIVO DI VIRUS O ALTRI COMPONENTI DANNOSI.
      </p>

      <Heading level={2}>9. Limitazione di responsabilità</Heading>
      <p>
        NELLA MISURA MASSIMA CONSENTITA DALLA LEGGE APPLICABILE, NETPAY ITALIA E I
        SUOI AMMINISTRATORI, DIRETTORI, DIPENDENTI E AGENTI NON SARANNO RESPONSABILI
        PER DANNI INDIRETTI, INCIDENTALI, SPECIALI, CONSEQUENZIALI O PUNITIVI,
        INCLUSI PERDITA DI PROFITTI, DATI O AVVIAMENTO, DERIVANTI DALL&apos;USO DEL
        SERVIZIO O DALL&apos;AFFIDAMENTO SUI RISULTATI DEL CALCOLO. LA NOSTRA
        RESPONSABILITÀ TOTALE PER QUALSIASI RECLAMO DERIVANTE DA QUESTI TERMINI O DAL
        SERVIZIO NON SUPERERÀ €100 (CENTO EURO). Alcune giurisdizioni non consentono
        la limitazione di responsabilità per determinati danni; in tali casi, la
        nostra responsabilità è limitata nella misura massima consentita dalla legge.
      </p>

      <Heading level={2}>10. Manleva</Heading>
      <p>
        L&apos;utente si impegna a manlevare, difendere e tenere indenne NetPay Italia e
        le sue affiliate da qualsiasi reclamo, danno, perdita, responsabilità e spesa
        (incluse ragionevoli spese legali) derivanti dall&apos;uso del Servizio, dalla
        violazione di questi Termini o dalla violazione di diritti di terze parti.
      </p>

      <Heading level={2}>11. Modifiche ai Termini</Heading>
      <p>
        Ci riserviamo il diritto di modificare questi Termini in qualsiasi momento.
        Forniremo avviso di modifiche sostanziali aggiornando la data di &quot;Ultimo
        aggiornamento&quot; e, ove appropriato, pubblicando un avviso sul nostro sito web.
        L&apos;uso continuato del Servizio dopo le modifiche costituisce accettazione dei
        Termini modificati.
      </p>

      <Heading level={2}>12. Legge applicabile e foro competente</Heading>
      <p>
        I presenti Termini sono regolati e interpretati in conformità con le leggi
        della Repubblica Italiana, senza riguardo ai principi sul conflitto di leggi.
        Qualsiasi controversia derivante da questi Termini o dal Servizio sarà di
        competenza esclusiva dei tribunali italiani, fatti salvi i diritti obbligatori
        di tutela del consumatore previsti nel Paese di residenza dell&apos;utente
        all&apos;interno dell&apos;Unione Europea.
      </p>

      <Heading level={2}>13. Clausola di separabilità</Heading>
      <p>
        Se una disposizione di questi Termini risultasse inapplicabile o invalida,
        tale disposizione sarà limitata o eliminata nella misura minima necessaria, e
        le restanti disposizioni rimarranno pienamente efficaci.
      </p>

      <Heading level={2}>14. Contatti</Heading>
      <p>
        Per domande relative a questi Termini, contattaci a legal@netpayitalia.it
        o visita la nostra <a href={CONTACT_PAGE_SLUG}>pagina Contattaci</a>.
      </p>
    </LegalLayout>
    </>
  );
}
