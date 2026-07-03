import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { CONTACT_PAGE_SLUG, PRIVACY_PAGE_SLUG, SITE_URL } from "@/lib/constants";
import { createSocialMetadata } from "@/lib/og-images";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const title = "Informativa sulla privacy";
const description =
  "Informativa sulla privacy di NetPay Italia: come raccogliamo, utilizziamo e proteggiamo i tuoi dati quando usi il calcolatore di stipendio italiano.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${PRIVACY_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${PRIVACY_PAGE_SLUG}`,
  }),
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Informativa sulla privacy",
          path: PRIVACY_PAGE_SLUG,
        })}
      />
      <LegalLayout>
      <Heading level={1}>Privacy e trattamento dei dati personali</Heading>
      <p>
        <strong>Ultimo aggiornamento:</strong> 21 maggio 2026
      </p>

      <p>
        NetPay Italia (&quot;noi&quot;, &quot;ci&quot; o &quot;nostro&quot;) gestisce il sito web{" "}
        {SITE_URL.replace("https://", "")} e fornisce un calcolatore online italiano
        da stipendio lordo a netto (il &quot;Servizio&quot;). La presente Informativa sulla
        Privacy spiega come raccogliamo, utilizziamo, divulghiamo e proteggiamo le
        tue informazioni quando visiti il nostro sito web e utilizzi i nostri
        strumenti di calcolo. Ti invitiamo a leggere attentamente questa informativa.
        Accedendo o utilizzando il Servizio, accetti la raccolta e l&apos;uso delle
        informazioni in conformità con la presente policy.
      </p>

      <Heading level={2}>1. Informazioni che raccogliamo</Heading>

      <Heading level={3}>1.1 Informazioni fornite dall&apos;utente</Heading>
      <p>
        Il nostro calcolatore di stipendio è progettato per elaborare i dati
        interamente all&apos;interno del tuo browser. Quando inserisci la RAL
        (Retribuzione Annua Lorda), il tipo di contratto, la regione e altri
        parametri di calcolo, queste informazioni vengono utilizzate localmente per
        calcolare la stima dello stipendio netto. Non trasmettiamo i tuoi dati
        retributivi ai nostri server, salvo che tu non invii esplicitamente un modulo
        di contatto o richieda assistenza. I dati inseriti nel calcolatore restano
        sul tuo dispositivo e non vengono memorizzati nei nostri database per
        impostazione predefinita.
      </p>

      <Heading level={3}>1.2 Informazioni raccolte automaticamente</Heading>
      <p>
        Come la maggior parte dei siti web, raccogliamo automaticamente alcune
        informazioni quando visiti il nostro sito. Queste possono includere il tuo
        indirizzo IP (anonimizzato ove possibile), tipo e versione del browser,
        sistema operativo, URL di provenienza, pagine visualizzate, data e ora della
        visita, tempo trascorso sulle pagine e altri dati diagnostici. Raccogliamo
        queste informazioni tramite cookie, file di log e tecnologie di tracciamento
        simili per analizzare le tendenze, amministrare il sito e migliorare
        l&apos;esperienza utente.
      </p>

      <Heading level={3}>1.3 Dati analitici e di performance</Heading>
      <p>
        Utilizziamo Google Analytics e Microsoft Clarity per comprendere come i
        visitatori interagiscono con il nostro sito web. Questi servizi possono
        raccogliere informazioni come la frequenza delle visite, le pagine
        visualizzate, la profondità di scorrimento, i modelli di clic e la
        posizione geografica generale (a livello di paese/regione). Google Analytics
        e Microsoft Clarity hanno le proprie informative sulla privacy che regolano
        l&apos;uso di tali dati. Puoi disattivare Google Analytics installando il
        componente aggiuntivo del browser per la disattivazione di Google Analytics.
      </p>

      <Heading level={2}>2. Come utilizziamo le tue informazioni</Heading>
      <p>Utilizziamo le informazioni raccolte per le seguenti finalità:</p>
      <ul>
        <li>Fornire, gestire e mantenere il Servizio del calcolatore di stipendio</li>
        <li>Migliorare, personalizzare ed espandere il nostro sito web e gli strumenti</li>
        <li>Comprendere e analizzare come utilizzi il nostro sito web</li>
        <li>Sviluppare nuovi prodotti, servizi, funzionalità e caratteristiche</li>
        <li>
          Comunicare con te, inclusa la risposta alle richieste inviate tramite modulo di contatto
        </li>
        <li>Rilevare, prevenire e risolvere problemi tecnici e minacce alla sicurezza</li>
        <li>Rispettare gli obblighi legali previsti dalla legge applicabile</li>
      </ul>

      <Heading level={2}>3. Base giuridica del trattamento (GDPR)</Heading>
      <p>
        Se ti trovi nello Spazio Economico Europeo (SEE), inclusa l&apos;Italia, la
        nostra base giuridica per la raccolta e l&apos;uso dei dati personali dipende
        dal contesto. Trattiamo i dati sulla base di: (a) il tuo consenso, ove
        fornito (ad es. invio del modulo di contatto); (b) legittimi interessi
        nell&apos;operare e migliorare il Servizio, purché tali interessi non prevalgano
        sui tuoi diritti; e (c) adempimento di obblighi legali. Hai il diritto di
        revocare il consenso in qualsiasi momento quando il trattamento si basa sul
        consenso.
      </p>

      <ExternalReferencesLine path={PRIVACY_PAGE_SLUG} linkClassName="" />

      <Heading level={2}>4. Cookie e tecnologie di tracciamento</Heading>
      <p>
        Utilizziamo cookie e tecnologie di tracciamento simili per monitorare
        l&apos;attività sul Servizio e memorizzare determinate informazioni. I cookie sono
        file con una piccola quantità di dati che possono includere un identificatore
        univoco anonimo. Puoi impostare il browser per rifiutare tutti i cookie o
        per segnalare quando un cookie viene inviato. Tuttavia, se non accetti i
        cookie, potresti non essere in grado di utilizzare alcune parti del Servizio.
        I tipi di cookie che utilizziamo includono cookie essenziali (necessari per
        il funzionamento del sito), cookie analitici (Google Analytics, Microsoft
        Clarity) e cookie di preferenza (per ricordare le tue impostazioni).
      </p>

      <Heading level={2}>5. Condivisione e divulgazione dei dati</Heading>
      <p>
        Non vendiamo, scambiamo o affittiamo le tue informazioni di identificazione
        personale a terze parti. Possiamo condividere informazioni con: fornitori di
        servizi che ci assistono nella gestione del sito web (hosting, analitiche);
        autorità legali quando richiesto dalla legge o per proteggere i nostri
        diritti; e partner commerciali solo con il tuo consenso esplicito. Tutti i
        fornitori di servizi terzi sono contrattualmente obbligati a mantenere
        riservate le tue informazioni e a utilizzarle solo per le finalità per cui
        le divulghiamo.
      </p>

      <Heading level={2}>6. Conservazione dei dati</Heading>
      <p>
        Conserviamo i dati raccolti automaticamente per il tempo necessario a
        soddisfare le finalità descritte nella presente Informativa sulla Privacy,
        salvo che un periodo di conservazione più lungo sia richiesto dalla legge. I
        dati analitici sono generalmente conservati per 26 mesi in Google Analytics.
        Le richieste inviate tramite modulo di contatto sono conservate fino a 24
        mesi, salvo richiesta di cancellazione anticipata.
      </p>

      <Heading level={2}>7. I tuoi diritti in materia di protezione dei dati</Heading>
      <p>
        Ai sensi del Regolamento Generale sulla Protezione dei Dati (GDPR) e della
        normativa italiana in materia di privacy (D.Lgs. 196/2003, come modificato),
        hai i seguenti diritti: diritto di accesso ai tuoi dati personali; diritto
        di rettifica dei dati inesatti; diritto alla cancellazione (&quot;diritto
        all&apos;oblio&quot;); diritto di limitazione del trattamento; diritto alla
        portabilità dei dati; diritto di opposizione al trattamento; e diritto di
        proporre reclamo al Garante per la protezione dei dati personali. Per
        esercitare uno qualsiasi di questi diritti, contattaci a privacy@netpayitalia.it.
      </p>

      <Heading level={2}>8. Sicurezza dei dati</Heading>
      <p>
        Implementiamo misure di sicurezza tecniche e organizzative appropriate per
        proteggere le tue informazioni personali da accessi non autorizzati,
        alterazioni, divulgazioni o distruzioni. Tali misure includono crittografia
        HTTPS, infrastruttura di hosting sicura, controlli di accesso e valutazioni
        periodiche della sicurezza. Tuttavia, nessun metodo di trasmissione su
        Internet o di archiviazione elettronica è sicuro al 100% e non possiamo
        garantire una sicurezza assoluta.
      </p>

      <Heading level={2}>9. Trasferimenti internazionali di dati</Heading>
      <p>
        Le tue informazioni possono essere trasferite ed elaborate in paesi diversi
        dall&apos;Italia, inclusi gli Stati Uniti, dove operano i nostri fornitori di
        servizi analitici. Quando trasferiamo dati al di fuori del SEE, garantiamo
        l&apos;adozione di adeguate misure di salvaguardia, come le Clausole Contrattuali
        Standard approvate dalla Commissione Europea.
      </p>

      <Heading level={2}>10. Privacy dei minori</Heading>
      <p>
        Il Servizio non è destinato a persone di età inferiore ai 16 anni. Non
        raccogliamo consapevolmente informazioni personali da minori. Se vieni a
        sapere che un minore ci ha fornito dati personali, contattaci e adotteremo
        le misure necessarie per cancellare tali informazioni.
      </p>

      <Heading level={2}>11. Modifiche alla presente Informativa sulla Privacy</Heading>
      <p>
        Possiamo aggiornare periodicamente la presente Informativa sulla Privacy. Ti
        informeremo di eventuali modifiche pubblicando la nuova Informativa su questa
        pagina e aggiornando la data di &quot;Ultimo aggiornamento&quot;. Ti consigliamo di
        consultare periodicamente questa Informativa per eventuali cambiamenti. Le
        modifiche sono efficaci dal momento della pubblicazione su questa pagina.
      </p>

      <Heading level={2}>12. Contattaci</Heading>
      <p>
        Per domande sulla presente Informativa sulla Privacy o sulle nostre pratiche
        in materia di dati, contattaci a privacy@netpayitalia.it o tramite la nostra{" "}
        <a href={CONTACT_PAGE_SLUG}>pagina Contattaci</a>. Titolare del trattamento: NetPay
        Italia, Italia.
      </p>
    </LegalLayout>
    </>
  );
}
