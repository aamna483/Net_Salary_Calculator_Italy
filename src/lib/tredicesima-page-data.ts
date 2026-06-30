export const TREDICESIMA_HERO_STATS = [
  { label: "13ª mensilità", value: "Dicembre", sub: "bonus natalizio" },
  { label: "14ª mensilità", value: "Estate", sub: "dove prevista" },
  { label: "TFR", value: "7,41%", sub: "accantonamento annuo" },
] as const;

export const TREDICESIMA_ELIGIBILITY_ITEMS = [
  "Dipendenti a tempo pieno",
  "Dipendenti a tempo parziale",
  "Apprendisti",
  "Lavoratori a tempo determinato",
  "Dipendenti a tempo indeterminato",
  "Lavoratori domestici, a seconda dei termini contrattuali",
] as const;

export const TREDICESIMA_FORMULA = {
  label: "13ª mensilità",
  expression: "Stipendio mensile lordo × Mesi maturati ÷ 12",
} as const;

export const TREDICESIMA_EXAMPLES = [
  {
    id: "2000",
    scenario:
      "Supponiamo che un dipendente guadagni uno stipendio lordo mensile di 2.000 euro e abbia lavorato per un anno intero.",
    calculation: "€2.000 × 12 ÷ 12",
    result: "€2.000",
    outcome:
      "In questo esempio, il dipendente riceverebbe una tredicesima lorda di 2.000 euro prima delle tasse e delle detrazioni.",
  },
  {
    id: "800",
    scenario:
      "Analogamente, un dipendente con uno stipendio mensile lordo di 800 euro che ha lavorato per tutto l'anno.",
    calculation: "€800 × 12 ÷ 12",
    result: "€800",
    outcome: "Riceverebbe 800 euro lordi come tredicesima.",
  },
] as const;

export const TREDICESIMA_PARTIAL_YEAR_EXAMPLE = {
  scenario:
    "Consideriamo un dipendente che inizia a lavorare il 1° luglio e percepisce uno stipendio mensile lordo di 1.800 €. Poiché il dipendente ha lavorato solo 6 mesi durante il periodo di maturazione, il calcolo sarebbe il seguente:",
  calculation: "€1.800 × 6 ÷ 12",
  result: "€900",
  outcome: "Il dipendente avrebbe quindi diritto a una tredicesima lorda di 900 euro.",
  monthsWorked: 6,
  startMonth: "Luglio",
} as const;

export const TREDICESIMA_FACTORS = [
  {
    title: "Salario Lordo",
    text: "Un reddito mensile più elevato si traduce in una tredicesima più alta, poiché il pagamento è legato alla retribuzione ordinaria del dipendente. Dato che la tredicesima viene calcolata sulla base della retribuzione lorda, l'importo complessivo della tredicesima aumenta.",
  },
  {
    title: "Durata Del Rapporto Di Lavoro Dei Dipendenti",
    text: "Il numero di mesi lavorati durante il periodo di maturazione incide direttamente sull'importo finale. Pertanto, il periodo di servizio è cruciale e determinante. I dipendenti che lavorano meno di un anno intero ricevono un pagamento proporzionale calcolato mediante una formula.",
  },
  {
    title: "Contratti Di Lavoro",
    text: "Anche i contratti di lavoro sono importanti, poiché le assenze e le componenti salariali possono variare e influenzare il calcolo finale. Anche il periodo di servizio ha un impatto significativo sul calcolo dello stipendio.",
  },
  {
    title: "Detrazioni Fiscali",
    text: "Il sistema di tassazione può avere un impatto significativo sulla tredicesima mensilità che ricevi negli ultimi mesi dell'anno. I dipendenti dovrebbero tenere conto delle detrazioni fiscali per ottenere una stima accurata dello stipendio netto.",
  },
] as const;

export const QUATTORDICESIMA_FORMULA = {
  label: "14ª mensilità",
  expression: "Stipendio mensile lordo × Mesi maturati ÷ 12",
} as const;

export const QUATTORDICESIMA_SECTORS = [
  "Settore commerciale",
  "Turismo e ospitalità",
  "Servizi di ristorazione",
  "Alcuni settori dei servizi",
] as const;

export const QUATTORDICESIMA_PAYMENT_NOTES = [
  "Molti dipendenti del settore privato ricevono la quattordicesima mensilità a giugno.",
  "Altri la riceveranno a luglio, secondo il loro CCNL.",
  "I pensionati che ne hanno diritto possono ricevere la pensione secondo il calendario stabilito dalle autorità previdenziali.",
] as const;

