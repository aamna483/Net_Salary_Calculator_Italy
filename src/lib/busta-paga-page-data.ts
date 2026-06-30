export const BUSTA_PAGA_HERO_STATS = [
  { label: "Lordo vs netto", value: "2 livelli", sub: "retribuzione" },
  { label: "Detrazioni", value: "IRPEF", sub: "e contributi" },
  { label: "Voci", value: "CCNL", sub: "e codici fiscali" },
] as const;

export const BUSTA_PAGA_REQUIRED_SECTIONS = [
  {
    number: 1,
    title: "Informazioni Sui Dipendenti",
    text: "Questa sezione contiene le tue informazioni personali, tra cui nome, numero di matricola, qualifica e, talvolta, indirizzo.",
    bullets: null,
  },
  {
    number: 2,
    title: "Data",
    text: "La data in cui lo stipendio viene erogato o accreditato sul tuo conto è indicata per garantire la trasparenza.",
    bullets: null,
  },
  {
    number: 3,
    title: "Periodo d'imposta",
    text: "La durata del periodo fiscale è indicata da un numero che rappresenta la durata dell'imposta. Ad esempio, se lo stipendio viene corrisposto mensilmente, 01 = aprile e 12 = marzo.",
    bullets: null,
  },
  {
    number: 4,
    title: "Codice Tributario",
    text: "Questi codici sono molto importanti, poiché svolgono un ruolo cruciale nella detrazione delle tasse. Il tuo codice fiscale ti viene fornito da HMRC. Se il codice è errato, è possibile che tu venga pagato di meno o di più. Pertanto, verifica sempre di utilizzare i codici più recenti.",
    bullets: null,
  },
  {
    number: 5,
    title: "Dettagli su Stipendio e Guadagni",
    text: "Una ripartizione dettagliata di voci retributive consente ai dipendenti di vedere esattamente come sono stati calcolati i loro guadagni. Le voci più comuni possono includere:",
    bullets: [
      "Stipendio base",
      "Pagamento degli straordinari",
      "Bonus e incentivi",
      "Rimborso spese",
      "Indennità e benefici",
      "Retribuzione lorda e netta",
    ],
    footer:
      "Tutti i guadagni vengono sommati per calcolare la retribuzione lorda prima dell'applicazione delle tasse e delle ritenute alla fonte.",
  },
  {
    number: 6,
    title: "Detrazioni fiscali",
    text: "Una delle sezioni più importanti di una busta paga è l'area delle detrazioni. Qui i dipendenti possono vedere tutte le trattenute busta paga che sono state detratte dai loro guadagni prima di ricevere il pagamento. Le detrazioni più comuni includono:",
    bullets: [
      "Imposta sul reddito",
      "Contributi previdenziali",
      "Contributi per l'assicurazione sanitaria",
      "Altre detrazioni autorizzate",
    ],
    footer: null,
  },
  {
    number: 7,
    title: "Spese",
    text: "Questa sezione elenca tutte le spese aziendali rimborsabili o le detrazioni che influiscono sul pagamento dell'ultimo stipendio. Vengono indicati gli importi che verranno detratti dallo stipendio lordo e, di conseguenza, l'importo netto che riceverai.",
    bullets: null,
  },
  {
    number: 8,
    title: "Contributi Previdenziali e Pensione",
    text: "Questa sezione mostra le detrazioni obbligatorie per legge, come i contributi previdenziali, i contributi pensionistici o altri pagamenti di sicurezza sociale, a seconda del sistema di gestione delle buste paga del tuo paese.",
    bullets: null,
  },
  {
    number: 9,
    title: "Prestito Studentesco",
    text: 'Se stai rimborsando un prestito studentesco, l\'importo comparirà sulla tua busta paga come "Prestito studentesco". I rimborsi di solito iniziano ad aprile dopo la laurea o l\'abbandono degli studi e l\'HMRC (l\'agenzia delle entrate britannica) comunica al tuo datore di lavoro l\'importo da detrarre. L\'HMRC comunica alla Società di prestiti agli studenti (l\'ente che gestisce i prestiti studenteschi) l\'importo dei pagamenti effettuati solo una volta all\'anno, quindi conserva le buste paga e il modulo P60 come prova. Alcune buste paga riportano anche il totale da inizio anno per aiutarti a monitorare i rimborsi.',
    bullets: null,
  },
  {
    number: 10,
    title: "Totali da Inizio Anno",
    text: "Molte buste paga includono cifre che mostrano guadagni, tasse e detrazioni dall'inizio dell'anno fiscale fino a una data specifica. Questi totali aiutano i dipendenti a tenere traccia del proprio reddito e a prepararsi per la dichiarazione dei redditi annuale.",
    bullets: null,
  },
] as const;

