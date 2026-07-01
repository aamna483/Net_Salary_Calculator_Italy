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
  "Sono iscritti nell'anagrafe della popolazione italiana",
  "La loro residenza abituale si trova in Italia",
  "Il centro dei loro interessi vitali, dei loro legami personali o delle loro connessioni economiche si trova in Italia",
  "Il loro domicilio, secondo la definizione del diritto civile, è stabilito in Italia",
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
  "Reddito da lavoro dipendente percepito per attività svolta in Italia",
  "Reddito derivante dal settore immobiliare italiano",
  "Reddito d'impresa generato da fonti in Italia",
  "Reddito generato da terreni situati in territorio italiano",
  "Plusvalenze soggette alle norme fiscali italiane",
] as const;

export const IRPEF_CALC_STEPS = [
  { step: "01", title: "Determinare il reddito lordo totale" },
  { step: "02", title: "Sottrarre le spese deducibili" },
  { step: "03", title: "Applicare detrazioni e agevolazioni fiscali" },
  { step: "04", title: "Calcola le imposte utilizzando le fasce di reddito IRPEF" },
] as const;

export const IRPEF_TAX_TYPES = [
  {
    title: "Imposta Addizionale Regionale IRPEF Sul Reddito",
    text: "L'imposta addizionale regionale IRPEF sul reddito è un'imposta aggiuntiva applicata dalle regioni italiane in aggiunta all'imposta nazionale sul reddito personale. L'aliquota applicabile varia a seconda della regione di residenza del contribuente e viene generalmente calcolata come percentuale del reddito imponibile.",
    icon: "map" as const,
  },
  {
    title: "Imposta Sul Reddito Addizionale Comunale IRPEF",
    text: "I comuni devono annunciare le tariffe per il nuovo anno; altrimenti, restano in vigore le tariffe dell'anno precedente. Dovrebbero inoltre applicarsi fino a 0,8% dell'imposta sul reddito. Viene riscosso il supplemento comunale e vengono effettuate undici rate per l'anno successivo. Tra marzo e novembre viene riscosso anche un anticipo del 30%. Similmente all'imposta sul reddito addizionale regionale IRPEF, viene calcolata in aggiunta alle aliquote nazionali dell'imposta sul reddito personale e varia a seconda del comune di residenza.",
    icon: "building" as const,
  },
  {
    title: "Aliquote Dell'imposta Sul Reddito Personale",
    text: "Le aliquote fiscali in Italia sono governate dal sistema fiscale IRPEF, che applica aliquote fiscali progressive al reddito individuale. Il sistema nazionale imposta sul reddito personale in Italia è una delle imposte più significative pagate dai residenti e da alcuni non residenti che percepiscono redditi di fonte italiana.",
    icon: "percent" as const,
  },
  {
    title: "Imposta Sul Valore Aggiunto (IVA)",
    text: "L'IVA, nota in Italia come imposta sui consumi, è un'imposta applicata alla maggior parte dei beni e servizi. L'IVA viene riscossa dalle imprese per conto dello Stato ed è inclusa nel prezzo pagato dal consumatore finale.",
    icon: "receipt" as const,
  },
  {
    title: "Imposta Sul Patrimonio Netto",
    text: "In Italia non è prevista un'imposta generale sul patrimonio netto. Tuttavia, i residenti che detengono beni all'estero possono essere soggetti all'IVAFE (imposta sui beni finanziari) o all'IVIE (imposta sugli immobili all'estero). Queste imposte sono concepite per garantire che i contribuenti paghino le tasse se possiedono un patrimonio superiore alla media o se il loro reddito supera una determinata soglia.",
    icon: "landmark" as const,
  },
  {
    title: "Imposta Di Successione e Imposta Sulle Donazioni",
    text: "Queste imposte di successione e donazione sono dovute quando i beni vengono trasferiti da una persona deceduta a un suo parente di sangue. L'importo di imposta di successione in Italia dipende dal rapporto tra il beneficiario e il defunto, nonché dal valore dei beni ereditati. Simile all'imposta di successione, l'imposta sulle donazioni applicabile dipende dal rapporto tra donatore e ricevente.",
    icon: "users" as const,
  },
] as const;
