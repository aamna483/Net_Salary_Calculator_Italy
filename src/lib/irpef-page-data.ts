export type IrpefBracketRow = { range: string; rate: string };

export type IrpefProgressiveRow = {
  band: string;
  rate: string;
  income: string;
  taxCalc: string;
  effectiveRate: string;
};

export const IRPEF_BRACKETS_2026: IrpefBracketRow[] = [
  { range: "Fino a 28.000 euro", rate: "23%" },
  { range: "Da 28.001 a 50.000 euro", rate: "33%" },
  { range: "Oltre 50.000 euro", rate: "43%" },
];

export const IRPEF_BRACKETS_2025: IrpefBracketRow[] = [
  { range: "Fino a 28.000 euro", rate: "23%" },
  { range: "Da 28.001 a 50.000 euro", rate: "35%" },
  { range: "Oltre 50.000 euro", rate: "43%" },
];

export const IRPEF_BRACKETS_2024: IrpefBracketRow[] = [
  { range: "Fino a 28.000 euro", rate: "23%" },
  { range: "Da 28.001 a 50.000 euro", rate: "35%" },
  { range: "Oltre 50.000 euro", rate: "43%" },
];

export const IRPEF_PROGRESSIVE_2025: IrpefProgressiveRow[] = [
  {
    band: "Fino a 28.000 euro",
    rate: "23%",
    income: "28.000 euro",
    taxCalc: "6.440 €",
    effectiveRate: "23,00%",
  },
  {
    band: "Da €28.001 a €50.000 (compresa la prima fascia)",
    rate: "35%",
    income: "€50.000",
    taxCalc: "€6.440 + €7.700 = €14.140",
    effectiveRate: "28,28%",
  },
  {
    band: "Oltre 50.000 euro",
    rate: "43%",
    income: "Oltre 50.000 euro",
    taxCalc: "6.440 € + 7.700 € + 43% × (Reddito − 50.000 €)",
    effectiveRate: "Variabile",
  },
];

export const IRPEF_BRACKETS_2022_FIVE: IrpefBracketRow[] = [
  { range: "Fino a 15.000 euro", rate: "23%" },
  { range: "Da 15.001 a 28.000 euro", rate: "27%" },
  { range: "Da 28.001 a 55.000 euro", rate: "38%" },
  { range: "Da 55.001 a 75.000 euro", rate: "41%" },
  { range: "Oltre 75.000 euro", rate: "43%" },
];

export const IRPEF_BRACKETS_2022_FOUR: IrpefBracketRow[] = [
  { range: "Fino a 15.000 euro", rate: "23%" },
  { range: "Da 15.001 a 28.000 euro", rate: "25%" },
  { range: "Da 28.001 a 50.000 euro", rate: "35%" },
  { range: "Oltre 50.000 euro", rate: "43%" },
];

export const IRPEF_BRACKETS_2023: IrpefBracketRow[] = [
  { range: "Fino a 15.000 euro", rate: "23%" },
  { range: "Da 15.001 a 28.000 euro", rate: "25%" },
  { range: "Da 28.001 a 50.000 euro", rate: "35%" },
  { range: "Oltre 50.000 euro", rate: "43%" },
];

export const IRPEF_HERO_STATS = [
  { label: "Prima fascia", value: "23%", sub: "fino a € 28.000" },
  { label: "Seconda fascia", value: "33%", sub: "€ 28.001 – 50.000" },
  { label: "Terza fascia", value: "43%", sub: "oltre € 50.000" },
] as const;

export const IRPEF_RESIDENT_CRITERIA = [
  "Iscrizione nell'anagrafe della popolazione italiana",
  "Residenza abituale in Italia",
  "Centro degli interessi vitali o legami economici in Italia",
  "Domicilio civile stabilito in Italia",
] as const;

export const IRPEF_INCOME_CATEGORIES = [
  "Reddito da lavoro dipendente",
  "Reddito da lavoro autonomo",
  "Reddito d'impresa",
  "Reddito da investimenti",
  "Reddito da locazione",
  "Reddito di fonte estera",
  "Guadagni di capitale",
  "Reddito pensionistico",
] as const;

export const IRPEF_NON_RESIDENT_INCOME = [
  "Reddito da lavoro dipendente per attività svolta in Italia",
  "Reddito derivante dal settore immobiliare italiano",
  "Reddito d'impresa generato da fonti in Italia",
  "Reddito da terreni situati in territorio italiano",
  "Plusvalenze soggette alle norme fiscali italiane",
] as const;

export const IRPEF_CALC_STEPS = [
  {
    step: "01",
    title: "Reddito lordo totale",
    text: "Determina il reddito lordo annuo percepito da tutte le fonti imponibili.",
  },
  {
    step: "02",
    title: "Spese deducibili",
    text: "Sottrai le spese deducibili previste dalla normativa fiscale italiana.",
  },
  {
    step: "03",
    title: "Detrazioni e agevolazioni",
    text: "Applica detrazioni per lavoro dipendente, familiari a carico e altre agevolazioni.",
  },
  {
    step: "04",
    title: "Scaglioni IRPEF",
    text: "Calcola l'imposta progressiva su ciascuna fascia di reddito imponibile.",
  },
] as const;

export const IRPEF_TAX_TYPES = [
  {
    title: "Imposta Addizionale Regionale IRPEF Sul Reddito",
    text: "Imposta aggiuntiva applicata dalle regioni, calcolata come percentuale del reddito imponibile.",
    icon: "map" as const,
  },
  {
    title: "Imposta Sul Reddito Addizionale Comunale IRPEF",
    text: "Supplemento comunale fino allo 0,8% sul reddito, con rateizzazione e anticipo del 30%.",
    icon: "building" as const,
  },
  {
    title: "Aliquote Dell'imposta Sul Reddito Personale",
    text: "Imposta progressiva sul reddito delle persone fisiche, cuore del sistema fiscale italiano.",
    icon: "percent" as const,
  },
  {
    title: "Imposta Sul Valore Aggiunto (IVA)",
    text: "Imposta sui consumi applicata alla maggior parte di beni e servizi, riscossa per conto dello Stato.",
    icon: "receipt" as const,
  },
  {
    title: "Imposta Sul Patrimonio Netto",
    text: "Imposte su beni finanziari e immobili all'estero detenuti da residenti fiscali italiani (IVAFE / IVIE).",
    icon: "landmark" as const,
  },
  {
    title: "Imposta Di Successione e Imposta Sulle Donazioni",
    text: "Imposte sui trasferimenti di beni per successione o donazione, con aliquote variabili per grado di parentela.",
    icon: "users" as const,
  },
] as const;
