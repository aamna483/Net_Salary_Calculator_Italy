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
  label: string;
};

export type PageExternalReferences = {
  wikipedia: ExternalReference;
  government: ExternalReference;
};

const HOME_EXTERNAL_REFERENCES: PageExternalReferences = {
  wikipedia: {
    href: "https://it.wikipedia.org/wiki/Retribuzione",
    label: "Retribuzione (Wikipedia)",
  },
  government: {
    href: "https://www.inps.it/",
    label: "INPS",
  },
};

const PAGE_EXTERNAL_REFERENCES: Record<string, PageExternalReferences> = {
  [HOME_SLUG]: HOME_EXTERNAL_REFERENCES,
  [IRPEF_PAGE_SLUG]: {
    wikipedia: {
      href: "https://it.wikipedia.org/wiki/IRPEF",
      label: "IRPEF (Wikipedia)",
    },
    government: {
      href: "https://www.agenziaentrate.gov.it/portale/schede/strumenti/faq/faq-delle-agenzie-schede/faq-irpef-imposte-reddeiti-persone-fisiche-",
      label: "Agenzia delle Entrate — IRPEF",
    },
  },
  [CCNL_COMMERCIO_PAGE_SLUG]: {
    wikipedia: {
      href: "https://it.wikipedia.org/wiki/Contratto_collettivo_nazionale_di_lavoro",
      label: "CCNL (Wikipedia)",
    },
    government: {
      href: "https://www.lavoro.gov.it/temi-e-priorita/ccnl/pages/ccnl",
      label: "Ministero del Lavoro — CCNL",
    },
  },
  [TREDICESIMA_PAGE_SLUG]: {
    wikipedia: {
      href: "https://it.wikipedia.org/wiki/Tredicesima",
      label: "Tredicesima (Wikipedia)",
    },
    government: {
      href: "https://www.inps.it/prestazioni-servizi/faq-domande-frequenti-0",
      label: "INPS — Prestazioni e servizi",
    },
  },
  [BUSTA_PAGA_PAGE_SLUG]: {
    wikipedia: {
      href: "https://it.wikipedia.org/wiki/Busta_paga",
      label: "Busta paga (Wikipedia)",
    },
    government: {
      href: "https://www.inps.it/",
      label: "INPS",
    },
  },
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
