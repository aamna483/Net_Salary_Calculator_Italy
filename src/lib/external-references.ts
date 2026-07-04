import {
  ABOUT_PAGE_SLUG,
  AUTHOR_PAGE_SLUG,
  BUSTA_PAGA_PAGE_SLUG,
  CCNL_COMMERCIO_PAGE_SLUG,
  CONTACT_PAGE_SLUG,
  DISCLAIMER_PAGE_SLUG,
  HOME_SLUG,
  IRPEF_PAGE_SLUG,
  PRIVACY_PAGE_SLUG,
  TERMS_PAGE_SLUG,
  TREDICESIMA_PAGE_SLUG,
} from "@/lib/constants";

export type ExternalReference = {
  href: string;
  anchor: string;
};

export type ExternalLinkPart =
  | { type: "text"; value: string }
  | { type: "wiki" }
  | { type: "gov" };

export type PageExternalReferences = {
  wikipedia: ExternalReference;
  government: ExternalReference;
  paragraphs: ExternalLinkPart[][];
};

function refs(
  wikipedia: ExternalReference,
  government: ExternalReference,
  paragraphs: ExternalLinkPart[][],
): PageExternalReferences {
  return { wikipedia, government, paragraphs };
}

const HOME_EXTERNAL_REFERENCES: PageExternalReferences = refs(
  {
    href: "https://it.wikipedia.org/wiki/Retribuzione",
    anchor: "retribuzione",
  },
  {
    href: "https://www.inps.it/",
    anchor: "contributi previdenziali",
  },
  [
    [
      {
        type: "text",
        value:
          "Le informazioni presenti in questa pagina riassumono i dati e le regole che il nostro strumento utilizza per stimare lo stipendio netto.",
      },
    ],
    [
      {
        type: "text",
        value: "Se desideri approfondire, puoi consultare fonti aggiornate sulla ",
      },
      { type: "wiki" },
      {
        type: "text",
        value: " e sui concetti collegati al calcolo del reddito da lavoro dipendente.",
      },
    ],
    [
      {
        type: "text",
        value: "Per verificare aliquote, scadenze e adempimenti, ti consigliamo di rivedere anche la documentazione ufficiale sui ",
      },
      { type: "gov" },
      { type: "text", value: "." },
    ],
  ],
);

const PAGE_EXTERNAL_REFERENCES: Record<string, PageExternalReferences> = {
  [HOME_SLUG]: HOME_EXTERNAL_REFERENCES,
  [IRPEF_PAGE_SLUG]: refs(
    {
      href: "https://it.wikipedia.org/wiki/IRPEF",
      anchor: "imposta sul reddito delle persone fisiche",
    },
    {
      href: "https://www.agenziaentrate.gov.it/portale/schede/strumenti/faq/faq-delle-agenzie-schede/faq-irpef-imposte-reddeiti-persone-fisiche-",
      anchor: "regime fiscale dei redditi",
    },
    [
      [
        {
          type: "text",
          value:
            "I contenuti di questa sezione descrivono le aliquote e le regole IRPEF utilizzate dal nostro calcolatore.",
        },
      ],
      [
        {
          type: "text",
          value: "Per approfondire il funzionamento dell'",
        },
        { type: "wiki" },
        {
          type: "text",
          value: ", puoi consultare risorse esterne aggiornate sull'argomento.",
        },
      ],
      [
        {
          type: "text",
          value: "Per confermare scaglioni, detrazioni e adempimenti, consulta anche la ",
        },
        { type: "gov" },
        { type: "text", value: " prevista per i contribuenti." },
      ],
    ],
  ),
  [CCNL_COMMERCIO_PAGE_SLUG]: refs(
    {
      href: "https://it.wikipedia.org/wiki/Contratto_collettivo_nazionale_di_lavoro",
      anchor: "contratto collettivo nazionale di lavoro",
    },
    {
      href: "https://www.lavoro.gov.it/temi-e-priorita/ccnl/pages/ccnl",
      anchor: "normativa sui contratti collettivi",
    },
    [
      [
        {
          type: "text",
          value:
            "Le tabelle e le spiegazioni riportate qui riflettono i criteri che il nostro strumento applica al CCNL Commercio.",
        },
      ],
      [
        {
          type: "text",
          value: "Se vuoi saperne di più sul ",
        },
        { type: "wiki" },
        {
          type: "text",
          value: ", puoi approfondire con fonti esterne dedicate al settore.",
        },
      ],
      [
        {
          type: "text",
          value: "Per verificare testi ufficiali e aggiornamenti, consulta anche la ",
        },
        { type: "gov" },
        { type: "text", value: " pubblicata dall'ente competente." },
      ],
    ],
  ),
  [TREDICESIMA_PAGE_SLUG]: refs(
    {
      href: "https://it.wikipedia.org/wiki/Tredicesima",
      anchor: "tredicesima mensilità",
    },
    {
      href: "https://www.inps.it/prestazioni-servizi/faq-domande-frequenti-0",
      anchor: "prestazioni e servizi previdenziali",
    },
    [
      [
        {
          type: "text",
          value:
            "Le informazioni di questa sezione spiegano come il nostro calcolatore stima la tredicesima e le voci collegate.",
        },
      ],
      [
        {
          type: "text",
          value: "Per approfondire il tema della ",
        },
        { type: "wiki" },
        {
          type: "text",
          value: ", puoi consultare risorse esterne aggiornate.",
        },
      ],
      [
        {
          type: "text",
          value: "Per chiarimenti su obblighi e procedure, rivedi anche le ",
        },
        { type: "gov" },
        { type: "text", value: " messe a disposizione online." },
      ],
    ],
  ),
  [BUSTA_PAGA_PAGE_SLUG]: refs(
    {
      href: "https://it.wikipedia.org/wiki/Busta_paga",
      anchor: "busta paga",
    },
    {
      href: "https://www.inps.it/",
      anchor: "contributi e detrazioni in busta paga",
    },
    [
      [
        {
          type: "text",
          value:
            "I contenuti di questa pagina riassumono i dati e le voci tipiche che il nostro strumento considera nel calcolo del netto.",
        },
      ],
      [
        {
          type: "text",
          value: "Se desideri approfondire, puoi leggere di più sulla ",
        },
        { type: "wiki" },
        {
          type: "text",
          value: " e sui suoi elementi principali.",
        },
      ],
      [
        {
          type: "text",
          value: "Per verificare aliquote e adempimenti, consulta anche le informazioni ufficiali su ",
        },
        { type: "gov" },
        { type: "text", value: "." },
      ],
    ],
  ),
  [CONTACT_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
  [ABOUT_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
  [AUTHOR_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
  [PRIVACY_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
  [TERMS_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
  [DISCLAIMER_PAGE_SLUG]: HOME_EXTERNAL_REFERENCES,
};

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") {
    return HOME_SLUG;
  }

  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function getExternalReferencesForPath(pathname: string): PageExternalReferences {
  return PAGE_EXTERNAL_REFERENCES[normalizePathname(pathname)] ?? HOME_EXTERNAL_REFERENCES;
}
