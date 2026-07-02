import { siteImage } from "@/lib/site-image";

export const TREDICESIMA_IMAGES = {
  eligibility: siteImage(
    "/images/tredicesima/tredicesima-eligibility.webp",
    "Dipendenti con diritto alla tredicesima mensilità",
    "Team di dipendenti che hanno diritto alla tredicesima secondo contratto e anzianità di servizio."
  ),
  calculation: siteImage(
    "/images/tredicesima/tredicesima-calculation.webp",
    "Formula di calcolo della tredicesima mensilità",
    "Esempio visivo della formula per calcolare la tredicesima in base alla retribuzione annua."
  ),
  examples: siteImage(
    "/images/tredicesima/tredicesima-examples.webp",
    "Esempi di calcolo della tredicesima mensilità",
    "Casi pratici di calcolo della tredicesima con importi lordi e netti di riferimento."
  ),
  partialYear: siteImage(
    "/images/tredicesima/tredicesima-partial-year.webp",
    "Tredicesima proporzionale per meno di 12 mesi lavorati",
    "Calcolo della tredicesima maturata in proporzione ai mesi effettivamente lavorati nell'anno."
  ),
  factors: siteImage(
    "/images/tredicesima/tredicesima-factors.webp",
    "Fattori che influenzano il calcolo della tredicesima",
    "Variabili che modificano l'importo della tredicesima: RAL, mensilità, assenze e CCNL."
  ),
  quattordicesima: siteImage(
    "/images/tredicesima/tredicesima-quattordicesima.webp",
    "Quattordicesima mensilità e bonus estivo",
    "Pagamento aggiuntivo previsto da alcuni CCNL, spesso erogato a giugno o luglio."
  ),
  tfr: siteImage(
    "/images/tredicesima/tredicesima-tfr.webp",
    "TFR e indennità di fine rapporto",
    "Accumulo del trattamento di fine rapporto maturato durante il rapporto di lavoro."
  ),
  taxation: siteImage(
    "/images/tredicesima/tredicesima-taxation.webp",
    "Tassazione tredicesima, quattordicesima e TFR",
    "Ritenute fiscali e contributive su mensilità aggiuntive e sul TFR."
  ),
} as const;
