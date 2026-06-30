export type CcnlSalaryTableRow = {
  level: string;
  role: string;
  monthlyGross: string;
  netEstimate: string;
};

/** Stipendi lordi e netti stimati per livello — CCNL Commercio e Terziario (2026). */
export const CCNL_SALARY_TABLE_2026: CcnlSalaryTableRow[] = [
  {
    level: "1",
    role: "Manager, dirigenti di alto livello",
    monthlyGross: "€ 2.248",
    netEstimate: "€ 1.650 – 1.700",
  },
  {
    level: "2",
    role: "Dirigenti, impiegati con funzioni manageriali",
    monthlyGross: "€ 1.975",
    netEstimate: "€ 1.470 – 1.520",
  },
  {
    level: "3",
    role: "Impiegati con funzioni concettuali",
    monthlyGross: "€ 1.720",
    netEstimate: "€ 1.310 – 1.360",
  },
  {
    level: "4",
    role: "Impiegati esecutivi",
    monthlyGross: "€ 1.555",
    netEstimate: "€ 1.210 – 1.250",
  },
  {
    level: "5",
    role: "Impiegati qualificati",
    monthlyGross: "€ 1.420",
    netEstimate: "€ 1.120 – 1.160",
  },
  {
    level: "6",
    role: "Venditori, operai specializzati",
    monthlyGross: "€ 1.305",
    netEstimate: "€ 1.050 – 1.090",
  },
  {
    level: "7",
    role: "Operai comuni, addetti alle pulizie",
    monthlyGross: "€ 1.195",
    netEstimate: "€ 980 – € 1.020",
  },
];

export type CcnlLevelDetailRow = {
  level: string;
  annualRal: string;
  baseMonthlyGross: string;
  totalMonthlyGross: string;
  netMonthly: string;
  weeklyHours: string;
};

export const CCNL_LEVEL_DETAIL_2026: CcnlLevelDetailRow[] = [
  {
    level: "Livello quadro",
    annualRal: "35.000 – 38.000",
    baseMonthlyGross: "2.500 – 2.650",
    totalMonthlyGross: "2.700 – 2.900",
    netMonthly: "≈ 2.300 – 2.400",
    weeklyHours: "40 ore",
  },
  {
    level: "1° livello",
    annualRal: "30.000 – 31.000",
    baseMonthlyGross: "2.150",
    totalMonthlyGross: "2.300",
    netMonthly: "≈ 1.950 – 2.000",
    weeklyHours: "40 ore",
  },
  {
    level: "2° livello",
    annualRal: "27.000 – 28.000",
    baseMonthlyGross: "1.900",
    totalMonthlyGross: "2.050",
    netMonthly: "≈ 1.750 – 1.800",
    weeklyHours: "40 ore",
  },
  {
    level: "3° livello",
    annualRal: "24.000 – 25.000",
    baseMonthlyGross: "1.700",
    totalMonthlyGross: "1.850",
    netMonthly: "≈ 1.550 – 1.600",
    weeklyHours: "40 ore",
  },
  {
    level: "4° livello",
    annualRal: "22.000 – 23.000",
    baseMonthlyGross: "1.550",
    totalMonthlyGross: "1.700",
    netMonthly: "≈ 1.380 – 1.450",
    weeklyHours: "40 ore",
  },
  {
    level: "4° livello (40 ore settimanali)",
    annualRal: "23.500 – 24.000",
    baseMonthlyGross: "1.620",
    totalMonthlyGross: "1.780",
    netMonthly: "≈ 1.670",
    weeklyHours: "40 ore",
  },
  {
    level: "5° livello",
    annualRal: "20.000 – 21.000",
    baseMonthlyGross: "1.450",
    totalMonthlyGross: "1.600",
    netMonthly: "≈ 1.250 – 1.300",
    weeklyHours: "40 ore",
  },
  {
    level: "Quinto livello (40 ore settimanali)",
    annualRal: "21.500",
    baseMonthlyGross: "1.520",
    totalMonthlyGross: "1.680",
    netMonthly: "≈ 1.520",
    weeklyHours: "40 ore",
  },
  {
    level: "6° livello",
    annualRal: "18.500 – 19.000",
    baseMonthlyGross: "1.350",
    totalMonthlyGross: "1.480",
    netMonthly: "≈ 1.150 – 1.200",
    weeklyHours: "40 ore",
  },
  {
    level: "7° livello",
    annualRal: "17.500 – 18.000",
    baseMonthlyGross: "1.250",
    totalMonthlyGross: "1.380",
    netMonthly: "≈ 1.050 – 1.100",
    weeklyHours: "40 ore",
  },
];

