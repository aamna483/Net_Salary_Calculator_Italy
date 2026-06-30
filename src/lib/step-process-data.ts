import {
  Calculator,
  Calendar,
  DollarSign,
  Globe,
  RefreshCw,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface StepProcessItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const STEP_PROCESS_ITEMS: StepProcessItem[] = [
  {
    icon: DollarSign,
    title: "Passaggio 1: Inserisci il tuo stipendio lordo",
    description:
      'Inserisci l\'importo dello stipendio lordo nel campo "Stipendio". Puoi inserire i tuoi guadagni prima che vengano detratte le tasse e i contributi previdenziali.',
  },
  {
    icon: Calendar,
    title: "Passaggio 2: Seleziona il tuo piano di pagamento",
    description:
      "Apri il menu a tendina e seleziona la frequenza di pagamento: all'anno (stipendio annuo o RAL), al mese, bisettimanale, quindicinale, alla settimana, al giorno, all'ora o trimestrale. Puoi calcolare stipendio netto mensile, reddito annuo e salari giornalieri e orari.",
  },
  {
    icon: Globe,
    title: "Passaggio 3: Seleziona il paese",
    description:
      "Nella parte superiore dello strumento sono disponibili diverse opzioni relative ai paesi. Seleziona la valuta appropriata dal menu a tendina. La calcolatrice supporta l'euro e altre valute principali, il che la rende versatile e adattabile a diverse esigenze.",
  },
  {
    icon: Settings,
    title: "Passaggio 4: Regolare le impostazioni aggiuntive",
    description:
      "Fai clic su 'Altre opzioni' per personalizzare il tuo calcolo. Potresti essere in grado di aggiungere ulteriori dettagli sullo stipendio che influenzano il risultato finale del calcolo stipendio netto Italia. È inoltre possibile regolare queste impostazioni aggiuntive fornendo ulteriori informazioni.",
  },
  {
    icon: RefreshCw,
    title: "Passaggio 5: Utilizzare il calcolo inverso",
    description:
      "Questo passaggio è facoltativo. Puoi anche saltarlo o sceglierlo se conosci già la tua retribuzione netta desiderata. Questo attiva il calcolo inverso (da netto a lordo). Questa funzione aiuta a determinare lo stipendio lordo necessario per raggiungere un determinato reddito netto.",
  },
  {
    icon: Calculator,
    title: "Passaggio 6: Calcola il tuo stipendio netto",
    description:
      "Fai clic sul pulsante Calcolare per visualizzare immediatamente i risultati stimati. Il calcolatore elabora le imposte applicabili, i contributi previdenziali e le detrazioni per fornire una stima dello stipendio da lordo a netto.",
  },
];

/** Index of the highlighted step (step 2). */
export const STEP_HIGHLIGHT_INDEX = 1;

/** Desktop top row: steps 1–3 */
export const STEP_DESKTOP_TOP = [0, 1, 2] as const;

/** Desktop bottom row: steps 6–5–4 */
export const STEP_DESKTOP_BOTTOM = [5, 4, 3] as const;

/** @deprecated Use STEP_DESKTOP_TOP + STEP_DESKTOP_BOTTOM */
export const STEP_DESKTOP_ORDER = [0, 1, 2, 5, 4, 3] as const;