export const QUATTORDICESIMA_EXAMPLE = {
  scenario:
    "Se un dipendente percepisce uno stipendio lordo mensile di 2.200 € e matura i diritti in tutti i 12 mesi:",
  calculation: "€2.200 × 12 ÷ 12",
  result: "€2.200",
  outcome:
    "In questo caso, il dipendente riceverebbe una quattordicesima mensilità lorda di 2.200 euro prima delle detrazioni.",
} as const;

export const TFR_FORMULA = {
  label: "TFR annuale",
  expression: "Retribuzione annua lorda ÷ 13,5",
} as const;

export const TFR_EXAMPLE = {
  scenario: "Se un dipendente percepisce uno stipendio annuo lordo di 27.000 euro:",
  calculation: "€27.000 ÷ 13,5",
  result: "€2.000",
  outcome:
    "Pertanto, il dipendente riceve 2.000 euro di TFR per quell'anno prima delle rettifiche di rivalutazione.",
} as const;

export const TFR_CALC_STEPS = [
  "Calcola l'accantonamento annuale per TFR utilizzando lo stipendio lordo del dipendente.",
  "Aggiungere l'accantonamento annuale al saldo TFR esistente.",
  "Applicare la rivalutazione annuale del TFR.",
  "Ripetere il processo per ogni anno di impiego.",
] as const;

export const TFR_PAYSLIP_ITEMS = [
  "Salario lordo mensile",
  "Importo TFR accumulato",
  "Bilancio TFR precedente",
  "Rivalutazione annuale",
  "TFR totale accumulato",
] as const;

export const TREDICESIMA_TAX_COMPARISON = [
  {
    feature: "Scopo",
    thirteenth:
      "Un'integrazione salariale annuale corrisposta ai dipendenti, spesso chiamata bonus natalizio.",
    fourteenth:
      "Retribuzione annua aggiuntiva corrisposta nei settori in cui è prevista dalla CCNL applicabile.",
    tfr: "L'indennità di fine rapporto matura durante il rapporto di lavoro e viene corrisposta al termine dello stesso.",
  },
  {
    feature: "Chi ne ha diritto?",
    thirteenth: "La maggior parte dei dipendenti e alcuni pensionati.",
    fourteenth: "Dipendenti coperti da contratti collettivi applicabili e alcuni pensionati.",
    tfr: "Dipendenti che maturano TFR durante il loro rapporto di lavoro.",
  },
  {
    feature: "Come viene calcolato",
    thirteenth:
      "In base alla retribuzione lorda mensile e ai mesi lavorati durante l'anno.",
    fourteenth:
      "In base alla retribuzione mensile lorda e ai mesi maturati durante il periodo di riferimento.",
    tfr: "Generalmente calcolato utilizzando la formula TFR: Retribuzione annua lorda ÷ 13,5, più rivalutazione.",
  },
  {
    feature: "Imponibile?",
    thirteenth: "Sì, soggetto alla tredicesima imposta e alle detrazioni applicabili.",
    fourteenth: "Sì, soggetto a imposte sul reddito e contributi previdenziali.",
    tfr: "Sì, soggetto a tassazione TFR separata e alle relative ritenute alla fonte.",
  },
  {
    feature: "Importo netto",
    thirteenth:
      "Ridotto della tredicesima trattenuta salariale e della ritenuta d'acconto.",
    fourteenth:
      "Ridotto da tasse e contributi, con conseguente riduzione della quattordicesima mensilità netta.",
    tfr: "Ridotto dalle ritenute TFR e dai calcoli fiscali prima del pagamento.",
  },
  {
    feature: "Data di pagamento tipica",
    thirteenth: "Solitamente a dicembre (il 13 dicembre).",
    fourteenth: "Solitamente a giugno o luglio (14 giugno / 14 luglio).",
    tfr: "Retribuzione corrisposta in caso di dimissioni, licenziamento, pensionamento o risoluzione del contratto.",
  },
  {
    feature: "Si può calcolare online?",
    thirteenth:
      "Sì, utilizzando un simulatore di tredicesima o un simulatore di tredicesima netta.",
    fourteenth:
      "Sì, utilizzando un quattordicesimo strumento di simulazione di calcolo.",
    tfr: "Sì, utilizzando uno strumento online per il calcolo del TFR netto o un calcolatore delle imposte TFR.",
  },
  {
    feature: "Principali fattori che influenzano l'importo",
    thirteenth: "Livello salariale, mesi di lavoro, contratto di lavoro e tassazione.",
    fourteenth: "Livello salariale, mesi maturati, disposizioni CCNL e tassazione.",
    tfr: "Storico salariale, anni di servizio, rivalutazione e trattamento fiscale.",
  },
] as const;

