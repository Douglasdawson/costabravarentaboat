import type { Translations } from "../lib/translations";

export const it: Translations = {
  account: {
    signIn: "Accedi",
    close: "Chiudi",
    loginTitle: "Accedi",
    registerTitle: "Crea il tuo account",
    registerIntro: "Lo storico dei tuoi noleggi, il 5% di sconto dopo ogni uscita e l'accesso alla scuola nautica e al Boat Club, tutto in un unico posto.",
    email: "E-mail",
    password: "Password",
    passwordHint: "Almeno 8 caratteri",
    showPassword: "Mostra password",
    hidePassword: "Nascondi password",
    firstName: "Nome",
    lastName: "Cognome",
    phonePrefix: "Prefisso",
    phone: "Telefono",
    howHeard: "Come ci hai conosciuto?",
    howHeardOptions: {
      social: "I social network",
      ai: "Un assistente IA (ChatGPT, Gemini...)",
      friend: "Un amico o un familiare",
      search: "Un motore di ricerca (Google, Bing...)",
      ad: "Un annuncio online",
      press: "Un articolo di stampa",
      other: "Altro",
    },
    marketingOptIn: "Desidero ricevere offerte e novità di Costa Brava Rent a Boat via e-mail. È facoltativo.",
    acceptPrefix: "Accetto le ",
    termsLabel: "condizioni generali",
    acceptMid: " e ho letto l'",
    privacyLabel: "informativa sulla privacy",
    acceptSuffix: ".",
    submitRegister: "Crea account",
    submitLogin: "Accedi",
    working: "Un momento...",
    haveAccount: "Hai già un account?",
    noAccount: "Non hai ancora un account?",
    goLogin: "Accedi",
    goRegister: "Creane uno",
    sendLink: "Ricevi un link di accesso via e-mail",
    linkSent: "Se esiste un account con questa e-mail, ti abbiamo inviato un link di accesso.",
    registeredTitle: "Account creato",
    registeredBody: "Ti abbiamo inviato un link per confermare la tua e-mail. Finché non lo apri non possiamo mostrarti i tuoi noleggi né il tuo sconto.",
    errInvalid: "E-mail o password errate.",
    errExists: "Esiste già un account con questa e-mail. Accedi.",
    errGeneric: "Non siamo riusciti a completare l'operazione. Riprova.",
    errRate: "Troppi tentativi. Riprova tra qualche minuto.",
    greeting: "Ciao, {name}",
    logout: "Esci",
    tabs: {
      rentals: "Noleggio",
      school: "Scuola nautica",
      club: "Boat Club",
    },
    signedOutTitle: "Accedi per vedere il tuo account",
    signedOutBody: "Accedi o crea il tuo account per vedere i tuoi noleggi, il tuo sconto e le tue aree.",
    verify: {
      title: "Conferma la tua e-mail",
      body: "Abbiamo inviato un link a {email}. Finché non lo apri non possiamo mostrarti i tuoi noleggi né il tuo sconto.",
      resend: "Invia di nuovo il link",
      sent: "Link inviato. Controlla la posta in arrivo.",
      verifying: "Conferma della tua e-mail...",
      failed: "Il link è scaduto o è già stato usato. Richiedine uno nuovo.",
    },
    rentals: {
      balanceTitle: "Il tuo sconto disponibile",
      balanceRule: "Ottieni il 5% al termine di ogni noleggio. Non scade, puoi usare tutto il saldo o solo una parte e il massimo accumulabile è il 25%.",
      balanceEmpty: "Non hai ancora nessuno sconto: il 5% si aggiunge al termine di ogni noleggio.",
      redeemTitle: "Usa lo sconto",
      redeemAmount: "Percentuale da usare",
      redeemCta: "Genera un codice del {percent}%",
      redeemHelp: "Riceverai un codice personale monouso. Indicalo quando richiedi la tua prossima prenotazione.",
      codesTitle: "I tuoi codici",
      codeAvailable: "Disponibile",
      codeUsed: "Usato",
      copy: "Copia",
      copied: "Copiato",
      historyTitle: "Storico noleggi",
      status: {
        completed: "Completato",
        upcoming: "In arrivo",
        pending: "In attesa di conferma",
        cancelled: "Annullato",
      },
      hours: "{n} h",
      emptyTitle: "Ancora nessun noleggio",
      emptyBody: "La tua prima uscita apparirà qui e con essa inizierai ad accumulare sconto.",
      emptyCta: "Prenota una barca",
      loadError: "Non siamo riusciti a caricare il tuo storico. Riprova tra qualche minuto.",
    },
    sister: {
      schoolTitle: "Scuola nautica",
      schoolBody: "Il tuo titolo, le tue fatture, i documenti del tuo fascicolo e il tuo codice per invitare gli amici.",
      schoolCta: "Apri la mia area della scuola",
      schoolNone: "Non c'è ancora nessun corso associato a questa e-mail. Se ti sei iscritto con un'altra e-mail, accedi con quella.",
      schoolMore: "Scopri il corso",
      clubTitle: "Boat Club",
      clubBody: "Il tuo piano, le prenotazioni delle uscite, il rapporto di partenza e le quote.",
      clubCta: "Apri la mia area del club",
      clubNone: "Non c'è ancora nessuna iscrizione al club associata a questa e-mail.",
      clubMore: "Scopri il Boat Club",
      opening: "Apertura...",
      unavailable: "Quest'area non è ancora disponibile da qui. Riprova più tardi.",
      error: "Non siamo riusciti ad aprire l'area. Riprova.",
    },
  },
  nav: {
    school: "Scuola nautica",
    home: "Home",
    licensedBoats: "Barche con patente",
    captained: "Con skipper",
    boats: "Barche",
    allFleet: "Tutta la flotta",
    more: "Altro",
    fleet: "Flotta",
    booking: "Prenotazione",
    contact: "Contatto",
    faq: "FAQ",
    giftCards: "Carte Regalo",
    viewComponents: "Visualizza Componenti",
    jetski: "Moto d'acqua",
    scooters: "Scooter",
    activities: "Attività",
    tienda: "Negozio",
    bookNow: "Verifica Disponibilità",
    myAccount: "Il Mio Account",
    skipToContent: "Vai al contenuto",
    changeLanguage: "Cambia lingua",
  },
  photoLightbox: {
    title: "Visualizzatore immagini",
    close: "Chiudi visualizzatore",
    previous: "Foto precedente",
    next: "Foto successiva",
    altFallback: "Foto di un'esperienza in barca sulla Costa Brava di {name}",
  },
  hero: {
    title: "Noleggio barche, Boat Club\ne scuola nautica a Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Noleggio, Boat Club\ne Scuola nautica",
    subtitle:
      "Noleggia un motoscafo nel porto di Blanes e pilotalo tu stesso: fino a 115 CV, 7 posti e rotta libera fino a Tossa de Mar. Basta la Licencia de Navegación di base o un titolo estero equivalente, che verifichiamo online prima che tu prenoti. Non hai ancora la patente? Esci con uno skipper professionista.",
    subtitleLine1:
      "Noleggia una barca, unisciti al nostro Boat Club o prendi la patente nautica.",
    subtitleShort: "Noleggia una barca, unisciti al Boat Club\no prendi la patente nautica.",
    subtitleLine2:
      "Non hai la patente? Esci con uno skipper, o con il titulín guidi tu.",
    subtitleMobile: "Motoscafi con patente da Blanes. Rotta libera fino a Tossa de Mar.",
    specsLine: "Fino a 115 CV \u00B7 7 posti \u00B7 Rotta libera fino a Tossa de Mar e oltre",
    licenseNote:
      "Basta la Licencia de Navegaci\u00F3n di base. Verifichiamo i titoli esteri online prima della prenotazione.",
    bookNow: "Verifica Disponibilit\u00E0",
    findYourBoat: "Prenota ora",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Prenota",
    ctaTitulinShort: "Prendi la patente",
    ctaTitulin: "Vuoi la tua patente nautica?",
    licenseFreeUntil:
      "Non hai la patente? Fino al 30 settembre puoi ancora noleggiare senza.",
    licenseFreeUntilCta: "Vedi le barche senza patente",
    imageAlt:
      "Barca a noleggio che naviga su acque turchesi vicino alle cale di Blanes, Costa Brava",
    viewFleet: "Vedi tutte le barche",
    trustText: "Senza impegno \u2022 Prezzi trasparenti",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Posizione",
    googleRating: "4.8/5 su Google",
    reviewsLabel: "recensioni",
    clients: "+5000 clienti",
    insured: "Assicurato",
    experience: "+5 anni di esp.",
    instantConfirmation: "Conferma immediata",
    marqueeText:
      "Noleggio Imbarcazioni a Blanes | Con Patente | Titulín | Con Skipper",
    askWhatsApp: "Chiedici su WhatsApp",
    testimonialQuote: "Esperienza incredibile, torneremo sicuramente",
    testimonialQuoteShort: "Torneremo sicuramente",
    summaryTitle: "Costa Brava Rent a Boat in sintesi",
    summaryShort: "Barche a motore con patente o con skipper dal porto di Blanes, più moto d'acqua, eFoil e Boat Club. Assistenza in 8 lingue.",
    summaryGeoPostEra: "Costa Brava Rent a Boat gestisce dal Porto di Blanes tre linee: il noleggio di motoscafi da 80 a 115 CV per skipper patentati e un'escursione privata con capitano, oltre a moto d'acqua ed eFoil; il Boat Club, una barca condivisa con quota mensile da 220 € e lista d'attesa aperta; e una scuola nautica che aprirà nel porto e non ha ancora iscrizioni. Dal 1° ottobre 2026 il RD 1188/2025 richiede la patente nautica per noleggiare: basta la Licencia de Navegación, che si ottiene in 1 giorno senza esame, o una patente straniera equivalente che verifichiamo online. Assistenza in 8 lingue. Stagione da aprile a ottobre.",
    summaryGeo:
      "Costa Brava Rent a Boat gestisce la flotta di noleggio imbarcazioni pi\u00F9 grande del Porto di Blanes con 9 barche: 3 motoscafi da 80 a 115 CV per skipper patentati, 5 barche senza patente (noleggiabili fino al 30 settembre 2026, quando il RD 1188/2025 inizia a richiedere un titolo nautico a ogni noleggiatore) e 1 escursione privata con skipper. Basta la Licencia de Navegaci\u00F3n, il titul\u00EDn di un giorno senza esame, o un titolo estero equivalente che verifichiamo online. Assistenza in 8 lingue. Stagione da aprile a ottobre. 4.8\u2605 su Google con oltre 300 recensioni.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Aperti tutti i giorni dalle 09:00 alle 20:00, da aprile a ottobre.",
    coves: "Cale raggiungibili dal porto: Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella e Fenals.",
  },

  lifetimeStats: {
    title: "Da quanto navighiamo",
    subtitle: "Ogni cifra arriva dal nostro registro dei noleggi, fin dall'inizio.",
    seasons: "Estati in mare",
    seasonsLabel: "Dal {year}",
    rentals: "Noleggi",
    rentalsLabel: "Uscite completate",
    customers: "Clienti",
    customersLabel: "Hanno navigato con noi",
  },

  fleet: {
    title: "Scegli la tua esperienza in mare",
    subtitle:
      "In base al tuo gruppo e all'esperienza che cerchi.",
    helpText: "Non sai quale scegliere? Ti aiutiamo in meno di 5 minuti",
    callButton: "Chiama +34 611 500 372",
    whatsappHelpPrefill:
      "Ciao! Ho bisogno di aiuto per scegliere la barca migliore da noleggiare a Blanes. Potreste consigliarmi su prezzi e disponibilità?",
  },
  boats: {
    viewDetails: "Vedi dettagli",
    book: "Vedi Prezzo",
    notAvailable: "Non disponibile",
    from: "da",
    upTo: "Fino a",
    people: "pax",
    hours: "1-8 ore",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Scegli tra 2h, 4h o 8h per noleggiare la nostra {boatName}",
    withLicense: "Con patente",
    navigationLicenseName: "Licenza di navigazione (LN)",
    withoutLicense: "Nessuna patente necessaria",
    available: "Disponibile",
    occupied: "Occupato",
    more: "altro",
    mostPopular: "Più popolare",
    perPerson: "persona",
    popularDuration: "Più popolare: 4h",
    seasonPriceLow: "Prezzo bassa stagione",
    seasonPriceMid: "Prezzo media stagione",
    weeklyBookings: "{count} prenotazioni questa settimana",
    bestForBudget: "Miglior prezzo",
    bestForSundeck: "Miglior solarium",
    bestForFamilies: "Preferito famiglie",
    bestForPremium: "Premium senza patente",
    bestForPremiumPostEra: "Premium fino a 15 CV",
    imageAltNoLicensePostEra:
      "Noleggiare la barca {name} con skipper a Blanes, Costa Brava: {capacity} persone, da {price}€",
    imageAltNoLicense:
      "Noleggio barca {name} senza patente a Blanes, Costa Brava, {capacity} persone, da {price}€",
    imageAltWithLicense:
      "Noleggio barca {name} con patente a Blanes, Costa Brava, {capacity} persone, da {price}€",
  },
  features: {
    title: "Perché Scegliere Costa Brava Rent a Boat",
    subtitle: "Tutto ciò di cui hai bisogno per un'esperienza perfetta in mare",
    withoutLicense: {
      title: "Cos'è il Titulín",
      description: "Titolo nautico di base, senza esame e senza scadenza. Rilasciato da scuole nautiche autorizzate.",
    },
    withLicense: {
      title: "Motoscafi per Skipper Patentati",
      description: "Pi\u00F9 potenza, pi\u00F9 autonomia. Esplora tutta la Costa Brava senza limiti.",
    },
    includes: {
      title: "Nessuna Sorpresa sul Prezzo",
      description: "Il prezzo che vedi \u00E8 quello che paghi. Nessun costo nascosto al porto.",
    },
    security: {
      title: "Massima Sicurezza",
      description: "Barche controllate ogni mattina con attrezzatura di sicurezza omologata.",
    },
    capacity: {
      title: "Fino a 7 Persone",
      description: "Barche per coppie, famiglie o gruppi di amici. Scegli quella più adatta.",
    },
    flexibleHours: {
      title: "Decidi Tu Quanto Tempo",
      description: "Da 1 ora per provare a un'intera giornata di 8 ore esplorando calette.",
    },
    location: {
      title: "A 10 Min dalle Migliori Calette",
      description: "Partenza diretta dal porto di Blanes, porta della Costa Brava.",
    },
    personalAttention: {
      title: "Ti Accompagniamo",
      description: "Assistenza prima, durante e dopo. Sempre raggiungibili via WhatsApp.",
    },
    whyUs: "Perché Costa Brava Rent a Boat Blanes?",
    whyUsSub:
      "Prezzi chiari, nessuna sorpresa e i migliori consigli per la tua giornata in mare.",
    extrasTitle: "Extra Disponibili",
    extrasSub: "Completa la tua esperienza con i nostri extra opzionali.",
    extras: {
      snorkel: {
        name: "Snorkeling",
        description: "Attrezzatura completa per fare snorkeling e scoprire la vita marina",
      },
      paddle: {
        name: "Stand-Up Paddle",
        description: "Tavola da paddle surf per esplorare cale e coste",
      },
      cooler: {
        name: "Borsa Frigo con Bevande",
        description: "Borsa frigo con ghiaccio e bevande rinfrescanti per la tua giornata in mare",
      },
      privateTour: {
        name: "Escursione Privata",
        description: "Tour privato con skipper incluso per un'esperienza esclusiva",
        price: "Da 265€",
      },
      parking: {
        name: "Parcheggio",
        description: "Posto auto vicino al porto per maggiore comodità",
        price: "10€/giorno",
      },
    },
    exploreMore: "Scopri i nostri servizi",
    exploreLinks: {
      licenseFree: "Barche senza patente",
      licenseFreePostEra: "Barche senza patente: cosa cambia a ottobre 2026",
      licensed: "Barche con patente",
      navigationLicense: "Licencia de Navegaci\u00F3n (titul\u00EDn)",
      pricing: "Prezzi e tariffe",
      costaBrava: "Noleggio barche Costa Brava",
      blog: "Blog di navigazione",
    },
  },
  neverSailed: {
    title: "Prima volta su una barca?",
    subtitle: "In 3 passi navigherai nelle cale più belle della Costa Brava",
    step1Title: "Arrivo al Porto di Blanes",
    step1Desc: "Ti aspettiamo al porto. Parcheggio disponibile nelle vicinanze.",
    step2Title: "Ti formiamo in 15 minuti",
    step2Desc: "Ti insegniamo tutto il necessario per navigare in sicurezza.",
    step3Title: "Goditi le cale",
    step3Desc: "Naviga liberamente nelle migliori cale della Costa Brava.",
    cta: "Vedi Barche senza Patente",
    ctaPostEra: "Vedi i motoscafi con titulín",
  },
  contact: {
    title: "Hai domande?",
    subtitle: "Rispondiamo in meno di 5 minuti su WhatsApp. Senza impegno.",
    name: "Nome",
    email: "Email",
    phone: "Telefono",
    message: "Messaggio",
    send: "Invia Messaggio",
    whatsapp: "WhatsApp",
    location: "Porto di Blanes, Girona",
    schedule: "Orari",
    scheduleTime: "Stagione: Aprile - Ottobre",
    emailLabel: "Email",
    emailResponse: "Risposta entro 24h",
    locationLabel: "Posizione",
    locationCity: "Costa Brava, Spagna",
    seasonLabel: "Stagione",
    seasonMonths: "Aprile - Ottobre",
    flexibleHours: "Orari flessibili",
    consultWhatsApp: "Scrivici, rispondiamo in 5 min",
    discoverMore: "Scopri Altre Opzioni",
    discoverMoreSub: "Esplora le nostre destinazioni e tipi di imbarcazione",
    viewDetails: "Vedi Dettagli",
    viewBoats: "Vedi Barche",
    navBlanesTitle: "Noleggio Barche Blanes",
    navBlanesBadge: "Base principale",
    navBlanesDesc:
      "Porto base con tutte le comodità. Punto di partenza perfetto per esplorare tutta la Costa Brava.",
    navBlanesTag1: "Porto sicuro",
    navBlanesTag2: "Parcheggio gratuito",
    navBlanesTag3: "Ristoranti",
    navLloretTitle: "Gita a Lloret de Mar",
    navLloretBadge: "25 min da Blanes",
    navLloretDesc:
      "Spiagge vivaci e calette nascoste. Da Blanes si arriva in 25 minuti navigando lungo la costa.",
    navLloretTag1: "Spiagge famose",
    navLloretTag2: "Calette vergini",
    navLloretTag3: "Vita notturna",
    navTossaTitle: "Visita Tossa de Mar",
    navTossaBadge: "45 min da Blanes",
    navTossaDesc:
      "Borgo medievale con castello e acque cristalline. Un paradiso mediterraneo da non perdere.",
    navTossaTag1: "Castello medievale",
    navTossaTag2: "Acque cristalline",
    navTossaTag3: "Borgo pittoresco",
    navLicensedTitle: "Barche Con Patente",
    navLicensedDesc: "Imbarcazioni potenti per la navigazione avanzata con patente.",
    navLicensedTag1: "80-115 CV",
    navLicensedTag2: "Velocità maggiore",
    navLicensedTag3: "Fino a Tossa de Mar",
    mapTitle: "Ci trovate nel Porto di Blanes",
    mapSubtitle: "Facile accesso e parcheggio disponibile vicino al porto turistico.",
    viewMap: "Vedi su Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Noleggio barche con e senza patente a Blanes, Costa Brava.",
    descriptionPostEra: "Noleggio barche con patente a Blanes, Costa Brava. Con titulín o uscita con skipper.",
    quickLinks: "Link Veloci",
    contact: "Contatto",
    followUs: "Seguici",
    rights: "Tutti i diritti riservati.",
    terms: "Termini e Condizioni",
    privacy: "Politica Privacy",
    whatsappInfo: "Informazioni via WhatsApp",
    operatingSeason: "Stagione operativa: Aprile - Ottobre",
    callsAndWhatsapp: "Chiamate e WhatsApp",
    responseTime: "Risposta entro 24h",
    location: "Porto di Blanes",
    region: "Girona, Costa Brava",
    services: "Servizi",
    hours: "Orari",
    businessHours: "9:00 - 20:00 (Alta stagione)",
    flexibleHours: "Orari flessibili secondo disponibilità",
    legal: "Legale",
    call: "Chiamare",
    cancelationPolicy: "Politica di Cancellazione",
    newsletterEmailError: "Inserisci un'email valida",
    extrasSnorkel: "Extra: Snorkeling",
    extrasPaddle: "Extra: Paddle Surf",
    extrasSeascooter: "Extra: Seascooter",
    hourlyRental: "Noleggio orario",
    portParking: "Parcheggio nel porto",
    whatsappMessage: "Ciao, vorrei informazioni sul noleggio barche",
    information: "Informazioni",
    blog: "Blog",
    faqLabel: "Domande Frequenti",
    customerReviews: "Recensioni Clienti",
    cookiesPolicy: "Politica dei Cookie",
    cookieSettings: "Impostazioni cookie",
    newsletterLegal: "Iscrivendoti accetti di ricevere la guida ed email occasionali con novità e offerte di DAMAR COSTA BRAVA S.L. Puoi annullare l'iscrizione da qualsiasi email. Maggiori informazioni nella nostra {privacyPolicy}.",
    legalNotice: "Note Legali",
    rentalConditions: "Condizioni di Noleggio",
    destinations: "Destinazioni",
    gallery: "Galleria",
    accessibility: "Accessibilità",
    independentOperator: "Operatore indipendente · Porto di Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat è un'azienda indipendente. Da non confondere con altri operatori dal nome simile.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Noleggio barche per zona",
    locations: {
      blanes: "Noleggio barche Blanes",
      lloret: "Noleggio barche Lloret de Mar",
      tossa: "Noleggio barche Tossa de Mar",
      malgrat: "Noleggio barche Malgrat de Mar",
      santaSusanna: "Noleggio barche Santa Susanna",
      calella: "Noleggio barche Calella",
      pinedaDeMar: "Noleggio barche Pineda de Mar",
      palafolls: "Noleggio barche Palafolls",
      tordera: "Noleggio barche Tordera",
      barcelona: "Noleggio barche vicino a Barcellona",
      costaBrava: "Noleggio barche Costa Brava",
    },
    pricing: "Prezzi",
    boatsNearBarcelona: "Barche vicino a Barcellona",
  },
  booking: {
    title: "Richiedi la tua prenotazione",
    modalSubtitle: "Solo 2 minuti. Conferma via WhatsApp.",
    specialRateTitle: "Tariffa speciale per questa data",
    specialRateBody: "prezzo adattato alla domanda",
    specialRateFooter: "Il totale finale nel passaggio successivo lo include già.",
    seasonCountdown:
      "I prezzi della stagione 2026 salgono il 1° giugno · mancano {days} giorni · conferma oggi",
    selectBoat: "Seleziona Barca",
    dateTime: "Data e Ora",
    customerDetails: "Dettagli Cliente",
    payment: "Conferma",
    confirmation: "Conferma",
    date: "Data",
    time: "Ora",
    duration: "Durata",
    extras: "Extra",
    customerInfo: "Informazioni Cliente",
    total: "Totale",
    payNow: "Invia richiesta",
    backToFleet: "Torna alla Flotta",
    next: "Avanti",
    back: "Indietro",
    complete: "Completa",
    selectDuration: "Seleziona la durata",
    oneHour: "1 ora",
    twoHours: "2 ore",
    threeHours: "3 ore",
    fourHours: "4 ore - Mezza giornata",
    sixHours: "6 ore",
    eightHours: "8 ore - Giornata intera",
    searchAvailability: "Verifica Disponibilità",
    searchShort: "Verifica",
    dateRequired: "Data richiesta",
    dateRequiredDesc: "Seleziona una data",
    boatRequired: "Barca richiesta",
    boatRequiredDesc: "Seleziona una barca",
    durationRequired: "Durata richiesta",
    durationRequiredDesc: "Seleziona una durata",
    connectionError: "Errore di connessione",
    connectionErrorDesc: "Impossibile connettersi al server",
    verifying: "Verifica disponibilità...",
    verifyingShort: "Verifica...",
    selectDate: "Seleziona la data",
    selectYourBoat: "Seleziona la tua barca",
    continue: "Continua",
    customerData: "Dati del cliente",
    continueToPayment: "Rivedi la richiesta",
    stripePaymentSecure:
      "Confermeremo la disponibilità via WhatsApp entro 2 ore. Nessun impegno fino ad allora.",
    firstName: "Nome",
    lastName: "Cognome",
    phone: "Telefono",
    emailLabel: "Email",
    numberOfPeople: "Persone",
    preferredTime: "Ora di inizio",
    selectTime: "Selezionare...",
    boat: "Barca",
    withLicense: "Con Licenza",
    withoutLicense: "Senza Licenza",
    select: "Selezionare...",
    pricesUpdateByDate: "I prezzi si aggiornano in base alla data",
    sendBookingRequest: "Richiedi via WhatsApp",
    needHelp: "Hai bisogno di aiuto?",
    people: "persone",
    firstNameRequired: "Campo obbligatorio: Nome",
    firstNameRequiredDesc: "Inserisci il tuo nome",
    lastNameRequired: "Campo obbligatorio: Cognome",
    lastNameRequiredDesc: "Inserisci il tuo cognome",
    phoneRequired: "Campo obbligatorio: Telefono",
    phoneRequiredDesc: "Inserisci il tuo numero di telefono",
    emailRequired: "Campo obbligatorio: Email",
    emailRequiredDesc: "Inserisci la tua email",
    emailInvalid: "Email non valida",
    emailInvalidDesc: "Inserisci un email valido",
    peopleRequired: "Campo obbligatorio: Persone",
    peopleRequiredDesc: "Indica il numero di persone",
    timeRequired: "Campo obbligatorio: Ora",
    timeRequiredDesc: "Seleziona un orario di inizio",
    extrasDetails: {
      parking: {
        name: "Parcheggio nel porto",
        description: "Parcheggio nel porto e davanti alla barca",
      },
      cooler: { name: "Borsa frigo", description: "Borsa frigo per tenere le bevande fredde" },
      snorkel: { name: "Kit snorkeling", description: "Attrezzatura completa per snorkeling" },
      paddle: { name: "Paddleboard", description: "Stand-up paddleboard" },
      seascooter: { name: "Seascooter", description: "Scooter subacqueo" },
    },
    summaryTitle: "Riepilogo prenotazione",
    summaryDate: "Data:",
    summarySchedule: "Orario:",
    summaryBoat: "Barca:",
    summaryBasePrice: "Prezzo base:",
    summaryTotal: "Totale:",
    close: "Chiudi",
    pay: "Invia",
    sendRequest: "Richiedi prenotazione",
    error: "Errore",
    missingFields: "Completa tutti i campi obbligatori.",
    missingPersonalData: "Completa tutti i dati personali obbligatori.",
    boatNotFound: "Barca non trovata",
    bookingError: "Errore durante la creazione della prenotazione",
    paymentError: "Errore nell'invio della richiesta",
    noPaymentSession: "Impossibile creare la richiesta",
    bookingCreated: "Prenotazione creata",
    redirectingPayment: "Invio della richiesta di prenotazione...",
    acceptTerms: "Accetto i termini e le condizioni e la politica sulla privacy",
    termsAndConditions: "termini e condizioni",
    privacyPolicy: "politica sulla privacy",
    boatType: "Tipo di barca",
    allBoats: "Tutti",
    optional: "opzionale",
    nationality: "Nazionalità",
    searchNationality: "Cerca nazionalità",
    person: "persona",
    deposit: "Deposito",
    subtotal: "Subtotale",
    season: "Stagione",
    getQuote: "Ottieni Preventivo",
    creatingQuote: "Creazione preventivo...",
    quoteDescription:
      "Ottieni il prezzo finale con le tariffe stagionali e crea una prenotazione temporanea di 30 minuti.",
    quoteCreated: "Preventivo creato.",
    quoteTimeLimit: "Hai 30 minuti per confermare la tua richiesta.",
    processingPayment: "Invio richiesta...",
    estimatedPriceNote:
      "*Prezzo stimato. Il prezzo finale sarà calcolato con le tariffe stagionali.",
    scheduleAndDuration: "Orario e durata",
    startTime: "Orario di inizio",
    iAcceptThe: "Accetto i",
    andThe: "e la",
    extrasSection: {
      title: "Extra e Pacchetti",
      packs: "Pacchetti scontati",
      individual: "Extra individuali",
      included: "Include",
      savings: "Risparmi",
      noPack: "Senza pacchetto",
      selected: "selezionati",
      packSelected: "Pacchetto selezionato",
    },
    coveragesMoreInfo: "Scopri come funzionano",
    coverages: {
      title: "Coperture opzionali",
      weatherName: "Garanzia maltempo",
      weatherDesc: "Decidi tu: se la previsione AEMET del giorno prima indica avviso costiero o 15 nodi o più, annulli e ti rimborsiamo tutto.",
      depositName: "Cauzione ridotta",
      depositDesc: "Lasci {amount}€ di cauzione{standard} il giorno dell'uscita.",
      stepTitle: "Se il mare non collabora",
      stepSubtitle: "Decidi tu come vuoi essere coperto.",
      withoutLabel: "Senza garanzia",
      withoutBody: "Se annulliamo noi per maltempo, scegli tu: nuova data senza costi, buono di 12 mesi o rimborso in denaro. Se decidi di non uscire ma noi usciamo, non c'è rimborso.",
      withLabel: "Con garanzia",
      withBody: "In più decidi tu: se la previsione del giorno prima indica avviso costiero o 15 nodi o più, annulli e ti rimborsiamo tutto.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Avviso costiero ufficiale per la zona nella tua fascia oraria.",
      triggerWindMark: "20 nodi",
      triggerWind: "Vento sostenuto o raffiche superiori, o decisione dell'azienda per sicurezza.",
      standardSuffix: " invece di {std}",
      noneCta: "Continua senza coperture",
      criteriaShort: "Annulliamo noi con avviso AEMET, vento oltre 20 nodi o per sicurezza; con la garanzia puoi annullare tu già da 15 nodi previsti.",
      warnTitle: "Continuare senza la garanzia maltempo?",
      warnBody:
        "Se annulliamo noi per maltempo, scegli comunque tra nuova data, buono o rimborso in denaro. Senza garanzia, però, non puoi annullare tu con rimborso se la previsione è brutta ma noi usciamo.",
      warnAdd: "Aggiungi per {price}€",
      warnContinue: "Continua senza garanzia",
    },
    confirmTitle: "Conferma prenotazione",
    confirmSubtitle: "Verifica i dettagli. Conferma via WhatsApp in meno di 2 ore.",
    summaryClient: "Cliente",
    estimatedTotal: "Totale stimato",
    basePrice: "Prezzo base",
    discountApplied: "Sconto applicato",
    priceConfirmedWhatsApp: "Il prezzo finale è confermato via WhatsApp",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Prenotato",
    timeSlotMaxDurationSuffix: " · solo {n}h disponibili",
    errors: {
      codeValidation: {
        title: "Codice non valido",
        description: "Impossibile verificare il codice sconto. Riprova.",
      },
      inquirySave: {
        title: "Errore nel salvataggio",
        description: "Il tuo messaggio WhatsApp è partito, ma non siamo riusciti a registrarlo internamente.",
      },
    },
    requestSent: {
      title: "Richiesta inviata via WhatsApp",
      description: "Controlla WhatsApp per confermare la tua prenotazione con noi.",
    },
    gdprConsent:
      "Ho letto e accetto la {privacyPolicy} e le {termsAndConditions}. I miei dati saranno trattati per gestire la mia prenotazione (GDPR Art. 6.1.b).",
    gdprPassive:
      "Inviando questa richiesta, accetti la nostra {privacyPolicy}, le {termsAndConditions} e i {siteTerms}.",
    errorGeneric: "Si è verificato un errore imprevisto",
    errorPayment: "Errore nell'invio della richiesta",
    backToHome: "Torna alla home",
    gdprPrivacyLink: "Informativa sulla Privacy",
    gdprTermsLink: "Condizioni Generali di Noleggio",
    gdprSiteTermsLink: "Termini e Condizioni",
    stepExperience: "Esperienza",
    stepPersonalize: "Personalizza",
    stepPay: "Conferma",
    stepCounter: "Passo {current} di {total}",
    chooseBoatFirst: "Seleziona una barca per scegliere un orario",
    chooseTimeFirst: "Seleziona prima data e barca",
    quoteConfirmedTitle: "Quasi pronto. Un messaggio e si salpa.",
    quoteConfirmedNote: "Ti teniamo la barca non appena leggiamo il tuo messaggio.",
    whatsappFlowTitle: "Ti portiamo su WhatsApp con tutto pronto",
    whatsappFlowBody:
      "Premi Invia e ti rispondiamo non appena leggiamo il messaggio. Confermiamo la disponibilità e il pagamento lo chiudiamo il giorno del noleggio.",
    openingWhatsapp: "Apertura di WhatsApp…",
    requestViaWhatsapp: "Richiedi via WhatsApp",
    whatsappFooterNote: "Devi solo premere Invia. Senza impegno finché non confermiamo.",
  },
  faq: {
    title: "Domande Frequenti",
    subtitle: "Trova risposte a tutte le tue domande sul noleggio barche a Blanes, Costa Brava.",
    askQuestion: "Fai una Domanda",
    bookNow: "Prenota Ora",
    moreQuestions: "Altre Domande?",
    pricing: {
      title: "Prenotazioni e Prezzi",
      questions: {
        prices: "Quali sono i prezzi di noleggio?",
        howToBook: "Come posso fare una prenotazione?",
        payment: "Quali metodi di pagamento accettate?",
        cancellation: "Qual è la politica di cancellazione?",
      },
    },
    licenses: {
      title: "Patenti e Requisiti",
      questions: {
        withoutLicense: "Posso noleggiare senza patente nautica?",
        withLicense: "Quali patenti accettate per barche grandi?",
        minAge: "Qual è l'età minima per noleggiare?",
        experience: "Ho bisogno di esperienza di navigazione precedente?",
      },
    },
    includes: {
      title: "Cosa è Incluso nel Noleggio",
      questions: {
        included: "Cosa è incluso nel prezzo?",
        fuel: "Devo pagare carburante extra?",
        extras: "Quali extra posso aggiungere?",
        bring: "Cosa devo portare?",
      },
    },
    navigation: {
      title: "Navigazione e Sicurezza",
      questions: {
        zone: "Dove posso navigare?",
        safety: "Quali misure di sicurezza avete?",
        weather: "Cosa succede se fa brutto tempo?",
        emergency: "Cosa faccio in caso di emergenza?",
      },
    },
    practical: {
      title: "Informazioni Pratiche",
      questions: {
        schedule: "Quali sono gli orari disponibili?",
        arrival: "Quando devo arrivare al porto?",
        parking: "C'è parcheggio disponibile?",
        luggage: "Posso lasciare bagagli al porto?",
      },
    },
    season: {
      title: "Stagione e Disponibilità",
      questions: {
        when: "Quando è aperta la stagione?",
        availability: "Come posso controllare la disponibilità?",
        advance: "Con quanto anticipo devo prenotare?",
      },
    },
  },
  common: {
    loading: "Caricamento...",
    error: "Errore",
    success: "Successo",
    yes: "Sì",
    no: "No",
    close: "Chiudi",
    cancel: "Annulla",
    confirm: "Conferma",
    save: "Salva",
    edit: "Modifica",
    delete: "Elimina",
    search: "Cerca",
    filter: "Filtra",
    sort: "Ordina",
    showMore: "Mostra di più",
    showLess: "Mostra di meno",
  },
  breadcrumbs: {
    home: "Home",
    boats: "Barche",
    fleet: "Flotta",
    locations: "Posizioni",
    categories: "Categorie",
    legal: "Legale",
    faq: "FAQ",
    categoryLicenseFree: "Barche senza Patente",
    categoryLicensed: "Barche con Patente",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Noleggio Barche Malgrat de Mar",
    locationSantaSusanna: "Noleggio Barche Santa Susanna",
    locationCalella: "Noleggio Barche Calella",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Termini e Condizioni",
    cookiesPolicy: "Politica dei Cookie",
    gallery: "Galleria",
    blog: "Blog",
    about: "Chi Siamo",
    giftCards: "Carte Regalo",
    routes: "Percorsi",
    testimonios: "Recensioni",
  },
  relatedBoats: {
    title: "Potrebbe interessarti anche",
    viewDetails: "Vedi dettagli",
    from: "da",
  },
  availability: {
    title: "Disponibilità",
    available: "Disponibile",
    partial: "Parziale",
    booked: "Prenotato",
    offSeason: "Fuori stagione",
    slotsFor: "Orari per il",
    noSlots: "Nessun orario disponibile per questa data",
    selectDay: "Seleziona un giorno per vedere gli orari disponibili",
    book: "Prenota",
  },
  gallery: {
    title: "Galleria Fotografica",
    subtitle: "Foto dei nostri clienti che si godono la Costa Brava",
    sharePhoto: "Condividi la tua foto",
    noPhotos: "Non ci sono ancora foto.",
    submitTitle: "Condividi la tua foto",
    photo: "Foto",
    yourName: "Il tuo nome",
    caption: "Descrizione (opzionale)",
    boat: "Barca",
    tripDate: "Data",
    submit: "Invia foto",
    choosePhoto: "Scegli una foto",
    changePhoto: "Cambia la foto",
    uploading: "Caricamento...",
    onlyImages: "Sono ammesse solo immagini",
    tooBig: "L'immagine non può superare i 10 MB",
    uploadError: "Non siamo riusciti a caricare la foto. Riprova.",
    photoRequired: "Scegli prima una foto",
    chooseBoat: "Scegli una barca",
    sending: "Invio in corso...",
    sent: "Foto inviata",
    sentText: "La controlliamo prima di pubblicarla.",
    sendError: "Non siamo riusciti a inviare la foto. Riprova.",
  },
  giftCardBanner: {
    title: "Regala un'esperienza unica in mare",
    subtitle: "Carte regalo da 50 €. Il regalo perfetto per ogni occasione.",
    cta: "Acquista carta regalo",
  },
  boatClubPromo: {
    eyebrow: "Un altro modo di prendere il mare",
    title: "Costa Brava Boat Club",
    subtitle: "La tua barca tutto l'anno senza comprarla. Quota mensile, posti limitati per barca e prenotazione online quando hai voglia di navigare.",
    perk1: "Naviga tutto l'anno",
    perk2: "Posti limitati per barca",
    perk3: "Prenota online dalla tua area",
    priceFrom: "Da",
    priceAmount: "200 €",
    pricePer: "al mese",
    cta: "Scopri il club",
    dismiss: "Non ora",
  },
  codeValidation: {
    haveCode: "Hai un codice regalo, sconto, amico o allievo?",
    phoneMismatch: "Questo codice è legato a un altro telefono: usa quello con cui ti sei registrato",
    notApplicable: "Questo codice vale solo per le barche con patente",
    dateNotApplicable: "Questo codice non è valido per la data scelta: vale per noleggi nel 2027",
    enterCode: "Inserisci il tuo codice",
    validate: "Validare",
    validGiftCard: "Carta regalo valida",
    validDiscount: "Codice sconto valido",
    invalidCode: "Codice non valido o scaduto",
    value: "Valore",
    discount: "Sconto",
    applied: "Applicato",
    apply: "Applica",
    notFound: "Questo codice non esiste, controlla la scrittura",
    expired: "Questo codice è scaduto",
    consumed: "Questo codice è già stato usato",
    cancelled: "Questo codice è stato annullato",
    inactive: "Questo codice non è ancora attivo",
    serverError: "Non siamo riusciti a verificare il codice adesso: riprova",
    validReferral: "Codice amico valido",
    referralPerk: "Ricevi il Pack Premium gratis (30€). Te lo confermiamo su WhatsApp.",
  },
  giftCards: {
    title: "Carte Regalo",
    subtitle: "Regala un'esperienza nautica indimenticabile sulla Costa Brava",
    selectAmount: "Seleziona importo",
    customAmount: "Importo personalizzato",
    details: "I tuoi dati",
    yourName: "Il tuo nome",
    yourEmail: "La tua email",
    yourNameRequired: "Il tuo nome è obbligatorio",
    yourEmailRequired: "La tua email è obbligatoria",
    recipientInfo: "Dati del destinatario",
    recipientName: "Nome del destinatario",
    recipientEmail: "Email del destinatario",
    recipientNameRequired: "Il nome del destinatario è obbligatorio",
    recipientEmailRequired: "L'email del destinatario è obbligatoria",
    message: "Messaggio personale (facoltativo)",
    messagePlaceholder: "Scrivi un messaggio per il destinatario...",
    total: "Totale",
    validOneYear: "Valida per 1 anno",
    allBoats: "Utilizzabile su tutte le barche",
    buy: "Richiedi la carta regalo",
    processing: "Invio della richiesta...",
    purchaseSuccess: "Richiesta ricevuta",
    purchaseSuccessDesc:
      "Ti scriviamo via email con i passaggi per completare il pagamento. Appena confermato, inviamo la carta al destinatario. Nessun pagamento online.",
    code: "Codice della carta",
    forRecipient: "Per",
    backHome: "Torna alla home",
    buyAnother: "Richiedi un'altra",
    whyTitle: "Perché regalare un'esperienza in barca?",
    whyP1:
      "Un regalo originale che non si dimentica. Navigare tra le calette della Costa Brava, scoprire spiagge nascoste e godersi il Mediterraneo è un'esperienza unica che supera qualsiasi regalo materiale.",
    whyP2:
      "Le nostre carte regalo sono valide per tutte le nostre {count} barche: i motoscafi con patente e l'escursione privata con skipper. Il destinatario sceglie la barca, la data e la durata che preferisce durante tutta la stagione (da aprile a ottobre).",
    whyP3:
      "Perfetta per compleanni, anniversari, addii al celibato o al nubilato o semplicemente per sorprendere una persona speciale. Il mare è sempre il regalo migliore.",
    viewFleet: "Vedi la flotta",
    ctaTitle: "Il mare è sempre il regalo migliore",
    faqTitle: "Domande frequenti sulle carte regalo",
    faqItems: [
      {
        question: "Per quanto tempo è valida la carta regalo?",
        answer:
          "La carta regalo ha una validità di 1 anno dalla data di acquisto. Può essere utilizzata in qualsiasi momento durante la stagione di navigazione (da aprile a ottobre).",
      },
      {
        question: "Il destinatario può scegliere la barca?",
        answer:
          "Sì, il destinatario può scegliere qualsiasi barca della nostra flotta, salvo disponibilità. Se il valore della carta non copre il totale, può pagare la differenza.",
      },
      {
        question: "Come si utilizza la carta regalo?",
        answer:
          "Il destinatario riceverà un codice univoco via email. Per utilizzarla, basta contattarci su WhatsApp al +34 611 500 372 o via email indicando il codice e la data desiderata.",
      },
    ],
    ctaSubtitle:
      "Sorprendi una persona speciale con un'esperienza indimenticabile navigando tra le calette della Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "Questa barca non è più a noleggio",
    retiredBody: "Dal 1° ottobre 2026 la legge richiede la patente nautica per noleggiare qualsiasi barca a motore, e questa faceva parte della nostra flotta senza patente. Con la patente base guidi i nostri motoscafi, e se preferisci non stare al timone, esci con lo skipper.",
    retiredCta: "Vedi la flotta disponibile",
    notFound: "Barca non trovata",
    loadError: "Non siamo riusciti a caricare la barca. Aspetta un momento e riprova.",
    backToFleet: "Torna alla flotta",
    description: "Descrizione",
    fuelIncluded: "Carburante incluso!",
    whatsappPrefill:
      "Ciao, sono interessato alla {boatName}. Potreste darmi maggiori informazioni?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Bassa",
    seasonMid: "Media",
    seasonHigh: "Alta",
    priceIncludes: "Il prezzo include:",
    pricesForDay: "Prezzi per {day}",
    backToSeasonPrices: "Vedi prezzi stagionali",
    specialRateIncrease: "Tariffa speciale",
    specialRateDiscount: "Sconto applicato",
    loadingPrices: "Caricamento prezzi…",
    noPricesForDate: "Nessuna tariffa configurata per questa data",
    occupiedHoursForDay: "Da {ranges} già prenotata",
    checkAvailability: "Scegli una data e vedrai i prezzi",
    selectDateTitle: "Il tuo giorno, il tuo prezzo",
    selectDateBody: "Scegli il giorno e ti mostriamo i posti liberi e il prezzo reale.",
    heroChipsLabel: "Fiducia e garanzie",
    heroChipReviews: "{rating} · {count} recensioni su Google",
    heroChipFuelInsurance: "Carburante e assicurazione inclusi",
    heroChipInsurance: "Assicurazione inclusa",
    heroChipWeather: "Se il mare non aiuta: nuova data o rimborso",
    recommendedBadge: "Consigliato",
    viewsToday: "visite a questa barca oggi",
    viewCustomerGallery: "Vedi galleria foto clienti",
    fuelIncludedShort: "Carburante incluso",
    fuelNotIncludedNote: "Carburante non incluso (in base al consumo)",
    mainFeatures: "Caratteristiche Principali",
    noFeatures: "Nessuna caratteristica disponibile",
    technicalSpecs: "Specifiche Tecniche",
    specModel: "Modello:",
    specLength: "Lunghezza:",
    specBeam: "Larghezza:",
    specEngine: "Motore:",
    specFuel: "Carburante:",
    specCapacity: "Capacità:",
    specDeposit: "Deposito:",
    equipmentIncluded: "Attrezzatura Inclusa",
    noEquipment: "Nessuna attrezzatura disponibile",
    licenseFreeAdvantages: "Vantaggi delle Barche Senza Patente",
    totalAccessibility: "Accessibilità Totale",
    noLicenseNeeded: "Non servono patente né qualifiche",
    quickLearning: "Apprendimento rapido (15 minuti)",
    lowerCost: "Costo di noleggio inferiore",
    perfectBeginners: "Perfetto per principianti",
    guaranteedFun: "Divertimento Garantito",
    accessCoves: "Accesso a calette e spiagge dal mare",
    idealFamilies: "Ideale per famiglie con bambini",
    safeCoastalNavigation: "Navigazione in zona costiera sicura",
    immediateAvailability: "Disponibilità immediata",
    availableExtras: "Extra Disponibili",
    extrasNote:
      "Puoi aggiungere questi extra al completamento della prenotazione online o direttamente al porto prima della partenza.",
    importantInfo: "Informazioni Importanti",
    essentialDoc:
      "Indispensabile: Presentarsi con documento d'identità o passaporto in corso di validità",
    essentialDocLicense: " e patente nautica originale",
    licenseRequired: "Patente nautica richiesta",
    noLicenseRequired: "Nessuna patente nautica necessaria",
    idealForGroups: "Ideale per famiglie e gruppi fino a {capacity} persone",
    perfectExplore: "Perfetto per esplorare le calette della Costa Brava",
    fuelInsuranceIncluded: "Carburante, assicurazione e attrezzatura di sicurezza inclusi",
    fuelNotIncluded: "Carburante NON incluso, assicurazione e attrezzatura di sicurezza inclusi",
    conditions: "Condizioni:",
    rentalConditions: "le condizioni generali di noleggio",
    beforeBooking: "prima di effettuare la prenotazione.",
    whatToBringTitle: "Cosa portare per il noleggio barca sulla Costa Brava",
    whatToBringItems: [
      "Crema solare resistente all'acqua (SPF 50+ consigliato)",
      "Occhiali da sole con cordino di sicurezza",
      "Abbigliamento comodo e scarpe antiscivolo (suola bianca)",
      "Asciugamano e costume da bagno",
      "Acqua e spuntini leggeri per la traversata",
      "Berretto o cappello per la protezione solare",
    ],
    whatToBringTip:
      "Arriva al Porto di Blanes 15 minuti prima della partenza per il briefing di sicurezza.",
    imageAria: "Immagine",
    ssrPricesTitle: "Prezzi per stagione",
    ssrPricesIntro: "Tariffe in euro in base alla durata del noleggio, IVA inclusa.",
    ssrMaxDuration: "Durata massima del noleggio: {hours} ore.",
    ssrInsurance: "Assicurazione: ogni imbarcazione ha l'assicurazione di responsabilità civile obbligatoria (RD 607/1999), ampliata con una responsabilità civile volontaria per i danni a terzi, e una copertura infortuni per gli occupanti secondo la polizza di ciascuna imbarcazione. La copertura infortuni vale per il numero di posti omologato: superarlo lascia l'intera uscita senza copertura.",
    ssrBookingNote: "Prenotazione su richiesta: confermiamo la disponibilità su WhatsApp e il pagamento si effettua di persona al Porto di Blanes, senza pagamenti online.",
  },
  wizard: {
    stepBoat: "Barca",
    stepTrip: "Escursione",
    stepExtras: "Extra",
    stepYourData: "I tuoi dati",
    stepConfirm: "Confermare",
    estimatedTime: "~2 min",
    chooseYourBoat: "Quale barca fa per te?",
    haveNauticalLicense: "Hai la patente nautica?",
    withoutLicense: "Non ce l'ho",
    withLicense: "Sì, ce l'ho",
    selectABoat: "Seleziona una barca",
    selectDate: "Seleziona data",
    yourTrip: "La tua escursione",
    howLongHowMany: "Quanto tempo vuoi goderti?",
    duration: "Durata",
    departureTime: "Ora di partenza",
    selectTime: "Seleziona ora",
    numberOfPeople: "Numero di persone",
    maxCapacityError: "Questa barca ha una capacità massima di {max} persone",
    yourData: "I tuoi dati",
    confirmViaWhatsApp: "Conferma via WhatsApp in meno di 2 ore",
    firstName: "Nome",
    lastName: "Cognome",
    fullName: "Nome completo",
    phone: "Telefono",
    searchCountry: "Cerca paese...",
    email: "Email",
    emailHelper: "Ti inviamo qui il riepilogo se lo lasci",
    date: "Data",
    durationMinPeakSeason: "Min. {duration} ad agosto (alta stagione)",
    durationMinWeekend: "Min. {duration} nei fine settimana",
    mostPopular: "Più popolare",
    suggestedDate: "Prossimo sabato disponibile",
    missingFieldsTitle: "Controlla i campi evidenziati",
    missingFieldsDesc: "Mancano alcuni dati. Guarda i campi in rosso.",
  },
  bookingWizard: {
    steps: {
      whenWho: "Quando salpi?",
      whenWhoShort: "Quando?",
      yourBoat: "La tua barca",
      departureDuration: "Ora e durata",
      upgradeYourDay: "Migliora la tua giornata",
      coverages: "Garanzie",
      yourDetails: "Conferma",
    },
    hints: {
      pricesNextStep: "Nel passaggio successivo vedrai i prezzi reali per la tua data.",
      boatNotAvailableForDate: "Nessuna disponibilità per il {date}. Prova un altro giorno o cambia barca.",
      capacityExceeded: "Questa barca ammette fino a {max} persone. Cambia barca o riduci il gruppo.",
      noOnlinePayment: "Nessun pagamento online, confermiamo via WhatsApp",
      submitReassurance: "Rispondiamo entro 2 ore. Nessun pagamento online, senza impegno.",
    },
    boatStatus: {
      partial: "Poche ore disponibili",
      booked: "Al completo quel giorno",
      changeDate: "Cambia data",
      seeOtherBoat: "Vedi un'altra barca",
    },
    multiBoat: {
      title: "Le vostre barche",
      subtitle: "Per {n} persone abbiamo bisogno di 2 barche",
      recommended: "Consigliato",
      combinedCapacity: "{n} posti in totale",
      noCombinations: "Nessuna combinazione disponibile per questo gruppo.",
      chooseManually: "Scegliere le barche manualmente",
    },
    fuel: {
      included: "Carburante incluso",
      notIncluded: "Carburante non incluso",
    },
    restoreBanner: {
      message: "Riprendiamo da dove avevi lasciato",
      startOver: "Ricominciare",
    },
    exitIntent: {
      title: "La tua prenotazione è ancora qui",
      description: "La confermiamo via WhatsApp?",
      cta: "Chatta su WhatsApp",
      whatsappMessage: "Ciao, stavo per prenotare una barca a Blanes. Puoi aiutarmi a confermare la disponibilità?",
    },
    boatReq: {
      captained: "Con skipper, senza titolo",
      licensed: "Con Licenza di Navigazione",
    },
    licenseVerifier: {
      title: "Verifica la tua patente nautica",
      subtitle: "30 secondi per scoprire se la tua patente è valida per noleggiare in Spagna.",
      panelEyebrow: "Verifica la tua patente · 30 s",
      compactCta: "Verifica il tuo titolo in 30 s",
      panelHelper: "Scopri se la tua patente è valida per noleggiare in Spagna.",
      discoverCta: "La tua patente è valida? Verificalo in 1 minuto",
      countryLabel: "Paese che ha rilasciato la tua patente",
      countryPlaceholder: "Seleziona un paese",
      countrySearchPlaceholder: "Cerca paese...",
      countryNotFound: "Nessun paese trovato.",
      licenseTypeLabel: "Tipo di patente",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Patente nautica del mio paese",
        icc_only: "Ho solo l'ICC (International Certificate of Competence)",
        other: "Altra",
      },
      hasIccLabel: "Hai un ICC (International Certificate of Competence)?",
      hasIccYes: "Sì",
      hasIccNo: "No",
      verify: "Verificare",
      skip: "Verifico dopo",
      change: "Modificare",
      result: {
        valid: "La tua patente è valida in Spagna",
        probablyValid: "Probabilmente valida",
        needsIcc: "Ti serve un ICC",
        notRecognized: "La tua patente non è riconosciuta direttamente",
        insufficient: "La tua patente non raggiunge il livello minimo",
        inlandOnly: "La tua patente è solo per acque interne",
      },
      resultDesc: {
        valid: "La tua patente nazionale è valida in Spagna con le attribuzioni che ti dà nel tuo paese di origine.",
        probablyValid: "Porta l'ICC originale il giorno del noleggio. Te lo chiederemo prima di salpare.",
        needsIcc: "Il tuo paese rilascia l'ICC. Richiedilo alla tua federazione nautica prima di viaggiare.",
        notRecognized: "La tua patente nazionale non è riconosciuta direttamente in Spagna. Scrivici su WhatsApp e vediamo insieme le opzioni.",
        insufficient: "La tua patente è di livello inferiore alla Licencia de Navegación spagnola, il minimo per la nostra flotta con patente. Valuta di ottenere la LN o un titolo superiore.",
        inlandOnly: "La tua patente autorizza fiumi e laghi, non la navigazione marittima, quindi non vale per le nostre barche. Con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) potrai guidarle, oppure puoi uscire con lo skipper nell'escursione privata.",
      },
      pill: {
        valid: "Valida",
        probablyValid: "Probabilmente valida",
        needsIcc: "Serve ICC",
        notRecognized: "Non riconosciuta",
        insufficient: "Insufficiente",
        inlandOnly: "Solo acque interne",
        unknown: "Non verificata",
      },
      equivalentTo: "Equivale a {level} nel sistema spagnolo",
      meetsFleet: "Valida per la nostra flotta con patente.",
      insufficientForFleet: "Insufficiente per la nostra flotta. Ti serve PER o superiore.",
      ctaContinue: "Continuare",
      ctaContinueAnyway: "Continuare comunque",
      ctaSwitchToUnlicensed: "Vedi barche senza patente",
      ctaWhatsApp: "Contattaci su WhatsApp",
      whatsappTemplate: "Ciao, ho una patente nautica di {country} e vorrei confermare se è valida per noleggiare.",
      offlineHint: "Sei offline. WhatsApp si aprirà comunque e invierà il messaggio quando tornerai online.",
      disclaimer: "Informazione orientativa basata sul Regio Decreto 875/2014. L'autorizzazione finale dipende dalla Capitaneria di Porto.",
      disclaimerLink: "Vedi la norma",
    },
    slotConflict: {
      title: "Le {time} non sono più libere",
      subtitle: "Ti proponiamo questi orari vicini:",
      noAlternatives: "Non ci sono altri orari liberi quel giorno. Cambia data o scrivici su WhatsApp.",
      changeDate: "Cambia data",
      checking: "Sto controllando la disponibilità…",
      toastTitle: "Scegli un'alternativa",
      toastDesc: "Il tuo orario preferito non è più disponibile.",
    },
  },
  validation: {
    required: "Manca questo dato",
    invalidEmail: "Controlla l'email, manca la @ o il .com",
    invalidPhone: "Solo numeri, senza spazi né trattini",
    futureDate: "Seleziona una data futura",
    minPeople: "Minimo 1 persona",
    addName: "Aggiungi il tuo nome",
    addPhone: "Aggiungi il tuo telefono",
    pickDate: "Scegli una data",
    pickTime: "Scegli un orario",
    pickDuration: "Scegli quanto tempo",
    pickBoat: "Scegli una barca",
    addPeople: "Quanti siete?",
  },
  reviews: {
    googleReviews: "su Google",
    opinions: "recensioni",
    title: "Migliaia di famiglie l'hanno già vissuto",
    subtitle: "Esperienze reali di clienti che tornano ogni estate",
    viewAll: "Vedi tutte le recensioni",
    boatReviewsTitle: "Recensioni dei clienti",
    reviewCount: "recensioni",
  },
  destinations: {
    fromBlanes: "Destinazioni da Blanes",
    fromBlanesSub:
      "Esplora le location più spettacolari della Costa Brava dal nostro porto base a Blanes",
    boatTypes: "Tipi di Imbarcazione",
    boatTypesSub: "Scegli il tipo di barca più adatto alla tua esperienza e alle tue esigenze",
    viewDetails: "Vedi Dettagli",
    viewBoats: "Vedi Barche",
    tossaName: "Visita Tossa de Mar",
    tossaDesc: "Borgo medievale protetto da mura. Il gioiello storico più bello della Costa Brava.",
    tossaDuration: "1h di navigazione",
    tossaH1: "Vila Vella",
    tossaH2: "Storia medievale",
    tossaH3: "Acque cristalline",
    licenseFree: "Barche Senza Patente",
    licenseFreeDesc:
      "Imbarcazioni fino a 15 CV che non richiedono patente nautica. Perfette per principianti e famiglie.",
    licenseFreeFeat1: "Fino a 15 CV",
    licenseFreeFeat2: "4-5 persone",
    licenseFreeFeat3: "Facile da manovrare",
  },
  homepageLocations: {
    sectionTitle: "Noleggio barche sulla Costa Brava",
    sectionSubtitle: "Naviga dal porto di Blanes verso le migliori destinazioni della costa",
    sailTo: "Destinazioni in barca",
    nearbyTowns: "Città vicine",
    blanes: "Noleggio barca Blanes",
    blanesDesc: "Porto base, tutte le barche partono da qui",
    costaBrava: "Noleggio barca Costa Brava",
    costaBravaDesc: "Esplora le migliori calette della Costa Brava",
    lloret: "Noleggio barca Lloret de Mar",
    lloretDesc: "25 min di navigazione, spiagge e calette nascoste",
    tossa: "Noleggio barca Tossa de Mar",
    tossaDesc: "30-45 min di navigazione con patente: borgo medievale fortificato",
    malgrat: "Barche vicino a Malgrat de Mar",
    malgratDesc: "10 min in auto fino al porto di Blanes",
    santaSusanna: "Barche vicino a Santa Susanna",
    santaSusannaDesc: "15 min in auto fino al porto di Blanes",
    calella: "Barche vicino a Calella",
    calellaDesc: "20 min in auto fino al porto di Blanes",
    pineda: "Barche vicino a Pineda de Mar",
    pinedaDesc: "18 min in auto, collegamento diretto in treno",
    palafolls: "Barche vicino a Palafolls",
    palafollsDesc: "12 min in auto, ideale dai campeggi",
    tordera: "Barche vicino a Tordera",
    torderaDesc: "15 min in auto, porta della Costa Brava",
    barcelona: "Noleggio barca vicino a Barcellona",
    barcelonaDesc: "1h in auto, la Costa Brava più vicina",
  },
  categoryLicenseFree: {
    synonymsTitle: "Motoscafo, barca o imbarcazione? È lo stesso",
    synonymsBody: "Comunque lo cerchi: noleggio motoscafi sulla Costa Brava, noleggio imbarcazioni senza patente o affittare una barca a Blanes. Le nostre 4 barche senza patente sono motoscafi da diporto fino a 5 metri e 15 CV che qualsiasi adulto può guidare senza patente nautica. Stessa barca e stesso prezzo da 85€/h con carburante incluso, comunque tu la chiami.",
    heroTitle: "Barche Senza Patente a Blanes",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Barche senza patente a Blanes: dal 1 ottobre 2026 non le noleggiamo più",
    postEraHeroDescription: "Dal 1° ottobre 2026 la legge richiede la patente nautica per noleggiare qualsiasi barca a motore, e abbiamo ritirato le nostre piccole barche senza patente. Con il titulín, che si ottiene in 1 giorno senza esame, guidi i nostri motoscafi; e se preferisci non stare al timone, esci con lo skipper.",
    postEraBadge: "Titulín o skipper",
    postEraCtaButton: "Vedi i motoscafi con titulín",
    postEraNoticeTitle: "Cosa cambia il 1 ottobre 2026",
    postEraNoticeBody: "Fino al 30 settembre 2026 noleggiavamo barche piccole senza alcuna patente. Dal 1 ottobre la legge richiede che chi noleggia abbia almeno la Licencia de Navegación, e quelle barche non si noleggiano più. Con essa guidi qualsiasi barca fino a 6 metri entro 2 miglia dalla costa, compresi i nostri tre motoscafi con patente. Senza patente, l'alternativa è l'escursione privata con skipper.",
    postEraNoticeLink: "Cos'è il titulín e quali barche permette",
    postEraFaqCarnetAnswer: "Sì. Dal 1 ottobre 2026 (Regio Decreto 1188/2025) per noleggiare qualsiasi barca a motore serve una patente nautica, per questo non noleggiamo più barche senza patente. Il minimo è la Licencia de Navegación (titulín): un corso di un giorno, 2 ore di teoria e 4 di pratica, senza esame e senza scadenza, rilasciato dalle scuole nautiche autorizzate. Copre i nostri tre motoscafi con patente. Senza patente puoi uscire con uno skipper nell'escursione privata.",
    heroDescription:
      "4 barche senza patente da 85€/h al Porto di Blanes, carburante incluso. Fino a 5 persone, senza patente né titolazione, senza esperienza precedente. Briefing di sicurezza di 15 minuti e si parte per navigare nelle cale della Costa Brava: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina e Sa Boadella fino alla Spiaggia di Fenals (Lloret de Mar).",
    badgeNoLicense: "Nessuna Patente Necessaria",
    badgePower: "Fino a 15 CV",
    badgeCapacity: "4-7 persone",
    whatAreTitle: "Cosa Sono le Barche Senza Patente?",
    freeNavigation: "Navigazione Libera",
    freeNavigationDesc:
      "Le barche senza patente sono imbarcazioni fino a 15 CV (11 kW) di potenza che possono essere condotte senza patente nautica ufficiale. Perfette per chi vuole godersi il mare senza complicazioni.",
    easyToHandle: "Facili da Manovrare",
    easyToHandleDesc:
      "Queste imbarcazioni sono progettate per essere intuitive e sicure. Con comandi semplici e stabilità garantita, chiunque può imparare a condurle in pochi minuti.",
    safeLimits: "Limiti di Sicurezza",
    safeLimitsDesc:
      "Per legge, possono navigare solo fino a 2 miglia nautiche dalla costa e in acque protette. Questo garantisce che sarai sempre in zona sicura e potrai tornare al porto facilmente.",
    completeEquipment: "Equipaggiamento Completo",
    completeEquipmentDesc:
      "Tutte le nostre barche includono dotazioni di sicurezza regolamentari, giubbotti salvagente, estintore, e accessori come frigorifero, tendalino, attrezzatura da snorkeling e radio.",
    fleetTitle: "La Nostra Flotta Senza Patente",
    advantagesTitle: "Vantaggi delle Barche Senza Patente",
    totalAccessibility: "Accessibilità Totale",
    noLicenseNeeded: "Non serve patente né certificato",
    quickLearning: "Apprendimento rapido (15 minuti)",
    lowerCost: "Costo di noleggio inferiore",
    perfectBeginners: "Perfetto per principianti",
    guaranteedFun: "Divertimento Garantito",
    accessCoves: "Accesso a calette e spiagge dal mare",
    idealFamilies: "Ideale per famiglie con bambini",
    safeCoastalNavigation: "Navigazione in zona costiera sicura",
    immediateAvailability: "Disponibilità immediata",
    safetyTitle: "Sicurezza e Requisiti",
    minRequirements: "Requisiti Minimi",
    minAge: "Età minima: 18 anni (conducente)",
    validId: "Documento di identità valido",
    deposit: "Cauzione: 200€ (rimborsabile)",
    safetyBriefing: "Briefing di sicurezza (15 min)",
    safetyIncluded: "Sicurezza Inclusa",
    lifeJackets: "Giubbotti salvagente per tutti",
    fireExtinguisher: "Estintore e attrezzatura di emergenza",
    vhfRadio: "Radio VHF per comunicazione",
    civilLiability: "Assicurazione di responsabilità civile",
    ctaTitle: "Pronto per la tua Prima Avventura Senza Patente?",
    ctaDescription:
      "Noleggia una barca senza patente e scopri la libertà di navigare lungo la Costa Brava senza complicazioni. Ideale per principianti e famiglie!",
    ctaButton: "Prenota Barca Senza Patente",
    regulationTitle: "Normativa sulla Navigazione senza Patente in Spagna",
    regulationIntro:
      "In Spagna, il Regio Decreto 875/2014 disciplina le qualifiche nautiche e stabilisce che le imbarcazioni con motori fino a 11,26 kW (15 CV) possono essere condotte senza alcuna patente o qualifica nautica. Questa normativa consente a qualsiasi persona di eta pari o superiore a 18 anni di noleggiare e guidare una barca senza patente in modo completamente legale.",
    regulationRequirements:
      "I requisiti sono semplici: avere almeno 18 anni, ricevere un briefing sulla sicurezza prima della partenza (sempre incluso da noi), indossare giubbotti di salvataggio per tutti i passeggeri e rispettare i limiti di navigazione stabiliti. Non e necessaria alcuna esperienza precedente ne formazione specifica.",
    regulationAllowed:
      "Con una barca senza patente puoi navigare liberamente lungo la costa di Blanes, ancorare in calette e spiagge, fare snorkeling, prendere il sole in mare ed esplorare le scogliere della Costa Brava. Il tutto entro un raggio di 2 miglia nautiche dalla costa e in condizioni meteorologiche favorevoli.",
    regulationNotAllowed:
      "Le barche senza patente non possono navigare di notte, avventurarsi oltre 2 miglia nautiche dalla costa, né trasportare più passeggeri di quanti indicati nelle specifiche tecniche della barca. Questi limiti esistono per garantire la sicurezza di tutti i naviganti.",
    regulationFuelIncluded:
      "Nelle nostre barche senza patente, il carburante è incluso nel prezzo del noleggio. Non dovrai preoccuparti di fare rifornimento né di costi aggiuntivi per il carburante. Il prezzo che vedi è il prezzo finale.",
    comparisonTitle: "Confronto Dettagliato delle Nostre Barche senza Patente",
    comparisonIntro:
      "Disponiamo di 4 imbarcazioni senza patente nel Porto di Blanes, ognuna con il proprio carattere. Consulta la tabella per trovare quella che si adatta meglio ai tuoi piani.",
    comparisonBoatName: "Barca",
    comparisonCapacity: "Capacita",
    comparisonEngine: "Motore",
    comparisonBestFor: "Ideale per",
    comparisonPriceLow: "Prezzo 2h (bassa)",
    comparisonPriceHigh: "Prezzo 2h (alta)",
    comparisonSolar450: "Prendere il sole con ampio solarium",
    comparisonRemus450: "Famiglie e coppie (il più popolare)",
    comparisonAstec400: "Coppie, miglior prezzo per persona",
    comparisonAstec480: "Esperienza premium con bluetooth",
    testimonialsTitle: "Cosa Dicono i Nostri Clienti",
    testimonial1Name: "Famiglia Garcia, Madrid",
    testimonial1Text:
      "Abbiamo noleggiato la Remus 450 per una giornata con i bambini. Ci hanno insegnato a manovrarla in 10 minuti e abbiamo ancorato in una caletta bellissima per fare snorkeling. I piccoli non smettevano di tuffarsi. Torneremo sicuramente.",
    testimonial1Context: "Famiglia con 2 bambini, noleggio di 4 ore a luglio",
    testimonial2Name: "Laura e Marc, Barcellona",
    testimonial2Text:
      "Siamo usciti al tramonto con la Solar 450 ed e stata un'esperienza indimenticabile. Vedere la Costa Brava immersa in toni dorati dal mare, senza rumore di motore, ancorati davanti alle scogliere... Romantico e facilissimo da manovrare.",
    testimonial2Context: "Coppia, noleggio di 2 ore al tramonto a settembre",
    testimonial3Name: "Gruppo di Javier, Saragozza",
    testimonial3Text:
      "Eravamo in 4 amici e abbiamo preso l'Astec 480 con bluetooth. Abbiamo esplorato diverse calette da Blanes verso sud, messo musica e ci siamo fermati a nuotare in acque cristalline. Miglior piano dell'estate, senza dubbio.",
    testimonial3Context: "Gruppo di 4 amici, noleggio di 6 ore ad agosto",
    testimonial4Name: "Sarah, Londra",
    testimonial4Text:
      "Ero nervosa perché non avevo mai guidato una barca, ma il team di Costa Brava Rent a Boat mi ha spiegato tutto con pazienza. In 15 minuti navigavo da sola. La sensazione di libertà nel Mediterraneo è incomparabile.",
    testimonial4Context: "Turista, prima volta in barca, noleggio di 3 ore a giugno",
    faqSpeedQuestion: "Che velocità raggiungono le barche senza patente?",
    faqSpeedAnswer:
      "Le barche senza patente con motore da 15 CV raggiungono una velocità massima di circa 12-15 nodi (circa 22-28 km/h). È una velocità comoda e sicura per la navigazione costiera, l'ancoraggio in calette e il godimento del paesaggio senza fretta.",
    faqChildrenQuestion: "Posso portare bambini su una barca senza patente?",
    faqChildrenAnswer:
      "Sì, i bambini di qualsiasi età sono benvenuti a bordo. Il conducente deve avere almeno 18 anni, ma i passeggeri possono essere di qualsiasi età. Tutte le nostre barche includono giubbotti di salvataggio di tutte le taglie, comprese quelle per bambini. Molte famiglie scelgono le nostre barche senza patente proprio per la loro stabilità e sicurezza.",
    faqDistanceQuestion: "Che distanza posso percorrere senza patente da Blanes?",
    faqDistanceAnswer:
      "La normativa consente la navigazione fino a 2 miglia nautiche (3,7 km) dalla costa. Dal Porto di Blanes, questo ti permette di esplorare numerose calette verso nord (direzione Lloret de Mar) e verso sud (direzione Malgrat de Mar). In 2-3 ore puoi visitare diverse calette, ancorare per fare snorkeling e tornare al porto senza fretta.",
    faqCarnetQuestion: "Mi serve la patente nautica per noleggiare?",
    faqCarnetAnswer:
      "No, non serve nessuna patente né titolazione nautica per le nostre barche senza patente fino a 15 CV. Basta avere 18 anni compiuti, un documento d'identità valido e seguire il nostro briefing di sicurezza di 15 minuti prima di salpare. Nessun corso, esame o pratica preventiva. Molti clienti ci cercano come \"noleggio barca senza patente\" o \"senza titolazione\", è lo stesso prodotto.",
    faqExperienceQuestion: "E se non ho mai guidato una barca?",
    faqExperienceAnswer:
      "È il caso più comune tra i nostri clienti. Le barche senza patente sono progettate proprio per persone senza esperienza precedente: comandi intuitivi, motore di bassa potenza (15 CV), navigazione a 5 nodi (velocità di crociera) e zona costiera protetta. Nel briefing di 15 minuti ti insegniamo a manovrare nel porto, dare fondo, usare la VHF e rientrare all'ormeggio. A oggi nessun cliente ha avuto problemi a maneggiare la barca dopo il briefing.",
    faqGroupSizeQuestion: "Quante persone entrano in una barca senza patente?",
    faqGroupSizeAnswer:
      "Le nostre 4 barche senza patente hanno capacità tra 4 e 5 persone (adulti e bambini contano uguale). La Remus 450 è ideale per coppie o piccole famiglie, mentre Solar 450, Remus 450 II e Astec 480 ospitano fino a 5 persone. Se hai bisogno di 6 o 7 posti, dai un'occhiata alle barche con patente (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) o alla nostra Escursione Privata con skipper. Il prezzo è per barca, non per persona, quindi più siete, meno costa a testa.",
    faqWhichBoatQuestion: "Quale barca posso guidare senza patente?",
    faqWhichBoatAnswer:
      "In Spagna puoi condurre senza alcuna abilitazione un'imbarcazione fino a 5 metri di lunghezza con motore fino a 15 CV (11 kW), secondo il Regio Decreto 875/2014. Le nostre 4 barche senza patente (Solar 450, Remus 450, Remus 450 II e Astec 480) rispettano questo limite: fino a 5 persone, carburante incluso e senza patente. Devi solo avere più di 18 anni e seguire il briefing di 15 minuti prima di salpare.",
    faqPriceQuestion: "Quanto costa noleggiare una barca senza patente a ore?",
    faqPriceAnswer:
      "I prezzi partono da 85€/h con il carburante incluso. Lavoriamo per fasce orarie: 1 ora da 85€, 2 ore da 135€ e mezza giornata (4 ore) da 180€ in bassa stagione. Le tariffe salgono in alta stagione e nei fine settimana. Nessuna commissione di piattaforma né costo extra per il carburante: il prezzo che prenoti è il prezzo finale.",
    faqWeatherQuestion: "Cosa succede se il tempo è brutto?",
    faqWeatherAnswer:
      "Se annulliamo noi per maltempo, scegli tu: nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Il criterio è oggettivo: avviso costiero ufficiale AEMET per la zona nella fascia del tuo noleggio, vento sostenuto o raffiche oltre 20 nodi, o la decisione del nostro personale per motivi di sicurezza. Con la Garanzia maltempo puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se la previsione AEMET del giorno prima indica avviso costiero o vento di 15 nodi o più, anche se noi usciremmo.",
    howToTitle: "Come noleggiare una barca senza patente a Blanes (5 passi)",
    howToIntro:
      "Noleggiare una barca senza patente al Porto di Blanes è più semplice di quanto sembri. Ecco i 5 passi del processo, dalla prenotazione alla riconsegna, per sapere esattamente cosa aspettarti il giorno della tua uscita.",
    howToStep1Title: "1. Scegli la tua barca e l'orario",
    howToStep1Text:
      "Consulta la nostra flotta senza patente (Solar 450, Remus 450, Remus 450 II e Astec 480) e scegli la barca più adatta al tuo gruppo. Prenota via WhatsApp (+34 611 500 372) o dal sito indicando data, ora e numero di persone. Confermiamo la disponibilità in meno di 2 ore.",
    howToStep2Title: "2. Arriva al Porto di Blanes 30 min prima",
    howToStep2Text:
      "La nostra base si trova al Porto di Blanes (Girona), raggiungibile in auto da Barcellona (1h), Lloret de Mar (15 min) o Tossa de Mar (30 min). Parcheggio gratuito nella zona portuale. Porta il documento d'identità o passaporto del conducente (maggiorenne) e la cauzione di 200€ (carta o contanti, restituita integralmente).",
    howToStep3Title: "3. Briefing di sicurezza (15 minuti)",
    howToStep3Text:
      "Prima di salpare, il nostro team locale ti insegna a manovrare la barca nel porto: avviare e spegnere il motore, manovrare a bassa velocità, ancorare in caletta, usare la radio VHF e tornare all'ormeggio. Risolviamo tutti i tuoi dubbi. Non è richiesta esperienza precedente: il briefing è pensato per i principianti.",
    howToStep4Title: "4. Naviga nelle calette della Costa Brava",
    howToStep4Text:
      "Esci dal Porto di Blanes con il carburante incluso e rotta libera entro il limite di 2 miglia nautiche. Le calette più popolari: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina e Sa Boadella, fino a Playa de Fenals (Lloret de Mar). Ancórati dove vuoi, fai il bagno, fai snorkeling e torna al tuo ritmo.",
    howToStep5Title: "5. Riconsegna la barca e ritira la cauzione",
    howToStep5Text:
      "Torna al Porto di Blanes all'ora concordata. Il nostro team controlla la barca (5 min) e, se tutto è a posto, ti restituiamo subito la cauzione di 200€. Senza pratiche burocratiche, senza commissioni extra. Il prezzo che hai prenotato è il prezzo finale.",
    howToDurationLabel: "Durata del processo",
    howToDurationValue: "Prenotazione 5 min · briefing 15 min · navigazione libera",
    howToCostLabel: "Costo a partire da",
    howToCostValue: "85€/h con carburante incluso",
    vsMarketplacesTitle: "Perché prenotare direttamente a Blanes invece di un marketplace",
    vsMarketplacesIntro:
      "Alcuni marketplace pubblicizzano barche senza patente sulla Costa Brava a partire da 55€/giorno. Sembra economico, ma il prezzo che vedi non è il prezzo che paghi. Ecco cosa cambia quando prenoti direttamente con noi rispetto a una piattaforma intermediaria.",
    vsMarketplacesCol1: "Prenotando qui (diretto)",
    vsMarketplacesCol2: "Marketplace intermediari",
    vsMarketplacesRow1Label: "Carburante",
    vsMarketplacesRow1Direct: "Incluso nel prezzo",
    vsMarketplacesRow1Market: "A parte (di solito aggiunge 25-50€)",
    vsMarketplacesRow2Label: "Commissione di piattaforma",
    vsMarketplacesRow2Direct: "0€: paghi direttamente all'armatore",
    vsMarketplacesRow2Market: "5-15% sul totale",
    vsMarketplacesRow3Label: "Briefing di sicurezza",
    vsMarketplacesRow3Direct: "Team locale in 8 lingue (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Variabile secondo l'armatore, normalmente solo in spagnolo",
    vsMarketplacesRow4Label: "Supporto il giorno della partenza",
    vsMarketplacesRow4Direct: "WhatsApp diretto con il team in porto",
    vsMarketplacesRow4Market: "Supporto email del marketplace, non dell'armatore",
    vsMarketplacesRow5Label: "Cancellazione",
    vsMarketplacesRow5Direct: "Cambio data gratuito fino a 7 giorni prima",
    vsMarketplacesRow5Market: "Politica del marketplace + tariffa dell'armatore",
    vsMarketplacesConclusion:
      "Il prezzo finale con marketplace è di solito del 20-35% superiore a quello pubblicizzato, una volta sommati carburante, commissione ed extra. I nostri 85€/h includono già tutto: carburante, attrezzatura, briefing, assicurazione RC e assistenza in porto.",
  },
  categoryLicensed: {
    heroTitle: "Noleggio motoscafi senza skipper a Blanes",
    heroSubtitle: "Al timone fino a Tossa de Mar con la tua Licencia de Navegación, da {price} EUR le 2 ore.",
    heroSecondaryCta: "Senza titolo? Escursione con skipper",
    heroImageAlt: "Motoscafo nelle acque turchesi sotto le mura di Tossa de Mar",
    heroDescription:
      "Tre motoscafi con patente da 80 a 115 CV al Porto di Blanes. Tu al timone con la tua Licencia de Navegación o un titolo estero equivalente, che verifichiamo online prima della tua uscita. Da 175 EUR le 2 ore.",
    badgeLicense: "Basta la Licencia de Navegación",
    badgePower: "80-115 CV",
    badgeCapacity: "6-7 persone",
    whatAreTitle: "Che cos'è un motoscafo con patente?",
    advancedNavigation: "Più potenza, più raggio",
    advancedNavigationDesc:
      "I nostri motoscafi montano motori da 80 a 115 CV, contro i 15 CV di una barca da principianti. Questo si traduce in una velocità di crociera reale e nell'arrivare a calette che restano fuori dalla portata di una barca piccola.",
    greaterFreedom: "La rotta la decidi tu",
    greaterFreedomDesc:
      "Senza skipper a bordo, il programma lo fai tu entro la zona che la tua patente consente: partire presto per ancorare quasi in solitaria a Santa Cristina, pranzare davanti a Fenals o arrivare a Tossa a metà mattina.",
    professionalEquipment: "Equipaggiamento completo",
    professionalEquipmentDesc:
      "Dotazioni di sicurezza omologate, tendalino per l'ombra, doccia e scaletta da bagno. Ogni motoscafo viene controllato tra un'uscita e l'altra e, prima di salpare, ripassiamo con te la conduzione nel briefing tecnico.",
    superiorPerformance: "Pensati per l'intera giornata",
    superiorPerformanceDesc:
      "Con 6 e 7 posti e autonomia per l'intera giornata, sono la scelta di gruppi e famiglie che vogliono una rotta vera: a ore, mezza giornata o giornata intera.",
    synonymsTitle: "Motoscafo, barca a motore o imbarcazione con patente? È lo stesso",
    synonymsBody:
      "Sulla Costa Brava li chiamano in tutti e tre i modi: motoscafo, barca a motore o imbarcazione con patente. Sono imbarcazioni a motore di oltre 15 CV che richiedono una patente nautica. E noleggiare senza skipper significa esattamente questo: non c'è nessuno skipper ingaggiato a bordo perché lo skipper sei tu.",
    routeTitle: "Da Blanes a Tossa al timone: la rotta",
    routeIntro:
      "Esci dal Porto di Blanes e in un quarto d'ora sei davanti a Lloret de Mar. Da lì la costa si apre in calette fino alla baia di Tossa de Mar, con il suo castello sul mare: 30-45 minuti di navigazione con uno qualsiasi dei nostri motoscafi.",
    routeStopLloret: "Lloret de Mar e la spiaggia di Fenals: a 15 minuti dal porto",
    routeStopSantaCristina: "Cala Santa Cristina e Cala Treumal: ancoraggio tranquillo tra Blanes e Lloret",
    routeStopCanyelles: "Cala Canyelles: l'ultima sosta prima del tratto di scogliere verso Tossa",
    routeStopTossa: "Tossa de Mar: baia con castello medievale, a 30-45 minuti al timone",
    requirementsTitle: "Requisiti e Patenti",
    acceptedLicenses: "Patenti Accettate",
    licenciaNavegacion: "Licencia de Navegación (LN): la patente minima, basta per tutta la nostra flotta",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Capitano di Yacht",
    icc: "ICC (Certificato Internazionale)",
    euEquivalent: "Patenti equivalenti UE",
    verifierLead: "Hai un titolo di un altro Paese? Verificalo qui in 30 secondi:",
    additionalRequirements: "Requisiti Aggiuntivi",
    minAge: "Età minima: 18 anni",
    validId: "Documento di identità valido",
    validLicense: "Patente nautica in vigore (porta l'originale)",
    deposit: "Cauzione: 500€ (rimborsabile)",
    technicalBriefing: "Briefing tecnico incluso",
    fleetTitle: "La Nostra Flotta Con Patente",
    comparisonTitle: "Quale motoscafo scelgo? Confronto rapido",
    comparisonIntro:
      "Tutti e tre partono dal Porto di Blanes e si conducono con la Licencia de Navegación. Cambiano la potenza, i posti e il carattere: questa tabella lo riassume con il prezzo di 2 ore per stagione.",
    comparisonBoatName: "Motoscafo",
    comparisonCapacity: "Posti",
    comparisonEngine: "Motore",
    comparisonBestFor: "Ideale per",
    comparisonPriceLow: "2h bassa stagione",
    comparisonPriceHigh: "2h agosto",
    comparisonMingolla: "Debuttare al timone: agile, facile e il più economico",
    comparisonTrimarchi: "Carattere sportivo italiano per rotte con ritmo",
    comparisonPacific: "Gruppi da 7: il più grande e stabile dei tre",
    regulationTitle: "Cosa dice la normativa",
    regulationIntro:
      "Dal RD 875/2014, condurre un'imbarcazione da diporto di oltre 15 CV richiede una patente nautica ufficiale. I nostri tre motoscafi superano quella soglia, quindi per noleggiarli senza skipper ti serve il tuo titolo in vigore: con la Licencia de Navegación puoi già condurre tutta la nostra flotta.",
    regulationForeign:
      "Se il tuo titolo è di un altro Paese dello SEE si applica la reciprocità europea, e accettiamo anche l'ICC internazionale. Portalo in originale il giorno della partenza insieme al tuo documento di identità.",
    regulationFuelDeposit:
      "Il carburante non è incluso: si paga a parte secondo il consumo reale. La cauzione è di 500 EUR e viene restituita alla fine se la barca torna come è uscita.",
    howToTitle: "Come noleggiare un motoscafo senza skipper a Blanes",
    howToIntro:
      "Dal primo messaggio alla navigazione ci sono cinque passi e nessuno richiede il pagamento online: prenoti, verifichi il tuo titolo e paghi in porto il giorno della partenza.",
    howToStep1Title: "Scegli motoscafo e fascia oraria",
    howToStep1Text:
      "Confronta i tre motoscafi della tabella e decidi quante ore vuoi: 2 ore, mezza giornata o giornata intera. Scrivici su WhatsApp o prenota dal sito.",
    howToStep2Title: "Verifica la tua patente",
    howToStep2Text:
      "Usa il verificatore online di questa pagina: selezioni il tuo Paese e il tuo titolo e sai subito se è valido. La Licencia de Navegación spagnola copre già tutta la flotta.",
    howToStep3Title: "Vieni al Porto di Blanes",
    howToStep3Text:
      "Il giorno della partenza porta il titolo originale, il tuo documento di identità e la cauzione di 500 EUR. Il pagamento del noleggio si fa in porto, senza gateway online.",
    howToStep4Title: "Briefing e rotta verso Tossa",
    howToStep4Text:
      "Ripassiamo con te la barca e la zona di navigazione in pochi minuti e parti al timone: Lloret è a 15 minuti e Tossa de Mar a 30-45.",
    howToStep5Title: "Riconsegna e recupera la cauzione",
    howToStep5Text:
      "Torna all'ora concordata, conteggiamo il carburante secondo il consumo reale e ti restituiamo subito la cauzione se è tutto in ordine.",
    vsMarketplacesTitle: "Prenotare diretto o tramite piattaforma",
    vsMarketplacesIntro:
      "I nostri motoscafi compaiono anche sui portali di noleggio. La barca e il porto sono gli stessi; quello che cambia è con chi tratti prima e durante la tua uscita.",
    vsMarketplacesCol1: "Diretto con noi",
    vsMarketplacesCol2: "Tramite piattaforma",
    vsMarketplacesRow1Label: "Con chi parli",
    vsMarketplacesRow1Direct: "Con gli armatori su WhatsApp, dal primo messaggio alla consegna",
    vsMarketplacesRow1Market: "Con la messaggistica del portale e i suoi tempi di risposta",
    vsMarketplacesRow2Label: "La tua patente estera",
    vsMarketplacesRow2Direct: "La verifichiamo online prima di prenotare",
    vsMarketplacesRow2Market: "Si controlla il giorno della partenza, in porto",
    vsMarketplacesRow3Label: "Garanzia maltempo",
    vsMarketplacesRow3Direct: "Opzionale: annulli tu con rimborso integrale se la previsione del giorno prima è brutta",
    vsMarketplacesRow3Market: "Secondo le condizioni di ogni portale",
    vsMarketplacesRow4Label: "Cambi di data",
    vsMarketplacesRow4Direct: "Gratis fino a 7 giorni prima, parlando direttamente con noi",
    vsMarketplacesRow4Market: "Gestiti tramite l'intermediario",
    vsMarketplacesConclusion:
      "Stessa barca e stesso porto: prenotando diretto parli con chi ti consegna il motoscafo, arrivi con la patente già verificata e puoi aggiungere la Garanzia maltempo.",
    faqSinPatronQuestion: "Posso noleggiare una barca senza skipper sulla Costa Brava?",
    faqSinPatronAnswer:
      "Sì. I nostri tre motoscafi si noleggiano senza skipper: lo skipper sei tu, con la tua Licencia de Navegación o qualsiasi titolo superiore in vigore. E se preferisci non stare al timone, abbiamo un'escursione privata con skipper professionista.",
    faqTossaQuestion: "Posso arrivare a Tossa de Mar al timone partendo da Blanes?",
    faqTossaAnswer:
      "Sì. Dal Porto di Blanes si raggiunge la baia di Tossa de Mar in 30-45 minuti con uno qualsiasi dei nostri motoscafi con patente.",
    faqLanchaQuestion: "Quali motoscafi posso noleggiare a Blanes e per quante persone?",
    faqLanchaAnswer:
      "Tre motoscafi da 80 a 115 CV: il Mingolla Brava 19 per 6 persone, il Trimarchi 57S per 7 e il Pacific Craft 625 per 7. Tutti partono dal Porto di Blanes a ore, mezza giornata o giornata intera.",
    faqTitulacionQuestion: "Qual è la patente minima necessaria? Basta la Licencia de Navegación?",
    faqTitulacionAnswer:
      "Sì, la Licencia de Navegación (la patente base spagnola) basta per tutta la nostra flotta con patente. Valgono anche il PNB, il PER e qualsiasi titolo superiore, oltre agli equivalenti dell'UE.",
    faqForeignLicenseQuestion: "Vale la mia patente estera (Permis Cotier, SBF See, ICC)?",
    faqForeignLicenseAnswer:
      "Sì, accettiamo i titoli esteri equivalenti: il Permis Cotier francese, il SBF See tedesco, la patente nautica italiana, l'ICC internazionale e gli equivalenti dei Paesi dello SEE. Verificalo nel verificatore online di questa pagina e porta il titolo originale il giorno della partenza.",
    faqPriceQuestion: "Quanto costa noleggiare un motoscafo a ore a Blanes?",
    faqPriceAnswer:
      "Da 175 EUR le 2 ore in bassa stagione, e da 210 EUR ad agosto secondo il motoscafo. Mezza giornata e giornata intera hanno tariffe proprie per stagione: la tabella comparativa di questa pagina e la pagina dei prezzi mostrano il dettaglio. Il carburante si paga a parte.",
    faqFuelQuestion: "Il carburante è incluso nelle barche con patente?",
    faqFuelAnswer:
      "No. Nei motoscafi con patente il carburante si paga a parte, secondo il consumo reale dell'uscita. L'assicurazione e le dotazioni di sicurezza sono invece sempre incluse.",
    faqDepositQuestion: "Come funziona la cauzione di 500 euro?",
    faqDepositAnswer:
      "Si versa il giorno della partenza e viene restituita per intero alla riconsegna del motoscafo nello stesso stato in cui è uscito. Esiste anche una copertura opzionale di cauzione ridotta, se preferisci bloccare un importo minore.",
    faqWeatherQuestion: "Cosa succede se c'è maltempo il giorno del noleggio?",
    faqWeatherAnswer:
      "Puoi cambiare data gratis fino a 7 giorni prima della partenza. Se annulliamo noi per maltempo, scegli tra nuova data, buono di 12 mesi o rimborso in denaro. Con la Garanzia maltempo puoi anche annullare tu con rimborso integrale se la previsione del giorno prima indica avviso costiero o 15 nodi o più.",
    faqCrossLinkLabel: "Vedi i motoscafi con patente",
    crossLinkFromFree: "Hai la patente? Motoscafi da 80 a 115 CV fino a Tossa",
    linksTitle: "Continua a esplorare",
    linksBlanes: "Porto di Blanes: il punto di partenza",
    linksTossa: "Noleggio barca a Tossa de Mar",
    linksBlogTossa: "La rotta da Blanes a Tossa passo per passo",
    linksPricing: "Prezzi per stagione e durata",
    linksNoLicense: "Senza patente? Esci con lo skipper",
    linksSkipper: "Preferisci lo skipper? Escursione privata con capitano",
    ctaTitle: "Hai il titolo? Il motoscafo ti aspetta a Blanes",
    ctaDescription:
      "Dicci giorno, ore e in quanti siete e ti confermiamo la disponibilità sul momento. Senza pagamento online: prenoti su WhatsApp e paghi in porto.",
    ctaButton: "Prenota il mio motoscafo",
  },
  blogPage: {
    title: "Blog di Navigazione",
    subtitle:
      "Guide, consigli e destinazioni per goderti al massimo la tua esperienza in barca lungo la Costa Brava",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    article: "articolo",
    articles: "articoli",
    inCategory: "in",
    filterPlaceholder: "Filtra per categoria",
    allCategories: "Tutte le categorie",
    searchPlaceholder: "Cerca articoli",
    noArticles: "Nessun articolo in questa categoria",
    errorTitle: "Errore nel caricamento degli articoli",
    errorDescription:
      "Non è stato possibile caricare gli articoli del blog in questo momento. Riprova più tardi.",
    retry: "Riprova",
    prevPage: "Pagina precedente",
    nextPage: "Pagina successiva",
    goToPage: "Vai a pagina",
    featuredArticle: "In evidenza",
    readMore: "Leggi articolo",
    minRead: "min di lettura",
    ctaBanner: "Sai gi\u00E0 quale barca vuoi? Prenota da 75\u20AC/h",
    ctaBannerButton: "Prenota ora",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Trova la mia barca",
  },
  socialProof: {
    googleReviews: "su Google",
    happyCustomers: "clienti soddisfatti",
    since2020: "Dal 2020 a Blanes",
  },

  comparison: {
    title: "Hai la patente nautica?",
    subtitle: "Tre modi per uscire in mare dal porto di Blanes, con o senza patente.",
    withLicense: "S\u00EC, ce l'ho",
    withLicenseDesc: "Piloti tu. Pi\u00F9 potenza, pi\u00F9 autonomia e rotta libera fino a Tossa de Mar.",
    licenseRequired: "Basta la Licencia de Navegaci\u00F3n di base",
    licenseFeature1: "Motoscafi potenti fino a {maxHP} CV",
    licenseFeature2: "Fino a 7 posti e maggiore autonomia",
    licenseFeature3: "Tossa de Mar in 30-45 minuti",
    licenseFeature4: "Verifichiamo i titoli esteri online",
    titulin: "Non ancora, voglio prenderla",
    titulinDesc:
      "Il titulín è il titolo nautico di base. Con lui guidi le nostre barche con patente, e lo rilasciano scuole nautiche autorizzate.",
    titulinBadge: "Si ottiene in 1 giorno, senza esame",
    titulinFeature1: "2 ore di teoria e 4 di pratica a bordo",
    titulinFeature2: "Senza esame, patente fisica in circa 2 settimane",
    titulinFeature3: "Non scade ed \u00E8 valida in tutta la Spagna",
    titulinFeature4: "Copre le nostre tre barche con patente",
    titulinCta: "Come funziona",
    captained: "No, preferisco non stare al timone",
    captainedDesc:
      "Uno skipper professionista vi porta tra cale e grotte marine da Blanes a Tossa mentre voi vi godete il mare.",
    captainedBadge: "Senza patente n\u00E9 esperienza",
    captainedFeature1: "Skipper professionista a bordo",
    captainedFeature2: "Nessuno a bordo ha bisogno della patente",
    captainedFeature3: "Fino a 6 persone, con sosta bagno",
    captainedFeature4: "Non toccata dalla nuova legge",
    captainedCta: "Vedi l'escursione",
    licenseFreeBannerTitle: "Non hai la patente? Fino al 30 settembre 2026",
    licenseFreeBannerBody:
      "Il RD 1188/2025 richiede un titolo nautico a ogni noleggiatore dal 1\u00BA ottobre 2026. Fino ad allora le nostre barche senza patente si noleggiano come sempre, carburante incluso.",
    licenseFreeBannerCta: "Vedi le barche senza patente",
    fromPrice: "Da",
    compare: "Confronta barche",
    tableCapacity: "Capacità",
    tableLicense: "Licenza",
    tableEngine: "Motore",
    tableDuration: "Durata",
    tablePriceFrom: "Prezzo da",
    tablePricePerPerson: "Prezzo/persona da",
    tableRating: "Valutazione",
    tableFuelIncluded: "Carburante incluso",
    tableYes: "Sì",
    tableNo: "No",
    viewBoats: "Vedi barche",
    viewAll: "Vedi tutti",
  },

  socialProofToast: {
    booked: "Ha prenotato",
    forPeople: "per {n} persone",
    from: "da",
    minutesAgo: "{n} min fa",
    hoursAgo: "{n}h fa",
    daysAgo: "{n} giorni fa",
    recently: "Di recente",
  },

  pricing: {
    save: "Risparmia",
    highSeason: "Alta stagione",
    depositLabel: "Cauzione",
    depositRefundable: "rimborsabile",
    payAtPort: "Si paga e restituisce al porto",
  },

  priceSummary: {
    base: "Base",
    extras: "Extra",
    discount: "Sconto",
    total: "Totale",
    seeDetails: "Vedi dettaglio",
  },

  recommendation: {
    howManyPeople: "Quante persone siete?",
    people: "persone",
    recommendedForYou: "Consigliato per te",
    bestFor: "Ideale per {n} persone",
    all: "Tutti",
    licenseFilter: "Patente",
    withoutLicense: "Nessuna patente necessaria",
    withLicense: "Patente richiesta",
  },

  boatQuiz: {
    dialogTitle: "Quiz per trovare la tua barca",
    title: "Trova la tua barca ideale",
    subtitle: "Rispondi a 3 domande e ti consiglieremo la barca perfetta",
    q1: "Quante persone siete?",
    q1options: ["2 persone", "3-4 persone", "5 persone", "6+ persone"],
    q2: "Per quanto tempo vuoi navigare?",
    q2options: ["1-2 ore", "3-4 ore (mezza giornata)", "6-8 ore (giornata intera)"],
    q3: "Qual è il tuo budget?",
    q3options: ["Economico", "Medio (100-200€)", "Senza limite"],
    result: "La tua barca ideale è...",
    bestMatch: "Scelta migliore",
    alsoConsider: "Puoi anche considerare",
    bookNow: "Prenota ora",
    viewDetails: "Vedi dettagli",
    back: "Indietro",
    restart: "Ricomincia",
    people: "persone",
    noMatchTitle: "Nessuna corrispondenza esatta",
    noMatchCta: "Scrivici su WhatsApp",
    reasons: {
      "astec-400": "Perfetta per coppie. Il miglior prezzo a persona dell'intera flotta.",
      "solar-450": "Ampio prendisole. Ideale per godersi le calette.",
      "remus-450": "Stabile e facile da manovrare. Eccellente per le famiglie.",
      "remus-450-ii":
        "Sorella della Remus 450, pronta quando la prima è prenotata. Stessa stabilità, stesso piano.",
      "astec-480": "L'opzione premium senza patente. Bluetooth e più spazio.",
      "mingolla-brava-19": "Spaziosa per gruppi. Doccia e tavolo per mangiare a bordo.",
      "trimarchi-57s": "Potente e veloce. Arriva a Tossa de Mar in 30 minuti.",
      "pacific-craft-625": "La più grande, lussuosa e completa. Per un'esperienza senza eguali.",
      "excursion-privada":
        "Intera giornata senza pensieri. Skipper professionale, calette segrete e massimo comfort.",
    },
  },

  reviewSummary: {
    title: "Riepilogo della prenotazione",
    modify: "Modifica",
    modifyShort: "Modifica",
    schedule: "Orario",
  },

  endowment: {
    yourTripIn: "Il tuo viaggio su {boat}",
    customizeExperience: "Personalizza la tua esperienza",
    confirmYourBooking: "Conferma la tua prenotazione",
    yourPrice: "Il tuo prezzo",
    yourTrip: "Il tuo viaggio",
    yourExperience: "La tua esperienza",
    confirmStep: "Confermare",
    yourBoat: "La tua {boat}",
  },

  homeHowTo: {
    name: "Come noleggiare una barca a Blanes, Costa Brava",
    description: "Guida passo passo per noleggiare una barca a Blanes: controlla il tuo titolo, scegli la barca e prenota.",
    steps: [
      { name: "Controlla il tuo titolo", text: "La Licencia de Navegación basta per tutta la flotta con patente, e i titoli stranieri equivalenti (ICC, Permis Côtier, SBF See) vengono verificati gratis online prima della prenotazione. Senza titolo, prenota l'escursione privata con skipper, che non lo richiede." },
      { name: "Scegli la tua barca", text: "Motoscafi da 80 a 115 CV che guidi tu, oppure escursione privata con skipper professionista. Il carburante si paga a parte." },
      { name: "Scegli data e orario", text: "Scegli data, ora di inizio e durata. Disponibile da aprile a ottobre, 09:00-20:00." },
      { name: "Conferma la prenotazione", text: "Prenota via WhatsApp (+34 611 500 372) o sul sito. Se guidi tu, porta il titolo originale il giorno della partenza." },
      { name: "Briefing e si parte", text: "Briefing di sicurezza al porto di Blanes, poi rotta libera verso le calette e fino a Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Domande frequenti",
    subtitle: "Le risposte che cerchi, senza asterischi",
    viewAll: "Vedi tutte le domande frequenti",
    items: [
      {
        id: "normativa2026",
        question: "\u00C8 vero che nel 2026 finisce il noleggio di barche senza patente?",
        answer:
          "Sì, la legge è cambiata: il RD 1188/2025 richiede un titolo nautico per noleggiare qualsiasi imbarcazione a motore dal 1° ottobre 2026, e da quella data non noleggiamo più barche senza patente. Basta la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame, o qualsiasi titolo superiore o estero equivalente. L'escursione con skipper non è toccata: lì la barca la conduce un professionista.",
      },
      {
        id: "titulin",
        question: "Che cos'\u00E8 il titul\u00EDn e come si prende?",
        answer:
          "Il titulín è la Licencia de Navegación: il titolo nautico più rapido di Spagna. Si ottiene in un giorno con 2 ore di teoria e 4 di pratica a bordo, senza esame, e non scade. Consente barche fino a 6 metri, di giorno e fino a 2 miglia da un riparo: nella nostra flotta la Mingolla Brava 19, la Trimarchi 57S e la Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "Quali sono i prezzi del noleggio?",
        answer:
          "Barche con patente da {licBaja2h}€ per 2 ore in bassa stagione, carburante non incluso (2h, 4h, 8h). Escursione privata con skipper da {excursionBaja2h}€ per 2 ore. I prezzi variano in base alla stagione (luglio/agosto) e alla barca.",
      },
      {
        id: "sin-licencia",
        question: "Posso noleggiare una barca senza patente nautica?",
        answer:
          "Dal 1° ottobre 2026, no: il RD 1188/2025 richiede un titolo a chiunque noleggi una barca a motore. La Licencia de Navegación (titulín) si prende in un giorno, senza esame, in una scuola nautica autorizzata. Se preferisci non prendere alcun titolo, l'escursione con skipper non ne richiede.",
      },
      {
        id: "incluye",
        question: "Cosa è incluso nel prezzo?",
        answer:
          "Tutti i noleggi includono: barca attrezzata, giubbotti salvagente, kit di sicurezza, ancora, scaletta da bagno, istruzioni d'uso e assicurazione base. Il carburante si paga a parte in base al consumo.",
      },
      {
        id: "cancelacion",
        question: "Qual è la politica di cancellazione?",
        answer:
          "Cambio data gratuito fino a 7 giorni prima dell'uscita (soggetto a disponibilità). Se annulliamo noi per maltempo, scegli tra nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Con la Garanzia maltempo sottoscritta puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se il giorno prima AEMET prevede avviso costiero o vento di 15 nodi o più per la tua fascia, anche se l'uscita fosse possibile. Fuori da questi casi, le prenotazioni confermate con acconto non vengono rimborsate in denaro.",
      },
      {
        id: "mal-tiempo",
        question: "Cosa succede se c'è brutto tempo?",
        answer:
          "Se annulliamo noi per maltempo, scegli tu: nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Il criterio è oggettivo: avviso costiero ufficiale AEMET per la zona nella fascia del tuo noleggio, vento sostenuto o raffiche oltre 20 nodi, o la decisione del nostro personale per motivi di sicurezza. Con la Garanzia maltempo puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se la previsione AEMET del giorno prima indica avviso costiero o vento di 15 nodi o più, anche se noi usciremmo.",
      },
      {
        id: "experiencia",
        question: "Serve esperienza precedente?",
        answer:
          "Non serve altra esperienza oltre al titulín, che include le prove pratiche. Prima di salpare ti diamo una spiegazione completa della barca (10-15 min), e se preferisci non stare al timone, esci con lo skipper.",
      },
      {
        id: "comida-bebida",
        question: "Posso portare cibo e bevande?",
        answer:
          "Certo! Puoi portare il tuo cibo, bevande e snack. Abbiamo un frigorifero a bordo. Chiediamo solo di non usare vetro per sicurezza.",
      },
      {
        id: "fianza",
        question: "Cos'è la cauzione e quando viene restituita?",
        answer:
          "La cauzione è un deposito di sicurezza (200-500€ a seconda della barca) che si paga al porto prima della partenza e viene restituito integralmente al rientro se la barca è in buone condizioni.",
      },
      {
        id: "equipamiento-seguridad",
        question: "Quale equipaggiamento di sicurezza è incluso?",
        answer:
          "Tutte le nostre barche includono giubbotti salvagente per tutti i passeggeri, kit di pronto soccorso, estintore, ancora e kit di segnalazione secondo normativa.",
      },
      {
        id: "descuentos",
        question: "Ci sono sconti per gruppi o prenotazioni anticipate?",
        answer:
          "Il prezzo che vedi è quello finale: non usiamo codici sconto. Le uscite di giornata intera costano meno all'ora rispetto alla mezza giornata, e per i gruppi numerosi prepariamo un preventivo su WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "Fino a dove posso navigare?",
        answer:
          "A nord fino a Sant Feliu de Guíxols; a sud, senza limiti. Ti consigliamo le calette di Sa Forcanera, Cala Bona e Cala Sant Francesc.",
      },
    ],
  },


  holdCountdown: {
    reserved: "La tua barca è riservata per",
    expired: "La tua prenotazione è scaduta",
    selectAnother: "Seleziona un altro orario",
    hurry: "Affrettati",
    expiredSoft:
      "La tua selezione potrebbe essere cambiata. Puoi continuare, ma ti consigliamo di verificare la disponibilità.",
    verifyButton: "Verificare",
  },

  scarcity: {
    soldOutToday: "Esaurito oggi",
    onlyXSlots: "Solo {count} posti oggi",
    availableToday: "Disponibile oggi",
  },


  confirmation: {
    title: "Richiesta di prenotazione inviata con successo",
    responseTime: "Rispondiamo entro 2 ore su WhatsApp",
    summary: "Riepilogo della richiesta",
    labels: {
      boat: "Barca",
      date: "Data",
      time: "Ora",
      duration: "Durata",
      people: "Persone",
      price: "Prezzo",
    },
    copyError: "Errore durante la copia",
    copyErrorDescription: "Impossibile copiare negli appunti.",
    copyCode: "Copia il codice",
    checklist: "Cosa portare",
    checklistItems: [
      "Crema solare e cappello",
      "Asciugamano",
      "Acqua e snack",
      "Fotocamera subacquea o custodia telefono",
      "Abbigliamento caldo (può fare fresco in mare)",
    ],
    whatsNext: "Prossimi passi",
    whatsNextSteps: [
      "Riceverai conferma via WhatsApp in meno di 2 ore",
      "24h prima: promemoria con istruzioni",
      "Giorno del noleggio: presentati al Puerto de Blanes",
    ],
    shareTitle: "Condividi la tua avventura",
    shareWhatsApp: "Condividi su WhatsApp",
    copyLink: "Copia link",
    shareWhatsAppMessage: "Noleggerò una barca a Blanes con Costa Brava Rent a Boat",
    repeatBooking: "Vuoi tornare?",
    saveDiscount: "Risparmia 10% sulla prossima prenotazione",
    discountCode: "Usa il codice",
    linkCopied: "Link copiato",
    close: "Chiudi",
  },
  authority: {
    foreignLicenseVerified: "Verifichiamo il tuo titolo estero",
    yearsExperience: "7+ estati di esperienza",
    fullInsurance: "Assicurazione inclusa",
    happyCustomers: "5000+ clienti soddisfatti",
    fleetInsured: "Assicurazione RC e infortuni inclusa",
    zeroIncidents: "0 incidenti di sicurezza",
    certifiedCaptains: "Capitani certificati",
    officialPort: "Porto ufficiale di Blanes",
    registeredBusiness: "Azienda registrata in Spagna",
    maritimeInsurance: "Assicurazione RC e infortuni degli occupanti",
    gdprCompliant: "Conforme al GDPR",
  },
  reciprocity: {
    captainTip: "Consiglio del capitano",
    captainTipText:
      "Se è la tua prima volta, scegli una barca senza patente per 4h al mattino. Il mare è più calmo e avrai tempo a sufficienza per esplorare 2-3 calette.",
    whatToBring: "Cosa portare a bordo",
    sunscreen: "Crema solare biodegradabile (proteggi il mare)",
    towels: "Asciugamani e costume da bagno",
    waterSnacks: "Acqua e snack",
    sunglasses: "Occhiali da sole con laccetto",
    camera: "Fotocamera subacquea (GoPro)",
    freeGuideTitle: "Guida gratuita alle calette segrete",
    freeGuideSubtitle:
      "Ricevi la nostra guida con le 10 migliori calette della Costa Brava accessibili solo in barca",
    sendFreeGuide: "Invia guida gratuita",
    freeGuideSent: "Guida inviata! Controlla la tua email.",
  },
  notFound: {
    title: "Pagina non trovata",
    description: "La pagina che stai cercando non esiste o è stata spostata",
    backHome: "Torna alla home",
  },
  cancelBooking: {
    tokenNotFound: "Token di cancellazione non trovato",
  },

  a11y: {
    goToHomePage: "Vai alla pagina principale di Costa Brava Rent a Boat",
    bookBoatNow: "Prenota una barca ora",
    accessMyAccount: "Accedi al mio account",
    openNavMenu: "Apri menu di navigazione",
    closeNavMenu: "Chiudi menu di navigazione",
    mobileNavMenu: "Menu di navigazione mobile",
    switchToLightMode: "Passa alla modalita chiara",
    switchToDarkMode: "Passa alla modalita scura",
    decreasePeople: "Riduci numero di persone",
    increasePeople: "Aumenta numero di persone",
    remove: "Rimuovi",
    bookingForm: "Modulo di prenotazione",
    goBackToStep: "Torna al passaggio precedente",
    continueToStep: "Continua al passaggio successivo",
    submitBookingWhatsApp: "Invia richiesta di prenotazione via WhatsApp",
    sendingBooking: "Invio della richiesta di prenotazione…",
    openingWhatsApp: "Apertura di WhatsApp",
    retry: "Riprova",
    sending: "Invio…",
    maxPeople: "Massimo {max} persone per prenotazione.",
    minPeople: "Deve esserci almeno una persona.",
    filterByLicense: "Filtra per patente nautica",
    phonePrefix: "Prefisso telefonico",
    scrollToTop: "Torna in cima",
    close: "Chiudi",
    callPhone: "Chiama il numero di telefono",
    sendEmail: "Invia email a",
    viewOnMap: "Vedi posizione su Google Maps",
    checkWhatsApp: "Verifica disponibilita via WhatsApp",
    viewBoatDetails: "Vedi dettagli della barca",
    gridView: "Vista a griglia",
    reviewPrev: "Recensione precedente",
    reviewNext: "Recensione successiva",
    stepOf: "di",
    adminAccess: "Accesso amministrazione",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Prendi i comandi di una moto d'acqua in un circuito delimitato da boe davanti a Blanes. Ideale per provare l'adrenalina del jet ski senza bisogno di patente: briefing di sicurezza e giubbotto inclusi.",
    "jetski-excursion-monitor":
      "Percorri la Costa Brava in moto d'acqua accompagnato da un istruttore qualificato, con rotta guidata da Blanes verso Tossa de Mar lungo le calette di Blanes e Lloret. Senza patente, con briefing, giubbotto e carburante del percorso inclusi.",
    "solar-450":
      "Pensata per chi ama prendere il sole in mare. Il suo solarium imbottito è il più ampio di tutta la flotta senza patente: ancorate in una cala dalle acque turchesi vicino a Blanes e rilassatevi come in nessun altro posto. Nessuna patente nautica necessaria, vi insegniamo a guidarla in 15 minuti. Carburante, assicurazione e dotazioni di sicurezza inclusi.",
    "remus-450":
      "La barca più noleggiata di Blanes e la prima scelta di coppie e famiglie con bambini. Il suo tendalino Bi Mini copre tutta l'imbarcazione per proteggere i piccoli dal sole, e la sua stabilità la rende ideale per chi va in mare per la prima volta. Perfetta per 2-5 persone in cerca di una giornata tranquilla in cale dalle acque cristalline. Vi insegniamo a manovrarla in 15 minuti. Carburante, assicurazione e dotazioni di sicurezza inclusi.",
    "remus-450-ii":
      "Stesso modello della nostra barca più popolare, con disponibilità garantita anche in pieno agosto. Ideale quando la Remus 450 è già prenotata: godete dello stesso comfort, della stessa stabilità e del tendalino Bi Mini tanto apprezzato dalle famiglie in Costa Brava. Carburante, assicurazione e dotazioni di sicurezza inclusi.",
    "astec-400":
      "L'opzione più economica per coppie e famiglie che vogliono godersi il mare senza spendere troppo. Con 2-4 passeggeri, il prezzo a persona è il più basso di tutta la flotta. Stabile, facile da manovrare e con tendalino Bi Mini per proteggere i piccoli. Ancorate in cale tranquille vicino a Blanes senza bisogno di patente nautica. Carburante, assicurazione e dotazioni di sicurezza inclusi.",
    "astec-480":
      "L'esperienza premium senza patente nautica. Con 4,80 m, casse Bluetooth, solarium imbottito e doppio serbatoio, è la barca senza patente più completa di Blanes. Navigate verso le cale più belle della Costa Brava con la vostra musica preferita. Carburante, assicurazione e dotazioni di sicurezza inclusi.",
    "trimarchi-57s":
      "110 cv di design italiano per gruppi fino a 7 persone che vogliono adrenalina e comfort in parti uguali. Doppio solarium a prua e poppa per prendere il sole, tavolo centrale per pranzare all'ancora in una cala e la potenza per raggiungere qualsiasi angolo tra Blanes e Tossa de Mar in pochi minuti. La barca di chi vuole velocità senza rinunciare a nulla. Richiede la Licencia de Navegación (LN) o un titolo superiore.",
    "mingolla-brava-19":
      "Il motoscafo ideale per esplorare tutta la costa: Lloret de Mar in 15 minuti, Tossa de Mar in mezz'ora. Con 80 cv, GPS e ecoscandaglio, raggiungerete cale che altre barche non possono. Doccia d'acqua dolce, Bluetooth e arco in acciaio inox per sport acquatici. Tutto il necessario per percorrere la Costa Brava in totale libertà. Richiede la Licencia de Navegación (LN) o un titolo superiore.",
    "pacific-craft-625":
      "Il meglio che si possa noleggiare a Blanes. 5,90 metri di lunghezza di immatricolazione (il «625» è il nome commerciale, non la misura), motore Yamaha 115 cv e spazio di lusso per 7 persone. Doppio solarium, tavolo per pranzare all'ancora, doccia d'acqua dolce e comandi elettronici. Per chi non vuole compromessi e cerca l'esperienza nautica più completa della Costa Brava. Richiede la Licencia de Navegación (LN) o un titolo superiore.",
    "excursion-privada":
      "Voi vi godete il mare, il nostro skipper professionista vi porta in cale segrete, grotte marine e angoli inaccessibili a piedi tra Blanes e Tossa de Mar. Getterete l'ancora nella cala perfetta del giorno, scelta in base a vento e correnti. Ideale per celebrazioni, anniversari o famiglie che desiderano un'escursione privata esclusiva in Costa Brava senza pensieri.",
  },
  boatTeasers: {
    "jetski-circuito": "Circuito delimitato davanti a Blanes, con briefing di sicurezza e giubbotto inclusi.",
    "jetski-excursion-monitor": "Percorso guidato in moto d'acqua con istruttore, da Blanes a Tossa de Mar. Carburante incluso.",
    "solar-450": "Il prendisole imbottito più ampio della flotta, per ancorare in una cala e prendere il sole.",
    "remus-450": "Tendalino su tutta la barca e grande stabilità: ideale per famiglie con bambini.",
    "remus-450-ii": "Stesso modello della Remus 450, con tendalino e stabilità, se la prima è già prenotata.",
    "astec-400": "Barca semplice e stabile per 2-4 persone, con tendalino e il prezzo per persona più basso.",
    "astec-480": "La più completa della sua gamma: musica bluetooth, prendisole imbottito e doppio serbatoio.",
    "trimarchi-57s": "110 cv e doppio prendisole per gruppi fino a 7 persone, con tavolo per pranzare all'ancora.",
    "mingolla-brava-19": "80 cv con GPS ed ecoscandaglio: Lloret in 15 minuti, Tossa de Mar in mezz'ora.",
    "pacific-craft-625": "Yamaha 115 cv, doppio prendisole e spazio per 7 persone. La più completa con patente.",
    "excursion-privada": "Tu ti godi solo il viaggio: skipper professionista, cale e grotte tra Blanes e Tossa de Mar.",
  },

  // TODO: pro-translate — traduzione funzionale, revisionare prima dell'uso in mercati IT-heavy
  rangeFromBlanes: {
    eyebrowHome: "PORTATA DI NAVIGAZIONE REALE",
    headlineHome:
      "Fin dove arrivi da Blanes con la tua patente",
    introHome:
      "Con la Licencia de Navegación (LN) o un titolo superiore guidi le nostre barche da 80 a 115 CV e la costa si apre: Lloret in 15 minuti, Cala Canyelles, Tossa de Mar in 30-45 minuti e, in giornata intera, Sant Feliu e Platja d'Aro. Senza patente fai la stessa rotta con uno skipper.",
    eyebrowLloret: "PRIMO TRATTO · 25 MIN DI NAVIGAZIONE",
    headlineLloret: "Le 7 cale tra Blanes e Playa de Fenals",
    introLloret: "In ordine dal porto di Blanes. Distanze cumulative a 5 nodi di crociera.",
    sinLicenciaTitle:
      "Le cale tra Blanes e Fenals (7 tappe)",
    limitLabel: "FINE TRATTO",
    limitBoxTitle: "Perché il tratto finisce a Fenals?",
    limitBoxBody:
      "Fino al 30 settembre 2026 la spiaggia di Fenals era il limite delle barche senza patente (2 miglia dalla costa, 5 nodi, 15 CV). Dal 1 ottobre non si noleggiano più barche senza patente: con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o con uno skipper, la rotta prosegue verso nord.",
    noteNorthOfFenals:
      "Nota: la spiaggia di Lloret (centro), Cala Banys e Cala Canyelles sono a nord di Fenals; con il titulín o con uno skipper ci arrivi comunque.",
    conLicenciaTitle:
      "Con la Licencia de Navegaci\u00F3n (LN): tutta la costa",
    conLicenciaIntro:
      "Con una Licencia de Navegaci\u00F3n (LN) o skipper a bordo, la rotta prosegue verso nord:",
    ext: {
      lloretCenter: "Lloret centro e Cala Banys (oltre Fenals)",
      canyelles: "Cala Canyelles, piccolo porto turistico",
      morisca: "Cala Morisca: senza accesso stradale, facile da raggiungere in barca",
      tossa: "Tossa de Mar, Vila Vella medievale dal mare (~30-45 min)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (mezza giornata / giornata intera)",
    },
    ctaFleet:
      "Cos'è il titulín",
    ctaLicensed: "Barche con Licencia de Navegación",
    internalLinks:
      'Vuoi vedere tutte le rotte? Consulta il <a href="/it/noleggio-barca-blanes" class="underline text-primary hover:text-primary/80">noleggio barche a Blanes</a>, il <a href="/it/noleggio-barca-lloret-de-mar" class="underline text-primary hover:text-primary/80">noleggio barca a Lloret de Mar</a>, l\'estensione con patente <a href="/it/noleggio-barca-tossa-de-mar" class="underline text-primary hover:text-primary/80">fino a Tossa de Mar</a>, tutte le <a href="/it/noleggio-barca-costa-brava" class="underline text-primary hover:text-primary/80">rotte sulla Costa Brava</a> e il <a href="/it/noleggio-barca-vicino-barcellona" class="underline text-primary hover:text-primary/80">noleggio barche vicino a Barcellona</a>. Prezzi completi in <a href="/it/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Quanto costa noleggiare una barca a Blanes</a>.',
  },

  editorialMoment: {
    copy: "Cale che esistono solo se ci arrivi in barca.",
    alt: "Vista aerea di una cala nascosta della Costa Brava con acque turchesi, una barca all'ancora accanto a una scogliera ricoperta di pini e due bagnanti in acqua",
  },

  emotionTags: {
    sunLovers: "Per gli amanti del sole",
    familyFavorite: "Preferito dalle famiglie",
    alwaysAvailable: "Sempre disponibile",
    bestPrice: "Miglior prezzo a persona",
    premiumNoLicense: "Premium senza patente",
    explorer: "L'esploratore",
    adrenaline: "Pura adrenalina",
    luxury: "L'esperienza di lusso",
    vip: "VIP: goditi e basta",
  },
  bookingTrust: {
    customers: "Più di 5000 clienti",
    rating: "4.8 Google",
    confirmation: "Risposta in meno di 2 ore",
    securePayment: "Prenotazione sicura",
    insuranceIncluded: "Assicurazione inclusa",
    replyTime: "Rispondiamo entro 2h su WhatsApp",
  },
  returnVisitor: {
    welcomeBack: "Bentornato",
    stillThinking: "Stai ancora pensando al {boat}?",
    continueBooking: "Continua da dove avevi lasciato",
    checkAvailability: "Verifica disponibilità",
  },
  neuro: {
    mostPopular: "Più popolare",
    bestValue: "Miglior rapporto qualità-prezzo",
    perHour: "/ora",
  },
  valueStack: {
    title: "Incluso nel prezzo:",
    fuelIncluded: "Carburante incluso",
    insurance: "Assicurazione RC con copertura infortuni per gli occupanti",
    safetyEquipment: "Equipaggiamento di sicurezza completo",
    briefing: "Briefing di 15 min incluso",
    securePayment: "Prenotazione sicura",
    gpsAndSonar: "GPS e ecoscandaglio inclusi",
    professionalSkipper: "Skipper professionista incluso",
  },
  liveInterest: {
    viewing: "{count} persone stanno guardando questa barca in questo momento",
  },
  adaptiveUrgency: {
    highDemandWeekend: "Alta richiesta questo fine settimana",
    bookingsToday: "{count} prenotazioni oggi",
    mostBookedWeek: "Il più prenotato questa settimana",
    onlyXSlots: "Rimangono solo {count} slot per il {date}",
    limitedAvailability: "Disponibilità limitata",
  },
  trustEscalation: {
    familiesThisSeason: "100+ famiglie questa stagione",
    bookingsThisWeek: "{count}+ prenotazioni questa settimana",
    officialPort: "Porto ufficiale di Blanes",
    googleRating: "4.8 su Google",
    fullInsurance: "Assicurazione inclusa",
    yearsExperience: "5 anni di esperienza",
  },
  sensoryHero: {
    morningLine: "Senti la brezza mediterranea sulla pelle",
    afternoonLine: "Domani, questo potrebbe essere il tuo tramonto",
    eveningLine: "Domani svegliati sull'acqua",
    nightLine: "Domani il mare ti aspetta",
    seasonLow: "Stagione tranquilla, calette tutte per te",
    seasonMid: "Il momento migliore dell'estate inizia ora",
    seasonHigh: "Ultimi posti ad agosto, non aspettare oltre",
    seasonOff: "La stagione apre ad aprile",
  },
  pricingPage: {
    heroTitle: "Prezzi Noleggio Barche a Blanes",
    heroSubtitle:
      "Consulta e confronta i prezzi dei nostri motoscafi con patente e dell'escursione privata con skipper. Stagione bassa, media e alta.",
    fuelBadge: "Carburante a parte, secondo consumo",
    fleetCountSuffix: "imbarcazioni disponibili",
    portAccessible: "Porto di Blanes: accessibile da",
    seasonLabels: {
      BAJA: "Apr-Giu, Set-Ott",
      MEDIA: "Luglio",
      ALTA: "Agosto",
    },
    seasonNames: {
      BAJA: "Stagione Bassa",
      MEDIA: "Stagione Media",
      ALTA: "Stagione Alta",
    },
    seasonShort: {
      BAJA: "Bassa",
      MEDIA: "Media",
      ALTA: "Alta",
    },
    licenseTypes: {
      none: "Senza patente",
      navegacion: "Lic. Navigazione",
      pnb: "PNB richiesta",
      per: "PER richiesta",
      patron_yate: "Patrón de Yate",
      capitan_yate: "Capitán de Yate",
      captained: "Con skipper",
    },
    licenseFallback: "Con patente",
    table: {
      boat: "Barca",
      capacity: "Capacità",
      license: "Patente",
    },
    fuelIncludedTag: "Carburante incl.",
    fuelIncludedFull: "Carburante incluso",
    perHour: "/h",
    perHourLong: "/ora",
    from: "Da",
    reserveButton: "Prenota",
    reserveSpecificButton: "Prenota {name}",
    peopleSuffix: "persone",
    info: {
      whatIncludesTitle: "Cosa include il prezzo?",
      fuelIncludedItem: "<strong>Carburante a parte</strong>, secondo il consumo reale dell'uscita",
      insurance: "Assicurazione RC con copertura infortuni per gli occupanti",
      briefing: "Briefing di 15 minuti prima della partenza",
      equipment: "Attrezzatura snorkeling e paddle surf (secondo disponibilità)",
      importantTitle: "Informazioni importanti",
      minPerHour:
        "I prezzi mostrati sono il <strong>minimo orario</strong>. A seconda della durata scelta, il prezzo orario può variare.",
      deposit:
        "È richiesta una <strong>cauzione</strong> che viene restituita al termine del noleggio senza incidenti.",
      freeCancellation: "<strong>Cambio data gratuito</strong> con almeno 7 giorni di anticipo.",
      licenseRequired:
        "Le barche con patente richiedono <strong>Licencia de Navegación o titolo superiore</strong> (PNB/PER) in corso di validità. La Licencia de Navegación spagnola è sufficiente per tutta la nostra flotta con patente.",
    },
    faqTitle: "Domande frequenti sui prezzi",
    faq: {
      q1: "Quanto costa noleggiare una barca senza patente a Blanes?",
      a1Template:
        "Dal 1° ottobre 2026 non noleggiamo più barche senza patente: il RD 1188/2025 richiede un titolo nautico per noleggiare qualsiasi barca a motore. Con la Licencia de Navegación (titulín, si ottiene in 1 giorno senza esame) noleggi i nostri motoscafi da {licBaja2h} € per 2 ore in bassa stagione; senza patente, l'escursione privata con skipper parte da {excursionBaja2h} € per 2 ore.",
      q2: "Il carburante è incluso nel prezzo?",
      a2: "No. Nessuna delle nostre barche include il carburante: si paga a parte in base al consumo reale dell'uscita.",
      q3: "C'è differenza di prezzo tra stagione bassa e alta?",
      a3: "Sì. La stagione bassa (aprile-giugno e settembre-ottobre) ha i prezzi migliori. La stagione media è luglio con prezzi intermedi, e la stagione alta è agosto con le tariffe più elevate. Consigliamo di prenotare in stagione bassa per il miglior rapporto qualità-prezzo.",
      q4: "Quanto costa noleggiare una barca con patente?",
      a4Template:
        "Le barche con patente a Blanes costano da {licBaja2h} €/2h in stagione bassa. Basta la Licencia de Navegación (LN) o un titolo superiore. Sono barche più potenti con maggiore autonomia per esplorare la Costa Brava.",
    },
    cta: {
      title: "Prenota la tua barca al miglior prezzo",
      subtitle: "Scegli la tua barca, data e orario. Ti confermiamo in meno di 2 ore.",
      button: "Prenota ora",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Noleggio Barche vicino a Barcellona",
      description:
        "A soli 70 minuti da Barcellona, il porto di Blanes ti offre la migliore esperienza nautica della Costa Brava. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
      badgeDistance: "70 min da Barcellona",
      badgeLicense: "Con titulín o skipper",
      badgeWaters: "Acque cristalline",
    },
    whyBlanes: {
      title: "Perché noleggiare a Blanes e non a Barcellona",
      betterPricesTitle: "Prezzi migliori",
      betterPricesBody:
        "A Blanes le barche con patente si noleggiano a pacchetti da {licBaja2h} € per 2 ore e l'escursione privata con skipper da {excursionBaja2h} €, IVA, ormeggio e assicurazione inclusi. Le cale sono a pochi minuti dal porto: sfrutti ogni ora di noleggio.",
      crystalWatersTitle: "Acque cristalline",
      crystalWatersBody:
        "La Costa Brava offre acque trasparenti e turchesi che non troverai sul litorale di Barcellona. Calette nascoste, fondali rocciosi per fare snorkeling e paesaggi naturali spettacolari.",
      lessTrafficTitle: "Meno traffico marittimo",
      lessTrafficBody:
        "Il porto di Barcellona ha un intenso traffico di traghetti, navi da crociera e imbarcazioni commerciali. A Blanes navighi tranquillamente in acque pulite e senza affollamento.",
      realCostaBravaTitle: "L'autentica Costa Brava",
      realCostaBravaBody:
        "Da Blanes puoi esplorare calette segrete come Cala Sant Francesc, raggiungere Lloret de Mar o persino Tossa de Mar. È la porta d'ingresso alla vera Costa Brava, con scogliere, pinete e acque color smeraldo.",
    },
    howToGet: {
      title: "Come arrivare da Barcellona a Blanes",
      carTitle: "In auto",
      carDuration: "<strong>70 minuti</strong> tramite AP-7",
      carBody:
        "Prendi l'autostrada AP-7 in direzione Girona/Francia. Uscita 9 (Blanes). Parcheggio gratuito vicino al porto.",
      trainTitle: "In treno",
      trainDuration: "<strong>90 minuti</strong> RENFE Rodalies",
      trainBody:
        "Linea R1 da Barcelona Sants o Passeig de Gràcia fino a Blanes. Treni ogni 30 minuti. Stazione a 10 min dal porto.",
      busTitle: "In autobus",
      busDuration: "<strong>80 minuti</strong> da Estación del Nord",
      busBody:
        "Autobus diretti da Estación del Nord di Barcellona. Diverse corse giornaliere nella stagione estiva.",
    },
    boats: {
      title: "Le nostre barche",
      noLicenseTitle: "Escursione con skipper",
      noLicenseBody:
        "Fino a 6 persone, senza patente: il nostro skipper guida e vi porta nelle cale più belle tra Blanes e Tossa. Il carburante si paga a parte.",
      noLicenseBullet1: "Fino a 6 persone",
      noLicenseBullet2: "Uscite da 2 a 4 ore",
      licensedTitle: "Barche con patente",
      licensedBody:
        "3 imbarcazioni potenti per fino a 7 persone. Basta la Licencia de Navegación (LN) o un titolo superiore. Maggiore autonomia e velocità per esplorare tutta la Costa Brava.",
      licensedBullet1: "Fino a 7 persone per barca",
      licensedBullet2: "Giornata intera disponibile",
      viewAllCta: "Vedi tutte le barche",
    },
    faqTitle: "Domande frequenti",
    faqItems: [
      {
        question: "Posso noleggiare una barca senza patente vicino a Barcellona?",
        answer: "Dal 1 ottobre 2026 (RD 1188/2025) non più: per guidare una barca a motore a noleggio serve una patente. A Blanes, a 70 minuti da Barcellona sulla AP-7, hai due opzioni: noleggiare con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o uscire con uno skipper nella nostra escursione privata, che non richiede patente.",
      },
      {
        question: "Quanto ci vuole da Barcellona a Blanes?",
        answer: "In auto sulla AP-7 circa 70 minuti. In treno RENFE (linea R1 Rodalies) circa 90 minuti da Barcelona Sants o Passeig de Gràcia. Ci sono anche autobus diretti dall'Estació del Nord.",
      },
      {
        question: "Quanto costa noleggiare una barca a Blanes se arrivo da Barcellona?",
        answer: "Le barche con patente si noleggiano a pacchetti da {licBaja2h} € per 2 ore e l'escursione privata con skipper da {excursionBaja2h} €, con IVA, ormeggio e assicurazione inclusi; il carburante si paga a parte. Inoltre le cale della Costa Brava sono a pochi minuti dal porto, con acque più limpide e meno traffico che a Barcellona.",
      },
    ],
    cta: {
      title: "Fuggi da Barcellona e naviga sulla Costa Brava",
      subtitle:
        "A soli 70 minuti da Barcellona. Con il titulín o con uno skipper, acque cristalline e cale segrete ti aspettano.",
      reserveButton: "Prenota barca",
      viewPricesButton: "Vedi prezzi",
    },
    blog: {
      title: "Articoli del blog",
      description:
        'Scopri di più sulla navigazione sulla Costa Brava nel nostro <a href="{blogPath}" class="text-primary hover:underline font-medium">blog nautico</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Ciao! Sono interessato a prenotare il {boatName} (da {price}€). Potreste aiutarmi con disponibilità e prezzi? Grazie!",
    bookingWithBoat:
      "Ciao! Sono interessato a prenotare il {boatName}. Potreste aiutarmi con disponibilità e prezzi? Grazie!",
    bookingGeneric:
      "Ciao! Vorrei fare una prenotazione per noleggiare una barca. Potreste aiutarmi con disponibilità e prezzi?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "Stagione {year}, Noleggio Barche in Costa Brava",
      description:
        "Noleggia barche a Blanes, Costa Brava: motoscafi con la Licencia de Navegación o escursione privata con skipper. Stagione da aprile a ottobre.",
    },
    coves: {
      listName: "Calette raggiungibili in barca dal Porto di Blanes",
      listDescription:
        "Elenco ordinato delle 8 principali calette tra Blanes e Playa de Fenals, a meno di 25 minuti di navigazione dal Porto di Blanes.",
      propTimeFromPort: "Tempo di navigazione dal Port de Blanes",
      propDistance: "Distanza nautica dal Port de Blanes",
      propDistanceUnit: "miglia nautiche",
      propLicenseRequired: "Richiede patente nautica",
      propEndpoint: "Ultima cala del percorso verso nord",
      descriptions: {
        saPalomera:
          "Roccia emblematica nel Port de Blanes, punto di riferimento costiero. Prima tappa naturale. Acque cristalline.",
        saForcanera:
          "Caletta incontaminata rocciosa con fondale di ghiaia. Ricca biodiversità marina, ideale per snorkeling.",
        calaSantFrancescBlanes:
          "Caletta con pini fino alla sabbia e acque turchesi. Protetta dal vento del nord. Ideale per primo snorkeling.",
        calaDeSAgulla:
          "Piccola caletta semi-incontaminata, accesso difficile via terra. Acqua trasparente.",
        calaTreumal:
          "Caletta rocciosa con pini, acque cristalline. Ancoraggio tranquillo. Accesso a piedi tramite sentiero litoraneo.",
        playaDeSantaCristina:
          "Spiaggia familiare tranquilla con pineta. Servizi balneari in stagione. Fondale sabbioso.",
        calaSaBoadella:
          "Caletta semi-incontaminata con sezione naturista. Rocce e pini. Accesso a piedi difficile, barca la migliore opzione.",
        playaDeFenals:
          "Spiaggia urbana a sud di Lloret de Mar, a pochi minuti in barca da Blanes.",
      },
    },
  },
  licenseTypes: {
    none: "Non richiede patente nautica",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Patente per Navigazione di Base (PNB)",
    per: "Patente per Imbarcazioni da Diporto (PER)",
    patron_yate: "Patente di Yacht",
    capitan_yate: "Capitano di Yacht",
  },
  boatFaq: {
    title: "Domande frequenti su {name}",
    q1: "Quanto costa noleggiare il {name}?",
    a1Intro: "Pacchetti in bassa stagione (aprile-giugno e settembre-ottobre):",
    a1PackItem: "{hours}h da {price}€",
    a1Empty: "Consulta i prezzi aggiornati quando fai la tua prenotazione tramite WhatsApp.",
    q2: "Quante persone può ospitare il {name}?",
    a2: "Il {name} ha una capacità di {capacity} persone. Ideale per {audience}.",
    audienceSmall: "coppie e piccole famiglie",
    audienceMedium: "famiglie e gruppi di amici",
    audienceLarge: "gruppi numerosi e celebrazioni",
    q3: "Ho bisogno della patente per il {name}?",
    a3None:
      "No, il {name} non richiede la patente nautica. Devi solo essere maggiorenne. Prima di salpare riceverai una formazione di 15 minuti sulla conduzione dell'imbarcazione.",
    a3Captained:
      "Non ti serve patente né esperienza: il {name} naviga sempre con il nostro skipper professionista. Tu sali a bordo e ti godi il viaggio.",
    a3Licensed:
      "Sì, il {name} richiede {license}. Dovrai presentare la tua patente in corso di validità prima di salpare.",
    a3Fallback: "patente nautica in corso di validità",
    q4: "Cosa include il noleggio del {name}?",
    a4Base: "Il noleggio include: {items}.",
    a4Empty: "Il noleggio include i servizi base dell'imbarcazione.",
    a4FuelIncluded: "Il carburante è incluso.",
    a4FuelNotIncluded: "Il carburante non è incluso (si paga a parte in base al consumo).",
    qFuel: "Il carburante può essere incluso nel noleggio del {name}?",
    aFuel:
      "Sì, ma solo se concordato prima di formalizzare il noleggio: poiché è il nostro skipper a seguire la rotta prestabilita, possiamo definire il consumo in anticipo e offrirti un prezzo con carburante incluso. In tal caso il prezzo del noleggio è superiore a quello dei pacchetti standard. Se non viene concordato in anticipo, il carburante si paga a parte in base al consumo.",
    q5: "Qual è la politica di cancellazione?",
    a5: "Cambio data gratuito fino a 7 giorni prima dell'uscita (soggetto a disponibilità). Se annulliamo noi per maltempo, scegli tra nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Con la Garanzia maltempo sottoscritta puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se il giorno prima AEMET prevede avviso costiero o vento di 15 nodi o più per la tua fascia, anche se l'uscita fosse possibile. Fuori da questi casi, le prenotazioni confermate con acconto non vengono rimborsate in denaro.",
  },
  activitySunset: {
    faqItems: [
      {
        question: "A che ora devo partire per un'escursione in barca al tramonto?",
        answer:
          "Consigliamo di partire 2 ore prima del tramonto. Così hai tempo per navigare lungo la costa, trovare una bella caletta e sistemarti prima dell'ora dorata. In estate (giugno-luglio), parti verso le 19:00-19:30. In primavera e autunno, verso le 17:30-18:30. Il nostro staff al porto ti indicherà l'orario esatto del tramonto il giorno della tua uscita.",
      },
      {
        question: "Ho bisogno della patente nautica per un'escursione al tramonto?",
        answer:
          "Sì: dal 1° ottobre 2026, per guidare serve almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame; con essa guidi uno qualsiasi dei nostri motoscafi. Se nessuno del gruppo ha la patente, esci con lo skipper nell'escursione privata: la barca la conduce un professionista e voi vi godete solo il tramonto.",
      },
      {
        question: "È sicuro stare in barca al tramonto e rientrare con poca luce?",
        answer:
          "Sì. Tutte le nostre barche sono dotate di luci di navigazione per uso notturno. Il porto di Blanes è ben illuminato e facile da raggiungere al crepuscolo. Consigliamo di rientrare al massimo 30 minuti dopo il tramonto, quando c'è ancora luce. Il nostro staff ti informerà sul percorso di ritorno.",
      },
      {
        question: "Quanto costa un'escursione in barca al tramonto?",
        answer:
          "Il prezzo è per barca, non per persona: un'uscita di 2 ore su uno dei nostri motoscafi con patente o nell'escursione privata con skipper si divide tra tutto il gruppo. Nella pagina dei prezzi trovi la tariffa di ogni barca secondo la stagione. Il carburante si paga a parte in base al consumo.",
      },
    ],
    sunsetTimes: [
      {
        month: "Aprile",
        time: "20:15 - 20:30",
        suggestion: "Parti alle 18:30 per goderti tutta la golden hour.",
      },
      {
        month: "Maggio",
        time: "20:45 - 21:00",
        suggestion: "Parti alle 19:00 e goditi tutto il tramonto sul mare.",
      },
      {
        month: "Giugno",
        time: "21:15 - 21:30",
        suggestion: "Parti alle 19:30, sono i tramonti più lunghi dell'anno.",
      },
      {
        month: "Luglio",
        time: "21:15 - 21:30",
        suggestion: "Parti alle 19:30 per approfittare delle calde serate estive.",
      },
      {
        month: "Agosto",
        time: "20:45 - 21:00",
        suggestion: "Parti alle 19:00; le giornate iniziano già ad accorciarsi.",
      },
      {
        month: "Settembre",
        time: "20:00 - 20:15",
        suggestion: "Parti alle 18:15 per la luce calda del primo autunno.",
      },
      {
        month: "Ottobre",
        time: "19:00 - 19:15",
        suggestion: "Parti alle 17:15 per i primi tramonti autunnali.",
      },
    ],
    viewpoints: [
      {
        name: "Mirador de Cala Sant Francesc",
        description:
          "Gettati l'ancora davanti a Cala Sant Francesc e guarda il sole scomparire dietro le colline di Blanes. Le scogliere si tingono di una luce dorata spettacolare e l'acqua passa dall'ambra al rosa.",
        distance: "20 minuti dal porto",
      },
      {
        name: "Mare aperto davanti a Sa Palomera",
        description:
          "Posiziona la barca con vista verso l'iconica roccia Sa Palomera di Blanes. Mentre il sole tramonta dietro il paese, la roccia crea una sagoma drammatica sul cielo arancione.",
        distance: "10 minuti dal porto",
      },
      {
        name: "Tratto tra Blanes e Lloret",
        description:
          "Il litorale tra Blanes e Lloret de Mar offre una vista a ovest senza ostacoli. Niente edifici, niente folla, solo tu, il mare e un tramonto straordinario.",
        distance: "25 minuti dal porto",
      },
    ],
    romanticIdeas: [
      {
        title: "Porta un picnic",
        description:
          "Prepara formaggi, salumi, olive, pane e una bottiglia di cava o vino. Goditi l'aperitivo galleggiando in una caletta mentre il cielo cambia colore.",
      },
      {
        title: "Musica a bordo",
        description:
          "Porta un piccolo altoparlante Bluetooth con una playlist scelta. Jazz soft, chitarra acustica o musica elettronica rilassante si abbinano perfettamente alla golden hour.",
      },
      {
        title: "Cattura il momento",
        description:
          "La luce della golden hour (30-60 minuti prima del tramonto) è la più favorevole per le foto. Usa la modalità ritratto del cellulare per risultati spettacolari.",
      },
      {
        title: "Fai il bagno nella golden hour",
        description:
          "Fatti un tuffo poco prima del tramonto. L'acqua è più calda a fine pomeriggio e nuotare con la luce dorata è un'esperienza indimenticabile.",
      },
    ],
    heroTitle: "Gita in Barca al Tramonto da Blanes",
    heroDescription:
      "Contempla il tramonto sulla Costa Brava dal ponte della tua barca. Parti dal porto di Blanes, naviga tra calette nascoste e goditi la luce più magica del giorno sul Mediterraneo. Con il titulín su uno dei nostri motoscafi o con lo skipper nell'escursione privata.",
    badgeGoldenHour: "Viste alla golden hour",
    badgeDuration: "2 ore consigliate",
    badgeCouples: "Perfetto per coppie",
    whyTitle: "Perché una gita in barca al tramonto da Blanes",
    whyGoldenHourTitle: "La golden hour del Mediterraneo",
    whyGoldenHourDesc:
      "C'è qualcosa di straordinario nel vedere il tramonto dal mare. La luce diventa dorata, poi ambrata, poi rosa. Le scogliere della Costa Brava brillano come se fossero in fiamme. L'acqua si trasforma in uno specchio che riflette tutti i colori del cielo. È il tipo di esperienza che rende indimenticabile una vacanza.",
    whyPrivateTitle: "La vostra esperienza privata",
    whyPrivateDesc:
      "A differenza delle crociere al tramonto di gruppo, la barca è solo vostra. Scegliete dove ancorare, quanto tempo restare e cosa portare a bordo. Nessuna guida che vi mette fretta, nessun altro turista. Solo voi e il Mediterraneo nel suo momento più bello.",
    whyAffordableTitle: "Con il titulín o con lo skipper",
    whyAffordableDesc:
      "Con la Licencia de Navegación, che si ottiene in 1 giorno senza esame, guidi uno qualsiasi dei nostri motoscafi, fino a 7 posti. Il prezzo è per barca, non per persona, quindi diviso tra il gruppo risulta conveniente. Se preferisci non stare al timone, l'escursione privata con skipper vi porta ai panorami migliori.",
    whyTemperatureTitle: "Temperatura perfetta al tramonto",
    whyTemperatureDesc:
      "A tarda sera, il calore del giorno si è attenuato. La brezza marina vi mantiene comodi. L'acqua è al suo punto più caldo dopo aver assorbito il sole tutto il giorno. È il momento ideale per stare in acqua, che si tratti di nuotare, galleggiare o semplicemente contemplare il cielo che cambia colore.",
    viewpointsTitle: "Le migliori viste al tramonto dal mare",
    sunsetTimesTitle: "Orari del tramonto e suggerimenti per la partenza",
    sunsetTimesTableMonth: "Mese",
    sunsetTimesTableTime: "Ora del tramonto",
    sunsetTimesTableDeparture: "Partenza consigliata",
    sunsetTimesNote:
      "Gli orari sono approssimativi e variano di qualche minuto ogni settimana. Il nostro staff al porto vi confermerà l'orario esatto del tramonto e vi consiglierà il momento migliore per partire.",
    romanticIdeasTitle: "Idee per renderlo speciale",
    whatToBringTitle: "Cosa portare per la gita al tramonto",
    whatToBringEssentials: "Indispensabile",
    whatToBringEssentialItems: [
      "Giacca leggera o felpa (rinfresca dopo il tramonto)",
      "Occhiali da sole (il sole basso può abbagliare)",
      "Telefono o fotocamera per le foto",
      "Costume da bagno se volete nuotare alla golden hour",
    ],
    whatToBringNice: "Consigliato",
    whatToBringNiceItems: [
      "Picnic o aperitivo: formaggi, salumi, olive",
      "Vino, cava o bevande in una borsa termica",
      "Altoparlante Bluetooth per la musica",
      "Asciugamani se andate a nuotare",
    ],
    exploreMore: "Esplora altre esperienze",
    linkNoLicense: "Barche con patente",
    linkSnorkel: "Escursione di snorkeling",
    linkPrices: "Prezzi e tariffe",
    linkBlanes: "Info sul porto di Blanes",
    linkRoutes: "Rotte marittime",
    faqTitle: "Domande frequenti",
    ctaTitle: "Prenota la tua gita in barca al tramonto da Blanes",
    ctaDescription:
      "Il modo più magico per concludere una giornata sulla Costa Brava. Partenze dal porto di Blanes, da aprile a ottobre, con il titulín o con lo skipper.",
    ctaWhatsApp: "Prenota su WhatsApp",
    ctaViewBoats: "Vedi le barche disponibili",
    breadcrumbHome: "Home",
    breadcrumbSunset: "Gita in barca al tramonto",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Posso noleggiare l'attrezzatura da snorkeling con la barca?",
        answer:
          "Sì. Offriamo kit da snorkeling (maschera, boccaglio e pinne) a 7,50 € a persona. L'attrezzatura viene ritirata all'imbarco e restituita alla fine del noleggio. Puoi anche portare la tua attrezzatura senza costi aggiuntivi.",
      },
      {
        question: "Qual è il periodo migliore per fare snorkeling a Blanes?",
        answer:
          "Da giugno a settembre la temperatura dell'acqua oscilla tra 22 e 26 gradi, ideale per fare snorkeling senza muta. La migliore visibilità si ha a giugno e settembre, quando c'è meno afflusso e l'acqua è più calma. A luglio e agosto l'acqua è più calda ma può esserci più moto ondoso nei giorni di vento.",
      },
      {
        question: "È sicuro fare snorkeling dalla barca senza esperienza?",
        answer:
          "Assolutamente. Prima di partire ti diamo un briefing di sicurezza di 15 minuti in cui spieghiamo come ancorare la barca correttamente. Tutte le barche sono dotate di giubbotti di salvataggio. Consigliamo lo snorkeling in calette protette come Cala Sant Francesc per i principianti.",
      },
      {
        question: "Quante calette posso visitare in un'uscita di snorkeling?",
        answer:
          "In 2 ore puoi visitare 1-2 calette con tempo sufficiente per lo snorkeling. In 4 ore puoi fare un itinerario completo di 3-4 calette. Consigliamo un minimo di 3 ore per goderti con calma lo snorkeling e la navigazione.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 minuti dal porto",
        depth: "2-8 metri",
        highlights:
          "Posidonia oceanica, saraghi, occhiate, stelle marine. Fondale misto di sabbia e roccia con ottima visibilità.",
        ideal:
          "Ideale per principianti e famiglie grazie all'acqua cristallina e alle correnti deboli.",
      },
      {
        name: "Cala Bona",
        distance: "15 minuti dal porto",
        depth: "3-10 metri",
        highlights:
          "Formazioni rocciose, cernie giovani, polpi, nudibranchi. Pareti sommerse ricche di vita marina.",
        ideal:
          "Perfetta per snorkeling di livello intermedio. Ancorare la barca ed esplorare la costa rocciosa.",
      },
      {
        name: "Cala Treumal",
        distance: "25 minuti dal porto",
        depth: "2-6 metri",
        highlights:
          "Praterie di posidonia, cavallucci marini (specie protetta), banchi di castagnole e donzelle.",
        ideal:
          "La caletta più tranquilla per snorkeling rilassato. Acqua turchese e poca affluenza.",
      },
    ],
    recommendedBoats: [
      {
        name: "Escursione privata con skipper (fino a 6 persone)",
        duration: "2-4 ore consigliate",
        price: "Skipper incluso",
        description:
          "Il nostro skipper vi porta alle calette con la migliore visibilità del giorno e ancora perché possiate tuffarvi direttamente in acqua. Nessuno del gruppo ha bisogno di patente nautica.",
      },
      {
        name: "Barche con patente (6-7 persone)",
        duration: "4-6 ore consigliate",
        price: "A partire da 90 €/ora",
        description:
          "Maggiore autonomia per visitare più calette in un'unica uscita. Ideali per gruppi che vogliono combinare snorkeling con navigazione verso Lloret o Tossa.",
      },
    ],
    depthLabel: "Profondità:",
    heroTitle: "Escursione di Snorkeling in Barca da Blanes",
    heroDescription:
      "Scopri i fondali della Costa Brava dalle nostre barche al Porto di Blanes. Naviga verso le migliori cale, getta l'ancora e immergiti in acque cristalline con visibilità fino a 15 metri. Attrezzatura da snorkeling disponibile a 7,50 €/persona.",
    badgeSpots: "3 cale per lo snorkeling",
    badgeVisibility: "Visibilità 10-15m",
    badgeDuration: "2-4 ore consigliate",
    whyTitle: "Perché fare snorkeling dalla barca",
    whyAccessTitle: "Accesso a cale irraggiungibili",
    whyAccessDesc:
      "Le migliori cale per lo snorkeling sulla Costa Brava non hanno accesso stradale o richiedono lunghe camminate. Dalla barca arrivi direttamente, getti l'ancora a pochi metri dalla riva e ti tuffi in acqua. Niente folla, niente camminate con l'attrezzatura sotto il sole.",
    whyBaseTitle: "La tua base galleggiante",
    whyBaseDesc:
      "La barca è il tuo punto di riferimento in acqua. Puoi lasciare asciugamani, cibo e bevande a bordo. Riposi tra un'immersione e l'altra, ti asciughi al sole sul ponte e, quando vuoi, cambi cala in pochi minuti.",
    whyMultiTitle: "Più spot in un'unica uscita",
    whyMultiDesc:
      "In un'uscita di 3-4 ore puoi visitare 2-3 cale diverse. Ognuna ha un ecosistema diverso: praterie di posidonia, fondali rocciosi, pareti verticali. È come fare tre escursioni di snorkeling in una sola.",
    whyNoExpTitle: "Con il titulín o con lo skipper",
    whyNoExpDesc:
      "Con il titulín, che si ottiene in 1 giorno senza esame, guidi uno dei nostri motoscafi, e prima di partire ti spieghiamo la barca in 15 minuti. Se nessuno del gruppo ha la patente, l'escursione con skipper vi porta alle calette. Lo snorkeling è l'attività acquatica più accessibile: ti servono solo maschera, boccaglio e voglia di scoprire.",
    spotsTitle: "Migliori cale per lo snorkeling vicino a Blanes",
    equipmentTitle: "Attrezzatura da snorkeling inclusa e disponibile",
    includedTitle: "Incluso con tutte le barche",
    includedItems: [
      "Giubbotti di salvataggio per tutti i passeggeri",
      "Scaletta da bagno per salire e scendere dall'acqua",
      "Tendalino / bimini per l'ombra sul ponte",
      "Ancora per ormeggiare nelle cale",
    ],
    rentalTitle: "Noleggio aggiuntivo: 7,50 €/persona",
    rentalItems: [
      "Maschera da snorkeling di qualità",
      "Boccaglio con valvola anti-allagamento",
      "Pinne regolabili (varie taglie disponibili)",
      "Puoi anche portare la tua attrezzatura",
    ],
    boatsTitle: "Barche consigliate per lo snorkeling",
    routeTitle: "Itinerario di snorkeling consigliato (3 ore)",
    routeSteps: [
      {
        title: "Porto di Blanes - Partenza",
        desc: "Formazione di 15 minuti, ritiro dell'attrezzatura da snorkeling. Partenza verso nord lungo la costa.",
      },
      {
        title: "Cala Bona - Prima tappa (45 min)",
        desc: "Gettare l'ancora e fare snorkeling tra le formazioni rocciose. Cerca i polpi nelle fessure e osserva i banchi di castagnole.",
      },
      {
        title: "Cala Sant Francesc - Seconda tappa (45 min)",
        desc: "Il gioiello della corona. Prateria di posidonia con saraghi, occhiate e stelle marine. Acqua cristallina e fondale di sabbia bianca.",
      },
      {
        title: "Ritorno al Porto di Blanes",
        desc: "Navigazione di ritorno godendo delle viste sulla costa. Restituzione dell'attrezzatura da snorkeling al porto.",
      },
    ],
    exploreTitle: "Esplora altre attività e servizi",
    linkNoLicense: "Escursione privata con skipper",
    linkLicensed: "Barche con patente",
    linkFamilies: "Barche per famiglie",
    linkPrices: "Prezzi e tariffe",
    linkRoutes: "Rotte marittime",
    ctaTitle: "Prenota la tua escursione di snorkeling da Blanes",
    ctaDescription:
      "Scegli la tua barca, aggiungi l'attrezzatura da snorkeling e scopri i fondali della Costa Brava. Partenze dal Porto di Blanes da aprile a ottobre.",
    ctaWhatsApp: "Prenota su WhatsApp",
    ctaViewBoats: "Vedi le barche disponibili",
    faqTitle: "Domande frequenti sullo snorkeling in barca",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "A partire da che età possono salire i bambini in barca?",
        answer:
          "Non c'è un'età minima. Neonati e bambini di qualsiasi età sono i benvenuti. Tutti i minori devono indossare un giubbotto di salvataggio omologato durante la navigazione. Per i neonati consigliamo uscite brevi di 1-2 ore e di scegliere giornate con mare calmo.",
      },
      {
        question: "Ho bisogno della patente nautica per noleggiare una barca familiare?",
        answer:
          "Sì: dal 1° ottobre 2026 la legge richiede almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame, per noleggiare qualsiasi barca a motore. Se nessuno in famiglia ha la patente, l'opzione è l'escursione privata con skipper: la barca la conduce un professionista.",
      },
      {
        question: "Cosa include il prezzo del noleggio?",
        answer:
          "Il prezzo include assicurazione, giubbotti di salvataggio per tutti (inclusi quelli per bambini) e la spiegazione della barca prima della partenza. Il carburante si paga a parte in base al consumo, e l'attrezzatura da snorkeling è aggiuntiva (7,50 €/persona).",
      },
      {
        question: "Cosa dobbiamo portare per un'uscita in barca con bambini?",
        answer:
          "Consigliamo di portare: crema solare ad alta protezione (waterproof), cappellini o cappelli, abbondante acqua, snack o picnic, asciugamani, costumi da bagno e un cambio di vestiti asciutti. Opzionale: fotocamera subacquea, giochi da spiaggia e attrezzatura da snorkeling propria.",
      },
    ],
    safetyFeatures: [
      {
        title: "Giubbotti di salvataggio per bambini",
        description:
          "Tutte le barche sono dotate di giubbotti omologati per bambini di tutte le età e taglie. È obbligatorio che i minori li indossino durante la navigazione.",
      },
      {
        title: "Briefing di sicurezza completo",
        description:
          "Prima della partenza, dedichiamo 15 minuti a spiegare il funzionamento della barca, le zone di navigazione sicure e le norme base. Risolviamo tutti i dubbi prima di salpare.",
      },
      {
        title: "Barche stabili e spaziose",
        description:
          "I nostri motoscafi hanno scafo in vetroresina e sono stabili e spaziosi, da 6 o 7 posti. Se preferisci non stare al timone, nell'escursione privata lo tiene il nostro skipper.",
      },
      {
        title: "Zona di navigazione protetta",
        description:
          "La costa tra Blanes e Lloret offre calette riparate dalle onde. Consigliamo calette tranquille dove i bambini possono fare il bagno in sicurezza.",
      },
    ],
    familyRoutes: [
      {
        name: "Percorso famiglia breve (2 ore)",
        stops: ["Porto di Blanes", "Cala Sant Francesc", "Ritorno"],
        description:
          "Ideale per famiglie con bambini piccoli. Breve navigazione fino a una caletta protetta con acqua bassa e cristallina. Tempo per fare il bagno, snorkeling leggero e picnic a bordo.",
        price: "2 h, con il titulín o con lo skipper",
        tip: "Perfetta per una prima esperienza in barca con bambini. La caletta ha zona sabbiosa e acqua tranquilla.",
      },
      {
        name: "Percorso famiglia completo (4 ore)",
        stops: [
          "Porto di Blanes",
          "Cala Bona",
          "Cala Sant Francesc",
          "Spiaggia di Fenals",
          "Ritorno",
        ],
        description:
          "L'esperienza completa per famiglie. Tre soste con tempo sufficiente per esplorare ogni caletta. Combina bagno, snorkeling, picnic e viste spettacolari della costa.",
        price: "4 h, con il titulín o con lo skipper",
        tip: "Consigliata per bambini dai 4 anni in su. Portare cibo, acqua, crema solare e cappelli.",
      },
    ],
    heroTitle: "Noleggio Barca per Famiglie sulla Costa Brava",
    heroDescription:
      "Un'avventura sicura e divertente per tutta la famiglia. Motoscafi con patente dal Porto di Blanes, che guidi con il titulín, oppure escursione privata con skipper, con giubbotti per bambini e calette protette perfette per i più piccoli.",
    badgeNoLicense: "Titulín o skipper",
    badgeKidsVests: "Giubbotti per bambini inclusi",
    badgeFuel: "Calette tranquille per bambini",
    whyTitle: "Perché è perfetto per le famiglie",
    whyMemoriesTitle: "Un'esperienza che ricorderanno sempre",
    whyMemoriesDesc:
      "Noleggiare una barca in famiglia è molto più di una gita in mare. Significa scoprire insieme calette nascoste, vedere pesci sott'acqua, fare un picnic galleggiando in acque turchesi e creare ricordi che i bambini racconteranno per anni. Sulla Costa Brava, la costa tra Blanes e Lloret offre lo scenario perfetto.",
    whyNoStressTitle: "Senza stress, senza complicazioni",
    whyNoStressDesc:
      "Con il titulín, che si ottiene in 1 giorno senza esame, il timone è tuo, e prima di partire ti spieghiamo la barca in 15 minuti. Se preferite staccare del tutto, nell'escursione privata lo tiene il nostro skipper. Venite solo con voglia di divertirvi.",
    whyCalmCovesTitle: "Calette tranquille per i bambini",
    whyCalmCovesDesc:
      "Consigliamo calette riparate con acqua bassa e senza moto ondoso. Cala Sant Francesc ha un fondale sabbioso ideale per il bagno sicuro dei bambini. Cala Bona offre acque cristalline perfette per le prime esperienze di snorkeling.",
    whyFlexTitle: "Flessibilità totale",
    whyFlexDesc:
      "Decidete voi il ritmo. Se i bambini vogliono restare più a lungo in una caletta, nessun problema. Se qualcuno si stanca, si torna. Niente orari fissi né percorsi obbligatori. È la vostra barca, il vostro piano, la vostra giornata in mare.",
    safetyTitle: "Sicurezza per tutta la famiglia",
    routesTitle: "Itinerari consigliati per famiglie",
    stopsLabel: "Tappe:",
    tipLabel: "Consiglio:",
    whatToBringTitle: "Cosa portare per una giornata in barca con bambini",
    essentialTitle: "Indispensabile",
    essentialItems: [
      "Crema solare SPF 50+ waterproof",
      "Acqua abbondante (minimo 1L per persona)",
      "Cappellini o cappelli da sole",
      "Asciugamani",
    ],
    recommendedTitle: "Consigliato",
    recommendedItems: [
      "Snack o picnic preparato",
      "Magliette UV per bambini",
      "Occhiali da sole con laccetto",
      "Vestiti asciutti per il ritorno",
    ],
    optionalTitle: "Opzionale",
    optionalItems: [
      "Fotocamera subacquea o custodia per telefono",
      "Attrezzatura da snorkeling propria",
      "Borsa frigo piccola con ghiaccio",
      "Giochi da spiaggia gonfiabili",
    ],
    exploreTitle: "Scopri di più sui nostri servizi",
    linkNoLicense: "Barche con patente",
    linkSnorkel: "Escursione di snorkeling",
    linkPrices: "Prezzi e tariffe",
    linkBlanes: "Porto di Blanes",
    linkRoutes: "Rotte marittime",
    ctaTitle: "Prenota una barca per tutta la famiglia",
    ctaDescription:
      "Barche stabili e spaziose, con il titulín o con lo skipper. Il piano perfetto per una giornata in famiglia sulla Costa Brava. Partenze dal Porto di Blanes da aprile a ottobre.",
    ctaWhatsApp: "Prenota su WhatsApp",
    ctaViewBoats: "Vedi barche con patente",
    faqTitle: "Domande frequenti sulle barche per famiglie",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Le barche includono attrezzatura da pesca?",
        answer:
          "No. Devi portare la tua attrezzatura da pesca (canne, mulinelli, esche artificiali, esca viva). Le nostre barche forniscono la piattaforma di navigazione, ma non includono materiale da pesca. A Blanes ci sono negozi nautici vicino al porto dove puoi acquistare esca fresca e materiale base.",
      },
      {
        question: "Ho bisogno di una licenza di pesca per pescare dalla barca?",
        answer:
          "Sì. Per la pesca ricreativa in mare hai bisogno della licenza di pesca ricreativa marittima della Generalitat de Catalunya. Puoi ottenerla online su gencat.cat per circa 14 € (validità 2 anni). È diversa dalla licenza di navigazione: la licenza di pesca serve per pescare, quella di navigazione per condurre la barca.",
      },
      {
        question: "Che barca mi serve per pescare in mare?",
        answer:
          "Per pescare usiamo le nostre barche con patente, che guidi con la Licencia de Navegación (titulín) o un titolo superiore. Vanno bene per la pesca a fondo in calette vicine (spigole, orate) e, nei limiti della tua patente, per uscire in acque più aperte (ricciole, traina). Contattaci su WhatsApp e ti consiglieremo in base alla tua esperienza.",
      },
      {
        question: "Quali sono le normative di pesca sulla Costa Brava?",
        answer:
          "La pesca ricreativa in Catalunya ha limiti di cattura: massimo 5 kg per persona al giorno (tranne se un singolo esemplare supera quel peso). Ci sono taglie minime per specie (spigola 36 cm, orata 20 cm). È vietato pescare nelle riserve marine e nelle zone di balneazione. Alcune tecniche come la pesca subacquea richiedono licenza specifica.",
      },
    ],
    fishSpecies: [
      {
        name: "Spigola (Dicentrarchus labrax)",
        season: "Tutto l'anno, migliore in autunno e inverno",
        where: "Zone rocciose vicino alla costa, foci dei fiumi",
        technique: "Spinning con esche artificiali, traina",
      },
      {
        name: "Orata (Sparus aurata)",
        season: "Primavera ed estate",
        where: "Fondali sabbiosi e praterie di posidonia, vicino alla costa",
        technique: "Pesca a fondo con esca naturale (verme, gambero)",
      },
      {
        name: "Ricciola (Seriola dumerili)",
        season: "Da giugno a ottobre",
        where: "Acque aperte, 2-5 miglia dalla costa",
        technique: "Jigging, traina con esche artificiali grandi",
      },
      {
        name: "Dentice (Dentex dentex)",
        season: "Primavera e autunno",
        where: "Fondali rocciosi tra 20-60 m di profondità",
        technique: "Pesca a fondo, jigging leggero",
      },
      {
        name: "Calamari (Loligo vulgaris)",
        season: "Autunno e inverno (settembre-febbraio)",
        where: "Fondali sabbiosi, vicino a praterie di posidonia",
        technique: "Pesca con totanare",
      },
    ],
    recommendedBoats: [
      {
        type: "Barche con patente",
        capacity: "6-7 persone",
        autonomy: "Maggiore autonomia e raggio d'azione",
        price: "A partire da 90 €/ora (carburante escluso)",
        advantages: [
          "Accesso a zone di pesca più lontane (5+ miglia)",
          "Maggiore potenza per traina e jigging",
          "Ampio spazio per attrezzatura da pesca",
          "Possibilità di uscire con mare mosso",
        ],
        recommendation: "Consigliata per pescatori esperti che vogliono pescare in acque aperte.",
      },
    ],
    fishingSpots: [
      {
        name: "Scogli di Sa Palomera",
        distance: "10 minuti dal porto",
        target: "Spigole, saraghi, boghe",
        description:
          "Le formazioni rocciose di fronte a Sa Palomera sono un classico per lo spinning costiero. Fondali di 5-15 metri ricchi di vita.",
      },
      {
        name: "Zona di Cala Bona - Cala Sant Francesc",
        distance: "15-20 minuti dal porto",
        target: "Orate, dentici, polpi",
        description:
          "Fondali misti di roccia e sabbia tra 10-25 metri. Eccellente per pesca a fondo con esca naturale.",
      },
      {
        name: "Acque aperte al largo di Blanes",
        distance: "30-45 minuti dal porto",
        target: "Ricciole, palamite, lampughe",
        description:
          "A 3-5 miglia dalla costa, profondità di 40-80 metri. Accessibile solo con barche con patente. Jigging e traina.",
      },
    ],
    heroTitle: "Pesca dalla Barca a Blanes - Costa Brava",
    heroDescription:
      "Noleggia una barca al Porto di Blanes e vai a pescare nelle acque della Costa Brava. Spigole, orate, ricciole e altro ancora. Barche con patente che guidi con il titulín o un titolo superiore. Porta la tua attrezzatura e noi mettiamo la barca.",
    badgeSpecies: "5+ specie target",
    badgeLicense: "Con il titulín o superiore",
    badgeDuration: "4-6 ore consigliate",
    whyTitle: "Perché pescare da Blanes",
    whyLocationTitle: "Posizione strategica",
    whyLocationDesc:
      "Blanes si trova nel punto in cui il litorale cambia carattere: a sud le spiagge sabbiose del Maresme, a nord la costa rocciosa della Costa Brava. Questa transizione crea una diversità di habitat marini eccezionale per la pesca: fondali sabbiosi, praterie di posidonia, formazioni rocciose e acque aperte, tutto accessibile in meno di 30 minuti di navigazione.",
    whyPortTitle: "Porto comodo e ben attrezzato",
    whyPortDesc:
      "Il Porto di Blanes ha parcheggio gratuito, distributore di carburante nautico e negozi dove comprare esca fresca. Parti dal porto e in 10 minuti sei già in zone di pesca produttive. Al ritorno puoi pulire le catture e mangiare nei ristoranti del porto.",
    whyVarietyTitle: "Varietà di specie",
    whyVarietyDesc:
      "Le acque al largo di Blanes ospitano una grande diversità di specie. Vicino alla costa troverai spigole, orate, saraghi e boghe. Un po' più lontano, in acque aperte, ricciole, palamite e dentici. In autunno e inverno, la pesca di calamari con totanare è eccellente.",
    whySeasonTitle: "Stagione prolungata",
    whySeasonDesc:
      "Sebbene la stagione di noleggio barche vada da aprile a ottobre, ogni mese ha le proprie opportunità di pesca. Primavera per le orate, estate per le ricciole, autunno per calamari e dentici. C'è sempre qualcosa da pescare a Blanes.",
    speciesTitle: "Specie che puoi pescare a Blanes",
    seasonLabel: "Stagione:",
    whereLabel: "Dove:",
    techniqueLabel: "Tecnica:",
    boatsTitle: "Barche consigliate per la pesca",
    spotsTitle: "Zone di pesca da Blanes",
    targetLabel: "Obiettivo:",
    regulationsTitle: "Normativa e regolamenti sulla pesca",
    licenseTitle: "Licenza di pesca obbligatoria",
    licenseDesc:
      "Per pescare in mare da una barca hai bisogno della licenza di pesca ricreativa marittima della Generalitat de Catalunya. Puoi ottenerla online su gencat.cat per circa 14 € con validità di 2 anni.",
    catchLimitsTitle: "Limiti di cattura",
    catchLimitsItems: [
      "Massimo 5 kg per persona al giorno",
      "Se un singolo esemplare supera 5 kg, conta come quota",
      "Massimo 2 canne per persona",
    ],
    minSizesTitle: "Taglie minime principali",
    minSizesItems: [
      "Spigola: 36 cm",
      "Orata: 20 cm",
      "Dentice: 35 cm",
      "Ricciola: 40 cm",
    ],
    prohibitedTitle: "Zone vietate",
    prohibitedDesc:
      "È vietato pescare nelle zone di balneazione segnalate, nelle riserve marine e all'interno dei porti. Rispettare sempre le boe di delimitazione e le zone protette.",
    equipmentTitle: "Attrezzatura da pesca: porta la tua",
    whatToBringTitle: "Cosa portare",
    whatToBringItems: [
      "Canne e mulinelli (spinning, jigging o fondo)",
      "Esche artificiali, piombi e ami",
      "Esca fresca (disponibile nei negozi del porto)",
      "Borsa frigo con ghiaccio per le catture",
      "Pinze da pesca e coltello",
    ],
    whereBaitTitle: "Dove comprare esca a Blanes",
    whereBaitDesc:
      "Vicino al Porto di Blanes ci sono diversi negozi nautici dove puoi acquistare esca fresca (verme americano, verme coreano, gambero) e materiale da pesca di base. Consigliamo di comprare l'esca lo stesso giorno dell'uscita per la massima freschezza.",
    recommendationsTitle: "Raccomandazioni",
    recommendationsDesc:
      "Porta crema solare, acqua abbondante, cappello e occhiali da sole polarizzati (aiutano a vedere i pesci in acqua). Una maglietta a maniche lunghe ti protegge dal sole durante le ore di pesca. Non dimenticare la licenza di pesca stampata o sul cellulare.",
    exploreTitle: "Esplora altre attività e servizi",
    linkLicensed: "Barche con patente",
    linkNoLicense: "Cos'è il titulín",
    linkSnorkel: "Escursione di snorkeling",
    linkPrices: "Prezzi e tariffe",
    linkBlanes: "Porto di Blanes",
    ctaTitle: "Prenota la tua barca per pescare a Blanes",
    ctaDescription:
      "Porta la tua attrezzatura, noi mettiamo la barca. Spigole, orate, ricciole e altro ancora ti aspettano nelle acque della Costa Brava. Partenze dal Porto di Blanes.",
    ctaWhatsApp: "Prenota su WhatsApp",
    ctaViewBoats: "Vedi barche con patente",
    faqTitle: "Domande frequenti sulla pesca dalla barca",
  },
  faqPage: {
    schemaName: "Domande Frequenti - Noleggio Barche a Blanes",
    schemaDescription: "Risolvi tutti i tuoi dubbi sul noleggio barche a Blanes, Costa Brava",
    whatsappGenericMessage: "Ciao, ho una domanda sul noleggio barche. Potreste aiutarmi?",
    contactTitle: "Altre Domande?",
    contactDesc:
      "Se non hai trovato la risposta che cercavi, siamo qui per aiutarti. Il nostro team risponde rapidamente e sarà lieto di risolvere qualsiasi dubbio.",
    contactWhatsApp: "Chiedi su WhatsApp",
    contactBooking: "Prenota Direttamente",
    searchPlaceholder: "Cerca: cauzione, animali…",
    searchCount: "{n} risposte",
    searchCountOne: "1 risposta",
    searchEmpty: "Non abbiamo trovato «{q}». Chiedicelo e ti rispondiamo su WhatsApp.",
    searchClear: "Cancella la ricerca",
    categories: {
      all: "Tutte",
      reservas: "Prenotazioni e Prezzi",
      comparativas: "Confronti e Raccomandazioni",
      licencias: "Patenti e Requisiti",
      incluye: "Cosa Include",
      navegacion: "Navigazione e Sicurezza",
      practica: "Informazioni Pratiche",
      temporada: "Stagione",
    },
    items: {
      precios: {
        question: "Quali sono i prezzi del noleggio?",
        answer:
          "I nostri prezzi variano in base all'imbarcazione e alla durata. Barche con patente da {licBaja2h}€ senza carburante incluso (2h, 4h, 8h). Escursione privata con skipper da {excursionBaja2h}€ per 2 ore.",
      },
      reserva: {
        question: "Come posso fare una prenotazione?",
        answer:
          "Prenotare è molto semplice: 1) Scegli la tua barca preferita, 2) Seleziona data, ora e durata, 3) Completa i tuoi dati ed extra, 4) Invia la tua richiesta, 5) Ti confermiamo la disponibilità via WhatsApp e il pagamento si gestisce direttamente con noi (nessun pagamento online).",
      },
      pago: {
        question: "Quali metodi di pagamento accettate?",
        answer:
          "Accettiamo carta di credito/debito (Visa, Mastercard), bonifico bancario, contanti (solo al porto, prima della partenza) e Bizum (per clienti spagnoli). È richiesta una caparra di 50€ per confermare la prenotazione.",
      },
      cancelacion: {
        question: "Qual è la politica di cancellazione?",
        answer:
          "Cambio data gratuito fino a 7 giorni prima dell'uscita (soggetto a disponibilità). Se annulliamo noi per maltempo, scegli tra nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Con la Garanzia maltempo sottoscritta puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se il giorno prima AEMET prevede avviso costiero o vento di 15 nodi o più per la tua fascia, anche se l'uscita fosse possibile. Fuori da questi casi, le prenotazioni confermate con acconto non vengono rimborsate in denaro.",
      },
      sinLicencia: {
        question: "Posso noleggiare una barca senza patente nautica?",
        answer:
          "Dal 1° ottobre 2026, no: il RD 1188/2025 richiede un titolo nautico per noleggiare qualsiasi barca a motore, e abbiamo ritirato le nostre barche senza patente. Basta la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame. Senza patente, puoi uscire con lo skipper nell'escursione privata.",
      },
      normativa2026: {
        question: "È vero che nel 2026 finisce il noleggio di barche senza patente?",
        answer:
          "Sì, la legge è cambiata: il Regio Decreto 1188/2025 richiede un titolo nautico per noleggiare qualsiasi imbarcazione a motore dal 1° ottobre 2026, e da quella data non noleggiamo più barche senza patente. Basta la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame, oppure qualsiasi titolo superiore o straniero equivalente. L'escursione con skipper non è interessata: lì la barca la conduce un professionista.",
      },
      titulin: {
        question: "Cos'è il titulín e come lo ottengo?",
        answer:
          "Il titulín è la Licencia de Navegación: la patente nautica più rapida di Spagna. Si ottiene in un giorno con 2 ore di teoria e 4 di pratica in una scuola nautica autorizzata, senza esame, e non scade mai. Permette barche fino a 6 metri, di giorno e fino a 2 miglia da un rifugio: nella nostra flotta copre la Mingolla Brava 19, la Trimarchi 57S e la Pacific Craft 625.",
      },
      licenciasAceptadas: {
        question: "Quali patenti accettate per le barche grandi?",
        answer:
          "Per le barche con patente basta la Licencia de Navegación (LN), la patente minima: copre tutta la nostra flotta. Accettiamo anche il PNB (Patrón de Navegación Básica), il PER (Patrón de Embarcaciones de Recreo), il Capitán de Yate, le patenti europee equivalenti (tra cui la patente nautica italiana) e le patenti internazionali omologate come l'ICC. Devi presentare la patente originale il giorno del noleggio.",
      },
      edadMinima: {
        question: "Qual è l'età minima per noleggiare?",
        answer:
          "Il comandante deve avere almeno 18 anni. I passeggeri non hanno limiti di età (con adulto responsabile). I minori di 12 anni devono indossare il giubbotto di salvataggio obbligatorio. Il comandante deve presentare carta d'identità o passaporto valido.",
      },
      experiencia: {
        question: "Ho bisogno di esperienza precedente di navigazione?",
        answer:
          "Non è necessaria esperienza precedente. Forniamo spiegazione completa del funzionamento, mappa della zona autorizzata, consigli di sicurezza, contatto diretto per emergenze e imbarcazioni facili da manovrare.",
      },
      queIncluye: {
        question: "Cosa è incluso nel prezzo?",
        answer:
          "Incluso: imbarcazione equipaggiata, giubbotti di salvataggio, kit di sicurezza, ancora e cima, scaletta da bagno, istruzioni e mappa, assicurazione base e supporto telefonico. Il carburante si paga a parte in base al consumo.",
      },
      combustible: {
        question: "Devo pagare il carburante?",
        answer:
          "Nessuna delle nostre barche include il carburante. Le imbarcazioni con patente vengono consegnate con il serbatoio pieno e al termine del noleggio il nostro team ti accompagna alla stazione di rifornimento per riempire nuovamente il serbatoio. Nell'escursione privata con skipper il carburante si paga a parte, salvo che si concordi un prezzo chiuso prima di prenotare.",
      },
      extras: {
        question: "Quali extra posso aggiungere?",
        answer:
          "Extra disponibili: Paddle Surf (+30€), Maschera da snorkeling (+5€), Fotocamera subacquea GoPro (+30€) e Skipper professionista (+100€).",
      },
      queLlevar: {
        question: "Cosa devo portare?",
        answer:
          "Indispensabile: carta d'identità o passaporto, patente nautica (se applicabile), crema solare, cappello e asciugamani. Consigliato: cibo e bevande, occhiali da sole, calzature antiscivolo, cambio d'abiti e fotocamera/cellulare in custodia impermeabile.",
      },
      porDondeNavegar: {
        question: "Dove posso navigare?",
        answer:
          "Zona autorizzata: a nord fino a Sant Feliu de Guíxols; a sud, senza limiti. Con la Licencia de Navegación si naviga fino a 2 miglia dalla costa. Calette consigliate: Cala Brava, Cala Sant Francesc, Playa de Lloret.",
      },
      seguridad: {
        question: "Quali misure di sicurezza avete?",
        answer:
          "Giubbotti di salvataggio omologati per tutti, kit di sicurezza regolamentare, GPS e plotter sulle barche grandi, segnaletica marittima completa, contatto 24h per emergenze e revisioni giornaliere delle imbarcazioni.",
      },
      malTiempo: {
        question: "Cosa succede se c'è maltempo?",
        answer:
          "Se annulliamo noi per maltempo, scegli tu: nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro. Il criterio è oggettivo: avviso costiero ufficiale AEMET per la zona nella fascia del tuo noleggio, vento sostenuto o raffiche oltre 20 nodi, o la decisione del nostro personale per motivi di sicurezza. Con la Garanzia maltempo puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se la previsione AEMET del giorno prima indica avviso costiero o vento di 15 nodi o più, anche se noi usciremmo.",
      },
      emergencia: {
        question: "Cosa faccio in caso di emergenza?",
        answer:
          "Procedura di emergenza: 1) Mantieni la calma, 2) Chiamaci immediatamente al +34 611 500 372, 3) Troveremo la tua posizione grazie ai GPS installati sulle nostre barche. Numeri di emergenza inclusi nel briefing.",
      },
      horarios: {
        question: "Quali sono gli orari disponibili?",
        answer:
          "Orari di noleggio: Mezza mattina (09:00 - 13:00), Pomeriggio (14:00 - 18:00), Giornata intera (09:00 - 17:00), Tramonto (18:00 - 21:00). Gli orari possono variare in base alla stagione e alla disponibilità.",
      },
      llegadaPuerto: {
        question: "Quando devo arrivare al porto?",
        answer:
          "Consigliamo di arrivare 30 minuti prima dell'orario di partenza per check-in e verifica documenti, briefing di sicurezza completo, spiegazione del funzionamento, consegna del materiale e mappa, e risolvere dubbi dell'ultimo minuto.",
      },
      parking: {
        question: "C'è un parcheggio disponibile?",
        answer:
          "Opzioni di parcheggio: Parcheggio Porto 10€/noleggio (dentro il porto e davanti alla barca), Zona blu 1,5€/ora (10 min a piedi), Parcheggio gratuito (20/30 min a piedi). In alta stagione consigliamo di prenotare il posto.",
      },
      equipaje: {
        question: "Posso lasciare i bagagli al porto?",
        answer:
          "Opzioni per i bagagli: sull'imbarcazione (spazio limitato ma sicuro), deposito bagagli porto (5€/giorno per valigia), hotel/appartamento (consigliamo di lasciare i bagagli grandi). Evita di portare oggetti di valore.",
      },
      temporada: {
        question: "Quando è aperta la stagione?",
        answer:
          "Alta stagione: Giugno - Settembre. Media stagione: Aprile-Maggio e Ottobre. Chiuso: Novembre - Marzo. Il periodo migliore è maggio-giugno e settembre (meno affollato, bel tempo).",
      },
      disponibilidad: {
        question: "Come posso consultare la disponibilità?",
        answer:
          "Puoi consultare la disponibilità attraverso il nostro sito web (calendario in tempo reale), WhatsApp (risposta immediata), telefono (chiamata diretta) o email (richieste dettagliate).",
      },
      antelacion: {
        question: "Con quanto anticipo devo prenotare?",
        answer:
          "Raccomandazioni: Alta stagione minimo 1-2 settimane, weekend 3-5 giorni, giorni infrasettimanali possibile prenotazione del giorno, gruppi grandi massimo anticipo possibile. A luglio-agosto prenotare con almeno 2 settimane di anticipo.",
      },
      comidaBebida: {
        question: "Posso portare cibo e bevande a bordo?",
        answer:
          "Certamente! Puoi portare il tuo cibo, bevande e snack. Abbiamo un frigorifero a bordo. Chiediamo solo di non usare vetro per motivi di sicurezza.",
      },
      fianza: {
        question: "Cos'è la cauzione e quando viene restituita?",
        answer:
          "La cauzione è un deposito cauzionale (200-500€ a seconda della barca) che si paga al porto prima di partire e viene restituito integralmente al rientro se la barca è in buone condizioni.",
      },
      equipoSeguridad: {
        question: "Quale equipaggiamento di sicurezza include la barca?",
        answer:
          "Tutte le nostre barche includono giubbotti di salvataggio per tutti i passeggeri, kit di pronto soccorso, estintore, ancora e kit di segnalazione secondo normativa.",
      },
      descuentos: {
        question: "Ci sono sconti per gruppi o prenotazioni anticipate?",
        answer:
          "Il prezzo che vedi è quello finale: non usiamo codici sconto. Le uscite di giornata intera costano meno all'ora rispetto alla mezza giornata, e per i gruppi numerosi prepariamo un preventivo su WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "Fino a dove posso navigare da Blanes?",
        answer:
          "A nord fino a Sant Feliu de Guíxols; a sud, senza limiti. Ti consigliamo le calette di Sa Forcanera, Cala Bona e Cala Sant Francesc.",
      },
      mascotas: {
        question: "Posso portare animali domestici a bordo?",
        answer:
          "Sì, gli animali domestici sono benvenuti sulle nostre barche. Consigliamo di portare acqua fresca e un asciugamano per il tuo animale. L'animale deve indossare un giubbotto di salvataggio se disponibile.",
      },
      pesca: {
        question: "Si può pescare dalla barca?",
        answer:
          "Sì, puoi pescare dalle nostre barche. Avrai bisogno della tua licenza di pesca ricreativa. Non forniamo attrezzatura da pesca, ma puoi portare la tua.",
      },
      diferenciaLicencia: {
        question: "Qual è la differenza tra barche senza patente e con patente?",
        answer:
          "Fino al 30 settembre 2026 noleggiavamo barche senza patente fino a 15 CV e 4-5 posti. Dal 1° ottobre 2026 la legge richiede un titolo per noleggiare, quindi noleggiamo i nostri motoscafi con patente: motori da 80-115 CV, fino a 7 persone e autonomia per arrivare a Tossa de Mar, da {licBaja2h}€ (carburante non incluso). Basta la Licencia de Navegación, che si ottiene in 1 giorno senza esame.",
      },
      precioBlanesVsLloret: {
        question: "È più economico noleggiare una barca a Blanes o a Lloret de Mar?",
        answer:
          "Operiamo dal Porto di Blanes con la nostra flotta: motoscafi con patente da {licBaja2h}€ per 2 ore in bassa stagione ed escursione privata con skipper. Non dipendendo da intermediari, offriamo prezzi più competitivi rispetto ad altre località come Lloret de Mar o Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "Quale barca consigliate per un gruppo grande?",
        answer:
          "Per gruppi grandi consigliamo il Pacific Craft 625 (fino a 7 persone, con patente) o la nostra Escursione Privata con skipper (fino a 6 persone, senza patente richiesta). L'escursione con skipper è ideale se nessuno del gruppo ha la patente nautica, poiché include un capitano professionista che vi porta alle migliori calette.",
      },
      precioCostaBrava: {
        question: "Quanto costa noleggiare una barca in Costa Brava?",
        answer:
          "In Costa Brava puoi noleggiare un motoscafo con patente da {licBaja2h}€ per 2 ore a Blanes (carburante a parte), con la Licencia de Navegación o un titolo superiore. Senza patente, l'escursione privata con skipper parte da {excursionBaja2h}€. I prezzi variano in base alla durata, al tipo di barca e alla stagione. Luglio e agosto sono alta stagione con prezzi più elevati; giugno e settembre offrono il miglior rapporto qualità-prezzo.",
      },
      tossaBarco: {
        question: "Si può andare a Tossa de Mar in barca da Blanes?",
        answer:
          "Sì, Tossa de Mar è a 30-45 minuti in barca da Blanes con uno dei nostri motoscafi con patente, oppure con la nostra escursione privata con skipper. Il percorso costiero da Blanes a Tossa è spettacolare, con calette vergini e scogliere.",
      },
      excursionPatron: {
        question: "Quanto costa un'escursione in barca con skipper?",
        answer:
          "Le nostre escursioni private con skipper professionista partono da {excursionBaja2h}€ per 2 ore per un massimo di 6 persone. Lo skipper vi porta alle migliori calette, si occupa di tutta la navigazione e non serve la patente. È l'opzione perfetta per famiglie o gruppi che vogliono godersi la giornata senza preoccuparsi di nulla.",
      },
      seguroSinExperiencia: {
        question: "È sicuro noleggiare una barca senza esperienza?",
        answer:
          "Assolutamente sicuro. Prima di uscire in mare, il nostro team ti fa un briefing di 15 minuti in cui ti spiega il funzionamento della barca, le norme di navigazione e la zona autorizzata. Chi guida ha almeno la Licencia de Navegación, con prove pratiche incluse, e la zona di Blanes ha acque tranquille e protette. Se preferisci non stare al timone, esci con lo skipper.",
      },
      barcoVsExcursion: {
        question: "Cosa è meglio, noleggiare una barca o un'escursione con skipper?",
        answer:
          "Dipende da cosa cerchi. Noleggiare un motoscafo con patente (da {licBaja2h}€ per 2 ore, con il titulín) ti dà totale libertà per andare al tuo ritmo ed esplorare per conto tuo. L'escursione con skipper (da {excursionBaja2h}€/2h) è ideale se vuoi rilassarti completamente, non hai la patente o vuoi raggiungere calette più lontane come Tossa de Mar.",
      },
      mejorEpoca: {
        question: "Qual è il periodo migliore per noleggiare una barca a Blanes?",
        answer:
          "Settembre è il mese d'oro: l'acqua del mare è alla sua temperatura più calda (24-25°C), i prezzi sono di media stagione, ci sono meno turisti e le condizioni meteorologiche sono eccellenti. Anche giugno e la prima quindicina di luglio sono ottime opzioni.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    backToBlog: "Torna al Blog",
    relatedArticles: "Articoli Correlati",
    readMore: "Leggi di più",
    notFoundTitle: "Articolo non trovato",
    notFoundDescription: "L'articolo che cerchi non esiste o è stato rimosso.",
    shareArticle: "Condividi questo articolo",
    copyLink: "Copia link",
    linkCopied: "Copiato!",
    share: "Condividi",
    minRead: "min di lettura",
    previousArticle: "Articolo precedente",
    nextArticle: "Articolo successivo",
    newsletterTitle: "Guida gratuita alle calette segrete",
    newsletterSubtitle: "Ricevi la nostra guida alle migliori calette accessibili solo in barca",
    newsletterPlaceholder: "La tua email",
    newsletterButton: "Invia",
    newsletterSuccess: "Guida inviata! Controlla la tua email.",
    newsletterError: "Errore nell'invio. Riprova.",
    tableOfContents: "Indice",
    ctaTitle: "Pronto per la tua avventura?",
    ctaSubtitle: "Noleggia un motoscafo con il titulín o esci con lo skipper dal Porto di Blanes",
    ctaBookNow: "Prenota ora",
    ctaWhatsApp: "Chiedi su WhatsApp",
    relatedDestinationsTitle: "Destinazioni correlate",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Porto base. Motoscafi con patente ed escursione con skipper.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Calette e spiagge a 25 min in barca da Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Vila Vella medievale e le migliori calette della Costa Brava.",
  },
  legalPages: {
    legalDisclaimer:
      "Questo testo è disponibile in diverse lingue. In caso di discrepanza o ambiguità nella traduzione, la versione in castigliano (spagnolo) prevale a tutti gli effetti giuridici.",
    privacy: {
      heroTitle: "Informativa sulla Privacy",
      lastUpdated: "Ultimo aggiornamento: dicembre 2026",
      sections: [
        {
          title: "1. Titolare del trattamento",
          body: "Identità: DAMAR COSTA BRAVA S.L. (marchio commerciale Costa Brava Rent a Boat)\nCodice fiscale (CIF): B22566327\nDomicilio: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spagna\nTelefono: +34 611 500 372\nEmail di contatto: info@costabravarentaboat.com",
        },
        {
          title: "2. Dati personali che raccogliamo",
          body: "Dati che ci fornisci:\n- Prenotazione o richiesta: nome e cognome, telefono, indirizzo email, lingua, data e ora, imbarcazione, numero di persone ed extra.\n- Se richiedi una barca dal tuo account di Escola Nàutica Blanes, che appartiene alla stessa società, gli stessi dati, la patente nautica che indichi e il tuo codice sconto ci arrivano da lì.\n- Negozio e carte regalo: nome, indirizzo email, telefono e, se scegli la consegna a domicilio, l'indirizzo di consegna. I dati della carta li tratta direttamente Stripe; noi non li vediamo né li conserviamo.\n- Guida gratuita e newsletter: il tuo indirizzo email e la lingua.\n- Insieme alla tua richiesta di prenotazione conserviamo l'origine della visita (la campagna o il sito che ti ha portato da noi).\n- In porto, per firmare il contratto: documento d'identità e patente nautica del comandante.\n\nDati raccolti durante la navigazione:\n- Cookie tecnici e di preferenza (lingua, la tua scelta sui cookie).\n- Solo se accetti i cookie: dati di navigazione (indirizzo IP, browser, pagine visitate) e identificatori dei cookie di Google Analytics, Google Ads e Meta.\n\nNon raccogliamo dati di categorie particolari (salute, origine razziale, opinioni politiche, ecc.) né dati di minori di 14 anni.",
        },
        {
          title: "3. Finalità del trattamento e base giuridica",
          body: "Trattiamo i tuoi dati con le seguenti finalità e basi giuridiche (GDPR):\n\n- Gestione e conferma delle prenotazioni di imbarcazioni: Art. 6.1.b, esecuzione di un contratto o di misure precontrattuali su tua richiesta\n- Invio di promemoria e comunicazioni relative alla prenotazione: Art. 6.1.b, esecuzione di un contratto\n- Vendita e consegna dei prodotti del negozio e delle carte regalo: Art. 6.1.b, esecuzione di un contratto\n- Assistenza clienti e risoluzione di problemi: Art. 6.1.b e 6.1.f, esecuzione di contratto / legittimo interesse\n- Invio della guida gratuita e di email occasionali con novità e offerte: Art. 6.1.a, consenso al momento dell'iscrizione (puoi annullare l'iscrizione da qualsiasi email)\n- Analisi statistica del traffico web (Google Analytics): Art. 6.1.a, consenso (banner dei cookie)\n- Misurazione dell'efficacia dei nostri annunci (Google Ads e Meta): Art. 6.1.a, consenso (banner dei cookie). Solo se lo hai prestato, quando invii una richiesta di prenotazione comunichiamo a Meta la tua email e il tuo telefono cifrati con hash (SHA-256), il tuo IP e il tuo browser per sapere quale annuncio l'ha generata\n- Adempimento di obblighi legali e fiscali: Art. 6.1.c, obbligo legale\n\nNon prendiamo decisioni automatizzate con effetti giuridici nei tuoi confronti né elaboriamo profili a partire dai tuoi dati di prenotazione.\n\nPromozione ADIOSPEDRO: se ti registri nella pagina della promozione trattiamo nome, email, cellulare e utente Instagram per generare il tuo codice, gestire la promozione e verificare che i dati siano reali quando riscatterai lo sconto (art. 6.1.b). Se spunti la casella corrispondente, anche per inviarti novità e offerte (art. 6.1.a). Se accetti le novità, le email vengono inviate tramite Resend (USA), responsabile del trattamento. Conservazione: fino a 12 mesi dopo la fine della promozione; le novità, fino alla cancellazione.",
        },
        {
          title: "4. Tempi di conservazione",
          body: "- Dati di prenotazione, ordini del negozio e carte regalo: 5 anni dalla data del servizio o dell'acquisto (RD 1619/2012, Legge 58/2003 Tributaria Generale).\n- Comunicazioni via WhatsApp/email: 1 anno dall'ultima comunicazione, salvo reclamo in corso.\n- Newsletter: fino all'annullamento dell'iscrizione.\n- Dati di analisi web (Google Analytics): 14 mesi.\n- Cookie: la durata di ciascuno è indicata nella Politica dei Cookie.",
        },
        {
          title: "5. Destinatari e trasferimenti internazionali",
          body: "Per prestare il servizio, i tuoi dati sono trattati per nostro conto dai seguenti fornitori (responsabili del trattamento):\n\n- Neon Inc. (USA): database in cui vengono conservate prenotazioni, ordini e iscrizioni. Trasferimento basato sulle Clausole Contrattuali Standard della Commissione Europea.\n- Hetzner Online GmbH (Germania): hosting del server web, in data center dell'UE.\n- Resend (Resend, Inc., USA): invio di email di conferma, promemoria e newsletter. Trasferimento basato sulle Clausole Contrattuali Standard della Commissione europea.\n- Twilio Inc. (USA): avvisi interni via WhatsApp al team quando arriva una prenotazione. Trasferimento basato sul Quadro sulla privacy dei dati UE-USA e sulle Clausole Contrattuali Standard.\n- Stripe Payments Europe Ltd. (Irlanda): pagamento con carta degli ordini del negozio e delle carte regalo. Stripe agisce come responsabile per elaborare il pagamento e come titolare autonomo per i propri obblighi legali (prevenzione delle frodi e normativa finanziaria).\n\nSolo se accetti i cookie:\n- Google LLC (USA): Google Analytics, Google Tag Manager e Google Ads. Trasferimento basato sul Quadro sulla privacy dei dati UE-USA.\n- Meta Platforms Ireland Ltd. (Irlanda): Pixel di Meta e API Conversioni, per misurare i nostri annunci su Facebook e Instagram. Meta può trasferire dati negli USA sulla base del Quadro sulla privacy dei dati UE-USA.\n\nAltri destinatari:\n- WhatsApp (Meta Platforms Ireland Ltd.): canale di comunicazione per la gestione delle prenotazioni, solo se ci scrivi su WhatsApp. Tali comunicazioni sono soggette anche all'informativa sulla privacy di WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): se scegli di ritirare un ordine del negozio presso il suo esercizio, le comunichiamo il tuo nome e il numero d'ordine per consegnartelo.\n- Corriere: se scegli la consegna a domicilio, il tuo nome, indirizzo e telefono per la consegna.\n- Pubbliche amministrazioni e tribunali, quando lo richieda la legge.\n\nNon vendiamo né cediamo i tuoi dati a terzi a scopo commerciale.",
        },
        {
          title: "6. I tuoi diritti",
          body: "Ai sensi degli articoli da 15 a 22 del GDPR e della LOPD-GDD, hai diritto a:\n\n- Accesso: ottenere conferma che trattiamo i tuoi dati e, in tal caso, una copia.\n- Rettifica: richiedere la correzione di dati inesatti.\n- Cancellazione (diritto all'oblio): chiedere l'eliminazione dei tuoi dati quando non sono più necessari per le finalità per cui sono stati raccolti, salvo obbligo legale di conservazione.\n- Opposizione: opporti al trattamento basato sul legittimo interesse.\n- Limitazione del trattamento: chiedere di sospendere il trattamento mentre si risolve un reclamo.\n- Portabilità: ricevere i tuoi dati in un formato strutturato e leggibile da dispositivo automatico.\n- Revoca del consenso: puoi revocare in qualsiasi momento il consenso prestato senza pregiudicare la liceità del trattamento precedente. Quello dei cookie, da «Impostazioni cookie» nel piè di pagina; quello della newsletter, dal link di annullamento dell'iscrizione presente in ogni email.\n\nCome esercitare i tuoi diritti: invia un'email a info@costabravarentaboat.com indicando il diritto che desideri esercitare, dall'indirizzo email con cui hai effettuato la prenotazione o l'iscrizione. Ti chiederemo un documento d'identità solo se abbiamo dubbi ragionevoli sulla tua identità (art. 12.6 GDPR). Risponderemo entro un massimo di 1 mese.\n\nSe ritieni che il trattamento non sia conforme al GDPR, hai il diritto di presentare un reclamo all'Agenzia Spagnola per la Protezione dei Dati (AEPD): www.aepd.es",
        },
        {
          title: "7. Misure di sicurezza",
          body: "Applichiamo misure tecniche e organizzative adeguate per proteggere i tuoi dati da accessi non autorizzati, perdita o distruzione accidentale, conformemente all'art. 32 GDPR:\n- Trasmissione cifrata tramite HTTPS (TLS 1.2+)\n- Accesso limitato ai dati tramite autenticazione\n- Header di sicurezza HTTP (Content-Security-Policy, X-Frame-Options, ecc.)\n- Limitazione della velocità delle richieste (rate limiting) per prevenire attacchi",
        },
        {
          title: "8. Cookie",
          body: "Per informazioni dettagliate sui cookie che utilizziamo, consulta la nostra Informativa sui Cookie.",
        },
        {
          title: "9. Lista d'attesa di Escola Nàutica Blanes",
          body: "Se ti iscrivi alla lista d'attesa di Escola Nàutica Blanes, questa sezione spiega cosa facciamo con i tuoi dati. È lo stesso testo che vedi accanto al modulo.\n\n- Dati: nome e cognome, indirizzo e-mail, telefono (facoltativo), lingua, codice di chi ti invita (facoltativo) e origine della visita (la campagna o il sito che ti ha portato da noi).\n- Titolare del trattamento: DAMAR COSTA BRAVA S.L., proprietaria di Costa Brava Rent a Boat e di Escola Nàutica Blanes.\n- Finalità: Avvisarti per e-mail quando la scuola avrà la prima convocazione e darti il tuo codice d'invito; se ci dai il telefono, anche verificare il tuo sconto cliente. Nessuna pubblicità di terzi e nessuna vendita di dati.\n- Base giuridica: Il tuo consenso (art. 6.1.a del GDPR), che dai spuntando la casella. Conserviamo la data e l'ora in cui l'hai dato. Puoi revocarlo quando vuoi e ciò non pregiudica il trattamento precedente.\n- Conservazione: Fino a quando ti avviseremo dell'apertura e deciderai se ti interessa, o fino a quando chiederai di cancellarli. Se il progetto della scuola non va avanti, vengono cancellati comunque.\n- Destinatari: Nessun altro, salvo i fornitori tecnici necessari al funzionamento del sito (hosting del server e del database), che agiscono come responsabili del trattamento. La lista d'attesa è conservata nel sistema proprio della scuola. A Google Analytics arriva solo che qualcuno si è iscritto, senza nome, e-mail né telefono.\n- I tuoi diritti: Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità, e opporti al trattamento. Scrivi a {schoolEmail} e ce ne occupiamo. Se hai un account, vedi e cancelli i dati da solo. Se ritieni che non abbiamo gestito bene la richiesta, puoi presentare reclamo all'Agenzia spagnola per la protezione dei dati (aepd.es).",
        },
        {
          title: "10. Lista d'attesa del Boat Club",
          body: "Se ti iscrivi alla lista d'attesa del Boat Club, questa sezione spiega cosa facciamo con i tuoi dati.\n\n- Dati: nome e cognome, telefono, indirizzo e-mail (facoltativo), lingua, se hai la licenza di navigazione di base, il piano che ti interessa e origine della visita (la campagna o il sito che ti ha portato da noi).\n- Titolare del trattamento: DAMAR COSTA BRAVA S.L., proprietaria di Costa Brava Rent a Boat e del Boat Club.\n- Finalità: Avvisarti quando apriremo i posti e spiegarti i piani. Nessuna pubblicità di terzi e nessuna vendita di dati.\n- Base giuridica: Il tuo consenso (art. 6.1.a del GDPR), che dai inviando il modulo. Puoi revocarlo quando vuoi e ciò non pregiudica il trattamento precedente.\n- Conservazione: Fino a quando apriremo i posti e deciderai se ti interessa, o fino a quando chiederai di cancellarli.\n- Destinatari: Nessun altro, salvo i fornitori tecnici necessari al funzionamento del sito (hosting del server e del database), che agiscono come responsabili del trattamento.\n- Misurazione: Contiamo in Google Analytics che qualcuno si è iscritto, senza nome, e-mail né telefono. Se accetti i cookie di marketing, lo comunichiamo anche a Meta con la tua e-mail e il tuo telefono cifrati, per misurare i nostri annunci.\n- I tuoi diritti: Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità, e opporti al trattamento. Scrivi a costabravarentaboat@gmail.com e ce ne occupiamo. Se ritieni che non abbiamo gestito bene la richiesta, puoi presentare reclamo all'Agenzia spagnola per la protezione dei dati (aepd.es).",
        },
        {
          title: "11. Richieste da assistenti IA",
          body: "Offriamo un connettore in sola lettura perché assistenti IA come Claude o ChatGPT possano consultare le nostre barche, i prezzi e la disponibilità, se scegli di usarlo.\n\n- Cosa riceviamo: i dati di ogni richiesta (per esempio la barca, la data o le parole cercate), l'indirizzo IP e l'identificativo del servizio dell'assistente. Non riceviamo la tua conversazione, e il connettore non chiede mai il tuo nome, la tua email o il tuo telefono.\n- Finalità e base giuridica: Rispondere alla richiesta e proteggere il servizio dagli abusi. Legittimo interesse (art. 6.1.f del GDPR).\n- Conservazione: Non conserviamo le richieste. L'indirizzo IP viene usato solo per un momento, per limitare il numero di richieste. Se una richiesta non va a buon fine, può restare una registrazione tecnica dell'errore per poterlo correggere.\n- Destinatari: Nessun altro, salvo i fornitori tecnici che ospitano il servizio.\n- Prenotazioni: Il connettore non prenota. Se apri il link e invii il modulo di richiesta, si applicano le sezioni da 2 a 5, e registriamo da quale assistente sei arrivato.\n- L'assistente: La tua conversazione è trattata dal fornitore dell'assistente secondo la propria informativa sulla privacy.",
        },
        {
          title: "12. Modifiche a questa informativa",
          body: "Possiamo aggiornare questa informativa sulla privacy per riflettere modifiche legislative o ai nostri servizi. Ti informeremo delle modifiche rilevanti tramite un avviso sul sito web. La data dell'ultimo aggiornamento apparirà sempre all'inizio di questo documento.",
        },
      ],
    },
    cookies: {
      heroTitle: "Informativa sui Cookie",
      lastUpdated: "Ultimo aggiornamento: novembre 2026",
      sections: [
        {
          title: "1. Cosa sono i cookie",
          body: "Un cookie è un piccolo file che un sito web salva nel tuo browser per ricordare informazioni sulla tua visita. Questa politica spiega, ai sensi dell'articolo 22.2 della Ley 34/2002 (LSSI-CE), quali cookie e tecnologie simili (come la memoria locale del browser) utilizza costabravarentaboat.com, a che scopo e per quanto tempo.",
        },
        {
          title: "2. Cookie tecnici e di preferenza (sempre attivi)",
          body: "Sono necessari per il funzionamento del sito o per ricordare ciò che hai scelto. Non richiedono consenso.\n\n- cookieConsent (proprio, cookie e memoria locale): salva la tua scelta nel banner dei cookie. Durata: 1 anno.\n- costa-brava-language (proprio, cookie e memoria locale): lingua scelta. Durata: 1 anno.\n- theme (proprio, memoria locale): modalità chiara o scura. Persistente finché non cancelli i dati del browser.\n- cbrb_lastVisit (proprio, memoria locale): data della tua ultima visita, per mostrarti il messaggio di bentornato. Persistente finché non cancelli i dati del browser.\n- Cookie di sessione del processo di prenotazione e del carrello del negozio (propri): vengono eliminati alla chiusura del browser.\n- Cookie di Stripe (di terze parti, solo nella pagina di pagamento): prevenzione delle frodi nel pagamento.",
        },
        {
          title: "3. Memoria di sessione propria per misurare le campagne",
          body: "Dati salvati solo nel tuo browser per la durata della visita ed eliminati alla sua chiusura. Non vengono condivisi con terzi.\n\n- cb_attribution e cbrab_utm (propri, memoria di sessione): origine della visita (parametri utm della campagna che ti ha portato da noi). Se invii una richiesta di prenotazione, vengono salvati insieme a essa per sapere quale campagna funziona.\n- ab_session_id (proprio, memoria di sessione): identificatore casuale per mostrare in modo coerente la stessa versione della pagina nei test A/B.",
        },
        {
          title: "4. Cookie di analisi (solo con il tuo consenso)",
          body: "Ci permettono di contare le visite e capire quali pagine funzionano meglio. Vengono installati solo se clicchi su «Accetta tutti»; fino ad allora non viene caricato alcuno script di Google.\n\n- _ga (Google Analytics, Google LLC): distingue gli utenti unici. Durata: 2 anni.\n- _ga_<ID> (Google Analytics, Google LLC): mantiene lo stato della sessione. Durata: 2 anni.",
        },
        {
          title: "5. Cookie pubblicitari (solo con il tuo consenso)",
          body: "Servono a misurare quali annunci di Google, Facebook e Instagram portano prenotazioni. Vengono installati solo se clicchi su «Accetta tutti».\n\n- _gcl_au e _gcl_aw (Google Ads, Google LLC): attribuiscono visite e prenotazioni a un annuncio di Google. Durata: 90 giorni.\n- _fbp (Meta Platforms Ireland Ltd.): identifica il browser per misurare gli annunci di Meta. Durata: 90 giorni.\n- _fbc (Meta Platforms Ireland Ltd.): salva il clic su un annuncio di Meta. Durata: 90 giorni.\n- _msclkid (Microsoft Advertising, proprio): salva il clic su un annuncio di Bing. Durata: 90 giorni.\n\nCon il tuo consenso utilizziamo anche l'API Conversioni di Meta, descritta nella Privacy Policy.",
        },
        {
          title: "6. Come accettare, rifiutare o revocare il consenso",
          body: "Alla prima visita vedrai un banner con due opzioni di pari evidenza: «Accetta tutti» e «Solo essenziali». Se scegli «Solo essenziali», vengono usati solo i cookie tecnici della sezione 2 e la memoria di sessione della sezione 3.\n\nPuoi cambiare idea in qualsiasi momento dal link «Impostazioni cookie» nel piè di pagina: il banner ricompare e, se revochi il consenso, eliminiamo i cookie di analisi e pubblicitari e ricarichiamo la pagina.\n\nPuoi anche bloccare o eliminare i cookie dalle impostazioni del tuo browser (Chrome, Firefox, Safari o Edge). Se blocchi quelli tecnici, parte del sito potrebbe non funzionare più.",
        },
        {
          title: "7. Trasferimenti internazionali",
          body: "Google e Meta possono trattare dati negli Stati Uniti. Tali trasferimenti sono basati sul Quadro sulla privacy dei dati UE-USA. Maggiori informazioni nella Privacy Policy.",
        },
        {
          title: "8. Contatto",
          body: "Se hai dubbi su questa politica, scrivici a info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "Il contratto di noleggio è redatto in spagnolo, che è la versione che prevale. Puoi leggere le clausole equivalenti tradotte nella tua lingua nei {termsLink}.",
      langNoticeLink: "Termini e Condizioni",
    },

    terms: {
      heroTitle: "Termini e Condizioni",
      lastUpdated: "Ultimo aggiornamento: novembre 2026",
      sections: [
        {
          title: "1. Identificazione del titolare",
          body: "Ragione sociale: DAMAR COSTA BRAVA S.L. (che opera con il marchio commerciale Costa Brava Rent a Boat)\nCodice fiscale (CIF): B22566327\nSede legale: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spagna\nTelefono di contatto: +34 611 500 372\nPosta elettronica: info@costabravarentaboat.com\nAttività: noleggio di imbarcazioni da diporto (con patente nautica o con skipper) e di moto d'acqua nel Porto di Blanes, Costa Brava.",
        },
        {
          title: "2. Oggetto",
          body: "Le presenti Condizioni Generali regolano il rapporto contrattuale tra Costa Brava Rent a Boat (di seguito, il prestatore) e qualsiasi persona che utilizzi il sito web costabravarentaboat.com o prenoti i servizi di noleggio imbarcazioni (di seguito, il cliente).\n\nL'utilizzo del sito web e la formalizzazione di una prenotazione implicano l'accettazione piena e senza riserve delle presenti condizioni.",
        },
        {
          title: "3. Processo di prenotazione",
          body: "Il sito raccoglie richieste di prenotazione. Il cliente compila un modulo con data, imbarcazione, durata e dati di contatto. Il prestatore conferma manualmente la disponibilità e invia un messaggio di conferma via WhatsApp o posta elettronica.\n\nNel noleggio di imbarcazioni il pagamento avviene di persona nel Porto di Blanes, al momento dell'imbarco: il sito non addebita automaticamente l'importo del noleggio. I prodotti del negozio e le carte regalo si pagano invece online con carta al momento dell'acquisto, secondo le sezioni da 13 a 17.\n\nLa prenotazione è definitiva solo dopo la conferma esplicita del prestatore.\n\nDiritto di recesso: il noleggio di un'imbarcazione o di una moto d'acqua per una data specifica è un servizio relativo al tempo libero e, ai sensi dell'articolo 103.l del Regio Decreto Legislativo spagnolo 1/2007, non è soggetto al diritto di recesso di 14 giorni. Modifiche e cancellazioni sono regolate dalla sezione 7.",
        },
        {
          title: "4. Requisiti per il noleggiante",
          body: "- Il comandante deve essere maggiorenne e presentare documento d'identità o passaporto in corso di validità.\n- Il comandante deve presentare la patente nautica originale (Licencia de Navegación, PER, PNB, Capitano di Yacht o equivalente europeo). Dal 1° ottobre 2026 (RD 1188/2025) non si noleggiano imbarcazioni senza patente; nell'escursione con skipper professionista il cliente non ha bisogno di patente.\n- I minori devono essere accompagnati da un adulto responsabile e indossare giubbotto di salvataggio obbligatorio durante la navigazione.",
        },
        {
          title: "5. Deposito cauzionale e condizioni di pagamento",
          body: "Prima di salpare si versa una cauzione (500 € per le imbarcazioni con patente), restituita integralmente al rientro se l'imbarcazione viene riconsegnata nelle stesse condizioni in cui è stata ricevuta. L'importo vigente è sempre quello indicato al momento della prenotazione e nel contratto firmato in porto.\n\nIl cliente può sottoscrivere volontariamente la Cauzione ridotta, che abbassa l'importo trattenuto a fronte di un prezzo fisso. È una garanzia commerciale propria e non un contratto di assicurazione; il suo prezzo non è rimborsabile.\n\nIn caso di danni, perdita di materiale o mancato rispetto della zona di navigazione autorizzata, il prestatore potrà trattenere in tutto o in parte la cauzione per coprire i costi.",
        },
        {
          title: "6. Zona di navigazione e durata",
          body: "Zona autorizzata: a nord fino al porto di Sant Feliu de Guíxols e, in ogni caso, entro due miglia dalla costa e nei limiti della patente del comandante. Navigare al di fuori di questa zona lascia l'uscita senza copertura assicurativa.\n\nLa velocità massima nei porti e nei canali segnalati delle spiagge è di 3 nodi. Occorre rispettare la zona dei bagnanti, ancorare fuori dalle boe gialle, navigare a più di 200 m da spiagge e scogliere e mantenere 100 m di distanza dalle boe dei subacquei.\n\nLe imbarcazioni dovranno rientrare nel Porto di Blanes prima del termine della fascia oraria prenotata. Se il check-out avviene oltre l'orario stabilito senza preavviso, verrà addebitata, per ogni frazione di 30 minuti di ritardo, la tariffa oraria vigente dell'imbarcazione maggiorata del 50 % (per le imbarcazioni senza prezzo di 1 ora, la tariffa oraria è la metà del prezzo di 2 ore della stagione).",
        },
        {
          title: "7. Politica di cancellazione",
          body: "- Cambio data gratuito fino a 7 giorni prima dell'uscita, soggetto a disponibilità dell'imbarcazione.\n- Sospensione per maltempo decisa dall'azienda: il cliente sceglie tra una nuova data senza costi, un buono per l'importo versato valido 12 mesi o il rimborso integrale in denaro delle somme versate.\n- Criterio oggettivo di sospensione: avviso costiero ufficiale AEMET per la zona di navigazione nella fascia oraria del noleggio, vento sostenuto o raffiche superiori a venti nodi, o la decisione del personale dell'azienda per motivi di sicurezza.\n- Garanzia maltempo sottoscritta: il cliente può annullare di sua iniziativa, fino all'orario di partenza, con rimborso integrale delle somme versate per il noleggio (escluso l'importo della garanzia stessa, che non è rimborsabile) quando la previsione AEMET pubblicata il giorno precedente per la zona e la fascia del noleggio indica avviso costiero o vento sostenuto o raffiche di quindici nodi o più, anche se l'azienda ritiene possibile l'uscita.\n- Se l'uscita non può svolgersi per causa imputabile all'azienda (guasto o altro), le somme versate vengono restituite.\n- Al di fuori dei casi precedenti, l'annullamento da parte del cliente o la mancata presentazione non dà diritto al rimborso delle prenotazioni confermate con caparra.\n\nLa Garanzia maltempo e la Cauzione ridotta sono garanzie commerciali proprie di Costa Brava Rent a Boat e non costituiscono un contratto di assicurazione. La decisione sulla sospensione per condizioni meteorologiche spetta al prestatore ed è presa con criteri di sicurezza, fermo restando il diritto del cliente che ha sottoscritto la Garanzia maltempo. Comunicazione per iscritto a info@costabravarentaboat.com o WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Obblighi del cliente",
          body: "Il cliente si impegna a:\n- Utilizzare l'imbarcazione conformemente alle istruzioni ricevute nel briefing di sicurezza.\n- Non superare la capacità massima autorizzata per ciascuna imbarcazione.\n- Non svolgere attività vietate (pesca illegale, accesso a riserve marine protette, consumo di sostanze durante la navigazione, ecc.).\n- Notificare immediatamente al prestatore qualsiasi incidente, avaria o incidente.\n- Rispettare la normativa della Capitaneria Marittima di Girona e la segnaletica marittima.",
        },
        {
          title: "9. Responsabilità e assicurazione",
          body: "Tutte le imbarcazioni dispongono dell'assicurazione di Responsabilità Civile obbligatoria per le unità da diporto (RD 607/1999), integrata da una Responsabilità Civile volontaria, che risponde dei danni causati a terzi. Dispongono inoltre di una copertura infortuni per gli occupanti, con assistenza medica e indennizzo per decesso o invalidità secondo i capitali della polizza di ogni imbarcazione. La copertura si applica durante la navigazione nella zona autorizzata e fino al numero di posti omologato di ogni imbarcazione: superarlo lascia l'intera uscita senza copertura.\n\nSono escluse le attività che comportano il traino di attrezzi (banane, ciambelle gonfiabili, sci e simili), delle quali risponde il conduttore. Non sono coperti nemmeno i danni derivanti da uso negligente, stato di ebbrezza, navigazione fuori dalla zona consentita, condizioni meteorologiche avverse ignorate dopo l'avviso, o mancato rispetto delle istruzioni di sicurezza.\n\nPrima di salpare il cliente viene informato dell'esatta portata della polizza; ogni danno che ecceda la copertura o la cauzione è a carico del conduttore.",
        },
        {
          title: "10. Proprietà intellettuale",
          body: "Tutti i contenuti del sito web (testi, immagini, loghi, marchi, design) sono di proprietà di Costa Brava Rent a Boat o di terzi con licenza. È vietata la loro riproduzione, distribuzione o modifica senza espressa autorizzazione scritta.",
        },
        {
          title: "11. Legislazione applicabile e giurisdizione",
          body: "Le presenti condizioni sono rette dalla legge spagnola. Per qualsiasi controversia sono competenti i Tribunali di Blanes, fatto salvo il foro spettante per legge al cliente consumatore, al quale in nessun caso rinuncia.\n\nSono a disposizione del cliente consumatore i moduli ufficiali di reclamo; può inoltre rivolgersi ai servizi pubblici per i consumatori (Agència Catalana del Consum).",
        },
        {
          title: "12. Modifiche",
          body: "Costa Brava Rent a Boat si riserva il diritto di modificare queste condizioni in qualsiasi momento, pubblicando la nuova versione sul sito web. La versione applicabile è quella vigente al momento della prenotazione.",
        },
        {
          title: "13. Negozio online: identificazione del venditore",
          body: "Le sezioni da 13 a 16 disciplinano esclusivamente l'acquisto dei prodotti fisici della sezione Negozio di questo sito web (le carte regalo e le attività di moto d'acqua sono rette dalle sezioni 17 e 18) (collezione Costa Brava Culture, in collaborazione con Laura Cabanas). Il venditore di questi prodotti è DAMAR COSTA BRAVA S.L., codice fiscale (CIF) B22566327, con domicilio ai fini delle notifiche presso Carrer Esplanada del Port, 17300 Blanes, Girona, Spagna, telefono +34 611 500 372 e email info@costabravarentaboat.com (di seguito, il venditore). Le sezioni da 1 a 12 riguardano il servizio di noleggio imbarcazioni e non si applicano agli acquisti del negozio.",
        },
        {
          title: "14. Negozio online: prezzi, pagamento e consegna",
          body: "Tutti i prezzi del negozio sono indicati in euro, IVA inclusa. Il pagamento avviene in anticipo tramite il gateway di pagamento sicuro Stripe; il venditore non accede ai dati della carta né li conserva.\n\nOpzioni di consegna:\n- Ritiro gratuito al Porto di Blanes, concordando l'orario via WhatsApp.\n- Ritiro gratuito presso il negozio di Laura Cabanas, Carrer del Carme 5, Lloret de Mar.\n- Consegna a domicilio nella Spagna peninsulare per 4,95 EUR, con consegna stimata da 3 a 7 giorni lavorativi dalla conferma del pagamento.\n\nSe dopo il pagamento un prodotto non fosse disponibile, il venditore lo comunicherà al cliente il prima possibile e rimborserà l'importo corrispondente.",
        },
        {
          title: "15. Negozio online: diritto di recesso",
          body: "Il cliente ha il diritto di recedere dall'acquisto, senza indicarne il motivo, entro 14 giorni di calendario dal ricevimento o dal ritiro del prodotto. Per esercitarlo è sufficiente una dichiarazione inequivocabile entro tale termine, via email a info@costabravarentaboat.com o via WhatsApp al +34 611 500 372, indicando il numero dell'ordine. Si può utilizzare questo modello, anche se non è obbligatorio: comunico di recedere dal mio contratto di vendita del seguente prodotto [prodotto], ordinato il [data] e ricevuto il [data]; nome, indirizzo e data.\n\nIl prodotto deve essere restituito non utilizzato e nel suo stato originale entro un massimo di 14 giorni di calendario dalla comunicazione, consegnandolo in uno dei due punti di ritiro o spedendolo all'indirizzo indicato dal venditore; i costi diretti della restituzione per spedizione sono a carico del cliente. Il venditore rimborserà tutti i pagamenti ricevuti, comprese le eventuali spese di consegna iniziali, entro 14 giorni di calendario dalla comunicazione del recesso e con lo stesso mezzo di pagamento dell'acquisto; il rimborso può essere trattenuto fino al ricevimento del prodotto o di una prova della sua restituzione.",
        },
        {
          title: "16. Negozio online: garanzia legale e reclami",
          body: "Tutti i prodotti del negozio godono della garanzia legale di conformità di 3 anni dalla consegna, ai sensi del Regio Decreto Legislativo spagnolo 1/2007. Se il prodotto presenta un difetto di conformità (difetto di fabbricazione, danno nel trasporto o altra discrepanza rispetto a quanto acquistato), il cliente può esigerne la riparazione o la sostituzione senza alcun costo e, se non fossero possibili o risultassero sproporzionate, la riduzione del prezzo o la risoluzione dell'acquisto; in questi casi le spese di restituzione sono a carico del venditore.\n\nPer qualsiasi reclamo relativo al negozio, il cliente può rivolgersi al venditore attraverso i canali indicati nella sezione 13. Sono disponibili moduli di reclamo per i consumatori.",
        },
        {
          title: "17. Carte regalo",
          body: "Le carte regalo si acquistano online con carta bancaria e vengono consegnate via posta elettronica con un codice univoco. Sono valide per 12 mesi dall'emissione, utilizzabili per qualsiasi servizio di noleggio soggetto a disponibilità, e non sono frazionabili su più prenotazioni né convertibili in denaro.\n\nPuoi recedere dall'acquisto di una carta regalo entro 14 giorni di calendario dall'acquisto, senza indicarne il motivo, purché il codice non sia stato utilizzato: basta scrivere a info@costabravarentaboat.com o su WhatsApp al +34 611 500 372, e ti rimborseremo l'importo con lo stesso mezzo di pagamento entro un massimo di 14 giorni. Se la carta non viene utilizzata entro il periodo di validità, l'importo non viene rimborsato.",
        },
        {
          title: "18. Moto d'acqua e altre attività nautiche",
          body: "Le moto d'acqua e l'eFoil offerti su questo sito funzionano su richiesta: il sito raccoglie la richiesta e il servizio viene confermato, contrattato e pagato direttamente al punto di partenza. Non richiedono patente nautica e si svolgono sempre in circuito delimitato o in escursione accompagnata da una guida.\n\nIl partecipante deve avere più di 18 anni (o essere minorenne accompagnato da un adulto responsabile nelle modalità che lo consentono), seguire in ogni momento le istruzioni della guida e indossare il giubbotto salvagente per tutta la durata dell'attività. Le condizioni economiche concrete, l'eventuale cauzione e la politica di cancellazione applicabili a queste attività sono quelle comunicate al cliente al momento della conferma della richiesta.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Note Legali",
      lastUpdated: "Ultimo aggiornamento: novembre 2026",
      identificationTitle: "1. Dati identificativi del titolare",
      labels: {
        legalName: "Ragione sociale",
        taxId: "Codice fiscale (CIF)",
        registry: "Dati di iscrizione",
        address: "Sede legale",
        phone: "Telefono",
        email: "Posta elettronica",
        activity: "Attività",
      },
      activityValue: "Noleggio di imbarcazioni da diporto (con patente nautica o con skipper) e di moto d'acqua nel Porto di Blanes (Girona), e vendita di prodotti della collezione propria e di carte regalo tramite il negozio online.",
      sections: [
        {
          title: "2. Oggetto e ambito di applicazione",
          body: "Le presenti note legali raccolgono le informazioni che l'articolo 10 della legge spagnola 34/2002 sui servizi della società dell'informazione e sul commercio elettronico (LSSI-CE) impone di mettere a disposizione degli utenti del sito costabravarentaboat.com.\n\nL'accesso al sito attribuisce la qualifica di utente e comporta l'accettazione delle condizioni qui riportate. Le condizioni contrattuali del noleggio e del negozio sono dettagliate nei Termini e Condizioni e nelle Condizioni Generali di Noleggio, che prevalgono sulle presenti note per quanto attiene alla contrattazione.",
        },
        {
          title: "3. Proprietà intellettuale e industriale",
          body: "I contenuti di questo sito (testi, fotografie, illustrazioni, loghi, marchi, design e codice) sono di titolarità del prestatore o di terzi che ne hanno autorizzato l'uso. Ne sono vietate la riproduzione, la distribuzione, la comunicazione al pubblico o la trasformazione senza autorizzazione espressa e scritta.\n\nI marchi e i nomi commerciali di terzi che possono comparire sul sito appartengono ai rispettivi titolari e la loro menzione non implica sponsorizzazione né raccomandazione.",
        },
        {
          title: "4. Responsabilità e collegamenti a terzi",
          body: "Il prestatore non risponde dell'uso che gli utenti facciano dei contenuti del sito né dei danni derivanti da interruzioni del servizio estranee al suo controllo.\n\nIl sito può contenere collegamenti a siti di terzi (ad esempio imprese collaboratrici o gateway di pagamento). Il prestatore non ne controlla i contenuti e non si assume alcuna responsabilità al riguardo; il collegamento non implica rapporto, approvazione né supervisione.",
        },
        {
          title: "5. Legge applicabile e risoluzione delle controversie",
          body: "Le presenti note legali sono rette dalla legge spagnola. Per qualsiasi controversia sono competenti i Tribunali di Blanes, fatto salvo il foro spettante per legge al cliente consumatore.\n\nSono a disposizione del cliente i moduli ufficiali di reclamo; può inoltre rivolgersi ai servizi pubblici per i consumatori (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Dichiarazione di Accessibilità",
      lastUpdated: "Conforme al Regio Decreto 1112/2018, del 7 settembre",
      sections: [
        {
          title: "Impegno per l'accessibilità",
          body: "Costa Brava Rent a Boat si impegna a rendere accessibile il proprio sito web costabravarentaboat.com in conformità con il Regio Decreto 1112/2018, del 7 settembre, sull'accessibilità dei siti web e delle applicazioni per dispositivi mobili del settore pubblico, e tenendo conto delle Linee Guida per l'Accessibilità dei Contenuti Web (WCAG) 2.1, livello AA.\n\nSebbene questo sito sia di carattere privato e non sia soggetto in modo rigoroso al RD 1112/2018 (che si applica principalmente al settore pubblico), ci impegniamo volontariamente a raggiungere e mantenere il livello di conformità WCAG 2.1 AA a beneficio di tutti i nostri utenti.",
        },
        {
          title: "Stato di conformità",
          body: "Questo sito web è parzialmente conforme alle WCAG 2.1, livello AA. Le non conformità note sono dettagliate di seguito.\n\nAspetti conformi:\n- Etichette aria-label su tutti gli elementi interattivi\n- Attributi alt sulle immagini\n- Navigazione completa da tastiera su moduli e dropdown personalizzati\n- Dimensione minima delle aree touch (44×44 px)\n- Rapporto di contrasto dei colori WCAG AA nel testo principale\n- Moduli con aria-describedby, aria-invalid e aria-required\n- Struttura semantica con intestazioni gerarchiche\n- Menu di navigazione con aria-expanded, aria-hidden e aria-current\n- Regioni landmark (nav, main, footer) in tutte le pagine\n- Finestre modali con role=dialog, aria-modal e gestione del focus\n- Dropdown con ruoli ARIA (combobox, listbox, option) e navigazione con frecce\n- Caroselli con aria-live=polite e aria-roledescription\n- Icone decorative contrassegnate con aria-hidden=true\n- Tabelle con scope=col nelle intestazioni\n- Galleria con pulsanti semantici accessibili da tastiera",
        },
        {
          title: "Non conformità note",
          body: "- Contrasto dei placeholder: alcuni campi modulo presentano testo segnaposto con contrasto inferiore a 4.5:1 (limitazione del browser).\n- Header CSP con script inline: la politica di sicurezza dei contenuti include unsafe-inline richiesto da Google Tag Manager. Stiamo valutando alternative basate su nonce.\n\nUltima verifica effettuata: marzo 2026. Prossima revisione prevista: settembre 2026.",
        },
        {
          title: "Contatto e reclami",
          body: "Se rilevi una barriera di accessibilità sul nostro sito web o hai bisogno di accedere a contenuti in formato alternativo, puoi contattarci:\n- Email: info@costabravarentaboat.com\n- Telefono: +34 611 500 372\n\nCi impegniamo a rispondere entro un termine massimo di 5 giorni lavorativi.\n\nSe non ricevi una risposta soddisfacente, puoi presentare un reclamo tramite il Portale dell'Amministrazione Generale dello Stato (https://administracion.gob.es).",
        },
        {
          title: "Data di aggiornamento",
          body: "Questa dichiarazione è stata aggiornata il 17 marzo 2026 mediante autovalutazione.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "Di",
    publishedOn: "Pubblicato il",
    updatedOn: "Aggiornato il",
    readMore: "Altro sull'autore",
    verifiedProfilesLabel: "Profili verificati",
  },

  homeReviewsBlock: {
    title: "Cosa dicono i nostri clienti",
    subtitle: "Recensioni verificate su Google Maps",
    viewAll: "Vedi tutte le recensioni",
    fallbackAuthor: "Cliente verificato",
  },

  contentSummary: {
    keyTakeawaysTitle: "Punti chiave",
    quickFactsTitle: "Dati rapidi",
  },

  cookieBanner: {
    ariaLabel: "Avviso sui cookie",
    wink: "Cookie salati, come il mare.",
    message:
      "I cookie propri sono di serie. Quelli di terze parti, per analisi e pubblicità, salgono a bordo solo se li accetti.",
    cookiesPolicy: "Politica dei Cookie",
    privacyPolicy: "Informativa sulla Privacy",
    essentialOnly: "Solo essenziali",
    acceptAll: "Accetta tutti",
  },

  relatedLocations: {
    boatTitle: "Destinazioni in barca",
    boatIntro: "Naviga dal Porto di Blanes verso il nord della Costa Brava",
    carTitle: "Soggiorni qui vicino?",
    carIntro: "Se ti trovi sulla costa del Maresme, il Porto di Blanes è a pochi minuti d'auto.",
    categoriesTitle: "Tipi di imbarcazione",
    categoriesIntro: "Trova la barca perfetta in base alla tua esperienza",
    viewDetails: "Vedi dettagli",
    viewBoats: "Vedi barche",
    locations: {
      costaBrava: {
        name: "Noleggio barche sulla Costa Brava",
        description: "Scopri tutta la costa in barca: rotte, calette e destinazioni dal Porto di Blanes.",
        duration: "Regione completa",
      },
      blanes: {
        name: "Noleggio barche a Blanes",
        description: "Porto base delle operazioni con parcheggio gratuito vicino all'ormeggio. Punto di partenza di tutte le uscite.",
        duration: "Porto base",
      },
      lloret: {
        name: "Escursione a Lloret de Mar",
        description: "Spiagge vivaci e cale nascoste. Da Blanes arrivi a Lloret in 15-25 minuti navigando lungo la costa.",
        duration: "15-25 min in barca",
      },
      tossa: {
        name: "Visita Tossa de Mar",
        description: "Borgo medievale protetto dalle mura, il gioiello storico della Costa Brava. Ci si arriva con una barca con patente o con l'escursione con skipper.",
        duration: "30-45 min con patente",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "Il punto di noleggio nautico più vicino per chi soggiorna a Malgrat.",
        duration: "10 min in auto",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Zona resort a un quarto d'ora dal Porto di Blanes.",
        duration: "15 min in auto",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, centro storico e il porto di Blanes a 20 minuti.",
        duration: "20 min in auto",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Zona alberghiera con accesso diretto in treno R1 o in auto.",
        duration: "18 min in auto",
      },
      palafolls: {
        name: "Palafolls",
        description: "La gita perfetta dai campeggi di Palafolls.",
        duration: "12 min in auto",
      },
      tordera: {
        name: "Tordera",
        description: "Porta d'ingresso alla Costa Brava, con parcheggio facile al porto.",
        duration: "15 min in auto",
      },
    },
    categories: {
      licenseFree: {
        name: "Senza patente: norme 2026",
        description: "Dal 1 ottobre 2026 non si noleggiano più barche senza patente. Le tue opzioni: guidare tu con il titulín o uscire con skipper.",
        features: ["Con titulín", "Senza esame", "O esci con skipper"],
      },
      licensed: {
        name: "Barche con patente",
        description: "Imbarcazioni potenti per la navigazione avanzata con patente nautica.",
        features: ["80-115 CV", "Maggiore velocità", "Maggiore autonomia"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Cosa dice chi ha già navigato con noi",
      subtitle:
        "Recensioni reali di famiglie, coppie e gruppi che sono partiti con noi da Blanes. Senza filtri, senza ritocchi.",
      ratingLabel: "Su {count} recensioni raccolte",
    },
    intro: {
      title: "Esperienze vere in mare",
      paragraph1:
        "Ogni stagione, centinaia di famiglie, coppie e gruppi di amici salpano dal Porto di Blanes per scoprire le cale più belle della Costa Brava. Queste sono le loro parole, senza filtri.",
      paragraph2:
        "Ti accogliamo in 8 lingue, noleggiamo motoscafi con la Licencia de Navegación e offriamo l'escursione privata con skipper se preferisci rilassarti. Non lo diciamo noi: lo dice chi è già salito a bordo.",
      imageAlt: "Coppia in navigazione su un Trimarchi 57S lungo la Costa Brava",
    },
    filter: { title: "Filtra per barca", all: "Tutte" },
    card: { viewBoat: "Vedi {boat}" },
    pagination: { showMore: "Mostra altre recensioni", showing: "Visualizzate {shown} su {total}" },
    photoBreakAlt: "Tramonto in navigazione lungo la Costa Brava",
    cta: {
      title: "Pronto a vivere la tua storia in mare?",
      paragraph:
        "Prenota senza pagamento online: ci scrivi, te lo confermiamo via WhatsApp, e il giorno scelto basta salire a bordo.",
      primary: "Vedi la nostra flotta",
      secondary: "Domande frequenti",
    },
    countries: {
      ar: "Argentina",
      at: "Austria",
      be: "Belgio",
      ca: "Canada",
      ch: "Svizzera",
      cl: "Cile",
      co: "Colombia",
      cz: "Repubblica Ceca",
      de: "Germania",
      dk: "Danimarca",
      es: "Spagna",
      fr: "Francia",
      gb: "Regno Unito",
      ie: "Irlanda",
      it: "Italia",
      mx: "Messico",
      nl: "Paesi Bassi",
      no: "Norvegia",
      pl: "Polonia",
      pt: "Portogallo",
      ru: "Russia",
      se: "Svezia",
      us: "Stati Uniti",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · Nuovo concetto!",
      title: "Condividi una barca. Conosci gente. Vivi la Costa Brava.",
      subtitle:
        "Sali a bordo di un'uscita condivisa da Blanes e passa mezza giornata tra le cale con gente nuova.",
      priceHook: "4 ore · 40€/persona",
      priceNote: "Solo 10€ a persona all'ora",
      scarcity: "Posti limitati per barca · lista d'attesa aperta",
      socialProof: "{rating}★ su Google · {count} recensioni",
      cta: "Iscriviti gratis",
    },
    chips: [
      "Al timone chi ha il titulín",
      "Uno del gruppo guida",
      "Dal Porto di Blanes",
      "Aprile–Ottobre",
    ],
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Serve la patente?",
        a: "Sì: dal 1° ottobre 2026 la legge richiede che chi guida abbia almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame. Il resto del gruppo viaggia come passeggero. Stiamo adattando le uscite condivise a questa norma: iscriviti e ti avvisiamo.",
      },
      {
        q: "Quanto costa?",
        a: "10€ a persona all'ora. Una mezza giornata di 4 ore viene 40€ a persona condividendo la barca. Il pagamento si gestisce a parte, senza pagamenti online.",
      },
      {
        q: "Sarò con persone che non conosco?",
        a: "Sì, è proprio questo il bello: mettiamo insieme più persone o piccoli gruppi sulla stessa barca per conoscere gente nuova. Gruppi ridotti da 4 a 5 persone.",
      },
      {
        q: "Quando e da dove si parte?",
        a: "Dal Porto di Blanes, da aprile a ottobre (09:00–20:00). Stiamo preparando le prime uscite: iscriviti e ti avviseremo.",
      },
    ],
    form: {
      title: "Prenota il tuo posto nella lista",
      subtitle: "Ti avviseremo delle prime uscite. Senza impegno.",
      name: "Nome",
      namePlaceholder: "Il tuo nome e cognome",
      phone: "Telefono / WhatsApp",
      email: "Email",
      emailHint: "Facoltativo",
      people: "In quanti siete?",
      when: "Quando ti piacerebbe?",
      whenFlexible: "Flessibile / quando capita",
      whenOptions: ["Flessibile / quando capita", "Giugno", "Luglio", "Agosto", "Settembre"],
      pilot: "Ti andrebbe di guidare tu?",
      pilotHint: "Per guidare serve la Licencia de Navegación (titulín). Ci aiuta a organizzare il gruppo.",
      pilotYes: "Sì, nessun problema",
      pilotMaybe: "Forse",
      pilotNo: "Preferisco che guidi un altro",
      message: "Vuoi dirci altro?",
      messagePlaceholder: "Raccontaci cosa cerchi (facoltativo)",
      submit: "Iscriviti gratis",
      submitting: "Invio...",
      reassurance: "Senza impegno · posti limitati",
      successTitle: "Sei nella lista!",
      successText: "Grazie. Sarai tra i primi a saperlo non appena apriremo le uscite condivise.",
      errorText: "Non siamo riusciti a inviare i tuoi dati. Riprova o scrivici su WhatsApp.",
      requiredError: "Completa nome e telefono, per favore.",
    },
  },
  routes: {
    title: 'Percorsi Suggeriti',
    subtitle: 'Scopri i migliori percorsi in barca dal Porto di Blanes',
    bookBoat: 'Prenota barca',
    introText: 'Dal Porto di Blanes, la porta d\'ingresso alla Costa Brava, avete accesso diretto ad alcuni dei percorsi costieri più spettacolari del Mediterraneo. Ogni percorso è pensato per diversi livelli di esperienza e durate, dalle fughe di 1 ora alle escursioni di un\'intera giornata. Esplorate le nostre',
    introFleetLink: 'imbarcazioni disponibili',
    introSuffix: 'per trovare la barca perfetta per il vostro percorso.',
    lloretTitle: 'Lloret de Mar in barca',
    lloretDesc: 'Spiagge dorate, cale nascoste e vita notturna. A soli 25 min in barca da Blanes.',
    tossaTitle: 'Tossa de Mar in barca',
    tossaDesc: 'La Vila Vella medievale, scogliere impressionanti e le cale più incontaminate della Costa Brava.',
    pricesTitle: 'Prezzi e tariffe',
    pricesDesc: "Consultate i prezzi stagionali dei nostri motoscafi con patente e dell'escursione privata con skipper.",
    guide: {
      heading: 'Guida per navigare la Costa Brava da Blanes',
      geographyTitle: 'Il litorale: da Blanes a Tossa de Mar',
      geographyBody: 'Il Porto di Blanes segna l\'inizio della Costa Brava. Navigando verso nord, lo scoglio di Sa Palomera lascia il posto a una successione di calette dalle acque turchesi: Cala Sant Francesc, Santa Cristina e Cala Treumal prima di arrivare a Lloret de Mar (circa 25 minuti in barca), e più oltre Cala Boadella e le calette incontaminate di Tossa de Mar, con la sua Vila Vella medievale che domina il mare. Con una barca con patente, il tragitto Blanes–Tossa richiede circa 30-45 minuti di navigazione tranquilla lungo la costa.',
      seaTitle: 'Condizioni del mare e venti',
      seaBody: "Il tratto meridionale della Costa Brava offre, in generale, una navigazione comoda in estate. Al mattino il mare è solitamente calmo; nel pomeriggio può arrivare il garbí, la brezza di sudovest che increspa leggermente la superficie. Il vento da tenere d'occhio è la tramontana, forte e da nord, che può alzarsi rapidamente: consulta sempre le previsioni meteo marine prima di partire. Con i nostri motoscafi con patente, che guidi con la Licencia de Navegación, esplori tutte queste calette in sicurezza.",
      calasTitle: 'Calette e snorkeling',
      calasBody: 'Le calette tra Blanes e Tossa hanno fondali rocciosi e acque cristalline, ideali per ancorare e fare snorkeling. Cala Bona, Cala Treumal e Santa Cristina offrono acque riparate; a Lloret, Cala Boadella; e verso Tossa, Cala Llevadó, Cala Giverola e Cala Pola, molte delle quali accessibili solo via mare. Ricorda di ancorare su fondale sabbioso (mai sulle praterie di posidonia, che sono protette) e di dare cima sufficiente perché l\'ancora faccia presa.',
      seasonTitle: 'Periodo migliore per navigare',
      seasonBody: 'La stagione di navigazione va da aprile a ottobre, con orario di partenze dalle 09:00 alle 20:00. Luglio e agosto offrono il mare più caldo e stabile, ideale per il bagno e lo snorkeling; giugno e settembre sono perfetti per chi cerca calette meno affollate e luce dorata. Fuori stagione non operiamo. Nei mesi estivi conviene prenotare con anticipo: la disponibilità di barche e fasce orarie è limitata.',
    },
  },
  lastUpdated: {
    label: 'Ultimo aggiornamento',
  },
  relatedContent: {
    sectionTitle: "Potrebbe interessarti anche",
    learnMore: "Scopri di più",
    types: {
      blog: "Blog",
      actividad: "Attività",
      ubicacion: "Località",
      guia: "Guida",
    },
    items: {
      locationBlanes: [
        { title: "Esplora tutta la Costa Brava in barca", description: "Rotte, calette e destinazioni dal porto di Blanes" },
        { title: "Le 10 migliori calette di Blanes in barca", description: "Scopri le calette più belle raggiungibili solo dal mare" },
        { title: "Escursione snorkeling in barca", description: "Le migliori calette per lo snorkeling vicino a Blanes" },
        { title: "Noleggio moto d'acqua senza patente", description: "Circuito ed escursione guidata in moto d'acqua da Blanes" },
        { title: "Rotte in barca da Blanes", description: "5 rotte con mappe interattive" },
      ],
      locationLloret: [
        { title: "Le migliori calette della Costa Brava in barca", description: "Le 10 calette più spettacolari tra Blanes e Tossa" },
        { title: "Uscita in barca al tramonto", description: "Esperienza al tramonto in barca" },
        { title: "Barche con patente", description: "Arriva a Lloret e Tossa al timone con il titulín" },
        { title: "Noleggio scooter a Lloret de Mar", description: "Esplora la Costa Brava su strada, scooter da 45€/giorno con assicurazione inclusa" },
        { title: "Moto d'acqua vicino a Lloret", description: "Circuito ed escursione guidata in moto d'acqua da Blanes, senza patente" },
      ],
      locationTossa: [
        { title: "Altre destinazioni sulla Costa Brava", description: "Scopri tutte le rotte e le calette della Costa Brava in barca" },
        { title: "Le migliori calette della Costa Brava in barca", description: "Le 10 calette più spettacolari tra Blanes e Tossa" },
        { title: "Barche con patente", description: "Raggiungi Tossa in 30 min con le nostre barche potenti" },
        { title: "Pesca dalla barca", description: "Pesca sportiva nelle acque della Costa Brava" },
        { title: "Escursione in moto d'acqua a Tossa", description: "Rotta guidata in moto d'acqua da Blanes a Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Noleggio barche a Blanes", description: "Porto base con parcheggio gratuito e tutti i servizi" },
        { title: "Escursione a Lloret de Mar", description: "Spiagge e calette spettacolari a 25 min in barca" },
        { title: "Naviga fino a Tossa de Mar", description: "Vila Vella medievale e calette cristalline a 30-45 min con patente" },
        { title: "Le migliori calette della Costa Brava in barca", description: "Le 10 calette più spettacolari tra Blanes e Tossa" },
      ],
      activitySnorkel: [
        { title: "Le migliori calette di Blanes in barca", description: "Calette dalle acque cristalline perfette per lo snorkeling" },
        { title: "Barche con patente", description: "Calette per lo snorkeling da Blanes a Tossa, con il titulín" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
        { title: "Circuito in moto d'acqua", description: "Adrenalina in moto d'acqua senza patente davanti a Blanes" },
      ],
      activityFamilies: [
        { title: "Cosa portare in barca", description: "Checklist completa per la tua giornata in mare" },
        { title: "Escursione snorkeling", description: "Attività perfetta per i bambini" },
        { title: "Prezzi noleggio barche", description: "Consulta le tariffe per stagione" },
      ],
      activitySunset: [
        { title: "Rotte in barca da Blanes", description: "5 rotte con mappe interattive" },
        { title: "Le migliori calette della Costa Brava in barca", description: "Le 10 calette più spettacolari tra Blanes e Tossa" },
        { title: "Barche con patente", description: "L'ora dorata dal tuo motoscafo, con il titulín" },
      ],
      activityFishing: [
        { title: "Barche con patente", description: "Barche potenti per le zone di pesca" },
        { title: "Rotte in barca da Blanes", description: "Scopri le zone migliori" },
        { title: "Noleggio barche Costa Brava", description: "9 barche disponibili a Blanes" },
        { title: "Escursione in moto d'acqua", description: "Rotta guidata in moto d'acqua da Blanes a Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "Barca senza patente vs con patente", description: "Guida comparativa completa" },
        { title: "Barche per famiglie", description: "Una giornata in famiglia con il titulín o con lo skipper" },
        { title: "Cosa portare in barca con te", description: "Checklist per la tua giornata in mare" },
        { title: "Noleggio moto d'acqua senza patente", description: "Circuito ed escursione guidata in moto d'acqua da Blanes" },
      ],
      categoryLicensed: [
        { title: "Barca senza patente vs con patente", description: "Guida comparativa completa" },
        { title: "Pesca dalla barca", description: "Barche con patente per le zone di pesca" },
        { title: "Escursione a Tossa de Mar", description: "Arrivaci in 30 min con una barca con patente" },
        { title: "La rotta in barca da Blanes a Tossa", description: "Tempi, calette e consigli per farla al timone" },
        { title: "Escursione privata con skipper", description: "Senza titolo e senza pilotare: lo skipper vi porta a Tossa" },
        { title: "Boat Club a Blanes", description: "Naviga con quota mensile. Lista d'attesa aperta" },
      ],
      jetskiHub: [
        { title: "Circuito in moto d'acqua", description: "Guida una moto d'acqua senza patente in un circuito sorvegliato davanti a Blanes" },
        { title: "Escursione guidata a Tossa in moto d'acqua", description: "Rotta guidata da Blanes a Tossa de Mar con istruttore" },
        { title: "eFoil a Blanes", description: "Vola sull'acqua con una tavola elettrica, con istruttore e senza patente" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
      ],
      jetskiCircuito: [
        { title: "Noleggio moto d'acqua a Blanes", description: "Tutte le esperienze in moto d'acqua senza patente" },
        { title: "Escursione guidata a Tossa in moto d'acqua", description: "Rotta guidata da Blanes a Tossa de Mar con istruttore" },
        { title: "eFoil a Blanes", description: "Vola sull'acqua con una tavola elettrica, con istruttore e senza patente" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
      ],
      jetskiExcursion: [
        { title: "Noleggio moto d'acqua a Blanes", description: "Tutte le esperienze in moto d'acqua senza patente" },
        { title: "Circuito in moto d'acqua senza patente", description: "Primo approccio in un circuito sorvegliato davanti a Blanes" },
        { title: "Escursione a Tossa de Mar", description: "Scopri la Vila Vella e le sue calette cristalline" },
        { title: "eFoil a Blanes", description: "Vola sull'acqua con una tavola elettrica, con istruttore e senza patente" },
      ],
      efoilBlanes: [
        { title: "Noleggio moto d'acqua a Blanes", description: "Tutte le esperienze in moto d'acqua senza patente" },
        { title: "Circuito in moto d'acqua", description: "Guida una moto d'acqua senza patente in un circuito sorvegliato davanti a Blanes" },
        { title: "Escursione guidata a Tossa in moto d'acqua", description: "Rotta guidata da Blanes a Tossa de Mar con istruttore" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
      ],
      locationMalgrat: [
        { title: "Noleggio moto d'acqua a Blanes", description: "Circuito ed escursione guidata in moto d'acqua, a pochi minuti da Malgrat" },
        { title: "Circuito in moto d'acqua", description: "Guida una moto d'acqua senza patente in un circuito sorvegliato davanti a Blanes" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
      ],
      locationSantaSusanna: [
        { title: "Noleggio moto d'acqua a Blanes", description: "Circuito ed escursione guidata in moto d'acqua, a pochi minuti da Santa Susanna" },
        { title: "Circuito in moto d'acqua", description: "Guida una moto d'acqua senza patente in un circuito sorvegliato davanti a Blanes" },
        { title: "Noleggio barche Blanes", description: "Tutto sul noleggio barche al porto di Blanes" },
      ],
      scooters: [
        { title: "Noleggio barche a Lloret de Mar", description: "Spiagge e calette spettacolari dal porto di Blanes" },
        { title: "Barche con patente", description: "Al timone con il titulín, che si ottiene in 1 giorno senza esame" },
        { title: "Noleggio moto d'acqua senza patente", description: "Circuito ed escursione guidata in moto d'acqua da Blanes" },
        { title: "Escursione a Tossa de Mar", description: "Scopri la Vila Vella e le sue calette cristalline" },
      ],
      boatClub: [
        { title: "Noleggio barche a Blanes", description: "Tutto sul noleggio di barche nel porto di Blanes" },
        { title: "Barche con patente", description: "Guida la tua barca con la patente nautica" },
        { title: "Noleggio barca con skipper", description: "Escursione privata con skipper dal porto di Blanes" },
        { title: "Patente nautica (Titulín)", description: "Cos'è e cosa ti permette di guidare" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Snorkeling in barca da Blanes: le migliori calette | Costa Brava Rent a Boat',
        seoDescription: "Snorkeling in barca da Blanes a Cala Sant Francesc, Sa Forcanera o Cala Treumal. Dal 1° ottobre 2026, con il titulín sui nostri motoscafi o con lo skipper nell'escursione privata.",
        h1: 'Snorkeling in barca da Blanes',
        intro: "Dal Porto di Blanes, in pochi minuti di navigazione arrivi a calette con acque cristalline e fondali rocciosi perfetti per lo snorkeling. Con il titulín guidi uno dei nostri motoscafi, scegli la tua caletta, ancori e ti tuffi in acqua al tuo ritmo; senza patente, esci con lo skipper nell'escursione privata.",
        spotsTitle: 'Migliori calette per snorkeling vicino a Blanes',
        spots: [
          {
            name: 'Cala Sant Francesc (Cala Bona)',
            description: 'Insenatura protetta dai pini all\'uscita di Blanes, con acqua tranquilla e rocce laterali piene di vita: il miglior primo ancoraggio per snorkeling in famiglia.',
          },
          {
            name: 'Sa Forcanera',
            description: 'Piccola caletta sotto le scogliere del Giardino Botanico Marimurtra, con acque profonde e trasparenti, ideale per nuotare sopra fondali rocciosi.',
          },
          {
            name: 'Cala Treumal',
            description: 'Al confine tra Blanes e Lloret, fondale di roccia e sabbia che attira pesci; buon ancoraggio riparato dal garbí.',
          },
          {
            name: 'Punta de Santa Anna',
            description: 'Accanto al castello di Sant Joan, pareti rocciose che scendono a picco sul mare con eccellente visibilità per osservare la fauna mediterranea.',
          },
        ],
        boatsTitle: 'Quale barca scegliere per fare snorkeling',
        boatsIntro: "Dal 1° ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) oppure esci con lo skipper. Con il titulín guidi uno dei nostri tre motoscafi con patente, da 6 o 7 posti; nell'escursione privata con skipper, fino a 6 persone, nessuno del gruppo ha bisogno di patente.",
        practicalTitle: 'Informazioni pratiche',
        practicalBody: "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Tutte queste calette sono a pochi minuti dal porto. Porta maschera e boccaglio, protezione solare e acqua. Ricorda di ancorare sulla sabbia, mai sulle praterie di posidonia.",
        faqTitle: 'Domande frequenti',
        faq: [
          {
            q: 'Ho bisogno della patente per fare snorkeling in barca da Blanes?',
            a: "Sì: dal 1° ottobre 2026, per guidare serve almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame. Se nessuno del gruppo ha la patente, l'escursione privata con skipper vi porta alle calette.",
          },
          {
            q: 'L\'attrezzatura da snorkeling è inclusa?',
            a: "Ti consigliamo di portare la tua maschera e il tuo boccaglio, così ti assicuri una taglia comoda. Tieni presente che il carburante non è incluso: si paga a parte in base al consumo.",
          },
        ],
        ctaTitle: 'Prenota la tua uscita di snorkeling a Blanes',
        ctaText: "Scegli data e barca, con il titulín o con lo skipper, e preparati alla migliore giornata di snorkeling tra le calette di Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Snorkeling in barca a Lloret de Mar: Cala Boadella e Cala Banys | Costa Brava Rent a Boat',
        seoDescription: 'Scopri le migliori calette per snorkeling di Lloret de Mar in barca da Blanes: Cala Boadella, Cala Banys, Cala dels Frares. Barca con patente, circa 25 minuti di navigazione.',
        h1: 'Snorkeling in barca a Lloret de Mar',
        intro: 'Lloret de Mar nasconde alcune delle calette con l\'acqua migliore della Costa Brava sud, molte accessibili solo via mare. Partendo da Blanes in circa 25 minuti di navigazione arrivi ai suoi angoli rocciosi e li percorri facendo snorkeling senza le folle della spiaggia.',
        spotsTitle: 'Migliori calette per snorkeling a Lloret de Mar',
        spots: [
          {
            name: 'Cala Boadella',
            description: 'Una delle calette più belle di Lloret; la sua estremità sud, rocciosa e con acqua limpida, lascia vedere pesci appena si mette la testa sott\'acqua.',
          },
          {
            name: 'Cala Banys',
            description: 'Insenatura rocciosa con scogliere scure e acqua profonda, un classico per snorkeling su roccia con buona visibilità.',
          },
          {
            name: 'Cala dels Frares',
            description: 'Piccola caletta di ciottoli circondata da pareti verticali, rifugio di fauna mediterranea ideale per nuotare lentamente.',
          },
          {
            name: 'Santa Cristina',
            description: 'Ampia caletta di sabbia con estremità rocciose; i lati offrono uno snorkeling facile e sicuro, perfetto per principianti.',
          },
        ],
        boatsTitle: 'Quale barca scegliere per arrivare a Lloret',
        boatsIntro: "Per arrivare alle calette di Lloret ti serve una delle nostre barche con patente, che guidi con il titulín, oppure l'escursione privata con skipper. Coprono il tragitto da Blanes in circa 25 minuti e ti danno autonomia per visitare più calette nella stessa uscita.",
        practicalTitle: 'Informazioni pratiche',
        practicalBody: 'Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Il tragitto fino alle calette di Lloret richiede circa 25 minuti di navigazione tranquilla lungo la costa. Porta maschera e boccaglio, protezione solare e acqua. Ancora sulla sabbia, mai sulle praterie di posidonia.',
        faqTitle: 'Domande frequenti',
        faq: [
          {
            q: 'Quanto tempo ci vuole da Blanes alle calette di Lloret in barca?',
            a: 'Circa 25 minuti di navigazione tranquilla costeggiando, a seconda della caletta e delle condizioni del mare.',
          },
          {
            q: 'Quali calette di Lloret sono migliori per lo snorkeling?',
            a: 'Cala Boadella, Cala Banys e Cala dels Frares si distinguono per il fondale roccioso e la trasparenza dell\'acqua.',
          },
        ],
        ctaTitle: 'Prenota la tua uscita di snorkeling a Lloret de Mar',
        ctaText: 'Scegli data e barca con patente, e scopri le calette di snorkeling di Lloret partendo da Blanes.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Snorkeling in barca a Tossa de Mar: calette vergini e acque protette | Costa Brava Rent a Boat',
        seoDescription: 'Fai snorkeling nelle acque limpide di Tossa de Mar: La Mar Menuda, Cala Giverola, Cala Pola. Partenza in barca con patente da Blanes, 30-45 minuti di navigazione.',
        h1: 'Snorkeling in barca a Tossa de Mar',
        intro: 'Tossa de Mar è una delle migliori destinazioni per snorkeling della Costa Brava: parte del suo litorale è protetto, con fondali rocciosi e praterie ricche di vita. Da Blanes sono circa 30-45 minuti di navigazione con una barca con patente fino alle sue calette più vergini.',
        spotsTitle: 'Migliori calette per snorkeling a Tossa de Mar',
        spots: [
          {
            name: 'La Mar Menuda',
            description: 'Accanto al centro storico, una baia con acque riparate e fondale roccioso molto apprezzata da subacquei e appassionati di snorkeling per la ricchezza di fauna.',
          },
          {
            name: 'Cala Giverola',
            description: 'Caletta profonda incastonata tra montagne, con acqua particolarmente chiara e pareti rocciose perfette per nuotare osservando i pesci.',
          },
          {
            name: 'Cala Pola',
            description: 'Ambiente naturale protetto a nord di Tossa, con fondale di roccia e sabbia e una trasparenza eccellente.',
          },
          {
            name: 'Cala Futadera',
            description: 'Caletta vergine senza accesso stradale, solo via mare o sentiero; acque pulite e tranquille, un ancoraggio esclusivo per snorkeling.',
          },
        ],
        boatsTitle: 'Quale barca scegliere per arrivare a Tossa',
        boatsIntro: "Tossa è a 30-45 minuti da Blanes con una delle nostre barche con patente, che guidi con il titulín, oppure con l'escursione privata con skipper. Ti permettono di passare la giornata esplorando più calette.",
        practicalTitle: 'Informazioni pratiche',
        practicalBody: 'Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. La navigazione fino a Tossa richiede 30-45 minuti; per questo conviene prenotare durate di 4 ore o più per godersi la destinazione con calma. Porta maschera e boccaglio, protezione solare e acqua. Rispetta le zone protette e ancora solo sulla sabbia.',
        faqTitle: 'Domande frequenti',
        faq: [
          {
            q: 'Si può andare da Blanes a Tossa con una barca senza patente?',
            a: "No. Dal 1° ottobre 2026 serve almeno la Licencia de Navegación (titulín) per noleggiare; con essa arrivi a Tossa in 30-45 minuti da Blanes. Senza patente, puoi andarci con lo skipper nell'escursione privata.",
          },
          {
            q: 'Perché Tossa è buona per lo snorkeling?',
            a: 'Parte del suo litorale è protetto, con fondali rocciosi e praterie molto ben conservati; calette come La Mar Menuda o Giverola offrono una visibilità eccellente.',
          },
        ],
        ctaTitle: 'Prenota la tua uscita di snorkeling a Tossa de Mar',
        ctaText: 'Scegli data e barca con patente, e dedica la giornata alle calette protette di Tossa partendo da Blanes.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Snorkeling in barca sulla Costa Brava: le migliori calette da Blanes | Costa Brava Rent a Boat',
        seoDescription: "Percorri in barca le migliori calette per lo snorkeling della Costa Brava sud, da Blanes a Tossa de Mar, con il titulín sui nostri motoscafi o con lo skipper nell'escursione privata.",
        h1: 'Snorkeling in barca sulla Costa Brava',
        intro: 'Il tratto sud della Costa Brava, da Blanes a Tossa de Mar, concentra decine di calette con fondali rocciosi e acqua trasparente ideali per lo snorkeling. Dal Porto di Blanes puoi scegliere tra un\'uscita breve alle calette più vicine o una giornata completa percorrendo la costa.',
        spotsTitle: 'Calette imperdibili per snorkeling sulla Costa Brava sud',
        spots: [
          {
            name: 'Cala Sant Francesc (Blanes)',
            description: "La caletta più accessibile, riparata e adatta alle famiglie: il punto di partenza perfetto, a pochi minuti dal porto.",
          },
          {
            name: 'Cala Boadella (Lloret)',
            description: 'Angolo roccioso con acqua limpida, uno dei migliori ancoraggi per snorkeling del tratto centrale della costa.',
          },
          {
            name: 'Cala Giverola (Tossa)',
            description: 'Caletta profonda con acque cristalline tra montagne, già nell\'estremità nord del percorso.',
          },
          {
            name: 'Cala Pola (Tossa)',
            description: 'Ambiente naturale protetto con fondale di roccia e sabbia, ricompensa per chi fa la traversata completa.',
          },
        ],
        boatsTitle: 'Quale barca scegliere a seconda di quanto lontano vuoi arrivare',
        boatsIntro: "Dal 1° ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) oppure esci con lo skipper. I nostri motoscafi con patente ti danno autonomia per visitare in giornata calette di Blanes, Lloret e Tossa; nell'escursione privata, la rotta la decide il nostro skipper.",
        practicalTitle: 'Informazioni pratiche',
        practicalBody: "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Con una barca con patente arrivi a Lloret in circa 25 minuti e a Tossa in 30-45 minuti. Porta maschera e boccaglio, protezione solare e acqua. Ancora sempre sulla sabbia, mai sulla posidonia.",
        faqTitle: 'Domande frequenti',
        faq: [
          {
            q: 'Che tratto della Costa Brava posso percorrere in un\'uscita?',
            a: "Con una barca con patente o con l'escursione privata con skipper puoi visitare calette di Blanes, Lloret e Tossa in una giornata.",
          },
          {
            q: 'Qual è il periodo migliore per lo snorkeling?',
            a: 'Da giugno a settembre il mare è più caldo e limpido; luglio e agosto offrono le migliori condizioni, mentre giugno o settembre calette più tranquille.',
          },
        ],
        ctaTitle: 'Prenota il tuo percorso di snorkeling sulla Costa Brava',
        ctaText: 'Scegli la tua barca a seconda di quanto lontano vuoi arrivare e scopri le migliori calette della costa partendo da Blanes.',
      },
      families__locationBlanes: {
        seoTitle: "Noleggio barca per famiglie a Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Una giornata in barca in famiglia da Blanes: calette tranquille, acqua poco profonda e barche ampie e stabili fino a 7 posti. Con il titulín o con lo skipper nell'escursione privata.",
        h1: "Noleggio barca per famiglie a Blanes",
        intro:
          "Una giornata in barca in famiglia dal Porto di Blanes è uno dei piani più belli della Costa Brava: calette riparate a pochi minuti, acqua tranquilla dove i bambini fanno il bagno con calma e barche ampie e stabili. Con il titulín il timone è tuo; con lo skipper, pensate solo a divertirvi.",
        spotsTitle: "Le migliori calette per andare in famiglia vicino a Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Caletta di sabbia riparata dai pini, con acqua tranquilla e poco profonda sulla riva: la preferita per le famiglie con bambini piccoli." },
          { name: "Cala Treumal", description: "Piccola caletta di sabbia e roccia tra Blanes e Lloret, protetta dal vento, ideale per ancorare e fare il bagno senza onde." },
          { name: "Baia di Blanes e Sa Palomera", description: "La grande spiaggia di Blanes accanto allo scoglio di Sa Palomera, con servizi vicini e acque aperte ma tranquille per un primo tuffo senza allontanarsi dal porto." },
        ],
        boatsTitle: "Quale barca scegliere per andare in famiglia",
        boatsIntro:
          "Per le famiglie consigliamo barche spaziose e stabili, da 6 o 7 posti. Dal 1° ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) oppure esci con lo skipper nell'escursione privata, dove nessuno del gruppo ha bisogno di patente.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Portiamo giubbotti salvagente di tutte le taglie, comprese quelle per bambini. Porta protezione solare, cappello, acqua e qualcosa da mangiare. Le calette vicine a Blanes sono a pochi minuti dal porto.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "È sicuro andare in barca con i bambini?", a: "Sì. Portiamo giubbotti salvagente per bambini, le calette vicine sono tranquille e poco profonde, e ti spieghiamo la conduzione e la sicurezza prima di partire." },
          { q: "Serve la patente per andare in famiglia da Blanes?", a: "Sì: dal 1° ottobre 2026, chi guida deve avere almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame. Se nessuno in famiglia ha la patente, l'opzione è l'escursione privata con skipper: la barca la conduce il nostro skipper." },
        ],
        ctaTitle: "Prenota la tua giornata in barca in famiglia a Blanes",
        ctaText: "Scegli data e barca, e goditi una giornata in mare con i tuoi cari partendo dal Porto di Blanes.",
      },
      families__locationLloret: {
        seoTitle: "Noleggio barca per famiglie a Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Giornata in barca in famiglia a Lloret de Mar partendo da Blanes (~25 min con barca con patente): spiagge di sabbia, calette tranquille e barche ampie fino a 7 posti.",
        h1: "Noleggio barca per famiglie a Lloret de Mar",
        intro:
          "Lloret de Mar combina ampie spiagge di sabbia e calette riparate, perfette per una giornata in famiglia. Partendo da Blanes arrivi in circa 25 minuti di navigazione tranquilla e percorri le sue spiagge con la libertà di ancorare dove vuoi.",
        spotsTitle: "Le migliori spiagge e calette per famiglie a Lloret",
        spots: [
          { name: "Santa Cristina", description: "Ampia spiaggia di sabbia fine con acque tranquille e servizi vicini, una delle più comode della zona per andare con i bambini." },
          { name: "Cala Boadella", description: "Caletta di sabbia e roccia circondata da pini, con acqua limpida e zone riparate ideali per il bagno in famiglia." },
          { name: "Platja de Fenals", description: "Spiaggia ampia e protetta, dal fondale dolce, perfetta per ancorare vicino e passare la giornata con i più piccoli." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Lloret in famiglia",
        boatsIntro:
          "Lloret si trova oltre le 2 miglia, quindi si raggiunge con una delle nostre barche con patente. Sono spaziose e stabili (la Pacific Craft 625 ospita fino a 7 persone) e coprono il tragitto da Blanes in circa 25 minuti.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Il tragitto fino a Lloret è di circa 25 minuti. Portiamo giubbotti di tutte le taglie; porta protezione solare, cappello, acqua e qualcosa da mangiare.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Quanto si impiega da Blanes a Lloret in barca?", a: "Circa 25 minuti di navigazione tranquilla costeggiando la costa con una barca con patente." },
          { q: "Quale spiaggia di Lloret è migliore con i bambini?", a: "Santa Cristina e Fenals, per la loro sabbia, le acque tranquille e i servizi vicini." },
        ],
        ctaTitle: "Prenota la tua giornata in barca in famiglia a Lloret",
        ctaText: "Scegli data e barca con patente, e goditi le spiagge di Lloret in famiglia partendo da Blanes.",
      },
      families__locationTossa: {
        seoTitle: "Noleggio barca per famiglie a Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Giornata in barca in famiglia a Tossa de Mar da Blanes (30-45 min con barca con patente): la Platja Gran, calette riparate e barche ampie fino a 7 posti.",
        h1: "Noleggio barca per famiglie a Tossa de Mar",
        intro:
          "Tossa de Mar regala alle famiglie una cartolina indimenticabile: la Vila Vella medievale sul mare e calette dalle acque limpide. Da Blanes sono circa 30-45 minuti di navigazione con una barca con patente, ideale per una gita di un'intera giornata.",
        spotsTitle: "Le migliori spiagge e calette per famiglie a Tossa",
        spots: [
          { name: "Platja Gran de Tossa", description: "La spiaggia principale, di sabbia e ai piedi del castello; acque tranquille e tutti i servizi per una giornata comoda con i bambini." },
          { name: "La Mar Menuda", description: "Baia riparata accanto al centro storico, dalle acque calme, perfetta per ancorare e fare il bagno in famiglia." },
          { name: "Cala Llevadó", description: "Ambiente naturale di pini e acqua cristallina; una caletta più tranquilla per chi cerca di allontanarsi dalla confusione." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Tossa in famiglia",
        boatsIntro:
          "Tossa è a 30-45 minuti da Blanes con una delle nostre barche con patente, spaziose e fino a 7 posti, che guidi con il titulín; potete anche andarci con lo skipper nell'escursione privata. Conviene prenotare durate di mezza giornata o più.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. La navigazione fino a Tossa è di 30-45 minuti. Portiamo giubbotti di tutte le taglie; porta protezione solare, cappello, acqua e cibo per la giornata.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Si può andare a Tossa in famiglia con una barca senza patente?", a: "No. Dal 1° ottobre 2026 serve almeno la Licencia de Navegación (titulín) per noleggiare; con essa arrivate a Tossa in 30-45 minuti da Blanes. Senza patente, potete andarci con lo skipper nell'escursione privata." },
          { q: "È un buon piano per un'intera giornata?", a: "Sì: data la distanza, l'ideale è prenotare mezza giornata o l'intera giornata e combinare la Platja Gran con qualche caletta vicina." },
        ],
        ctaTitle: "Prenota la tua giornata in barca in famiglia a Tossa",
        ctaText: "Scegli data e barca con patente, e vivi una giornata in famiglia a Tossa de Mar partendo da Blanes.",
      },
      families__locationCostaBrava: {
        seoTitle: "Noleggio barca per famiglie sulla Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Giornata in barca in famiglia sulla Costa Brava sud da Blanes: calette tranquille e spiagge di sabbia da Blanes a Tossa, con il titulín sui nostri motoscafi o con lo skipper nell'escursione privata.",
        h1: "Noleggio barca per famiglie sulla Costa Brava",
        intro:
          "La Costa Brava sud, da Blanes a Tossa de Mar, è fatta per goderla in famiglia: calette riparate, spiagge di sabbia e acqua tranquilla. Dal Porto di Blanes scegli tra un'uscita breve alle calette vicine o una giornata esplorando la costa.",
        spotsTitle: "Calette e spiagge per famiglie imperdibili",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "La più accessibile e riparata, a pochi minuti dal porto: il piano perfetto per iniziare con i bambini." },
          { name: "Santa Cristina (Lloret)", description: "Grande spiaggia di sabbia con servizi e acque tranquille, nel tratto centrale della costa." },
          { name: "Platja Gran de Tossa", description: "Sabbia ai piedi della Vila Vella medievale, ricompensa per chi fa la traversata completa con una barca con patente." },
        ],
        boatsTitle: "Quale barca scegliere a seconda di quanto lontano vuoi arrivare",
        boatsIntro:
          "Dal 1° ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) oppure esci con lo skipper. I nostri motoscafi con patente, spaziosi e fino a 7 posti, arrivano a Lloret e Tossa; l'escursione privata con skipper accoglie fino a 6 persone.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Con una barca con patente arrivi a Lloret in circa 25 minuti e a Tossa in 30-45 minuti. Portiamo giubbotti di tutte le taglie.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Quale tratto possiamo percorrere in famiglia in una giornata?", a: "Con una barca con patente o con l'escursione privata con skipper, calette di Blanes, Lloret e Tossa in una giornata." },
          { q: "Qual è il periodo migliore per andare con i bambini?", a: "Da giugno a settembre, con il mare più caldo e tranquillo; luglio e agosto offrono le migliori condizioni di balneazione." },
        ],
        ctaTitle: "Prenota la tua giornata in barca in famiglia sulla Costa Brava",
        ctaText: "Scegli la tua barca a seconda di quanto lontano vuoi arrivare e goditi la costa in famiglia partendo da Blanes.",
      },
      sunset__locationBlanes: {
        seoTitle: "Giro in barca al tramonto a Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Naviga nel tardo pomeriggio da Blanes e goditi la luce dorata sulla costa, lo scoglio di Sa Palomera e la baia. Giro tranquillo in barca, con il titulín o con lo skipper.",
        h1: "Giro in barca al tramonto a Blanes",
        intro:
          "Nel tardo pomeriggio, quando la luce diventa dorata, la costa di Blanes offre il suo lato più bello vista dal mare. Un giro tranquillo in barca partendo dal Porto di Blanes per vedere lo scoglio di Sa Palomera e le scogliere accendersi con gli ultimi raggi.",
        spotsTitle: "I migliori angoli per il tramonto vicino a Blanes",
        spots: [
          { name: "Sa Palomera", description: "Lo scoglio che segna l'inizio della Costa Brava; con la luce bassa, la sua sagoma e la baia di Blanes si tingono di toni caldi." },
          { name: "Scogliere di Marimurtra", description: "Le pareti rocciose sotto il Giardino Botanico, particolarmente fotogeniche quando il sole sfiora la costa." },
          { name: "Baia di Blanes", description: "Acque tranquille di fronte al paese, perfette per ancorare, brindare e vedere accendersi le luci del porto." },
        ],
        boatsTitle: "Quale barca scegliere per il tramonto",
        boatsIntro:
          "Per il tramonto consigliamo un'uscita breve e rilassata vicino a Blanes. Dal 1° ottobre 2026 noleggi uno dei nostri motoscafi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame), oppure esci con lo skipper nell'escursione privata.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, con partenze fino alle 20:00 dal Porto di Blanes; la fascia del tardo pomeriggio è quella che regala la luce migliore. Sulla Costa Brava il sole tramonta dietro la costa, quindi ti godrai la luce dorata e le scogliere illuminate più che il tramonto sull'acqua. Porta una giacca leggera: al calar della sera rinfresca.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "A che ora è la partenza al tramonto?", a: "Operiamo fino alle 20:00; l'ultima fascia del pomeriggio è quella che offre la luce dorata. Ti consigliamo di prenotare 1 o 2 ore a fine giornata." },
          { q: "Serve la patente?", a: "Sì: dal 1° ottobre 2026 serve almeno la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame. Senza patente, puoi uscire con lo skipper nell'escursione privata." },
        ],
        ctaTitle: "Prenota il tuo giro al tramonto a Blanes",
        ctaText: "Scegli data e barca, e goditi l'ora dorata in mare partendo dal Porto di Blanes.",
      },
      sunset__locationLloret: {
        seoTitle: "Giro in barca al tramonto a Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Tramonto in barca a Lloret de Mar partendo da Blanes (~25 min con barca con patente): luce dorata sulle scogliere di Cala Banys e sul castello di Lloret.",
        h1: "Giro in barca al tramonto a Lloret de Mar",
        intro:
          "La costa di Lloret de Mar, con le sue scogliere e il suo castello sul mare, diventa spettacolare nel tardo pomeriggio. Partendo da Blanes in circa 25 minuti con una barca con patente arrivi in tempo per la luce migliore della giornata.",
        spotsTitle: "I migliori angoli per il tramonto a Lloret",
        spots: [
          { name: "Cala Banys", description: "Scogliere scure e angoli rocciosi che, con la luce bassa, offrono una delle immagini più suggestive della zona." },
          { name: "Castell d'en Plaja", description: "L'iconico castello sulla spiaggia di Lloret, splendido visto dal mare quando si illumina al calar della sera." },
          { name: "Santa Cristina", description: "Caletta ampia e riparata, ideale per ancorare con calma e vedere la luce dorata bagnare i pini." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Lloret al tramonto",
        boatsIntro:
          "Lloret si trova oltre le 2 miglia, quindi il giro si fa con una delle nostre barche con patente, comode e con un buon prendisole. Coprono il tragitto da Blanes in circa 25 minuti.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, con partenze fino alle 20:00 dal Porto di Blanes. Sulla Costa Brava il sole tramonta dietro la costa: ti godrai la luce dorata sulle scogliere e sul castello più che il tramonto sul mare. Porta una giacca leggera per il rientro.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Quanto si impiega da Blanes a Lloret al tramonto?", a: "Circa 25 minuti con una barca con patente; conviene partire con margine per sfruttare la luce migliore." },
          { q: "Si vede il tramonto sul mare?", a: "Su questa costa il sole tramonta dietro la terra, non sull'acqua; ciò che è bello è la luce dorata e le scogliere e il castello illuminati." },
        ],
        ctaTitle: "Prenota il tuo giro al tramonto a Lloret",
        ctaText: "Scegli data e barca con patente, e vivi l'ora dorata sulla costa di Lloret partendo da Blanes.",
      },
      sunset__locationTossa: {
        seoTitle: "Giro in barca al tramonto a Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Tramonto in barca a Tossa de Mar da Blanes (30-45 min con barca con patente): la Vila Vella medievale illuminata e la luce dorata sulle calette.",
        h1: "Giro in barca al tramonto a Tossa de Mar",
        intro:
          "Poche immagini della Costa Brava eguagliano la Vila Vella di Tossa de Mar illuminata al calar della sera, vista dal mare. Da Blanes sono circa 30-45 minuti di navigazione con una barca con patente fino a questo scenario unico.",
        spotsTitle: "I migliori angoli per il tramonto a Tossa",
        spots: [
          { name: "Vila Vella", description: "Le mura medievali sul mare, che si accendono di toni caldi al calar della sera: l'immagine più iconica di Tossa." },
          { name: "La Mar Menuda", description: "Baia riparata accanto al centro storico, perfetta per ancorare e contemplare la costa con la luce bassa." },
          { name: "Cala Giverola", description: "Caletta profonda tra le montagne, dalle acque tranquille, ideale per un ancoraggio sereno prima del rientro." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Tossa al tramonto",
        boatsIntro:
          "Per il giro fino a Tossa usiamo le nostre barche con patente, comode e con un buon prendisole, che guidi con il titulín; puoi anche andarci con lo skipper nell'escursione privata. Il tragitto da Blanes è di 30-45 minuti.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, con partenze fino alle 20:00 dal Porto di Blanes. Data la distanza (30-45 min), pianifica la partenza per sfruttare l'ultima luce e rientrare con tranquillità. Su questa costa il sole tramonta dietro la terra: ciò che è spettacolare è la Vila Vella illuminata. Porta una giacca leggera.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "C'è tempo per andare e tornare da Tossa al tramonto?", a: "Sì, pianificandolo: sono 30-45 minuti per tragitto, quindi conviene prenotare diverse ore e partire con margine." },
          { q: "Cosa rende speciale il tramonto a Tossa?", a: "La Vila Vella medievale sul mare, che si illumina al calar della sera e si vede in modo unico dalla barca." },
        ],
        ctaTitle: "Prenota il tuo giro al tramonto a Tossa",
        ctaText: "Scegli data e barca con patente, e contempla la Vila Vella illuminata dal mare partendo da Blanes.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Giro in barca al tramonto sulla Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Tramonto in barca sulla Costa Brava sud da Blanes: luce dorata su scogliere, calette e la Vila Vella di Tossa. Con il titulín sui nostri motoscafi o con lo skipper nell'escursione privata.",
        h1: "Giro in barca al tramonto sulla Costa Brava",
        intro:
          "La Costa Brava sud, da Blanes a Tossa, offre nel tardo pomeriggio una successione di scogliere, calette e paesi che si accendono con la luce dorata. Dal Porto di Blanes scegli tra un giro breve nelle vicinanze o un'uscita più lunga lungo la costa.",
        spotsTitle: "I migliori angoli della costa al tramonto",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "Lo scoglio che apre la Costa Brava, a pochi minuti dal porto: il piano più semplice per l'ora dorata." },
          { name: "Cala Banys (Lloret)", description: "Scogliere suggestive che spiccano con la luce bassa, nel tratto centrale della costa." },
          { name: "Vila Vella (Tossa)", description: "Le mura medievali illuminate sul mare, la ricompensa della traversata completa con una barca con patente." },
        ],
        boatsTitle: "Quale barca scegliere a seconda di quanto lontano vuoi arrivare",
        boatsIntro:
          "Dal 1° ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) oppure esci con lo skipper. Con i nostri motoscafi con patente percorri il tratto fino a Lloret e Tossa; nell'escursione privata, il giro lo fa il nostro skipper.",
        practicalTitle: "Informazioni pratiche",
        practicalBody:
          "Stagione da aprile a ottobre, con partenze fino alle 20:00 dal Porto di Blanes. Su questa costa il sole tramonta dietro la terra: ti godrai la luce dorata e i paesi e le scogliere illuminate. Con una barca con patente arrivi a Lloret o Tossa. Porta una giacca leggera.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Dove si vede il tramonto migliore dalla barca?", a: "Vicino a Blanes, Sa Palomera; nel tratto completo, la Vila Vella di Tossa illuminata è la cosa più spettacolare." },
          { q: "Serve una barca con patente?", a: "Sì: dal 1° ottobre 2026 tutte le nostre barche a noleggio si guidano con almeno la Licencia de Navegación (titulín). Se non hai la patente, esci con lo skipper nell'escursione privata." },
        ],
        ctaTitle: "Prenota il tuo giro al tramonto sulla Costa Brava",
        ctaText: "Scegli la tua barca a seconda di quanto lontano vuoi arrivare e insegui l'ora dorata partendo da Blanes.",
      },
      fishing__locationBlanes: {
        seoTitle: "Noleggio barca per pescare a Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Esci a pescare in barca da Blanes con le nostre imbarcazioni con patente. Acque e fondali rocciosi davanti alla costa. Serve la licenza di pesca ricreativa; ti informiamo.",
        h1: "Noleggio barca per pescare a Blanes",
        intro:
          "Uscire a pescare in barca dal Porto di Blanes è un modo straordinario di godersi il mare della Costa Brava. Ti noleggiamo un'imbarcazione con patente con cui avvicinarti alle acque e ai fondali vicini alla costa per una giornata di pesca ricreativa.",
        spotsTitle: "Zone di pesca vicino a Blanes",
        spots: [
          { name: "Acque davanti a Sa Palomera", description: "I dintorni dello scoglio, con fondali rocciosi dove è abituale la pesca di scoglio a poca distanza dal porto." },
          { name: "Fondali rocciosi della costa di Blanes", description: "Tratti di roccia e sabbia davanti al litorale, accessibili per un'uscita tranquilla di mezza giornata." },
          { name: "Zona esterna della baia", description: "Acque un po' più profonde per chi cerca di tentare la fortuna fuori dal riparo della baia, sempre nel rispetto della normativa." },
        ],
        boatsTitle: "Quale barca scegliere per pescare",
        boatsIntro:
          "Per pescare usiamo le nostre barche con patente, che guidi con il titulín: hanno autonomia e portata per spostarti tra le zone di pesca e passare la giornata in comodità.",
        practicalTitle: "Informazioni pratiche e normativa",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Per pescare serve la licenza di pesca ricreativa della Catalogna, che è responsabilità del cliente. Rispetta le taglie minime, le specie protette e le zone regolamentate. L'attrezzatura da pesca non è inclusa.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Serve la licenza per pescare dalla barca?", a: "Sì. La pesca ricreativa in Catalogna richiede una licenza, che il cliente richiede e fornisce. Il noleggio della barca non la include." },
          { q: "La barca dispone di attrezzatura da pesca?", a: "No, l'attrezzatura da pesca non è inclusa; ti noleggiamo l'imbarcazione con patente per la tua uscita." },
        ],
        ctaTitle: "Prenota la tua uscita di pesca a Blanes",
        ctaText: "Scegli data e barca con patente, e prepara la tua giornata di pesca ricreativa partendo dal Porto di Blanes.",
      },
      fishing__locationLloret: {
        seoTitle: "Noleggio barca per pescare a Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Pesca ricreativa in barca a Lloret de Mar da Blanes (~25 min con barca con patente). Fondali rocciosi davanti alla costa. Licenza di pesca a carico del cliente.",
        h1: "Noleggio barca per pescare a Lloret de Mar",
        intro:
          "La costa di Lloret de Mar, di scogliere e fondali rocciosi, offre buone zone per la pesca ricreativa. Partendo da Blanes con una barca con patente arrivi in circa 25 minuti e disponi di autonomia per spostarti tra i punti.",
        spotsTitle: "Zone di pesca vicino a Lloret",
        spots: [
          { name: "Fondali di Cala Banys", description: "Tratto di scogliere e roccia dove è abituale la pesca di scoglio, davanti alla costa di Lloret." },
          { name: "Acque di Fenals", description: "Zona un po' più aperta accanto alla punta di Fenals, per provare diverse tecniche in una giornata." },
          { name: "Litorale tra Lloret e Tossa", description: "Costa rocciosa e poco urbanizzata con fondali interessanti, sempre nel rispetto delle zone regolamentate." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Lloret a pescare",
        boatsIntro:
          "Lloret si trova oltre le 2 miglia, quindi si raggiunge con una delle nostre barche con patente, con autonomia per spostarti tra le zone di pesca. Il tragitto da Blanes è di circa 25 minuti.",
        practicalTitle: "Informazioni pratiche e normativa",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Serve la licenza di pesca ricreativa della Catalogna (a carico del cliente). Rispetta taglie minime, specie protette e zone regolamentate. L'attrezzatura da pesca non è inclusa.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Quanto si impiega da Blanes a Lloret in barca?", a: "Circa 25 minuti con una barca con patente, quelle che usiamo per le uscite di pesca." },
          { q: "Serve la licenza di pesca?", a: "Sì, la licenza di pesca ricreativa della Catalogna la fornisce il cliente; il noleggio della barca non la include." },
        ],
        ctaTitle: "Prenota la tua uscita di pesca a Lloret",
        ctaText: "Scegli data e barca con patente, e prepara la tua giornata di pesca davanti a Lloret partendo da Blanes.",
      },
      fishing__locationTossa: {
        seoTitle: "Noleggio barca per pescare a Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Pesca ricreativa in barca vicino a Tossa de Mar da Blanes (30-45 min con barca con patente). Attenzione: parte del litorale è riserva protetta dove la pesca è limitata.",
        h1: "Noleggio barca per pescare a Tossa de Mar",
        intro:
          "Le acque di Tossa de Mar sono celebri per la loro ricchezza, in buona parte grazie alla loro protezione. Da Blanes sono circa 30-45 minuti con una barca con patente, ma conviene tenere ben presente che parte di questo litorale è zona protetta con la pesca limitata.",
        spotsTitle: "Zone di pesca e aree protette a Tossa",
        spots: [
          { name: "Acque esterne alla riserva", description: "La pesca ricreativa è possibile solo fuori dalle zone protette; informati sui limiti vigenti prima di calare le lenze." },
          { name: "Litorale tra Lloret e Tossa", description: "Tratti di roccia fuori dall'area protetta dove la pesca di scoglio è consentita con licenza." },
          { name: "Riserva marina di Tossa (protetta)", description: "Una fascia del suo litorale è protetta e la pesca è limitata o vietata: rispettala sempre." },
        ],
        boatsTitle: "Quale barca scegliere per arrivare a Tossa",
        boatsIntro:
          "Il viaggio a Tossa si fa con una delle nostre barche con patente, con autonomia per la giornata. Il tragitto da Blanes è di 30-45 minuti.",
        practicalTitle: "Informazioni pratiche e normativa",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Parte del litorale di Tossa è zona protetta dove la pesca è limitata: rispetta i suoi limiti. Serve la licenza di pesca ricreativa della Catalogna (a carico del cliente) e devi rispettare taglie e specie. L'attrezzatura da pesca non è inclusa.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Si può pescare a Tossa de Mar?", a: "Solo fuori dalle zone protette e con licenza di pesca ricreativa. Parte del litorale è riserva dove la pesca è limitata o vietata." },
          { q: "Si arriva con una barca senza patente?", a: "No. Dal 1° ottobre 2026 serve almeno la Licencia de Navegación (titulín) per noleggiare; con essa ci arrivi in 30-45 minuti da Blanes." },
        ],
        ctaTitle: "Prenota la tua uscita di pesca vicino a Tossa",
        ctaText: "Scegli data e barca con patente, rispetta le zone protette e prepara la tua giornata di pesca partendo da Blanes.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Noleggio barca per pescare sulla Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Pesca ricreativa in barca sulla Costa Brava sud da Blanes. Barche con patente per spostarti tra le zone. Licenza di pesca a carico del cliente; rispetta le aree protette.",
        h1: "Noleggio barca per pescare sulla Costa Brava",
        intro:
          "La Costa Brava sud, da Blanes a Tossa, alterna fondali rocciosi, punte e acque aperte che la rendono una buona destinazione di pesca ricreativa. Dal Porto di Blanes ti noleggiamo una barca con patente per spostarti tra le diverse zone.",
        spotsTitle: "Zone di pesca sulla Costa Brava sud",
        spots: [
          { name: "Acque davanti a Blanes", description: "Fondali rocciosi vicino al porto, il punto di partenza più semplice per un'uscita di mezza giornata." },
          { name: "Litorale di Lloret", description: "Scogliere e roccia intorno a Cala Banys e Fenals, con buone zone di pesca di scoglio." },
          { name: "Costa di Tossa (con riserva protetta)", description: "Acque ricche, ma con una fascia protetta dove la pesca è limitata: pesca solo al di fuori di essa." },
        ],
        boatsTitle: "Quale barca scegliere per pescare lungo la costa",
        boatsIntro:
          "Per la pesca usiamo barche con patente, con l'autonomia necessaria per percorrere la costa tra le zone. Basta la Licencia de Navegación (titulín), che si ottiene in 1 giorno senza esame.",
        practicalTitle: "Informazioni pratiche e normativa",
        practicalBody:
          "Stagione da aprile a ottobre, partenze dalle 09:00 alle 20:00 dal Porto di Blanes. Serve la licenza di pesca ricreativa della Catalogna (a carico del cliente). Rispetta le taglie minime, le specie protette e, in modo particolare, le zone regolamentate come la riserva di Tossa. L'attrezzatura da pesca non è inclusa.",
        faqTitle: "Domande frequenti",
        faq: [
          { q: "Cosa mi serve per pescare dalla barca?", a: "La licenza di pesca ricreativa della Catalogna, che fornisce il cliente, e rispettare la normativa su taglie, specie e zone protette." },
          { q: "Dove si può pescare sulla Costa Brava sud?", a: "Sui fondali rocciosi davanti a Blanes e Lloret, sempre fuori dalle aree protette come parte del litorale di Tossa." },
        ],
        ctaTitle: "Prenota la tua uscita di pesca sulla Costa Brava",
        ctaText: "Scegli la tua barca con patente, rispetta la normativa e le zone protette, e prepara la tua giornata di pesca partendo da Blanes.",
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Glossario Nautico, Noleggio Barche Costa Brava | Costa Brava Rent a Boat',
      description: 'Glossario dei termini nautici essenziali: LNB, PER, PNB, nodi, miglia nautiche, lunghezza, ancoraggio, calette e parti della barca. Dizionario pratico per noleggiare una barca a Blanes.',
      keywords: 'glossario nautico, cosa è LNB, cosa è PER, cosa è PNB, miglia nautiche, nodi, lunghezza, ancorare, glossario barche',
    },
    breadcrumbName: 'Glossario Nautico',
    h1: 'Glossario Nautico',
    intro: '{count} termini essenziali per noleggiare una barca sulla Costa Brava. Patenti nautiche, unità di misura, parti della barca e vocabolario marino.',
    filterAll: 'Tutti',
    ctaTitle: 'Pronto a noleggiare la tua barca?',
    ctaDesc: "Ora che conosci la terminologia, scegli la tua barca per esplorare la Costa Brava: con il titulín o con lo skipper.",
    ctaFleet: 'Vedi la flotta',
    ctaFaq: 'Domande frequenti',
    schemaName: 'Glossario nautico, Noleggio barche Costa Brava',
    schemaDescription: 'Definizioni dei termini nautici essenziali per noleggiare una barca sulla Costa Brava: patenti nautiche, unità di misura, parti della barca e terminologia marittima.',
    categories: {
      titulacion: 'Patenti nautiche',
      unidad: 'Unità di misura',
      accion: 'Azioni',
      parte: 'Parti della barca e costa',
      equipamiento: 'Equipaggiamento',
      seguridad: 'Sicurezza a bordo',
      meteo: 'Meteorologia e mare',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Patente nautica spagnola minima riconosciuta dal RD 875/2014. Permette di condurre imbarcazioni fino a 6 metri di lunghezza, con motore adeguato allo scafo e fino a 2 miglia nautiche dalla costa, in orario diurno. È la patente minima richiesta per le barche con licenza della nostra flotta (Mingolla Brava 19, Trimarchi 57S e Pacific Craft 625). Senza esame: la scuola nautica autorizzata certifica la formazione e rilascia il titolo sotto la propria responsabilità.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Patente nautica spagnola superiore alla LN. Permette di condurre imbarcazioni fino a 8 metri di lunghezza e fino a 5 miglia dalla costa. Consigliata per chi desidera maggiore flessibilità di zona. Valida a vita dopo aver superato l\'esame teorico + corso pratico.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Patente nautica spagnola superiore alla LNB. Permette di condurre imbarcazioni fino a 15 metri di lunghezza e fino a 12 miglia dalla costa. Richiede esame teorico + pratica di navigazione + radiocomunicazioni.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Vecchia patente nautica sostituita nel 2014 dalla LNB. Permette di condurre imbarcazioni fino a 8 metri fino a 5 miglia. Chi la possiede può continuare a utilizzarla senza doverla aggiornare alla LNB.',
        category: 'titulacion',
      },
      {
        term: 'Miglia nautica',
        definition: 'Unità di distanza marittima internazionale equivalente a 1.852 metri (1,852 km). In Spagna le imbarcazioni senza licenza possono navigare fino a un massimo di 2 miglia nautiche dalla costa (3,7 km).',
        category: 'unidad',
      },
      {
        term: 'Nodo',
        definition: 'Unità di velocità marittima equivalente a 1 miglio nautico all\'ora (1,852 km/h). Le imbarcazioni senza licenza sono limitate a 5 nodi (9,3 km/h). Le barche con licenza possono raggiungere velocità molto superiori.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Lunghezza totale della barca, misurata da prua a poppa. Unità: metri. In Spagna, la lunghezza determina la patente nautica minima: fino a 5m può non richiedere patente, fino a 8m richiede LNB, fino a 15m richiede PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Larghezza massima della barca, misurata da un lato all\'altro nel suo punto più largo. Unità: metri. Insieme alla lunghezza definisce la stabilità e lo spazio disponibile a bordo.',
        category: 'unidad',
      },
      {
        term: 'CV (cavalli vapore)',
        definition: 'Unità di potenza del motore marino. Le barche senza licenza in Spagna sono limitate a 15 CV. Le barche con licenza hanno tipicamente 40-150 CV, consentendo una navigazione più veloce e una maggiore autonomia.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'Azione di fermare la barca gettando l\'ancora sul fondo marino per mantenerla ferma in una cala o zona senza ormeggio. Richiede di scegliere un fondale sabbioso (non roccioso), filare cavo sufficiente (3-4 volte la profondità) e verificare che l\'ancora tenga.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Piccola insenatura riparata sulla costa, tipicamente circondata da scogliere o vegetazione. Nella Costa Brava esistono decine di calette accessibili solo via mare, con acque cristalline e fondali rocciosi ideali per lo snorkeling.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Impianto portuale destinato a imbarcazioni da diporto con ormeggi, servizi di carburante, acqua, elettricità e rimessaggio. Il Porto di Blanes (Girona) è il porto turistico nautico di riferimento nella Costa Brava Sud.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Parte anteriore della barca, opposta alla poppa. Nelle barche da diporto ospita solitamente il prendisole principale e la luce di navigazione bianca.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Parte posteriore della barca, opposta alla prua. Ospita il motore fuoribordo, la scaletta da bagno e tipicamente la zona con il tavolo centrale.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Lato destro della barca guardando da poppa verso prua. Si identifica con la luce verde di navigazione. Regola d\'oro: \'Estribor = destro\' (entrambi iniziano con la stessa lettera in spagnolo).',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Lato sinistro della barca guardando da poppa verso prua. Si identifica con la luce rossa di navigazione.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Tendalino apribile che copre il pozzetto della barca fornendo ombra. Essenziale per la navigazione con bambini o in estate.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Zona imbottita della barca destinata a sdraiarsi al sole, tipicamente a prua o a poppa. Le barche premium hanno prendisole doppio (prua e poppa).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Zona centrale della barca dove si trovano i sedili, il posto di comando e il tavolo. È lo spazio operativo della barca durante la navigazione.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Patente nautica spagnola superiore al PER. Permette di condurre imbarcazioni fino a 24 metri di lunghezza e fino a 150 miglia dalla costa. Amplia il PER con navigazione, meteorologia e inglese tecnico. Non serve per nessuna barca della nostra flotta, ma è il riferimento per la navigazione d\'altura.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Profondità necessaria a una barca per galleggiare senza toccare il fondo, misurata dalla linea di galleggiamento fino al punto più basso della chiglia o dell\'elica. Unità: metri. Le imbarcazioni da diporto leggere hanno pescaggi ridotti, il che permette di avvicinarsi a calette poco profonde.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Direzione verso cui naviga la barca, misurata in gradi (0° a 360°) rispetto al nord: 0°/360° nord, 90° est, 180° sud, 270° ovest. Mantenere una rotta costante è la base della navigazione tra Blanes e le calette della Costa Brava.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'Distanza percorsa o navigazione effettuata in un giorno. Nella navigazione da diporto costiera si usa in modo colloquiale per riferirsi all\'uscita o alla giornata di mare completa.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Antica unità di profondità equivalente a 1,8288 metri (6 piedi). Compare ancora in alcune carte nautiche e tra i marinai per riferirsi al fondale o alla lunghezza di cavo filato quando si getta l\'ancora.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Manovra di avvicinamento e ormeggio della barca a una banchina, pontile o molo. Richiede di controllare la velocità, anticipare vento e corrente e proteggere lo scafo con i parabordi.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'Mollare le cime che tengono la barca all\'ormeggio per iniziare la navigazione; il contrario di ormeggiare. Colloquialmente, \'largar amarras\' equivale a salpare.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'Cambiare la rotta della barca girando la prua verso un lato. Descrive anche la rotazione completa per invertire la direzione di marcia.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Affrontare il maltempo o il mare grosso mantenendo la barca con la prua o la mascone al moto ondoso e a bassa velocità, per ridurre al minimo il rollio e i colpi di mare.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Comandi di macchina. \'Dar avante\' significa spingere la barca in avanti; \'dar atrás\' (o indietreggiare) significa spingerla all\'indietro. Essenziali nelle manovre in porto e quando si getta l\'ancora.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'Orientare la prua della barca verso un punto specifico: il moto ondoso, il vento o la rotta desiderata. Mettere la prua al mare è la tecnica base per navigare in sicurezza quando ci sono onde.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Elemento longitudinale alla base dello scafo che conferisce stabilità e rigidità alla barca e riduce la deriva laterale. Nelle imbarcazioni leggere a motore è poco pronunciata.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Corpo o struttura galleggiante della barca, che la mantiene a galla e sostiene tutti gli altri elementi. Il materiale più comune nel diporto è la vetroresina; esistono anche scafi in alluminio o legno.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Elemento mobile situato sotto la poppa che, ruotando, devia il flusso dell\'acqua e fa cambiare rotta alla barca. Si governa con il volante o la barra del posto di comando.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Elemento rotante a pale che, azionato dal motore, spinge la barca spostando l\'acqua. Nei motori fuoribordo è integrata nella coda del motore.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Zona del fianco della barca prossima alla prua, tra questa e il mascone. Si parla di mascone di babordo o di dritta; \'mare di mascone\' è il moto ondoso che arriva da quella zona.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Zona del fianco della barca prossima alla poppa, tra il mascone e la poppa. Si parla di giardinetto di babordo o di dritta.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Linea in cui la superficie dell\'acqua tocca lo scafo con la barca a galla e con il suo carico normale. Separa l\'opera viva (sommersa) dall\'opera morta (emersa).',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Elemento metallico che si getta sul fondo marino, collegato alla barca da catena o cima, per ancorarsi e mantenere la posizione. Il grappino è un tipo di ancora leggera a più marre tipica delle imbarcazioni piccole.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Nome marinaro di ogni corda a bordo: non si dice mai \'corda\'. Le cime servono per ormeggiare, ancorare, rimorchiare o fissare elementi della barca.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Elementi cilindrici o sferici, normalmente gonfiabili, che si appendono al fianco per proteggere lo scafo da urti contro la banchina o altre imbarcazioni durante l\'ormeggio.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'Elemento metallico a forma di T fissato in coperta dove si fissano le cime di ormeggio. Permette di assicurare e mollare la cima rapidamente.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Strumento che misura la profondità dell\'acqua sotto lo scafo emettendo ultrasuoni e misurando l\'eco del fondale. Indispensabile per ancorare in sicurezza ed evitare di incagliarsi.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'Il GPS fornisce la posizione della barca via satellite; il plotter la rappresenta su una carta nautica elettronica con profondità, boe e pericoli. La carta nautica è la mappa ufficiale del mare.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Dispositivo individuale di galleggiamento obbligatorio a bordo, uno per persona. Mantiene a galla chi cade in acqua. Il suo uso è obbligatorio in situazioni di rischio e fortemente consigliato per minori e non nuotatori.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Salvagente circolare che si lancia a una persona caduta in acqua perché vi si aggrappi mentre la si recupera. Solitamente ha una sagola (cima) e, in alcuni casi, luce di localizzazione.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Emergenza in cui una persona cade in mare. La manovra consiste nel segnalare l\'infortunato, non perderlo di vista, lanciare un salvagente e tornare indietro con la prua orientata con cautela per recuperarlo sottovento.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Materiale di sicurezza pirotecnico (razzi a mano, razzi con paracadute, segnali fumogeni) per chiedere aiuto ed essere localizzati in caso di emergenza in mare.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'Radio in altissima frequenza per comunicazioni marittime. Il canale 16 è la frequenza internazionale di soccorso, urgenza e chiamata, monitorata dalla Guardia Costiera.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Kit di materiale sanitario, obbligatorio secondo la zona di navigazione, per curare mal di mare, tagli, scottature solari e piccole emergenze durante l\'uscita.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Vento forte, freddo e secco da nord caratteristico del Golfo del Leone e del nord della Costa Brava. Può alzarsi rapidamente e rendere difficile la navigazione; conviene consultare le previsioni prima di partire da Blanes.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Vento da sud-ovest tipico dei pomeriggi estivi nella Costa Brava, associato alla brezza marina. Di solito è moderato e rinfrescante, anche se può increspare il mare nel pomeriggio.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'Vento da sud (mezzogiorno) sulla costa catalana. Caldo e umido, solitamente annuncia cambio di tempo e aumento del moto ondoso.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Moto ondoso formato da vento lontano o già passato che arriva alla costa come onde lunghe e regolari, anche senza vento locale. Può rendere scomodo l\'ancoraggio in calette esposte.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'Stati del mare secondo l\'altezza delle onde: \'mare increspato\' sono onde molto piccole (fino a 0,5 m) e \'mare mosso\' onde da 0,5 a 1,25 m. Sono termini del bollettino meteorologico marino.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Segnalazione da spiaggia: bandiera verde (balneazione consentita), gialla (prudenza, balneazione con limitazioni) e rossa (balneazione vietata). Orientano anche sulle condizioni del mare per uscire in barca.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Previsione specifica per il mare (vento, stato del mare, visibilità e fenomeni) emessa dall\'AEMET per zone. Consultarlo prima di ogni uscita è la prima regola di sicurezza.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Jet ski',
    requestCta: 'Prenota',
    fromLabel: 'da',
    modal: {
      title: 'Richiedi il tuo jet ski',
      subtitle: 'Scegli la fascia oraria e ti confermiamo la disponibilità.',
      slot: 'Fascia oraria',
      date: 'Data preferita',
      datePlaceholder: 'Che giorno ti piacerebbe?',
      people: 'Persone',
      name: 'Nome',
      namePlaceholder: 'Il tuo nome e cognome',
      firstName: 'Nome',
      firstNamePlaceholder: 'Nome',
      lastName: 'Cognome',
      lastNamePlaceholder: 'Cognome',
      phone: 'Telefono / WhatsApp',
      email: 'Email',
      emailHint: 'Facoltativo',
      submit: 'Invia richiesta',
      submitting: 'Invio in corso...',
      reassurance: 'Senza impegno · ti confermiamo via WhatsApp o email',
      whatsappDirect: 'Preferisco scrivere su WhatsApp',
      successTitle: 'Premi invia su WhatsApp!',
      successText: 'Abbiamo aperto WhatsApp con la tua richiesta. Premi Invia e ti confermiamo la disponibilità a breve.',
      errorText: 'Non siamo riusciti a inviare la tua richiesta. Riprova o scrivici su WhatsApp.',
      requiredError: 'Per favore, completa il tuo nome e telefono.',
    },
  },
  jetskiHub: {
    "seoTitle": "Noleggio moto d'acqua a Blanes (Costa Brava) | Senza patente",
    "navLabel": "Moto d'acqua",
    "hero": {
      "title": "Noleggio moto d'acqua a Blanes",
      "subtitle": "Guida una moto d'acqua senza patente sulla Costa Brava: circuito segnalato davanti a Blanes o escursione guidata a Tossa de Mar. Giubbotto e carburante inclusi.",
      "cta": "Vedi le esperienze",
    },
    "intro": "Due modi per goderti la moto d'acqua senza patente dal porto di Blanes. Scegli il circuito per un primo approccio o l'escursione guidata, con un istruttore, per percorrere la costa fino a Tossa de Mar.",
    "productsTitle": "Le nostre esperienze in moto d'acqua",
    "faqTitle": "Domande frequenti",
    "pricesTitle": "Prezzi del noleggio moto d'acqua a Blanes",
    "guide": [
      {
        "title": "Circuito o escursione? Come scegliere",
        "text": "Se non hai mai guidato una moto d'acqua o hai poco tempo, inizia dal circuito: da 15 minuti, in una zona delimitata da boe davanti a Blanes e al tuo ritmo. Se ti senti sicuro e vuoi vedere la costa, l'escursione con istruttore ti porta lungo le calette di Blanes e Lloret de Mar in direzione di Tossa de Mar, in 1 o 2 ore."
      },
      {
        "title": "Moto d'acqua senza patente in Costa Brava",
        "text": "Per guidare una moto d'acqua da solo in Spagna serve una patente nautica. Senza patente ci sono due modi per farlo, e sono proprio i due che offriamo: in un circuito delimitato da boe o in un'escursione guidata da un istruttore qualificato. Basta avere 18 anni per guidare e portare la carta d'identità o il passaporto."
      },
      {
        "title": "Se alloggi a Lloret, Malgrat, Santa Susanna o Tossa",
        "text": "Blanes è a pochi minuti in auto da Lloret de Mar, Malgrat de Mar e Santa Susanna, e ha una stazione ferroviaria sulla linea R1 di Rodalies. Prenota da qui e ti inviamo su WhatsApp il punto di ritrovo esatto."
      },
      {
        "title": "E l'eFoil?",
        "text": "Se hai voglia di qualcosa di diverso, prova l'eFoil: una tavola elettrica che si solleva sull'acqua grazie a un'ala immersa. Lezione con istruttore da 30 minuti, senza patente e senza esperienza."
      },
      {
        "title": "Stagione e prenotazioni",
        "text": "Le moto d'acqua escono dalla primavera all'autunno, quando le condizioni del mare lo permettono. A luglio e agosto le fasce orarie si riempiono in fretta: invia la tua richiesta con qualche giorno di anticipo e ti confermiamo la disponibilità su WhatsApp, senza impegno."
      }
    ],
    "faq": [
      {
        "q": "Serve la patente per la moto d'acqua?",
        "a": "No. Nessuna delle nostre esperienze richiede la patente: nel circuito guidi in una zona delimitata e nell'escursione ti accompagna un istruttore qualificato."
      },
      {
        "q": "Quante persone possono salire per moto d'acqua?",
        "a": "Tra 1 e 2 persone per moto d'acqua, a seconda dell'esperienza che scegli."
      },
      {
        "q": "Da dove partono?",
        "a": "Dal porto di Blanes (Girona), allo stesso pontile delle nostre barche."
      },
      {
        "q": "Che età bisogna avere?",
        "a": "18 anni per guidare. I passeggeri possono salire dai 14 anni; se minorenni, con l'autorizzazione del padre, della madre o del tutore legale."
      },
      {
        "q": "Quali documenti servono?",
        "a": "La carta d'identità o il passaporto è obbligatorio il giorno dell'attività. Non servono patente né esperienza."
      },
      {
        "q": "Cosa devo portare?",
        "a": "Costume, asciugamano e crema solare. Nei mesi più freschi, una maglia termica o una muta. Il giubbotto di salvataggio lo forniamo noi."
      },
      {
        "q": "Cosa succede se il tempo è brutto?",
        "a": "Se le condizioni del mare non permettono di uscire, cerchiamo un'altra data senza alcun costo."
      },
      {
        "q": "Come si prenota?",
        "a": "Scegli l'esperienza e la fascia oraria, indica la data e invia la richiesta. Ti confermiamo la disponibilità su WhatsApp; fino ad allora non c'è alcun impegno."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil a Blanes",
      "seoTitle": "eFoil a Blanes: lezione con istruttore, senza patente",
      "hero": {
        "title": "E-Foil a Blanes",
        "subtitle": "Vola sull'acqua su una tavola elettrica con idrofoil. Con istruttore, senza patente e senza esperienza."
      },
      "chips": [
        "Senza patente",
        "Istruttore incluso",
        "Da 30 minuti",
        "1 persona"
      ],
      "intro": "L'e-foil è una tavola con un'ala immersa e un motore elettrico: appena prende velocità si solleva e navighi sopra l'acqua, in silenzio. L'istruttore esce con te dalla spiaggia e ti insegna da zero, non serve alcun corso precedente. Ci sono anche pacchetti da 5 e 10 ore per continuare a migliorare; chiedici su WhatsApp.",
      "faq": [
        {
          "q": "Serve la patente o esperienza?",
          "a": "No. Non servono titoli né sessioni precedenti: l'istruttore ti insegna da zero durante la lezione."
        },
        {
          "q": "C'è un'età minima?",
          "a": "Non c'è limite di età. I minori hanno bisogno del consenso di un genitore o tutore legale."
        },
        {
          "q": "Cosa devo portare?",
          "a": "Solo il costume. Nei mesi freddi, una maglia termica o una muta. Giubbotto e materiale di sicurezza li forniamo noi."
        },
        {
          "q": "C'è una cauzione?",
          "a": "Sì, 20€ per e-foil il giorno dell'attività, restituiti al termine con lo stesso metodo di pagamento."
        },
        {
          "q": "E se il tempo peggiora?",
          "a": "L'attività può essere rinviata per motivi meteo e fissiamo un'altra data senza costi."
        },
        {
          "q": "È difficile imparare?",
          "a": "Meno di quanto sembri. Il motore elettrico fa la fatica e l'istruttore ti guida passo dopo passo: la maggior parte delle persone riesce a decollare già nella prima sessione."
        },
        {
          "q": "Possiamo venire in due?",
          "a": "Sì. Oltre alle sessioni individuali da 30 e 60 minuti, c'è una modalità tandem da 60 minuti per due persone."
        },
        {
          "q": "Cosa succede se arrivo in ritardo?",
          "a": "Meglio arrivare puntuali: ogni sessione ha un orario fisso e un ritardo può far perdere la prenotazione."
        }
      ],
      "howTitle": "Com'è la lezione di eFoil",
      "how": [
        "L'eFoil è una tavola con un albero e un'ala immersa sott'acqua, spinta da un motore elettrico che controlli con un telecomando wireless. Prendendo velocità, l'ala solleva la tavola e navighi sopra l'acqua, quasi in silenzio.",
        "La lezione inizia sulla spiaggia di Blanes. L'istruttore ti spiega il telecomando e la postura, poi entri in acqua sdraiato o in ginocchio sulla tavola. Quando ti senti a tuo agio, ti alzi in piedi e decolli.",
        "Puoi scegliere 30 o 60 minuti, oppure la modalità tandem da 60 minuti per due persone. Se vuoi continuare a migliorare, ci sono pacchetti da 5 e 10 ore: chiedici su WhatsApp."
      ],
      "requirements": [
        "Nessuna età minima: i minori hanno bisogno dell'autorizzazione del padre, della madre o del tutore legale",
        "Carta d'identità o passaporto obbligatorio il giorno dell'attività",
        "Cauzione di 20€ per eFoil, restituita al termine",
        "Senza patente né esperienza"
      ],
      "included": [
        "Istruttore per tutta la sessione",
        "Tavola eFoil e batteria",
        "Giubbotto e materiale di sicurezza",
        "Assicurazione di responsabilità civile"
      ]
    },
    pricePerTwo: "1 persona · {price}€ per 2",
    requirementsTitle: "Requisiti",
    priceColDuration: "Durata",
    priceColOne: "1 persona",
    priceColTwo: "2 persone",
    moreTitle: "Altre esperienze in acqua",
    specCapacity: "1-2 persone",
    "fromLabel": "da",
    "ctaRequest": "Prenota",
    "slotsTitle": "Fasce orarie e prezzi",
    "includedTitle": "Cosa include",
    "faqTitle": "Domande frequenti",
    "reassurance": "Senza impegno · confermiamo via WhatsApp",
    "circuito": {
      "navLabel": "Circuito in Moto d'Acqua",
      "seoTitle": "Circuito in moto d'acqua a Blanes senza patente | 15-60 min",
      "hero": {
        "title": "Circuito in Moto d'Acqua a Blanes",
        "subtitle": "Prendi i comandi di una moto d'acqua su un percorso delimitato davanti a Blanes. Senza patente, da 15 minuti."
      },
      "chips": [
        "Nessuna patente necessaria",
        "1-2 persone",
        "Da 15 min"
      ],
      "intro": "La tua prima volta in moto d'acqua, senza pensieri: ti spieghiamo tutto e guidi in una zona sicura davanti al porto di Blanes.",
      "faq": [
        {
          "q": "Serve la patente?",
          "a": "No. Il circuito si svolge in una zona delimitata e segnalata davanti al porto di Blanes."
        },
        {
          "q": "Quante persone per moto d'acqua?",
          "a": "Fino a 2 persone per moto d'acqua."
        },
        {
          "q": "Età minima?",
          "a": "18 anni per guidare. I passeggeri possono salire dai 14 anni; se minorenni, con l'autorizzazione del padre, della madre o del tutore legale."
        },
        {
          "q": "Cosa devo portare?",
          "a": "Costume, asciugamano, crema solare e la carta d'identità o il passaporto. Nei mesi più freschi, una maglia termica o una muta. Il giubbotto lo forniamo noi."
        },
        {
          "q": "Cosa succede se il tempo è brutto?",
          "a": "Se le condizioni del mare non permettono di uscire, cerchiamo un'altra data senza alcun costo."
        },
        {
          "q": "Posso avere foto o video?",
          "a": "Sì, c'è un pacchetto foto e video da prenotare in anticipo. Richiedilo quando invii la richiesta."
        },
        {
          "q": "Che differenza c'è con l'escursione?",
          "a": "Nel circuito guidi liberamente in una zona delimitata da boe davanti a Blanes. Nell'escursione esci in mare aperto in fila dietro a un istruttore, lungo la costa in direzione di Tossa de Mar."
        }
      ],
      "howTitle": "Com'è il circuito",
      "how": [
        "Prima di partire, l'istruttore ti fa un briefing di sicurezza a terra: come si accelera e si frena, come si curva e quali segnali vedrai in acqua. Indossi il giubbotto omologato e ti accompagniamo fino alla moto.",
        "Il circuito è una zona delimitata e segnalata davanti a Blanes, pensata per imparare a guidare senza traffico di barche intorno. Guidi tu dal primo minuto, al tuo ritmo, con l'istruttore che sorveglia dall'acqua.",
        "Se è la tua prima volta, 15 o 30 minuti bastano per prendere confidenza. Con 45 o 60 minuti hai il tempo di scioglierti e goderti la velocità. Se siete in due, potete salire insieme sulla stessa moto."
      ],
      "requirements": [
        "18 anni per guidare la moto d'acqua",
        "Passeggeri dai 14 anni, con autorizzazione del padre, della madre o del tutore se minorenni",
        "Carta d'identità o passaporto obbligatorio il giorno dell'attività",
        "Senza patente né esperienza"
      ],
      "included": [
        "Giubbotto di salvataggio omologato",
        "Briefing di sicurezza",
        "Circuito delimitato sorvegliato da un istruttore",
        "Carburante",
        "Assicurazione di responsabilità civile"
      ]
    },
    "excursion": {
      "navLabel": "Escursione in Moto d'Acqua con Istruttore",
      "seoTitle": "Escursione in moto d'acqua da Blanes a Tossa con istruttore",
      "hero": {
        "title": "Escursione in Moto d'Acqua da Blanes a Tossa",
        "subtitle": "Percorri la Costa Brava in moto d'acqua accompagnato da un istruttore qualificato, su un itinerario guidato da Blanes a Tossa de Mar. Senza patente."
      },
      "chips": [
        "Nessuna patente necessaria",
        "Guida fino a Tossa",
        "Carburante incluso",
        "1-2 persone"
      ],
      "intro": "Un itinerario guidato tra le calette e le scogliere della Costa Brava, con un istruttore al tuo fianco per tutto il tempo. Carburante e assicurazione inclusi.",
      "faq": [
        {
          "q": "Serve la patente?",
          "a": "No. Sei accompagnato da un istruttore qualificato per tutta l'escursione."
        },
        {
          "q": "Cosa include?",
          "a": "Carburante, assicurazione RC, istruttore/guida, giubbotto e briefing di sicurezza."
        },
        {
          "q": "Quanto dura?",
          "a": "C'è un'opzione di 1 ora o 2 ore verso Tossa de Mar."
        },
        {
          "q": "Da che età?",
          "a": "18 anni per guidare. I passeggeri possono salire dai 14 anni; se minorenni, con l'autorizzazione del padre, della madre o del tutore legale."
        },
        {
          "q": "Serve esperienza?",
          "a": "No. Prima di partire ricevi un briefing di sicurezza e per tutto il percorso segui l'istruttore, che detta il ritmo e l'itinerario."
        },
        {
          "q": "Cosa devo portare?",
          "a": "Costume, asciugamano, crema solare e la carta d'identità o il passaporto. Nei mesi più freschi, una maglia termica o una muta."
        },
        {
          "q": "Cosa succede se il tempo è brutto?",
          "a": "Se le condizioni del mare non permettono di uscire, cerchiamo un'altra data senza alcun costo."
        },
        {
          "q": "Posso avere foto o video?",
          "a": "Sì, c'è un pacchetto foto e video da prenotare in anticipo. Richiedilo quando invii la richiesta."
        }
      ],
      "howTitle": "Com'è l'escursione",
      "how": [
        "Partite in gruppo da Blanes con un istruttore qualificato che apre la rotta. Le moto d'acqua navigano in fila dietro di lui, mantenendo la distanza di sicurezza, e tu guidi la tua in ogni momento.",
        "La rotta segue la costa verso nord: Sa Palomera, le calette di Blanes, la costa di Lloret de Mar e le scogliere in direzione di Tossa de Mar. Fin dove si arriva dipende dalla durata che scegli e dalle condizioni del mare: l'istruttore adatta il percorso.",
        "È il modo per vedere la Costa Brava dall'acqua senza patente né esperienza: il briefing iniziale ti spiega tutto il necessario per guidare in sicurezza."
      ],
      "requirements": [
        "18 anni per guidare la moto d'acqua",
        "Passeggeri dai 14 anni, con autorizzazione del padre, della madre o del tutore se minorenni",
        "Carta d'identità o passaporto obbligatorio il giorno dell'attività",
        "Senza patente né esperienza"
      ],
      "included": [
        "Istruttore qualificato che guida la rotta",
        "Carburante",
        "Assicurazione di responsabilità civile",
        "Giubbotto di salvataggio omologato",
        "Briefing di sicurezza"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: 10 % sul noleggio della tua barca a Blanes nel 2027",
    seoDescription: "Ottieni il tuo codice personale ADIOSPEDRO: 10 % sul prezzo di noleggio della tua barca a Blanes per il 2027.",
    hero: { title: "Ciao, Pedro. 10 % sulla tua barca del 2027.", subtitle: "Ottieni il tuo codice personale ADIOSPEDRO e richiedi la tua barca a Blanes con il 10 % di sconto sul noleggio.", cta: "Voglio il mio codice" },
    facts: ["10 % sul noleggio della barca", "Per noleggi nel 2027", "Richieste fino al 31 marzo"],
    form: {
      title: "Vuoi il tuo codice?",
      subtitle: "Compila i tuoi dati e generiamo il tuo codice personale.",
      name: "Il tuo nome",
      email: "La tua email",
      phone: "Cellulare (WhatsApp)",
      instagram: "Il tuo utente Instagram (@utente)",
      marketing: "Voglio ricevere novità e offerte di Costa Brava Rent a Boat via email. È facoltativo: il codice è tuo comunque.",
      privacy: "I dati devono essere reali: li verificheremo quando riscatterai lo sconto. Usiamo i tuoi dati per generare il codice e gestire questa promozione. Titolare: DAMAR COSTA BRAVA S.L. Maggiori informazioni nell'",
      privacyLink: "informativa sulla privacy",
      submit: "Ottieni il mio codice",
      submitting: "Generazione...",
      errName: "Scrivi il tuo nome",
      errEmail: "Controlla l'email",
      errPhone: "Inserisci un cellulare spagnolo valido: 9 cifre che iniziano con 6 o 7.",
      errInstagram: "Inserisci il tuo utente Instagram (lettere, numeri, punti e trattini bassi).",
      errGeneric: "Non siamo riusciti a generare il tuo codice. Riprova tra un momento.",
    },
    success: {
      title: "Il tuo codice è pronto",
      text: "Copialo e mandaci un messaggio WhatsApp così resta registrato. Si applicherà da solo scegliendo una data del 2027.",
      whatsapp: "Avvisa Costa Brava",
      waMessage: "Ciao, sono {name}. Ho appena ottenuto il mio codice {code} (10 % per il 2027) e voglio registrarlo. Quando vorrò venire, vi scrivo qui.",
      codeLabel: "Il tuo codice",
      copy: "Copia",
      copied: "Copiato",
      book: "Richiedi la mia barca con il codice",
    },
    stepsTitle: "Grazie Pedro, voglio il mio codice",
    steps: [
      { t: "Registrati", d: "Lasciaci nome, email, cellulare e Instagram e generiamo il tuo codice personale." },
      { t: "Condividi e seguici", d: "Condividi il post nella tua storia Instagram e segui @costabravarentaboat." },
      { t: "Richiedi la tua barca", d: "Usa il codice con lo stesso cellulare: toglie il 10 % dal prezzo del noleggio. Scegli una data del 2027." },
    ],
    follow: "Segui su Instagram",
    termsTitle: "Condizioni della promozione",
    terms: [
      { q: "Quale sconto include?", a: "10 % sul prezzo di noleggio della barca. Non si applica a extra, coperture, cauzione, negozio e moto d'acqua." },
      { q: "Per quali date vale?", a: "Per noleggi con data nel 2027, richiesti entro il 31 marzo 2027. Ogni codice si usa una sola volta." },
      { q: "A cosa serve registrarsi?", a: "Il codice è personale: contiene il tuo cellulare (ad esempio ADIOSPEDRO-611500372) e funziona solo con quel numero. Per questo i dati devono essere reali: li verificheremo al momento di usarlo." },
      { q: "Si può combinare con altre offerte?", a: "Un codice per noleggio. Non cumulabile con carte regalo né altre offerte. Soggetto a disponibilità." },
      { q: "È una prenotazione confermata?", a: "No, è una richiesta. Confermiamo disponibilità e prezzo finale via WhatsApp o email." },
      { q: "Chi tratta i miei dati?", a: "DAMAR COSTA BRAVA S.L. Usiamo nome, email, cellulare e utente Instagram per generare il codice, gestire la promozione e verificare i dati al momento dell'uso. Ti scriviamo con novità solo se spunti la casella e puoi cancellarti quando vuoi. Per accedere ai tuoi dati o cancellarli, scrivici a info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Fuochi d'artificio di Blanes in barca · 25 e 26 luglio | Costa Brava Rent a Boat",
    seoDescription:
      "Vivi il 54º Concorso di fuochi d'artificio di Blanes dal mare: escursione in barca di 5 ore sabato 25 e domenica 26 luglio a 60€ a persona, con 3 calici di cava o bibite, pane di coca e tapas. Posti limitati.",
    navLabel: "Fuochi di Blanes",
    hero: {
      eyebrow: "Porto di Blanes · 25 e 26 luglio",
      title: "I fuochi di Blanes, dal mare",
      subtitle:
        "Il 54º Concorso Internazionale di Fuochi d'Artificio della Costa Brava, visto dalla barca: lo spettacolo intero sopra Sa Palomera, riflesso sull'acqua e lontano dalla folla.",
    },
    chips: ["Sabato 25 luglio", "Domenica 26 luglio", "60€ a persona", "Posti limitati"],
    intro:
      "Ogni fine luglio, Blanes lancia i suoi spettacoli pirotecnici da Sa Palomera alle 22:30 e tra 120.000 e 150.000 persone riempiono la spiaggia ogni sera. Dalla barca lo vivi all'ancora davanti alla roccia, con musica, atmosfera di festa e lo spettacolo intero davanti a te.",
    detailsTitle: "Come funziona",
    details: [
      {
        name: "Partenza dal porto di Blanes",
        description:
          "Escursione di 5 ore: salpiamo nel pomeriggio e rientriamo dopo i fuochi. L'orario esatto di imbarco viene confermato alla prenotazione.",
      },
      {
        name: "Prima fila dall'acqua",
        description:
          "Gettiamo l'ancora davanti a Sa Palomera, da dove i fuochi vengono lanciati alle 22:30. Niente code, niente ricerca di un posto in spiaggia.",
      },
      {
        name: "Prenota su WhatsApp",
        description:
          "Scrivici indicando la serata e il numero di posti e ti confermiamo subito. Il pagamento si gestisce alla conferma della prenotazione.",
      },
    ],
    includesTitle: "Cosa include il biglietto",
    includes: [
      "3 calici di cava o bibite",
      "Pane di coca a bordo",
      "Tapas locali: prosciutto, fuet e formaggi",
      "Musica e atmosfera a bordo",
    ],
    capacityNote:
      "Barca con una capacità massima di 100-120 persone, per garantire più comfort durante questi eventi speciali.",
    programTitle: "Le due serate",
    program: [
      { day: "Sabato 25 luglio", pyro: "Spettacolo di Pirotecnia Xaraiva (Ourense)" },
      { day: "Domenica 26 luglio", pyro: "Spettacolo di Pirotecnia Valenciana (Valencia)" },
    ],
    priceLabel: "60€",
    priceMeta: "a persona · escursione di 5 ore",
    cta: "Prenota su WhatsApp",
    ctaNote: "Rispondiamo subito. Posti limitati in ordine di prenotazione.",
    whatsappMessage:
      "Ciao, vorrei prenotare dei posti per l'escursione in barca ai fuochi di Blanes (25 o 26 luglio).",
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "A che ora iniziano i fuochi?",
        a: "I fuochi vengono lanciati alle 22:30 da Sa Palomera ogni sera del concorso. La barca è all'ancora davanti alla roccia con largo anticipo.",
      },
      {
        q: "Da dove parte la barca?",
        a: "Dal porto di Blanes. Alla prenotazione ti confermiamo l'orario esatto di imbarco e il punto di ritrovo al porto.",
      },
      {
        q: "Cosa succede in caso di maltempo?",
        a: "Se annulliamo noi per maltempo, scegli tra nuova data, buono di 12 mesi o rimborso in denaro. Con la Garanzia maltempo puoi anche annullare tu con rimborso integrale se la previsione del giorno prima indica avviso costiero o 15 nodi o più.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Garanzie",
    heroTitle: "Se il mare dice no, la risposta è già scritta",
    heroSubtitle:
      "Se annulliamo noi per maltempo, scegli tu: nuova data, buono di 12 mesi o rimborso in denaro. Con la Garanzia maltempo decidi anche tu: se la previsione del giorno prima indica avviso costiero o 15 nodi o più, annulli e ti rimborsiamo tutto. Senza clausole nascoste.",
    weatherTitle: "Se le previsioni non aiutano",
    withoutLabel: "Senza la garanzia",
    withoutBody: "Se annulliamo noi per maltempo, scegli tu: nuova data senza costi, un buono per l'importo versato (valido 12 mesi) o il rimborso integrale in denaro. Se decidi di non uscire ma noi usciamo, non c'è rimborso: il cambio data è gratuito solo fino a 7 giorni prima.",
    withLabel: "Con la Garanzia maltempo",
    withBody: "In più decidi tu: se la previsione AEMET del giorno prima indica avviso costiero o vento di 15 nodi o più per la tua fascia, annulli fino all'orario di partenza e ti rimborsiamo tutto, escluso il prezzo della garanzia stessa.",
    criteriaTitle: "Quando sospendiamo l'uscita",
    criteriaMarks: ["AEMET", "20 kn", "L'azienda"],
    criteria: [
      "Avviso costiero ufficiale AEMET per la nostra zona di navigazione nella fascia oraria del tuo noleggio.",
      "Vento sostenuto o raffiche superiori a 20 nodi.",
      "La decisione del nostro personale per motivi di sicurezza, anche se i due casi sopra non ricorrono.",
    ],
    depositTitle: "Cauzione ridotta",
    depositBody: "La cauzione si versa prima di salpare e si restituisce per intero al rientro se la barca torna come è partita. Con questa copertura lasci bloccato meno denaro.",
    colStandard: "Cauzione standard",
    colReduced: "Con la copertura",
    notInsurance: "La Garanzia maltempo e la Cauzione ridotta sono garanzie commerciali proprie di Costa Brava Rent a Boat e non costituiscono un contratto di assicurazione.",
    ctaTitle: "Scegli le tue coperture al momento di prenotare",
    ctaLabel: "Prenota e aggiungi le coperture",
    conditionsLink: "Leggi le condizioni generali di noleggio",
  },
  navigationLicensePage: {
    seoTitle: "Patente nautica spagnola (Titulín) a Blanes | Cosa permette",
    seoDescription:
      "Cos'è la Licencia de Navegación (titulín), cosa permette e quali barche puoi guidare con essa. Senza esame. Da ottobre 2026 la legge la richiede per noleggiare.",
    navLabel: "Patente nautica",
    hero: {
      title: "La Licencia de Navegación (titulín)",
      subtitle: "Ottieni la tua patente in un giorno, senza esame e senza che scada mai.",
    },
    heroBadges: {
      hours: ["ore", "in un giorno"],
      exams: ["esami", "non scade mai"],
    },
    paths: {
      title: "Il corso in tre passaggi",
      tiles: [
        { imageAlt: "Barca nel porto di Blanes, con una boa rossa e la costa sullo sfondo" },
        { imageAlt: "Timone e sedile del pilota di una barca a noleggio, con il porto di Blanes sullo sfondo" },
        { imageAlt: "Famiglia a bordo di una barca a noleggio all'ancora in una caletta della Costa Brava" },
      ],
    },
    chips: ["Si ottiene in 1 giorno (6 ore)", "Senza esame", "Non scade mai", "Valida in tutta la Spagna"],
    newRule: {
      title: "Cambio di legge: cosa succede il 1º ottobre 2026",
      body:
        "Il Regio Decreto 1188/2025 modifica la normativa spagnola sui titoli nautici (RD 875/2014): dal 1° ottobre 2026, per noleggiare qualsiasi imbarcazione a motore serve un titolo nautico, anche per le barche piccole che fino ad allora si noleggiavano senza patente. L'esenzione per le barche fino a 5 metri e 15 CV resta solo per le imbarcazioni a uso privato.",
      note:
        "Fino al 30 settembre 2026 noleggiavamo barche senza patente; dal 1° ottobre, non più. Con la Licencia de Navegación, che si ottiene in 1 giorno senza esame, guidi i nostri tre motoscafi con patente; senza patente, esci con lo skipper nell'escursione privata.",
    },
    whatIs: {
      title: "Cos'è la Licencia de Navegación (il titulín)?",
      body:
        "È il titolo nautico di base spagnolo, regolato dal RD 875/2014. Non c'è esame: la rilasciano le scuole nautiche da diporto autorizzate e le federazioni di vela e motonautica dopo un corso di un giorno con 2 ore di teoria e 4 ore di pratica a bordo. Si può ottenere dai 18 anni, o a 16-17 anni con il consenso dei genitori o tutori.",
    },
    allows: {
      title: "Cos'altro ti permetterà la Licenza Base?",
      daylightLabel: "Quando ti permette di navigare la Licenza Base?",
      items: [
        "Condurre imbarcazioni da diporto a motore fino a 6 metri di lunghezza",
        "Navigare fino a 2 miglia nautiche da un porto, un marina o un rifugio",
        "Navigazione diurna, la fascia in cui la Costa Brava dà il meglio",
        "Ti permetterà anche di guidare moto d'acqua.",
      ],
      limits: {
        label: "Quali limiti ha il titulín?",
        title: "Uno dei limiti è che non si può navigare di notte.",
        body: "Per questo esistono i titoli superiori (PNB e PER), che richiedono un esame.",
      },
      note:
        "Per barche più grandi, navigazione notturna o allontanarsi di più dalla costa esistono i titoli superiori (PNB e PER), che richiedono un esame.",
    },
    bento: {
      durationLabel: "Durata del corso",
      durationFigure: "6",
      durationUnit: "ore",
      durationNote: "2 di teoria e 4 di pratica, in un solo giorno",
      durationCellsAria: "2 ore di teoria e 4 ore di pratica",
      validLabel: "Validità",
      validStatement: "Valida in tutta la Spagna",
      examLabel: "Esame",
      examFigure: "0",
      examUnit: "esami",
      examNote: "Senza esame. La patente fisica arriva in circa 2 settimane",
      expiryLabel: "Scadenza",
      expiryStatement: "Non scade mai",
      rangeLabel: "Fin dove arrivi?",
      rangeFigure: "2",
      rangeUnit: "miglia nautiche",
      rangeNote: "Da un porto o luogo riparato.",
      rangeAria: "Percorso di 2 miglia nautiche da un porto",
      lengthLabel: "Che lunghezza puoi portare?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Imbarcazioni da diporto a motore.",
      fleetLabel: "Con il titulín porti",
      fleetCta: "Vedi le barche",
      photoAlt: "Barca all'ancora in una cala dalle acque cristalline della Costa Brava",
    },
    course: {
      title: "Come si ottiene: un corso di 6 ore, senza esame",
      steps: [
        {
          title: "2 ore di teoria",
          description:
            "Normativa di base, limiti di navigazione, sicurezza e segnalamento. In una scuola nautica autorizzata o federazione.",
        },
        {
          title: "4 ore di pratica a bordo",
          description:
            "Manovre, ormeggi e navigazione reale su una barca scuola con istruttore.",
        },
        {
          title: "Hai la tua patente",
          description:
            "Al termine del corso la tua patente viene emessa e quella fisica ti arriva in circa due settimane. Senza esame e senza scadenza.",
        },
      ],
      note:
        "Il corso si svolge presso scuole nautiche da diporto autorizzate e federazioni, non da noi: scegli tu dove e quando farlo. Con il titulín in mano, prenoti la barca che vuoi della nostra flotta con patente.",
    },
    fleet: {
      title: "Con la Licenza Base, questa flotta è tua!",
      body:
        "La Licencia de Navegación ti basta per noleggiare i nostri motoscafi Mingolla Brava 19, Trimarchi 57S e Pacific Craft 625, con motori da 80, 110 e 115 CV e Tossa de Mar a portata di rotta. Da ottobre 2026 è anche il titolo minimo richiesto dalla legge per noleggiare qualsiasi barca a motore. Un giorno di corso, tante estati al timone.",
      cta: "Vedi le barche che puoi condurre",
    },
    faqTitle: "Domande frequenti sul titulín",
    faq: [
      {
        q: "Mi serve già una patente per noleggiare una barca?",
        a: "Sì. Dal 1° ottobre 2026, il RD 1188/2025 richiede un titolo nautico a chi noleggia qualsiasi imbarcazione a motore, anche le barche fino a 5 metri e 15 CV che prima si noleggiavano senza patente. La Licencia de Navegación è il più rapido da ottenere: si ottiene in 1 giorno, senza esame.",
      },
      {
        q: "Quanto dura il corso e c'è un esame?",
        a: "Un solo giorno: 2 ore di teoria e 4 ore di pratica a bordo. Non c'è esame; alla fine la patente viene emessa e quella fisica ti arriva in circa due settimane.",
      },
      {
        q: "Cosa posso condurre con la Licencia de Navegación?",
        a: "Imbarcazioni a motore fino a 6 metri di lunghezza, di giorno e fino a 2 miglia nautiche da un porto o rifugio, oltre alle moto d'acqua di classe C. Nella nostra flotta copre la Mingolla Brava 19, la Trimarchi 57S e la Pacific Craft 625.",
      },
      {
        q: "Scade? Da che età posso ottenerla?",
        a: "Non scade mai ed è valida in tutta la Spagna. Puoi ottenerla dai 18 anni, o a 16-17 anni se i tuoi genitori o tutori firmano il consenso.",
      },
      {
        q: "Ho una patente nautica di un altro paese, è valida?",
        a: "Se è equivalente (ICC, il Permis Côtier francese, l'SBF See tedesco e altri titoli europei), sì. Sulla pagina delle barche con patente c'è un verificatore online gratuito: controlla prima di prenotare e porta il documento originale il giorno dell'uscita.",
      },
      {
        q: "E se non voglio prendere nessuna patente?",
        a: "Puoi prenotare l'escursione privata con skipper: un professionista conduce la barca e nessuno a bordo ha bisogno di titoli, in qualsiasi data della stagione. Dal 1° ottobre 2026 non noleggiamo più barche senza patente.",
      },
    ],
    alternative: {
      title: "Preferisci non stare al timone?",
      body:
        "Con l'escursione privata con skipper non serve nessun titolo, né ora né con la nuova legge: uno skipper professionista vi porta a calette e grotte marine tra Blanes e Tossa de Mar mentre voi vi godete solo il viaggio.",
      cta: "Vedi l'escursione con skipper",
      imageAlt: "Prua della barca dell'escursione privata all'ancora in una caletta tra Blanes e Tossa de Mar",
    },
    boatClub: {
      text:
        "Con il titulín potrai anche navigare con una quota mensile al Boat Club di Blanes, che ha la lista d'attesa aperta.",
      cta: "Scopri il Boat Club di Blanes",
    },
    ctaTitle: "Con il titulín in mano, la barca ti aspetta",
    ctaText:
      "Scrivici su WhatsApp per vedere date e barche disponibili. Se non hai ancora un titolo, l'escursione privata con skipper non ne richiede.",
    ctaButton: "Scrivici su WhatsApp",
    whatsappMessage:
      "Ciao, ho (o sto per prendere) la Licencia de Navegación (titulín) e vorrei informazioni per noleggiare una barca.",
  },
  activitiesPage: {
    seoTitle: "Cosa fare a Blanes e Lloret de Mar oltre alla barca | Attività",
    seoDescription: "Parasailing, buggy, wakeboard, paddle surf, gonfiabili ed escape room a Blanes, Lloret de Mar e Fenals, da 15 EUR. Si prenotano su Activitatum; le barche e le moto d'acqua sono nostre.",
    navLabel: "Attività",
    hero: {
      title: "Cosa fare a Blanes e Lloret oltre a navigare",
      subtitle: "Un'uscita in barca occupa mezza giornata. Blanes e Lloret distano dieci minuti, quindi il resto della giornata ci sta tutto: ecco cosa hai a portata di mano.",
    },
    chips: [
      "Da 15 EUR",
      "Blanes e Lloret",
      "Prenotazione immediata",
    ],
    intro: "Non noleggiamo nulla di tutto questo: lo gestiscono aziende della zona e si prenota su Activitatum, l'agenzia con cui lavoriamo. Lo mettiamo qui perché è la domanda che ci fate più spesso quando riportate la barca.",
    teaserTitle: "E il resto della giornata?",
    teaserText: "Parasailing, buggy, wakeboard o paddle surf, a dieci minuti dal porto. Non li noleggiamo noi: li prenota Activitatum, l'agenzia di attività con cui lavoriamo.",
    afterBoatTitle: "Il pomeriggio dopo la barca",
    afterBoatIntro: "Tutto questo parte dalla spiaggia di Blanes, a due passi dal porto dove ormeggiamo. Sono sessioni da dieci a venti minuti: ci stanno tra la riconsegna della barca e la cena.",
    landDayTitle: "Il giorno senza mare",
    landDayIntro: "Piani di mezza giornata a Lloret, per quando il vento porta via l'uscita o semplicemente non va di ripetere.",
    rainyDayTitle: "E se piove",
    priceFrom: "da",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "Il gonfiabile che si alza in volo con lo strattone del gommone. Cinque minuti e non serve esperienza.",
      },
      bananaBoat: {
        name: "Banana boat",
        note: "Il classico trainato, da quattro a otto persone per giro. In gruppo è la cosa più economica della spiaggia.",
      },
      paddle: {
        name: "Paddle surf",
        note: "Un'ora di tavola nella baia. Per stare in piedi servono una decina di minuti.",
      },
      wakeboard: {
        name: "Wakeboard e sci nautico",
        note: "Con istruttore a bordo. Quindici minuti bastano per diversi tentativi e per alzarsi.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Un disco gonfiabile trainato che gira finché qualcuno cade. Cadono tutti.",
      },
      parasailing: {
        name: "Parasailing sulla baia di Lloret",
        note: "Duecento metri di cavo, decollo e atterraggio dalla piattaforma del gommone. Si sale e si scende all'asciutto.",
      },
      buggy: {
        name: "Buggy lungo la costa",
        note: "Due ore di sterrati nell'entroterra di Lloret con sosta al belvedere. Basta la patente B.",
      },
      holidayPack: {
        name: "Pack Holiday",
        note: "Tre attività acquatiche nello stesso pomeriggio, più conveniente che prenotarle singolarmente.",
      },
      escapeRoom: {
        name: "Escape room a Malgrat de Mar",
        note: "Novanta minuti al coperto, a dieci minuti da Blanes. Il piano per i giorni di tramontana.",
      },
    },
    operatedByTitle: "Si prenota su Activitatum",
    operatedByText: "Activitatum è l'agenzia di attività con cui lavoriamo, dello stesso proprietario. Riunisce calendario e pagamento degli operatori di Blanes, Lloret e Fenals. Quello che va a motore sull'acqua resta nostro: le barche e le moto d'acqua si prenotano su questo sito.",
    cta: "Vedi le attività a Blanes",
    ctaSecondary: "Vedi le attività a Lloret de Mar",
    ctaNote: "Activitatum si apre in una nuova scheda.",
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Le attività partono dallo stesso posto delle barche?",
        a: "Quelle di Blanes sì: la spiaggia è accanto al porto dove ormeggiamo. Quelle di Lloret de Mar sono a una decina di minuti in auto.",
      },
      {
        q: "Posso fare un'attività lo stesso giorno in cui noleggio la barca?",
        a: "È la cosa più comune. Un'uscita di mezza giornata lascia libero il pomeriggio, e le attività acquatiche durano tra dieci minuti e un'ora.",
      },
      {
        q: "Perché si prenota su un altro sito?",
        a: "Perché le gestiscono aziende diverse dalla nostra. Activitatum riunisce gli operatori della zona in un solo calendario, con conferma immediata e il pass sul telefono.",
      },
      {
        q: "Noleggiate anche moto d'acqua lì?",
        a: "No. Le moto d'acqua e le barche sono nostre e si prenotano qui, su questo stesso sito, senza intermediari.",
      },
    ],
  },
  coastrentOffice: {
    title: "Ufficio prenotazioni a Lloret de Mar",
    opensOn: "apre il 1º febbraio 2027",
    open: "aperto",
    departures: "Le barche partono dal porto di Blanes, a 10 minuti.",
    catalogCta: "Tutti i veicoli di Coast Rent",
    paddlePick: "Paddle surf a Lloret de Mar (Coast Rent)",
    postBooking: "E a terra? Scooter, bici o paddle surf a Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Noleggio moto e scooter a Lloret de Mar | Coast Rent",
    seoDescription:
      "Noleggia scooter, moto e biciclette a Lloret de Mar con Coast Rent: scooter da 45€/giorno, assicurazione inclusa, prenotazione senza carta e cancellazione gratuita. Abbinalo alla tua giornata in barca sulla Costa Brava.",
    navLabel: "Scooter",
    hero: {
      title: "Noleggio scooter e moto a Lloret de Mar",
      subtitle:
        "Esplora la Costa Brava su strada con Coast Rent: scooter da 45€/giorno, moto da 75€/giorno e biciclette da 15€/giorno a Lloret de Mar, con assicurazione, casco e chilometraggio illimitato inclusi.",
    },
    chips: ["Scooter da 45€/giorno", "Assicurazione inclusa", "Prenoti senza carta", "Cancellazione gratuita"],
    intro:
      "Il mare non è l'unico modo per scoprire la Costa Brava. Con una moto o uno scooter puoi collegare Lloret de Mar, Tossa de Mar e le strade panoramiche a picco sulle scogliere al tuo ritmo. Coast Rent, a Lloret de Mar, noleggia scooter, moto e biciclette con ritiro in pochi minuti e cancellazione gratuita.",
    vehiclesTitle: "Veicoli disponibili",
    vehicles: [
      {
        name: "Scooter 50cc",
        description: "Piaggio Liberty 50, ideale per muoversi a Lloret e sulla costa vicina. Da 45€/giorno; basta la patente AM o la B auto.",
      },
      {
        name: "Scooter 125cc",
        description: "Kymco Sky Town 125 o MITT Urban 125: l'equilibrio perfetto per le escursioni sulla Costa Brava. Da 45€/giorno; patente B da almeno 3 anni o A1.",
      },
      {
        name: "Moto 125cc e 650cc",
        description: "Motron X-Nord 125 da 75€/giorno, oppure CF Moto 650 MT da 105€/giorno per i giri lunghi sulla Costa Brava e nell'entroterra di Girona (patente A2 o A).",
      },
      {
        name: "Bicicletta",
        description: "Una Rockrider, senza patente, per pedalare sul lungomare di Lloret. Da 15€/giorno.",
      },
    ],
    operatedByTitle: "Un servizio Coast Rent",
    operatedByText:
      "Il noleggio di scooter e moto è gestito da Coast Rent, azienda locale di Lloret de Mar che consigliamo. Prenotazione, consegna e assistenza clienti si gestiscono direttamente sul loro sito, disponibile nella tua lingua.",
    combineTitle: "Combina mare e strada",
    combineText:
      "Al mattino, barca dal porto di Blanes, con il titulín o con lo skipper; al pomeriggio, scooter fino a Tossa de Mar lungo una delle strade costiere più belle della Catalogna. Blanes e Lloret distano 10 minuti: puoi fare entrambe le cose nello stesso giorno.",
    cta: "Verifica la disponibilità su coastrent.es",
    ctaNote: "Apre il sito di Coast Rent in una nuova scheda.",
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Che patente serve per noleggiare uno scooter a Lloret de Mar?",
        a: "Per lo scooter 50cc basta la patente AM o la B auto. Per il 125cc serve la patente B da almeno 3 anni o la A1. La CF Moto 650 MT richiede la patente A2 o A. La bicicletta non richiede patente.",
      },
      {
        q: "Bisogna lasciare una cauzione?",
        a: "Sì. Al ritiro del veicolo si lascia una cauzione tra 50 e 300€ a seconda del veicolo, restituita per intero alla riconsegna senza danni. Per prenotare non servono carta né pagamento anticipato, e l'assicurazione verso terzi è inclusa nel prezzo.",
      },
      {
        q: "Posso cancellare la prenotazione?",
        a: "Sì, la cancellazione è gratuita fino a 24 ore prima del ritiro.",
      },
      {
        q: "Posso abbinare lo scooter a una giornata in barca?",
        a: "Sì. Le nostre barche partono dal porto di Blanes, a circa 10 minuti da Lloret de Mar: puoi navigare al mattino e percorrere la costa in scooter al pomeriggio, o viceversa.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club a Blanes (Costa Brava): naviga con quota mensile",
    seoDescription:
      "Club nautico nel porto di Blanes con quota mensile. Naviga lungo la Costa Brava con ormeggio e manutenzione inclusi. Lista d'attesa gratuita.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Porto di Blanes · Costa Brava",
        title: "Boat Club a Blanes. Naviga senza comprare una barca!",
        subtitle:
          "Club nautico in abbonamento mensile a Blanes. Paghi una quota fissa, prenoti le tue uscite e ti dimentichi di ormeggio e manutenzione.",
      subtitleShort: "Una quota fissa al mese, senza pensare a ormeggio e manutenzione.",
      feeBadge: ["al mese", "quota minima"],
      askShort: "Chiedici",
    },
    cta: "Iscrivimi alla lista d'attesa",
    ctaWhatsapp: "Chiedi su WhatsApp",
    ctaNote: "Pre-lancio: iscriverti è gratuito e senza impegno.",
    closeTitle: "Iscriviti alla lista d'attesa del Boat Club a Blanes",
    howTitle: "Come funziona il Boat Club?",
    howImageAlt: "Coppia a bordo del Trimarchi 57S, una delle barche della flotta, in navigazione nel porto",
    steps: [
      {
        title: "Scegli il piano",
        text: "Scegli il piano che fa per te, ti spieghiamo come funziona e firmi per iscritto prima di pagare qualsiasi cosa.",
      },
      {
        title: "Prenoti la tua fascia",
        text: "Scegli giorno e fascia nel calendario: 3 al giorno da maggio ad agosto e 2 nel resto della stagione, di 4 ore ciascuna. Puoi prenderne due nello stesso giorno usando due prenotazioni. Si rientra sempre prima che faccia buio.",
      },
      {
        title: "Vieni, e si naviga!",
        text: "Salpi dal porto di Blanes, senza skipper e con la tua patente nautica. Mare, sole e la Costa Brava al tuo ritmo. Al ritorno, check-out della barca e sei a posto fino alla prossima uscita.",
      },
    ],
    includesTitle: "Cosa include la quota mensile",
    includes: [
      "Ormeggio nel Porto di Blanes, manutenzione e revisioni della barca",
      "Calendario di prenotazioni del club, con le stesse regole per tutti i soci",
      "Last Call: fasce libere nelle 48 ore precedenti, senza usare nessuna delle tue prenotazioni",
      "2 ore di formazione pratica sulla barca con il nostro team quando ti iscrivi, prima di uscire da solo",
      "Sconto sul noleggio delle altre barche di Costa Brava Rent a Boat: 50 % ad aprile, maggio, settembre e ottobre, e 30 % a giugno, luglio e agosto",
      "Fino a 7 persone a bordo, te compreso",
    ],
    plansTitle: "Piani e prezzi del Boat Club",
    plansIntro: "Naviga senza comprare una barca",
    plans: [
      {
        name: "Giorni feriali",
        price: "220 €",
        per: "al mese",
        summary: "Per navigare dal lunedì al venerdì.",
        features: [
          "2 prenotazioni alla volta, dal lunedì al venerdì",
        ],
        note: "Fine settimana non inclusi.",
      },
      {
        name: "Settimana intera",
        price: "350 €",
        per: "al mese",
        summary: "Nei giorni feriali e nel weekend.",
        features: [
          "3 prenotazioni alla volta, dal lunedì al venerdì",
          "1 fascia ogni fine settimana, garantita",
        ],
        note: "Solo 4 posti con weekend in tutto il club, tra Settimana intera e Duo.",
      },
      {
        name: "Duo",
        price: "490 €",
        per: "al mese",
        summary: "Per due soci che condividono il piano.",
        features: [
          "3 prenotazioni alla volta, dal lunedì al venerdì",
          "1 fascia ogni fine settimana per entrambi, garantita",
          "Secondo socio incluso",
        ],
        note: "Solo 4 posti con weekend in tutto il club, tra Settimana intera e Duo.",
      },
    ],
    plansFootnote:
      "Prezzi previsti per il lancio, IVA inclusa, più una quota di iscrizione unica di 500 € a cui non si applica lo sconto. Il contratto vale per una stagione, da aprile a ottobre (7 quote). Ti confermiamo tutto per iscritto prima che tu paghi qualsiasi cosa.",
    offSeason: {
      name: "Primavera e Autunno",
      price: "190 €",
      per: "al mese",
      summary: "Per navigare quando c'è meno gente, senza l'estate.",
      totalLine: "4 quote: aprile, maggio, settembre e ottobre. {total} a stagione",
      features: [
        "Prenotazioni nei giorni feriali",
        "Fine settimana solo se c'è posto",
      ],
      note: "Fino a 4 posti, a parte i 12 soci dell'estate. Non include giugno, luglio e agosto.",
    },
    weekend: {
      title: "Fine settimana: solo 4 posti",
      all: "Al massimo 12 soci in estate",
      some: "4 con weekend (Settimana intera e Duo)",
      rows: [
        { label: "Garantita", text: "1 fascia ogni fine settimana, anche a giugno, luglio e agosto" },
        { label: "Se è libera", text: "Anche l'altra fascia della giornata è per te" },
        { label: "Per prenotare", text: "Almeno 24 ore prima. Poi la fascia ancora libera si apre al noleggio" },
      ],
      note: "Salvo maltempo o guasto. Se la barca del club ha un guasto, esci con un'altra delle nostre barche con licenza se ce n'è una libera; altrimenti recuperi l'uscita.",
    },
    signup: {
      title: "Iscrizione da 500 €: quando paghi meno",
      rows: [
        { label: "Hai già noleggiato con noi", text: "Metà iscrizione: 250 €" },
        { label: "Hai noleggiato nel 2025 o nel 2026", text: "Metà iscrizione (250 €) e prima quota a metà prezzo" },
        { label: "Sei socio fondatore: formalizzi il tuo posto prima del 1° aprile 2027", text: "Metà iscrizione (250 €) e la stessa quota nella seconda stagione" },
        { label: "Provi prima la barca del club con un noleggio di 2 ore", text: "Se diventi socio entro 30 giorni, scaliamo dall'iscrizione quanto hai pagato" },
      ],
      note: "La prima quota a metà prezzo non si somma allo sconto del pagamento unico. I vantaggi sull'iscrizione non si sommano: si applica quello che ti conviene di più, e l'uscita di prova non conta come noleggio precedente.",
    },
    outing: {
      title: "Quanto costa ogni uscita?",
      intro:
        "Più esci, meno paghi per uscita. I conti sono per un'uscita di una fascia di 4 ore con le quote della stagione, senza la quota di iscrizione.",
      question: "Quante volte usciresti nella stagione?",
      rentalRow: "Noleggiare la stessa barca per 4 ore, da",
      trips: "{n} uscite",
      perPartner: "per socio",
      rentalRef:
        "Noleggiare questa stessa barca per 4 ore costa da {price}, carburante escluso: con poche uscite noleggiare resta più conveniente.",
      fuelNote: "Il carburante è a parte in entrambe le opzioni.",
    },
    proof: {
      title: "Lo gestisce il team che già gestisce le barche del porto",
      text: "Costa Brava Rent a Boat noleggia barche nel Porto di Blanes e ha {rating} su 5 con {count} recensioni su Google. Il club lo gestisce lo stesso team.",
      link: "Vedi le recensioni su Google",
    },
    pricing: {
      payLabel: "Modalità di pagamento",
      payMonthly: "Pagamento mensile",
      payUpfront: "Pagamento unico",
      paySaving: "Risparmia {amount}",
      monthlyLine: "{months} quote da aprile a ottobre: {total} a stagione",
      upfrontLine: "A stagione, in un solo pagamento. Mese per mese sarebbero {total}",
      perPartner: "{amount} per socio al mese",
      signupLine: "+ {amount} di iscrizione, una sola volta, con 2 ore di formazione",
      allPlans: "In tutti i piani: dopo un'uscita puoi già prenotare la successiva, fino a 30 giorni prima.",
      planCta: "Mi interessa",
    },
    compareTitle: "Boat Club, noleggio o barca di proprietà a Blanes?",
    compareIntro: "Non esiste una risposta unica: dipende da quante volte esci.",
    compare: [
      {
        title: "Noleggiare a ore",
        lead: "Poche uscite all'anno?",
        text: "Paghi solo quando esci e non ti impegni a niente. È la scelta migliore se navighi poche volte all'anno, e continuiamo a noleggiare come sempre.",
      },
      {
        title: "Essere socio del club",
        lead: "Uscire con regolarità?",
        text: "Quota fissa e un numero di uscite su una barca ormeggiata a Blanes, senza ormeggio né manutenzione a tuo carico. Ha senso se vuoi uscire con regolarità durante la stagione.",
      },
      {
        title: "Comprare una barca",
        lead: "Navigare moltissimo?",
        text: "È tua quando vuoi, ma ti accolli ormeggio, assicurazione, manutenzione e il valore che perde ogni anno. Conviene se navighi moltissimo.",
      },
    ],
    requirementsTitle: "Requisiti per diventare socio del Boat Club",
    requirements: [
      "Licencia de Navegación Básica (LNB, la patente nautica di base spagnola) in corso di validità: si naviga senza skipper e verifichiamo il titolo prima di ogni uscita.",
      "Aver cura della barca: il carburante delle tue uscite è a tuo carico, fai il check-out al ritorno, restituisci le chiavi e la lasci pulita.",
      "Se non hai ancora il titolo, scopri [[come ottenere la patente nautica]] oppure scrivici e ti orientiamo.",
    ],
    faqTitle: "Domande frequenti sul Boat Club a Blanes",
    faq: [
      {
        q: "Che cos'è un boat club?",
        a: "Un club di soci che condividono l'uso di una barca. Paghi una quota mensile, prenoti le tue uscite e il club si occupa di ormeggio, manutenzione e gestione dell'imbarcazione.",
      },
      {
        q: "È come comprare una parte di una barca?",
        a: "No. Compri accesso, non proprietà. Sei socio del club, non comproprietario della barca, e ciò che sottoscrivi è un numero di uscite.",
      },
      {
        q: "Posso iscrivermi subito e pagare?",
        a: "Oggi c'è solo la lista d'attesa. Non addebitiamo nulla per l'iscrizione e non ti impegni a niente. Quando apriremo i posti ti scriviamo con le condizioni per iscritto.",
      },
      {
        q: "Serve la patente nautica?",
        a: "Sì. Si naviga senza skipper e serve la [[Licencia de Navegación Básica (LNB)]] in corso di validità. La verifichiamo prima di ogni uscita.",
      },
      {
        q: "Quanti soci ci saranno per barca?",
        a: "Al massimo 12 in estate, e solo 4 di loro con il piano weekend, perché prenotare resti facile. A parte ci sono fino a 4 posti del piano Primavera e Autunno, senza giugno, luglio e agosto.",
      },
      {
        q: "Quanto costa il Boat Club a Blanes?",
        a: "I piani previsti vanno da 220 a 490 euro al mese nella stagione da aprile a ottobre (7 quote), IVA inclusa, più una quota di iscrizione unica di 500 euro. Puoi pagare mese per mese o in un'unica soluzione con il 10 % di sconto sulle quote. Per primavera e autunno c'è un piano a parte da 190 euro al mese (4 quote). Tutto viene confermato per iscritto prima di pagare.",
      },
      {
        q: "Cosa devo metterci io?",
        a: "Il carburante delle tue uscite, il check-out al ritorno, la restituzione delle chiavi e la barca lasciata pulita. Ormeggio e manutenzione li gestisce il club.",
      },
      {
        q: "È meglio che noleggiare?",
        a: "Dipende da quante volte esci. Se navighi poche volte all'anno, noleggiare a ore di solito conviene di più e continuiamo a farlo. Il club è per chi vuole uscire con regolarità.",
      },
      {
        q: "Quante persone possono venire con me?",
        a: "La barca ammette fino a 7 persone a bordo, te compreso. È il limite di posti della barca e non si può superare.",
      },
      {
        q: "Come funzionano le prenotazioni del fine settimana?",
        a: "Solo 4 posti hanno il piano weekend (Settimana intera e Duo), su un massimo di 12 soci in estate. Ognuno ha 1 fascia garantita ogni fine settimana, anche a giugno, luglio e agosto. Si prenota con almeno 24 ore di anticipo: scaduto quel termine, la fascia ancora libera si apre al noleggio. Salvo maltempo o guasto.",
      },
      {
        q: "Quale formazione comprende l'iscrizione e cos'è il Last Call?",
        a: "Prima di uscire da solo fai 2 ore di formazione pratica sulla barca con il nostro team, anche se paghi metà iscrizione. Non è il corso per la licenza: devi già averla. Il Last Call ti permette di prenotare le fasce ancora libere nelle 48 ore precedenti senza usare nessuna delle tue prenotazioni.",
      },
      {
        q: "E se il mio titolo nautico non è spagnolo?",
        a: "Scrivici con i dati del tuo titolo e lo verifichiamo prima di iscriverti. I titoli di altri paesi si esaminano uno per uno.",
      },
      {
        q: "C'è un piano solo per primavera e autunno?",
        a: "Sì: Primavera e Autunno, 190 euro al mese in 4 quote (aprile, maggio, settembre e ottobre), con prenotazioni nei giorni feriali e fine settimana solo se c'è posto. Ci sono fino a 4 posti, a parte i 12 soci dell'estate, e non include giugno, luglio e agosto.",
      },
    ],
    waitlist: {
      title: "Lista d'attesa del Boat Club",
      intro: "Lasciaci i tuoi dati e ti scriviamo quando apriremo i posti. Ora non paghi nulla.",
      firstName: "Nome",
      lastName: "Cognome",
      phone: "Telefono",
      email: "Email (facoltativa)",
      license: "Hai la Licencia de Navegación Básica (LNB)?",
      licenseYes: "Sì, ce l'ho",
      licenseNo: "Non ancora",
      planLabel: "Piano che ti interessa",
      planAny: "Non lo so ancora",
      submit: "Iscrivimi",
      submitting: "Invio in corso…",
      successTitle: "Sei in lista",
      successText:
        "Ti abbiamo inserito in lista. Ti scriveremo su WhatsApp quando apriremo i posti.",
      error:
        "Non siamo riusciti a inviarlo. Controlla nome e telefono, oppure scrivici su WhatsApp.",
      privacy: "Usiamo i tuoi dati solo per avvisarti del Boat Club.",
      privacyLink: "Informativa sulla privacy",
      close: "Chiudi",
    },
  },
  captainedPage: {
    seoTitle: "Noleggio Barca con Skipper Costa Brava | Da Blanes",
    seoDescription:
      "Escursione privata in barca con skipper da Blanes: cale e grotte fino a Tossa de Mar, sosta bagno. Fino a 6 persone, da 265€/2h. {rating}★ su Google.",
    heroTitle: "Noleggio barca con skipper sulla Costa Brava",
    heroSubtitle: "La tua escursione privata da Blanes a Tossa de Mar, senza patente né esperienza, da {price} EUR le 2 ore.",
    heroSecondaryCta: "Hai la patente? Barche senza skipper",
    heroImageAlt: "Barca all'ancora in una cala turchese della Costa Brava con bagnanti vicino",
    heroDescription:
      "Voi vi godete la giornata: il nostro skipper professionista vi porta tra cale dalle acque cristalline e grotte marine da Blanes a Tossa de Mar, e getta l'ancora nell'angolo perfetto della giornata per il vostro bagno. Senza patente, senza esperienza e senza pensieri.",
    badgeSkipper: "Skipper professionista incluso",
    badgeCapacity: "Fino a 6 persone",
    badgeNoLicense: "Senza patente né esperienza",
    whatIsTitle: "Cos'è l'escursione privata in barca con skipper",
    whatIsIntro:
      "È un noleggio di barca con skipper incluso: prenoti l'intera barca per il tuo gruppo e un professionista si occupa della conduzione, dell'itinerario e dell'ancoraggio. Nessuno a bordo ha bisogno della patente nautica e il programma si adatta a voi, non all'orario di un tour condiviso.",
    cardSkipperTitle: "Lo skipper conosce ogni cala",
    cardSkipperDesc:
      "Sceglie il percorso e l'ancoraggio della giornata in base al vento e allo stato del mare, e vi racconta quello che vedete lungo la rotta.",
    cardCovesTitle: "Cale e grotte irraggiungibili a piedi",
    cardCovesDesc:
      "Angoli di costa tra Blanes e Tossa de Mar che si raggiungono solo via mare, lontano dalle spiagge affollate.",
    cardSwimTitle: "Sosta bagno",
    cardSwimDesc:
      "Ancoraggio in una cala dalle acque limpide con tutto il tempo per fare il bagno. Potete aggiungere l'attrezzatura da snorkeling o una tavola da paddle surf come extra.",
    cardComfortTitle: "Barca attrezzata per la giornata",
    cardComfortDesc:
      "Prendisole a prua e a poppa, tendalino bimini, doccia con acqua dolce, tavolo e casse bluetooth per la vostra musica.",
    synonymsTitle: "Barca con skipper, escursione privata o giro in barca: è la stessa cosa",
    synonymsBody:
      "Noleggio barca con skipper, escursione privata in barca, giro in barca privato o boat tour privato sono nomi diversi dello stesso programma: una barca solo per il tuo gruppo con un professionista al timone. Il contrario è il noleggio senza skipper (al timone ci sei tu).",
    routeTitle: "L'itinerario: da Blanes a Tossa de Mar tra le cale",
    routeIntro:
      "Non c'è un percorso fisso: lo skipper decide la rotta e l'ancoraggio in base al mare della giornata. Questo è l'itinerario abituale quando il tempo lo permette.",
    routeStops: [
      "Porto di Blanes: imbarco e partenza con il vostro skipper. C'è il parcheggio accanto alla barca come extra.",
      "Cala Sant Francesc e Santa Cristina: le prime cale dalle acque cristalline, a pochi minuti dal porto.",
      "Lloret de Mar e Fenals: spiagge e scogliere viste dal mare, zona abituale di ancoraggio e bagno.",
      "Tossa de Mar e le sue grotte marine: il tratto più selvaggio, con le mura medievali viste dall'acqua (30-45 min di navigazione da Blanes).",
    ],
    routeNote:
      "Se c'è una cala a cui tenete particolarmente, ditelo allo skipper al momento dell'imbarco: se il mare lo consente, la inseriamo nell'itinerario.",
    includedTitle: "Cosa include il prezzo",
    includedItems: [
      "Skipper professionista",
      "Ormeggio nel porto di Blanes",
      "Pulizia della barca",
      "Assicurazione di responsabilità civile con copertura infortuni per gli occupanti",
      "IVA",
    ],
    notIncludedTitle: "Cosa non include",
    notIncludedItems: [
      "Carburante: si paga alla fine in base al consumo reale dell'uscita",
      "Extra opzionali: frigo portatile, attrezzatura da snorkeling, paddle surf o parcheggio accanto alla barca",
    ],
    fuelNote:
      "Il carburante non è incluso nel prezzo. Al rientro in porto si rifornisce quanto consumato e si paga in base al consumo reale della vostra uscita.",
    boatTitle: "La barca: Pacific Craft 625 Open",
    boatIntro:
      "L'escursione si svolge a bordo della nostra imbarcazione più grande, una Pacific Craft 625 Open con motore Yamaha da 115 cv: stabile, veloce e pensata per passare la giornata al sole tra le cale.",
    boatCta: "Vedi la scheda dell'escursione privata",
    specCapacityLabel: "Posti",
    specEngineLabel: "Motore",
    specLengthLabel: "Lunghezza",
    specDepositLabel: "Cauzione",
    pricingTitle: "Prezzi dell'escursione privata con skipper",
    pricingIntro:
      "Il prezzo è per barca, non a persona: in 6 vengono da 45€ a testa per le 2 ore. Stagione da aprile a ottobre, uscite tra le 9:00 e le 20:00.",
    pricingColDuration: "Durata",
    pricingDurations: ["2 ore", "3 ore", "4 ore"],
    seasonLow: "Aprile-giugno e settembre",
    seasonMid: "Luglio",
    seasonHigh: "Agosto",
    pricingNote:
      "Cauzione di 200€ che viene restituita al termine dell'uscita. Il carburante si paga a parte in base al consumo.",
    forWhomTitle: "Per chi è questa escursione",
    forWhomItems: [
      {
        title: "Feste e anniversari",
        text: "Un compleanno, una proposta di matrimonio o un anniversario con la barca tutta per voi. Diteci cosa festeggiate al momento della prenotazione e aggiungete il frigo portatile come extra per portare al fresco quello che volete.",
      },
      {
        title: "Famiglie con bambini",
        text: "Lo skipper si occupa della barca e voi dei vostri. Giubbotti e attrezzatura di sicurezza a bordo, e bagno in cale tranquille e poco profonde.",
      },
      {
        title: "Gruppi di amici",
        text: "Fino a 6 persone con musica via bluetooth, doppio prendisole e soste per tuffarsi in acqua. La giornata perfetta senza che nessuno debba restare sobrio al timone.",
      },
      {
        title: "Coppie",
        text: "Due ore al tramonto all'ancora davanti alla costa, senza altre persone a bordo. La versione privata di un giro in barca sulla Costa Brava.",
      },
    ],
    howToTitle: "Come prenotare la tua escursione con skipper",
    howToIntro: "Dalla richiesta al bagno nella prima cala in cinque passi.",
    howToSteps: [
      {
        title: "Scegli giorno e durata",
        text: "Uscite di 2, 3 o 4 ore, da aprile a ottobre, tra le 9:00 e le 20:00. Se avete dubbi, le 3 ore bastano per arrivare con calma nella zona di Tossa con il bagno incluso.",
      },
      {
        title: "Invia la tua richiesta",
        text: "Prenota dal sito o via WhatsApp. Ti confermiamo la disponibilità e il punto d'incontro, e il pagamento si effettua di persona il giorno dell'uscita.",
      },
      {
        title: "Arriva al porto di Blanes",
        text: "Presentatevi una quindicina di minuti prima con carta d'identità o passaporto. La cauzione di 200€ si lascia in porto e viene restituita alla fine.",
      },
      {
        title: "Naviga, getta l'ancora e fai il bagno",
        text: "Lo skipper adatta la rotta al mare della giornata: cale, grotte e una sosta all'ancora per nuotare dove l'acqua è migliore.",
      },
      {
        title: "Rientro in porto",
        text: "Al ritorno si paga il carburante in base al consumo reale e vi viene restituita la cauzione. Resta solo da scegliere la data della prossima uscita.",
      },
    ],
    vsTitle: "Con skipper o al timone tu?",
    vsIntro:
      "Nella nostra flotta esistono entrambe le opzioni. La differenza è chi conduce la barca: nell'escursione privata la conduce il nostro skipper e nessuno ha bisogno della patente nautica; noleggiando senza skipper, al timone ci sei tu.",
    vsCaptainedTitle: "Con skipper: questa escursione",
    vsCaptainedText:
      "Per chi vuole staccare del tutto, festeggia qualcosa o non ha la patente nautica e vuole arrivare fino alle grotte di Tossa senza limiti di potenza.",
    vsSelfDriveTitle: "Senza skipper: al timone ci sei tu",
    vsSelfDriveText:
      "Con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o un titolo superiore puoi noleggiare le nostre imbarcazioni da 80-115 cv e tracciare la tua rotta.",
    vsLinkLicensed: "Barche senza skipper (con patente nautica)",
    vsLinkFree: "Cos'è il titulín",
    faq: [
      {
        q: "Serve la patente o esperienza per questa escursione?",
        a: "No. Lo skipper professionista è incluso e si occupa della conduzione della barca, dell'itinerario e dell'ancoraggio. Voi dovete solo salire a bordo e godervela.",
      },
      {
        q: "Quante persone possono salire?",
        a: "Fino a 6 persone, e lo skipper non occupa nessuno dei vostri posti. Il limite è tassativo: la polizza assicurativa dichiara gli occupanti della barca e non possiamo imbarcare nessuno in più.",
      },
      {
        q: "Cosa include il prezzo?",
        a: "Skipper professionista, ormeggio, pulizia, IVA e assicurazione di responsabilità civile con copertura infortuni per gli occupanti. Il carburante non è incluso: si paga alla fine in base al consumo reale dell'uscita.",
      },
      {
        q: "Quanto costa l'escursione privata in barca?",
        a: "Da 265€ per le 2 ore da aprile a giugno e a settembre, 285€ a luglio e 310€ ad agosto. Ci sono anche uscite di 3 ore (da 350€) e di 4 ore (da 420€). Il prezzo è per barca, per un massimo di 6 persone.",
      },
      {
        q: "Che itinerario si fa e chi lo decide?",
        a: "L'itinerario abituale percorre le cale tra Blanes e Tossa de Mar: Cala Sant Francesc, Santa Cristina, Fenals, Lloret e le grotte della zona di Tossa. Lo skipper sceglie il percorso e l'ancoraggio in base al vento e allo stato del mare, e può includere la cala che gli chiedete se le condizioni lo permettono.",
      },
      {
        q: "Possiamo fare il bagno e lo snorkeling?",
        a: "Sì. L'escursione include una sosta all'ancora in una cala per nuotare. Se volete lo snorkeling o il paddle surf, si aggiungono come extra al momento della prenotazione.",
      },
      {
        q: "Cosa succede se c'è maltempo?",
        a: "Se annulliamo noi per maltempo, scegli tra nuova data, un buono per l'importo versato valido 12 mesi o il rimborso in denaro. Con la Garanzia maltempo puoi inoltre annullare tu con rimborso integrale se la previsione AEMET del giorno prima indica avviso costiero o 15 nodi o più.",
      },
      {
        q: "In cosa si differenzia dal noleggiare una barca senza skipper?",
        a: "Noleggiando senza skipper al timone ci sei tu, e per questo ti serve almeno la Licencia de Navegación. Nell'escursione privata la barca la conduce il nostro skipper: nessuno del gruppo ha bisogno della patente e siete tutti passeggeri. È l'opzione per staccare del tutto o per gruppi senza patente nautica.",
      },
    ],
    linksTitle: "Continua a esplorare",
    linksBlanes: "Noleggio barche a Blanes",
    linksTossa: "Noleggio barche a Tossa de Mar",
    linksPricing: "Tutti i prezzi della flotta",
    linksGarantias: "Garanzia maltempo e cauzione ridotta",
    linksBlogTossa: "L'itinerario Blanes-Tossa in barca, passo dopo passo",
    crossLinkLabel: "Escursione privata in barca con skipper",
    ctaTitle: "Prenota la tua escursione privata con skipper",
    ctaDescription:
      "Raccontaci che giorno volete uscire e in quanti siete. Ti confermiamo subito la disponibilità e il pagamento si effettua di persona, senza addebiti online.",
    ctaButton: "Prenota su WhatsApp",
  },
  shopPage: {
    gate: {
      title: 'Negozio in accesso anticipato',
      subtitle: 'Stiamo preparando il lancio. Inserisci la password per dare un\'occhiata.',
      placeholder: 'Password',
      button: 'Entra',
      error: 'Password errata',
    },
    seoTitle: "Negozio: t-shirt e tote bag Costa Brava Culture | Costa Brava Rent a Boat",
    seoDescription:
      "T-shirt e tote bag della collezione Costa Brava Culture, disegnate con Laura Cabanas (Lloret de Mar). Edizione limitata, pagamento sicuro e ritiro gratuito al porto di Blanes o spedizione nella Spagna peninsulare.",
    navLabel: "Negozio",
    hero: {
      collabBadge: "Collaborazione con Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Una collezione capsule disegnata con Laura Cabanas, designer di moda di Lloret de Mar: t-shirt oversize in due colori e tote bag, con l'illustrazione della nostra barca che naviga lungo la costa.",
      limitedNote: "Edizione limitata: quando finisce, finisce.",
      credit: "Illustrazione di Laura Cabanas. Fotografato nel porto di Blanes.",
      meta: "3 pezzi",
      cta: "Vedi i pezzi",
    },
    products: {
      tee: {
        name: "T-shirt Costa Brava Culture",
        description:
          "T-shirt oversize in cotone con i loghi di Costa Brava Rent a Boat e Laura Cabanas sul petto e la grande illustrazione sulla schiena.",
      },
      tote: {
        name: "Tote bag Costa Brava Culture",
        description:
          "Borsa di tela blu royal con l'illustrazione Costa Brava Culture in bianco. Per la spiaggia, la spesa o la giornata in barca.",
      },
    },
    colors: {
      butter: "Giallo burro",
      navy: "Blu navy",
      royal: "Blu royal",
    },
    colorLabel: "Colore",
    sizeLabel: "Taglia",
    viewBack: "Vedi retro",
    viewFront: "Vedi fronte",
    viewEditorial: "Per strada",
    addToCart: "Aggiungi al carrello",
    outOfStock: "Esaurito",
    lowStock: "Ultimi pezzi",
    unitsLeft: "Ne restano {n}",
    alsoIn: "Anche in {color}",
    selectSizeFirst: "Scegli la tua taglia per continuare",
    fitNote: "Vestibilità oversize unisex. Se la vuoi più aderente, ordina una taglia in meno.",
    trust: {
      pickup: "Ritiro gratuito al porto di Blanes",
      shipping: "Consegna nella Spagna peninsulare in 3 o 7 giorni",
      payment: "Pagamento sicuro con carta, Apple Pay o Google Pay",
    },
    pack: {
      title: "Prendi entrambi",
      text: "T-shirt e tote bag nello stesso ordine: scaliamo il pacchetto al pagamento e la consegna a domicilio è offerta.",
      saving: "Risparmi",
      instead: "invece di",
      cta: "Scegli la t-shirt",
    },
    boatCta: {
      title: "La barca non entra nella borsa",
      text: "L'illustrazione nasce da una delle nostre barche del porto di Blanes, dove noleggiamo motoscafi a ore e usciamo con lo skipper.",
      cta: "Vedi barche e prezzi",
    },
    cart: {
      title: "Il tuo carrello",
      empty: "Il tuo carrello è vuoto. Aggiungi una t-shirt o una tote bag per iniziare.",
      quantity: "Quantità",
      remove: "Rimuovi",
      subtotal: "Subtotale",
      added: "Aggiunto al carrello",
      discount: "Pacchetto t-shirt + tote",
      freeShippingReached: "Consegna a domicilio gratuita inclusa",
      toFreeShipping: "Ti mancano {importe} per la consegna gratuita",
      shippingNote: "Ritiro gratuito al porto di Blanes o spedizione nella Spagna peninsulare (4,95 EUR). Scegli al momento del pagamento.",
      checkout: "Procedi all'ordine",
      checkoutLoading: "Preparazione del pagamento...",
      securePayment: "Pagamento sicuro con carta, Apple Pay o Google Pay",
      itemUnavailable: "Alcuni articoli del tuo carrello si sono esauriti e sono stati contrassegnati. Rimuovili per continuare.",
      genericError: "Non è stato possibile avviare il pagamento. Riprova tra qualche secondo.",
      legalNote: "Pagando accetti le {enlace}.",
      legalNoteLink: "condizioni di vendita del negozio",
    },
    delivery: {
      title: "Consegna",
      pickupTitle: "Ritiro al porto di Blanes",
      pickupText:
        "Gratuito. Ti scriviamo per concordare il ritiro; se hai un'uscita in barca prenotata, te lo consegniamo lo stesso giorno al porto.",
      pickupLauraTitle: 'Ritiro da Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Gratuito. Ritira il tuo ordine presso il negozio Laura Cabanas, a Carrer del Carme 5, Lloret de Mar. Confermiamo orari e indirizzo al momento dell\'ordine.',
      shippingTitle: "Consegna a domicilio",
      shippingText: "Spedizione nella Spagna peninsulare per 4,95 EUR. Lo ricevi in 3-7 giorni lavorativi.",
    },
    designer: {
      title: "Su Laura Cabanas",
      text:
        "Laura Cabanas è una designer di moda di Lloret de Mar. Questa capsule nasce da un'estate condivisa sulla Costa Brava: il suo tratto e le nostre barche, in capi pensati per indossare il Mediterraneo.",
      cta: "Visita lauracabanas.com",
    },
    success: {
      title: "Ordine confermato",
      text: "Grazie per il tuo acquisto. Ti abbiamo inviato la ricevuta di pagamento via email e ti scriveremo per organizzare la consegna.",
      pending: "Conferma del pagamento in corso...",
      cta: "Continua lo shopping",
      orderLabel: "Ordine",
      total: "Totale pagato",
      discount: "Sconto pacchetto",
    },
    cancelled: {
      title: "Pagamento annullato",
      text: "Non è stato effettuato alcun addebito. Il tuo carrello resta salvato se vuoi completare l'ordine.",
    },
    faqTitle: "Domande frequenti",
    faq: [
      {
        q: "Come funziona il ritiro al porto di Blanes?",
        a: "Al pagamento, scegli l'opzione ritiro (gratuita). Ti scriveremo per concordare il momento; se hai una prenotazione barca, ti consegniamo l'ordine il giorno della tua uscita nello stesso porto.",
      },
      {
        q: "Spedite fuori dalla Spagna?",
        a: "Per ora spediamo solo nella Spagna peninsulare (4,95 EUR, consegna in 3-7 giorni lavorativi). Se sei in vacanza in zona, il ritiro al porto di Blanes è gratuito.",
      },
      {
        q: "Com'è la vestibilità della t-shirt?",
        a: "È una vestibilità oversize unisex. Se la preferisci più aderente, ti consigliamo una taglia in meno rispetto alla tua abituale.",
      },
      {
        q: "Chi c'è dietro il design?",
        a: "La collezione Costa Brava Culture è disegnata con Laura Cabanas, designer di moda di Lloret de Mar, in collaborazione con Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'Con skipper',
      licensed: 'Con patente',
      noLicense: 'Senza patente',
    },
    pages: {
      barcelona: {
        title: 'Barche per la tua gita da Barcellona',
        description: 'A 1 ora in auto o col treno R1, il porto di Blanes è l\'opzione più vicina per noleggiare una barca in Costa Brava: barche con la Licencia de Navegación o escursione privata con skipper.',
      },
      lloret: {
        title: 'Barche popolari per la tua rotta verso Lloret de Mar',
        description: 'Le barche che noleggiamo di più per la rotta verso Lloret: con la Licencia de Navegación arrivi alla spiaggia di Lloret e oltre, e con lo skipper non serve alcuna patente. Fino a 7 persone a seconda della barca.',
      },
      blanes: {
        title: 'Barche popolari al Porto di Blanes',
        description: 'Tutta la flotta parte dallo stesso porto di Blanes: barche per 6-7 persone con la Licencia de Navegación e l\'escursione privata con skipper. Queste sono le più prenotate.',
      },
      malgrat: {
        title: 'Barche popolari da noleggiare dal Porto di Blanes',
        description: "A 10 minuti da Malgrat de Mar. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      santaSusanna: {
        title: 'Barche popolari da noleggiare dal Porto di Blanes',
        description: "A 15 minuti da Santa Susanna. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      calella: {
        title: 'Barche popolari da noleggiare dal Porto di Blanes',
        description: "A 20 minuti da Calella. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      pineda: {
        title: 'Barche popolari da noleggiare dal porto di Blanes',
        description: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      palafolls: {
        title: 'Barche popolari da noleggiare dal porto di Blanes',
        description: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      tordera: {
        title: 'Barche popolari da noleggiare dal porto di Blanes',
        description: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Queste sono le barche che ti portano a Lloret e a Tossa de Mar.",
      },
      tossa: {
        title: 'Barche per la tua rotta verso Tossa de Mar',
        description: "Queste sono le barche che arrivano a Tossa de Mar: con la Licencia de Navegación, che si ottiene in 1 giorno, senza esame, o con la nostra escursione privata con skipper, che non richiede patente.",
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Costa Brava',
    destLloret: 'Lloret de Mar - 25 min',
    destTossa: 'Tossa de Mar - 45 min',
    destBlanesCoves: 'Calette di Blanes',
    whyRentImgAlt: 'Amici che si divertono durante una giornata in barca con snorkeling sulla Costa Brava',
    coastBreakImgAlt: 'Barca ancorata in una caletta dalle acque cristalline della Costa Brava',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Ho bisogno della patente per noleggiare una barca a Blanes?',
          answer: "Sì. Dal 1 ottobre 2026 (RD 1188/2025) per guidare qualsiasi barca a motore a noleggio serve una patente. Basta la Licencia de Navegación, il titulín: si ottiene in 1 giorno, senza esame. Se non ce l'hai, prenota l'escursione privata con skipper: guida lui e tu ti godi il mare.",
        },
        {
          question: 'Quanto costa noleggiare una barca al Porto di Blanes?',
          answer: 'Le barche con Licencia de Navegación si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € in bassa stagione (aprile-giugno, settembre-ottobre), e l\'escursione privata con skipper da {excursionBaja2h} € (2 ore). IVA, ormeggio, pulizia e assicurazione inclusi; il carburante si paga a parte.',
        },
        {
          question: 'Dove posso andare in barca da Blanes?',
          answer: 'Dal Porto di Blanes puoi visitare Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min) e Tossa de Mar (45 min). Le barche con patente hanno maggiore autonomia per destinazioni più lontane.',
        },
        {
          question: 'C\'è un parcheggio vicino al Porto di Blanes?',
          answer: 'Sì. C\'è un parcheggio gratuito accanto al Porto di Blanes. Nella zona portuale ci sono anche ristoranti, negozi nautici e stazione di servizio.',
        },
        {
          question: 'Qual è il periodo migliore per noleggiare una barca a Blanes?',
          answer: 'La stagione va da aprile a ottobre. Giugno e settembre offrono i prezzi migliori e meno affollamento. Agosto è alta stagione con le migliori condizioni del mare ma prezzi più alti.',
        },
        {
          question: 'Si può noleggiare una barca a Blanes lo stesso giorno?',
          answer: 'Sì, accettiamo prenotazioni dell\'ultimo momento se c\'è disponibilità. Contattaci su WhatsApp al +34 611 500 372 per verificare la disponibilità lo stesso giorno.',
        },
        {
          question: 'È sicuro navigare da Blanes se è la mia prima volta?',
          answer: 'Sì. Con l\'escursione privata con skipper navighi con un professionista a bordo. Se guidi tu, lo fai con la Licencia de Navegación e, prima di salpare, ti spieghiamo la barca, l\'ancoraggio e le dotazioni di sicurezza. Tutte le barche hanno giubbotti di salvataggio e attrezzatura d\'emergenza.',
        },
        {
          question: 'Come arrivo al Porto di Blanes?',
          answer: 'Il Porto di Blanes si trova a 60 km da Barcellona (1h in auto sulla A-2/C-32/AP-7, uscita 9 direzione Blanes), 35 km da Girona (40 min sulla AP-7 uscita 9) e a 100 km dal confine francese. In treno con la linea R1 di Rodalies da Barcellona-Sants (1h 30 min fino alla stazione di Blanes, poi 10 min con autobus L2 o taxi al porto). L\'aeroporto più vicino è Girona-Costa Brava (35 km, 30 min).',
        },
        {
          question: 'Ci sono negozi o ristoranti al Porto di Blanes?',
          answer: 'Sì. La zona portuale di Blanes ha diversi ristoranti con terrazza fronte mare (specialità riso e pesce fresco), un piccolo supermercato per provviste, negozio nautico, distributore di carburante, bagni pubblici e docce. La spiaggia di Blanes Centro è proprio accanto al porto. Dopo l\'uscita in barca puoi mangiare al porto o salire al centro storico di Blanes (10 min a piedi).',
        },
      ],
      hero: {
        title: 'Noleggio Barche a Blanes',
        subtitle: "Noleggio barche direttamente nel porto di Blanes. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper: barche per 6-7 persone ed escursione privata fino a 6. Parcheggio gratuito a 100 m dall'ormeggio. Da qui navighi verso Sa Palomera (5 min), Cala Sant Francesc (8 min), Cala Treumal (15 min), Lloret de Mar (15-25 min) e Tossa de Mar (30-45 min).",
        badgePort: 'Porto di Blanes',
        badgeCapacity: 'Fino a 7 persone',
        badgeDuration: 'Durata 2-8 ore',
        imageAlt: 'Caletta dalle acque turchesi vicino al Porto di Blanes, punto di partenza della flotta',
      },
      sections: {
        whyBlanesTitle: 'Perché scegliere Blanes per il noleggio della tua barca?',
        strategicLocation: 'Posizione Strategica',
        strategicLocationDesc: 'Blanes è la porta meridionale della Costa Brava, con accesso diretto alle baie più spettacolari. Dal porto di Blanes puoi navigare verso nord fino a Lloret de Mar o verso sud esplorando la costa fino a Malgrat de Mar.',
        safePorts: 'Porto Sicuro e Completo',
        safePortsDesc: 'Il porto di Blanes offre tutti i comfort: parcheggio, ristoranti, negozi nautici, carburante e servizi. Un punto di partenza perfetto per la tua avventura in mare.',
        accessibleCoves: 'Calette Accessibili',
        accessibleCovesDesc: 'Da Blanes hai facile accesso a Cala Brava, Cala Sant Francesc, le spiagge di Lloret e molte calette incontaminate. Distanze brevi, più tempo per goderti il mare.',
        allLevels: 'Per Tutti i Livelli',
        allLevelsDesc: 'Che sia la tua prima volta o che tu sia un navigatore esperto, Blanes offre acque tranquille per i principianti e rotte emozionanti per gli avventurieri.',
        destinationsTitle: 'Destinazioni Principali da Blanes',
        calaBrava: 'Cala Brava',
        calaBravaTime: '15 minuti di navigazione',
        calaBravaDesc: 'Caletta incontaminata con acque cristalline. Perfetta per lo snorkeling e il relax.',
        lloretDeMar: 'Lloret de Mar',
        lloretTime: '25 minuti di navigazione',
        lloretDesc: 'Spiagge vivaci con chiringuitos e sport acquatici.',
        calaSantFrancesc: 'Cala Sant Francesc',
        calaSantFrancescTime: '10 minuti di navigazione',
        calaSantFrancescDesc: 'Caletta protetta ideale per famiglie con bambini piccoli.',
        servicesTitle: 'Servizi al Porto di Blanes',
        portAmenities: 'Strutture del Porto',
        freeParking: 'Parcheggio gratuito disponibile',
        fuelStation: 'Stazione di rifornimento marittima',
        restaurants: 'Ristoranti e caffetterie',
        nauticalShops: 'Negozi nautici',
        howToGet: 'Come Arrivare',
        fromBarcelona: 'Da Barcellona: AP-7 direzione Girona, uscita Blanes (60 min)',
        fromGirona: 'Da Girona: N-II direzione Blanes (45 min)',
        fromFrance: 'Dalla Francia: AP-7 direzione Barcellona, uscita Blanes',
        publicTransport: 'Trasporto pubblico: Treno RENFE linea R1 fino a Blanes',
        ctaTitle: 'Pronto a esplorare partendo da Blanes?',
        ctaDescription: 'Prenota la tua barca e scopri le calette più belle della Costa Brava',
        ctaButton: 'Prenota da Blanes',
        mapTitle: 'Posizione - Porto di Blanes',
        fleetTitle: 'La Nostra Flotta nel Porto di Blanes',
        fleetIntro: 'La nostra flotta è ormeggiata nel porto di Blanes, pronta a navigare da aprile a ottobre. Dal 1 ottobre 2026 si noleggia con patente: 3 barche con patente (Mingolla Brava 19, Trimarchi 57S e Pacific Craft 625, per 6-7 persone) che guidi con la Licencia de Navegación, e un\'escursione privata con skipper per chi preferisce non stare al timone. Tutte le barche sono controllate ogni giorno e hanno l\'assicurazione di responsabilità civile.',
        fleetNoLicense: 'Senza patente',
        fleetLicense: 'Con patente',
        fleetFrom: 'Da',
        fleetViewDetails: 'Vedi dettagli',
        guideTitle: 'Guida Completa: Noleggiare una Barca a Blanes',
        guideRequirementsTitle: 'Requisiti per noleggiare una barca',
        guideRequirementsText: "Dal 1 ottobre 2026 (RD 1188/2025) per guidare una barca a motore a noleggio serve una patente nautica. Basta la Licencia de Navegación (il titulín: si ottiene in 1 giorno, senza esame); valgono anche PNB, PER o equivalenti europei. Inoltre devi essere maggiorenne e presentare carta d'identità o passaporto. Prima di salpare ti spieghiamo la barca, l'ancoraggio e le dotazioni di sicurezza. Se non hai la patente, l'escursione privata con skipper non la richiede.",
        guideSeasonTitle: 'Stagione e orari',
        guideSeasonText: 'La stagione nautica a Blanes va da aprile a ottobre. Offriamo tre fasce orarie: mattina (9:00-13:00), pomeriggio (14:00-18:00) e giornata intera (9:00-18:00). Giugno e settembre sono ideali: temperature piacevoli, mare calmo e meno affollamento.',
        guideIncludedTitle: 'Cosa include il noleggio',
        guideIncludedText: 'Il noleggio include IVA, ormeggio, pulizia, assicurazione di responsabilità civile, dotazioni di sicurezza omologate (giubbotti di salvataggio, estintore, razzi) e scaletta da bagno. Il carburante non è incluso in nessuna barca: si paga a parte in base al consumo reale.',
        guideBookingTitle: 'Come prenotare',
        guideBookingText: 'Puoi prenotare tramite il nostro sito (ti confermiamo via WhatsApp in meno di 2 ore), via WhatsApp al +34 611 500 372 in spagnolo, inglese e catalano, o direttamente al Porto di Blanes se c\'e disponibilita.',
        pricingTitle: 'Prezzi Noleggio Barche a Blanes 2026',
        pricingIntro: 'Le nostre tariffe variano in base alla stagione e alla durata del noleggio. Tutti i prezzi includono IVA, ormeggio e pulizia.',
        pricingSeasons: 'Bassa stagione: aprile-giugno e settembre-ottobre. Media stagione: luglio. Alta stagione: agosto. Nei fine settimana si applica un supplemento del 15%.',
        pricingBoatCol: 'Barca',
        pricingCapacityCol: 'Capacita',
        pricingLowCol: 'Bassa Stagione (2h)',
        pricingHighCol: 'Alta Stagione (2h)',
        pricingFuelNote: '* Il carburante non è incluso in nessuna barca e si paga a parte.',
        pricingFullDetails: 'Vedi tutte le tariffe e durate',
        experiencesTitle: 'Esperienze Popolari da Blanes',
        expSnorkelTitle: 'Snorkeling a Cala Brava',
        expSnorkelDesc: 'Naviga 15 minuti fino a Cala Brava e scopri i suoi fondali. Acque cristalline con visibilita fino a 15 metri. Noleggio attrezzatura snorkeling per soli 7,50 €.',
        expSunsetTitle: 'Gita al tramonto',
        expSunsetDesc: 'Prenota l\'ultima fascia del pomeriggio e goditi il tramonto in mare. La luce dorata sulle scogliere della Costa Brava è uno spettacolo indimenticabile.',
        expTossaTitle: 'Escursione a Tossa de Mar',
        expTossaDesc: 'Con il titulín o con uno skipper, naviga 30-45 min verso nord fino alla Vila Vella di Tossa de Mar, passando per cale nascoste e scogliere spettacolari. Getta l\'ancora davanti alle mura medievali e fai il bagno in acque turchesi.',
        expFishingTitle: 'Pesca sportiva',
        expFishingDesc: 'Le acque di fronte a Blanes sono ricche di orate, spigole e saraghi. Parti presto, ancora sui fondali rocciosi tra Blanes e Lloret e goditi una giornata di pesca.',
        nearbyTownsTitle: 'Località vicine al Porto di Blanes',
        nearbyTownsIntro: 'I turisti alloggiati sulla costa del Maresme possono raggiungere facilmente il Porto di Blanes:',
        nearbyTownsMalgratTime: '10 min',
        nearbyTownsSantaSusannaTime: '15 min',
        nearbyTownsCalellaTime: '20 min in auto',
        nearbyTownsConjunction: 'e',
        nearbyTownsTransport: 'Raggiungibile anche in treno RENFE linea R1.',
        crossLinksTitle: 'Esplora i nostri servizi da Blanes',
        crossLinkCostaBrava: 'Esplorare tutta la Costa Brava in barca',
        crossLinkLicenseFree: 'Senza patente: cosa cambia dal 1 ottobre',
        crossLinkLicensed: 'Barche con patente a Blanes',
        crossLinkPricing: 'Prezzi e tariffe per stagione',
        crossLinkLloret: 'Escursione in barca a Lloret de Mar',
        crossLinkTossa: 'Naviga fino a Tossa de Mar',
        mapIframeTitle: 'Mappa della posizione - Porto di Blanes',
      },
      schema: {
        name: 'Noleggio Barche a Blanes, Costa Brava',
        description: 'Noleggio barche a Blanes con Licencia de Navegación o con skipper. Porto di Blanes, Costa Brava. Barche fino a 7 persone.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Ho bisogno della patente o esperienza per arrivare a Lloret in barca?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Con il titulín guidi tu fino alla spiaggia di Lloret in circa 15-25 minuti; con l'escursione privata con skipper non servono patente né esperienza.",
        },
        {
          question: 'Fin dove posso arrivare in barca da Blanes verso Lloret?',
          answer: 'Con la Licencia de Navegación arrivi a tutta la costa di Lloret: le 7 cale tra Blanes e la spiaggia di Fenals, la spiaggia di Lloret centro, Cala Banys e Cala Canyelles, e puoi proseguire fino a Tossa de Mar. Fino al 30 settembre 2026 le barche senza patente dovevano fermarsi a Fenals; questa formula non esiste più.',
        },
        {
          question: 'Quanto costa noleggiare una barca per andare a Lloret?',
          answer: 'Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € (bassa stagione), l\'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.',
        },
        {
          question: 'Posso arrivare a Tossa de Mar passando da Lloret?',
          answer: 'Sì. Tossa è circa 4-5 miglia a nord di Fenals. Da Blanes ci arrivi in 30-45 minuti con una barca con Licencia de Navegación (LN) o, se non hai la patente, con l\'escursione privata con skipper.',
        },
        {
          question: 'Cosa succede se il mare è mosso?',
          answer: 'Se le previsioni indicano >20 nodi sostenuti o un\'allerta per onde >1,5 m, non usciamo e scegli tu: nuova data senza costi, buono valido 12 mesi o rimborso in denaro. Il tratto Blanes–Fenals è protetto dalla Tramontana dalla costa stessa, quindi è tra i più sicuri per i principianti anche con vento da nord.',
        },
        {
          question: 'Come arrivo da Lloret de Mar al porto di Blanes?',
          answer: 'In auto sono 10 minuti sulla GI-682 (parcheggio gratuito a 100 m dal porto). In autobus, la linea Lloret-Blanes impiega circa 20 minuti. In taxi il tragitto costa circa 15-18 €. A Lloret non c\'è una base di noleggio: tutte le partenze avvengono dal porto di Blanes.',
        },
        {
          question: 'Quali calette vedrò sulla rotta in barca verso Lloret?',
          answer: 'Uscendo dal porto di Blanes passerai per Cala Sant Francesc, Sa Forcanera, la spiaggia di Santa Cristina, Cala Treumal e Cala Sa Boadella prima di arrivare alla spiaggia di Fenals. Sono le cale più fotografate della Costa Brava sud e, dopo Fenals, la rotta prosegue fino alla spiaggia di Lloret centro.',
        },
      ],
      hero: {
        title: 'Noleggio Barche a Lloret de Mar: Rotta da Blanes con Patente o Skipper',
        subtitle: "Dal porto di Blanes alla spiaggia di Lloret, con sette cale incontaminate della Costa Brava lungo il percorso. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
        badgeFrom: 'Dal Porto di Blanes',
        badgeTime: '15-25 min di navigazione',
        badgeCapacity: 'Fino a 7 persone per barca',
      },
      sections: {
        whyLloretTitle: 'Perché visitare Lloret de Mar in barca?',
        uniquePerspective: 'Prospettiva Unica',
        uniquePerspectiveDesc: 'Vedere Lloret de Mar dal mare ti offre una prospettiva completamente diversa. Ammira le sue iconiche scogliere, le calette nascoste e la famosa scultura "La Mujer Marinera" dall\'acqua.',
        spectacularBeaches: 'Spiagge Spettacolari',
        spectacularBeachesDesc: 'Lloret vanta alcune delle migliori spiagge della Costa Brava: Playa de Lloret, Cala Boadella, Santa Cristina e Cala Treumal. Ognuna con il suo fascino speciale.',
        vibrantAtmosphere: 'Atmosfera Vibrante',
        vibrantAtmosphereDesc: 'Lloret de Mar è famosa per la sua atmosfera vivace, i chiringuitos sulla spiaggia, i ristoranti con vista mare e un\'ampia offerta di intrattenimento. Perfetta per diversi tipi di visitatori.',
        easyAccess: 'Facile Accesso in Barca',
        easyAccessDesc: 'Solo 25 minuti di navigazione da Blanes a Lloret. Puoi ancorare vicino alle spiagge principali o esplorare le calette più appartate prima di arrivare al centro.',
        beachesTitle: 'Principali Spiagge e Calette di Lloret de Mar',
        playaLloret: 'Playa de Lloret',
        playaLloretSub: 'Spiaggia principale - 1,5 km',
        playaLloretDesc: 'La spiaggia principale di Lloret con tutti i servizi, ristoranti e atmosfera vivace.',
        calaBoadella: 'Cala Boadella',
        calaBoadellaSub: 'Spiaggia naturista',
        calaBoadellaDesc: 'Caletta tranquilla e naturista a sud di Lloret, ideale per chi cerca tranquillità.',
        santaCristina: 'Santa Cristina',
        santaCristinaSub: 'Spiaggia per famiglie',
        santaCristinaDesc: 'Bellissima spiaggia per famiglie con eremitaggi e viste eccellenti. Meno affollata della principale.',
        whatToDoTitle: 'Cosa Fare a Lloret de Mar',
        entertainment: 'Intrattenimento e Svago',
        nightlife: 'Discoteche e vita notturna',
        restaurantsSea: 'Ristoranti fronte mare',
        waterSports: 'Sport acquatici',
        santaClotildeMirador: 'Belvedere di Santa Clotilde',
        pointsOfInterest: 'Punti di Interesse',
        mujerMarinera: 'Scultura "La Mujer Marinera"',
        castilloSantJoan: 'Castello di Sant Joan',
        jardinesSantaClotilde: 'Giardini di Santa Clotilde',
        sportsMarina: 'Porto sportivo',
        navigationTipsTitle: 'Consigli di Navigazione per Lloret',
        recommendedRoute: 'Rotta Consigliata',
        recommendedRouteDesc: 'Dal porto di Blanes, dirigiti verso nord seguendo la costa. Passerai per Cala Sant Francesc e S\'Abanell prima di raggiungere Lloret. Mantieni sempre la costa in vista.',
        bestTimes: 'Orari Migliori',
        bestTimesDesc: 'Al mattino (9:00-12:00) per evitare la folla. Nel pomeriggio (16:00-19:00) per goderti l\'atmosfera più vivace. Evita i fine settimana in alta stagione se cerchi tranquillità.',
        whereToAnchor: 'Dove Ancorare',
        whereToAnchorDesc: 'Playa de Lloret: zona designata per imbarcazioni da diporto (segnalata). Cala Boadella: ancoraggio libero ma rispettando i bagnanti. Santa Cristina: ancoraggio nella zona sud della spiaggia.',
        safety: 'Sicurezza',
        safetyDesc: 'Lloret può avere più traffico marittimo. Mantieni una distanza di sicurezza dalle altre imbarcazioni. Rispetta le zone di balneazione e le boe di segnalazione.',
        ctaTitle: 'Pronto per la tua Escursione a Lloret de Mar?',
        ctaDescription: 'Prenota la tua barca dal porto di Blanes e scopri le migliori spiagge di Lloret de Mar con totale libertà e comodità.',
        ctaButton: 'Prenota Escursione a Lloret',
        crossLinkingText: 'Offriamo anche servizi per turisti alloggiati a <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> e <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Da questi paesi della costa del Maresme si raggiunge il Porto di Blanes in 10-20 minuti di auto.',
        relatedTitle: 'Servizi e destinazioni correlate',
        relatedLicenseFree: 'Senza patente: cosa cambia dal 1 ottobre',
        relatedPricing: 'Vedi prezzi per stagione',
        relatedTossa: 'Prosegui il percorso fino a Tossa de Mar',
        relatedCostaBrava: 'Noleggio barche sulla Costa Brava',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Posso arrivare a Tossa de Mar in barca da Blanes?',
          answer: 'Sì. Con la Licencia de Navegación (LN), il titulín di 1 giorno senza esame, guidi tu una delle nostre barche con patente fino a Tossa in 30-45 minuti. Se non hai la patente, prenota l\'escursione privata con skipper. Dal 1 ottobre 2026 non si noleggiano più barche senza patente.',
        },
        {
          question: 'Quanto ci vuole in barca da Blanes a Tossa?',
          answer: 'Tra 30 e 45 minuti dal Porto di Blanes. 7 miglia di costa spettacolare con scogliere e calette vergini.',
        },
        {
          question: 'Quanto costa l\'Escursione Privata con Capitano a Tossa?',
          answer: 'Pacific Craft 625 con skipper professionista, 4 h massimo, fino a 6 persone (più lo skipper). A partire da {excursionBaja4h} € per le 4 ore in bassa stagione (aprile-giugno, settembre-chiusura). Include IVA, skipper, ormeggio, pulizia e assicurazione. Carburante a parte.',
        },
        {
          question: 'Quanto costa noleggiare per Tossa con la Licencia de Navegación (LN)?',
          answer: 'Pacchetti fissi 2 h / 4 h / 8 h, senza skipper. A partire da {licBaja2h} € (2 h bassa stagione) con le barche con patente. 3 fasce stagionali. Cauzione 500 €. IVA, ormeggio, pulizia e assicurazione inclusi; carburante a parte.',
        },
        {
          question: 'Posso sbarcare a Tossa paese dalla barca?',
          answer: 'Non c\'è ormeggio turistico pubblico a Tossa. Si può ancorare in calette vicine come Cala Llevadó, Mar d\'en Roig o Cala Pola.',
        },
        {
          question: 'Vale la pena andare a Tossa in barca se non ho la patente?',
          answer: 'Sì, tramite l\'Escursione Privata con Capitano (Pacific Craft 625, 4 h, a partire da {excursionBaja4h} €). Unica opzione senza necessità di patente.',
        },
      ],
      hero: {
        title: 'Escursioni in Barca a Tossa de Mar',
        subtitle: 'Scopri il più bello villaggio medievale della Costa Brava navigando dal Porto di Blanes. 30-45 min di navigazione fino alla famosa Vila Vella di Tossa de Mar.',
        badgeFrom: 'Dal Porto di Blanes',
        badgeTime: '30-45 min di navigazione',
        badgeCapacity: '4-7 persone',
      },
      sections: {
        whyTossaTitle: 'Perché visitare Tossa de Mar in barca?',
        jewelCostaBrava: 'Il Gioiello della Costa Brava',
        jewelCostaBravaDesc: 'Tossa de Mar è considerato uno dei borghi più belli di Spagna. La famosa Vila Vella (città vecchia) fortificata del XII secolo è unica in tutta la Costa Brava e offre viste spettacolari dal mare.',
        historicHeritage: 'Patrimonio Storico',
        historicHeritageDesc: 'Le mura medievali che circondano la Vila Vella sono Monumento Storico-Artistico Nazionale. Dal mare avrai la migliore prospettiva di questa fortezza del XIII secolo che proteggeva la costa da pirati e invasori.',
        paradisiacalCoves: 'Calette Paradisiache',
        paradisiacalCovesDesc: 'Tossa vanta alcune delle calette più incontaminate e cristalline della Costa Brava: Cala Pola, Cala Bona, Cala d\'es Codolar. Molte accessibili solo dal mare, perfette per ancorare e godersi la privacy.',
        panoramicNavigation: 'Navigazione Panoramica',
        panoramicNavigationDesc: '30-45 min di navigazione lungo la costa ti permetterà di vedere scogliere, calette segrete, e la sagoma di Tossa che cresce all\'orizzonte fino a rivelare tutta la sua maestosità. Un\'esperienza indimenticabile.',
        attractionsTitle: 'Principali Attrazioni di Tossa de Mar',
        vilaVella: 'Vila Vella',
        vilaVellaSub: 'XII secolo - Patrimonio Nazionale',
        vilaVellaDesc: 'Città medievale fortificata con mura, torri e stradine acciottolate. Vista spettacolare dal mare.',
        playaGrande: 'Playa Grande',
        playaGrandeSub: 'Spiaggia principale',
        playaGrandeDesc: 'Ampia spiaggia di sabbia dorata protetta dalle mura medievali. Perfetta per ancorare nelle vicinanze.',
        virginCoves: 'Calette Incontaminate',
        virginCovesSub: 'Accessibili solo via mare',
        virginCovesDesc: 'Cala Pola, Cala Bona, Es Codolar. Acque cristalline e tranquillità assoluta.',
        whatToDoTitle: 'Cosa Fare a Tossa de Mar',
        cultureHistory: 'Cultura e Storia',
        exploreVilaVella: 'Esplorare la Vila Vella medievale',
        climbWalls: 'Salire sulle mura e sulle torri',
        municipalMuseum: 'Museo Municipale',
        tossaLighthouse: 'Faro di Tossa',
        natureRelax: 'Natura e Relax',
        diveCrystalWaters: 'Immersioni in acque cristalline',
        anchorSecretCoves: 'Ancorare in calette segrete',
        coastalPaths: 'Sentieri costieri',
        sunsetFromSea: 'Tramonti dal mare',
        navigationTipsTitle: 'Consigli di Navigazione per Tossa',
        recommendedRoute: 'Rotta Consigliata',
        recommendedRouteDesc: 'Dal porto di Blanes, naviga verso nord passando per Lloret de Mar. Continua costeggiando fino ad avvistare le torri medievali di Tossa. La sagoma della Vila Vella è inconfondibile da lontano.',
        bestSeason: 'Periodo Migliore',
        bestSeasonDesc: 'Da maggio a ottobre. I mesi di giugno e settembre offrono il miglior equilibrio: bel tempo, mare calmo e meno affollamento. Evita agosto se cerchi tranquillità.',
        anchoringZones: 'Zone di Ancoraggio',
        anchoringZonesDesc: 'Playa Grande: zona designata per imbarcazioni da diporto. Cala Pola: ancoraggio libero in acque cristalline. Es Codolar: caletta incontaminata ideale per trascorrere la giornata. Mantieni distanza dalle zone di balneazione segnalate.',
        safeNavigation: 'Navigazione Sicura',
        safeNavigationDesc: 'Raggiungere Tossa richiede pianificazione. Controlla il meteo, porta carburante e acqua a sufficienza. Rispetta i limiti di velocità nelle zone costiere e mantieni sempre la costa in vista.',
        ctaTitle: 'Pronto a Scoprire Tossa de Mar?',
        ctaDescription: 'Prenota la tua barca dal porto di Blanes e vivi l\'esperienza unica di arrivare via mare al borgo medievale più bello della Costa Brava.',
        ctaButton: 'Prenota Escursione a Tossa',
        warningTitle: 'Due modi per arrivare a Tossa da Blanes',
        warningBody: "Dal 1 ottobre 2026 non si noleggiano più barche senza patente. Per arrivare a Tossa da Blanes hai due opzioni: (1) noleggio senza skipper con la Licencia de Navegación (pacchetti 2 h / 4 h / 8 h da {licBaja2h} € con Mingolla Brava 19, Trimarchi 57S o Pacific Craft 625, IVA, ormeggio, pulizia e assicurazione inclusi; carburante e cauzione di 500 € a parte), oppure (2) l'<a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Escursione Privata con Capitano</a> (Pacific Craft 625 + skipper, massimo 4 h, fino a 6 pers., da {excursionBaja4h} € per le 4 ore con IVA, skipper, ormeggio, pulizia e assicurazione inclusi; carburante a parte). Se non hai ancora la patente, la Licencia de Navegación si ottiene in 1 giorno, senza esame.",
        crossLinkingText: 'Offriamo servizio anche per turisti alloggiati a <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> e <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Da questi paesi della costa del Maresme si arriva al Porto di Blanes in 10-20 minuti d\'auto.',
        relatedTitle: 'Servizi e destinazioni correlate',
        relatedCostaBrava: 'Altre destinazioni sulla Costa Brava',
        relatedLicensed: 'Barche con patente per raggiungere Tossa',
        relatedPricing: 'Consulta prezzi e stagioni',
        relatedLloret: 'Percorso intermedio: Lloret de Mar in barca',
        relatedBlanes: 'Porto di partenza: Blanes',
      },
    },
    malgrat: {
      hero: {
        title: 'Noleggio Barche vicino a Malgrat de Mar',
        subtitle: 'In vacanza a Malgrat de Mar? Il Porto di Blanes è a soli 10 minuti in auto. Noleggia una barca e scopri le calette più belle della Costa Brava.',
        badgeDistance: '8 km da Blanes',
        badgeTime: '10 min in auto',
        badgeBeach: 'Spiaggia familiare',
        imageAlt: 'Caletta della Costa Brava con scogliere e pini, a 25 minuti in barca dal Porto di Blanes',
      },
      sections: {
        whyRentTitle: 'Perché noleggiare una barca da Blanes?',
        closestPort: 'Il Porto Più Vicino',
        closestPortDesc: 'Blanes è il porto turistico più vicino a Malgrat de Mar, a soli 10 minuti sulla N-II. Barche con patente ed escursione con skipper, pronte a salpare con tutti i comfort.',
        varietyBoats: 'Con Patente o Skipper',
        varietyBoatsDesc: "Barche per 6-7 persone che guidi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame), oppure escursione privata con skipper fino a 6 persone.",
        fuelIncluded: 'Prezzi Chiari',
        fuelIncludedDesc: 'Pacchetti di 2, 4 o 8 ore con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte in base al consumo reale.',
        noExperience: 'Senza Patente? Esci con lo Skipper',
        noExperienceDesc: 'Se non hai mai navigato, l\'escursione privata con skipper fa per te: tu ti godi le cale e guida lui. E se vuoi prendere il timone, il titulín si ottiene in 1 giorno, senza esame.',
        townAttractionsTitle: 'Cosa Vedere a Malgrat de Mar',
        attraction1: 'Spiaggia di Malgrat',
        attraction1Desc: 'Ampia spiaggia di sabbia dorata con tutti i servizi. Ideale per le famiglie.',
        attraction2: 'Parc Francesc Macià',
        attraction2Desc: 'Grande parco urbano con giardini e aree gioco. Perfetto per una passeggiata.',
        attraction3: 'Lungomare',
        attraction3Desc: 'Passeggiata sul mare con ristoranti e viste sul Mediterraneo.',
        howToGetTitle: 'Come Arrivare al Porto di Blanes',
        byCar: 'In Auto',
        byCarDesc: 'Da Malgrat, prendere la N-II direzione Blanes. 8 km, circa 10 minuti.',
        byTaxi: 'In Taxi',
        byTaxiDesc: 'Taxi da Malgrat al Porto di Blanes: circa 12-15 €, 10 minuti.',
        byPublicTransport: 'Con i Mezzi Pubblici',
        byPublicTransportDesc: 'Treno RENFE linea R1 da Malgrat a Blanes (5 min., ogni 30 min.). Dalla stazione, 15 min. a piedi.',
        parkingAtBlanes: 'Parcheggio a Blanes',
        parkingAtBlanesDesc: 'Parcheggio gratuito disponibile vicino al Porto di Blanes. In estate, arrivare presto.',
        boatDestinationsTitle: 'Esplorare in Barca da Blanes',
        boatDestinationsDesc: 'Naviga verso Lloret de Mar (25 min.) e Tossa de Mar (30-45 min), scoprendo calette come Cala Sant Francesc e Cala Brava.',
        ctaTitle: 'Da Malgrat? La Tua Barca Ti Aspetta a Blanes',
        ctaDescription: 'A soli 10 minuti in auto. Prenota e scopri la Costa Brava.',
        ctaButton: 'Prenota una Barca da Blanes',
      },
      faqItems: [
        {
          question: 'A che distanza si trova Malgrat de Mar dal Porto di Blanes?',
          answer: 'Malgrat de Mar si trova a soli 8 km dal Porto di Blanes, circa 10 minuti in auto sulla N-II. Puoi anche arrivarci in treno RENFE linea R1 in soli 5 minuti.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Ho bisogno della patente nautica?',
          answer: "Sì. Dal 1 ottobre 2026 (RD 1188/2025) per guidare qualsiasi barca a motore a noleggio serve una patente. Basta la Licencia de Navegación, il titulín: si ottiene in 1 giorno, senza esame. Se non ce l'hai, prenota l'escursione privata con skipper: guida lui e tu ti godi il mare.",
        },
        {
          question: 'C\'è parcheggio al Porto di Blanes?',
          answer: 'Sì, c\'è parcheggio gratuito disponibile vicino al Porto di Blanes. In alta stagione consigliamo di arrivare presto per assicurarsi un posto, o considerare treno/taxi.',
        },
        {
          question: 'Posso noleggiare la barca direttamente da Malgrat de Mar?',
          answer: 'No. Malgrat de Mar non ha porto turistico né punto di noleggio barche a motore. Il porto nautico più vicino a Malgrat è il Porto di Blanes (8 km, 10 min in auto o 5 min in treno R1). Tutte le nostre imbarcazioni partono e ritornano al Porto di Blanes.',
        },
        {
          question: 'Quali calette si possono raggiungere in barca da Blanes se alloggio a Malgrat?',
          answer: 'Da Blanes, in circa 25 minuti lungo la costa passi per 7 cale: Sa Forcanera, Cala Sant Francesc, Cala de s\'Agulla, Cala Treumal, spiaggia di Santa Cristina, Cala Sa Boadella e spiaggia di Fenals (a sud di Lloret). Con una barca con Licencia de Navegación (LN) o con l\'escursione privata con skipper puoi proseguire fino a Lloret centro e Tossa de Mar (30-45 min).',
        },
        {
          question: 'C\'è un servizio transfer dagli hotel di Malgrat al Porto di Blanes?',
          answer: 'Non offriamo transfer diretto, ma il tragitto è molto breve: 5 minuti in treno R1 (Malgrat → Blanes) o 10 minuti in auto/taxi (costo approssimativo 12-15 €). La stazione di Blanes è a 10 minuti a piedi dal porto. C\'è anche l\'autobus locale L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'A che distanza si trova Santa Susanna dal Porto di Blanes?',
          answer: 'Santa Susanna si trova a 12 km dal Porto di Blanes, circa 15 minuti in auto sulla N-II. Puoi anche arrivarci in treno RENFE linea R1 in soli 10 minuti.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes se sono a Santa Susanna?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Ho bisogno della patente nautica per noleggiare una barca?',
          answer: "Sì. Dal 1 ottobre 2026 (RD 1188/2025) per guidare qualsiasi barca a motore a noleggio serve una patente. Basta la Licencia de Navegación, il titulín: si ottiene in 1 giorno, senza esame. Se non ce l'hai, prenota l'escursione privata con skipper: guida lui e tu ti godi il mare.",
        },
        {
          question: 'È facile arrivare con i mezzi pubblici da Santa Susanna?',
          answer: 'Sì, la linea R1 di RENFE collega Santa Susanna con Blanes in soli 10 minuti. I treni partono ogni 30 minuti in alta stagione. La stazione di Blanes è a 10 minuti a piedi dal porto.',
        },
        {
          question: 'C\'è noleggio barche nella stessa Santa Susanna?',
          answer: 'No. Santa Susanna ha una spiaggia ampia ma non dispone di porto turistico né servizio di noleggio barche a motore. Il porto nautico più vicino è il Porto di Blanes (12 km, 15 min in auto o 10 min in treno R1). È il punto di noleggio più pratico se alloggi a Santa Susanna.',
        },
        {
          question: 'Qual è l\'escursione in barca migliore se alloggio a Santa Susanna?',
          answer: "Da Blanes consigliamo: (a) escursione privata con skipper di 4h fino a Tossa e Cala Bona (da {excursionBaja4h} €, ideale se non hai patente né esperienza nautica); (b) barca con Licencia de Navegación (LN) per 4h per ancorarsi in 2-3 cale tra Blanes e Lloret o salire fino a Tossa (da 255 € / 4h). Se nessuno del gruppo ha la patente, il titulín si ottiene in 1 giorno, senza esame.",
        },
        {
          question: 'Posso fare un\'escursione in barca al tramonto da Santa Susanna?',
          answer: 'Sì, è molto richiesto. Da Blanes puoi uscire al tramonto (18:30-21:00 a seconda del mese) con una barca con Licencia de Navegación in pacchetto da 2 ore, da {licBaja2h} €, o con l\'escursione privata con skipper. Navigherai tra le 7 cale con la luce dorata. Da Santa Susanna arrivi in 15 min in auto o 10 min in treno. In estate prenota in anticipo.',
        },
        {
          question: 'Posso fare un giro in barca da Santa Susanna senza pilotare io?',
          answer: 'Sì. Prenota l\'escursione privata con skipper: un giro in barca dal porto di Blanes da 2 a 4 ore per fino a 6 persone, con soste per nuotare e fare snorkeling. Non serve alcuna patente. Ideale se viaggi in famiglia e preferisci solo goderti il mare.',
        },
      ],
      hero: {
        title: 'Noleggio Barche vicino a Santa Susanna',
        subtitle: 'In vacanza a Santa Susanna? Il porto di Blanes è a soli 15 minuti in auto. Noleggia una barca con il titulín o esci con uno skipper ed esplora la Costa Brava.',
        badgeDistance: '12 km da Blanes',
        badgeTime: '15 min in auto',
        badgeBeach: 'Zona resort',
        imageAlt: 'Costa di scogliere e acque turchesi della Costa Brava, accessibile in barca da Blanes',
      },
      sections: {
        whyRentTitle: 'Perché noleggiare una barca da Blanes?',
        closestPort: 'Il Porto Più Vicino',
        closestPortDesc: 'Il porto di Blanes è il punto di noleggio nautico più vicino a Santa Susanna. A soli 15 minuti in auto, con barche con patente ed escursione con skipper pronte per la tua avventura.',
        varietyBoats: 'Barche per Tutti',
        varietyBoatsDesc: 'Con la Licencia de Navegación guidi barche per 6-7 persone; senza patente esci con lo skipper nell\'escursione privata (fino a 6 persone).',
        fuelIncluded: 'Nessun Costo Nascosto',
        fuelIncludedDesc: 'IVA, ormeggio, pulizia, assicurazione, giubbotti di salvataggio e dotazioni di sicurezza inclusi. Il carburante si paga a parte in base al consumo.',
        noExperience: 'Prima Volta? Nessun Problema',
        noExperienceDesc: 'Se non hai mai navigato, l\'escursione privata con skipper fa per te: tu ti godi le cale e guida lui. E se vuoi prendere il timone, il titulín si ottiene in 1 giorno, senza esame.',
        townAttractionsTitle: 'Cosa Vedere a Santa Susanna',
        attraction1: 'Spiaggia di Santa Susanna',
        attraction1Desc: 'Lunga spiaggia di sabbia fine con acque calme e poco profonde. Perfetta per famiglie con bambini.',
        attraction2: 'Castell de Can Rates',
        attraction2Desc: 'Torre di difesa storica del XVI secolo, oggi centro culturale con mostre ed eventi.',
        attraction3: 'Zona Resort e Spa',
        attraction3Desc: 'Santa Susanna è rinomata per i suoi complessi alberghieri con spa, piscine e intrattenimento per tutta la famiglia.',
        howToGetTitle: 'Come Arrivare al Porto di Blanes',
        byCar: 'In Auto',
        byCarDesc: 'Da Santa Susanna, prendere la N-II direzione nord verso Blanes. 12 km, circa 15 minuti.',
        byTaxi: 'In Taxi',
        byTaxiDesc: 'Taxi da Santa Susanna al Porto di Blanes: circa 18-22 €, 15 minuti.',
        byPublicTransport: 'Con i Mezzi Pubblici',
        byPublicTransportDesc: 'Treno RENFE linea R1 da Santa Susanna a Blanes (10 min., ogni 30 min.). Dalla stazione, 15 min. a piedi.',
        parkingAtBlanes: 'Parcheggio a Blanes',
        parkingAtBlanesDesc: 'Parcheggio gratuito disponibile vicino al Porto di Blanes. In estate, arrivare presto.',
        boatDestinationsTitle: 'Esplorare in Barca da Blanes',
        boatDestinationsDesc: 'Naviga verso Lloret de Mar (25 min.) e Tossa de Mar (30-45 min), scoprendo calette come Cala Sant Francesc e Cala Brava.',
        ctaTitle: 'Da Santa Susanna? A 15 Minuti dalla Tua Avventura',
        ctaDescription: 'Il porto di Blanes ti aspetta. Prenota con il titulín o con uno skipper e scopri la Costa Brava dal mare.',
        ctaButton: 'Prenota una Barca da Blanes',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'A che distanza si trova Calella dal Porto di Blanes?',
          answer: 'Calella si trova a 17 km dal Porto di Blanes, circa 20 minuti in auto sulla N-II. Puoi anche arrivarci in treno RENFE linea R1 in soli 15 minuti.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes se sono a Calella?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Ho bisogno di esperienza precedente per noleggiare una barca?',
          answer: "Non serve esperienza. Con l'escursione privata con skipper non guidi tu. Se vuoi prendere il timone ti serve la Licencia de Navegación (si ottiene in 1 giorno, senza esame) e, prima di salpare, ti spieghiamo la barca, l'ancoraggio e le norme di sicurezza.",
        },
        {
          question: 'Posso andare e tornare da Calella con i mezzi pubblici?',
          answer: 'Sì, la linea R1 di RENFE collega Calella con Blanes in 15 minuti. I treni partono ogni 30 minuti in stagione. La stazione di Blanes è a circa 10 minuti a piedi dal porto.',
        },
        {
          question: 'C\'è noleggio barche nella stessa Calella?',
          answer: 'Calella è la località più grande del tratto ma non dispone di porto turistico con servizio di noleggio a motore. I porti nautici più vicini sono Blanes (17 km a nord, miglior flotta del tratto) e Arenys de Mar (15 km a sud, prezzi più alti). Consigliamo Blanes per il miglior rapporto qualità-prezzo e collegamento diretto con R1 in 15 minuti.',
        },
        {
          question: 'Posso fare un\'escursione in barca da Calella a Tossa de Mar?',
          answer: 'Non direttamente da Calella (non c\'è noleggio). Da Blanes sì: con una barca con Licencia de Navegación (LN) arrivi a Tossa in 30-45 min (da {licBaja2h} €/2h), oppure con la nostra escursione privata con skipper di 4h fino a Tossa con Cala Bona e la Vila Vella (da {excursionBaja4h} € fino a 6 persone, più lo skipper), che non richiede patente.',
        },
        {
          question: 'Quanto costa il treno R1 da Calella a Blanes?',
          answer: 'Il biglietto singolo R1 Calella → Blanes costa circa 3 € (tariffa ATM zona 4-5). Con la tessera T-Casual 10 viaggi è più economico. Durata: 15 minuti. Frequenza: ogni 30 minuti in stagione. Dalla stazione di Blanes al Porto sono 10 minuti a piedi o 3 min in taxi.',
        },
      ],
      hero: {
        title: 'Noleggio Barche vicino a Calella',
        subtitle: 'Soggiorni a Calella? A soli 20 minuti in auto dal Porto di Blanes. Noleggia una barca per un\'esperienza unica.',
        badgeDistance: '17 km da Blanes',
        badgeTime: '20 min in auto',
        badgeBeach: 'Playa Gran',
        imageAlt: 'Caletta nascosta della Costa Brava con acqua cristallina, sul percorso in barca da Blanes',
      },
      sections: {
        whyRentTitle: 'Perché noleggiare una barca da Blanes?',
        closestPort: 'Il Porto Più Vicino',
        closestPortDesc: 'Blanes è il porto turistico più accessibile da Calella. A 20 minuti dalla C-32 o N-II, con barche con patente, escursione con skipper e servizio professionale.',
        varietyBoats: 'Flotta Completa',
        varietyBoatsDesc: "Barche con patente per chi ha la Licencia de Navegación (si ottiene in 1 giorno, senza esame) ed escursione privata con skipper per chi preferisce non guidare.",
        fuelIncluded: 'Prezzo Chiaro',
        fuelIncludedDesc: 'IVA, ormeggio, pulizia, giubbotti di salvataggio e dotazioni di sicurezza inclusi. Il carburante si paga a parte.',
        noExperience: 'Per Tutti i Livelli',
        noExperienceDesc: 'Se non hai mai navigato, l\'escursione privata con skipper fa per te: tu ti godi le cale e guida lui. E se vuoi prendere il timone, il titulín si ottiene in 1 giorno, senza esame.',
        townAttractionsTitle: 'Cosa Vedere a Calella',
        attraction1: 'Playa Gran de Calella',
        attraction1Desc: 'La spiaggia principale di Calella: lunga distesa di sabbia dorata con ristoranti, bar e tutti i servizi.',
        attraction2: 'Faro di Calella',
        attraction2Desc: 'Faro storico arroccato su una collina con viste panoramiche spettacolari sul Mediterraneo.',
        attraction3: 'Parc Dalmau e Centro Storico',
        attraction3Desc: 'Magnifico parco boscoso con sentieri ombreggiati e l\'affascinante centro storico di Calella con i suoi vicoli medievali.',
        howToGetTitle: 'Come Arrivare al Porto di Blanes',
        byCar: 'In Auto',
        byCarDesc: 'Da Calella, prendere la N-II direzione nord verso Blanes. 17 km, circa 20 minuti.',
        byTaxi: 'In Taxi',
        byTaxiDesc: 'Taxi da Calella al Porto di Blanes: circa 25-30 €, 20 minuti.',
        byPublicTransport: 'Con i Mezzi Pubblici',
        byPublicTransportDesc: 'Treno RENFE linea R1 da Calella a Blanes (15 min., ogni 30 min.). Dalla stazione, 15 min. a piedi.',
        parkingAtBlanes: 'Parcheggio a Blanes',
        parkingAtBlanesDesc: 'Parcheggio gratuito disponibile vicino al Porto di Blanes. In estate, arrivare presto.',
        boatDestinationsTitle: 'Esplorare in Barca da Blanes',
        boatDestinationsDesc: 'Naviga verso Lloret de Mar (25 min.) e Tossa de Mar (30-45 min), scoprendo calette come Cala Sant Francesc e Cala Brava.',
        ctaTitle: 'Da Calella? La Tua Avventura Inizia a Blanes',
        ctaDescription: 'A 20 minuti in auto dal porto di Blanes. Con il titulín o con uno skipper, esplora la Costa Brava.',
        ctaButton: 'Prenota una Barca da Blanes',
      },
    },
    costaBrava: {
      hero: {
        title: 'Noleggio Barche sulla Costa Brava',
        subtitle: "Scopri le cale e le spiagge più belle della Costa Brava a bordo delle nostre barche. Partenze dal porto di Blanes, nel cuore della costa catalana. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
        badgePort: 'Porto di Blanes',
        badgeCapacity: 'Fino a 7 persone',
        badgeLicense: 'Con titulín o skipper',
      },
      sections: {
        introP1: 'La Costa Brava è una delle destinazioni nautiche più spettacolari del Mediterraneo. Con oltre 200 chilometri di litorale tra Blanes e il confine francese, offre una combinazione unica di scogliere, calette con acque cristalline e villaggi medievali.',
        introP2: "Da Costa Brava Rent a Boat ti offriamo il noleggio barche più semplice della Costa Brava: scegli la tua barca nel porto di Blanes e naviga al tuo ritmo. Per guidare basta la Licencia de Navegación (si ottiene in 1 giorno, senza esame); se non ce l'hai, esci con il nostro skipper. Prima di salpare ti spieghiamo la barca e ti diamo tutto il necessario per una giornata perfetta in mare.",
        introP3: 'Il prezzo include IVA, ormeggio, pulizia, assicurazione di responsabilità civile e dotazioni di sicurezza; il carburante si paga a parte in base al consumo. Nessun costo nascosto. Prenota oggi e scopri perché migliaia di famiglie scelgono la Costa Brava ogni estate per le loro avventure in mare.',
        whyChooseTitle: 'Perche scegliere la Costa Brava per noleggiare una barca',
        covesTitle: 'Calette e spiagge inaccessibili via terra',
        covesDesc: 'La Costa Brava nasconde decine di calette raggiungibili solo in barca. Da Blanes, in soli 15-45 minuti raggiungerai spiagge incontaminate con acque turchesi.',
        calmWatersTitle: 'Acque calme e protette',
        calmWatersDesc: 'L\'orientamento della costa e le sue numerose baie creano condizioni ideali per la navigazione, anche per i principianti.',
        accessibleTitle: 'Raggiungibile da Barcellona e Girona',
        accessibleDesc: 'Il nostro porto base a Blanes dista solo 70 minuti da Barcellona e 35 minuti da Girona in autostrada. Parcheggio gratuito accanto al porto.',
        allLevelsTitle: 'Per tutti i livelli',
        allLevelsDesc: 'Che tu non abbia mai navigato o sia uno skipper esperto, abbiamo l\'opzione giusta: l\'escursione privata con skipper se preferisci non guidare, e barche da 80 a 115 CV che guidi con la Licencia de Navegación per spingerti più lontano.',
        navigationGuideTitle: 'Guida alla Navigazione sulla Costa Brava',
        routeBlanesLloret: 'Blanes - Lloret de Mar: 15-30 min, facile',
        routeBlanesLloretDesc: 'Una delle rotte più popolari della Costa Brava. Perfetta per un\'escursione di mezza giornata con sosta a Cala Treumal.',
        routeBlanesTossa: 'Blanes - Tossa de Mar: 30-45 min, media, con patente o skipper',
        routeBlanesTossaDesc: 'La rotta più spettacolare di tutta la costa. Passando per Lloret de Mar e le sue cale, arriverai all\'iconica Vila Vella di Tossa de Mar, la fortezza medievale che domina il Mediterraneo. Si fa con una barca con Licencia de Navegación o con l\'escursione privata con skipper.',
        routeBlaneSantFeliu: 'Blanes - Sant Feliu de Guixols: 1,5h, avanzata, patente richiesta',
        routeBlaneSantFeliuDesc: 'Navigazione in mare aperto che richiede pianificazione e attenzione alle condizioni meteo.',
        routeBlaneCalaBrava: 'Blanes - Cala Brava: 15 min, facile',
        routeBlaneCalaBravaDesc: 'La fuga rapida perfetta per famiglie e principianti. Solo 15 minuti dal Porto di Blanes a questa caletta incontaminata.',
        boatTypesTitle: 'Tipi di Barche per la Costa Brava',
        noLicenseTitle: 'Escursione con Skipper',
        noLicensePower: 'Skipper professionista a bordo',
        noLicenseCapacity: 'Fino a 6 persone a bordo',
        noLicenseNavigation: 'Nessuna patente necessaria',
        noLicenseFuel: 'Carburante non incluso su nessuna barca',
        noLicensePrice: 'Uscite da 2 a 4 ore',
        noLicenseDesc: 'L\'escursione privata con skipper è l\'opzione per famiglie e gruppi che vogliono scoprire le cale senza guidare: lo skipper sceglie la cala del giorno in base al vento e tu ti godi il mare. Parte dal porto di Blanes sul Pacific Craft 625, fino a 6 persone più lo skipper. IVA, skipper, ormeggio, pulizia e assicurazione inclusi; il carburante si paga a parte.',
        licensedTitle: 'Barche Con Patente',
        licensedPower: 'Da 80 CV a 115 CV',
        licensedCapacity: 'Fino a 7 persone a bordo',
        licensedNavigation: 'Navigazione in alto mare senza limiti',
        licensedFuel: 'Carburante NON incluso (deposito separato)',
        licensedPrice: 'Pacchetti da 2, 4 e 8 ore',
        licensedDesc: 'Per navigatori qualificati che vogliono esplorare oltre la costa immediata. Più potenza, autonomia e capacità. Il carburante viene addebitato separatamente. Basta la Licencia de Navegación (LN); valgono anche PNB, PER o titoli europei equivalenti.',
        bestCovesTitle: 'Le Migliori Calette della Costa Brava in Barca',
        calaBravaName: 'Cala Brava',
        calaBravaDesc: 'Un gioiello nascosto a soli 15 minuti in barca da Blanes. Acque turchesi intense e fondali spettacolari per lo snorkeling.',
        calaSantFrancescName: 'Cala Sant Francesc',
        calaSantFrancescDesc: 'Tra Blanes e Lloret de Mar, questa caletta di sabbia fine con acque trasparenti e perfetta per le famiglie.',
        calaTreumalName: 'Cala Treumal',
        calaTreumalDesc: 'Al confine tra Blanes e Lloret, Cala Treumal unisce vegetazione subtropicale e acque mediterranee cristalline.',
        calaBBoadellaName: 'Cala Boadella',
        calaBBoadellaDesc: 'Considerata la caletta più bella di Lloret de Mar. Spiaggia di sabbia dorata protetta da scogliere boscose.',
        platjaPalomeraName: 'Platja de Sa Palomera',
        platjaPalomeraDesc: 'La spiaggia più iconica di Blanes, che segna l\'inizio ufficiale della Costa Brava.',
        pricingTitle: 'Prezzi Noleggio Barche Costa Brava 2026',
        ctaTitle: 'Prenota la Tua Barca sulla Costa Brava',
        ctaDescription: 'Scegli barca, data e orario: con il titulín o con uno skipper. Assicurazione e dotazioni di sicurezza incluse. Prenota via WhatsApp: confermiamo in meno di 2 ore.',
        ctaButton: 'Prenota via WhatsApp',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Ho bisogno di esperienza per noleggiare una barca sulla Costa Brava?',
        experienceA: "No, non serve esperienza. Con l'escursione privata con skipper non guidi tu. Per prendere il timone basta la Licencia de Navegación (si ottiene in 1 giorno, senza esame) ed essere maggiorenni; prima di partire ti mostriamo come manovrare, ancorare e usare le dotazioni di sicurezza. Il nostro staff è reperibile per telefono durante tutta la navigazione.",
        distanceQ: 'Fin dove posso navigare da Blanes?',
        distanceA: 'Con la Licencia de Navegación, di giorno e vicino alla costa, da Blanes arrivi a Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min), Cala Treumal e Tossa de Mar (30-45 min) e, in giornata intera, a Sant Feliu de Guíxols. Con l\'escursione privata con skipper fai la rotta senza patente.',
        weatherQ: 'Cosa succede se c\'e maltempo il giorno della mia prenotazione?',
        weatherA: 'La sicurezza è la nostra priorità. Se annulliamo noi per maltempo, scegli tra nuova data senza costi, un buono per l\'importo versato valido 12 mesi o il rimborso integrale in denaro. Con la Garanzia maltempo puoi inoltre annullare tu con rimborso integrale (escluso il prezzo della garanzia) se la previsione AEMET del giorno prima indica avviso costiero o vento di 15 nodi o più.',
        petsQ: 'Posso portare animali domestici sulla barca?',
        petsA: 'Sì, gli animali domestici sono benvenuti su tutte le nostre barche. Consigliamo di portare acqua fresca, un asciugamano e una protezione solare adeguata per il vostro animale.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'A che distanza si trova Tordera dal Porto di Blanes?',
          answer: 'Tordera si trova a soli 10 km dal Porto di Blanes, circa 15 minuti in auto sulla C-32 o sulla strada locale. Puoi anche arrivarci in treno RENFE linea R1 in soli 8 minuti dalla stazione di Blanes.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes se abito a Tordera?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Ho bisogno della patente nautica?',
          answer: "Sì. Dal 1 ottobre 2026 (RD 1188/2025) per guidare qualsiasi barca a motore a noleggio serve una patente. Basta la Licencia de Navegación, il titulín: si ottiene in 1 giorno, senza esame. Se non ce l'hai, prenota l'escursione privata con skipper: guida lui e tu ti godi il mare.",
        },
        {
          question: 'C\'è parcheggio al Porto di Blanes?',
          answer: 'Sì, c\'è parcheggio gratuito disponibile vicino al Porto di Blanes. Da Tordera puoi parcheggiare comodamente dato che essendo una zona meno turistica di altri punti della costa, di solito c\'è disponibilità anche in alta stagione.',
        },
      ],
      seo: {
        title: "Noleggio Barca Tordera | Porto Blanes a 15 min | Patente o Skipper",
        description: "In vacanza a Tordera? Il porto di Blanes è a 15 min. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
        ogTitle: 'Noleggio Barca Tordera | Delta del Tordera in Barca',
        ogDescription: 'Da Tordera al porto di Blanes in 15 min. Con titulín o con skipper.',
      },
      schema: {
        name: 'Noleggio Barche vicino a Tordera',
        description: 'Noleggia barche dal porto di Blanes, a soli 15 minuti in auto da Tordera. Con la Licencia de Navegación o con uno skipper.',
      },
      breadcrumbName: 'Noleggio Barche Tordera',
      sections: {
        heroTitle: 'Noleggio Barche vicino a Tordera',
        heroSubtitle: 'Tordera è un comune residenziale dell\'entroterra che funge da porta d\'accesso alla Costa Brava. A soli 15 minuti in auto dal Porto di Blanes, o 8 minuti in treno, è un punto di partenza ideale per godersi il mare. Con parcheggio facile al porto e senza la ressa della costa, navigare da Blanes è l\'opzione migliore per i residenti e visitatori di Tordera.',
        heroBadgeCar: '10 km / 15 min in auto',
        heroBadgeTransport: 'RENFE R1: 8 min',
        heroBadgeExtra: 'Parcheggio facile',
        whyTitle: 'Perché noleggiare una barca da Blanes se sei a Tordera?',
        whyCard1Title: 'Il tuo porto più vicino',
        whyCard1Desc: 'Il Porto di Blanes si trova a soli 10 km da Tordera, il che lo rende il punto di noleggio barche più vicino e accessibile. Che tu sia residente o di passaggio, in 15 minuti puoi essere a navigare nelle acque cristalline della Costa Brava. Il collegamento stradale è diretto e senza complicazioni.',
        whyCard2Title: 'Con Patente o Skipper',
        whyCard2Desc: "Con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) guidi le nostre barche per 6-7 persone. Se nessuno del gruppo ha la patente, l'escursione privata con skipper porta fino a 6 persone.",
        whyCard3Title: 'Prezzi chiari, senza sorprese',
        whyCard3Desc: 'Pacchetti di 2, 4 o 8 ore con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte in base al consumo reale, su tutte le barche.',
        whyCard4Title: 'Nessuna esperienza precedente necessaria',
        whyCard4Desc: 'Con l\'escursione privata con skipper non servono esperienza né patente. Se guidi tu, prima di salpare ti spieghiamo la barca, le regole base di navigazione e gli angoli più belli da esplorare.',
        townTitle: 'Tordera: porta d\'accesso alla Costa Brava',
        townIntro: 'Tordera è un comune tranquillo e ben collegato, situato nella valle del fiume Tordera. La sua posizione strategica tra l\'entroterra e la costa lo rende una base eccellente per esplorare la Costa Brava. Molti residenti di Tordera approfittano della vicinanza al Porto di Blanes per godersi la nautica senza la ressa delle grandi località costiere.',
        townCard1Title: 'Entroterra e natura',
        townCard1Desc: 'Comune residenziale circondato dalla natura, con il Montnegre e il Corredor come parchi naturali vicini. Combina escursioni nell\'entroterra con una giornata di navigazione costiera.',
        townCard2Title: 'A pochi minuti dalla costa',
        townCard2Desc: 'Anche se si trova nell\'entroterra, Tordera ha accesso rapido sia al Maresme che alla Costa Brava. Il Porto di Blanes è il tuo collegamento diretto con il Mediterraneo.',
        townCard3Title: 'Ben collegato',
        townCard3Desc: 'Con stazione ferroviaria RENFE (linea R1), autostrada C-32 e buone strade locali, arrivare al Porto di Blanes da Tordera è rapido e comodo con qualsiasi mezzo di trasporto.',
        howTitle: 'Come arrivare da Tordera al Porto di Blanes',
        howCarTitle: 'In auto (15 minuti)',
        howCarDesc: 'Da Tordera, prendi la strada in direzione Blanes (GI-600 o C-32). Sono 10 km di tragitto diretto fino al Porto di Blanes. Il parcheggio nella zona del porto è gratuito e generalmente ha buona disponibilità, soprattutto se arrivi la mattina.',
        howTaxiTitle: 'In taxi',
        howTaxiDesc: 'Un taxi da Tordera al Porto di Blanes costa circa 15-20 €. È un\'opzione rapida e comoda per andare e tornare.',
        howTransportTitle: 'In treno RENFE (8 minuti)',
        howTransportDesc: 'La linea R1 di Rodalies de RENFE collega Tordera con Blanes in soli 8 minuti. È l\'opzione più rapida ed economica. I treni partono ogni 30 minuti in stagione. Dalla stazione di Blanes, il porto è a 10-15 minuti a piedi lungo il lungomare.',
        howParkingTitle: 'Parcheggio a Blanes',
        howParkingDesc: 'C\'è parcheggio gratuito vicino al Porto di Blanes. I residenti di Tordera hanno il vantaggio di arrivare presto dall\'entroterra, quindi trovare posto di solito è più facile che per chi viene da località costiere più lontane.',
        destsTitle: 'Cosa puoi vedere in barca da Blanes?',
        destsIntro: 'Dal Porto di Blanes puoi navigare verso nord lungo la spettacolare costa della Costa Brava. Scopri calette di acque turchesi nascoste tra le scogliere, spiagge accessibili solo via mare, e borghi affascinanti come Lloret de Mar e la storica Tossa de Mar con la sua città medievale murata.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Calette di Blanes',
        pricingTitle: 'Prezzi noleggio barche',
        pricingIntro: 'Prezzi trasparenti, con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte su tutte le barche.',
        pricingNoLicTitle: 'Escursione privata con skipper',
        pricingNoLicFrom: 'Da {excursionBaja2h} € / 2 ore',
        pricingNoLicCapacity: 'Capacità: fino a 6 persone, senza patente',
        pricingLicTitle: 'Barche con patente',
        pricingLicFrom: 'Da {licBaja2h} € / 2 ore',
        pricingLicEngines: 'Motori da 80 a 115 CV',
        pricingLicCapacity: 'Capacità: fino a 7 persone',
        pricingButton: 'Vedi tutti i prezzi e le barche',
        ctaTitle: 'Prenota la tua barca da Tordera',
        ctaDesc: 'In 15 minuti in auto o 8 minuti in treno sarai al Porto di Blanes pronto a salpare. Contattaci su WhatsApp per prenotare la tua barca e scoprire la Costa Brava dall\'acqua.',
        ctaButton: 'Prenota su WhatsApp',
        faqTitle: 'Domande frequenti sul noleggiare una barca da Tordera',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'A che distanza si trova Palafolls dal Porto di Blanes?',
          answer: 'Palafolls si trova a soli 8 km dal Porto di Blanes, circa 12 minuti in auto. È uno dei comuni più vicini al porto, il che lo rende un punto ideale per fare un\'escursione in barca sulla Costa Brava.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes se sono a Palafolls?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Posso andare dal campeggio di Palafolls al Porto di Blanes facilmente?',
          answer: 'Sì, dai campeggi della zona di Palafolls (come La Masía o Neptuno) arrivi al Porto di Blanes in circa 10-15 minuti in auto. Ci sono linee di autobus che collegano entrambe le località, anche se l\'auto è l\'opzione più comoda.',
        },
        {
          question: 'Ho bisogno di esperienza per noleggiare una barca?',
          answer: "Non serve esperienza. Con l'escursione privata con skipper non guidi tu. Se vuoi prendere il timone ti serve la Licencia de Navegación (si ottiene in 1 giorno, senza esame) e, prima di salpare, ti spieghiamo la barca, l'ancoraggio e le norme di sicurezza.",
        },
      ],
      seo: {
        title: "Noleggio Barca Palafolls | Porto Blanes a 12 min | Patente o Skipper",
        description: "In vacanza a Palafolls? Il porto di Blanes è a 12 min. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
        ogTitle: 'Noleggio Barca Palafolls | 12 min al Porto Blanes',
        ogDescription: 'Da Palafolls al porto di Blanes in 12 min. Con titulín o con skipper.',
      },
      schema: {
        name: 'Noleggio Barche vicino a Palafolls',
        description: 'Noleggia barche dal porto di Blanes, a soli 12 minuti in auto da Palafolls. Con la Licencia de Navegación o con uno skipper.',
      },
      breadcrumbName: 'Noleggio Barche Palafolls',
      sections: {
        heroTitle: 'Noleggio Barche vicino a Palafolls',
        heroSubtitle: 'Palafolls è un comune dell\'entroterra del Maresme noto per i suoi numerosi campeggi e resort nella natura. A soli 12 minuti in auto dal porto di Blanes, è il punto di partenza perfetto per un\'escursione in barca in Costa Brava. Con il titulín o con uno skipper, è l\'attività ideale per le famiglie in campeggio che cercano qualcosa di diverso.',
        heroBadgeCar: '8 km / 12 min in auto',
        heroBadgeTransport: 'Molto vicino a Blanes',
        heroBadgeExtra: 'Zona campeggi',
        whyTitle: 'Perché noleggiare una barca da Blanes se sei a Palafolls?',
        whyCard1Title: 'A 12 minuti dal porto',
        whyCard1Desc: 'Palafolls è uno dei comuni più vicini al Porto di Blanes. Con soli 8 km di distanza, puoi uscire dal campeggio la mattina, navigare per qualche ora lungo la Costa Brava e tornare in tempo per pranzo. È l\'escursione perfetta per una giornata di vacanza diversa.',
        whyCard2Title: 'Ideale per campeggiatori',
        whyCard2Desc: 'Se alloggi in uno dei campeggi di Palafolls come La Masía, Neptuno, o nei complessi di bungalow della zona, noleggiare una barca è l\'attività di punta che renderà uniche le tue vacanze. Molte famiglie dei campeggi vicini ci visitano ogni stagione.',
        whyCard3Title: 'Prezzi chiari, senza sorprese',
        whyCard3Desc: 'Pacchetti di 2, 4 o 8 ore con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte in base al consumo reale, su tutte le barche.',
        whyCard4Title: 'Nessuna esperienza precedente necessaria',
        whyCard4Desc: 'Con l\'escursione privata con skipper non servono esperienza né patente. Se guidi tu, prima di salpare ti spieghiamo la barca, le regole base di navigazione e gli angoli più belli da esplorare.',
        townTitle: 'Palafolls: campeggi, natura e mare',
        townIntro: 'Palafolls combina la tranquillità di un borgo dell\'entroterra con la vicinanza al mare. La sua ampia offerta di campeggi e alloggi rurali attira migliaia di famiglie europee ogni estate. Completa il tuo soggiorno con una giornata di navigazione nelle calette più belle della Costa Brava.',
        townCard1Title: 'Zona campeggi',
        townCard1Desc: 'Camping La Masía, Neptuno e altri complessi turistici della zona attraggono famiglie da tutta Europa. Un\'escursione in barca è l\'attività perfetta per completare le vacanze.',
        townCard2Title: 'A pochi minuti dal mare',
        townCard2Desc: 'Anche se Palafolls è un comune dell\'entroterra, le spiagge di Blanes e Malgrat sono a meno di 10 minuti. Il Porto di Blanes è la tua porta d\'accesso alla Costa Brava via mare.',
        townCard3Title: 'Natura e castello',
        townCard3Desc: 'Il Castello di Palafolls e i sentieri della zona offrono passeggiate tranquille. Combina natura dell\'entroterra con l\'emozione di navigare in acque cristalline.',
        howTitle: 'Come arrivare da Palafolls al Porto di Blanes',
        howCarTitle: 'In auto (12 minuti)',
        howCarDesc: 'Da Palafolls, prendi la BV-6001 in direzione Blanes. Sono solo 8 km fino al Porto di Blanes. Il tragitto è rapido e semplice, con buona segnaletica. Dai campeggi della zona, il percorso è ancora più diretto.',
        howTaxiTitle: 'In taxi',
        howTaxiDesc: 'Un taxi da Palafolls al Porto di Blanes costa circa 12-18 €. È un\'opzione comoda se non disponi di auto propria.',
        howTransportTitle: 'In autobus',
        howTransportDesc: 'Palafolls non ha stazione ferroviaria, ma ci sono linee di autobus che collegano con Blanes. Il tragitto dura circa 20 minuti. Consulta gli orari delle linee locali in alta stagione, poiché la frequenza aumenta durante l\'estate.',
        howParkingTitle: 'Parcheggio a Blanes',
        howParkingDesc: 'C\'è parcheggio gratuito disponibile vicino al Porto di Blanes. In alta stagione (luglio-agosto) raccomandiamo di arrivare presto per assicurarsi il posto auto.',
        destsTitle: 'Cosa puoi vedere in barca da Blanes?',
        destsIntro: 'Dal Porto di Blanes puoi navigare verso nord esplorando la spettacolare costa della Costa Brava. Calette nascoste di acque turchesi, scogliere ricoperte di pini e l\'imponente profilo di Tossa de Mar all\'orizzonte. Tutto questo a portata di mano dalla barca.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Calette di Blanes',
        pricingTitle: 'Prezzi noleggio barche',
        pricingIntro: 'Prezzi trasparenti, con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte su tutte le barche.',
        pricingNoLicTitle: 'Escursione privata con skipper',
        pricingNoLicFrom: 'Da {excursionBaja2h} € / 2 ore',
        pricingNoLicCapacity: 'Capacità: fino a 6 persone, senza patente',
        pricingLicTitle: 'Barche con patente',
        pricingLicFrom: 'Da {licBaja2h} € / 2 ore',
        pricingLicEngines: 'Motori da 80 a 115 CV',
        pricingLicCapacity: 'Capacità: fino a 7 persone',
        pricingButton: 'Vedi tutti i prezzi e le barche',
        ctaTitle: 'Prenota la tua barca da Palafolls',
        ctaDesc: 'In 12 minuti sarai al Porto di Blanes pronto a salpare. L\'escursione perfetta dal tuo campeggio. Contattaci su WhatsApp per prenotare.',
        ctaButton: 'Prenota su WhatsApp',
        faqTitle: 'Domande frequenti sul noleggiare una barca da Palafolls',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'A che distanza si trova Pineda de Mar dal Porto di Blanes?',
          answer: 'Pineda de Mar si trova a 15 km dal Porto di Blanes, circa 18 minuti in auto sulla N-II. Puoi anche arrivarci in treno RENFE linea R1 in soli 12 minuti dalla stazione di Blanes.',
        },
        {
          question: 'Quanto costa noleggiare una barca da Blanes se sono a Pineda de Mar?',
          answer: "Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper. Le barche con patente si noleggiano a pacchetti di 2, 4 o 8 ore da {licBaja2h} € e l'escursione privata con skipper da {excursionBaja2h} € (2 ore). Il carburante si paga a parte.",
        },
        {
          question: 'Ho bisogno della patente nautica per noleggiare una barca?',
          answer: "Sì. Dal 1 ottobre 2026 (RD 1188/2025) per guidare qualsiasi barca a motore a noleggio serve una patente. Basta la Licencia de Navegación, il titulín: si ottiene in 1 giorno, senza esame. Se non ce l'hai, prenota l'escursione privata con skipper: guida lui e tu ti godi il mare.",
        },
        {
          question: 'Posso andare da Pineda de Mar a Blanes con i mezzi pubblici?',
          answer: 'Sì, la linea R1 di RENFE collega Pineda de Mar con Blanes in 12 minuti. I treni partono ogni 30 minuti in stagione. La stazione di Blanes è a circa 10 minuti a piedi dal porto.',
        },
        {
          question: 'C\'è noleggio barche a Pineda de Mar stessa?',
          answer: 'No, Pineda de Mar non ha un porto turistico con noleggio barche. Il porto più vicino per tutto l\'Alt Maresme (Malgrat, Santa Susanna, Pineda e Calella) è il porto di Blanes, a 18 minuti in auto o 12 minuti con il treno R1.',
        },
        {
          question: 'Quali calette posso visitare partendo da Blanes?',
          answer: 'Con una barca con Licencia de Navegación o con l\'escursione privata con skipper visiti Cala Sant Francesc, Sa Forcanera, la spiaggia di Santa Cristina, Cala Sa Boadella e la spiaggia di Fenals (a sud di Lloret), e puoi proseguire fino a Tossa de Mar.',
        },
        {
          question: 'Posso fare un giro in barca senza pilotare io?',
          answer: 'Sì. Se preferisci non guidare, prenota l\'escursione privata con skipper: partenze dal porto di Blanes da 2 a 8 ore, fino a 6 persone, con soste per nuotare e fare snorkeling nelle calette. Non serve alcuna patente.',
        },
      ],
      seo: {
        title: "Noleggio Barca Pineda de Mar | Porto Blanes a 18 min | Patente o Skipper",
        description: "In vacanza a Pineda de Mar? Il porto di Blanes è a 18 min. Dal 1 ottobre 2026 noleggi con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o esci con uno skipper.",
        ogTitle: 'Noleggio Barca Pineda de Mar | 18 min al Porto Blanes',
        ogDescription: 'Da Pineda de Mar al porto di Blanes in 18 min. Con titulín o con skipper.',
      },
      schema: {
        name: 'Noleggio Barche vicino a Pineda de Mar',
        description: 'Noleggia barche dal porto di Blanes, a soli 18 minuti in auto da Pineda de Mar. Con la Licencia de Navegación o con uno skipper.',
      },
      breadcrumbName: 'Noleggio Barche Pineda de Mar',
      sections: {
        heroTitle: 'Noleggio Barche vicino a Pineda de Mar',
        heroSubtitle: "Pineda de Mar è una delle principali mete turistiche della costa del Maresme, con decine di hotel e resort all-inclusive. Il porto di Blanes, a soli 18 minuti in auto o 12 minuti in treno, è il punto di noleggio barche più vicino. Goditi la Costa Brava con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) o con uno skipper.",
        heroBadgeCar: '15 km / 18 min in auto',
        heroBadgeTransport: 'RENFE R1: 12 min',
        heroBadgeExtra: 'Costa del Maresme',
        heroImageAlt: 'Acque turchesi della Costa Brava a 18 minuti da Pineda de Mar, partendo dal Porto di Blanes',
        whyTitle: 'Perché noleggiare una barca da Blanes se sei a Pineda de Mar?',
        whyCard1Title: 'Il porto più vicino con noleggio barche',
        whyCard1Desc: 'Pineda de Mar non dispone di porto turistico né di servizio di noleggio imbarcazioni. Il Porto di Blanes è il punto più vicino dove puoi noleggiare una barca, a soli 15 km sulla strada N-II. Se alloggi in uno dei molti hotel di Pineda, in meno di 20 minuti sarai a navigare nelle acque cristalline della Costa Brava.',
        whyCard2Title: 'Con Patente o Skipper',
        whyCard2Desc: "Con la Licencia de Navegación (si ottiene in 1 giorno, senza esame) guidi le nostre barche per 6-7 persone. Se nessuno del gruppo ha la patente, l'escursione privata con skipper porta fino a 6 persone.",
        whyCard3Title: 'Prezzi chiari, senza sorprese',
        whyCard3Desc: 'Pacchetti di 2, 4 o 8 ore con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte in base al consumo reale, su tutte le barche.',
        whyCard4Title: 'Nessuna esperienza precedente necessaria',
        whyCard4Desc: 'Con l\'escursione privata con skipper non servono esperienza né patente. Se guidi tu, prima di salpare ti spieghiamo la barca, le regole base di navigazione e gli angoli più belli da esplorare.',
        townTitle: 'Pineda de Mar: attività per ospiti degli hotel',
        townIntro: 'Pineda de Mar è nota per la sua ampia offerta alberghiera, con numerosi hotel e resort che attraggono famiglie da tutta Europa. Se cerchi un\'attività diversa durante le tue vacanze, noleggiare una barca ed esplorare la Costa Brava dall\'acqua è un\'esperienza indimenticabile che completa perfettamente il tuo soggiorno in spiaggia.',
        townCard1Title: 'Zona alberghiera di primo livello',
        townCard1Desc: 'Decine di hotel e resort all-inclusive in prima linea di spiaggia. Evadi per qualche ora per vivere l\'esperienza nautica che renderà uniche le tue vacanze.',
        townCard2Title: 'Spiaggia di Pineda',
        townCard2Desc: 'Oltre 1 km di spiaggia di sabbia dorata con tutti i servizi. Dopo aver navigato, torna al tuo hotel a rilassarti in riva al mare.',
        townCard3Title: 'Perfetta per famiglie',
        townCard3Desc: 'Pineda è una meta per famiglie per eccellenza. L\'escursione privata con skipper è ideale per un\'uscita in famiglia lungo la costa: guida lo skipper e voi vi godete il mare.',
        howTitle: 'Come arrivare da Pineda de Mar al Porto di Blanes',
        howCarTitle: 'In auto (18 minuti)',
        howCarDesc: 'Prendi la N-II in direzione nord verso Blanes. Sono 15 km di tragitto comodo e diretto. Dalla maggior parte degli hotel di Pineda de Mar arriverai al Porto di Blanes in circa 18 minuti. Il tragitto costeggia il mare ed è molto piacevole.',
        howTaxiTitle: 'In taxi',
        howTaxiDesc: 'Un taxi da Pineda de Mar al Porto di Blanes costa circa 20-25 €. È una buona opzione se non disponi di auto o preferisci non preoccuparti del parcheggio.',
        howTransportTitle: 'In treno RENFE (12 minuti)',
        howTransportDesc: 'La linea R1 di Rodalies de RENFE collega Pineda de Mar con Blanes in soli 12 minuti. I treni partono ogni 30 minuti in alta stagione. Dalla stazione di Blanes, il porto è a circa 10-15 minuti a piedi lungo il lungomare.',
        howParkingTitle: 'Parcheggio a Blanes',
        howParkingDesc: 'C\'è parcheggio gratuito disponibile vicino al Porto di Blanes. In alta stagione (luglio-agosto) raccomandiamo di arrivare presto o di considerare il treno come alternativa comoda e rapida.',
        destsTitle: 'Cosa puoi vedere in barca da Blanes?',
        destsIntro: 'Dal porto di Blanes puoi navigare verso nord lungo la spettacolare costa della Costa Brava. Scopri cale nascoste, scogliere imponenti e borghi medievali come Tossa de Mar. Con la Licencia de Navegación o con uno skipper arrivi alle cale più belle della zona e fino a Tossa.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Calette di Blanes',
        pricingTitle: 'Prezzi noleggio barche',
        pricingIntro: 'Prezzi trasparenti, con IVA, ormeggio, pulizia e assicurazione inclusi. Il carburante si paga a parte su tutte le barche.',
        pricingNoLicTitle: 'Escursione privata con skipper',
        pricingNoLicFrom: 'Da {excursionBaja2h} € / 2 ore',
        pricingNoLicCapacity: 'Capacità: fino a 6 persone, senza patente',
        pricingLicTitle: 'Barche con patente',
        pricingLicFrom: 'Da {licBaja2h} € / 2 ore',
        pricingLicEngines: 'Motori da 80 a 115 CV',
        pricingLicCapacity: 'Capacità: fino a 7 persone',
        pricingButton: 'Vedi tutti i prezzi e le barche',
        ctaTitle: 'Prenota la tua barca da Pineda de Mar',
        ctaDesc: 'In 18 minuti sarai al Porto di Blanes pronto a salpare. Contattaci su WhatsApp per prenotare la tua barca e vivere un\'esperienza unica sulla Costa Brava.',
        ctaButton: 'Prenota su WhatsApp',
        faqTitle: 'Domande frequenti sul noleggiare una barca da Pineda de Mar',
      },
    },
    newsletter: {
      title: 'Guida gratuita alle calette segrete',
      subtitle: 'Ricevi la nostra guida con le 10 migliori calette della Costa Brava accessibili solo in barca',
      placeholder: 'La tua email',
      button: 'Invia guida gratuita',
      success: 'Guida inviata! Controlla la tua email.',
      error: 'Errore di invio. Riprova.',
    },
  },
  activitiesSection: {
    title: "Oltre la barca: moto d'acqua ed eFoil",
    subtitle: "Prendi i comandi di una moto d'acqua a Blanes o vola sull'acqua con l'eFoil. Senza patente e senza esperienza: ti spieghiamo tutto prima di partire.",
    subtitleShort: "Moto d'acqua o eFoil a Blanes.\nSenza patente né esperienza:\nti spieghiamo tutto prima del via.",
  },
  titulinSection: {
    title: "Cos'è il titulín e quali barche puoi guidare",
    subtitle: "Titolo nautico di base: 6 ore in una scuola autorizzata, senza esame e valido per sempre. Con esso guidi le nostre tre barche con patente.",
    ctaPrimary: "Cos'è il titulín?",
    captainedLine: "Preferisci non stare al timone?",
    captainedCta: "Esci con uno skipper professionista",
  },
  businessLinesSection: {
    title: "Scegli come vuoi navigare",
    subtitle:
      "A ore, con quota mensile da socio o imparando per prendere la patente.",
    tiles: [
      {
        name: "Noleggio barche",
        status: "Con patente o skipper\nA ore dal porto di Blanes",
        statusShort: "Con patente o skipper\nA ore da Blanes",
        cta: "Vedi la flotta",
        imageAlt: "Barca a noleggio ormeggiata in una cala della Costa Brava",
      },
      {
        name: "Boat Club",
        status: "Barca condivisa da 220 € al mese\nLista d'attesa aperta!",
        statusShort: "Barca condivisa da 220 €/mese\nLista d'attesa aperta!",
        cta: "Scopri il Boat Club",
        imageAlt: "Postazione di guida di una barca nel porto di Blanes",
      },
      {
        name: "Scuola nautica",
        status: "Presto nel porto di Blanes\nNon ci sono ancora iscrizioni né posti aperti",
        statusShort: "Presto a Blanes\nAncora nessuna iscrizione",
        cta: "Vedi la scuola",
        imageAlt: "Mani al timone di una barca in navigazione",
      },
    ],
  },
  extrasSection: {
    title: "Extra per la tua giornata in mare",
    subtitle: "Aggiungili a qualsiasi barca della flotta, al momento della prenotazione o al porto. Stesso prezzo su tutte le barche.",
    packsTitle: "Pacchetti convenienti",
    packSaving: "Invece di {price} separatamente",
  },
};