export const BUSTA_PAGA_TAX_CODE_ITEMS = [
  "Reddito imponibile",
  "IRPEF",
  "Contributi previdenziali",
  "Addizionali regionali e comunali",
] as const;

export const BUSTA_PAGA_TERMS = [
  {
    title: "Straordinari e bonus",
    paragraphs: [
      "Il lavoro straordinario si riferisce alla retribuzione corrisposta per le ore lavorate oltre il normale orario di lavoro del dipendente. Solitamente viene pagato con una tariffa oraria maggiorata, sebbene l'importo esatto dipenda dal contratto di lavoro e dalle leggi sul lavoro locali.",
      "I bonus sono compensi aggiuntivi assegnati in base alle prestazioni, ai risultati aziendali, agli obiettivi di vendita o ad altri programmi di incentivazione. Tali importi compaiono come voci retributive nella busta paga e sono generalmente inclusi nella retribuzione lorda mensile del dipendente prima dell'applicazione delle detrazioni.",
    ],
  },
  {
    title: "Maturazione di ferie e permessi",
    paragraphs: [
      "Sulla busta paga sono inoltre riportate informazioni sui permessi concessi dai datori di lavoro. Potresti anche trovare riferimenti a ferie e permessi maturati che indicano il saldo ferie disponibile per un utilizzo futuro. Monitorare questi dati aiuta i dipendenti a comprendere il loro diritto alle ferie rimanenti e ad analizzare i propri registri delle ferie.",
    ],
  },
  {
    title: "Indennità Di Fine Rapporto (TFR)",
    paragraphs: [
      "Questa indennità di fine rapporto è un importo che un dipendente riceve alla fine del rapporto di lavoro. Molte buste paga riportano l'importo dell'indennità di fine rapporto maturato TFR, in modo che i dipendenti possano monitorare quanto è stato accantonato.",
    ],
  },
  {
    title: "Congedo Di Maternità e Malattia",
    paragraphs: [
      "Se hai usufruito di un congedo approvato per malattia o maternità, potresti visualizzare voci specifiche sulla tua busta paga relativi a queste assenze. Per il congedo per malattia, i datori di lavoro possono includere pagamenti associati a benefici INPS. L'importo esatto dell'indennità dipende dalle normative del tuo paese e dalla politica aziendale in materia di malattia.",
    ],
  },
] as const;