export const CCNL_CLASSIFICATION_FACTORS = [
  { factor: "Competenze tecniche", description: "Conoscenze professionali richieste per il ruolo" },
  { factor: "Esperienza", description: "Anni di esperienza pratica" },
  { factor: "Autonomia", description: "Grado di autonomia decisionale" },
  { factor: "Responsabilità", description: "Ambito dei compiti assegnati" },
  { factor: "Funzioni di supervisione", description: "Gestione dei dipendenti o dei team" },
] as const;

export const CCNL_CAREER_PROGRESSION = [
  { factor: "Esperienza migliorata", impact: "Retribuzione più elevata" },
  { factor: "Certificazioni professionali", impact: "Opportunità di crescita salariale" },
  { factor: "Responsabilità aggiuntive", impact: "Idoneità alla promozione" },
  { factor: "Compiti di supervisione", impact: "Livello di classificazione superiore" },
  { factor: "Anzianità di servizio a lungo termine", impact: "Aumenti salariali incrementali" },
] as const;

export type CcnlMetalmeccanicoRow = {
  level: string;
  increase: string;
  minimumSalary: string;
};

export const CCNL_METALMECCANICO_2026: CcnlMetalmeccanicoRow[] = [
  {
    level: "D1 (precedentemente 1° e 2° livello)",
    increase: "42,91",
    minimumSalary: "1.784,94",
  },
  {
    level: "D2 (precedentemente 3° livello)",
    increase: "47,59",
    minimumSalary: "1.979",
  },
  {
    level: "C1 (precedentemente 3° Super Livello)",
    increase: "48,61",
    minimumSalary: "2.022",
  },
  {
    level: "C2 (precedentemente 4° livello)",
    increase: "49,64",
    minimumSalary: "2.065",
  },
  {
    level: "C3 (precedentemente 5° livello)",
    increase: "53,17",
    minimumSalary: "2.211",
  },
  {
    level: "B1 (precedentemente 5° livello)",
    increase: "56,99",
    minimumSalary: "2.370",
  },
  {
    level: "B2 (precedentemente 6° livello)",
    increase: "61,14",
    minimumSalary: "2.543",
  },
  {
    level: "B3 (precedentemente 7° livello)",
    increase: "68",
    minimumSalary: "2.839",
  },
  {
    level: "A1 (precedentemente 8° Livello / Quadro di riferimento)",
    increase: "69,89",
    minimumSalary: "2.907",
  },
];

export const CCNL_METALMECCANICO_WELFARE = [
  {
    area: "Assistenza sanitaria",
    benefit: "Accesso a programmi sanitari supplementari",
  },
  {
    area: "Contributi pensionistici",
    benefit: "Supporto aggiuntivo per la pianificazione pensionistica",
  },
  {
    area: "Formazione professionale",
    benefit: "Opportunità di sviluppo delle competenze",
  },
  {
    area: "Assistenza familiare",
    benefit: "Benefici a sostegno dei dipendenti e dei loro familiari a carico",
  },
  {
    area: "Sicurezza sul lavoro",
    benefit: "Iniziative in materia di salute e sicurezza",
  },
  {
    area: "Formazione continua",
    benefit: "Programmi di sviluppo professionale",
  },
] as const;

