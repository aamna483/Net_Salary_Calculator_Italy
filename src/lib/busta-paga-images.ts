import { siteImage } from "@/lib/site-image";

export const BUSTA_PAGA_IMAGES = {
  whatIs: siteImage(
    "/images/busta-paga/busta-paga-document.webp",
    "Documento busta paga italiana",
    "Esempio di cedolino paga con voci di competenza, trattenute e netto da percepire."
  ),
  requiredInfo: siteImage(
    "/images/busta-paga/busta-paga-sections.webp",
    "Sezioni obbligatorie della busta paga italiana",
    "Aree informative che ogni cedolino deve contenere: anagrafica, retribuzione, trattenute e contributi."
  ),
  taxCode: siteImage(
    "/images/busta-paga/busta-paga-tax-code.webp",
    "Busta paga con codice fiscale e codice tributario",
    "Dettaglio delle ritenute IRPEF e del codice tributario utilizzato dal datore di lavoro."
  ),
  terms: siteImage(
    "/images/busta-paga/busta-paga-terms.webp",
    "Termini comuni sulla busta paga italiana",
    "Glossario visivo delle voci ricorrenti nel cedolino paga dei dipendenti italiani."
  ),
} as const;
