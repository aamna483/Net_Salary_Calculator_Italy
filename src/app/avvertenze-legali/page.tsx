import { Heading } from "@/components/ui/Heading";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { ExternalReferencesLine } from "@/components/seo/ExternalReferencesLine";
import { CONTACT_PAGE_SLUG, DISCLAIMER_PAGE_SLUG, SITE_NAME, SITE_URL } from "@/lib/constants";
import { createSocialMetadata } from "@/lib/og-images";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const title = "Avvertenze legali";
const description =
  "Importante avvertenza sull'accuratezza e sulle limitazioni del calcolatore di stipendio NetPay Italia.";

export const metadata: Metadata = {
  title,
  description,
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: `${SITE_URL}${DISCLAIMER_PAGE_SLUG}`,
  },
  ...createSocialMetadata({
    title,
    description,
    url: `${SITE_URL}${DISCLAIMER_PAGE_SLUG}`,
  }),
};

export default function DisclaimerPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Avvertenze legali",
          path: DISCLAIMER_PAGE_SLUG,
        })}
      />
      <LegalLayout>
      <Heading level={1}>Limitazioni e accuratezza delle stime</Heading>
      <p>
        <strong>Ultimo aggiornamento:</strong> 21 maggio 2026
      </p>

      <p>
        Ti invitiamo a leggere attentamente le presenti Avvertenze Legali prima di utilizzare
        il sito web {SITE_NAME} ({SITE_URL.replace("https://", "")}) e il nostro
        calcolatore italiano da stipendio lordo a netto. Accedendo e utilizzando questo
        Servizio, riconosci di aver letto, compreso e accettato i termini delle presenti
        Avvertenze.
      </p>

      <Heading level={2}>1. Solo informazioni generali</Heading>
      <p>
        I contenuti forniti su {SITE_NAME}, inclusi tutti i calcoli retributivi, le
        ripartizioni fiscali, gli articoli didattici e le sezioni informative, hanno
        esclusivamente scopi informativi e didattici generali. Nulla su questo sito
        costituisce consulenza fiscale, legale, finanziaria o in materia di diritto
        del lavoro. Il Servizio è progettato per aiutare gli utenti a comprendere la
        relazione approssimativa tra stipendio lordo (RAL) e netto in busta in Italia,
        ma non deve mai essere considerato un documento ufficiale di busta paga o una
        determinazione fiscale.
      </p>

      <Heading level={2}>2. Stime, non garanzie</Heading>
      <p>
        Tutti i risultati del calcolo mostrati dal nostro calcolatore sono stime basate
        su modelli semplificati del sistema fiscale e previdenziale italiano. Pur
        applicando la legislazione 2026 vigente, inclusi gli scaglioni progressivi
        IRPEF (23%, 33%, 43%), le aliquote contributive INPS del dipendente (9,19%
        standard, 5,84% apprendistato), le detrazioni per lavoro dipendente ai sensi
        dell&apos;articolo 13 del TUIR, il cuneo fiscale strutturale, le addizionali
        regionali IRPEF, le addizionali comunali medie e il bonus IRPEF da € 100,
        l&apos;importo effettivo sulla busta paga può differire in modo significativo.
        Decliniamo espressamente qualsiasi garanzia che i nostri calcoli corrispondano
        al cedolino ufficiale o alla Certificazione Unica (CU) annuale.
      </p>

      <Heading level={2}>3. Fattori che possono causare discrepanze</Heading>
      <p>
        L&apos;elaborazione paghe in Italia è complessa e altamente individualizzata. I
        seguenti fattori possono far differire le nostre stime dallo stipendio netto
        effettivo:
      </p>
      <ul>
        <li>
          <strong>Variazioni CCNL:</strong> Diversi contratti collettivi (Commercio,
          Metalmeccanici, Edilizia, ecc.) possono prevedere contributi aggiuntivi a
          fondi di settore, diverse aliquote INPS o forme pensionistiche
          complementari.
        </li>
        <li>
          <strong>Dimensione aziendale:</strong> Le imprese con più di 15 dipendenti
          possono applicare un&apos;aliquota INPS del 9,49% anziché del 9,19%.
        </li>
        <li>
          <strong>Settore pubblico:</strong> I dipendenti pubblici generalmente
          versano l&apos;8,80% INPS anziché il 9,19%.
        </li>
        <li>
          <strong>Part-time e pro-rata:</strong> I lavoratori part-time possono avere
          detrazioni calcolate sui giorni effettivamente lavorati, con variazioni
          mensili.
        </li>
        <li>
          <strong>13ª e 14ª mensilità:</strong> Le mensilità aggiuntive sono tassate
          con aliquote marginali e detrazioni limitate, producendo importi netti
          diversi rispetto ai mesi ordinari.
        </li>
        <li>
          <strong>Benefit e welfare aziendale:</strong> Benefit non tassabili fino a
          € 1.000–€ 2.000/anno incidono sul quadro complessivo della retribuzione.
        </li>
        <li>
          <strong>Altri redditi:</strong> Ulteriori rapporti di lavoro, redditi da
          locazione o investimenti influenzano la posizione fiscale complessiva e non
          sono considerati dal calcolatore.
        </li>
        <li>
          <strong>Detrazioni in dichiarazione:</strong> Spese mediche, interessi
          passivi su mutui, donazioni e altre detrazioni applicate nel 730 o nel
          Modello Redditi non sono incluse nei calcoli mensili della busta paga.
        </li>
        <li>
          <strong>Aliquote comunali:</strong> Utilizziamo aliquote medie di addizionale
          comunale; il tuo comune specifico può applicare aliquote diverse.
        </li>
        <li>
          <strong>Modifiche legislative:</strong> Le norme fiscali possono cambiare
          durante l&apos;anno con decreti, circolari o emendamenti di bilancio prima che
          aggiorniamo il motore di calcolo.
        </li>
      </ul>

      <ExternalReferencesLine path={DISCLAIMER_PAGE_SLUG} linkClassName="" />

      <Heading level={2}>4. Nessun rapporto professionale</Heading>
      <p>
        L&apos;uso di {SITE_NAME} non crea alcun rapporto professionale tra te e{" "}
        {SITE_NAME}, inclusi ma non limitati a rapporti commercialista-cliente,
        consulente-cliente o fiduciari. Non siamo abilitati come commercialisti,
        consulenti del lavoro o consulenti finanziari. Per pianificazione fiscale
        ufficiale, verifica del cedolino o risoluzione di controversie con il datore di
        lavoro o l&apos;Agenzia delle Entrate, consulta un professionista qualificato.
      </p>

      <Heading level={2}>5. Link esterni</Heading>
      <p>
        Il nostro sito web può contenere link a risorse esterne come pubblicazioni
        ufficiali di INPS, MEF e Agenzia delle Entrate. Tali link sono forniti per
        comodità e riferimento. Non approviamo, controlliamo o ci assumiamo
        responsabilità per i contenuti, l&apos;accuratezza o la disponibilità di siti web
        esterni. Le indicazioni fiscali ufficiali devono sempre essere verificate
        direttamente con l&apos;autorità competente.
      </p>

      <Heading level={2}>6. Nessuna responsabilità per le decisioni</Heading>
      <p>
        {SITE_NAME} non sarà ritenuta responsabile per decisioni prese sulla base
        di informazioni o calcoli forniti da questo Servizio, inclusi ma non limitati
        a: negoziazioni di offerte di lavoro, confronti retributivi, decisioni di
        trasferimento, richieste di prestito, contratti di locazione o strategie di
        pianificazione fiscale. Eventuali decisioni finanziarie o di carriera basate
        sulle nostre stime sono interamente a tuo rischio.
      </p>

      <Heading level={2}>7. Disponibilità del Servizio</Heading>
      <p>
        Ci impegniamo a mantenere il Servizio disponibile e accurato, ma non
        garantiamo un accesso ininterrotto. Il sito web può essere temporaneamente
        non disponibile per manutenzione, problemi tecnici o circostanze al di fuori
        del nostro controllo. Ci riserviamo il diritto di modificare, sospendere o
        interrompere qualsiasi parte del Servizio senza preavviso.
      </p>

      <Heading level={2}>8. Conformità normativa</Heading>
      <p>
        Le normative fiscali e previdenziali in Italia sono soggette a frequenti
        aggiornamenti. Pur monitorando le modifiche legislative, inclusa la Legge di
        Bilancio e le circolari dell&apos;Agenzia delle Entrate, possono esserci ritardi tra
        l&apos;entrata in vigore delle norme e l&apos;aggiornamento del calcolatore. Gli utenti
        sono responsabili di verificare le regole vigenti presso fonti ufficiali.
      </p>

      <Heading level={2}>9. Riconoscimento</Heading>
      <p>
        Utilizzando {SITE_NAME}, riconosci che: (a) i risultati del calcolo sono
        solo stime; (b) non farai affidamento su di essi come unica base per
        decisioni finanziarie o fiscali; (c) consulterai professionisti qualificati
        per pareri ufficiali; e (d) {SITE_NAME} non è responsabile per discrepanze
        tra stipendio netto stimato e effettivo.
      </p>

      <Heading level={2}>10. Contatti</Heading>
      <p>
        Per domande sulle presenti Avvertenze Legali o se ritieni di aver trovato un
        errore nei nostri calcoli, contattaci a info@netpayitalia.it o tramite la
        pagina <Link href={CONTACT_PAGE_SLUG}>Contattaci</Link>. Accogliamo con piacere le
        segnalazioni per migliorare il Servizio.
      </p>
    </LegalLayout>
    </>
  );
}