export const CCNL_EXTRA_MONTHLY_PAYMENTS = [
  {
    payment: "Tredicesima mensilità",
    purpose: "Bonus natalizio maturato durante l'anno",
    period: "Dicembre",
  },
  {
    payment: "Quattordicesima mensilità",
    purpose: "Beneficio aggiuntivo sulla retribuzione annua",
    period: "Periodo estivo",
  },
] as const;

export const CCNL_HERO_STATS = [
  { label: "Livelli", value: "1–7", sub: "inquadramento" },
  { label: "Mensilità", value: "13", sub: "standard commercio" },
  { label: "Aggiornamento", value: "2026", sub: "tabelle indicative" },
] as const;

export const CCNL_BENEFITS = [
  {
    title: "EDR / Superminimo",
    text: "Elemento distinto retribuzione che integra il minimo tabellare in base a politiche aziendali e anzianità.",
  },
  {
    title: "Welfare aziendale",
    text: "Buoni pasto, fringe benefit, rimborsi e piattaforme welfare concordate a livello contrattuale o aziendale.",
  },
  {
    title: "Premi di risultato",
    text: "Componenti variabili legate a obiettivi individuali o aziendali, con trattamento fiscale dedicato.",
  },
  {
    title: "Formazione e crescita",
    text: "Percorsi di upskilling, apprendistato professionalizzante e avanzamenti di livello previsti dal CCNL.",
  },
] as const;

export const CCNL_APPRENTICESHIP_ROWS = [
  { period: "1°–2° anno", rate: "80% del minimo", inps: "5,84%" },
  { period: "3° anno", rate: "90% del minimo", inps: "5,84%" },
  { period: "4° anno (se previsto)", rate: "100% del minimo", inps: "9,19%" },
] as const;

export const CCNL_COMPARISON_ROWS = [
  {
    agreement: "Contratto collettivo di lavoro",
    sector: "Vendita al dettaglio, all'ingrosso, servizi",
    apprenticeship: "SÌ",
    salaryLevels: "dal 1° al 7° livello",
    featured: true,
  },
  {
    agreement: "Social Cooperative CCNL",
    sector: "Servizi sociali e assistenza",
    apprenticeship: "SÌ",
    salaryLevels: "livelli specifici di settore",
    featured: false,
  },
  {
    agreement: "Livelli contrattuali di lavorazione dei metalli",
    sector: "Produzione e ingegneria",
    apprenticeship: "SÌ",
    salaryLevels: "Classificazioni A, B, C",
    featured: false,
  },
  {
    agreement: "CCNL del settore edile",
    sector: "Costruzione ed edilizia",
    apprenticeship: "SÌ",
    salaryLevels: "livelli basati sul commercio",
    featured: false,
  },
  {
    agreement: "CCNL bancaria",
    sector: "settore bancario e finanziario",
    apprenticeship: "Limitato",
    salaryLevels: "Aree professionali",
    featured: false,
  },
  {
    agreement: "CCNL dell'industria alimentare",
    sector: "Produzione alimentare",
    apprenticeship: "SÌ",
    salaryLevels: "Classificazioni di produzione",
    featured: false,
  },
  {
    agreement: "CCNL farmaceutica chimica",
    sector: "industria farmaceutica e chimica",
    apprenticeship: "SÌ",
    salaryLevels: "Livelli tecnici e scientifici",
    featured: false,
  },
  {
    agreement: "CCNL dell'industria tessile",
    sector: "Produzione tessile e di abbigliamento",
    apprenticeship: "SÌ",
    salaryLevels: "Livelli di produzione e tecnici",
    featured: false,
  },
  {
    agreement: "Gomma Plastica CCNL",
    sector: "Produzione di gomma e plastica",
    apprenticeship: "SÌ",
    salaryLevels: "Classificazioni di produzione",
    featured: false,
  },
] as const;

