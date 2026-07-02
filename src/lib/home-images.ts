import { siteImage } from "@/lib/site-image";

export const HOME_IMAGES = {
  hero: siteImage(
    "/images/hero-background-wide.webp",
    "Calcolo stipendio netto in Italia con busta paga e documenti fiscali",
    "Immagine di sfondo che rappresenta il calcolo dello stipendio lordo-netto per dipendenti italiani nel 2026."
  ),
  lordoNetto: siteImage(
    "/images/lordo-netto-calcolo.webp",
    "Conversione da stipendio lordo a netto con busta paga e calcolatrice",
    "Illustrazione del passaggio dallo stipendio lordo allo stipendio netto con busta paga, calcolatrice e detrazioni fiscali."
  ),
  salaryExamples: siteImage(
    "/images/salary-examples-bg.webp",
    "Esempi di calcolo stipendio lordo netto",
    "Sfondo visivo per gli esempi pratici di conversione tra stipendio lordo e netto in Italia."
  ),
  ralConversion: siteImage(
    "/images/ral-conversion.webp",
    "Busta paga e calcolo da RAL a stipendio netto",
    "Documento di busta paga utilizzato per convertire la retribuzione annua lorda in stipendio netto mensile."
  ),
  netImportance: siteImage(
    "/images/net-salary-importance.webp",
    "Pianificazione del budget mensile in base allo stipendio netto",
    "Persona che pianifica le spese mensili partendo dall'importo netto percepito in busta paga."
  ),
  howItWorks: siteImage(
    "/images/home/how-it-works.webp",
    "Come utilizzare il calcolatore dello stipendio netto",
    "Guida visiva all'uso del calcolatore per stimare lo stipendio netto a partire dalla RAL."
  ),
  salaryBreakdown: siteImage(
    "/images/home/salary-breakdown.webp",
    "Composizione dello stipendio con INPS, IRPEF e netto",
    "Schema che mostra come RAL, contributi INPS, imposte IRPEF e addizionali determinano lo stipendio netto."
  ),
  salaryFactors: siteImage(
    "/images/home/salary-factors.webp",
    "Fattori che influenzano il calcolo dello stipendio netto",
    "Elementi che incidono sul netto in busta paga: contratto, regione, detrazioni e mensilità."
  ),
  ralExplainer: siteImage(
    "/images/home/ral-explainer.webp",
    "Retribuzione annua lorda RAL spiegata",
    "Concetto di RAL (retribuzione annua lorda) prima di imposte e contributi previdenziali."
  ),
  publicSector: siteImage(
    "/images/home/public-sector.webp",
    "Stipendi nel settore pubblico italiano",
    "Rappresentazione degli stipendi e delle retribuzioni nel pubblico impiego italiano."
  ),
} as const;