export const BUSTA_PAGA_FAQ_ITEMS = [
  {
    question: "D1: Come si legge la busta paga (cedolino)?",
    answer:
      "Esamina i dettagli del dipendente e del datore di lavoro, seguiti dal periodo di paga e dalla data di pagamento. Successivamente, controlla la tua retribuzione lorda mensile, guadagni e indennità. Dopo aver detratto tutte le tasse e le ritenute salariali dallo stipendio lordo, l'importo rimanente rappresenta la retribuzione netta.",
  },
  {
    question: "Quali sono le principali voci della busta paga?",
    answer:
      "Una tipica busta paga contiene sezioni che includono le tue informazioni personali e quelle del tuo datore di lavoro, stipendio mensile lordo, voci di stipendio, straordinari e bonus, trattenute salariali e codici fiscali. Queste sono le sezioni più comuni che si trovano in una busta paga standard.",
  },
  {
    question: "Cosa significa 'imponibile fiscale' e 'imponibile contributivo'?",
    answer:
      "L'imponibile fiscale si riferisce alla parte dei tuoi guadagni soggetta al calcolo delle imposte sul reddito. Viene utilizzato per determinare quante tasse devono essere detratte dal tuo stipendio. L'imponibile contributivo è l'importo utilizzato per calcolare i contributi previdenziali, come ad esempio i pagamenti INPS. Esiste una differenza tra i due importi perché alcune prestazioni possono essere soggette a un diverso trattamento fiscale e contributivo.",
  },
  {
    question: "Dove vedo la mia tredicesima sul cedolino?",
    answer:
      'La tredicesima mensilità, spesso nota come "bonus di Natale" o "stipendio mensile aggiuntivo", di solito appare come una voce di guadagno separata nella sezione guadagni della tua busta paga.',
  },
  {
    question: "Come capisco se mi è stato calcolato correttamente l'IRPEF?",
    answer:
      "Per verificare che la tua imposta sul reddito personale sia stata calcolata correttamente, rivedi il codice fiscale, l'imponibile fiscale e le detrazioni fiscali mostrate sulla tua busta paga. Confronta queste cifre con le aliquote fiscali ufficiali applicabili nel tuo paese.",
  },
  {
    question: "Cosa significano i 'progressivi anno'?",
    answer:
      'I progressivi di anno rappresentano gli importi cumulativi guadagnati, tassati o versati dall\'inizio dell\'anno fiscale. Questo dato è anche noto come "totale da inizio anno". Include tutto: stipendio, reddito e imposte applicate sullo stipendio.',
  },
  {
    question: "Come capire se le ferie sono state pagate?",
    answer:
      "Nella maggior parte dei casi le informazioni riguardanti le ferie vengono visualizzate in busta paga. Controlla la sezione che mostra ferie e permessi maturati, saldi delle ferie o pagamenti per le vacanze.",
  },
  {
    question: "Cosa sono le voci di trattenuta?",
    answer:
      "Queste voci fiscali sono detrazioni prelevate direttamente dal tuo stipendio lordo prima del pagamento. I datori di lavoro trattengono tali importi e li versano alle autorità fiscali competenti per vostro conto.",
  },
  {
    question: "Quando arriva il bonifico stipendio in conto?",
    answer:
      "La data del trasferimento dipende dal calendario di pagamento del tuo datore di lavoro e dai tempi di elaborazione della tua banca. Nella maggior parte dei casi, lo stipendio arriva alla data di pagamento indicata sulla busta paga. Possono verificarsi ritardi a causa di fine settimana, festività o procedure bancarie, ed è del tutto normale ricevere lo stipendio il giorno lavorativo successivo.",
  },
  {
    question: "Posso scaricare la busta paga online?",
    answer:
      "Sì. Puoi accedere alle buste paga digitalmente attraverso portali self-service per i dipendenti o sistemi di gestione delle paghe. I dipendenti possono solitamente visualizzare i dati attuali e precedenti, scaricare le buste paga in formato PDF e conservare una copia.",
  },
  {
    question: "Cos'è il CUD (Certificazione Unica)?",
    answer:
      "Il CUD è un documento fiscale annuale che riassume i guadagni di un dipendente, le imposte pagate e i contributi previdenziali versati durante l'anno. È anche noto come certificazione unica.",
  },
  {
    question: "Come capire se la busta paga è giusta?",
    answer:
      "Per controllare che la tua busta paga sia corretta, verifica i tuoi dati personali e lavorativi. Conferma la tua retribuzione lorda mensile e i tuoi guadagni, poi rivedi tutte le trattenute busta paga e i calcoli fiscali. Controlla anche straordinari, bonus e indennità. Confronta la retribuzione netta finale con l'importo ricevuto sul tuo conto bancario. Verificare questi dettagli aiuta a garantire che la busta paga sia corretta e che tu abbia ricevuto lo stipendio giusto.",
  },
] as const;
