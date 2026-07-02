import { siteImage } from "@/lib/site-image";

export const IRPEF_IMAGES = {
  hero: siteImage(
    "/images/irpef/irpef-hero-wide.webp",
    "Scaglioni IRPEF e imposta sul reddito in Italia",
    "Immagine introduttiva sugli scaglioni IRPEF e sulle aliquote fiscali per le persone fisiche in Italia."
  ),
  residents: siteImage(
    "/images/irpef/irpef-residents.webp",
    "Residenza fiscale in Italia",
    "Contribuenti residenti in Italia soggetti a IRPEF e addizionali regionali e comunali."
  ),
  nonResidents: siteImage(
    "/images/irpef/irpef-non-residents-tax.webp",
    "Documenti fiscali italiani per contribuenti non residenti",
    "Passaporto, documenti fiscali e riferimenti territoriali per soggetti non residenti con redditi in Italia."
  ),
  brackets: siteImage(
    "/images/irpef/irpef-brackets.webp",
    "Scaglioni IRPEF 2026",
    "Tabelle e fasce di reddito IRPEF con aliquote progressive applicate nel 2026."
  ),
  historical: siteImage(
    "/images/irpef/irpef-historical.webp",
    "Evoluzione storica degli scaglioni IRPEF in Italia",
    "Andamento nel tempo delle aliquote e delle riforme fiscali dell'imposta sul reddito."
  ),
  calculation: siteImage(
    "/images/irpef/irpef-calculation.webp",
    "Calcolo del reddito imponibile IRPEF",
    "Passaggi per determinare il reddito imponibile e l'imposta IRPEF dovuta."
  ),
  family: siteImage(
    "/images/irpef/irpef-family.webp",
    "Detrazioni per familiari a carico",
    "Famiglia e carichi fiscali ammessi alle detrazioni IRPEF per coniuge e figli a carico."
  ),
  taxTypes: siteImage(
    "/images/irpef/irpef-tax-types.webp",
    "Tipologie di tasse in Italia",
    "Panoramica delle principali imposte e tributi che incidono sul reddito dei lavoratori."
  ),
} as const;