export const TREDICESIMA_FAQ_ITEMS = [
  {
    question: "D1: Come si calcola il TFR (Trattamento di Fine Rapporto)?",
    answer:
      "Il TFR viene generalmente calcolato dividendo la retribuzione lorda annua del dipendente per 13,5. L'importo maturato ogni anno viene quindi aggiunto al saldo esistente e rivalutato secondo le normative vigenti.",
  },
  {
    question: "Quando viene pagata la tredicesima?",
    answer:
      "La tredicesima viene solitamente pagata a dicembre, in genere prima delle festività natalizie.",
  },
  {
    question: "Come si calcola la tredicesima netta?",
    answer:
      "La tredicesima netta si calcola sottraendo le imposte e le detrazioni applicabili dall'importo lordo della tredicesima. L'importo esatto dipende dal livello di reddito e dalle aliquote fiscali.",
  },
  {
    question: "Quali CCNL prevedono la quattordicesima?",
    answer:
      "La quattordicesima mensilità viene comunemente corrisposta dalle CCNL (Contratto Collettivo Nazionale di Lavoro) in settori quali commercio, turismo, ospitalità, distribuzione e alcuni servizi. I dipendenti sono invitati a verificare il proprio contratto di lavoro o il contratto collettivo applicabile.",
  },
  {
    question: "Cos'è la tassazione separata sul TFR?",
    answer:
      "La tassazione separata è un sistema fiscale speciale applicato al TFR. Poiché l'indennità di fine rapporto si accumula nel corso di molti anni, viene tassata in modo diverso rispetto al normale stipendio mensile.",
  },
  {
    question: "Posso chiedere anticipo del TFR?",
    answer:
      "Sì. In molti casi, i dipendenti possono richiedere un anticipo sul TFR per motivi specifici, come l'acquisto della prima casa o la copertura di spese mediche ingenti, a condizione che siano soddisfatti i requisiti di legge.",
  },
  {
    question: "TFR in azienda o fondo pensione, cosa conviene?",
    answer:
      "L'opzione migliore dipende dagli obiettivi finanziari personali. Mantenere il TFR in azienda offre un meccanismo di rivalutazione garantito, mentre il trasferimento a un fondo pensione può offrire benefici pensionistici a lungo termine e una potenziale crescita dell'investimento.",
  },
  {
    question: "Come si calcola la rivalutazione TFR?",
    answer:
      "La rivalutazione del TFR viene calcolata annualmente utilizzando un tasso fisso più una percentuale legata all'inflazione. Questo contribuisce a preservare nel tempo il valore dell'indennità di fine rapporto accumulata.",
  },
  {
    question: "Quanto è la tredicesima del mio stipendio?",
    answer:
      "La tredicesima mensilità lorda corrisponde approssimativamente a un mese di stipendio lordo se si è lavorato per l'intero anno. I dipendenti che non hanno completato almeno un anno di servizio hanno comunque diritto a ricevere la tredicesima.",
  },
  {
    question: "La quattordicesima è tassata uguale alla tredicesima?",
    answer:
      "In genere, sia la tredicesima che la quattordicesima mensilità sono soggette a imposte sul reddito e ritenute. Tuttavia, l'importo netto finale può variare a seconda della situazione fiscale del dipendente e delle normative applicabili.",
  },
  {
    question: "Cosa succede al TFR in caso di dimissioni?",
    answer:
      "In caso di dimissioni, il dipendente ha generalmente diritto a ricevere il TFR maturato durante il rapporto di lavoro. Il datore di lavoro calcolerà l'importo finale e lo corrisponderà secondo le norme e le tempistiche previste.",
  },
  {
    question: "I pagamenti mensili extra (13 e 14) vengono conteggiati nel calcolo del RAL?",
    answer:
      "Sì. La retribuzione lorda annua (RAL) generalmente comprende tutti i pagamenti salariali ricorrenti previsti dal contratto di lavoro, inclusa la tredicesima e, ove applicabile, la quattordicesima.",
  },
] as const;
