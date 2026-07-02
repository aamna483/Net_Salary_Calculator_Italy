export const SITE_NAME = "NetPay Italia";
export const BRAND_NAME = "Calcolo Stipendio";
export const SITE_URL = "https://icalcolostipendionetto.it";
export const HOME_SLUG = "/";
export const SITE_META_TITLE =
  "Calcolo stipendio netto in Italia | Calcolatore dallo stipendio lordo a netto";
export const SITE_META_DESCRIPTION =
  "Calcolo stipendio netto in Italia per il 2026. Utilizza il nostro calcolatore di stipendio lordo-netto per stimare la retribuzione netta che riceverai a partire dallo stipendio lordo, inclusi i contributi INPS.";
export const SITE_FOCUS_KEYWORD = "calcolo stipendio netto";

export const IRPEF_PAGE_SLUG = "/scaglioni-irpef";
export const CCNL_COMMERCIO_PAGE_SLUG = "/ccnl-commercio";
export const TREDICESIMA_PAGE_SLUG = "/calcola-la-tredicesima";
export const BUSTA_PAGA_PAGE_SLUG = "/come-leggere-busta-paga";
export const CONTACT_PAGE_SLUG = "/contattaci";
export const ABOUT_PAGE_SLUG = "/chi-siamo";
export const PRIVACY_PAGE_SLUG = "/informativa-privacy";
export const TERMS_PAGE_SLUG = "/termini-e-condizioni";
export const DISCLAIMER_PAGE_SLUG = "/avvertenze-legali";
export const IRPEF_PAGE_META_TITLE =
  "Scaglioni IRPEF in Italia | Aliquote, calcolo e guida fiscale";
export const IRPEF_PAGE_META_DESCRIPTION =
  "Scopri gli ultimi Scaglioni IRPEF in Italia per il periodo 2025-2026. Scopri le aliquote attuali, come viene calcolato l'IRPEF, le detrazioni e le ultime riforme fiscali.";
export const IRPEF_PAGE_FOCUS_KEYWORD = "Scaglioni IRPEF";
export const CCNL_COMMERCIO_PAGE_META_TITLE =
  "CCNL Commercio: Tabelle Retributive, Livelli e Stipendi";
export const CCNL_COMMERCIO_PAGE_META_DESCRIPTION =
  "Scopri il CCNL Commercio 2026: tabelle retributive, livelli di inquadramento, stipendi netti, apprendistato e benefit per i lavoratori.";
export const CCNL_COMMERCIO_PAGE_FOCUS_KEYWORD = "ccnl commercio";
export const TREDICESIMA_PAGE_META_TITLE =
  "Calcolo della 13ª e 14ª mensilità e del TFR | Guida a tasse e importi";
export const TREDICESIMA_PAGE_META_DESCRIPTION =
  "Calcola la tredicesima quattordicesima mensilità e calcolo del TFR online. Scopri come viene calcolato il TFR, a quanto ammonta la tassazione, le stime dello stipendio netto e alcuni esempi pratici.";
export const TREDICESIMA_PAGE_FOCUS_KEYWORD = "Calcola la tredicesima";
export const BUSTA_PAGA_PAGE_META_TITLE =
  "Come leggere busta paga: Comprendere stipendio, detrazioni e tasse";
export const BUSTA_PAGA_PAGE_META_DESCRIPTION =
  "Imparare come leggere busta paga. Con la nostra guida, potrai comprendere la differenza tra retribuzione lorda e netta, le detrazioni salariali, i codici fiscali, le voci retributive e i calcoli della busta paga.";
export const BUSTA_PAGA_PAGE_FOCUS_KEYWORD = "Come leggere busta paga";
/** @deprecated Use SITE_META_DESCRIPTION */
export const SITE_DESCRIPTION = SITE_META_DESCRIPTION;

export const IRPEF_BRACKETS = [
  { limit: 28000, rate: 0.23 },
  { limit: 50000, rate: 0.33 },
  { limit: Infinity, rate: 0.43 },
] as const;

export const INPS_RATE_STANDARD = 0.0919;
export const INPS_RATE_APPRENTICESHIP = 0.0584;
export const DEFAULT_MUNICIPAL_RATE = 0.008;

export const CONTRACT_TYPES = [
  { value: "full-time-permanent", label: "Tempo indeterminato, tempo pieno" },
  { value: "full-time-fixed", label: "Tempo determinato, tempo pieno" },
  { value: "apprenticeship", label: "Apprendistato" },
  { value: "part-time-permanent", label: "Part-time, tempo indeterminato" },
  { value: "part-time-fixed", label: "Part-time, tempo determinato" },
] as const;

export const MONTHLY_PAYMENTS = [12, 13, 14] as const;

export const BONUS100_MODES = [
  { value: "auto", label: "Automatico" },
  { value: "yes", label: "Forza Sì" },
  { value: "no", label: "Forza No" },
] as const;

export type Bonus100Mode = (typeof BONUS100_MODES)[number]["value"];

export type ContractType = (typeof CONTRACT_TYPES)[number]["value"];

export const NAV_LINKS = [
  { href: IRPEF_PAGE_SLUG, label: "Scaglioni IRPEF" },
  { href: CCNL_COMMERCIO_PAGE_SLUG, label: "CCNL Commercio" },
  { href: TREDICESIMA_PAGE_SLUG, label: "Calcola La Tredicesima" },
  { href: BUSTA_PAGA_PAGE_SLUG, label: "Come Leggere Busta Paga" },
] as const;

export const AUTHOR_PAGE_SLUG = "/autore";

export const FOOTER_NAV = NAV_LINKS;

export const LEGAL_LINKS = [
  { href: PRIVACY_PAGE_SLUG, label: "Informativa sulla privacy" },
  { href: TERMS_PAGE_SLUG, label: "Termini e condizioni" },
  { href: DISCLAIMER_PAGE_SLUG, label: "Avvertenze legali" },
] as const;

export const FOOTER_INFO_LINKS = [
  { href: CONTACT_PAGE_SLUG, label: "Contattaci" },
  { href: ABOUT_PAGE_SLUG, label: "Chi siamo" },
  { href: AUTHOR_PAGE_SLUG, label: "Autore" },
] as const;

export const SOCIAL_LINKS = [
  { href: "https://youtube.com", label: "YouTube", platform: "youtube" as const },
  { href: "https://facebook.com", label: "Facebook", platform: "facebook" as const },
  { href: "https://instagram.com", label: "Instagram", platform: "instagram" as const },
  { href: "https://x.com", label: "X", platform: "x" as const },
  { href: "https://reddit.com", label: "Reddit", platform: "reddit" as const },
  { href: "https://quora.com", label: "Quora", platform: "quora" as const },
  { href: "https://pinterest.com", label: "Pinterest", platform: "pinterest" as const },
] as const;
