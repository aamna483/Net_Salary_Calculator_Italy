export const FAQ_SECTION_TITLE = "Domande frequenti";

export const FAQ_ITEMS = [
  {
    question: "D1: Come si calcola lo stipendio netto dal lordo nel 2026?",
    answer:
      "Lo stipendio netto dal lordo viene calcolato sottraendo tutte le tasse, come ad esempio contributi previdenziali, imposta sul reddito e le tasse comunali. Il risultato finale è la tua retribuzione netta.",
  },
  {
    question: "D2: Quali sono le aliquote IRPEF 2026 (23%, 35%, 43%)?",
    answer:
      "L'IRPEF è il sistema di tassazione sul reddito in Italia. Generalmente viene applicato tramite scaglioni di reddito. Le aliquote comunemente utilizzate in questo calcolatore sono il 23% per i redditi più bassi, il 35% per i redditi medi e il 43% per i redditi più alti.",
  },
  {
    question: "D3: Qual è la differenza tra stipendio lordo e netto?",
    answer:
      "Lo stipendio lordo è l'importo totale ricevuto dal datore di lavoro prima che vengano detratte le tasse e i contributi previdenziali. Lo stipendio netto è l'importo che ricevi effettivamente sul tuo conto bancario dopo tutte le detrazioni.",
  },
  {
    question: "D4: Quanto è il contributo INPS sul mio stipendio?",
    answer:
      "Per la maggior parte dei dipendenti, la quota del lavoratore di contributi INPS è approssimativamente 9,19% dello stipendio lordo. La percentuale potrebbe variare leggermente a seconda del settore lavorativo, del tipo di contratto e della zona specifica in cui si vive.",
  },
  {
    question: "D5: Cosa sono le detrazioni per lavoro dipendente (Art. 13 TUIR)?",
    answer:
      "Le detrazioni fiscali dei dipendenti sono previste dall'articolo 13 del TUIR. Questo articolo aiuta a ridurre l'importo delle imposte dovute dai dipendenti. L'obiettivo è alleggerire il carico fiscale sul reddito da lavoro, con un importo di detrazione che diminuisce all'aumentare del reddito.",
  },
  {
    question: "D6: Come funziona il bonus 100€ (Trattamento Integrativo / Renzi)?",
    answer:
      "Questo trattamento supplementare è un beneficio fiscale disponibile per i dipendenti che soddisfano i requisiti. Se questi vengono rispettati, il bonus viene erogato tramite busta paga. Ciò contribuisce ad aumentare lo stipendio netto mensile.",
  },
  {
    question: "D7: Qual è la no tax area per i lavoratori dipendenti?",
    answer:
      "La zona esente da tasse è la soglia di reddito al di sotto della quale i dipendenti non devono pagare l'IRPEF. Per i dipendenti, questa soglia è comunemente indicata a circa 8.500 euro all'anno.",
  },
  {
    question: "Le addizionali regionali e comunali variano per regione?",
    answer:
      "Sì. Entrambi gli addizionali regionali IRPEF e addizionali comunali IRPEF variano a seconda del luogo di residenza del dipendente. A causa delle diverse aliquote fiscali nelle diverse regioni, lo stipendio netto finale varia anche quando lo stipendio lordo è lo stesso.",
  },
  {
    question: "Come si calcola lo stipendio in apprendistato (5,84% INPS)?",
    answer:
      "I dipendenti assunti sotto un contratto di apprendistato spesso beneficiano di contributi previdenziali ridotti. In molti casi, l'aliquota contributiva del dipendente è approssimativamente 5,84%, che è inferiore al tasso INPS standard per i dipendenti.",
  },
  {
    question: "Cosa sono i buoni pasto e fino a quale importo sono esentasse?",
    answer:
      "I buoni pasto sono benefit aziendali offerti da molti datori di lavoro per coprire le spese dei pasti. Secondo le normative vigenti, sono generalmente esenti da imposte fino a: 8 euro al giorno per buoni pasto elettronici; 4 euro al giorno per buoni pasto cartacei. Gli importi che superano questi limiti potrebbero essere soggetti a tassazione.",
  },
  {
    question: "Cos'è il cuneo fiscale del 2026?",
    answer:
      "Il cuneo fiscale si riferisce alla differenza tra il costo totale del lavoro per il datore di lavoro e lo stipendio netto del dipendente. Il governo mira a ridurre il cuneo fiscale e ad alleggerire il carico di imposte e contributi previdenziali.",
  },
  {
    question: "Lo stipendio è uguale in tutte le regioni d'Italia?",
    answer:
      "No. Lo stipendio netto finale può variare a causa delle differenze nelle imposte regionali e comunali. Questo è dovuto alle detrazioni fiscali, che differiscono da regione a regione.",
  },
] as const;

export type FAQItem = (typeof FAQ_ITEMS)[number];