export const CCNL_FAQ_ITEMS = [
  {
    question: "D1: Cos'è un CCNL (Contratto Collettivo Nazionale di Lavoro)?",
    answer:
      "Un CCNL è un contratto tra associazioni di datori di lavoro e dipendenti che stabilisce standard minimi di impiego per i lavoratori di uno specifico settore.",
  },
  {
    question: "Qual è lo stipendio base previsto dal CCNL Commercio per livello?",
    answer:
      "Lo stipendio base è la retribuzione contrattuale più bassa che un dipendente percepisce. Livelli più elevati generalmente corrispondono a maggiori responsabilità e a retribuzioni più alte.",
  },
  {
    question: "Come si calcola lo stipendio nel CCNL Metalmeccanico?",
    answer:
      "Lo stipendio nel CCNL Metalmeccanico viene calcolato in base al livello di inquadramento professionale del dipendente, all'esperienza e alle indennità contrattuali previste.",
  },
  {
    question: "Quanti livelli ci sono nel CCNL Commerce?",
    answer:
      "Il ccnl commercio generalmente comprende sette livelli professionali utilizzati per classificare i dipendenti in base alle loro mansioni, esperienza e responsabilità. Nel settore commerciale, i 7 livelli chiariscono l'intera struttura.",
  },
  {
    question: "Cos'è l'apprendistato professionalizzante?",
    answer:
      "Un apprendistato professionalizzante è un contratto di lavoro basato sulla formazione che consente ai lavoratori di acquisire competenze pratiche insieme a uno stipendio. Gli apprendisti ricevono una formazione strutturata che supporta lo sviluppo della carriera.",
  },
  {
    question: "Qual è l'aliquota INPS in apprendistato (5,84%)?",
    answer:
      "L'aliquota è pari al 5,84% e si riferisce all'aliquota ridotta dei contributi previdenziali. Tale aliquota è applicabile per tutta la durata del periodo di formazione e fino all'assunzione a tempo indeterminato.",
  },
  {
    question: "Quali CCNL prevedono la quattordicesima?",
    answer:
      "In Italia, la quattordicesima mensilità non è garantita da tutti i contratti collettivi. È prevista in modo esplicito dal CCNL Commercio, dove viene generalmente corrisposta nel mese di giugno o luglio come bonus estivo. È inclusa anche nel CCNL Turismo e nel CCNL Pubblici Esercizi. Al contrario, il CCNL Metalmeccanico non prevede la quattordicesima: i lavoratori di quel settore devono verificare il proprio contratto individuale per conoscere i benefit aggiuntivi spettanti.",
  },
  {
    question: "Quali sono le tabelle retributive del CCNL?",
    answer:
      "Le tabelle retributive stabiliscono i salari minimi contrattuali applicabili ai dipendenti di un settore specifico. Queste fasce retributive variano in base alla qualifica, al livello di esperienza e alle responsabilità.",
  },
  {
    question: "Come influisce il CCNL sul calcolo dello stipendio netto?",
    answer:
      "Sì, il contratto collettivo nazionale di lavoro influisce sullo stipendio netto perché stabilisce lo stipendio lordo minimo del dipendente, le indennità, i bonus e i pagamenti aggiuntivi.",
  },
  {
    question: "Cosa cambia tra tempo determinato e indeterminato?",
    answer:
      "Un contratto a tempo determinato prevede una data di scadenza predefinita. Un contratto a tempo indeterminato, invece, non ha una data di scadenza specificata. I contratti a tempo indeterminato sono considerati più affidabili, in quanto garantiscono sicurezza del posto di lavoro e opportunità a lungo termine.",
  },
  {
    question: "Posso passare da apprendistato a tempo indeterminato?",
    answer:
      "Sì. I dipendenti assunti con un contratto di apprendistato nel ccnl commercio, dopo aver completato con successo il periodo di formazione, possono passare a un contratto a tempo indeterminato.",
  },
  {
    question: "Dove trovo il CCNL aggiornato 2026?",
    answer:
      "È possibile trovare le versioni più recenti degli accordi, tra cui ccnl commercio e cooperativa sociale ccnl, che di solito si possono ottenere tramite siti web ufficiali, uffici paghe e pubblicazioni ufficiali relative alla contrattazione collettiva.",
  },
] as const;
