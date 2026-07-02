import { siteImage } from "@/lib/site-image";

export const CCNL_IMAGES = {
  whatIs: siteImage(
    "/images/ccnl/ccnl-commerce-contract.webp",
    "Contratto collettivo nazionale di lavoro commercio e terziario",
    "Professionista del settore commercio legata al CCNL che regola stipendi, orari e diritti dei dipendenti."
  ),
  salaryTable: siteImage(
    "/images/ccnl/ccnl-salary-tables.webp",
    "Tabelle retributive CCNL commercio 2026",
    "Tabelle salariali del CCNL Commercio con minimi retributivi per livello e categoria."
  ),
  levels: siteImage(
    "/images/ccnl/ccnl-levels.webp",
    "Livelli e progressione di carriera CCNL commercio",
    "Schema dei livelli contrattuali e della progressione retributiva nel CCNL Commercio."
  ),
  metalmeccanico: siteImage(
    "/images/ccnl/ccnl-metalmeccanico.webp",
    "CCNL metalmeccanico e tabelle salariali 2026",
    "Lavoratori metalmeccanici con riferimento alle tabelle retributive del settore."
  ),
  welfare: siteImage(
    "/images/ccnl/ccnl-welfare.webp",
    "Welfare e prestazioni assistenziali metalmeccanici 2026",
    "Benefit, welfare aziendale e prestazioni assistenziali previste dal CCNL metalmeccanico."
  ),
  salaryComponents: siteImage(
    "/images/ccnl/ccnl-salary-components.webp",
    "Retribuzione base, EDR e contingenza CCNL commercio",
    "Componenti della retribuzione CCNL: minimo tabellare, EDR, contingenza e altri elementi."
  ),
  extraPayments: siteImage(
    "/images/ccnl/ccnl-extra-payments.webp",
    "Tredicesima e quattordicesima mensilità CCNL commercio",
    "Mensilità aggiuntive previste dal CCNL Commercio, inclusa la gratifica natalizia."
  ),
  apprenticeship: siteImage(
    "/images/ccnl/ccnl-apprenticeship.webp",
    "Contratti di apprendistato CCNL commercio",
    "Giovani in apprendistato con riferimento alle regole retributive del CCNL Commercio."
  ),
  comparison: siteImage(
    "/images/ccnl/ccnl-comparison.webp",
    "Confronto tra accordi CCNL in Italia",
    "Confronto tra i principali contratti collettivi nazionali e le loro differenze retributive."
  ),
} as const;
