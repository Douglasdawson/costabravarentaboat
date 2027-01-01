import type { Translations } from "../lib/translations";

export const nl: Translations = {
  account: {
    signIn: "Inloggen",
    close: "Sluiten",
    loginTitle: "Inloggen",
    registerTitle: "Maak je account aan",
    registerIntro: "Je verhuurgeschiedenis, 5% korting na elke tocht en toegang tot de vaarschool en de Boat Club, alles op één plek.",
    email: "E-mailadres",
    password: "Wachtwoord",
    passwordHint: "Minimaal 8 tekens",
    showPassword: "Wachtwoord tonen",
    hidePassword: "Wachtwoord verbergen",
    firstName: "Voornaam",
    lastName: "Achternaam",
    phonePrefix: "Landnummer",
    phone: "Telefoon",
    howHeard: "Hoe heb je ons leren kennen?",
    howHeardOptions: {
      social: "Sociale media",
      ai: "Een AI-assistent (ChatGPT, Gemini...)",
      friend: "Een vriend of familielid",
      search: "Zoekmachine (Google, Bing...)",
      ad: "Een online advertentie",
      press: "Een artikel in de pers",
      other: "Anders",
    },
    marketingOptIn: "Ik wil aanbiedingen en nieuws van Costa Brava Rent a Boat per e-mail ontvangen. Dit is optioneel.",
    acceptPrefix: "Ik accepteer de ",
    termsLabel: "algemene voorwaarden",
    acceptMid: " en heb het ",
    privacyLabel: "privacybeleid",
    acceptSuffix: " gelezen.",
    submitRegister: "Account aanmaken",
    submitLogin: "Inloggen",
    working: "Een moment...",
    haveAccount: "Heb je al een account?",
    noAccount: "Nog geen account?",
    goLogin: "Log in",
    goRegister: "Maak er een aan",
    sendLink: "Een inloglink per e-mail ontvangen",
    linkSent: "Als er een account bestaat met dat e-mailadres, hebben we je een inloglink gestuurd.",
    registeredTitle: "Account aangemaakt",
    registeredBody: "We hebben je een link gestuurd om je e-mailadres te bevestigen. Zolang je die niet opent, kunnen we je huurperiodes en korting niet tonen.",
    errInvalid: "E-mailadres of wachtwoord onjuist.",
    errExists: "Er bestaat al een account met dit e-mailadres. Log in.",
    errGeneric: "Dat is niet gelukt. Probeer het opnieuw.",
    errRate: "Te veel pogingen. Probeer het over een paar minuten opnieuw.",
    greeting: "Hallo, {name}",
    logout: "Uitloggen",
    tabs: {
      rentals: "Verhuur",
      school: "Vaarschool",
      club: "Boat Club",
    },
    signedOutTitle: "Log in om je account te zien",
    signedOutBody: "Log in of maak je account aan om je verhuur, je korting en je omgevingen te zien.",
    verify: {
      title: "Bevestig je e-mailadres",
      body: "We hebben een link gestuurd naar {email}. Zolang je die niet opent, kunnen we je huurperiodes en korting niet tonen.",
      resend: "Link opnieuw sturen",
      sent: "Link verstuurd. Controleer je inbox.",
      verifying: "Je e-mailadres wordt bevestigd...",
      failed: "De link is verlopen of al gebruikt. Vraag een nieuwe aan.",
    },
    rentals: {
      balanceTitle: "Je beschikbare korting",
      balanceRule: "Je verdient 5% zodra een verhuur is afgerond. Het vervalt nooit, je kunt het hele saldo of slechts een deel gebruiken, en je kunt maximaal 25% opbouwen.",
      balanceEmpty: "Je hebt nog geen korting: er komt 5% bij na elke afgeronde verhuur.",
      redeemTitle: "Korting inwisselen",
      redeemAmount: "Percentage om in te wisselen",
      redeemCta: "Code van {percent}% aanmaken",
      redeemHelp: "Je ontvangt een persoonlijke code voor eenmalig gebruik. Geef die door bij je volgende boekingsaanvraag.",
      codesTitle: "Je codes",
      codeAvailable: "Beschikbaar",
      codeUsed: "Gebruikt",
      copy: "Kopiëren",
      copied: "Gekopieerd",
      historyTitle: "Verhuurgeschiedenis",
      status: {
        completed: "Afgerond",
        upcoming: "Aankomend",
        pending: "In afwachting van bevestiging",
        cancelled: "Geannuleerd",
      },
      hours: "{n} u",
      emptyTitle: "Nog geen verhuur",
      emptyBody: "Je eerste tocht verschijnt hier en daarmee begin je korting op te bouwen.",
      emptyCta: "Boek een boot",
      loadError: "We konden je geschiedenis niet laden. Probeer het over een paar minuten opnieuw.",
    },
    sister: {
      schoolTitle: "Vaarschool",
      schoolBody: "Je diploma, je facturen, de documenten van je dossier en je code om vrienden uit te nodigen.",
      schoolCta: "Mijn schoolomgeving openen",
      schoolNone: "Er is nog geen cursus gekoppeld aan dit e-mailadres. Als je je met een ander e-mailadres hebt aangemeld, log dan met dat adres in.",
      schoolMore: "Ontdek de cursus",
      clubTitle: "Boat Club",
      clubBody: "Je abonnement, de reserveringen van tochten, het vertrekrapport en de bijdragen.",
      clubCta: "Mijn clubomgeving openen",
      clubNone: "Er is nog geen lidmaatschap van de club gekoppeld aan dit e-mailadres.",
      clubMore: "Ontdek de Boat Club",
      opening: "Openen...",
      unavailable: "Deze omgeving is vanaf hier nog niet beschikbaar. Probeer het later opnieuw.",
      error: "We konden de omgeving niet openen. Probeer het opnieuw.",
    },
  },
  nav: {
    school: "Vaarschool",
    home: "Home",
    licensedBoats: "Boten met vaarbewijs",
    captained: "Met schipper",
    boats: "Boten",
    allFleet: "Hele vloot",
    more: "Meer",
    fleet: "Vloot",
    booking: "Boeking",
    contact: "Contact",
    faq: "FAQ",
    giftCards: "Cadeaukaarten",
    viewComponents: "Componenten Bekijken",
    jetski: "Jetski's",
    scooters: "Scooters",
    activities: "Activiteiten",
    tienda: "Shop",
    bookNow: "Beschikbaarheid bekijken",
    myAccount: "Mijn Account",
    skipToContent: "Naar inhoud gaan",
    changeLanguage: "Taal wijzigen",
  },
  photoLightbox: {
    title: "Afbeeldingsviewer",
    close: "Viewer sluiten",
    previous: "Vorige foto",
    next: "Volgende foto",
    altFallback: "Foto van een vaarervaring aan de Costa Brava door {name}",
  },
  hero: {
    title: "Boot huren, Boat Club\nen vaarschool in Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Boot huren, Boat Club\nen Vaarschool",
    subtitle:
      "Huur een motorboot in de haven van Blanes en vaar hem zelf: tot 115 pk, 7 plaatsen en vrije vaart tot Tossa de Mar. De basis Licencia de Navegación of een gelijkwaardig buitenlands vaarbewijs volstaat, en wij verifiëren het online voordat je boekt. Nog geen vaarbewijs? Dan vaar je met een professionele schipper.",
    subtitleLine1: "Huur een boot, word lid van onze Boat Club of haal je vaarbewijs.",
    subtitleShort: "Huur een boot, word lid van de Boat Club\nof haal je vaarbewijs.",
    subtitleLine2:
      "Nog geen vaarbewijs? Je vaart met een schipper, of met de titulín stuur je zelf.",
    subtitleMobile: "Motorboten met vaarbewijs vanuit Blanes. Vrije vaart tot Tossa de Mar.",
    specsLine: "Tot 115 pk \u00B7 7 plaatsen \u00B7 Vrije vaart tot Tossa de Mar en verder",
    licenseNote:
      "De basis Licencia de Navegaci\u00F3n volstaat. Buitenlandse vaarbewijzen verifi\u00EBren wij online voor je boekt.",
    bookNow: "Beschikbaarheid bekijken",
    findYourBoat: "Boek nu",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Boeken",
    ctaTitulinShort: "Haal je vaarbewijs",
    ctaTitulin: "Wil je je vaarbewijs?",
    licenseFreeUntil: "Nog geen vaarbewijs? Tot 30 september kun je nog zonder huren.",
    licenseFreeUntilCta: "Boten zonder vaarbewijs bekijken",
    imageAlt:
      "Huurboot op turquoise water bij de baaien van Blanes, Costa Brava",
    viewFleet: "Bekijk alle boten",
    trustText: "Geen verplichtingen \u2022 Transparante prijzen",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Locatie",
    googleRating: "4.8/5 op Google",
    reviewsLabel: "beoordelingen",
    clients: "+5000 klanten",
    insured: "Verzekerd",
    experience: "+5 jaar ervaring",
    instantConfirmation: "Directe bevestiging",
    marqueeText:
      "Bootverhuur in Blanes | Met Vaarbewijs | Titulín | Met Schipper",
    askWhatsApp: "Vraag ons via WhatsApp",
    testimonialQuote: "Ongelooflijke ervaring, we komen terug",
    testimonialQuoteShort: "We komen terug",
    summaryTitle: "Costa Brava Rent a Boat in het kort",
    summaryShort: "Motorboten met vaarbewijs of met schipper vanuit de haven van Blanes, plus jetski's, eFoil en de Boat Club. Service in 8 talen.",
    summaryGeoPostEra: "Costa Brava Rent a Boat heeft vanuit de haven van Blanes drie takken: de verhuur van motorboten van 80 tot 115 pk voor schippers met vaarbewijs en een privé-excursie met kapitein, plus jetski's en eFoil; de Boat Club, een gedeelde boot met een maandelijkse bijdrage vanaf 220 € en een open wachtlijst; en een vaarschool die in de haven zal openen en nog geen inschrijving heeft. Sinds 1 oktober 2026 eist het RD 1188/2025 een vaarbewijs om te huren: de Licencia de Navegación, die je in 1 dag haalt zonder examen, volstaat, net als een gelijkwaardig buitenlands vaarbewijs dat we online controleren. Service in 8 talen. Seizoen van april tot oktober.",
    summaryGeo:
      "Costa Brava Rent a Boat beheert de grootste bootverhuurvloot van de haven van Blanes met 9 boten: 3 motorboten van 80 tot 115 pk voor schippers met vaarbewijs, 5 boten zonder vaarbewijs (te huren tot 30 september 2026, wanneer RD 1188/2025 van elke huurder een vaarbewijs gaat eisen) en 1 priv\u00E9-excursie met schipper. De Licencia de Navegaci\u00F3n, de eendaagse titul\u00EDn zonder examen, of een gelijkwaardig buitenlands vaarbewijs dat wij online verifi\u00EBren. Service in 8 talen. Seizoen van april tot oktober. 4.8\u2605 op Google met meer dan 300 beoordelingen.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Dagelijks open van 09:00 tot 20:00 uur, van april tot oktober.",
    coves: "Baaien bereikbaar vanuit de haven: Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella en Fenals.",
  },

  lifetimeStats: {
    title: "Hoe lang we al op het water zijn",
    subtitle: "Elk cijfer komt uit ons eigen verhuurregister, sinds we begonnen zijn.",
    seasons: "Zomers op zee",
    seasonsLabel: "Sinds {year}",
    rentals: "Verhuren",
    rentalsLabel: "Voltooide tochten",
    customers: "Klanten",
    customersLabel: "Hebben met ons gevaren",
  },

  fleet: {
    title: "Kies jouw ervaring op zee",
    subtitle:
      "Op basis van je groepsgrootte en de ervaring die je zoekt.",
    helpText: "Twijfel je? We helpen je binnen 5 minuten",
    callButton: "Bel +34 611 500 372",
    whatsappHelpPrefill:
      "Hallo! Ik heb hulp nodig bij het kiezen van de beste boot om te huren in Blanes. Kunt u mij adviseren over prijzen en beschikbaarheid?",
  },
  boats: {
    viewDetails: "Details bekijken",
    book: "Prijs bekijken",
    notAvailable: "Niet beschikbaar",
    from: "vanaf",
    upTo: "Tot",
    people: "pers.",
    hours: "1-8 uren",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Kies tussen 2u, 4u of 8u om onze {boatName} te huren",
    withLicense: "Met vaarbewijs",
    navigationLicenseName: "Navigatielicentie (LN)",
    withoutLicense: "Geen vaarbewijs nodig",
    available: "Beschikbaar",
    occupied: "Bezet",
    more: "meer",
    mostPopular: "Meest populair",
    perPerson: "persoon",
    popularDuration: "Populairst: 4u",
    seasonPriceLow: "Laagseizoen prijs",
    seasonPriceMid: "Tussenseizoen prijs",
    weeklyBookings: "{count} boekingen deze week",
    bestForBudget: "Beste prijs",
    bestForSundeck: "Beste zonnedek",
    bestForFamilies: "Favoriet gezinnen",
    bestForPremium: "Premium zonder vaarbewijs",
    bestForPremiumPostEra: "Premium tot 15 pk",
    imageAltNoLicensePostEra:
      "Boot {name} met schipper huren in Blanes, Costa Brava: {capacity} personen, vanaf {price}€",
    imageAltNoLicense:
      "Boot huren {name} zonder vaarbewijs in Blanes, Costa Brava, {capacity} personen, vanaf {price}€",
    imageAltWithLicense:
      "Boot huren {name} met vaarbewijs in Blanes, Costa Brava, {capacity} personen, vanaf {price}€",
  },
  features: {
    title: "Waarom Kiezen voor Costa Brava Rent a Boat",
    subtitle: "Alles wat je nodig hebt voor een perfecte zee-ervaring",
    withoutLicense: {
      title: "Wat de Titulín is",
      description: "Instapvaarbewijs, zonder examen en zonder vervaldatum. Afgegeven door erkende watersportscholen.",
    },
    withLicense: {
      title: "Motorboten voor Schippers met Vaarbewijs",
      description: "Meer vermogen, meer bereik. Verken de hele Costa Brava zonder grenzen.",
    },
    includes: {
      title: "Geen Prijsverrassingen",
      description: "De prijs die je ziet is de prijs die je betaalt. Geen verborgen kosten in de haven.",
    },
    security: {
      title: "Maximale Veiligheid",
      description:
        "Boten worden elke ochtend geïnspecteerd met goedgekeurde veiligheidsuitrusting.",
    },
    capacity: {
      title: "Tot 7 Personen",
      description: "Boten voor koppels, families of vriendengroepen. Jij kiest wat het beste past.",
    },
    flexibleHours: {
      title: "Jij Bepaalt Hoe Lang",
      description: "Van 1 uur om te proberen tot een volledige dag van 8 uur baaien verkennen.",
    },
    location: {
      title: "10 Min van de Mooiste Baaien",
      description: "Direct vertrek vanuit de haven van Blanes, de poort naar de Costa Brava.",
    },
    personalAttention: {
      title: "We Staan Voor Je Klaar",
      description: "Advies voor, tijdens en na je ervaring. Altijd bereikbaar via WhatsApp.",
    },
    whyUs: "Waarom Costa Brava Rent a Boat Blanes?",
    whyUsSub: "Duidelijke prijzen, geen verrassingen, en het beste advies voor je dag op zee.",
    extrasTitle: "Beschikbare Extra's",
    extrasSub: "Maak uw ervaring compleet met onze optionele extra's.",
    extras: {
      snorkel: {
        name: "Snorkel",
        description: "Complete snorkeluitrusting om het zeeleven te ontdekken",
      },
      paddle: {
        name: "Stand-Up Paddle",
        description: "Paddleboard om kreken en kusten te verkennen",
      },
      cooler: {
        name: "Koelbox met Dranken",
        description: "Koelbox met ijs en verfrissende dranken voor uw dag op zee",
      },
      privateTour: {
        name: "Privétour",
        description: "Privétour met schipper inbegrepen voor een exclusieve ervaring",
        price: "Vanaf €265",
      },
      parking: {
        name: "Parkeren",
        description: "Parkeerplaats nabij de haven voor meer gemak",
        price: "10€/dag",
      },
    },
    exploreMore: "Ontdek onze diensten",
    exploreLinks: {
      licenseFree: "Boten zonder vaarbewijs",
      licenseFreePostEra: "Boten zonder vaarbewijs: wat verandert er in oktober 2026",
      licensed: "Boten met vaarbewijs",
      navigationLicense: "Licencia de Navegaci\u00F3n (titul\u00EDn)",
      pricing: "Prijzen en tarieven",
      costaBrava: "Bootverhuur Costa Brava",
      blog: "Navigatieblog",
    },
  },
  neverSailed: {
    title: "Eerste keer op een boot?",
    subtitle: "In 3 stappen vaart u door de mooiste baaien van de Costa Brava",
    step1Title: "Aankomst in de haven van Blanes",
    step1Desc: "Wij wachten op u in de haven. Parkeren in de buurt beschikbaar.",
    step2Title: "Wij trainen u in 15 minuten",
    step2Desc: "Wij leren u alles wat u nodig heeft om veilig te varen.",
    step3Title: "Geniet van de baaien",
    step3Desc: "Vaar vrij door de beste baaien van de Costa Brava.",
    cta: "Boten zonder vaarbewijs bekijken",
    ctaPostEra: "Bekijk de motorboten met titulín",
  },
  contact: {
    title: "Vragen?",
    subtitle: "Antwoord binnen 5 minuten via WhatsApp. Vrijblijvend.",
    name: "Naam",
    email: "E-mail",
    phone: "Telefoon",
    message: "Bericht",
    send: "Bericht Verzenden",
    whatsapp: "WhatsApp",
    location: "Haven Blanes, Girona",
    schedule: "Openingstijden",
    scheduleTime: "Seizoen: April - Oktober",
    emailLabel: "E-mail",
    emailResponse: "Antwoord binnen 24u",
    locationLabel: "Locatie",
    locationCity: "Costa Brava, Spanje",
    seasonLabel: "Seizoen",
    seasonMonths: "April - Oktober",
    flexibleHours: "Flexibele tijden",
    consultWhatsApp: "Stuur ons een bericht, antwoord in 5 min",
    discoverMore: "Ontdek Meer Opties",
    discoverMoreSub: "Verken onze bestemmingen en boottypen",
    viewDetails: "Bekijk Details",
    viewBoats: "Bekijk Boten",
    navBlanesTitle: "Bootverhuur Blanes",
    navBlanesBadge: "Hoofdlocatie",
    navBlanesDesc:
      "Thuishaven met alle voorzieningen. Perfect vertrekpunt voor de verkenning van de volledige Costa Brava.",
    navBlanesTag1: "Veilige haven",
    navBlanesTag2: "Gratis parkeren",
    navBlanesTag3: "Restaurants",
    navLloretTitle: "Uitstap naar Lloret de Mar",
    navLloretBadge: "25 min van Blanes",
    navLloretDesc:
      "Levendige stranden en verborgen inhammen. Van Blanes bereikt u het in 25 minuten langs de kust.",
    navLloretTag1: "Beroemde stranden",
    navLloretTag2: "Ongerepte inhammen",
    navLloretTag3: "Nachtleven",
    navTossaTitle: "Bezoek Tossa de Mar",
    navTossaBadge: "45 min van Blanes",
    navTossaDesc:
      "Middeleeuws stadje met kasteel en kristalhelder water. Een mediterraan paradijs dat u niet mag missen.",
    navTossaTag1: "Middeleeuws kasteel",
    navTossaTag2: "Kristalhelder water",
    navTossaTag3: "Schilderachtig dorp",
    navLicensedTitle: "Boten Met Vaarbewijs",
    navLicensedDesc: "Krachtige vaartuigen voor gevorderd zeilen met vaarbewijs.",
    navLicensedTag1: "80-115 PK",
    navLicensedTag2: "Hogere snelheid",
    navLicensedTag3: "Tot Tossa de Mar",
    mapTitle: "U vindt ons in de haven van Blanes",
    mapSubtitle: "Gemakkelijke toegang en parkeren beschikbaar nabij de jachthaven.",
    viewMap: "Bekijk op Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Bootverhuur met en zonder vaarbewijs in Blanes, Costa Brava.",
    descriptionPostEra: "Bootverhuur met vaarbewijs in Blanes, Costa Brava. Met titulín of varen met schipper.",
    quickLinks: "Snelle Links",
    contact: "Contact",
    followUs: "Volg Ons",
    rights: "Alle rechten voorbehouden.",
    terms: "Algemene Voorwaarden",
    privacy: "Privacybeleid",
    whatsappInfo: "Informatie via WhatsApp",
    operatingSeason: "Operationeel seizoen: April - Oktober",
    callsAndWhatsapp: "Bellen en WhatsApp",
    responseTime: "Antwoord binnen 24h",
    location: "Haven van Blanes",
    region: "Girona, Costa Brava",
    services: "Diensten",
    hours: "Openingstijden",
    businessHours: "9:00 - 20:00 (Hoogseizoen)",
    flexibleHours: "Flexibele tijden op beschikbaarheid",
    legal: "Juridisch",
    call: "Bellen",
    cancelationPolicy: "Annuleringsbeleid",
    newsletterEmailError: "Vul een geldig e-mailadres in",
    extrasSnorkel: "Extras: Snorkel",
    extrasPaddle: "Extras: Paddle Surf",
    extrasSeascooter: "Extras: Seascooter",
    hourlyRental: "Verhuur per uur",
    portParking: "Parkeren in de haven",
    whatsappMessage: "Hallo, ik wil informatie over bootverhuur",
    information: "Informatie",
    blog: "Blog",
    faqLabel: "Veelgestelde Vragen",
    customerReviews: "Klantbeoordelingen",
    cookiesPolicy: "Cookiebeleid",
    cookieSettings: "Cookie-instellingen",
    newsletterLegal: "Door je in te schrijven ga je akkoord met het ontvangen van de gids en af en toe e-mails met nieuws en aanbiedingen van DAMAR COSTA BRAVA S.L. Je kunt je via elke e-mail uitschrijven. Meer informatie in ons {privacyPolicy}.",
    legalNotice: "Juridische Mededeling",
    rentalConditions: "Huurvoorwaarden",
    destinations: "Bestemmingen",
    gallery: "Galerij",
    accessibility: "Toegankelijkheid",
    independentOperator: "Eigen exploitatie · Haven van Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat is een onafhankelijk bedrijf. Niet te verwarren met andere aanbieders met een vergelijkbare naam.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Bootverhuur per locatie",
    locations: {
      blanes: "Bootverhuur Blanes",
      lloret: "Bootverhuur Lloret de Mar",
      tossa: "Bootverhuur Tossa de Mar",
      malgrat: "Bootverhuur Malgrat de Mar",
      santaSusanna: "Bootverhuur Santa Susanna",
      calella: "Bootverhuur Calella",
      pinedaDeMar: "Bootverhuur Pineda de Mar",
      palafolls: "Bootverhuur Palafolls",
      tordera: "Bootverhuur Tordera",
      barcelona: "Bootverhuur bij Barcelona",
      costaBrava: "Bootverhuur Costa Brava",
    },
    pricing: "Prijzen",
    boatsNearBarcelona: "Boten bij Barcelona",
  },
  booking: {
    title: "Vraag je reservering aan",
    modalSubtitle: "Duurt maar 2 minuten. Bevestiging via WhatsApp.",
    specialRateTitle: "Speciaal tarief voor deze datum",
    specialRateBody: "vraaggestuurd tarief",
    specialRateFooter: "Het eindtotaal in de volgende stap is al inclusief.",
    seasonCountdown: "Prijzen seizoen 2026 stijgen op 1 juni · nog {days} dagen · bevestig vandaag",
    selectBoat: "Boot Selecteren",
    dateTime: "Datum & Tijd",
    customerDetails: "Klantgegevens",
    payment: "Bevestiging",
    confirmation: "Bevestiging",
    date: "Datum",
    time: "Tijd",
    duration: "Duur",
    extras: "Extra's",
    customerInfo: "Klantinformatie",
    total: "Totaal",
    payNow: "Verzoek versturen",
    backToFleet: "Terug naar Vloot",
    next: "Volgende",
    back: "Terug",
    complete: "Voltooien",
    selectDuration: "Selecteer duur",
    oneHour: "1 uur",
    twoHours: "2 uur",
    threeHours: "3 uur",
    fourHours: "4 uur - Halve dag",
    sixHours: "6 uur",
    eightHours: "8 uur - Hele dag",
    searchAvailability: "Beschikbaarheid Controleren",
    searchShort: "Controleren",
    dateRequired: "Datum vereist",
    dateRequiredDesc: "Selecteer een datum",
    boatRequired: "Boot vereist",
    boatRequiredDesc: "Selecteer een boot",
    durationRequired: "Duur vereist",
    durationRequiredDesc: "Selecteer een duur",
    connectionError: "Verbindingsfout",
    connectionErrorDesc: "Kon geen verbinding maken met de server",
    verifying: "Beschikbaarheid controleren...",
    verifyingShort: "Controleren...",
    selectDate: "Selecteer de datum",
    selectYourBoat: "Selecteer uw boot",
    continue: "Doorgaan",
    customerData: "Klantgegevens",
    continueToPayment: "Aanvraag controleren",
    stripePaymentSecure:
      "We bevestigen de beschikbaarheid via WhatsApp binnen 2 uur. Geen verplichting tot dan.",
    firstName: "Voornaam",
    lastName: "Achternaam",
    phone: "Telefoon",
    emailLabel: "E-mail",
    numberOfPeople: "Personen",
    preferredTime: "Starttijd",
    selectTime: "Selecteren...",
    boat: "Boot",
    withLicense: "Met Vaarbewijs",
    withoutLicense: "Zonder Vaarbewijs",
    select: "Selecteren...",
    pricesUpdateByDate: "Prijzen worden bijgewerkt op basis van de datum",
    sendBookingRequest: "Aanvragen via WhatsApp",
    needHelp: "Hulp nodig?",
    people: "personen",
    firstNameRequired: "Verplicht: Voornaam",
    firstNameRequiredDesc: "Voer uw voornaam in",
    lastNameRequired: "Verplicht: Achternaam",
    lastNameRequiredDesc: "Voer uw achternaam in",
    phoneRequired: "Verplicht: Telefoon",
    phoneRequiredDesc: "Voer uw telefoonnummer in",
    emailRequired: "Verplicht: E-mail",
    emailRequiredDesc: "Voer uw e-mailadres in",
    emailInvalid: "Ongeldig e-mail",
    emailInvalidDesc: "Voer een geldig e-mailadres in",
    peopleRequired: "Verplicht: Personen",
    peopleRequiredDesc: "Geef het aantal personen aan",
    timeRequired: "Verplicht: Tijd",
    timeRequiredDesc: "Selecteer een starttijd",
    extrasDetails: {
      parking: {
        name: "Parkeren in de haven",
        description: "Parkeren in de haven en voor de boot",
      },
      cooler: { name: "Koelbox", description: "Koelbox voor koude dranken" },
      snorkel: { name: "Snorkelset", description: "Complete snorkeluitrusting" },
      paddle: { name: "Paddleboard", description: "Stand-up paddleboard" },
      seascooter: { name: "Seascooter", description: "Onderwaterscooter" },
    },
    summaryTitle: "Reserveringsoverzicht",
    summaryDate: "Datum:",
    summarySchedule: "Tijdschema:",
    summaryBoat: "Boot:",
    summaryBasePrice: "Basisprijs:",
    summaryTotal: "Totaal:",
    close: "Sluiten",
    pay: "Verzenden",
    sendRequest: "Boeking aanvragen",
    error: "Fout",
    missingFields: "Vul alle verplichte velden in.",
    missingPersonalData: "Vul alle verplichte persoonsgegevens in.",
    boatNotFound: "Boot niet gevonden",
    bookingError: "Fout bij het aanmaken van de reservering",
    paymentError: "Fout bij het verzenden van het verzoek",
    noPaymentSession: "Kon het verzoek niet aanmaken",
    bookingCreated: "Reservering aangemaakt",
    redirectingPayment: "Uw boekingsverzoek wordt verzonden...",
    acceptTerms: "Ik accepteer de algemene voorwaarden en het privacybeleid",
    termsAndConditions: "algemene voorwaarden",
    privacyPolicy: "privacybeleid",
    boatType: "Type boot",
    allBoats: "Alle",
    optional: "optioneel",
    nationality: "Nationaliteit",
    searchNationality: "Nationaliteit zoeken",
    person: "persoon",
    deposit: "Borg",
    subtotal: "Subtotaal",
    season: "Seizoen",
    getQuote: "Offerte aanvragen",
    creatingQuote: "Offerte wordt aangemaakt...",
    quoteDescription:
      "Ontvang de uiteindelijke prijs met seizoenstarieven en maak een tijdelijke reservering van 30 minuten.",
    quoteCreated: "Offerte aangemaakt.",
    quoteTimeLimit: "U heeft 30 minuten om uw verzoek te bevestigen.",
    processingPayment: "Verzoek wordt verzonden...",
    estimatedPriceNote:
      "*Geschatte prijs. De uiteindelijke prijs wordt berekend met seizoenstarieven.",
    scheduleAndDuration: "Schema en duur",
    startTime: "Starttijd",
    iAcceptThe: "Ik accepteer de",
    andThe: "en het",
    extrasSection: {
      title: "Extra's & Pakketten",
      packs: "Pakketten met korting",
      individual: "Individuele extra's",
      included: "Bevat",
      savings: "U bespaart",
      noPack: "Geen pakket",
      selected: "geselecteerd",
      packSelected: "Pakket geselecteerd",
    },
    coveragesMoreInfo: "Bekijk hoe het werkt",
    coverages: {
      title: "Optionele garanties",
      weatherName: "Slechtweergarantie",
      weatherDesc: "Beslis jij: geeft de AEMET-verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer, dan annuleer je en krijg je alles terug.",
      depositName: "Verlaagde borg",
      depositDesc: "Je laat {amount}€ borg achter{standard} op de dag zelf.",
      stepTitle: "Als de zee niet meewerkt",
      stepSubtitle: "Jij bepaalt hoe je gedekt wilt zijn.",
      withoutLabel: "Zonder garantie",
      withoutBody: "Annuleren wij wegens slecht weer, dan kies je: een nieuwe datum, een tegoedbon van 12 maanden of je geld terug. Besluit jij niet te varen terwijl wij wel uitvaren, dan is er geen terugbetaling.",
      withLabel: "Met garantie",
      withBody: "Bovendien beslis jij: geeft de verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer, dan annuleer je en krijg je alles terug.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Officiële kustwaarschuwing voor het gebied tijdens jouw tijdslot.",
      triggerWindMark: "20 knopen",
      triggerWind: "Aanhoudende wind of vlagen daarboven, of de beslissing van het bedrijf voor de veiligheid.",
      standardSuffix: " in plaats van {std}",
      noneCta: "Doorgaan zonder garanties",
      criteriaShort: "Wij annuleren bij een AEMET-waarschuwing, wind boven 20 knopen of om veiligheidsredenen; met de garantie mag jij al annuleren vanaf 15 knopen in de verwachting.",
      warnTitle: "Doorgaan zonder de slechtweergarantie?",
      warnBody:
        "Annuleren wij wegens slecht weer, dan kies je nog steeds een nieuwe datum, een tegoedbon of je geld terug. Zonder garantie kun je echter niet zelf annuleren met terugbetaling als de verwachting slecht is maar wij wel uitvaren.",
      warnAdd: "Toevoegen voor {price}€",
      warnContinue: "Doorgaan zonder garantie",
    },
    confirmTitle: "Boeking bevestigen",
    confirmSubtitle: "Controleer de details. Bevestiging via WhatsApp binnen 2 uur.",
    summaryClient: "Klant",
    estimatedTotal: "Geschat totaal",
    basePrice: "Basisprijs",
    discountApplied: "Korting toegepast",
    priceConfirmedWhatsApp: "De definitieve prijs wordt bevestigd via WhatsApp",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Gereserveerd",
    timeSlotMaxDurationSuffix: " · slechts {n}u beschikbaar",
    errors: {
      codeValidation: {
        title: "Code kon niet worden gevalideerd",
        description: "We konden de kortingscode niet verifiëren. Probeer het opnieuw.",
      },
      inquirySave: {
        title: "Aanvraag niet opgeslagen",
        description: "Je WhatsApp-bericht is verzonden, maar we konden het niet intern registreren.",
      },
    },
    requestSent: {
      title: "Aanvraag verzonden via WhatsApp",
      description: "Bekijk WhatsApp om je boeking met ons te bevestigen.",
    },
    gdprConsent:
      "Ik heb het {privacyPolicy} en de {termsAndConditions} gelezen en accepteer deze. Mijn gegevens worden verwerkt om mijn boeking te beheren (AVG Art. 6.1.b).",
    gdprPassive:
      "Door dit verzoek te verzenden, accepteert u ons {privacyPolicy}, de {termsAndConditions} en de {siteTerms}.",
    errorGeneric: "Er is een onverwachte fout opgetreden",
    errorPayment: "Fout bij het verzenden van het verzoek",
    backToHome: "Terug naar home",
    gdprPrivacyLink: "Privacybeleid",
    gdprTermsLink: "Algemene Huurvoorwaarden",
    gdprSiteTermsLink: "Algemene Voorwaarden",
    stepExperience: "Ervaring",
    stepPersonalize: "Personaliseer",
    stepPay: "Bevestiging",
    stepCounter: "Stap {current} van {total}",
    chooseBoatFirst: "Selecteer een boot om een tijd te kiezen",
    chooseTimeFirst: "Selecteer eerst datum en boot",
    quoteConfirmedTitle: "Bijna klaar. Eén berichtje en we varen uit.",
    quoteConfirmedNote: "We houden de boot voor je vrij zodra we je bericht lezen.",
    whatsappFlowTitle: "We sturen je naar WhatsApp met alles klaar",
    whatsappFlowBody:
      "Druk op Versturen en we reageren zodra we het bericht lezen. We bevestigen de beschikbaarheid en de betaling wordt op de dag van verhuur geregeld.",
    openingWhatsapp: "WhatsApp openen…",
    requestViaWhatsapp: "Aanvragen via WhatsApp",
    whatsappFooterNote: "Je hoeft alleen op Versturen te drukken. Vrijblijvend tot we bevestigen.",
  },
  faq: {
    title: "Veelgestelde Vragen",
    subtitle: "Vind antwoorden op al je vragen over bootverhuur in Blanes, Costa Brava.",
    askQuestion: "Vraag Stellen",
    bookNow: "Nu Boeken",
    moreQuestions: "Meer Vragen?",
    pricing: {
      title: "Boekingen en Prijzen",
      questions: {
        prices: "Wat zijn de huurprijzen?",
        howToBook: "Hoe kan ik een boeking maken?",
        payment: "Welke betaalmethoden accepteren jullie?",
        cancellation: "Wat is het annuleringsbeleid?",
      },
    },
    licenses: {
      title: "Vergunningen en Vereisten",
      questions: {
        withoutLicense: "Kan ik huren zonder vaarbewijs?",
        withLicense: "Welke vergunningen accepteren jullie voor grote boten?",
        minAge: "Wat is de minimumleeftijd om te huren?",
        experience: "Heb ik eerdere zeilervaring nodig?",
      },
    },
    includes: {
      title: "Wat is Inbegrepen in de Huur",
      questions: {
        included: "Wat is inbegrepen in de prijs?",
        fuel: "Moet ik extra brandstof betalen?",
        extras: "Welke extra's kan ik toevoegen?",
        bring: "Wat moet ik meenemen?",
      },
    },
    navigation: {
      title: "Navigatie en Veiligheid",
      questions: {
        zone: "Waar kan ik navigeren?",
        safety: "Welke veiligheidsmaatregelen hebben jullie?",
        weather: "Wat gebeurt er bij slecht weer?",
        emergency: "Wat doe ik in geval van nood?",
      },
    },
    practical: {
      title: "Praktische Informatie",
      questions: {
        schedule: "Wat zijn de beschikbare tijden?",
        arrival: "Wanneer moet ik bij de haven aankomen?",
        parking: "Is er parking beschikbaar?",
        luggage: "Kan ik bagage bij de haven achterlaten?",
      },
    },
    season: {
      title: "Seizoen en Beschikbaarheid",
      questions: {
        when: "Wanneer is het seizoen open?",
        availability: "Hoe kan ik beschikbaarheid controleren?",
        advance: "Hoe ver van tevoren moet ik boeken?",
      },
    },
  },
  common: {
    loading: "Laden...",
    error: "Fout",
    success: "Succes",
    yes: "Ja",
    no: "Nee",
    close: "Sluiten",
    cancel: "Annuleren",
    confirm: "Bevestigen",
    save: "Opslaan",
    edit: "Bewerken",
    delete: "Verwijderen",
    search: "Zoeken",
    filter: "Filteren",
    sort: "Sorteren",
    showMore: "Meer tonen",
    showLess: "Minder tonen",
  },
  breadcrumbs: {
    home: "Home",
    boats: "Boten",
    fleet: "Vloot",
    locations: "Locaties",
    categories: "Categorieën",
    legal: "Juridisch",
    faq: "FAQ",
    categoryLicenseFree: "Boten zonder Vaarbewijs",
    categoryLicensed: "Boten met Vaarbewijs",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Boothuur Malgrat de Mar",
    locationSantaSusanna: "Boothuur Santa Susanna",
    locationCalella: "Boothuur Calella",
    privacyPolicy: "Privacybeleid",
    termsConditions: "Algemene Voorwaarden",
    cookiesPolicy: "Cookiebeleid",
    gallery: "Galerij",
    blog: "Blog",
    about: "Over Ons",
    giftCards: "Cadeaubonnen",
    routes: "Routes",
    testimonios: "Beoordelingen",
  },
  relatedBoats: {
    title: "Misschien vind je dit ook leuk",
    viewDetails: "Details bekijken",
    from: "vanaf",
  },
  availability: {
    title: "Beschikbaarheid",
    available: "Beschikbaar",
    partial: "Gedeeltelijk",
    booked: "Geboekt",
    offSeason: "Buiten seizoen",
    slotsFor: "Tijdsloten voor",
    noSlots: "Geen tijdsloten beschikbaar voor deze datum",
    selectDay: "Selecteer een dag om beschikbare tijdsloten te zien",
    book: "Boeken",
  },
  gallery: {
    title: "Fotogalerij",
    subtitle: "Foto's van onze klanten die genieten van de Costa Brava",
    sharePhoto: "Deel je foto",
    noPhotos: "Nog geen foto's.",
    submitTitle: "Deel je foto",
    photo: "Foto",
    yourName: "Je naam",
    caption: "Beschrijving (optioneel)",
    boat: "Boot",
    tripDate: "Datum",
    submit: "Foto versturen",
    choosePhoto: "Kies een foto",
    changePhoto: "Foto wijzigen",
    uploading: "Bezig met uploaden...",
    onlyImages: "Alleen afbeeldingen zijn toegestaan",
    tooBig: "De afbeelding mag niet groter zijn dan 10 MB",
    uploadError: "We konden de foto niet uploaden. Probeer het opnieuw.",
    photoRequired: "Kies eerst een foto",
    chooseBoat: "Kies een boot",
    sending: "Bezig met versturen...",
    sent: "Foto verstuurd",
    sentText: "We bekijken de foto voordat we die publiceren.",
    sendError: "We konden de foto niet versturen. Probeer het opnieuw.",
  },
  giftCardBanner: {
    title: "Geef een unieke ervaring op zee",
    subtitle: "Cadeaukaarten vanaf 50 €. Het perfecte cadeau voor elke gelegenheid.",
    cta: "Cadeaukaart kopen",
  },
  boatClubPromo: {
    eyebrow: "Een andere manier om het water op te gaan",
    title: "Costa Brava Boat Club",
    subtitle: "Jouw boot het hele jaar zonder er een te kopen. Maandelijks lidmaatschap, beperkte plaatsen per boot en online reserveren wanneer je wilt varen.",
    perk1: "Vaar het hele jaar door",
    perk2: "Beperkte plaatsen per boot",
    perk3: "Reserveer online via je dashboard",
    priceFrom: "Vanaf",
    priceAmount: "€200",
    pricePer: "per maand",
    cta: "Ontdek de club",
    dismiss: "Niet nu",
  },
  codeValidation: {
    haveCode: "Heb je een cadeaukaart, kortingscode, vriendencode of leerlingcode?",
    phoneMismatch: "Deze code hoort bij een ander telefoonnummer: gebruik het nummer waarmee je je hebt ingeschreven",
    notApplicable: "Deze code geldt alleen voor de boten met vaarbewijs",
    dateNotApplicable: "Deze code is niet geldig voor de gekozen datum: hij geldt voor verhuur in 2027",
    enterCode: "Voer je code in",
    validate: "Valideren",
    validGiftCard: "Geldige cadeaukaart",
    validDiscount: "Geldige kortingscode",
    invalidCode: "Ongeldige of verlopen code",
    value: "Waarde",
    discount: "Korting",
    applied: "Toegepast",
    apply: "Toepassen",
    notFound: "Deze code bestaat niet, controleer de spelling",
    expired: "Deze code is verlopen",
    consumed: "Deze code is al gebruikt",
    cancelled: "Deze code is geannuleerd",
    inactive: "Deze code is nog niet actief",
    serverError: "We konden de code nu niet controleren: probeer het opnieuw",
    validReferral: "Geldige vriendencode",
    referralPerk: "Je krijgt het Premium Pack gratis (30€). We bevestigen het via WhatsApp.",
  },
  giftCards: {
    title: "Cadeaukaarten",
    subtitle: "Geef een onvergetelijke nautische ervaring aan de Costa Brava",
    selectAmount: "Selecteer bedrag",
    customAmount: "Aangepast bedrag",
    details: "Uw gegevens",
    yourName: "Uw naam",
    yourEmail: "Uw e-mail",
    yourNameRequired: "Uw naam is verplicht",
    yourEmailRequired: "Uw e-mail is verplicht",
    recipientInfo: "Gegevens ontvanger",
    recipientName: "Naam ontvanger",
    recipientEmail: "E-mail ontvanger",
    recipientNameRequired: "De naam van de ontvanger is verplicht",
    recipientEmailRequired: "Het e-mailadres van de ontvanger is verplicht",
    message: "Persoonlijk bericht (optioneel)",
    messagePlaceholder: "Schrijf een bericht voor de ontvanger...",
    total: "Totaal",
    validOneYear: "1 jaar geldig",
    allBoats: "Inwisselbaar voor alle boten",
    buy: "Cadeaubon aanvragen",
    processing: "Aanvraag verzenden...",
    purchaseSuccess: "Aanvraag ontvangen",
    purchaseSuccessDesc:
      "We mailen je de stappen om de betaling af te ronden. Zodra die bevestigd is, sturen we de cadeaubon naar de ontvanger. Geen online betaling.",
    code: "Kaartcode",
    forRecipient: "Voor",
    backHome: "Terug naar home",
    buyAnother: "Nog een aanvragen",
    whyTitle: "Waarom een bootervaring cadeau geven?",
    whyP1:
      "Een origineel cadeau dat je niet vergeet. Varen langs de baaien van de Costa Brava, verborgen stranden ontdekken en genieten van de Middellandse Zee is een unieke ervaring die elk materieel cadeau overtreft.",
    whyP2:
      "Onze cadeaubonnen zijn geldig voor al onze {count} boten: de motorboten met vaarbewijs en de privé-excursie met schipper. De ontvanger kiest de boot, de datum en de duur die hij of zij wil, het hele seizoen lang (april tot oktober).",
    whyP3:
      "Perfect voor verjaardagen, jubilea, vrijgezellenfeesten of gewoon om iemand bijzonders te verrassen. De zee is altijd het beste cadeau.",
    viewFleet: "Bekijk de vloot",
    ctaTitle: "De zee is altijd het beste cadeau",
    faqTitle: "Veelgestelde vragen over cadeaukaarten",
    faqItems: [
      {
        question: "Hoe lang is de cadeaukaart geldig?",
        answer:
          "De cadeaukaart is 1 jaar geldig vanaf de aankoopdatum. Hij kan op elk moment tijdens het vaarseizoen (april tot oktober) worden gebruikt.",
      },
      {
        question: "Kan de ontvanger de boot kiezen?",
        answer:
          "Ja, de ontvanger kan elke boot uit onze vloot kiezen, afhankelijk van beschikbaarheid. Als de waarde van de kaart het totaal niet dekt, kan het verschil worden bijbetaald.",
      },
      {
        question: "Hoe wordt de cadeaukaart ingewisseld?",
        answer:
          "De ontvanger krijgt per e-mail een unieke code. Om de kaart in te wisselen hoeft hij of zij ons alleen te contacteren via WhatsApp op +34 611 500 372 of per e-mail, onder vermelding van de code en de gewenste datum.",
      },
    ],
    ctaSubtitle:
      "Verras iemand bijzonders met een onvergetelijke vaartocht langs de baaien van de Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "Deze boot wordt niet meer verhuurd",
    retiredBody: "Sinds 1 oktober 2026 is voor het huren van elke motorboot een vaarbewijs verplicht, en deze boot hoorde bij onze vloot zonder vaarbewijs. Met het basisvaarbewijs vaar je onze motorboten, en wil je liever niet zelf sturen, dan ga je mee met een schipper.",
    retiredCta: "Bekijk de beschikbare vloot",
    notFound: "Boot niet gevonden",
    loadError: "We konden deze boot niet laden. Wacht even en probeer het opnieuw.",
    backToFleet: "Terug naar vloot",
    description: "Beschrijving",
    fuelIncluded: "Brandstof inbegrepen!",
    whatsappPrefill:
      "Hallo, ik ben geïnteresseerd in de {boatName}. Kunt u mij meer informatie geven?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Laag",
    seasonMid: "Mid",
    seasonHigh: "Hoog",
    priceIncludes: "Prijs is inclusief:",
    pricesForDay: "Prijzen voor {day}",
    backToSeasonPrices: "Seizoensprijzen bekijken",
    specialRateIncrease: "Speciaal tarief",
    specialRateDiscount: "Korting toegepast",
    loadingPrices: "Prijzen laden…",
    noPricesForDate: "Geen tarief geconfigureerd voor deze datum",
    occupiedHoursForDay: "Van {ranges} al gereserveerd",
    checkAvailability: "Kies een datum en je ziet de prijzen",
    selectDateTitle: "Jouw dag, jouw prijs",
    selectDateBody: "Kies de dag en we laten je zien wat vrij is en de echte prijs.",
    heroChipsLabel: "Vertrouwen en garanties",
    heroChipReviews: "{rating} · {count} Google-reviews",
    heroChipFuelInsurance: "Brandstof en verzekering inbegrepen",
    heroChipInsurance: "Verzekering inbegrepen",
    heroChipWeather: "Als de zee niet meewerkt: nieuwe datum of geld terug",
    recommendedBadge: "Aanbevolen",
    viewsToday: "weergaven van deze boot vandaag",
    viewCustomerGallery: "Bekijk klantenfotogalerij",
    fuelIncludedShort: "Brandstof inbegrepen",
    fuelNotIncludedNote: "Brandstof niet inbegrepen (op basis van verbruik)",
    mainFeatures: "Belangrijkste Kenmerken",
    noFeatures: "Geen kenmerken beschikbaar",
    technicalSpecs: "Technische Specificaties",
    specModel: "Model:",
    specLength: "Lengte:",
    specBeam: "Breedte:",
    specEngine: "Motor:",
    specFuel: "Brandstof:",
    specCapacity: "Capaciteit:",
    specDeposit: "Borg:",
    equipmentIncluded: "Uitrusting Inbegrepen",
    noEquipment: "Geen uitrusting beschikbaar",
    licenseFreeAdvantages: "Voordelen van Boten zonder Licentie",
    totalAccessibility: "Volledige Toegankelijkheid",
    noLicenseNeeded: "Geen licentie of kwalificatie nodig",
    quickLearning: "Snel leren (15 minuten)",
    lowerCost: "Lagere huurkosten",
    perfectBeginners: "Perfect voor beginners",
    guaranteedFun: "Gegarandeerd Plezier",
    accessCoves: "Toegang tot baaien en stranden vanaf zee",
    idealFamilies: "Ideaal voor gezinnen met kinderen",
    safeCoastalNavigation: "Veilige kustnavigatiezone",
    immediateAvailability: "Directe beschikbaarheid",
    availableExtras: "Beschikbare Extra's",
    extrasNote:
      "Je kunt deze extra's toevoegen bij het voltooien van je online boeking of direct in de haven voor vertrek.",
    importantInfo: "Belangrijke Informatie",
    essentialDoc: "Vereist: Neem een geldig identiteitsbewijs of paspoort mee",
    essentialDocLicense: " en origineel vaarbewijs",
    licenseRequired: "Vaarbewijs vereist",
    noLicenseRequired: "Geen vaarbewijs nodig",
    idealForGroups: "Ideaal voor gezinnen en groepen tot {capacity} personen",
    perfectExplore: "Perfect om de baaien van de Costa Brava te verkennen",
    fuelInsuranceIncluded: "Brandstof, verzekering en veiligheidsuitrusting inbegrepen",
    fuelNotIncluded: "Brandstof NIET inbegrepen, verzekering en veiligheidsuitrusting inbegrepen",
    conditions: "Voorwaarden:",
    rentalConditions: "de algemene huurvoorwaarden",
    beforeBooking: "voor het maken van uw boeking.",
    whatToBringTitle: "Wat mee te nemen voor uw bootverhuur aan de Costa Brava",
    whatToBringItems: [
      "Waterbestendige zonnebrandcrème (SPF 50+ aanbevolen)",
      "Zonnebril met nekkoord",
      "Comfortabele kleding en antislipschoenen (witte zool)",
      "Handdoek en zwemkleding",
      "Water en lichte snacks voor de tocht",
      "Pet of hoed tegen de zon",
    ],
    whatToBringTip:
      "Kom 15 minuten voor vertrek naar de haven van Blanes voor de veiligheidsbriefing.",
    imageAria: "Afbeelding",
    ssrPricesTitle: "Prijzen per seizoen",
    ssrPricesIntro: "Tarieven in euro naar huurduur, inclusief btw.",
    ssrMaxDuration: "Maximale huurduur: {hours} uur.",
    ssrInsurance: "Verzekering: elke boot heeft de verplichte aansprakelijkheidsverzekering (RD 607/1999), uitgebreid met een vrijwillige aansprakelijkheidsdekking voor schade aan derden, en een ongevallendekking voor de inzittenden volgens de polis van elke boot. De ongevallendekking geldt voor het goedgekeurde aantal plaatsen: wie dat overschrijdt, laat de hele tocht zonder dekking.",
    ssrBookingNote: "Boeken op aanvraag: we bevestigen de beschikbaarheid via WhatsApp en de betaling gebeurt persoonlijk in de haven van Blanes, zonder online betaling.",
  },
  wizard: {
    stepBoat: "Boot",
    stepTrip: "Uitstap",
    stepExtras: "Extra's",
    stepYourData: "Uw gegevens",
    stepConfirm: "Bevestigen",
    estimatedTime: "~2 min",
    chooseYourBoat: "Welke boot past bij jou?",
    haveNauticalLicense: "Heeft u een vaarbewijs?",
    withoutLicense: "Ik heb er geen",
    withLicense: "Ja, ik heb er een",
    selectABoat: "Selecteer een boot",
    selectDate: "Selecteer datum",
    yourTrip: "Jouw uitstap",
    howLongHowMany: "Hoe lang wil je genieten?",
    duration: "Duur",
    departureTime: "Vertrektijd",
    selectTime: "Selecteer tijd",
    numberOfPeople: "Aantal personen",
    maxCapacityError: "Deze boot heeft een maximale capaciteit van {max} personen",
    yourData: "Uw gegevens",
    confirmViaWhatsApp: "Bevestiging via WhatsApp binnen 2 uur",
    firstName: "Voornaam",
    lastName: "Achternaam",
    fullName: "Volledige naam",
    phone: "Telefoon",
    searchCountry: "Zoek land...",
    email: "E-mail",
    emailHelper: "We sturen je hier de samenvatting als je het invult",
    date: "Datum",
    durationMinPeakSeason: "Min. {duration} in augustus (hoogseizoen)",
    durationMinWeekend: "Min. {duration} in het weekend",
    mostPopular: "Meest populair",
    suggestedDate: "Eerstvolgende beschikbare zaterdag",
    missingFieldsTitle: "Controleer de gemarkeerde velden",
    missingFieldsDesc: "Er ontbreken gegevens. Bekijk de velden in rood.",
  },
  bookingWizard: {
    steps: {
      whenWho: "Wanneer vaar je uit?",
      whenWhoShort: "Wanneer?",
      yourBoat: "Jouw boot",
      departureDuration: "Tijd en duur",
      upgradeYourDay: "Maak je dag beter",
      coverages: "Garanties",
      yourDetails: "Bevestigen",
    },
    hints: {
      pricesNextStep: "In de volgende stap zie je de echte prijzen voor jouw datum.",
      boatNotAvailableForDate: "Geen beschikbaarheid voor {date}. Kies een andere dag of een andere boot.",
      capacityExceeded: "Deze boot is geschikt voor maximaal {max} personen. Verander de boot of de groepsgrootte.",
      noOnlinePayment: "Geen online betaling, we bevestigen via WhatsApp",
      submitReassurance: "We reageren binnen 2 uur. Geen online betaling, vrijblijvend.",
    },
    boatStatus: {
      partial: "Nog maar weinig uren vrij",
      booked: "Die dag volgeboekt",
      changeDate: "Datum wijzigen",
      seeOtherBoat: "Andere boot bekijken",
    },
    multiBoat: {
      title: "Jullie boten",
      subtitle: "Voor {n} personen hebben we 2 boten nodig",
      recommended: "Aanbevolen",
      combinedCapacity: "{n} personen in totaal",
      noCombinations: "Geen beschikbare combinaties voor deze groep.",
      chooseManually: "Boten handmatig kiezen",
    },
    fuel: {
      included: "Brandstof inbegrepen",
      notIncluded: "Brandstof niet inbegrepen",
    },
    restoreBanner: {
      message: "We gaan verder waar je gebleven was",
      startOver: "Opnieuw beginnen",
    },
    exitIntent: {
      title: "Je boeking staat nog klaar",
      description: "Zullen we het via WhatsApp bevestigen?",
      cta: "Chat op WhatsApp",
      whatsappMessage: "Hoi, ik wilde net een boot in Blanes boeken. Kun je me helpen de beschikbaarheid te bevestigen?",
    },
    boatReq: {
      captained: "Met schipper, geen vaarbewijs nodig",
      licensed: "Met Navigatielicentie",
    },
    licenseVerifier: {
      title: "Controleer je vaarbewijs",
      subtitle: "30 seconden om te checken of je vaarbewijs geldig is voor bootverhuur in Spanje.",
      panelEyebrow: "Check je vaarbewijs · 30 s",
      compactCta: "Controleer je vaarbewijs in 30 s",
      panelHelper: "Controleer of je vaarbewijs geldig is voor verhuur in Spanje.",
      discoverCta: "Is je vaarbewijs geldig? Controleer het in 1 minuut",
      countryLabel: "Land dat je vaarbewijs heeft uitgegeven",
      countryPlaceholder: "Kies een land",
      countrySearchPlaceholder: "Land zoeken...",
      countryNotFound: "Geen landen gevonden.",
      licenseTypeLabel: "Type vaarbewijs",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Nationaal vaarbewijs",
        icc_only: "Ik heb alleen het ICC (International Certificate of Competence)",
        other: "Anders",
      },
      hasIccLabel: "Heb je een ICC (International Certificate of Competence)?",
      hasIccYes: "Ja",
      hasIccNo: "Nee",
      verify: "Controleren",
      skip: "Ik check het later",
      change: "Wijzigen",
      result: {
        valid: "Je vaarbewijs is geldig in Spanje",
        probablyValid: "Waarschijnlijk geldig",
        needsIcc: "Je hebt een ICC nodig",
        notRecognized: "Je vaarbewijs wordt niet direct erkend",
        insufficient: "Je vaarbewijs haalt het minimumniveau niet",
        inlandOnly: "Je vaarbewijs is alleen voor binnenwateren",
      },
      resultDesc: {
        valid: "Je nationale vaarbewijs is geldig in Spanje met de bevoegdheden die het je in je thuisland geeft.",
        probablyValid: "Breng het originele ICC mee op de huurdag. We vragen ernaar voordat je vertrekt.",
        needsIcc: "Jouw land geeft het ICC af. Vraag het aan bij je watersportbond voor je reis.",
        notRecognized: "Je nationale vaarbewijs wordt niet direct erkend in Spanje. Stuur ons een WhatsApp en we bekijken samen de opties.",
        insufficient: "Je vaarbewijs ligt onder het Spaanse vaarbewijs Licencia de Navegación (LN), het minimum voor onze vloot met vaarbewijs. Overweeg de LN of een hoger vaarbewijs te halen.",
        inlandOnly: "Je vaarbewijs is geldig voor rivieren en meren, niet voor zeevaart, dus het geldt niet voor onze boten. Met de Licencia de Navegación (te halen in 1 dag, zonder examen) mag je ze wel varen, of je kunt met schipper mee op de privé-excursie.",
      },
      pill: {
        valid: "Geldig",
        probablyValid: "Waarschijnlijk geldig",
        needsIcc: "ICC nodig",
        notRecognized: "Niet erkend",
        insufficient: "Onvoldoende",
        inlandOnly: "Alleen binnenwateren",
        unknown: "Niet gecheckt",
      },
      equivalentTo: "Komt overeen met {level} in het Spaanse systeem",
      meetsFleet: "Geldig voor onze vloot met vaarbewijs.",
      insufficientForFleet: "Onvoldoende voor onze vloot. Je hebt PER of hoger nodig.",
      ctaContinue: "Doorgaan",
      ctaContinueAnyway: "Toch doorgaan",
      ctaSwitchToUnlicensed: "Boten zonder vaarbewijs bekijken",
      ctaWhatsApp: "Contact via WhatsApp",
      whatsappTemplate: "Hallo, ik heb een vaarbewijs uit {country} en wil graag bevestigen of het geldig is voor verhuur.",
      offlineHint: "Je bent offline. WhatsApp opent toch en verzendt het bericht zodra je weer online bent.",
      disclaimer: "Indicatieve informatie op basis van Koninklijk Besluit 875/2014. De definitieve toestemming hangt af van de Maritieme Kapitein.",
      disclaimerLink: "Bekijk de regelgeving",
    },
    slotConflict: {
      title: "{time} is niet meer beschikbaar",
      subtitle: "We stellen deze tijden in de buurt voor:",
      noAlternatives: "Geen tijden meer beschikbaar die dag. Kies een andere datum of stuur ons een WhatsApp.",
      changeDate: "Datum wijzigen",
      checking: "Beschikbaarheid controleren…",
      toastTitle: "Kies een alternatief",
      toastDesc: "Je voorkeurstijd is niet meer beschikbaar.",
    },
  },
  validation: {
    required: "Dit ontbreekt nog",
    invalidEmail: "Controleer het e-mailadres, @ of .com ontbreekt",
    invalidPhone: "Alleen cijfers, zonder spaties of streepjes",
    futureDate: "Selecteer een toekomstige datum",
    minPeople: "Minimaal 1 persoon",
    addName: "Voeg je naam toe",
    addPhone: "Voeg je telefoonnummer toe",
    pickDate: "Kies een datum",
    pickTime: "Kies een tijd",
    pickDuration: "Kies hoe lang",
    pickBoat: "Kies een boot",
    addPeople: "Met hoeveel?",
  },
  reviews: {
    googleReviews: "op Google",
    opinions: "beoordelingen",
    title: "Duizenden families hebben het al beleefd",
    subtitle: "Echte ervaringen van klanten die elke zomer terugkomen",
    viewAll: "Alle beoordelingen bekijken",
    boatReviewsTitle: "Klantbeoordelingen",
    reviewCount: "beoordelingen",
  },
  destinations: {
    fromBlanes: "Bestemmingen vanuit Blanes",
    fromBlanesSub:
      "Verken de meest spectaculaire locaties op de Costa Brava vanuit onze thuishaven in Blanes",
    boatTypes: "Boottypen",
    boatTypesSub: "Kies het type boot dat het beste past bij uw ervaring en behoeften",
    viewDetails: "Bekijk Details",
    viewBoats: "Bekijk Boten",
    tossaName: "Bezoek Tossa de Mar",
    tossaDesc:
      "Middeleeuws dorp omgeven door muren. Het mooiste historische juweel van de Costa Brava.",
    tossaDuration: "1u varen",
    tossaH1: "Vila Vella",
    tossaH2: "Middeleeuwse geschiedenis",
    tossaH3: "Kristalhelder water",
    licenseFree: "Boten Zonder Vaarbewijs",
    licenseFreeDesc:
      "Vaartuigen tot 15 PK waarvoor geen vaarbewijs nodig is. Ideaal voor beginners en gezinnen.",
    licenseFreeFeat1: "Tot 15 PK",
    licenseFreeFeat2: "4-5 personen",
    licenseFreeFeat3: "Eenvoudig te besturen",
  },
  homepageLocations: {
    sectionTitle: "Bootverhuur aan de Costa Brava",
    sectionSubtitle: "Vaar vanuit de haven van Blanes naar de beste bestemmingen aan de kust",
    sailTo: "Bestemmingen per boot",
    nearbyTowns: "Nabijgelegen plaatsen",
    blanes: "Boot huren Blanes",
    blanesDesc: "Thuishaven, alle boten vertrekken hier",
    costaBrava: "Boot huren Costa Brava",
    costaBravaDesc: "Ontdek de mooiste baaien van de Costa Brava",
    lloret: "Boot huren Lloret de Mar",
    lloretDesc: "25 min varen, stranden en verborgen baaien",
    tossa: "Boot huren Tossa de Mar",
    tossaDesc: "30-45 min varen met vaarbewijs: middeleeuws ommuurde stad",
    malgrat: "Boten bij Malgrat de Mar",
    malgratDesc: "10 min rijden naar haven Blanes",
    santaSusanna: "Boten bij Santa Susanna",
    santaSusannaDesc: "15 min rijden naar haven Blanes",
    calella: "Boten bij Calella",
    calellaDesc: "20 min rijden naar haven Blanes",
    pineda: "Boten bij Pineda de Mar",
    pinedaDesc: "18 min rijden, directe treinverbinding",
    palafolls: "Boten bij Palafolls",
    palafollsDesc: "12 min rijden, ideaal vanaf de campings",
    tordera: "Boten bij Tordera",
    torderaDesc: "15 min rijden, poort naar de Costa Brava",
    barcelona: "Boot huren bij Barcelona",
    barcelonaDesc: "1 uur rijden, de dichtstbijzijnde Costa Brava",
  },
  categoryLicenseFree: {
    synonymsTitle: "Motorboot, sloep of vaartuig? Hetzelfde",
    synonymsBody: "Hoe je het ook zoekt: motorboot huren aan de Costa Brava, een vaartuig huren zonder vaarbewijs of een sloep huren in Blanes. Onze 4 boten zonder vaarbewijs zijn recreatieve motorboten tot 5 meter en 15 pk die elke volwassene zonder vaarbewijs mag besturen. Dezelfde boot en dezelfde prijs vanaf 85€/u inclusief brandstof, hoe je het ook noemt.",
    heroTitle: "Boten Zonder Vaarbewijs in Blanes",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Boten zonder vaarbewijs in Blanes: sinds 1 oktober 2026 verhuren we ze niet meer",
    postEraHeroDescription: "Sinds 1 oktober 2026 is voor het huren van elke motorboot een vaarbewijs verplicht, en daarom hebben we onze kleine boten zonder vaarbewijs uit de verhuur gehaald. Met de titulín, die je in 1 dag haalt zonder examen, vaar je onze motorboten; en wil je liever niet zelf sturen, dan ga je mee met een schipper.",
    postEraBadge: "Titulín of schipper",
    postEraCtaButton: "Bekijk de motorboten met titulín",
    postEraNoticeTitle: "Wat verandert op 1 oktober 2026",
    postEraNoticeBody: "Tot 30 september 2026 verhuurden we kleine boten zonder enig vaarbewijs. Sinds 1 oktober eist de wet dat de huurder minstens de Licencia de Navegación heeft, en die boten worden niet meer verhuurd. Daarmee bestuur je elke boot tot 6 meter binnen 2 zeemijl van de kust, ook onze drie motorboten met vaarbewijs. Zonder vaarbewijs is het alternatief de privétocht met schipper.",
    postEraNoticeLink: "Wat de titulín is en welke boten hij toestaat",
    postEraFaqCarnetAnswer: "Ja. Sinds 1 oktober 2026 (Koninklijk Besluit 1188/2025) is voor het huren van elke motorboot een vaarbewijs nodig, daarom verhuren we geen boten zonder vaarbewijs meer. Het minimum is de Licencia de Navegación (titulín): een cursus van één dag, 2 uur theorie en 4 uur praktijk, zonder examen en zonder vervaldatum, uitgegeven door erkende vaarscholen. Daarmee vaar je onze drie motorboten met vaarbewijs. Zonder vaarbewijs kun je mee op de privétocht met schipper.",
    heroDescription:
      "4 boten zonder vaarbewijs vanaf 85€/u in de Haven van Blanes, brandstof inbegrepen. Tot 5 personen, zonder vaarbewijs of certificaat, zonder eerdere ervaring. 15 minuten veiligheidsinstructie en u vaart naar de baaien van de Costa Brava: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina en Sa Boadella tot het strand van Fenals (Lloret de Mar).",
    badgeNoLicense: "Geen Vaarbewijs Nodig",
    badgePower: "Tot 15 PK",
    badgeCapacity: "4-7 personen",
    whatAreTitle: "Wat zijn Boten Zonder Vaarbewijs?",
    freeNavigation: "Vrij Varen",
    freeNavigationDesc:
      "Boten zonder vaarbewijs zijn vaartuigen tot 15 PK (11 kW) vermogen die zonder officieel vaarbewijs bestuurd mogen worden. Perfect voor wie van de zee wil genieten zonder gedoe.",
    easyToHandle: "Gemakkelijk te Besturen",
    easyToHandleDesc:
      "Deze vaartuigen zijn ontworpen om intuïtief en veilig te zijn. Met eenvoudige bediening en gegarandeerde stabiliteit kan iedereen ze binnen enkele minuten leren besturen.",
    safeLimits: "Veilige Beperkingen",
    safeLimitsDesc:
      "Volgens de wet mogen ze alleen tot 2 zeemijl uit de kust varen en in beschutte wateren. Dit garandeert dat je altijd in een veilig gebied bent en gemakkelijk naar de haven kunt terugkeren.",
    completeEquipment: "Complete Uitrusting",
    completeEquipmentDesc:
      "Al onze boten zijn voorzien van wettelijk verplichte veiligheidsuitrusting, reddingsvesten, brandblusser, en extras zoals koelbox, zonnescherm, snorkeluitrusting en radio.",
    fleetTitle: "Onze Vloot Zonder Vaarbewijs",
    advantagesTitle: "Voordelen van Boten Zonder Vaarbewijs",
    totalAccessibility: "Totale Toegankelijkheid",
    noLicenseNeeded: "Geen vaarbewijs of certificaat nodig",
    quickLearning: "Snel te leren (15 minuten)",
    lowerCost: "Lagere huurkosten",
    perfectBeginners: "Perfect voor beginners",
    guaranteedFun: "Gegarandeerd Plezier",
    accessCoves: "Toegang tot baaien en stranden vanaf zee",
    idealFamilies: "Ideaal voor gezinnen met kinderen",
    safeCoastalNavigation: "Varen in veilige kustzone",
    immediateAvailability: "Directe beschikbaarheid",
    safetyTitle: "Veiligheid en Vereisten",
    minRequirements: "Minimale Vereisten",
    minAge: "Minimumleeftijd: 18 jaar (bestuurder)",
    validId: "Geldig identiteitsbewijs",
    deposit: "Borg: 200€ (wordt terugbetaald)",
    safetyBriefing: "Veiligheidsinstructie (15 min)",
    safetyIncluded: "Veiligheid Inbegrepen",
    lifeJackets: "Reddingsvesten voor iedereen",
    fireExtinguisher: "Brandblusser en nooduitrusting",
    vhfRadio: "VHF radio voor communicatie",
    civilLiability: "Aansprakelijkheidsverzekering",
    ctaTitle: "Klaar voor je Eerste Avontuur Zonder Vaarbewijs?",
    ctaDescription:
      "Huur een boot zonder vaarbewijs en ontdek de vrijheid van varen langs de Costa Brava zonder gedoe. Ideaal voor beginners en gezinnen!",
    ctaButton: "Boot Zonder Vaarbewijs Reserveren",
    regulationTitle: "Regelgeving voor Varen zonder Vaarbewijs in Spanje",
    regulationIntro:
      "In Spanje regelt Koninklijk Besluit 875/2014 de nautische kwalificaties en bepaalt dat vaartuigen met motoren tot 11,26 kW (15 PK) mogen worden bestuurd zonder enig vaarbewijs of kwalificatie. Deze regelgeving betekent dat elke persoon van 18 jaar of ouder legaal een boot zonder vaarbewijs kan huren en besturen.",
    regulationRequirements:
      "De vereisten zijn eenvoudig: minimaal 18 jaar oud zijn, een veiligheidsbriefing ontvangen voor vertrek (altijd bij ons inbegrepen), reddingsvesten voor alle passagiers meenemen en de vastgestelde navigatiegrenzen respecteren. Geen eerdere ervaring of specifieke opleiding nodig.",
    regulationAllowed:
      "Met een boot zonder vaarbewijs kun je vrij langs de kust van Blanes varen, ankeren in baaien en op stranden, snorkelen, zonnen op het water en de kliffen van de Costa Brava verkennen. Dit alles binnen een straal van 2 zeemijl van de kust en bij gunstige weersomstandigheden.",
    regulationNotAllowed:
      "Boten zonder vaarbewijs mogen niet 's nachts varen, zich niet verder dan 2 zeemijl van de kust begeven, en niet meer passagiers vervoeren dan aangegeven in de technische specificaties van de boot. Deze beperkingen bestaan om de veiligheid van alle vaarders te waarborgen.",
    regulationFuelIncluded:
      "Bij onze boten zonder vaarbewijs is de brandstof inbegrepen in de huurprijs. Je hoeft je geen zorgen te maken over tanken of extra brandstofkosten. De getoonde prijs is de eindprijs.",
    comparisonTitle: "Gedetailleerde Vergelijking van Onze Boten zonder Vaarbewijs",
    comparisonIntro:
      "We hebben 4 boten zonder vaarbewijs in de Haven van Blanes, elk met een eigen karakter. Bekijk de tabel om de boot te vinden die het beste bij je plannen past.",
    comparisonBoatName: "Boot",
    comparisonCapacity: "Capaciteit",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideaal voor",
    comparisonPriceLow: "Prijs 2u (laag)",
    comparisonPriceHigh: "Prijs 2u (hoog)",
    comparisonSolar450: "Zonnen met ruim zonnedek",
    comparisonRemus450: "Gezinnen en stellen (populairst)",
    comparisonAstec400: "Stellen, beste prijs per persoon",
    comparisonAstec480: "Premium ervaring met bluetooth",
    testimonialsTitle: "Wat Onze Klanten Zeggen",
    testimonial1Name: "Familie Garcia, Madrid",
    testimonial1Text:
      "We huurden de Remus 450 voor een dag met de kinderen. Ze leerden ons in 10 minuten hoe we hem moesten besturen en we ankerden in een prachtige baai om te snorkelen. De kleintjes bleven non-stop in het water springen. We komen zeker terug.",
    testimonial1Context: "Gezin met 2 kinderen, 4 uur huur in juli",
    testimonial2Name: "Laura en Marc, Barcelona",
    testimonial2Text:
      "We gingen bij zonsondergang met de Solar 450 en het was een onvergetelijke ervaring. De Costa Brava in gouden tinten vanaf zee zien, geen motorgeluid, voor anker voor de kliffen... Romantisch en heel makkelijk te besturen.",
    testimonial2Context: "Stel, 2 uur zonsonderganghuur in september",
    testimonial3Name: "Groep van Javier, Zaragoza",
    testimonial3Text:
      "We waren met 4 vrienden en namen de Astec 480 met bluetooth. We verkenden verschillende baaien vanuit Blanes naar het zuiden, zetten muziek op en stopten om te zwemmen in kristalhelder water. Beste plan van de zomer, zonder twijfel.",
    testimonial3Context: "Groep van 4 vrienden, 6 uur huur in augustus",
    testimonial4Name: "Sarah, Londen",
    testimonial4Text:
      "Ik was nerveus omdat ik nog nooit een boot had bestuurd, maar het team van Costa Brava Rent a Boat legde alles geduldig uit. Binnen 15 minuten voer ik alleen. Het gevoel van vrijheid op de Middellandse Zee is onvergelijkbaar.",
    testimonial4Context: "Toeriste, eerste keer op een boot, 3 uur huur in juni",
    faqSpeedQuestion: "Hoe snel varen boten zonder vaarbewijs?",
    faqSpeedAnswer:
      "Boten zonder vaarbewijs met een 15 PK motor bereiken een topsnelheid van ongeveer 12-15 knopen (circa 22-28 km/u). Dit is een comfortabele en veilige snelheid voor kustvaren, ankeren in baaien en genieten van het landschap in een ontspannen tempo.",
    faqChildrenQuestion: "Mag ik kinderen meenemen op een boot zonder vaarbewijs?",
    faqChildrenAnswer:
      "Ja, kinderen van elke leeftijd zijn welkom aan boord. De bestuurder moet minimaal 18 jaar oud zijn, maar passagiers mogen van elke leeftijd zijn. Al onze boten zijn uitgerust met reddingsvesten in alle maten, inclusief kindermaten. Veel gezinnen kiezen onze boten zonder vaarbewijs juist vanwege hun stabiliteit en veiligheid.",
    faqDistanceQuestion: "Hoe ver kan ik zonder vaarbewijs vanaf Blanes varen?",
    faqDistanceAnswer:
      "De regelgeving staat navigatie toe tot 2 zeemijl (3,7 km) van de kust. Vanuit de Haven van Blanes kun je talrijke baaien verkennen noordwaarts (richting Lloret de Mar) en zuidwaarts (richting Malgrat de Mar). In 2-3 uur kun je meerdere baaien bezoeken, ankeren om te snorkelen en op je gemak terugkeren naar de haven.",
    faqCarnetQuestion: "Heb ik een vaarbewijs nodig om te huren?",
    faqCarnetAnswer:
      "Nee, u heeft geen vaarbewijs of nautisch certificaat nodig voor onze boten zonder vaarbewijs tot 15 PK. U hoeft alleen 18 jaar te zijn, een geldig identiteitsbewijs te hebben en onze 15 minuten veiligheidsinstructie te volgen voordat u vertrekt. Geen cursus, examen of voorafgaande formaliteiten. Veel klanten zoeken ons als \"bootverhuur zonder vaarbewijs\" of \"zonder certificaat\", het is hetzelfde product.",
    faqExperienceQuestion: "Wat als ik nog nooit een boot heb gevaren?",
    faqExperienceAnswer:
      "Dat is het meest voorkomende geval onder onze klanten. Boten zonder vaarbewijs zijn juist ontworpen voor mensen zonder eerdere ervaring: intuïtieve bediening, lichte motor (15 PK), varen op 5 knopen (cruisesnelheid) en beschermde kustzone. Tijdens de 15-minuten instructie leren we u manoeuvreren in de haven, voor anker gaan, de marifoon gebruiken en terugkeren naar de aanlegplek. Tot vandaag heeft geen enkele klant moeite gehad met de boot na de instructie.",
    faqGroupSizeQuestion: "Hoeveel mensen passen er in een boot zonder vaarbewijs?",
    faqGroupSizeAnswer:
      "Onze 4 boten zonder vaarbewijs hebben een capaciteit van 4 tot 5 personen (volwassenen en kinderen tellen gelijk). De Remus 450 is ideaal voor stellen of kleine gezinnen, en de Solar 450, Remus 450 II en Astec 480 bieden plaats aan maximaal 5 personen. Heb je 6 of 7 plaatsen nodig, kijk dan naar de boten met vaarbewijs (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) of onze Privé-excursie met schipper. De prijs is per boot, niet per persoon, hoe meer mensen, hoe goedkoper per hoofd.",
    faqWhichBoatQuestion: "Welke boot mag ik zonder vaarbewijs besturen?",
    faqWhichBoatAnswer:
      "In Spanje mag je zonder enig diploma een boot van maximaal 5 meter lang met een motor van maximaal 15 pk (11 kW) besturen, volgens Koninklijk Besluit 875/2014. Onze 4 boten zonder vaarbewijs (Solar 450, Remus 450, Remus 450 II en Astec 480) blijven binnen die grens: tot 5 personen, brandstof inbegrepen en zonder vaarbewijs. Je hoeft alleen ouder dan 18 te zijn en de briefing van 15 minuten te volgen voordat je vertrekt.",
    faqPriceQuestion: "Hoeveel kost het huren van een boot zonder vaarbewijs per uur?",
    faqPriceAnswer:
      "De prijzen beginnen bij 85€/u inclusief brandstof. We werken met tijdvakken: 1 uur vanaf 85€, 2 uur vanaf 135€ en een halve dag (4 uur) vanaf 180€ in het laagseizoen. In het hoogseizoen en in het weekend stijgen de tarieven. Geen platformkosten en geen extra brandstofkosten: de prijs die je boekt is de eindprijs.",
    faqWeatherQuestion: "Wat gebeurt er bij slecht weer?",
    faqWeatherAnswer:
      "Annuleren wij wegens slecht weer, dan kies jij: een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Het criterium is objectief: een officiële AEMET-kustwaarschuwing voor het gebied tijdens jouw huurperiode, aanhoudende wind of windstoten boven 20 knopen, of de beslissing van ons personeel om veiligheidsredenen. Met de Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als de AEMET-verwachting van de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer geeft, ook als wij wel zouden uitvaren.",
    howToTitle: "Een boot zonder vaarbewijs huren in Blanes (5 stappen)",
    howToIntro:
      "Een boot zonder vaarbewijs huren in de haven van Blanes is eenvoudiger dan het lijkt. Dit zijn de 5 stappen van het proces, van de reservering tot de teruggave, zodat je precies weet wat je kunt verwachten op de dag van vertrek.",
    howToStep1Title: "1. Kies je boot en tijdstip",
    howToStep1Text:
      "Bekijk onze vloot zonder vaarbewijs (Solar 450, Remus 450, Remus 450 II en Astec 480) en kies de boot die het beste bij jouw groep past. Reserveer via WhatsApp (+34 611 500 372) of via de website met vermelding van datum, tijd en aantal personen. We bevestigen de beschikbaarheid binnen 2 uur.",
    howToStep2Title: "2. Kom 30 minuten voor vertrek naar de haven van Blanes",
    howToStep2Text:
      "Onze basis is gevestigd in de haven van Blanes (Girona), bereikbaar per auto vanuit Barcelona (1u), Lloret de Mar (15 min) of Tossa de Mar (30 min). Gratis parkeren in de havenzone. Neem het identiteitsbewijs of paspoort van de bestuurder (18 jaar of ouder) en de borg van 200€ mee (pinpas of contant, wordt volledig terugbetaald).",
    howToStep3Title: "3. Veiligheidsinstructie (15 minuten)",
    howToStep3Text:
      "Voordat je vertrekt, leert ons lokale team je de boot te besturen in de haven: motor starten en stoppen, langzaam manoeuvreren, voor anker gaan in een baai, de marifoon gebruiken en terugkeren naar de aanlegplaats. We beantwoorden al je vragen. Geen eerdere ervaring nodig: de instructie is ontworpen voor beginners.",
    howToStep4Title: "4. Vaar naar de baaien van de Costa Brava",
    howToStep4Text:
      "Je vertrekt vanuit de haven van Blanes met brandstof inbegrepen en vrije koers binnen de limiet van 2 zeemijl. De populairste baaien: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina en Sa Boadella, tot aan het strand van Fenals (Lloret de Mar). Anker waar je wilt, zwem, snorkel en keer op je eigen tempo terug.",
    howToStep5Title: "5. Lever de boot in en haal je borg op",
    howToStep5Text:
      "Keer terug naar de haven van Blanes op het afgesproken tijdstip. Ons team inspecteert de boot (5 min) en als alles in orde is, ontvang je onmiddellijk je borg van 200€ terug. Geen gedoe, geen extra kosten. De prijs die je hebt gereserveerd is de eindprijs.",
    howToDurationLabel: "Duur van het proces",
    howToDurationValue: "Reservering 5 min · instructie 15 min · vrij varen",
    howToCostLabel: "Prijs vanaf",
    howToCostValue: "85€/u inclusief brandstof",
    vsMarketplacesTitle: "Waarom direct huren in Blanes in plaats van via een marktplaats",
    vsMarketplacesIntro:
      "Sommige marktplaatsen adverteren boten zonder vaarbewijs aan de Costa Brava vanaf 55€/dag. Dat klinkt goedkoop, maar de prijs die je ziet is niet de prijs die je betaalt. Dit is wat er verandert als je direct bij ons reserveert tegenover een tussenpersoon.",
    vsMarketplacesCol1: "Hier reserveren (direct)",
    vsMarketplacesCol2: "Tussenpersoon marktplaatsen",
    vsMarketplacesRow1Label: "Brandstof",
    vsMarketplacesRow1Direct: "Inbegrepen in de prijs",
    vsMarketplacesRow1Market: "Apart (voegt vaak 25-50€ toe)",
    vsMarketplacesRow2Label: "Platformcommissie",
    vsMarketplacesRow2Direct: "0€: je betaalt de eigenaar",
    vsMarketplacesRow2Market: "5-15% over het totaal",
    vsMarketplacesRow3Label: "Veiligheidsinstructie",
    vsMarketplacesRow3Direct: "Lokaal team in 8 talen (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Afhankelijk van eigenaar, meestal alleen Spaans",
    vsMarketplacesRow4Label: "Ondersteuning op de dag zelf",
    vsMarketplacesRow4Direct: "Directe WhatsApp met ons team in de haven",
    vsMarketplacesRow4Market: "E-mailsupport van de marktplaats, niet van de eigenaar",
    vsMarketplacesRow5Label: "Annulering",
    vsMarketplacesRow5Direct: "Gratis datumwijziging tot 7 dagen van tevoren",
    vsMarketplacesRow5Market: "Beleid van de marktplaats + tarief van de eigenaar",
    vsMarketplacesConclusion:
      "De uiteindelijke prijs via een marktplaats is doorgaans 20-35% hoger dan geadverteerd zodra je brandstof, commissie en extra's optelt. Onze 85€/u is al-inclusive: brandstof, uitrusting, instructie, aansprakelijkheidsverzekering en havensupport.",
  },
  categoryLicensed: {
    heroTitle: "Speedboot huren zonder schipper in Blanes",
    heroSubtitle: "Zelf naar Tossa de Mar varen met je Licencia de Navegación, vanaf {price} EUR voor 2 uur.",
    heroSecondaryCta: "Geen vaarbewijs? Tocht met schipper",
    heroImageAlt: "Speedboot in turquoise water voor de stadsmuur van Tossa de Mar",
    heroDescription:
      "Drie speedboten met vaarbewijs van 80 tot 115 pk in de Haven van Blanes. Jij aan het roer met je Licencia de Navegación of een gelijkwaardig buitenlands vaarbewijs, dat we online controleren voor je vertrek. Vanaf 175 EUR voor 2 uur.",
    badgeLicense: "Licencia de Navegación volstaat",
    badgePower: "80-115 PK",
    badgeCapacity: "6-7 personen",
    whatAreTitle: "Wat is een speedboot met vaarbewijs?",
    advancedNavigation: "Meer vermogen, groter bereik",
    advancedNavigationDesc:
      "Onze speedboten hebben motoren van 80 tot 115 pk, tegenover de 15 pk van een instapboot. Dat betekent een echte kruissnelheid en baaien bereiken die buiten het bereik van een kleine boot liggen.",
    greaterFreedom: "Jij bepaalt de koers",
    greaterFreedomDesc:
      "Zonder schipper aan boord bepaal jij het plan, binnen het gebied dat je vaarbewijs toestaat: vroeg vertrekken om bijna alleen voor anker te gaan in Santa Cristina, lunchen voor Fenals of halverwege de ochtend in Tossa de Mar aankomen.",
    professionalEquipment: "Complete uitrusting",
    professionalEquipmentDesc:
      "Goedgekeurde veiligheidsuitrusting, zonnescherm, douche en badladder. Elke speedboot wordt tussen twee tochten gecontroleerd en voor het uitvaren nemen we de bediening met je door tijdens de technische instructie.",
    superiorPerformance: "Gemaakt voor een hele dag",
    superiorPerformanceDesc:
      "Met 6 en 7 plaatsen en actieradius voor een hele dag zijn ze de keuze voor groepen en gezinnen die een echte route willen varen: per uur, een halve dag of een hele dag.",
    synonymsTitle: "Speedboot, motorboot of boot met vaarbewijs? Hetzelfde",
    synonymsBody:
      "Aan de Costa Brava worden ze op alle drie de manieren genoemd: speedboot, motorboot of boot met vaarbewijs. Het zijn motorvaartuigen van meer dan 15 pk waarvoor een nautisch vaarbewijs verplicht is. En huren zonder schipper betekent precies dat: je hebt geen ingehuurde schipper aan boord, want de schipper ben jij.",
    routeTitle: "Van Blanes naar Tossa, zelf aan het roer: de route",
    routeIntro:
      "Je vertrekt uit de Haven van Blanes en na een kwartier lig je voor Lloret de Mar. Vanaf daar opent de kust zich in baaien tot aan de baai van Tossa de Mar, met het kasteel boven zee: 30-45 minuten varen met elk van onze speedboten.",
    routeStopLloret: "Lloret de Mar en het strand van Fenals: op 15 minuten van de haven",
    routeStopSantaCristina:
      "Cala Santa Cristina en Cala Treumal: rustig ankeren tussen Blanes en Lloret",
    routeStopCanyelles: "Cala Canyelles: de laatste stop voor het kliffentraject richting Tossa",
    routeStopTossa: "Tossa de Mar: baai met middeleeuws kasteel, op 30-45 minuten varen",
    requirementsTitle: "Vereisten en Vaarbewijzen",
    acceptedLicenses: "Geaccepteerde Vaarbewijzen",
    licenciaNavegacion:
      "Licencia de Navegación (LN): het minimale vaarbewijs, voldoende voor onze hele vloot",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Jachtkapitein",
    icc: "ICC (Internationaal Vaarbewijs)",
    euEquivalent: "Gelijkwaardige EU-vaarbewijzen",
    verifierLead: "Vaarbewijs uit een ander land? Controleer het hier in 30 seconden:",
    additionalRequirements: "Aanvullende Vereisten",
    minAge: "Minimumleeftijd: 18 jaar",
    validId: "Geldig identiteitsbewijs",
    validLicense: "Geldig nautisch vaarbewijs (neem het origineel mee)",
    deposit: "Borg: 500€ (wordt terugbetaald)",
    technicalBriefing: "Technische instructie inbegrepen",
    fleetTitle: "Onze Vloot Met Vaarbewijs",
    comparisonTitle: "Welke speedboot kies ik? Snelle vergelijking",
    comparisonIntro:
      "Alle drie vertrekken uit de Haven van Blanes en zijn te besturen met de Licencia de Navegación. Wat verschilt is het vermogen, het aantal plaatsen en het karakter: deze tabel vat het samen met de prijs van 2 uur per seizoen.",
    comparisonBoatName: "Speedboot",
    comparisonCapacity: "Plaatsen",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideaal voor",
    comparisonPriceLow: "2u laagseizoen",
    comparisonPriceHigh: "2u augustus",
    comparisonMingolla: "Je eerste speedboot: wendbaar, makkelijk en de voordeligste",
    comparisonTrimarchi: "Italiaans sportief karakter voor routes met tempo",
    comparisonPacific: "Groepen van 7: de grootste en stabielste van de drie",
    regulationTitle: "Wat de regelgeving zegt",
    regulationIntro:
      "Sinds RD 875/2014 is voor het besturen van een pleziervaartuig van meer dan 15 pk een officieel nautisch vaarbewijs verplicht. Onze drie speedboten zitten boven die grens, dus om ze zonder schipper te huren heb je een geldig vaarbewijs nodig: met de Licencia de Navegación mag je al onze hele vloot varen.",
    regulationForeign:
      "Is je vaarbewijs afgegeven in een ander land van de EER, dan geldt de Europese wederkerigheid, en we accepteren ook het internationale ICC. Neem het origineel mee op de dag van vertrek, samen met je identiteitsbewijs.",
    regulationFuelDeposit:
      "Brandstof is niet inbegrepen: die betaal je apart op basis van het werkelijke verbruik. De borg bedraagt 500 EUR en wordt na afloop terugbetaald als de boot terugkomt zoals hij vertrok.",
    howToTitle: "Een speedboot zonder schipper huren in Blanes",
    howToIntro:
      "Van het eerste bericht tot varen zijn het vijf stappen en geen enkele vraagt om online betalen: je reserveert, laat je vaarbewijs controleren en betaalt in de haven op de dag van vertrek.",
    howToStep1Title: "Kies speedboot en tijdslot",
    howToStep1Text:
      "Vergelijk de drie speedboten in de tabel en bepaal hoeveel uur je wilt: 2 uur, een halve dag of een hele dag. Schrijf ons via WhatsApp of reserveer via de website.",
    howToStep2Title: "Controleer je vaarbewijs",
    howToStep2Text:
      "Gebruik de online checker op deze pagina: je kiest je land en je vaarbewijs en weet meteen of het geldig is. De Spaanse Licencia de Navegación dekt de hele vloot al.",
    howToStep3Title: "Kom naar de Haven van Blanes",
    howToStep3Text:
      "Neem op de dag van vertrek het originele vaarbewijs, je identiteitsbewijs en de borg van 500 EUR mee. De huur betaal je in de haven, zonder online betaalsystemen.",
    howToStep4Title: "Instructie en koers naar Tossa",
    howToStep4Text:
      "In een paar minuten nemen we de boot en het vaargebied met je door en je vertrekt zelf aan het roer: Lloret ligt op 15 minuten en Tossa de Mar op 30-45.",
    howToStep5Title: "Lever in en krijg je borg terug",
    howToStep5Text:
      "Kom terug op het afgesproken tijdstip, we rekenen de brandstof af volgens het werkelijke verbruik en je krijgt de borg meteen terug als alles in orde is.",
    vsMarketplacesTitle: "Direct reserveren of via een platform",
    vsMarketplacesIntro:
      "Onze speedboten staan ook op verhuurportalen. De boot en de haven zijn dezelfde; wat verandert is met wie je te maken hebt voor en tijdens je tocht.",
    vsMarketplacesCol1: "Direct bij ons",
    vsMarketplacesCol2: "Via een platform",
    vsMarketplacesRow1Label: "Met wie je praat",
    vsMarketplacesRow1Direct:
      "Met de eigenaren via WhatsApp, van het eerste bericht tot de overdracht van de boot",
    vsMarketplacesRow1Market:
      "Met de berichtendienst van het portaal en de bijbehorende reactietijden",
    vsMarketplacesRow2Label: "Je buitenlandse vaarbewijs",
    vsMarketplacesRow2Direct: "We controleren het online voordat je reserveert",
    vsMarketplacesRow2Market: "Wordt op de dag van vertrek in de haven gecontroleerd",
    vsMarketplacesRow3Label: "Slechtweergarantie",
    vsMarketplacesRow3Direct: "Optioneel: annuleer zelf met volledige terugbetaling als de verwachting van de dag ervoor slecht is",
    vsMarketplacesRow3Market: "Afhankelijk van de voorwaarden van elk portaal",
    vsMarketplacesRow4Label: "Datumwijzigingen",
    vsMarketplacesRow4Direct: "Gratis tot 7 dagen van tevoren, rechtstreeks met ons geregeld",
    vsMarketplacesRow4Market: "Geregeld via de tussenpersoon",
    vsMarketplacesConclusion:
      "Dezelfde boot en dezelfde haven: reserveer je direct, dan praat je met degene die je de speedboot overhandigt, laat je je vaarbewijs controleren voordat je komt en kun je de Slechtweergarantie toevoegen.",
    faqSinPatronQuestion: "Kan ik aan de Costa Brava een boot huren zonder schipper?",
    faqSinPatronAnswer:
      "Ja. Onze drie speedboten worden zonder schipper verhuurd: de schipper ben jij, met je Licencia de Navegación of een hoger geldig vaarbewijs. Wil je liever niet zelf varen, dan hebben we een Privé-excursie met professionele schipper.",
    faqTossaQuestion: "Kan ik zelf varend vanuit Blanes naar Tossa de Mar?",
    faqTossaAnswer:
      "Ja. Vanuit de Haven van Blanes bereik je de baai van Tossa de Mar in 30-45 minuten met elk van onze speedboten met vaarbewijs.",
    faqLanchaQuestion: "Welke speedboten kan ik in Blanes huren en voor hoeveel personen?",
    faqLanchaAnswer:
      "Drie speedboten van 80 tot 115 pk: de Mingolla Brava 19 voor 6 personen, de Trimarchi 57S voor 7 en de Pacific Craft 625 voor 7. Ze vertrekken allemaal uit de Haven van Blanes, per uur, een halve dag of een hele dag.",
    faqTitulacionQuestion:
      "Welk minimaal vaarbewijs heb ik nodig? Volstaat de Licencia de Navegación?",
    faqTitulacionAnswer:
      "Ja, de Licencia de Navegación (in Spanje bekend als el titulín) volstaat voor onze hele vloot met vaarbewijs. Ook het PNB, het PER en elk hoger vaarbewijs gelden, net als de gelijkwaardige EU-vaarbewijzen.",
    faqForeignLicenseQuestion:
      "Is mijn buitenlandse vaarbewijs geldig (Permis Cotier, SBF See, ICC)?",
    faqForeignLicenseAnswer:
      "Ja, we accepteren gelijkwaardige buitenlandse vaarbewijzen: het Franse Permis Cotier, het Duitse SBF See, het internationale ICC en de gelijkwaardige vaarbewijzen van EER-landen. Controleer het met de online checker op deze pagina en neem het originele vaarbewijs mee op de dag van vertrek.",
    faqPriceQuestion: "Wat kost het huren van een speedboot per uur in Blanes?",
    faqPriceAnswer:
      "Vanaf 175 EUR voor 2 uur in het laagseizoen en vanaf 210 EUR in augustus, afhankelijk van de speedboot. Voor een halve dag en een hele dag gelden eigen tarieven per seizoen: de vergelijkingstabel op deze pagina en de prijzenpagina tonen het detail. De brandstof betaal je apart.",
    faqFuelQuestion: "Is de brandstof inbegrepen bij de boten met vaarbewijs?",
    faqFuelAnswer:
      "Nee. Bij de speedboten met vaarbewijs betaal je de brandstof apart, volgens het werkelijke verbruik van de tocht. De verzekering en de veiligheidsuitrusting zijn wel altijd inbegrepen.",
    faqDepositQuestion: "Hoe werkt de borg van 500 euro?",
    faqDepositAnswer:
      "Je betaalt hem op de dag van vertrek en je krijgt hem volledig terug als je de speedboot inlevert in dezelfde staat als bij vertrek. Er bestaat ook een optionele dekking Verlaagde borg als je liever een lager bedrag blokkeert.",
    faqWeatherQuestion: "Wat gebeurt er als het slecht weer is op de dag van de huur?",
    faqWeatherAnswer:
      "Je kunt de datum gratis wijzigen tot 7 dagen voor vertrek. Annuleren wij wegens slecht weer, dan kies je een nieuwe datum, een tegoedbon van 12 maanden of je geld terug. Met de Slechtweergarantie kun je ook zelf annuleren met volledige terugbetaling als de verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer geeft.",
    faqCrossLinkLabel: "Bekijk de speedboten met vaarbewijs",
    crossLinkFromFree: "Heb je een vaarbewijs? Speedboten van 80 tot 115 pk tot Tossa",
    linksTitle: "Verder ontdekken",
    linksBlanes: "Haven van Blanes: het vertrekpunt",
    linksTossa: "Boot huren in Tossa de Mar",
    linksBlogTossa: "De route Blanes naar Tossa stap voor stap",
    linksPricing: "Prijzen per seizoen en duur",
    linksNoLicense: "Geen vaarbewijs? Ga mee met schipper",
    linksSkipper: "Liever een schipper? Privé-excursie met kapitein",
    ctaTitle: "Heb je het vaarbewijs? De speedboot wacht op je in Blanes",
    ctaDescription:
      "Vertel ons de dag, het aantal uren en met hoeveel jullie zijn en we bevestigen de beschikbaarheid meteen. Geen online betaling: je reserveert via WhatsApp en betaalt in de haven.",
    ctaButton: "Mijn speedboot reserveren",
  },
  blogPage: {
    title: "Vaarblog",
    subtitle:
      "Gidsen, tips en bestemmingen om maximaal te genieten van je bootervaring langs de Costa Brava",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    article: "artikel",
    articles: "artikelen",
    inCategory: "in",
    filterPlaceholder: "Filteren op categorie",
    allCategories: "Alle categorieën",
    searchPlaceholder: "Artikelen zoeken",
    noArticles: "Geen artikelen in deze categorie",
    errorTitle: "Fout bij het laden van artikelen",
    errorDescription:
      "We konden de blogartikelen op dit moment niet laden. Probeer het later opnieuw.",
    retry: "Opnieuw proberen",
    prevPage: "Vorige pagina",
    nextPage: "Volgende pagina",
    goToPage: "Ga naar pagina",
    featuredArticle: "Uitgelicht",
    readMore: "Lees artikel",
    minRead: "min leestijd",
    ctaBanner: "Weet je al welke boot je wilt? Boek vanaf \u20AC75/u",
    ctaBannerButton: "Nu boeken",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Vind mijn boot",
  },
  socialProof: {
    googleReviews: "op Google",
    happyCustomers: "tevreden klanten",
    since2020: "Sinds 2020 in Blanes",
  },

  comparison: {
    title: "Heb je een vaarbewijs?",
    subtitle: "Drie manieren om vanuit de haven van Blanes het water op te gaan, met of zonder vaarbewijs.",
    withLicense: "Ja, ik heb er een",
    withLicenseDesc: "Jij vaart. Meer vermogen, meer bereik en vrije vaart tot Tossa de Mar.",
    licenseRequired: "De basis Licencia de Navegaci\u00F3n volstaat",
    licenseFeature1: "Krachtige motorboten tot {maxHP} pk",
    licenseFeature2: "Tot 7 plaatsen en meer bereik",
    licenseFeature3: "Tossa de Mar in 30-45 minuten",
    licenseFeature4: "Buitenlandse vaarbewijzen verifi\u00EBren wij online",
    titulin: "Nog niet, ik wil er een halen",
    titulinDesc:
      "De titulín is het instapvaarbewijs. Daarmee vaar je met onze boten met vaarbewijs, en erkende watersportscholen geven hem af.",
    titulinBadge: "In 1 dag te halen, geen examen",
    titulinFeature1: "2 uur theorie en 4 uur aan boord",
    titulinFeature2: "Geen examen, fysiek bewijs na ongeveer 2 weken",
    titulinFeature3: "Verloopt nooit, geldig in heel Spanje",
    titulinFeature4: "Hij dekt onze drie boten met vaarbewijs",
    titulinCta: "Hoe het werkt",
    captained: "Nee, en ik stuur liever niet",
    captainedDesc:
      "Een professionele schipper brengt jullie naar baaien en zeegrotten tussen Blanes en Tossa terwijl jullie genieten.",
    captainedBadge: "Zonder vaarbewijs of ervaring",
    captainedFeature1: "Professionele schipper aan boord",
    captainedFeature2: "Niemand aan boord heeft een vaarbewijs nodig",
    captainedFeature3: "Tot 6 personen, met zwemstop",
    captainedFeature4: "Niet geraakt door de nieuwe wet",
    captainedCta: "Bekijk de excursie",
    licenseFreeBannerTitle: "Nog geen vaarbewijs? Tot 30 september 2026",
    licenseFreeBannerBody:
      "RD 1188/2025 eist vanaf 1 oktober 2026 van elke huurder een vaarbewijs. Tot dan verhuren we onze boten zonder vaarbewijs precies zoals altijd, brandstof inbegrepen.",
    licenseFreeBannerCta: "Boten zonder vaarbewijs bekijken",
    fromPrice: "Vanaf",
    compare: "Boten vergelijken",
    tableCapacity: "Capaciteit",
    tableLicense: "Vaarbewijs",
    tableEngine: "Motor",
    tableDuration: "Duur",
    tablePriceFrom: "Prijs vanaf",
    tablePricePerPerson: "Prijs/persoon vanaf",
    tableRating: "Beoordeling",
    tableFuelIncluded: "Brandstof inbegrepen",
    tableYes: "Ja",
    tableNo: "Nee",
    viewBoats: "Boten bekijken",
    viewAll: "Alles bekijken",
  },

  socialProofToast: {
    booked: "Heeft geboekt",
    forPeople: "voor {n} personen",
    from: "uit",
    minutesAgo: "{n} min geleden",
    hoursAgo: "{n}u geleden",
    daysAgo: "{n} dagen geleden",
    recently: "Onlangs",
  },

  pricing: {
    save: "Bespaar",
    highSeason: "Hoogseizoen",
    depositLabel: "Borg",
    depositRefundable: "restitueerbaar",
    payAtPort: "Wordt in de haven betaald en terugbetaald",
  },

  priceSummary: {
    base: "Basis",
    extras: "Extra's",
    discount: "Korting",
    total: "Totaal",
    seeDetails: "Details bekijken",
  },

  recommendation: {
    howManyPeople: "Hoeveel personen zijn jullie?",
    people: "personen",
    recommendedForYou: "Aanbevolen voor u",
    bestFor: "Ideaal voor {n} personen",
    all: "Alle",
    licenseFilter: "Vaarbewijs",
    withoutLicense: "Geen vaarbewijs nodig",
    withLicense: "Vaarbewijs vereist",
  },

  boatQuiz: {
    dialogTitle: "Quiz om je boot te vinden",
    title: "Vind je ideale boot",
    subtitle: "Beantwoord 3 vragen en we raden je de perfecte boot aan",
    q1: "Hoeveel personen zijn jullie?",
    q1options: ["2 personen", "3-4 personen", "5 personen", "6+ personen"],
    q2: "Hoe lang wil je varen?",
    q2options: ["1-2 uur", "3-4 uur (halve dag)", "6-8 uur (hele dag)"],
    q3: "Wat is je budget?",
    q3options: ["Voordelig", "Middel (100-200€)", "Geen limiet"],
    result: "Je ideale boot is...",
    bestMatch: "Beste keuze",
    alsoConsider: "Je kunt ook overwegen",
    bookNow: "Nu boeken",
    viewDetails: "Details bekijken",
    back: "Terug",
    restart: "Opnieuw beginnen",
    people: "personen",
    noMatchTitle: "Geen exacte match gevonden",
    noMatchCta: "Stuur ons een bericht via WhatsApp",
    reasons: {
      "astec-400": "Perfect voor stellen. De beste prijs per persoon van de hele vloot.",
      "solar-450": "Groot zonnedek om te zonnebaden. Ideaal om van de baaien te genieten.",
      "remus-450": "Stabiel en eenvoudig te besturen. Uitstekend voor gezinnen.",
      "remus-450-ii":
        "Zusterboot van de Remus 450, klaar als de eerste geboekt is. Dezelfde stabiliteit, hetzelfde plan.",
      "astec-480": "De premium optie zonder vaarbewijs. Bluetooth en meer ruimte.",
      "mingolla-brava-19": "Ruim voor groepen. Douche en eettafel aan boord.",
      "trimarchi-57s": "Krachtig en snel. Bereikt Tossa de Mar in 30 minuten.",
      "pacific-craft-625": "De grootste, meest luxueuze en complete. Voor onvergetelijk genieten.",
      "excursion-privada":
        "Hele dag zonder zorgen. Professionele schipper, verborgen baaien en maximaal comfort.",
    },
  },

  reviewSummary: {
    title: "Samenvatting van uw boeking",
    modify: "Wijzigen",
    modifyShort: "Bewerken",
    schedule: "Schema",
  },

  endowment: {
    yourTripIn: "Jouw tocht met {boat}",
    customizeExperience: "Personaliseer jouw ervaring",
    confirmYourBooking: "Bevestig jouw boeking",
    yourPrice: "Jouw prijs",
    yourTrip: "Jouw tocht",
    yourExperience: "Jouw ervaring",
    confirmStep: "Bevestigen",
    yourBoat: "Jouw {boat}",
  },

  homeHowTo: {
    name: "Zo huurt u een boot in Blanes, Costa Brava",
    description: "Stap-voor-stap gids om een boot te huren in Blanes: controleer uw vaarbewijs, kies een boot en boek.",
    steps: [
      { name: "Controleer uw vaarbewijs", text: "De Licencia de Navegación volstaat voor de hele vloot met vaarbewijs, en gelijkwaardige buitenlandse bewijzen (ICC, Permis Côtier, SBF See) controleren we vóór het boeken gratis online. Zonder bewijs boekt u de privé-excursie met schipper, waarvoor dat niet nodig is." },
      { name: "Kies uw boot", text: "Motorboten van 80 tot 115 pk die u zelf bestuurt, of een privé-excursie met professionele schipper. Brandstof wordt apart berekend." },
      { name: "Kies datum en tijd", text: "Kies datum, starttijd en duur. Beschikbaar van april tot oktober, 09:00-20:00." },
      { name: "Bevestig uw boeking", text: "Boek via WhatsApp (+34 611 500 372) of via de website. Bestuurt u zelf, neem dan op de dag van vertrek het originele bewijs mee." },
      { name: "Briefing en varen", text: "Veiligheidsbriefing in de haven van Blanes, daarna vrij varen naar de baaien en tot Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Veelgestelde vragen",
    subtitle: "De antwoorden die je zoekt, zonder kleine lettertjes",
    viewAll: "Alle veelgestelde vragen bekijken",
    items: [
      {
        id: "normativa2026",
        question: "Klopt het dat de verhuur zonder vaarbewijs in 2026 eindigt?",
        answer:
          "Ja, de wet is veranderd: RD 1188/2025 eist sinds 1 oktober 2026 een vaarbewijs voor het huren van elke motorboot, en sinds die datum verhuren we geen boten zonder vaarbewijs meer. De Licencia de Navegación (titulín) volstaat (te halen in 1 dag, zonder examen), of elk hoger of gelijkwaardig buitenlands vaarbewijs. De excursie met schipper wordt niet geraakt: daar vaart een professional de boot.",
      },
      {
        id: "titulin",
        question: "Wat is de titul\u00EDn en hoe haal ik hem?",
        answer:
          "De titulín is de Licencia de Navegación: het snelste vaarbewijs van Spanje. Je haalt hem in één dag met 2 uur theorie en 4 uur praktijk aan boord, zonder examen, en hij verloopt nooit. Hij geldt voor boten tot 6 meter, overdag en tot 2 zeemijl van een beschutte haven: in onze vloot de Mingolla Brava 19, de Trimarchi 57S en de Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "Wat zijn de huurprijzen?",
        answer:
          "Boten met vaarbewijs vanaf {licBaja2h}€ voor 2 uur in het laagseizoen, brandstof niet inbegrepen (2u, 4u, 8u). Privé-excursie met schipper vanaf {excursionBaja2h}€ voor 2 uur. Prijzen variëren per seizoen (juli/augustus) en boot.",
      },
      {
        id: "sin-licencia",
        question: "Kan ik een boot huren zonder vaarbewijs?",
        answer:
          "Sinds 1 oktober 2026 niet meer: RD 1188/2025 eist een vaarbewijs van elke huurder van een motorboot. De Licencia de Navegación (titulín) haal je op één dag, zonder examen, bij een erkende watersportschool. Wil je liever geen vaarbewijs halen, dan vraagt de excursie met schipper er niet om.",
      },
      {
        id: "incluye",
        question: "Wat is inbegrepen in de prijs?",
        answer:
          "Bij elke verhuur inbegrepen: uitgeruste boot, zwemvesten, veiligheidskit, anker, zwemtrap, gebruiksinstructies en basisverzekering. Brandstof betaal je apart op basis van het verbruik.",
      },
      {
        id: "cancelacion",
        question: "Wat is het annuleringsbeleid?",
        answer:
          "Gratis datumwijziging tot 7 dagen voor vertrek (op basis van beschikbaarheid). Annuleren wij wegens slecht weer, dan kies je tussen een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Met de afgesloten Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als AEMET de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer voorspelt voor jouw tijdslot, ook als de tocht mogelijk zou zijn. Buiten die gevallen worden bevestigde boekingen met aanbetaling niet in geld terugbetaald.",
      },
      {
        id: "mal-tiempo",
        question: "Wat gebeurt er bij slecht weer?",
        answer:
          "Annuleren wij wegens slecht weer, dan kies jij: een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Het criterium is objectief: een officiële AEMET-kustwaarschuwing voor het gebied tijdens jouw huurperiode, aanhoudende wind of windstoten boven 20 knopen, of de beslissing van ons personeel om veiligheidsredenen. Met de Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als de AEMET-verwachting van de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer geeft, ook als wij wel zouden uitvaren.",
      },
      {
        id: "experiencia",
        question: "Heb ik eerdere ervaring nodig?",
        answer:
          "Je hebt geen andere ervaring nodig dan die van de titulín, waar praktijk bij hoort. Voor vertrek geven we een volledige uitleg over de boot (10-15 min), en wil je liever niet zelf sturen, dan ga je mee met schipper.",
      },
      {
        id: "comida-bebida",
        question: "Mag ik eten en drinken meenemen?",
        answer:
          "Natuurlijk! Je kunt je eigen eten, drinken en snacks meenemen. We hebben een koelbox aan boord. We vragen alleen om geen glas mee te nemen voor de veiligheid.",
      },
      {
        id: "fianza",
        question: "Wat is de borg en wanneer wordt deze terugbetaald?",
        answer:
          "De borg is een waarborgsom (200-500€ afhankelijk van de boot) die in de haven voor vertrek wordt betaald en volledig wordt terugbetaald bij terugkeer als de boot in goede staat is.",
      },
      {
        id: "equipamiento-seguridad",
        question: "Welke veiligheidsuitrusting is inbegrepen?",
        answer:
          "Al onze boten beschikken over zwemvesten voor alle passagiers, EHBO-kit, brandblusser, anker en signaleringsset volgens de voorschriften.",
      },
      {
        id: "descuentos",
        question: "Zijn er kortingen voor groepen of vroegboeken?",
        answer:
          "De prijs die je ziet is de eindprijs: we werken niet met kortingscodes. Hele dagen zijn per uur voordeliger dan halve dagen, en voor grote groepen maken we een offerte via WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "Hoe ver kan ik varen?",
        answer:
          "Naar het noorden tot Sant Feliu de Guíxols, naar het zuiden zonder limiet. We raden de baaien van Sa Forcanera, Cala Bona en Cala Sant Francesc aan.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Uw boot is gereserveerd voor",
    expired: "Uw reservering is verlopen",
    selectAnother: "Selecteer een ander tijdslot",
    hurry: "Schiet op",
    expiredSoft:
      "Uw selectie is mogelijk gewijzigd. U kunt doorgaan, maar we raden aan de beschikbaarheid te controleren.",
    verifyButton: "Controleren",
  },

  scarcity: {
    soldOutToday: "Vandaag uitverkocht",
    onlyXSlots: "Nog {count} plaatsen vandaag",
    availableToday: "Vandaag beschikbaar",
  },


  confirmation: {
    title: "Boekingsverzoek succesvol verzonden",
    responseTime: "We reageren binnen 2 uur op WhatsApp",
    summary: "Overzicht van uw aanvraag",
    labels: {
      boat: "Boot",
      date: "Datum",
      time: "Tijd",
      duration: "Duur",
      people: "Personen",
      price: "Prijs",
    },
    copyError: "Kopiëren mislukt",
    copyErrorDescription: "Kon niet naar het klembord kopiëren.",
    copyCode: "Code kopiëren",
    checklist: "Wat meenemen",
    checklistItems: [
      "Zonnebrandcrème en pet",
      "Handdoek",
      "Water en snacks",
      "Waterdichte camera of telefoonhoes",
      "Warme kleding (het kan fris zijn op zee)",
    ],
    whatsNext: "Volgende stappen",
    whatsNextSteps: [
      "U ontvangt binnen 2 uur een bevestiging via WhatsApp",
      "24u van tevoren: herinnering met instructies",
      "Dag van verhuur: meld u bij Puerto de Blanes",
    ],
    shareTitle: "Deel uw avontuur",
    shareWhatsApp: "Delen via WhatsApp",
    copyLink: "Link kopiëren",
    shareWhatsAppMessage: "Ik ga een boot huren in Blanes bij Costa Brava Rent a Boat",
    repeatBooking: "Wilt u terugkomen?",
    saveDiscount: "Bespaar 10% op uw volgende boeking",
    discountCode: "Gebruik code",
    linkCopied: "Link gekopieerd",
    close: "Sluiten",
  },
  authority: {
    foreignLicenseVerified: "Wij verifi\u00EBren je buitenlandse vaarbewijs",
    yearsExperience: "7+ zomers ervaring",
    fullInsurance: "Verzekering inbegrepen",
    happyCustomers: "5000+ tevreden klanten",
    fleetInsured: "Aansprakelijkheids- en ongevallenverzekering inbegrepen",
    zeroIncidents: "0 veiligheidsincidenten",
    certifiedCaptains: "Gecertificeerde kapiteins",
    officialPort: "Officiële haven van Blanes",
    registeredBusiness: "Geregistreerd bedrijf in Spanje",
    maritimeInsurance: "Aansprakelijkheids- en ongevallendekking voor inzittenden",
    gdprCompliant: "AVG-conform",
  },
  reciprocity: {
    captainTip: "Tip van de kapitein",
    captainTipText:
      "Als het uw eerste keer is, kies dan een boot zonder vaarbewijs voor 4 uur in de ochtend. De zee is kalmer en u heeft ruim de tijd om 2-3 baaien te verkennen.",
    whatToBring: "Wat mee te nemen aan boord",
    sunscreen: "Biologisch afbreekbare zonnebrand (bescherm de zee)",
    towels: "Handdoeken en zwemkleding",
    waterSnacks: "Water en snacks",
    sunglasses: "Zonnebril met koord",
    camera: "Waterdichte camera (GoPro)",
    freeGuideTitle: "Gratis gids voor geheime baaien",
    freeGuideSubtitle:
      "Ontvang onze gids met de 10 beste baaien van de Costa Brava die alleen per boot bereikbaar zijn",
    sendFreeGuide: "Gratis gids versturen",
    freeGuideSent: "Gids verzonden! Controleer uw e-mail.",
  },
  notFound: {
    title: "Pagina niet gevonden",
    description: "De pagina die je zoekt bestaat niet of is verplaatst",
    backHome: "Terug naar home",
  },
  cancelBooking: {
    tokenNotFound: "Annuleringstoken niet gevonden",
  },

  a11y: {
    goToHomePage: "Ga naar de startpagina van Costa Brava Rent a Boat",
    bookBoatNow: "Boek nu een boot",
    accessMyAccount: "Toegang tot mijn account",
    openNavMenu: "Navigatiemenu openen",
    closeNavMenu: "Navigatiemenu sluiten",
    mobileNavMenu: "Mobiel navigatiemenu",
    switchToLightMode: "Overschakelen naar lichte modus",
    switchToDarkMode: "Overschakelen naar donkere modus",
    decreasePeople: "Aantal personen verminderen",
    increasePeople: "Aantal personen verhogen",
    remove: "Verwijderen",
    bookingForm: "Boekingsformulier",
    goBackToStep: "Terug naar vorige stap",
    continueToStep: "Door naar volgende stap",
    submitBookingWhatsApp: "Boekingsverzoek via WhatsApp versturen",
    sendingBooking: "Boekingsverzoek wordt verzonden…",
    openingWhatsApp: "WhatsApp wordt geopend",
    retry: "Opnieuw proberen",
    sending: "Verzenden…",
    maxPeople: "Maximaal {max} personen per boeking.",
    minPeople: "Er moet minstens één persoon meegaan.",
    filterByLicense: "Filteren op vaarbewijs",
    phonePrefix: "Telefoonprefix",
    scrollToTop: "Naar boven scrollen",
    close: "Sluiten",
    callPhone: "Bel telefoonnummer",
    sendEmail: "Stuur email naar",
    viewOnMap: "Bekijk locatie op Google Maps",
    checkWhatsApp: "Beschikbaarheid controleren via WhatsApp",
    viewBoatDetails: "Bekijk bootdetails",
    gridView: "Rasterweergave",
    reviewPrev: "Vorige beoordeling",
    reviewNext: "Volgende beoordeling",
    stepOf: "van",
    adminAccess: "Beheerderstoegang",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Neem zelf de besturing van een waterscooter op een afgebakend circuit voor de kust van Blanes. Ideaal om de adrenaline van jetskiën te proeven zonder vaarbewijs: veiligheidsbriefing en zwemvest inbegrepen.",
    "jetski-excursion-monitor":
      "Verken de Costa Brava per waterscooter onder begeleiding van een gediplomeerde instructeur, met een begeleide route van Blanes richting Tossa de Mar langs de baaien van Blanes en Lloret. Zonder vaarbewijs, met briefing, zwemvest en brandstof voor de tocht inbegrepen.",
    "solar-450":
      "Ontworpen voor zonliefhebbers. Het gewatteerde solarium is het grootste van de hele vaarbewijsvrije vloot: anker in een turquoise baai bij Blanes en ontspan als nergens anders. Geen vaarbewijs nodig, wij leren u in 15 minuten hoe u vaart. Brandstof, verzekering en veiligheidsuitrusting inbegrepen.",
    "remus-450":
      "De meest gehuurde boot in Blanes en de eerste keuze voor koppels en gezinnen met kinderen. De Bi Mini kap bedekt de hele boot om de kleintjes tegen de zon te beschermen, en de stabiliteit maakt het ideaal voor beginners op zee. Perfect voor 2-5 personen die op zoek zijn naar een rustige dag in kristalheldere baaien. Wij leren u in 15 minuten hoe u het bestuurt. Brandstof, verzekering en veiligheidsuitrusting inbegrepen.",
    "remus-450-ii":
      "Zelfde model als onze populairste boot, met gegarandeerde beschikbaarheid zelfs in het hoogseizoen augustus. Ideaal wanneer de Remus 450 al geboekt is: geniet van hetzelfde comfort, dezelfde stabiliteit en de Bi Mini kap waar gezinnen aan de Costa Brava zo van houden. Brandstof, verzekering en veiligheidsuitrusting inbegrepen.",
    "astec-400":
      "De voordeligste optie voor koppels en gezinnen die van de zee willen genieten zonder te veel uit te geven. Met 2-4 passagiers is de prijs per persoon de laagste van de hele vloot. Stabiel, makkelijk te besturen en met Bi Mini kap om de kleintjes te beschermen. Anker in rustige baaien bij Blanes, geen vaarbewijs nodig. Brandstof, verzekering en veiligheidsuitrusting inbegrepen.",
    "astec-480":
      "De premium ervaring zonder vaarbewijs. Met 4,80 m, Bluetooth speakers, gewatteerd solarium en dubbele brandstoftank is het de meest complete vaarbewijsvrije boot in Blanes. Vaar met uw favoriete muziek naar de mooiste baaien van de Costa Brava. Brandstof, verzekering en veiligheidsuitrusting inbegrepen.",
    "trimarchi-57s":
      "110 pk Italiaans design voor groepen tot 7 personen die evenveel adrenaline als comfort willen. Dubbel solarium op voor- en achtersteven om te zonnen, een centrale tafel voor de lunch voor anker in een baai en het vermogen om elk plekje tussen Blanes en Tossa de Mar in minuten te bereiken. De boot voor wie snelheid wil zonder iets op te geven. Licencia de Navegación (LN) of hoger vereist.",
    "mingolla-brava-19":
      "De ideale speedboot om de hele kust te verkennen: Lloret de Mar in 15 minuten, Tossa de Mar in een half uur. Met 80 pk, GPS en dieptemeter bereikt u baaien die andere boten niet halen. Zoetwaterdouche, Bluetooth en RVS beugel voor watersport. Alle uitrusting om de Costa Brava in totale vrijheid te verkennen. Licencia de Navegación (LN) of hoger vereist.",
    "pacific-craft-625":
      "Het beste wat u in Blanes kunt huren. 5,90 m geregistreerde lengte (de «625» is de handelsnaam, niet de maat), Yamaha 115 pk motor en luxe ruimte voor 7. Dubbel solarium, eettafel voor maaltijden voor anker, zoetwaterdouche en elektronische bediening. Voor wie geen compromissen wil en de meest complete vaarervaring van de Costa Brava zoekt. Licencia de Navegación (LN) of hoger vereist.",
    "excursion-privada":
      "U geniet gewoon, onze professionele schipper brengt u naar geheime baaien, zeegrotten en plekken die te voet onbereikbaar zijn tussen Blanes en Tossa de Mar. U ankert in de perfecte baai van de dag, gekozen op basis van wind en stroming. Ideaal voor feesten, jubilea of gezinnen die een exclusief prive-uitje aan de Costa Brava willen zonder zorgen.",
  },
  boatTeasers: {
    "jetski-circuito": "Afgebakend circuit voor Blanes, met veiligheidsbriefing en zwemvest inbegrepen.",
    "jetski-excursion-monitor": "Begeleide jetskitocht met instructeur, van Blanes naar Tossa de Mar. Brandstof inbegrepen.",
    "solar-450": "Het ruimste gepolsterde zonnedek van de vloot, om voor anker te gaan in een baai.",
    "remus-450": "Een tent over de hele boot en veel stabiliteit: ideaal voor gezinnen met kinderen.",
    "remus-450-ii": "Zelfde model als de Remus 450, met tent en stabiliteit, voor als de eerste vol zit.",
    "astec-400": "Eenvoudige, stabiele boot voor 2-4 personen, met tent en de laagste prijs per persoon.",
    "astec-480": "De meest complete van haar klasse: bluetooth-muziek, gepolsterd zonnedek en dubbele tank.",
    "trimarchi-57s": "110 pk en dubbel zonnedek voor groepen tot 7 personen, met tafel om voor anker te eten.",
    "mingolla-brava-19": "80 pk met GPS en dieptemeter: Lloret in 15 minuten, Tossa de Mar in een half uur.",
    "pacific-craft-625": "Yamaha 115 pk, dubbel zonnedek en plek voor 7 personen. De meest complete met vaarbewijs.",
    "excursion-privada": "Jij geniet alleen: professionele schipper, baaien en zeegrotten tussen Blanes en Tossa de Mar.",
  },

  // TODO: pro-translate — functionele vertaling, proeflezen vóór productief gebruik in NL-markt
  rangeFromBlanes: {
    eyebrowHome: "ECHT NAVIGATIEBEREIK",
    headlineHome:
      "Hoe ver je komt vanuit Blanes met je vaarbewijs",
    introHome:
      "Met de Licencia de Navegación (LN) of een hoger vaarbewijs vaar je onze boten van 80 tot 115 pk en gaat de kust open: Lloret in 15 minuten, Cala Canyelles, Tossa de Mar in 30-45 minuten en, op een hele dag, Sant Feliu en Platja d'Aro. Zonder vaarbewijs vaar je dezelfde route met een schipper.",
    eyebrowLloret: "EERSTE TRAJECT · 25 MIN VAREN",
    headlineLloret: "De 7 baaien tussen Blanes en Playa de Fenals",
    introLloret:
      "Op volgorde vanaf de haven van Blanes. Cumulatieve afstanden bij 5 knopen kruissnelheid.",
    sinLicenciaTitle:
      "De baaien tussen Blanes en Fenals (7 stops)",
    limitLabel: "EINDE TRAJECT",
    limitBoxTitle: "Waarom eindigt dit traject bij Fenals?",
    limitBoxBody:
      "Tot 30 september 2026 was het strand van Fenals de grens voor boten zonder vaarbewijs (2 mijl uit de kust, 5 knopen, 15 pk). Sinds 1 oktober worden er geen boten meer zonder vaarbewijs verhuurd: met de Licencia de Navegación (te halen in 1 dag, zonder examen) of met schipper gaat de route verder naar het noorden.",
    noteNorthOfFenals:
      "Let op: het strand van Lloret (centrum), Cala Banys en Cala Canyelles liggen ten noorden van Fenals; met de titulín of met een schipper kom je er ook.",
    conLicenciaTitle:
      "Met de Licencia de Navegaci\u00F3n (LN): de hele kust",
    conLicenciaIntro:
      "Met een Licencia de Navegaci\u00F3n (LN) of schipper aan boord loopt de route verder naar het noorden:",
    ext: {
      lloretCenter: "Lloret centrum en Cala Banys (voorbij Fenals)",
      canyelles: "Cala Canyelles, kleine jachthaven",
      morisca: "Cala Morisca: niet per weg bereikbaar, wel makkelijk per boot",
      tossa: "Tossa de Mar, middeleeuwse Vila Vella vanaf zee (~30-45 min)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (halve / hele dag)",
    },
    ctaFleet:
      "Wat de titulín is",
    ctaLicensed: "Boten met Licencia de Navegación",
    internalLinks:
      'Wilt u alle routes zien? Bekijk <a href="/nl/boot-huren-blanes" class="underline text-primary hover:text-primary/80">bootverhuur in Blanes</a>, <a href="/nl/boot-huren-lloret-de-mar" class="underline text-primary hover:text-primary/80">boot huren in Lloret de Mar</a>, de uitbreiding met vaarbewijs <a href="/nl/boot-huren-tossa-de-mar" class="underline text-primary hover:text-primary/80">naar Tossa de Mar</a>, alle <a href="/nl/boot-huren-costa-brava" class="underline text-primary hover:text-primary/80">routes langs de Costa Brava</a> en <a href="/nl/boot-huren-bij-barcelona" class="underline text-primary hover:text-primary/80">bootverhuur bij Barcelona</a>. Volledige prijzen in <a href="/nl/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Wat kost het om een boot te huren in Blanes</a>.',
  },

  editorialMoment: {
    copy: "Baaien die alleen bestaan als je met de boot komt.",
    alt: "Luchtfoto van een verborgen baai aan de Costa Brava met turquoise water, een boot voor anker bij een met pijnbomen begroeide klif en twee zwemmers in het water",
  },

  emotionTags: {
    sunLovers: "Voor zonneliefhebbers",
    familyFavorite: "Familiefavoriet",
    alwaysAvailable: "Altijd beschikbaar",
    bestPrice: "Beste prijs per persoon",
    premiumNoLicense: "Premium zonder vaarbewijs",
    explorer: "De ontdekker",
    adrenaline: "Pure adrenaline",
    luxury: "De luxe-ervaring",
    vip: "VIP: gewoon genieten",
  },
  bookingTrust: {
    customers: "5000+ klanten",
    rating: "4.8 Google",
    confirmation: "Reactie binnen 2 uur",
    securePayment: "Veilige boeking",
    insuranceIncluded: "Verzekering inbegrepen",
    replyTime: "We reageren binnen 2 uur op WhatsApp",
  },
  returnVisitor: {
    welcomeBack: "Welkom terug",
    stillThinking: "Nog aan het twijfelen over de {boat}?",
    continueBooking: "Ga verder waar je gebleven was",
    checkAvailability: "Bekijk beschikbaarheid",
  },
  neuro: {
    mostPopular: "Meest populair",
    bestValue: "Beste prijs-kwaliteit",
    perHour: "/uur",
  },
  valueStack: {
    title: "Inbegrepen in de prijs:",
    fuelIncluded: "Brandstof inbegrepen",
    insurance: "WA-verzekering met ongevallendekking voor de inzittenden",
    safetyEquipment: "Volledige veiligheidsuitrusting",
    briefing: "Instructie van 15 min inbegrepen",
    securePayment: "Veilige boeking",
    gpsAndSonar: "GPS en dieptemeter inbegrepen",
    professionalSkipper: "Professionele schipper inbegrepen",
  },
  liveInterest: {
    viewing: "{count} personen bekijken deze boot op dit moment",
  },
  adaptiveUrgency: {
    highDemandWeekend: "Grote vraag dit weekend",
    bookingsToday: "{count} boekingen vandaag",
    mostBookedWeek: "Meest geboekt deze week",
    onlyXSlots: "Nog maar {count} uur beschikbaar op {date}",
    limitedAvailability: "Beperkte beschikbaarheid",
  },
  trustEscalation: {
    familiesThisSeason: "100+ gezinnen dit seizoen",
    bookingsThisWeek: "{count}+ boekingen deze week",
    officialPort: "Officiële haven van Blanes",
    googleRating: "4.8 op Google",
    fullInsurance: "Verzekering inbegrepen",
    yearsExperience: "5 jaar ervaring",
  },
  sensoryHero: {
    morningLine: "Voel de Middellandse Zeebries op je huid",
    afternoonLine: "Morgen kan dit jouw zonsondergang zijn",
    eveningLine: "Word morgen wakker op het water",
    nightLine: "Morgen wacht de zee op je",
    seasonLow: "Rustig seizoen, baaien alleen voor jou",
    seasonMid: "Het beste moment van de zomer begint nu",
    seasonHigh: "Laatste plekken in augustus, wacht niet langer",
    seasonOff: "Het seizoen opent in april",
  },
  pricingPage: {
    heroTitle: "Prijzen Bootverhuur in Blanes",
    heroSubtitle:
      "Bekijk en vergelijk de prijzen van onze motorboten met vaarbewijs en van de privé-excursie met schipper. Laag-, midden- en hoogseizoen.",
    fuelBadge: "Brandstof apart, op basis van verbruik",
    fleetCountSuffix: "beschikbare vaartuigen",
    portAccessible: "Haven van Blanes: bereikbaar vanaf",
    seasonLabels: {
      BAJA: "Apr-Jun, Sep-Okt",
      MEDIA: "Juli",
      ALTA: "Augustus",
    },
    seasonNames: {
      BAJA: "Laagseizoen",
      MEDIA: "Middenseizoen",
      ALTA: "Hoogseizoen",
    },
    seasonShort: {
      BAJA: "Laag",
      MEDIA: "Midden",
      ALTA: "Hoog",
    },
    licenseTypes: {
      none: "Zonder vergunning",
      navegacion: "Vaarbewijs Navigatie",
      pnb: "PNB vereist",
      per: "PER vereist",
      patron_yate: "Patrón de Yate",
      capitan_yate: "Capitán de Yate",
      captained: "Met schipper",
    },
    licenseFallback: "Met vergunning",
    table: {
      boat: "Boot",
      capacity: "Capaciteit",
      license: "Vergunning",
    },
    fuelIncludedTag: "Brandstof incl.",
    fuelIncludedFull: "Brandstof inbegrepen",
    perHour: "/u",
    perHourLong: "/uur",
    from: "Vanaf",
    reserveButton: "Reserveren",
    reserveSpecificButton: "{name} reserveren",
    peopleSuffix: "personen",
    info: {
      whatIncludesTitle: "Wat is inbegrepen in de prijs?",
      fuelIncludedItem: "<strong>Brandstof apart</strong>, op basis van het werkelijke verbruik van de tocht",
      insurance: "WA-verzekering met ongevallendekking voor de inzittenden",
      briefing: "Instructie van 15 minuten voor vertrek",
      equipment: "Snorkel- en paddleboarduitrusting (afhankelijk van beschikbaarheid)",
      importantTitle: "Belangrijke informatie",
      minPerHour:
        "De getoonde prijzen zijn het <strong>minimum per uur</strong>. Afhankelijk van de gekozen duur kan de prijs per uur variëren.",
      deposit:
        "Er is een <strong>borg</strong> vereist die wordt terugbetaald na afloop van de verhuur zonder incidenten.",
      freeCancellation: "<strong>Gratis datumwijziging</strong> bij minimaal 7 dagen van tevoren.",
      licenseRequired:
        "Voor boten met vaarbewijs is een geldige <strong>Licencia de Navegación of hoger</strong> (PNB/PER) vereist. De Spaanse Licencia de Navegación volstaat voor onze hele vloot met vaarbewijs.",
    },
    faqTitle: "Veelgestelde vragen over prijzen",
    faq: {
      q1: "Hoeveel kost het om een boot zonder vergunning te huren in Blanes?",
      a1Template:
        "Sinds 1 oktober 2026 verhuren we geen boten zonder vaarbewijs meer: RD 1188/2025 eist een vaarbewijs voor het huren van elke motorboot. Met de Licencia de Navegación (titulín, te halen in 1 dag zonder examen) huur je onze motorboten vanaf {licBaja2h} € voor 2 uur in het laagseizoen; zonder vaarbewijs kost de privé-excursie met schipper vanaf {excursionBaja2h} € voor 2 uur.",
      q2: "Is brandstof inbegrepen in de prijs?",
      a2: "Nee. Bij geen enkele van onze boten is brandstof inbegrepen: die betaal je apart op basis van het werkelijke verbruik van de tocht.",
      q3: "Is er prijsverschil tussen laag- en hoogseizoen?",
      a3: "Ja. Het laagseizoen (april-juni en september-oktober) heeft de beste prijzen. Het middenseizoen is juli met middenprijzen, en het hoogseizoen is augustus met de hoogste tarieven. Wij raden aan om in het laagseizoen te reserveren voor de beste prijs-kwaliteitverhouding.",
      q4: "Hoeveel kost het om een boot met vergunning te huren?",
      a4Template:
        "Boten met vergunning in Blanes kosten vanaf {licBaja2h} €/2u in het laagseizoen. De Licencia de Navegación (LN) volstaat, net als een hoger vaarbewijs. Dit zijn krachtigere boten met meer actieradius om de Costa Brava te verkennen.",
    },
    cta: {
      title: "Reserveer je boot tegen de beste prijs",
      subtitle: "Kies je boot, datum en tijdstip. We bevestigen binnen 2 uur.",
      button: "Nu reserveren",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Bootverhuur bij Barcelona",
      description:
        "Op slechts 70 minuten van Barcelona biedt de haven van Blanes de beste vaarervaring van de Costa Brava. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
      badgeDistance: "70 min vanaf Barcelona",
      badgeLicense: "Met titulín of schipper",
      badgeWaters: "Kristalhelder water",
    },
    whyBlanes: {
      title: "Waarom huren in Blanes en niet in Barcelona",
      betterPricesTitle: "Betere prijzen",
      betterPricesBody:
        "In Blanes huur je de boten met vaarbewijs in pakketten vanaf {licBaja2h} € voor 2 uur en de privétocht met schipper vanaf {excursionBaja2h} €, inclusief btw, ligplaats en verzekering. De baaien liggen op minuten van de haven, dus je benut elk uur.",
      crystalWatersTitle: "Kristalhelder water",
      crystalWatersBody:
        "De Costa Brava biedt helder turquoise water dat je niet vindt aan de kust van Barcelona. Verborgen baaien, rotsachtige bodems om te snorkelen en spectaculaire natuurlijke landschappen.",
      lessTrafficTitle: "Minder scheepvaartverkeer",
      lessTrafficBody:
        "De haven van Barcelona heeft intensief verkeer van veerboten, cruiseschepen en commerciële vaartuigen. In Blanes vaar je rustig door schoon water zonder drukte.",
      realCostaBravaTitle: "De authentieke Costa Brava",
      realCostaBravaBody:
        "Vanaf Blanes kun je geheime baaien verkennen zoals Cala Sant Francesc, Lloret de Mar bereiken of zelfs Tossa de Mar. Het is de toegangspoort tot de echte Costa Brava, met kliffen, pijnbomen en smaragdgroen water.",
    },
    howToGet: {
      title: "Hoe kom je van Barcelona naar Blanes",
      carTitle: "Met de auto",
      carDuration: "<strong>70 minuten</strong> via de AP-7",
      carBody:
        "Neem de snelweg AP-7 richting Girona/Frankrijk. Afrit 9 (Blanes). Gratis parkeren bij de haven.",
      trainTitle: "Met de trein",
      trainDuration: "<strong>90 minuten</strong> RENFE Rodalies",
      trainBody:
        "Lijn R1 vanaf Barcelona Sants of Passeig de Gràcia naar Blanes. Treinen om de 30 minuten. Station op 10 min van de haven.",
      busTitle: "Met de bus",
      busDuration: "<strong>80 minuten</strong> vanaf Estación del Nord",
      busBody:
        "Directe bussen vanaf Estación del Nord in Barcelona. Meerdere ritten per dag in het zomerseizoen.",
    },
    boats: {
      title: "Onze boten",
      noLicenseTitle: "Tocht met schipper",
      noLicenseBody:
        "Voor maximaal 6 personen, zonder vaarbewijs: onze schipper vaart en brengt jullie naar de mooiste baaien tussen Blanes en Tossa. Brandstof betaal je apart.",
      noLicenseBullet1: "Tot 6 personen",
      noLicenseBullet2: "Tochten van 2 tot 4 uur",
      licensedTitle: "Boten met vaarbewijs",
      licensedBody:
        "3 krachtige boten voor tot 7 personen. De Licencia de Navegación (LN) volstaat, net als een hoger vaarbewijs. Meer actieradius en snelheid om de hele Costa Brava te verkennen.",
      licensedBullet1: "Tot 7 personen per boot",
      licensedBullet2: "Hele dag beschikbaar",
      viewAllCta: "Bekijk alle boten",
    },
    faqTitle: "Veelgestelde vragen",
    faqItems: [
      {
        question: "Kan ik bij Barcelona een boot huren zonder vaarbewijs?",
        answer: "Sinds 1 oktober 2026 (RD 1188/2025) niet meer: voor een gehuurde motorboot heb je een vaarbewijs nodig. In Blanes, op 70 minuten van Barcelona via de AP-7, heb je twee opties: huren met de Licencia de Navegación (te halen in 1 dag, zonder examen) of uitvaren met een schipper op onze privétocht, waarvoor je geen vaarbewijs nodig hebt.",
      },
      {
        question: "Hoe lang duurt het van Barcelona naar Blanes?",
        answer: "Met de auto via de AP-7 ongeveer 70 minuten. Met de RENFE-trein (lijn R1 Rodalies) ongeveer 90 minuten vanaf Barcelona Sants of Passeig de Gràcia. Er zijn ook directe bussen vanaf Estació del Nord.",
      },
      {
        question: "Wat kost het om in Blanes een boot te huren als ik uit Barcelona kom?",
        answer: "Boten met vaarbewijs huur je in pakketten vanaf {licBaja2h} € voor 2 uur en de privétocht met schipper vanaf {excursionBaja2h} €, inclusief btw, ligplaats en verzekering; brandstof betaal je apart. Bovendien liggen de baaien van de Costa Brava op minuten van de haven, met helderder water en minder scheepvaart dan in Barcelona.",
      },
    ],
    cta: {
      title: "Ontsnap uit Barcelona en vaar langs de Costa Brava",
      subtitle:
        "Op slechts 70 minuten van Barcelona. Met de titulín of met een schipper wachten kristalhelder water en verborgen baaien op je.",
      reserveButton: "Boot reserveren",
      viewPricesButton: "Bekijk prijzen",
    },
    blog: {
      title: "Blogartikelen",
      description:
        'Ontdek meer over varen langs de Costa Brava op onze <a href="{blogPath}" class="text-primary hover:underline font-medium">vaarblog</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Hallo! Ik ben geïnteresseerd in een reservering voor de {boatName} (vanaf {price}€). Kunnen jullie me helpen met beschikbaarheid en prijzen? Bedankt!",
    bookingWithBoat:
      "Hallo! Ik ben geïnteresseerd in een reservering voor de {boatName}. Kunnen jullie me helpen met beschikbaarheid en prijzen? Bedankt!",
    bookingGeneric:
      "Hallo! Ik zou graag een boot willen huren. Kunnen jullie me helpen met beschikbaarheid en prijzen?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "Seizoen {year}, Bootverhuur aan de Costa Brava",
      description:
        "Huur boten in Blanes, Costa Brava: motorboten met de Licencia de Navegación of een privé-excursie met schipper. Seizoen van april tot oktober.",
    },
    coves: {
      listName: "Baaien per boot bereikbaar vanaf de haven van Blanes",
      listDescription:
        "Geordende lijst van de 8 belangrijkste baaien tussen Blanes en Playa de Fenals, op minder dan 25 minuten varen vanaf de haven van Blanes.",
      propTimeFromPort: "Vaartijd vanaf Port de Blanes",
      propDistance: "Nautische afstand vanaf Port de Blanes",
      propDistanceUnit: "zeemijl",
      propLicenseRequired: "Vaarbewijs vereist",
      propEndpoint: "Noordelijkste baai van de route",
      descriptions: {
        saPalomera:
          "Emblematische rots in de haven van Blanes, kustherkenningspunt. Eerste natuurlijke stop. Kristalhelder water.",
        saForcanera:
          "Ongerepte rotsachtige baai met grindbodem. Rijke mariene biodiversiteit, ideaal voor snorkelen.",
        calaSantFrancescBlanes:
          "Baai met pijnbomen tot aan het zand en turquoise water. Beschut tegen noordenwind. Ideaal voor eerste snorkelervaring.",
        calaDeSAgulla: "Kleine halfwilde baai, moeilijk bereikbaar over land. Transparant water.",
        calaTreumal:
          "Rotsachtige baai met pijnbomen, kristalhelder water. Rustige ankerplaats. Toegang te voet via kustpad.",
        playaDeSantaCristina:
          "Rustig familiestrand met dennenbos. Strandvoorzieningen in het seizoen. Zandbodem.",
        calaSaBoadella:
          "Halfwilde baai met naturistengedeelte. Rotsen en pijnbomen. Moeilijk te voet bereikbaar, boot is de beste optie.",
        playaDeFenals:
          "Stedelijk strand ten zuiden van Lloret de Mar, op enkele minuten varen vanaf Blanes.",
      },
    },
  },
  licenseTypes: {
    none: "Geen vergunning vereist",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Schipper voor Basisnavigatie (PNB)",
    per: "Schipper Pleziervaartuigen (PER)",
    patron_yate: "Jachtschipper",
    capitan_yate: "Jachtkapitein",
  },
  boatFaq: {
    title: "Veelgestelde vragen over {name}",
    q1: "Wat kost het om de {name} te huren?",
    a1Intro: "Pakketten in het laagseizoen (april-juni en september-oktober):",
    a1PackItem: "{hours}u vanaf {price}€",
    a1Empty: "Raadpleeg de actuele prijzen wanneer je je reservering maakt via WhatsApp.",
    q2: "Hoeveel personen passen er in de {name}?",
    a2: "De {name} heeft een capaciteit van {capacity} personen. Ideaal voor {audience}.",
    audienceSmall: "koppels en kleine gezinnen",
    audienceMedium: "gezinnen en vriendengroepen",
    audienceLarge: "grote groepen en feesten",
    q3: "Heb ik een vaarbewijs nodig voor de {name}?",
    a3None:
      "Nee, voor de {name} is geen vaarbewijs vereist. Je moet alleen 18 jaar of ouder zijn. Voordat je uitvaart krijg je een instructie van 15 minuten over de bediening van de boot.",
    a3Captained:
      "Je hebt geen vaarbewijs of ervaring nodig: de {name} vaart altijd met onze professionele schipper. Jij stapt aan boord en geniet van de tocht.",
    a3Licensed:
      "Ja, voor de {name} is {license} vereist. Je moet je geldige vaarbewijs tonen voordat je uitvaart.",
    a3Fallback: "een geldig vaarbewijs",
    q4: "Wat is inbegrepen bij de huur van de {name}?",
    a4Base: "De huur omvat: {items}.",
    a4Empty: "De huur omvat de basisdiensten van de boot.",
    a4FuelIncluded: "Brandstof is inbegrepen.",
    a4FuelNotIncluded: "Brandstof is niet inbegrepen (wordt apart betaald op basis van verbruik).",
    qFuel: "Kan brandstof worden inbegrepen bij de huur van de {name}?",
    aFuel:
      "Ja, maar alleen als dit vóór het afronden van de huur wordt afgesproken: omdat onze schipper een vooraf vastgestelde route vaart, kunnen we het verbruik vooraf vastleggen en je een prijs inclusief brandstof aanbieden. In dat geval ligt de huurprijs hoger dan die van de standaardpakketten. Zonder voorafgaande afspraak wordt brandstof apart betaald op basis van verbruik.",
    q5: "Wat is het annuleringsbeleid?",
    a5: "Gratis datumwijziging tot 7 dagen voor vertrek (op basis van beschikbaarheid). Annuleren wij wegens slecht weer, dan kies je tussen een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Met de afgesloten Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als AEMET de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer voorspelt voor jouw tijdslot, ook als de tocht mogelijk zou zijn. Buiten die gevallen worden bevestigde boekingen met aanbetaling niet in geld terugbetaald.",
  },
  activitySunset: {
    faqItems: [
      {
        question: "Hoe laat moet ik vertrekken voor een boottocht bij zonsondergang?",
        answer:
          "We raden aan om 2 uur voor zonsondergang te vertrekken. Zo heb je tijd om langs de kust te varen, een mooie baai te vinden en je te installeren voor het gouden uur. In de zomer (juni-juli) vertrek je rond 19:00-19:30 uur. In de lente en herfst rond 17:30-18:30 uur. Ons team in de haven geeft je op de dag van vertrek het exacte tijdstip van de zonsondergang door.",
      },
      {
        question: "Heb ik een vaarbewijs nodig voor een tocht bij zonsondergang?",
        answer:
          "Ja: sinds 1 oktober 2026 heb je om zelf te varen minstens de Licencia de Navegación (titulín) nodig (te halen in 1 dag, zonder examen); daarmee vaar je elk van onze motorboten. Heeft niemand van de groep een vaarbewijs, ga dan met schipper mee op de privé-excursie: een professional vaart de boot en jullie kijken alleen naar de zonsondergang.",
      },
      {
        question:
          "Is het veilig om bij zonsondergang op een boot te zijn en terug te keren bij weinig licht?",
        answer:
          "Ja. Al onze boten zijn uitgerust met navigatielichten voor gebruik bij schemering. De haven van Blanes is goed verlicht en gemakkelijk binnen te varen bij het vallen van de avond. We raden aan uiterlijk 30 minuten na zonsondergang terug te keren, wanneer het nog licht genoeg is. Ons team informeert je over de terugroute.",
      },
      {
        question: "Hoeveel kost een boottocht bij zonsondergang?",
        answer:
          "De prijs is per boot, niet per persoon: een tocht van 2 uur met een van onze motorboten met vaarbewijs of met de privé-excursie met schipper deel je met de hele groep. Op de prijzenpagina vind je het tarief van elke boot per seizoen. Brandstof betaal je apart op basis van het verbruik.",
      },
    ],
    sunsetTimes: [
      {
        month: "April",
        time: "20:15 - 20:30",
        suggestion: "Vertrek om 18:30 om volledig te genieten van het gouden uur.",
      },
      {
        month: "Mei",
        time: "20:45 - 21:00",
        suggestion: "Vertrek om 19:00 en beleef de volledige zonsondergang boven de zee.",
      },
      {
        month: "Juni",
        time: "21:15 - 21:30",
        suggestion: "Vertrek om 19:30, dit zijn de langste zonsondergangen van het jaar.",
      },
      {
        month: "Juli",
        time: "21:15 - 21:30",
        suggestion: "Vertrek om 19:30 om optimaal te profiteren van de warme zomeravonden.",
      },
      {
        month: "Augustus",
        time: "20:45 - 21:00",
        suggestion: "Vertrek om 19:00; de dagen worden alweer korter.",
      },
      {
        month: "September",
        time: "20:00 - 20:15",
        suggestion: "Vertrek om 18:15 voor het warme licht van de vroege herfst.",
      },
      {
        month: "Oktober",
        time: "19:00 - 19:15",
        suggestion: "Vertrek om 17:15 voor de eerste herfstavonden.",
      },
    ],
    viewpoints: [
      {
        name: "Uitkijkpunt Cala Sant Francesc",
        description:
          "Anker voor Cala Sant Francesc en zie hoe de zon achter de heuvels van Blanes verdwijnt. De kliffen worden spectaculair beschenen door het gouden licht en het water kleurt van amberkleurig naar roze.",
        distance: "20 minuten vanuit de haven",
      },
      {
        name: "Open zee voor Sa Palomera",
        description:
          "Positioneer de boot met uitzicht op de emblematische rots Sa Palomera van Blanes. Terwijl de zon achter het dorp ondergaat, creëert de rots een dramatisch silhouet tegen de oranje hemel.",
        distance: "10 minuten vanuit de haven",
      },
      {
        name: "Kustlijn tussen Blanes en Lloret",
        description:
          "De kust tussen Blanes en Lloret de Mar biedt onbelemmerd uitzicht op het westen. Geen gebouwen, geen drukte, alleen jij, de zee en een ongelooflijke zonsondergang.",
        distance: "25 minuten vanuit de haven",
      },
    ],
    romanticIdeas: [
      {
        title: "Neem een picknick mee",
        description:
          "Neem kaas, vleeswaren, olijven, brood en een fles cava of wijn mee. Geniet van je aperitief terwijl je dobbert in een baai en de hemel van kleur verandert.",
      },
      {
        title: "Muziek aan boord",
        description:
          "Neem een kleine Bluetooth-speaker mee met een zelfgekozen playlist. Zachte jazz, akoestische gitaar of relaxte elektronische muziek passen perfect bij het gouden uur.",
      },
      {
        title: "Leg het moment vast",
        description:
          "Het licht van het gouden uur (30-60 minuten voor zonsondergang) is het meest flatterend voor foto's. Gebruik de portretmodus van je telefoon voor spectaculaire resultaten.",
      },
      {
        title: "Zwem tijdens het gouden uur",
        description:
          "Neem een duik vlak voor zonsondergang. Het water is aan het eind van de middag op zijn warmst en zwemmen in gouden licht is een onvergetelijke ervaring.",
      },
    ],
    heroTitle: "Boottocht bij Zonsondergang vanuit Blanes",
    heroDescription:
      "Aanschouw de zonsondergang boven de Costa Brava vanaf het dek van je eigen boot. Vertrek uit de haven van Blanes, vaar langs verborgen baaien en geniet van het meest magische licht van de dag boven de Middellandse Zee. Met de titulín op een van onze motorboten of met schipper op de privé-excursie.",
    badgeGoldenHour: "Uitzicht tijdens gouden uur",
    badgeDuration: "2 uur aanbevolen",
    badgeCouples: "Perfect voor koppels",
    whyTitle: "Waarom een boottocht bij zonsondergang vanuit Blanes",
    whyGoldenHourTitle: "Het gouden uur van de Middellandse Zee",
    whyGoldenHourDesc:
      "Er is iets buitengewoons aan het zien van de zonsondergang vanuit zee. Het licht wordt goudkleurig, dan amberkleurig, dan roze. De kliffen van de Costa Brava glanzen alsof ze in brand staan. Het water verandert in een spiegel die alle kleuren van de hemel weerspiegelt. Dit is het soort ervaring dat een vakantie onvergetelijk maakt.",
    whyPrivateTitle: "Jouw eigen privé-ervaring",
    whyPrivateDesc:
      "In tegenstelling tot groepscruises bij zonsondergang is de boot alleen voor jullie. Jullie kiezen waar je ankert, hoe lang je blijft en wat je meeneemt aan boord. Geen gids die jullie opjaagt, geen andere toeristen. Alleen jullie en de Middellandse Zee op haar mooiste moment.",
    whyAffordableTitle: "Met titulín of met schipper",
    whyAffordableDesc:
      "Met de Licencia de Navegación, die je in 1 dag haalt zonder examen, vaar je elk van onze motorboten, tot 7 plaatsen. De prijs is per boot, niet per persoon, dus gedeeld met de groep is het voordelig. Wil je liever niet zelf sturen, dan brengt de privé-excursie met schipper jullie naar de mooiste uitzichten.",
    whyTemperatureTitle: "Perfecte temperatuur bij zonsondergang",
    whyTemperatureDesc:
      "In de late namiddag is de hitte van de dag afgezwakt. De zeebries houdt jullie aangenaam. Het water is op zijn warmst na een dag in de zon. Het is het ideale moment om op het water te zijn, of het nu gaat om zwemmen, dobberen of gewoon kijken hoe de hemel van kleur verandert.",
    viewpointsTitle: "De mooiste zonsondergangsuitzichten vanuit zee",
    sunsetTimesTitle: "Zonsondergangstijden en aanbevolen vertrektijden",
    sunsetTimesTableMonth: "Maand",
    sunsetTimesTableTime: "Tijd van zonsondergang",
    sunsetTimesTableDeparture: "Aanbevolen vertrek",
    sunsetTimesNote:
      "De tijden zijn bij benadering en variëren een paar minuten per week. Ons team in de haven bevestigt de exacte zonsondergangstijd en adviseert het beste vertrekmoment.",
    romanticIdeasTitle: "Ideeën om het speciaal te maken",
    whatToBringTitle: "Wat mee te nemen voor je zonsondergangtocht",
    whatToBringEssentials: "Onmisbaar",
    whatToBringEssentialItems: [
      "Licht jasje of trui (het koelt af na zonsondergang)",
      "Zonnebril (de laagstaande zon kan verblinden)",
      "Telefoon of camera voor foto's",
      "Zwemkleding als jullie willen zwemmen tijdens het gouden uur",
    ],
    whatToBringNice: "Aanbevolen",
    whatToBringNiceItems: [
      "Picknick of hapjes: kaas, vleeswaren, olijven",
      "Wijn, cava of dranken in een koeltas",
      "Bluetooth-speaker voor muziek",
      "Handdoeken als jullie gaan zwemmen",
    ],
    exploreMore: "Ontdek meer ervaringen",
    linkNoLicense: "Boten met vaarbewijs",
    linkSnorkel: "Snorkeluitje",
    linkPrices: "Prijzen en tarieven",
    linkBlanes: "Info haven van Blanes",
    linkRoutes: "Zeeroutes",
    faqTitle: "Veelgestelde vragen",
    ctaTitle: "Reserveer je boottocht bij zonsondergang vanuit Blanes",
    ctaDescription:
      "De meest magische manier om een dag aan de Costa Brava af te sluiten. Vertrek vanuit de haven van Blanes, van april tot oktober, met de titulín of met schipper.",
    ctaWhatsApp: "Reserveren via WhatsApp",
    ctaViewBoats: "Beschikbare boten bekijken",
    breadcrumbHome: "Home",
    breadcrumbSunset: "Boottocht bij zonsondergang",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Kan ik snorkeluitrusting huren bij de boot?",
        answer:
          "Ja. Wij bieden snorkelsets (masker, snorkel en vinnen) aan voor 7,50 € per persoon. De uitrusting wordt opgehaald bij het instappen en ingeleverd aan het einde van de huurperiode. Je mag ook je eigen uitrusting meenemen zonder extra kosten.",
      },
      {
        question: "Wat is de beste tijd om te snorkelen in Blanes?",
        answer:
          "Van juni tot september ligt de watertemperatuur tussen de 22 en 26 graden, ideaal om te snorkelen zonder wetsuit. Het beste zicht is er in juni en september, wanneer het minder druk is en het water rustiger. In juli en augustus is het water warmer maar kan er meer golfslag zijn op winderige dagen.",
      },
      {
        question: "Is snorkelen vanaf de boot veilig zonder ervaring?",
        answer:
          "Absoluut. Voordat je vertrekt geven we een veiligheidsinstructie van 15 minuten waarin we uitleggen hoe je de boot correct afmeert. Alle boten hebben reddingsvesten aan boord. Voor beginners raden we beschutte baaien aan zoals Cala Sant Francesc.",
      },
      {
        question: "Hoeveel baaien kan ik bezoeken tijdens een snorkeltocht?",
        answer:
          "In 2 uur kun je 1-2 baaien bezoeken met voldoende tijd om te snorkelen. In 4 uur kun je een volledige route van 3-4 baaien doen. We raden minimaal 3 uur aan om zonder haast te genieten van het snorkelen en varen.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 minuten vanaf de haven",
        depth: "2-8 meter",
        highlights:
          "Zeegras (Posidonia oceanica), zeebrasems, obladas, zeesterren. Gemengde bodem van zand en rotsen met uitstekend zicht.",
        ideal:
          "Ideaal voor beginners en gezinnen vanwege het kristalheldere water en weinig stroming.",
      },
      {
        name: "Cala Bona",
        distance: "15 minuten vanaf de haven",
        depth: "3-10 meter",
        highlights:
          "Rotsformaties, jonge tandbaars, octopussen, naaktslakken. Onderwater rotswanden met veel zeeleven.",
        ideal: "Perfect voor gevorderd snorkelen. Anker de boot en verken de rotsachtige kust.",
      },
      {
        name: "Cala Treumal",
        distance: "25 minuten vanaf de haven",
        depth: "2-6 meter",
        highlights:
          "Zeegrasvelden, zeepaardje (beschermde soort), scholen van juffertjes en lipvissen.",
        ideal: "De rustigste baai voor ontspannen snorkelen. Turquoise water en weinig bezoekers.",
      },
    ],
    recommendedBoats: [
      {
        name: "Privé-excursie met schipper (tot 6 personen)",
        duration: "2-4 uur aanbevolen",
        price: "Schipper inbegrepen",
        description:
          "Onze schipper brengt jullie naar de baaien met het beste zicht van de dag en ankert zodat jullie direct het water in kunnen springen. Niemand van de groep heeft een vaarbewijs nodig.",
      },
      {
        name: "Boten met vergunning (6-7 personen)",
        duration: "4-6 uur aanbevolen",
        price: "Vanaf 90 €/uur",
        description:
          "Groter bereik om meerdere baaien in één tocht te bezoeken. Ideaal voor groepen die snorkelen willen combineren met varen naar Lloret of Tossa.",
      },
    ],
    depthLabel: "Diepte:",
    heroTitle: "Snorkeluitje per Boot vanuit Blanes",
    heroDescription:
      "Ontdek de zeebodem van de Costa Brava vanaf onze boten in de haven van Blanes. Vaar naar de mooiste baaien, gooi het anker uit en duik in kristalhelder water met een zicht tot 15 meter. Snorkeluitrusting beschikbaar voor 7,50 €/persoon.",
    badgeSpots: "3 snorkelbaaien",
    badgeVisibility: "Zicht 10-15m",
    badgeDuration: "2-4 uur aanbevolen",
    whyTitle: "Waarom snorkelen vanaf een boot",
    whyAccessTitle: "Toegang tot onbereikbare baaien",
    whyAccessDesc:
      "De beste snorkelbaaien aan de Costa Brava zijn niet bereikbaar over de weg of vereisen lange wandelingen. Vanaf de boot kom je er rechtstreeks aan, anker je een paar meter van de kust en spring je het water in. Geen drukte, geen lopen met je uitrusting in de zon.",
    whyBaseTitle: "Je eigen drijvende basis",
    whyBaseDesc:
      "De boot is je referentiepunt in het water. Je kunt handdoeken, eten en drinken aan boord laten. Rust uit tussen de duiken, droog op in de zon op het dek en wissel wanneer je wilt in enkele minuten van baai.",
    whyMultiTitle: "Meerdere spots in één uitje",
    whyMultiDesc:
      "Tijdens een uitje van 3-4 uur kun je 2-3 verschillende baaien bezoeken. Elke baai heeft een ander ecosysteem: posidonia-velden, rotsbodems, verticale wanden. Het is alsof je drie snorkeluitjes in één doet.",
    whyNoExpTitle: "Met titulín of met schipper",
    whyNoExpDesc:
      "Met de titulín, die je in 1 dag haalt zonder examen, vaar je een van onze motorboten, en voor vertrek leggen we je de boot in 15 minuten uit. Heeft niemand van de groep een vaarbewijs, dan brengt de excursie met schipper jullie naar de baaien. Snorkelen is de meest toegankelijke wateractiviteit: je hebt alleen een masker, snorkel en zin om te ontdekken nodig.",
    spotsTitle: "Beste snorkelbaaien bij Blanes",
    equipmentTitle: "Snorkeluitrusting inbegrepen en beschikbaar",
    includedTitle: "Inbegrepen bij elke boot",
    includedItems: [
      "Reddingsvesten voor alle passagiers",
      "Badladder om in en uit het water te komen",
      "Zonnescherm / bimini voor schaduw op het dek",
      "Anker om in de baaien te ankeren",
    ],
    rentalTitle: "Extra huur: 7,50 €/persoon",
    rentalItems: [
      "Kwaliteitssnorkelmasker",
      "Snorkel met anti-overstromingsventiel",
      "Verstelbare zwemvliezen (verschillende maten beschikbaar)",
      "Je kunt ook je eigen uitrusting meenemen",
    ],
    boatsTitle: "Aanbevolen boten om te snorkelen",
    routeTitle: "Aanbevolen snorkelroute (3 uur)",
    routeSteps: [
      {
        title: "Haven van Blanes - Vertrek",
        desc: "Instructie van 15 minuten, ophalen van snorkeluitrusting. Vertrek naar het noorden langs de kust.",
      },
      {
        title: "Cala Bona - Eerste stop (45 min)",
        desc: "Ankeren en snorkelen tussen rotsformaties. Zoek naar octopussen in de spleten en bekijk de scholen rifbaarzen.",
      },
      {
        title: "Cala Sant Francesc - Tweede stop (45 min)",
        desc: "Het kroonjuweel. Posidonia-veld met zeebrasem, bokvis en zeesterren. Kristalhelder water en witte zandbodem.",
      },
      {
        title: "Terugkeer naar de haven van Blanes",
        desc: "Terugvaart met uitzicht op de kust. Inleveren van de snorkeluitrusting in de haven.",
      },
    ],
    exploreTitle: "Ontdek meer activiteiten en diensten",
    linkNoLicense: "Privé-excursie met schipper",
    linkLicensed: "Boten met vaarbewijs",
    linkFamilies: "Boten voor gezinnen",
    linkPrices: "Prijzen en tarieven",
    linkRoutes: "Zeeroutes",
    ctaTitle: "Boek je snorkeluitje vanuit Blanes",
    ctaDescription:
      "Kies je boot, voeg de snorkeluitrusting toe en ontdek de zeebodem van de Costa Brava. Vertrek vanuit de haven van Blanes van april tot oktober.",
    ctaWhatsApp: "Boeken via WhatsApp",
    ctaViewBoats: "Beschikbare boten bekijken",
    faqTitle: "Veelgestelde vragen over snorkelen per boot",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "Vanaf welke leeftijd mogen kinderen mee op de boot?",
        answer:
          "Er is geen minimumleeftijd. Baby's en kinderen van alle leeftijden zijn welkom. Alle minderjarigen moeten tijdens de vaart een goedgekeurd zwemvest dragen. Voor baby's raden we korte tochten van 1-2 uur aan en het kiezen van dagen met rustige zee.",
      },
      {
        question: "Heb ik een vaarbewijs nodig om een gezinsboot te huren?",
        answer:
          "Ja: sinds 1 oktober 2026 eist de wet minstens de Licencia de Navegación (titulín), die je in 1 dag haalt zonder examen, om welke motorboot dan ook te huren. Heeft niemand van het gezin een vaarbewijs, dan is de privé-excursie met schipper de optie: een professional vaart de boot.",
      },
      {
        question: "Wat is inbegrepen bij de huurprijs?",
        answer:
          "De prijs is inclusief verzekering, zwemvesten voor iedereen (ook kindermaten) en de uitleg over de boot voor vertrek. Brandstof betaal je apart op basis van het verbruik, en snorkeluitrusting is extra (7,50 €/persoon).",
      },
      {
        question: "Wat moeten we meenemen voor een boottocht met kinderen?",
        answer:
          "We raden aan om mee te nemen: zonnebrandcrème met hoge beschermingsfactor (waterproof), petten of hoeden, voldoende water, snacks of picknick, handdoeken, zwemkleding en een set droge kleren. Optioneel: waterdichte camera, strandspeelgoed en eigen snorkeluitrusting.",
      },
    ],
    safetyFeatures: [
      {
        title: "Zwemvesten voor kinderen",
        description:
          "Alle boten zijn voorzien van goedgekeurde zwemvesten voor kinderen van alle leeftijden en maten. Minderjarigen zijn verplicht deze tijdens de vaart te dragen.",
      },
      {
        title: "Volledige veiligheidsinstructie",
        description:
          "Voordat u vertrekt, nemen we 15 minuten de tijd om de bediening van de boot, de veilige vaargebieden en de basisregels uit te leggen. We beantwoorden alle vragen voordat u uitvaart.",
      },
      {
        title: "Stabiele en ruime boten",
        description:
          "Onze motorboten hebben een glasvezel romp en zijn stabiel en ruim, voor 6 of 7 personen. Wil je liever niet zelf sturen, dan vaart onze schipper op de privé-excursie.",
      },
      {
        title: "Beschermd vaargebied",
        description:
          "De kust tussen Blanes en Lloret biedt baaien die beschermd zijn tegen golfslag. Wij bevelen rustige baaien aan waar kinderen veilig kunnen zwemmen.",
      },
    ],
    familyRoutes: [
      {
        name: "Korte gezinsroute (2 uur)",
        stops: ["Haven van Blanes", "Cala Sant Francesc", "Terugkeer"],
        description:
          "Ideaal voor gezinnen met jonge kinderen. Korte vaartocht naar een beschermde baai met ondiep en kristalhelder water. Tijd om te zwemmen, rustig te snorkelen en te picknicken aan boord.",
        price: "2 u, met titulín of met schipper",
        tip: "Perfect voor een eerste bootervaring met kinderen. De baai heeft een zandstrand en rustig water.",
      },
      {
        name: "Volledige gezinsroute (4 uur)",
        stops: [
          "Haven van Blanes",
          "Cala Bona",
          "Cala Sant Francesc",
          "Strand van Fenals",
          "Terugkeer",
        ],
        description:
          "De complete beleving voor gezinnen. Drie stops met voldoende tijd om elke baai te verkennen. Combineert zwemmen, snorkelen, picknicken en spectaculaire uitzichten op de kust.",
        price: "4 u, met titulín of met schipper",
        tip: "Aanbevolen voor kinderen vanaf 4 jaar. Neem eten, water, zonnebrand en petjes mee.",
      },
    ],
    heroTitle: "Boot Huren voor Gezinnen aan de Costa Brava",
    heroDescription:
      "Een veilig en leuk avontuur voor het hele gezin. Motorboten met vaarbewijs vanuit de haven van Blanes, die je vaart met de titulín, of een privé-excursie met schipper, met kinderzwemvesten en beschermde baaien perfect voor kinderen.",
    badgeNoLicense: "Titulín of schipper",
    badgeKidsVests: "Kinderzwemvesten inbegrepen",
    badgeFuel: "Rustige baaien voor kinderen",
    whyTitle: "Waarom het perfect is voor gezinnen",
    whyMemoriesTitle: "Een ervaring die ze altijd zullen herinneren",
    whyMemoriesDesc:
      "Een boot huren als gezin is veel meer dan een uitstapje op zee. Het is samen verborgen baaien ontdekken, vissen onder water zien, picknicken terwijl je dobbert op turkoois water en herinneringen creëren die de kinderen nog jarenlang zullen vertellen. Aan de Costa Brava biedt de kust tussen Blanes en Lloret het perfecte decor.",
    whyNoStressTitle: "Geen stress, geen gedoe",
    whyNoStressDesc:
      "Met de titulín, die je in 1 dag haalt zonder examen, sta je zelf aan het roer, en voor vertrek leggen we je de boot in 15 minuten uit. Wil je helemaal ontspannen, dan vaart onze schipper op de privé-excursie. Je hoeft alleen te komen met zin om plezier te hebben.",
    whyCalmCovesTitle: "Rustige baaien voor kinderen",
    whyCalmCovesDesc:
      "We bevelen beschermde baaien aan met ondiep water en zonder golfslag. Cala Sant Francesc heeft een zandbodem die ideaal is voor kinderen om veilig te zwemmen. Cala Bona biedt kristalhelder water perfect voor eerste snorkelervaringen.",
    whyFlexTitle: "Volledige flexibiliteit",
    whyFlexDesc:
      "Jij bepaalt het tempo. Als de kinderen langer in een baai willen blijven, geen probleem. Als iemand moe wordt, keren we terug. Geen vaste tijdschema's, geen verplichte routes. Het is jullie boot, jullie plan, jullie dag op zee.",
    safetyTitle: "Veiligheid voor het hele gezin",
    routesTitle: "Aanbevolen routes voor gezinnen",
    stopsLabel: "Stops:",
    tipLabel: "Tip:",
    whatToBringTitle: "Wat mee te nemen voor een dag op zee met kinderen",
    essentialTitle: "Onmisbaar",
    essentialItems: [
      "Waterproof zonnebrand SPF 50+",
      "Voldoende water (minimaal 1L per persoon)",
      "Petten of hoeden voor de zon",
      "Handdoeken",
    ],
    recommendedTitle: "Aanbevolen",
    recommendedItems: [
      "Snacks of een voorbereide picknick",
      "UV-shirts voor kinderen",
      "Zonnebril met nekkoord",
      "Droge kleren voor de terugkeer",
    ],
    optionalTitle: "Optioneel",
    optionalItems: [
      "Waterdichte camera of telefoonhoes",
      "Eigen snorkeluitrusting",
      "Kleine koelbox met ijs",
      "Opblaasbaar strandspeelgoed",
    ],
    exploreTitle: "Ontdek meer over onze diensten",
    linkNoLicense: "Boten met vaarbewijs",
    linkSnorkel: "Snorkeluitje",
    linkPrices: "Prijzen en tarieven",
    linkBlanes: "Haven van Blanes",
    linkRoutes: "Zeeroutes",
    ctaTitle: "Reserveer een boot voor het hele gezin",
    ctaDescription:
      "Stabiele en ruime boten, met de titulín of met schipper. Het perfecte plan voor een dag op zee als gezin aan de Costa Brava. Vertrek vanuit de haven van Blanes van april tot oktober.",
    ctaWhatsApp: "Reserveren via WhatsApp",
    ctaViewBoats: "Boten met vaarbewijs bekijken",
    faqTitle: "Veelgestelde vragen over boten voor gezinnen",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Is er visuitrusting inbegrepen bij de boten?",
        answer:
          "Nee. Je moet je eigen visuitrusting meenemen (hengels, molens, kunstaas, aas). Onze boten bieden het vaarplatform, maar vismateriaal is niet inbegrepen. In Blanes zijn er nautische winkels bij de haven waar je vers aas en basismateriaal kunt kopen.",
      },
      {
        question: "Heb ik een visvergunning nodig om vanaf de boot te vissen?",
        answer:
          "Ja. Voor recreatief zeevissen heb je de recreatieve zeevisvergunning van de Generalitat de Catalunya nodig. Je kunt deze online verkrijgen via gencat.cat voor ongeveer 14 € (geldig 2 jaar). Dit is iets anders dan een vaarbewijs: de visvergunning is voor het vissen, het vaarbewijs voor het besturen van de boot.",
      },
      {
        question: "Welke boot heb ik nodig om op zee te vissen?",
        answer:
          "Om te vissen gebruiken we onze boten met vaarbewijs, die je vaart met de Licencia de Navegación (titulín) of een hoger vaarbewijs. Ze zijn geschikt voor bodemvissen in nabijgelegen baaien (zeebaarzen, dorades) en, binnen wat je vaarbewijs toestaat, om naar opener water te gaan (seriola's, trolling). Neem via WhatsApp contact met ons op en we adviseren je op basis van je ervaring.",
      },
      {
        question: "Wat zijn de visregels aan de Costa Brava?",
        answer:
          "Recreatief vissen in Catalunya kent vangstlimieten: maximaal 5 kg per persoon per dag (behalve als één exemplaar dit gewicht overschrijdt). Er gelden minimummaten per vissoort (zeebaarzen 36 cm, dorade 20 cm). Vissen is verboden in zeereservaten en in zwemzones. Sommige technieken zoals onderwatervissen vereisen een specifieke vergunning.",
      },
    ],
    fishSpecies: [
      {
        name: "Zeebaars (Dicentrarchus labrax)",
        season: "Het hele jaar, het beste in herfst en winter",
        where: "Rotsachtige zones dicht bij de kust, riviermondingen",
        technique: "Spinning met kunstaas, trolling",
      },
      {
        name: "Goudbrasem (Sparus aurata)",
        season: "Lente en zomer",
        where: "Zand- en zeegrasbodem, dicht bij de kust",
        technique: "Bodemvissen met natuurlijk aas (pier, garnaal)",
      },
      {
        name: "Geelstaartmakreel (Seriola dumerili)",
        season: "Juni tot oktober",
        where: "Open water, 2-5 mijl uit de kust",
        technique: "Jigging, trolling met grote kunstaas",
      },
      {
        name: "Tandbaars (Dentex dentex)",
        season: "Lente en herfst",
        where: "Rotsbodem tussen 20-60 m diepte",
        technique: "Bodemvissen, licht jigging",
      },
      {
        name: "Inktvis (Loligo vulgaris)",
        season: "Herfst en winter (september-februari)",
        where: "Zandbodem, nabij zeegrasvelden",
        technique: "Vissen met inktvisjigs",
      },
    ],
    recommendedBoats: [
      {
        type: "Boten met vergunning",
        capacity: "6-7 personen",
        autonomy: "Groter bereik en actieradius",
        price: "Vanaf 90 €/uur (brandstof niet inbegrepen)",
        advantages: [
          "Toegang tot verder gelegen visgebieden (5+ mijl)",
          "Meer vermogen voor trolling en jigging",
          "Ruime plek voor visuitrusting",
          "Geschikt om bij ruwere zee uit te varen",
        ],
        recommendation: "Aanbevolen voor ervaren vissers die op open water willen vissen.",
      },
    ],
    fishingSpots: [
      {
        name: "Rotsen van Sa Palomera",
        distance: "10 minuten vanaf de haven",
        target: "Zeebaars, zeebrasem, geep",
        description:
          "De rotsformaties voor Sa Palomera zijn een klassieker voor spinning langs de kust. Bodem van 5-15 meter met veel leven.",
      },
      {
        name: "Gebied Cala Bona - Cala Sant Francesc",
        distance: "15-20 minuten vanaf de haven",
        target: "Goudbrasem, tandbaars, octopus",
        description:
          "Gemengde rots- en zandbodem tussen 10-25 meter. Uitstekend voor bodemvissen met natuurlijk aas.",
      },
      {
        name: "Open water voor Blanes",
        distance: "30-45 minuten vanaf de haven",
        target: "Geelstaartmakreel, bonito, goudmakreel",
        description:
          "Op 3-5 mijl uit de kust, dieptes van 40-80 meter. Alleen toegankelijk met boten met vergunning. Jigging en trolling.",
      },
    ],
    heroTitle: "Vissen vanuit een Boot in Blanes - Costa Brava",
    heroDescription:
      "Huur een boot in de haven van Blanes en ga vissen in de wateren van de Costa Brava. Zeebaarzen, goudbrasems, geelstaartmakrelen en meer. Boten met vaarbewijs die je vaart met de titulín of een hoger vaarbewijs. Breng je uitrusting mee en wij leveren de boot.",
    badgeSpecies: "5+ doelsoorten",
    badgeLicense: "Met titulín of hoger",
    badgeDuration: "4-6 uur aanbevolen",
    whyTitle: "Waarom vissen vanuit Blanes",
    whyLocationTitle: "Strategische ligging",
    whyLocationDesc:
      "Blanes ligt op het punt waar de kustlijn van karakter verandert: in het zuiden de zandstranden van de Maresme, in het noorden de rotsachtige kust van de Costa Brava. Deze overgang creëert een uitzonderlijke diversiteit aan mariene habitats voor de visserij: zandbodem, zeegraspercelen, rotsformaties en open water, alles bereikbaar in minder dan 30 minuten varen.",
    whyPortTitle: "Comfortabele en goed uitgeruste haven",
    whyPortDesc:
      "De haven van Blanes heeft gratis parkeren, een nautisch tankstation en winkels voor vers aas. Je vertrekt vanuit de haven en binnen 10 minuten ben je al in productieve visgebieden. Bij terugkomst kun je je vangst schoonmaken en eten in de havenrestaurants.",
    whyVarietyTitle: "Verscheidenheid aan soorten",
    whyVarietyDesc:
      "De wateren voor Blanes herbergen een grote verscheidenheid aan soorten. Dicht bij de kust vind je zeebaarzen, goudbrasems, zeebrasems en geepvissen. Iets verder in open water kom je geelstaartmakrelen, bonito en tandbaarzen tegen. In herfst en winter is het inktvisvissen met jigs uitstekend.",
    whySeasonTitle: "Verlengd seizoen",
    whySeasonDesc:
      "Hoewel het verhuurseizoen van april tot oktober loopt, heeft elke maand zijn eigen visserijkansen. Lente voor goudbrasems, zomer voor geelstaartmakrelen, herfst voor inktvissen en tandbaarzen. Er is altijd wel iets te vangen in Blanes.",
    speciesTitle: "Soorten die je kunt vangen in Blanes",
    seasonLabel: "Seizoen:",
    whereLabel: "Waar:",
    techniqueLabel: "Techniek:",
    boatsTitle: "Aanbevolen boten voor vissen",
    spotsTitle: "Visgebieden vanuit Blanes",
    targetLabel: "Doel:",
    regulationsTitle: "Regelgeving en visserijwetgeving",
    licenseTitle: "Verplichte visvergunning",
    licenseDesc:
      "Om op zee te vissen vanuit een boot heb je de recreatieve zeevisvergunning van de Generalitat de Catalunya nodig. Je kunt die online verkrijgen via gencat.cat voor ongeveer 14 € met een geldigheidsduur van 2 jaar.",
    catchLimitsTitle: "Vangstlimieten",
    catchLimitsItems: [
      "Maximaal 5 kg per persoon per dag",
      "Als één exemplaar meer dan 5 kg weegt, telt dit als quotum",
      "Maximaal 2 hengels per persoon",
    ],
    minSizesTitle: "Belangrijkste minimummaten",
    minSizesItems: [
      "Zeebaars: 36 cm",
      "Goudbrasem: 20 cm",
      "Tandbaars: 35 cm",
      "Geelstaartmakreel: 40 cm",
    ],
    prohibitedTitle: "Verboden zones",
    prohibitedDesc:
      "Het is verboden te vissen in gemarkeerde zwemzones, zeereservaten en binnen havens. Respecteer altijd de boeienlijnen en beschermde gebieden.",
    equipmentTitle: "Visuitrusting: breng de jouwe mee",
    whatToBringTitle: "Wat mee te nemen",
    whatToBringItems: [
      "Hengels en molens (spinning, jigging of bodemvissen)",
      "Kunstaas, lood en haken",
      "Vers aas (verkrijgbaar in winkels bij de haven)",
      "Koelbox met ijs voor de vangst",
      "Visserstang en mes",
    ],
    whereBaitTitle: "Waar aas kopen in Blanes",
    whereBaitDesc:
      "Nabij de haven van Blanes zijn er verschillende nautische winkels waar je vers aas (pier, koreaanse pier, garnaal) en basisvismateriaal kunt kopen. We raden aan het aas op de dag van vertrek te kopen voor maximale versheid.",
    recommendationsTitle: "Aanbevelingen",
    recommendationsDesc:
      "Neem zonnebrand mee, voldoende water, een pet en een polariserende zonnebril (helpt vissen in het water te zien). Een shirt met lange mouwen beschermt je tegen de zon tijdens de visuren. Vergeet je visvergunning niet, afgedrukt of op je telefoon.",
    exploreTitle: "Ontdek meer activiteiten en diensten",
    linkLicensed: "Boten met vaarbewijs",
    linkNoLicense: "Wat de titulín is",
    linkSnorkel: "Snorkeluitje",
    linkPrices: "Prijzen en tarieven",
    linkBlanes: "Haven van Blanes",
    ctaTitle: "Reserveer je boot voor vissen in Blanes",
    ctaDescription:
      "Breng je uitrusting, wij leveren de boot. Zeebaarzen, goudbrasems, geelstaartmakrelen en meer wachten op je in de wateren van de Costa Brava. Vertrek vanuit de haven van Blanes.",
    ctaWhatsApp: "Reserveren via WhatsApp",
    ctaViewBoats: "Boten met vaarbewijs bekijken",
    faqTitle: "Veelgestelde vragen over vissen vanuit een boot",
  },
  faqPage: {
    schemaName: "Veelgestelde Vragen - Bootverhuur in Blanes",
    schemaDescription: "Krijg antwoord op al je vragen over bootverhuur in Blanes, Costa Brava",
    whatsappGenericMessage: "Hallo, ik heb een vraag over bootverhuur. Kunnen jullie me helpen?",
    contactTitle: "Meer Vragen?",
    contactDesc:
      "Als je het antwoord dat je zocht niet hebt gevonden, staan we voor je klaar. Ons team reageert snel en helpt je graag met al je vragen.",
    contactWhatsApp: "Vraag via WhatsApp",
    contactBooking: "Direct Reserveren",
    searchPlaceholder: "Zoek: borg, huisdieren…",
    searchCount: "{n} antwoorden",
    searchCountOne: "1 antwoord",
    searchEmpty: "We hebben “{q}” niet gevonden. Vraag het ons, we antwoorden via WhatsApp.",
    searchClear: "Zoekopdracht wissen",
    categories: {
      all: "Alle",
      reservas: "Reserveringen en Prijzen",
      comparativas: "Vergelijkingen en Aanbevelingen",
      licencias: "Vaarbewijzen en Vereisten",
      incluye: "Wat is Inbegrepen",
      navegacion: "Navigatie en Veiligheid",
      practica: "Praktische Informatie",
      temporada: "Seizoen",
    },
    items: {
      precios: {
        question: "Wat zijn de huurprijzen?",
        answer:
          "Onze prijzen variëren per boot en duur. Boten met vaarbewijs vanaf {licBaja2h}€ exclusief brandstof (2u, 4u, 8u). Privé-excursie met schipper vanaf {excursionBaja2h}€ voor 2 uur.",
      },
      reserva: {
        question: "Hoe kan ik een reservering maken?",
        answer:
          "Reserveren is heel eenvoudig: 1) Kies je favoriete boot, 2) Selecteer datum, tijd en duur, 3) Vul je gegevens en extra's in, 4) Verstuur je aanvraag, 5) We bevestigen de beschikbaarheid via WhatsApp en de betaling regel je rechtstreeks met ons (geen online betalingen).",
      },
      pago: {
        question: "Welke betaalmethoden accepteren jullie?",
        answer:
          "We accepteren credit-/debetkaart (Visa, Mastercard), bankoverschrijving, contant (alleen in de haven, vóór vertrek) en Bizum (voor Spaanse klanten). Er is een aanbetaling van 50€ vereist om de reservering te bevestigen.",
      },
      cancelacion: {
        question: "Wat is het annuleringsbeleid?",
        answer:
          "Gratis datumwijziging tot 7 dagen voor vertrek (op basis van beschikbaarheid). Annuleren wij wegens slecht weer, dan kies je tussen een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Met de afgesloten Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als AEMET de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer voorspelt voor jouw tijdslot, ook als de tocht mogelijk zou zijn. Buiten die gevallen worden bevestigde boekingen met aanbetaling niet in geld terugbetaald.",
      },
      sinLicencia: {
        question: "Kan ik een boot huren zonder vaarbewijs?",
        answer:
          "Sinds 1 oktober 2026 niet meer: RD 1188/2025 eist een vaarbewijs voor het huren van elke motorboot, en we hebben onze boten zonder vaarbewijs uit de verhuur gehaald. De Licencia de Navegación (titulín) volstaat (te halen in 1 dag, zonder examen). Zonder vaarbewijs kun je met schipper mee op de privé-excursie.",
      },
      normativa2026: {
        question: "Klopt het dat het huren van boten zonder vaarbewijs in 2026 stopt?",
        answer:
          "Ja, de wet is veranderd: Koninklijk Besluit 1188/2025 eist sinds 1 oktober 2026 een vaarbewijs voor het huren van elke motorboot, en sinds die datum verhuren we geen boten zonder vaarbewijs meer. De Licencia de Navegación (titulín) volstaat (te halen in 1 dag, zonder examen), net als elk hoger of gelijkwaardig buitenlands vaarbewijs. De excursie met schipper verandert niet: daar vaart een professional de boot.",
      },
      titulin: {
        question: "Wat is de titulín en hoe haal ik hem?",
        answer:
          "De titulín is de Licencia de Navegación: het snelste vaarbewijs van Spanje. Je haalt hem in één dag met 2 uur theorie en 4 uur praktijk bij een erkende watersportschool, zonder examen, en hij verloopt nooit. Hij staat boten tot 6 meter toe, overdag en tot 2 mijl van een schuilplaats: in onze vloot dekt hij de Mingolla Brava 19, de Trimarchi 57S en de Pacific Craft 625.",
      },
      licenciasAceptadas: {
        question: "Welke vaarbewijzen accepteren jullie voor grote boten?",
        answer:
          "Voor boten met vaarbewijs volstaat de Licencia de Navegación (LN), het minimale vaarbewijs: die dekt onze hele vloot. We accepteren ook het PNB (Patrón de Navegación Básica), het PER (Patrón de Embarcaciones de Recreo), Jachtkapitein, gelijkwaardige Europese vaarbewijzen zoals het Nederlands vaarbewijs en erkende internationale vaarbewijzen zoals het ICC. Je moet het originele vaarbewijs tonen op de dag van de huur.",
      },
      edadMinima: {
        question: "Wat is de minimumleeftijd om te huren?",
        answer:
          "De schipper moet minimaal 18 jaar zijn. Passagiers hebben geen leeftijdsbeperking (met verantwoordelijke volwassene). Kinderen jonger dan 12 jaar moeten verplicht een reddingsvest dragen. De schipper moet een geldig identiteitsbewijs of paspoort tonen.",
      },
      experiencia: {
        question: "Heb ik voorafgaande vaarervaring nodig?",
        answer:
          "Voorafgaande ervaring is niet nodig. We bieden een volledige uitleg van de bediening, een kaart van het toegestane gebied, veiligheidstips, direct contact voor noodgevallen en gemakkelijk te besturen boten.",
      },
      queIncluye: {
        question: "Wat is inbegrepen in de prijs?",
        answer:
          "Inbegrepen: uitgeruste boot, reddingsvesten, veiligheidskit, anker en touw, zwemladder, instructies en kaart, basisverzekering en telefonische ondersteuning. Brandstof betaal je apart op basis van het verbruik.",
      },
      combustible: {
        question: "Moet ik brandstof betalen?",
        answer:
          "Bij geen enkele van onze boten is brandstof inbegrepen. De boten met vaarbewijs worden met volle tank overhandigd en na afloop gaat ons team met je mee naar het tankstation om de tank weer te vullen. Bij de privé-excursie met schipper wordt de brandstof apart betaald, tenzij vóór de reservering een vaste prijs is afgesproken.",
      },
      extras: {
        question: "Welke extra's kan ik toevoegen?",
        answer:
          "Beschikbare extra's: Paddleboard (+30€), Snorkelmasker (+5€), Waterbestendige GoPro-camera (+30€) en Professionele schipper (+100€).",
      },
      queLlevar: {
        question: "Wat moet ik meenemen?",
        answer:
          "Essentieel: identiteitsbewijs of paspoort, vaarbewijs (indien van toepassing), zonnebrandcrème, pet/hoed en handdoeken. Aanbevolen: eten en drinken, zonnebril, antislipschoeisel, wisselkleding en camera/mobiel in waterdichte tas.",
      },
      porDondeNavegar: {
        question: "Waar kan ik varen?",
        answer:
          "Toegestaan gebied: noordelijk tot Sant Feliu de Guíxols; zuidelijk onbeperkt. Met de Licencia de Navegación vaar je tot 2 mijl uit de kust. Aanbevolen baaien: Cala Brava, Cala Sant Francesc, Playa de Lloret.",
      },
      seguridad: {
        question: "Welke veiligheidsmaatregelen hebben jullie?",
        answer:
          "Goedgekeurde reddingsvesten voor iedereen, wettelijk verplichte veiligheidskit, GPS en plotter op grote boten, volledige maritieme markering, 24-uurs noodcontact en dagelijkse bootinspecties.",
      },
      malTiempo: {
        question: "Wat gebeurt er bij slecht weer?",
        answer:
          "Annuleren wij wegens slecht weer, dan kies jij: een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Het criterium is objectief: een officiële AEMET-kustwaarschuwing voor het gebied tijdens jouw huurperiode, aanhoudende wind of windstoten boven 20 knopen, of de beslissing van ons personeel om veiligheidsredenen. Met de Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als de AEMET-verwachting van de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer geeft, ook als wij wel zouden uitvaren.",
      },
      emergencia: {
        question: "Wat moet ik doen bij een noodgeval?",
        answer:
          "Noodprocedure: 1) Blijf kalm, 2) Bel ons direct op +34 611 500 372, 3) We kunnen je locatie bepalen dankzij de GPS die in onze boten is geïnstalleerd. Noodnummers worden vermeld tijdens de instructie.",
      },
      horarios: {
        question: "Wat zijn de beschikbare tijden?",
        answer:
          "Verhuurtijden: Late ochtend (09:00 - 13:00), Middag (14:00 - 18:00), Hele dag (09:00 - 17:00), Zonsondergang (18:00 - 21:00). Tijden kunnen variëren per seizoen en beschikbaarheid.",
      },
      llegadaPuerto: {
        question: "Wanneer moet ik bij de haven zijn?",
        answer:
          "We raden aan om 30 minuten voor vertrektijd te komen voor check-in en verificatie van documenten, volledige veiligheidsinstructie, uitleg over de bediening, overhandiging van materiaal en kaart, en om laatste vragen te beantwoorden.",
      },
      parking: {
        question: "Is er parkeergelegenheid beschikbaar?",
        answer:
          "Parkeermogelijkheden: Parkeerterrein Haven 10€/huurperiode (in de haven en voor de boot), Blauwe zone 1,5€/uur (10 min lopen), Gratis parkeren (20/30 min lopen). In het hoogseizoen raden we aan om een plek te reserveren.",
      },
      equipaje: {
        question: "Kan ik bagage achterlaten in de haven?",
        answer:
          "Mogelijkheden voor bagage: op de boot (beperkte maar veilige ruimte), kluisjes in de haven (5€/dag per koffer), hotel/appartement (we raden aan grote bagage daar te laten). Neem geen waardevolle spullen mee.",
      },
      temporada: {
        question: "Wanneer is het seizoen geopend?",
        answer:
          "Hoogseizoen: Juni - September. Middenseizoen: April-Mei en Oktober. Gesloten: November - Maart. De beste periode is mei-juni en september (minder druk, goed weer).",
      },
      disponibilidad: {
        question: "Hoe kan ik de beschikbaarheid raadplegen?",
        answer:
          "Je kunt de beschikbaarheid raadplegen via onze website (realtime kalender), WhatsApp (directe reactie), telefoon (rechtstreeks bellen) of e-mail (gedetailleerde vragen).",
      },
      antelacion: {
        question: "Hoe ver van tevoren moet ik reserveren?",
        answer:
          "Aanbevelingen: Hoogseizoen minimaal 1-2 weken, weekenden 3-5 dagen, doordeweeks reserveren op de dag zelf mogelijk, grote groepen zo vroeg mogelijk. In juli-augustus minimaal 2 weken van tevoren reserveren.",
      },
      comidaBebida: {
        question: "Kan ik eten en drinken meenemen aan boord?",
        answer:
          "Natuurlijk! Je mag je eigen eten, drinken en snacks meenemen. We hebben een koelbox aan boord. We vragen alleen om geen glas te gebruiken voor de veiligheid.",
      },
      fianza: {
        question: "Wat is de borg en wanneer krijg ik die terug?",
        answer:
          "De borg is een waarborg (200-500€ afhankelijk van de boot) die je in de haven betaalt voor vertrek en volledig wordt terugbetaald bij terugkomst als de boot in goede staat is.",
      },
      equipoSeguridad: {
        question: "Welke veiligheidsuitrusting zit er op de boot?",
        answer:
          "Al onze boten zijn uitgerust met reddingsvesten voor alle passagiers, EHBO-kit, brandblusser, anker en markeringkit volgens de regelgeving.",
      },
      descuentos: {
        question: "Zijn er kortingen voor groepen of vroegboekingen?",
        answer:
          "De prijs die je ziet is de eindprijs: we werken niet met kortingscodes. Hele dagen zijn per uur voordeliger dan halve dagen, en voor grote groepen maken we een offerte via WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "Hoe ver kan ik varen vanaf Blanes?",
        answer:
          "Naar het noorden tot Sant Feliu de Guíxols, naar het zuiden zonder limiet. We raden de baaien Sa Forcanera, Cala Bona en Cala Sant Francesc aan.",
      },
      mascotas: {
        question: "Kan ik huisdieren meenemen aan boord?",
        answer:
          "Ja, huisdieren zijn welkom op onze boten. We raden aan om vers water en een handdoek mee te nemen voor je huisdier. Het dier moet indien beschikbaar een reddingsvest dragen.",
      },
      pesca: {
        question: "Kan ik vissen vanaf de boot?",
        answer:
          "Ja, je kunt vissen vanaf onze boten. Je hebt wel je eigen sportvisvergunning nodig. We leveren geen visuitrusting, maar je mag je eigen spullen meenemen.",
      },
      diferenciaLicencia: {
        question: "Wat is het verschil tussen boten zonder en met vaarbewijs?",
        answer:
          "Tot 30 september 2026 verhuurden we boten zonder vaarbewijs tot 15 pk en voor 4-5 personen. Sinds 1 oktober 2026 eist de wet een vaarbewijs om te huren, dus verhuren we onze motorboten met vaarbewijs: motoren van 80-115 pk, tot 7 personen en genoeg bereik om Tossa de Mar te halen, vanaf {licBaja2h}€ (brandstof niet inbegrepen). De Licencia de Navegación volstaat (te halen in 1 dag, zonder examen).",
      },
      precioBlanesVsLloret: {
        question: "Is het goedkoper om een boot te huren in Blanes of in Lloret de Mar?",
        answer:
          "We werken vanuit de haven van Blanes met onze eigen vloot: motorboten met vaarbewijs vanaf {licBaja2h}€ voor 2 uur in het laagseizoen en een privé-excursie met schipper. Omdat we niet afhankelijk zijn van tussenpersonen, bieden we competitievere prijzen dan andere plaatsen zoals Lloret de Mar of Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "Welke boot raden jullie aan voor een grote groep?",
        answer:
          "Voor grote groepen raden we de Pacific Craft 625 aan (maximaal 7 personen, met vaarbewijs) of onze Privé-excursie met schipper (maximaal 6 personen, geen vaarbewijs nodig). De excursie met schipper is ideaal als niemand in de groep een vaarbewijs heeft, want die omvat een professionele kapitein die jullie naar de mooiste baaien brengt.",
      },
      precioCostaBrava: {
        question: "Hoeveel kost het om een boot te huren aan de Costa Brava?",
        answer:
          "Aan de Costa Brava huur je in Blanes een motorboot met vaarbewijs vanaf {licBaja2h}€ voor 2 uur (brandstof apart), met de Licencia de Navegación of een hoger vaarbewijs. Zonder vaarbewijs kost de privé-excursie met schipper vanaf {excursionBaja2h}€. De prijzen variëren naar gelang van de duur, het type boot en het seizoen. Juli en augustus zijn hoogseizoen met hogere prijzen; juni en september bieden de beste prijs-kwaliteitverhouding.",
      },
      tossaBarco: {
        question: "Kan je per boot van Blanes naar Tossa de Mar?",
        answer:
          "Ja, Tossa de Mar ligt op 30-45 minuten varen vanaf Blanes met een van onze motorboten met vaarbewijs, of met onze privé-excursie met schipper. De kustroute van Blanes naar Tossa is spectaculair, met ongerepte baaien en kliffen.",
      },
      excursionPatron: {
        question: "Hoeveel kost een bootexcursie met schipper?",
        answer:
          "Onze privé-excursies met professionele schipper beginnen vanaf {excursionBaja2h}€ voor 2 uur voor maximaal 6 personen. De schipper brengt jullie naar de mooiste baaien, verzorgt alle navigatie en je hebt geen vaarbewijs nodig. Het is de perfecte optie voor gezinnen of groepen die willen genieten zonder zorgen.",
      },
      seguroSinExperiencia: {
        question: "Is het veilig om een boot te huren zonder ervaring?",
        answer:
          "Absoluut veilig. Voor je uitvaart geeft ons team een instructie van 15 minuten waarin de bediening van de boot, de vaarregels en het toegestane gebied worden uitgelegd. Wie vaart heeft minstens de Licencia de Navegación, met praktijk inbegrepen, en het gebied rond Blanes heeft kalm en beschut water. Wil je liever niet zelf sturen, dan ga je mee met schipper.",
      },
      barcoVsExcursion: {
        question: "Wat is beter, een boot huren of een excursie met schipper?",
        answer:
          "Dat hangt af van wat je zoekt. Een motorboot met vaarbewijs huren (vanaf {licBaja2h}€ voor 2 uur, met de titulín) geeft je volledige vrijheid om in je eigen tempo te varen en op eigen gelegenheid te verkennen. De excursie met schipper (vanaf {excursionBaja2h}€/2u) is ideaal als je volledig wilt ontspannen, geen vaarbewijs hebt of naar verder gelegen baaien zoals Tossa de Mar wilt.",
      },
      mejorEpoca: {
        question: "Wat is de beste tijd om een boot te huren in Blanes?",
        answer:
          "September is de topmaand: de zeetemperatuur is op zijn warmst (24-25°C), de prijzen zijn middenseizoen, er zijn minder toeristen en de weersomstandigheden zijn uitstekend. Juni en de eerste helft van juli zijn ook zeer goede opties.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    backToBlog: "Terug naar Blog",
    relatedArticles: "Gerelateerde Artikelen",
    readMore: "Lees meer",
    notFoundTitle: "Artikel niet gevonden",
    notFoundDescription: "Het artikel dat je zoekt bestaat niet of is verwijderd.",
    shareArticle: "Deel dit artikel",
    copyLink: "Link kopiëren",
    linkCopied: "Gekopieerd!",
    share: "Delen",
    minRead: "min leestijd",
    previousArticle: "Vorig artikel",
    nextArticle: "Volgend artikel",
    newsletterTitle: "Gratis gids voor geheime baaien",
    newsletterSubtitle: "Ontvang onze gids met de beste baaien die alleen per boot bereikbaar zijn",
    newsletterPlaceholder: "Uw e-mail",
    newsletterButton: "Versturen",
    newsletterSuccess: "Gids verzonden! Controleer uw e-mail.",
    newsletterError: "Fout bij het verzenden. Probeer het opnieuw.",
    tableOfContents: "Inhoudsopgave",
    ctaTitle: "Klaar voor je avontuur?",
    ctaSubtitle: "Huur een motorboot met de titulín of ga mee met schipper vanuit de haven van Blanes",
    ctaBookNow: "Nu boeken",
    ctaWhatsApp: "Vraag via WhatsApp",
    relatedDestinationsTitle: "Gerelateerde bestemmingen",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Thuishaven. Motorboten met vaarbewijs en excursie met schipper.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Baaien en stranden op 25 min varen vanaf Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Middeleeuwse Vila Vella en de mooiste baaien van de Costa Brava.",
  },
  legalPages: {
    legalDisclaimer:
      "Deze tekst is beschikbaar in meerdere talen. In geval van discrepantie of dubbelzinnigheid in de vertaling prevaleert de Spaanse versie (castellano) voor alle juridische doeleinden.",
    privacy: {
      heroTitle: "Privacybeleid",
      lastUpdated: "Laatste update: december 2026",
      sections: [
        {
          title: "1. Verwerkingsverantwoordelijke",
          body: "Identiteit: DAMAR COSTA BRAVA S.L. (merknaam Costa Brava Rent a Boat)\nFiscaal nummer (CIF): B22566327\nAdres: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spanje\nTelefoon: +34 611 500 372\nContact-e-mail: info@costabravarentaboat.com",
        },
        {
          title: "2. Persoonsgegevens die we verzamelen",
          body: "Gegevens die u ons verstrekt:\n- Reservering of aanvraag: voor- en achternaam, telefoonnummer, e-mailadres, taal, datum en tijd, boot, aantal personen en extra's.\n- Als u een boot aanvraagt via uw account bij Escola Nàutica Blanes, dat tot hetzelfde bedrijf behoort, ontvangen wij van daaruit dezelfde gegevens, het vaarbewijs dat u opgeeft en uw kortingscode.\n- Webshop en cadeaubonnen: naam, e-mailadres, telefoonnummer en, als u kiest voor thuisbezorging, het afleveradres. De kaartgegevens worden rechtstreeks door Stripe verwerkt; wij zien of bewaren ze niet.\n- Gratis gids en nieuwsbrief: uw e-mailadres en taal.\n- Bij uw boekingsaanvraag slaan we de herkomst van het bezoek op (de campagne of website die u naar ons heeft gebracht).\n- In de haven, bij het ondertekenen van het contract: identiteitsbewijs en vaarbewijs van de schipper.\n\nGegevens die tijdens het surfen worden verzameld:\n- Technische en voorkeurscookies (taal, uw cookiekeuze).\n- Alleen als u de cookies accepteert: navigatiegegevens (IP-adres, browser, bezochte pagina's) en cookie-identificatoren van Google Analytics, Google Ads en Meta.\n\nWe verzamelen geen gegevens uit bijzondere categorieën (gezondheid, raciale afkomst, politieke opvattingen, enz.) noch gegevens van minderjarigen onder de 14 jaar.",
        },
        {
          title: "3. Doel van de verwerking en rechtsgrondslag",
          body: "We verwerken uw gegevens voor de volgende doeleinden en rechtsgronden (AVG):\n\n- Beheer en bevestiging van bootverhuurreserveringen: Art. 6.1.b, uitvoering van een overeenkomst of precontractuele maatregelen op uw verzoek\n- Verzenden van herinneringen en communicatie met betrekking tot de reservering: Art. 6.1.b, uitvoering van een overeenkomst\n- Verkoop en levering van producten uit de webshop en van cadeaubonnen: Art. 6.1.b, uitvoering van een overeenkomst\n- Klantenservice en afhandeling van incidenten: Art. 6.1.b en 6.1.f, uitvoering van overeenkomst / gerechtvaardigd belang\n- Verzenden van de gratis gids en af en toe e-mails met nieuws en aanbiedingen: Art. 6.1.a, toestemming bij uw inschrijving (u kunt zich via elke e-mail afmelden)\n- Statistische analyse van webverkeer (Google Analytics): Art. 6.1.a, toestemming (cookiebanner)\n- Meten van de effectiviteit van onze advertenties (Google Ads en Meta): Art. 6.1.a, toestemming (cookiebanner). Alleen als u die heeft gegeven, delen we bij het versturen van een boekingsaanvraag uw met hash versleutelde (SHA-256) e-mailadres en telefoonnummer, uw IP-adres en uw browser met Meta, om te weten welke advertentie de aanvraag heeft opgeleverd\n- Naleving van wettelijke en fiscale verplichtingen: Art. 6.1.c, wettelijke verplichting\n\nWe nemen geen geautomatiseerde beslissingen met rechtsgevolgen voor u en stellen geen profielen op aan de hand van uw reserveringsgegevens.\n\nActie ADIOSPEDRO: als je je registreert op de actiepagina verwerken we je naam, e-mail, mobiele nummer en Instagram-naam om je code aan te maken, de actie uit te voeren en te controleren of de gegevens echt zijn wanneer je de korting inwisselt (art. 6.1.b). Als je het bijbehorende vakje aanvinkt, ook om je nieuws en aanbiedingen te sturen (art. 6.1.a). Als je nieuws accepteert, worden de e-mails verzonden via Resend (VS), een verwerker. Bewaartermijn: tot 12 maanden nadat de actie eindigt; nieuws tot je je afmeldt.",
        },
        {
          title: "4. Bewaartermijnen",
          body: "- Reserveringsgegevens, bestellingen in de webshop en cadeaubonnen: 5 jaar vanaf de datum van de dienstverlening of de aankoop (RD 1619/2012, Ley 58/2003 General Tributaria).\n- Communicatie via WhatsApp/e-mail: 1 jaar vanaf de laatste communicatie, tenzij er een lopende klacht is.\n- Nieuwsbrief: totdat u zich afmeldt.\n- Webanalysegegevens (Google Analytics): 14 maanden.\n- Cookies: de termijn van elke cookie staat in het Cookiebeleid.",
        },
        {
          title: "5. Ontvangers en internationale doorgifte",
          body: "Om de dienst te verlenen, worden uw gegevens namens ons verwerkt door de volgende leveranciers (verwerkers):\n\n- Neon Inc. (VS): database waarin reserveringen, bestellingen en inschrijvingen worden opgeslagen. Doorgifte op basis van de Standaard Contractuele Clausules van de Europese Commissie.\n- Hetzner Online GmbH (Duitsland): hosting van de webserver, in datacenters in de EU.\n- Resend (Resend, Inc., VS): verzending van bevestigingsmails, herinneringen en de nieuwsbrief. Doorgifte op basis van de Standaard Contractuele Clausules van de Europese Commissie.\n- Twilio Inc. (VS): interne WhatsApp-meldingen aan het team wanneer er een reservering binnenkomt. Doorgifte op basis van het EU-VS Data Privacy Framework en de Standaard Contractuele Clausules.\n- Stripe Payments Europe Ltd. (Ierland): kaartbetaling van bestellingen in de webshop en van cadeaubonnen. Stripe treedt op als verwerker voor de betaling en als zelfstandige verwerkingsverantwoordelijke voor zijn eigen wettelijke verplichtingen (fraudepreventie en financiële regelgeving).\n\nAlleen als u de cookies accepteert:\n- Google LLC (VS): Google Analytics, Google Tag Manager en Google Ads. Doorgifte op basis van het EU-VS Data Privacy Framework.\n- Meta Platforms Ireland Ltd. (Ierland): Meta-pixel en Conversions API, om onze advertenties op Facebook en Instagram te meten. Meta kan gegevens doorgeven aan de VS op basis van het EU-VS Data Privacy Framework.\n\nAndere ontvangers:\n- WhatsApp (Meta Platforms Ireland Ltd.): communicatiekanaal voor reserveringsbeheer, alleen als u ons via WhatsApp schrijft. Die communicatie valt ook onder het privacybeleid van WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): als u ervoor kiest een bestelling uit de webshop in haar zaak af te halen, geven we haar uw naam en het bestelnummer om die aan u te overhandigen.\n- Transportbedrijf: als u kiest voor thuisbezorging, uw naam, adres en telefoonnummer voor de levering.\n- Overheidsinstanties en rechtbanken, wanneer de wet dat vereist.\n\nWe verkopen of verstrekken uw gegevens niet aan derden voor commerciële doeleinden.",
        },
        {
          title: "6. Uw rechten (ARCO+)",
          body: "Op grond van de artikelen 15 tot en met 22 van de AVG en de LOPD-GDD heeft u het recht op:\n\n- Inzage: bevestiging verkrijgen of we uw gegevens verwerken en, indien van toepassing, een kopie ontvangen.\n- Rectificatie: correctie van onjuiste gegevens verzoeken.\n- Wissing (recht op vergetelheid): verwijdering van uw gegevens vragen wanneer deze niet langer nodig zijn voor de doeleinden waarvoor ze zijn verzameld, behoudens wettelijke bewaarplicht.\n- Bezwaar: bezwaar maken tegen verwerking op basis van gerechtvaardigd belang.\n- Beperking van de verwerking: vragen om opschorting van de verwerking terwijl een klacht wordt behandeld.\n- Gegevensoverdraagbaarheid: uw gegevens ontvangen in een gestructureerd, machineleesbaar formaat.\n- Intrekking van toestemming: u kunt te allen tijde uw toestemming intrekken zonder dat dit afbreuk doet aan de rechtmatigheid van de eerdere verwerking. Die voor cookies via «Cookie-instellingen» onderaan de pagina; die voor de nieuwsbrief via de afmeldlink in elke e-mail.\n\nHoe u uw rechten uitoefent: stuur een e-mail naar info@costabravarentaboat.com met vermelding van het recht dat u wilt uitoefenen, vanaf het e-mailadres waarmee u de reservering of inschrijving heeft gedaan. We vragen alleen om een identiteitsbewijs als we redelijke twijfel hebben over uw identiteit (art. 12.6 AVG). We reageren binnen maximaal 1 maand.\n\nAls u van mening bent dat de verwerking niet in overeenstemming is met de AVG, heeft u het recht een klacht in te dienen bij de Spaanse Autoriteit Gegevensbescherming (AEPD): www.aepd.es",
        },
        {
          title: "7. Beveiligingsmaatregelen",
          body: "We passen passende technische en organisatorische maatregelen toe om uw gegevens te beschermen tegen ongeautoriseerde toegang, verlies of onopzettelijke vernietiging, conform art. 32 AVG:\n- Versleutelde overdracht via HTTPS (TLS 1.2+)\n- Beperkte toegang tot gegevens via authenticatie\n- HTTP-beveiligingsheaders (Content-Security-Policy, X-Frame-Options, enz.)\n- Rate limiting om aanvallen te voorkomen",
        },
        {
          title: "8. Cookies",
          body: "Voor gedetailleerde informatie over de cookies die we gebruiken, raadpleeg ons Cookiebeleid.",
        },
        {
          title: "9. Wachtlijst van Escola Nàutica Blanes",
          body: "Als u zich inschrijft op de wachtlijst van Escola Nàutica Blanes, legt dit onderdeel uit wat wij met uw gegevens doen. Het is dezelfde tekst als die naast het formulier.\n\n- Gegevens: voor- en achternaam, e-mailadres, telefoonnummer (optioneel), taal, code van degene die u uitnodigt (optioneel) en de herkomst van het bezoek (de campagne of website die u naar ons bracht).\n- Verwerkingsverantwoordelijke: DAMAR COSTA BRAVA S.L., eigenaar van Costa Brava Rent a Boat en van Escola Nàutica Blanes.\n- Doel: U per e-mail waarschuwen zodra de school haar eerste cursusdatum heeft en u uw uitnodigingscode geven; als u ons uw telefoonnummer geeft, ook uw klantenkorting controleren. Geen advertenties van derden en geen verkoop van gegevens.\n- Rechtsgrond: Uw toestemming (art. 6.1.a AVG), die u geeft door het vakje aan te vinken. Wij bewaren de datum en het tijdstip waarop u die gaf. U kunt haar op elk moment intrekken, zonder gevolgen voor de eerdere verwerking.\n- Bewaartermijn: Tot wij u over de opening hebben bericht en u beslist of u geïnteresseerd bent, of tot u om verwijdering vraagt. Als het schoolproject niet doorgaat, worden de gegevens hoe dan ook verwijderd.\n- Ontvangers: Niemand anders, behalve de technische dienstverleners die nodig zijn om de site te laten werken (hosting van server en database), die als verwerkers optreden. De wachtlijst wordt bewaard in het eigen systeem van de school. Google Analytics ontvangt alleen dat iemand zich heeft ingeschreven, zonder naam, e-mailadres of telefoonnummer.\n- Uw rechten: U kunt vragen om inzage in uw gegevens, rectificatie, wissing, beperking van de verwerking en overdraagbaarheid, en bezwaar maken tegen de verwerking. Schrijf naar {schoolEmail} en wij handelen het af. Als u een account hebt, ziet en verwijdert u uw gegevens zelf. Als u vindt dat wij het niet goed hebben afgehandeld, kunt u een klacht indienen bij de Spaanse gegevensbeschermingsautoriteit (aepd.es).",
        },
        {
          title: "10. Wachtlijst van de Boat Club",
          body: "Als u zich inschrijft op de wachtlijst van de Boat Club, legt dit onderdeel uit wat wij met uw gegevens doen.\n\n- Gegevens: voor- en achternaam, telefoonnummer, e-mailadres (optioneel), taal, of u het basisvaarbewijs hebt, het abonnement waarin u geïnteresseerd bent en de herkomst van het bezoek (de campagne of website die u naar ons bracht).\n- Verwerkingsverantwoordelijke: DAMAR COSTA BRAVA S.L., eigenaar van Costa Brava Rent a Boat en van de Boat Club.\n- Doel: U waarschuwen zodra wij plaatsen openen en u de abonnementen uitleggen. Geen advertenties van derden en geen verkoop van gegevens.\n- Rechtsgrond: Uw toestemming (art. 6.1.a AVG), die u geeft door het formulier te verzenden. U kunt haar op elk moment intrekken, zonder gevolgen voor de eerdere verwerking.\n- Bewaartermijn: Tot wij plaatsen openen en u beslist of u geïnteresseerd bent, of tot u om verwijdering vraagt.\n- Ontvangers: Niemand anders, behalve de technische dienstverleners die nodig zijn om de site te laten werken (hosting van server en database), die als verwerkers optreden.\n- Meting: Wij tellen in Google Analytics dat iemand zich heeft ingeschreven, zonder naam, e-mailadres of telefoonnummer. Als u de marketingcookies accepteert, melden wij het ook aan Meta, met uw e-mailadres en telefoonnummer versleuteld, om onze advertenties te meten.\n- Uw rechten: U kunt vragen om inzage in uw gegevens, rectificatie, wissing, beperking van de verwerking en overdraagbaarheid, en bezwaar maken tegen de verwerking. Schrijf naar costabravarentaboat@gmail.com en wij handelen het af. Als u vindt dat wij het niet goed hebben afgehandeld, kunt u een klacht indienen bij de Spaanse gegevensbeschermingsautoriteit (aepd.es).",
        },
        {
          title: "11. Vragen via AI-assistenten",
          body: "We bieden een connector met alleen leesrechten, zodat AI-assistenten zoals Claude of ChatGPT onze boten, prijzen en beschikbaarheid kunnen opvragen, als u ervoor kiest die te gebruiken.\n\n- Wat we ontvangen: de gegevens van elke vraag (bijvoorbeeld de boot, de datum of de zoekwoorden), het IP-adres en de identificatie van de dienst van de assistent. We ontvangen uw gesprek niet, en de connector vraagt nooit om uw naam, e-mailadres of telefoonnummer.\n- Doel en rechtsgrond: De vraag beantwoorden en de dienst beschermen tegen misbruik. Gerechtvaardigd belang (art. 6.1.f AVG).\n- Bewaartermijn: We bewaren de vragen niet. Het IP-adres wordt slechts kort gebruikt om het aantal verzoeken te beperken. Als een vraag mislukt, kan een technische melding van de fout worden bewaard zodat we die kunnen oplossen.\n- Ontvangers: Niemand anders, behalve de technische dienstverleners die de dienst hosten.\n- Boekingen: De connector boekt niet. Als u de link opent en het aanvraagformulier verstuurt, gelden de punten 2 tot en met 5, en slaan we op via welke assistent u bent gekomen.\n- De assistent: Uw gesprek wordt verwerkt door de aanbieder van de assistent volgens diens eigen privacybeleid.",
        },
        {
          title: "12. Wijzigingen in dit beleid",
          body: "We kunnen dit privacybeleid bijwerken om wettelijke wijzigingen of veranderingen in onze diensten weer te geven. We informeren u over relevante wijzigingen via een bericht op de website. De datum van de laatste update wordt altijd aan het begin van dit document vermeld.",
        },
      ],
    },
    cookies: {
      heroTitle: "Cookiebeleid",
      lastUpdated: "Laatste update: november 2026",
      sections: [
        {
          title: "1. Wat zijn cookies",
          body: "Een cookie is een klein bestand dat een website in uw browser opslaat om informatie over uw bezoek te onthouden. Dit beleid legt, conform artikel 22.2 van de Ley 34/2002 (LSSI-CE), uit welke cookies en vergelijkbare technologieën (zoals de lokale opslag van de browser) costabravarentaboat.com gebruikt, waarvoor en hoe lang.",
        },
        {
          title: "2. Technische en voorkeurscookies (altijd actief)",
          body: "Deze zijn nodig om de website te laten werken of om te onthouden wat u heeft gekozen. Ze vereisen geen toestemming.\n\n- cookieConsent (eigen, cookie en lokale opslag): slaat uw keuze in de cookiebanner op. Duur: 1 jaar.\n- costa-brava-language (eigen, cookie en lokale opslag): gekozen taal. Duur: 1 jaar.\n- theme (eigen, lokale opslag): lichte of donkere modus. Blijft bewaard totdat u de browsergegevens wist.\n- cbrb_lastVisit (eigen, lokale opslag): datum van uw laatste bezoek, om u bij terugkomst de welkomstmelding te tonen. Blijft bewaard totdat u de browsergegevens wist.\n- Sessiecookies van het boekingsproces en van het winkelmandje van de webshop (eigen): worden verwijderd bij het sluiten van de browser.\n- Cookies van Stripe (derden, alleen op de betaalpagina): fraudepreventie bij de betaling.",
        },
        {
          title: "3. Eigen sessieopslag om campagnes te meten",
          body: "Gegevens die alleen in uw browser worden opgeslagen zolang het bezoek duurt en worden verwijderd bij het sluiten ervan. Ze worden niet met derden gedeeld.\n\n- cb_attribution en cbrab_utm (eigen, sessieopslag): herkomst van het bezoek (utm-parameters van de campagne die u naar ons heeft gebracht). Als u een boekingsaanvraag verstuurt, wordt dit daarbij opgeslagen om te weten welke campagne werkt.\n- ab_session_id (eigen, sessieopslag): willekeurige identificator om in A/B-tests consequent dezelfde versie van de pagina te tonen.",
        },
        {
          title: "4. Analytische cookies (alleen met uw toestemming)",
          body: "Hiermee kunnen we bezoeken tellen en zien welke pagina's het beste werken. Ze worden alleen geplaatst als u op «Alles accepteren» klikt; tot die tijd wordt er geen enkel script van Google geladen.\n\n- _ga (Google Analytics, Google LLC): onderscheidt unieke gebruikers. Duur: 2 jaar.\n- _ga_<ID> (Google Analytics, Google LLC): houdt de sessiestatus bij. Duur: 2 jaar.",
        },
        {
          title: "5. Advertentiecookies (alleen met uw toestemming)",
          body: "Hiermee meten we welke advertenties van Google, Facebook en Instagram reserveringen opleveren. Ze worden alleen geplaatst als u op «Alles accepteren» klikt.\n\n- _gcl_au en _gcl_aw (Google Ads, Google LLC): koppelen bezoeken en reserveringen aan een Google-advertentie. Duur: 90 dagen.\n- _fbp (Meta Platforms Ireland Ltd.): identificeert de browser om advertenties van Meta te meten. Duur: 90 dagen.\n- _fbc (Meta Platforms Ireland Ltd.): slaat de klik op een advertentie van Meta op. Duur: 90 dagen.\n- _msclkid (Microsoft Advertising, eigen): slaat de klik op een Bing-advertentie op. Duur: 90 dagen.\n\nMet uw toestemming gebruiken we ook de Conversions API van Meta, uitgelegd in het Privacybeleid.",
        },
        {
          title: "6. Hoe u uw toestemming geeft, weigert of intrekt",
          body: "Bij uw eerste bezoek ziet u een banner met twee even zwaarwegende opties: «Alles accepteren» en «Alleen essentiële». Kiest u «Alleen essentiële», dan worden alleen de technische cookies uit sectie 2 en de sessieopslag uit sectie 3 gebruikt.\n\nU kunt op elk moment van gedachten veranderen via de link «Cookie-instellingen» onderaan de pagina: de banner verschijnt opnieuw en als u uw toestemming intrekt, verwijderen we de analytische en advertentiecookies en laden we de pagina opnieuw.\n\nU kunt cookies ook blokkeren of verwijderen via de instellingen van uw browser (Chrome, Firefox, Safari of Edge). Als u de technische cookies blokkeert, kan een deel van de website niet meer werken.",
        },
        {
          title: "7. Internationale doorgifte",
          body: "Google en Meta kunnen gegevens in de Verenigde Staten verwerken. Die doorgifte is gebaseerd op het EU-VS Data Privacy Framework. Meer informatie in het Privacybeleid.",
        },
        {
          title: "8. Contact",
          body: "Heeft u vragen over dit beleid, schrijf ons dan op info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "De huurovereenkomst is in het Spaans opgesteld en die versie prevaleert. De overeenkomstige clausules in uw taal vindt u in de {termsLink}.",
      langNoticeLink: "Algemene Voorwaarden",
    },

    terms: {
      heroTitle: "Algemene Voorwaarden",
      lastUpdated: "Laatste update: november 2026",
      sections: [
        {
          title: "1. Identificatie van de eigenaar",
          body: "Statutaire naam: DAMAR COSTA BRAVA S.L. (handelend onder de merknaam Costa Brava Rent a Boat)\nFiscaal nummer (CIF): B22566327\nStatutaire zetel: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spanje\nContacttelefoon: +34 611 500 372\nE-mail: info@costabravarentaboat.com\nActiviteit: verhuur van pleziervaartuigen (met vaarbewijs of met schipper) en van waterscooters in de haven van Blanes, Costa Brava.",
        },
        {
          title: "2. Doel",
          body: "Deze Algemene Voorwaarden regelen de contractuele relatie tussen Costa Brava Rent a Boat (hierna: de aanbieder) en elke persoon die de website costabravarentaboat.com gebruikt of de diensten voor bootverhuur afneemt (hierna: de klant).\n\nHet gebruik van de website en het maken van een reservering impliceren volledige en onvoorwaardelijke aanvaarding van deze voorwaarden.",
        },
        {
          title: "3. Reserveringsproces",
          body: "De website verzamelt boekingsaanvragen. De klant vult een formulier in met datum, boot, duur en contactgegevens. De aanbieder bevestigt de beschikbaarheid handmatig en stuurt een bevestiging via WhatsApp of e-mail.\n\nBij bootverhuur wordt de betaling ter plaatse in de haven van Blanes afgehandeld op het moment van inschepen: de website incasseert het huurbedrag niet automatisch. Producten uit de webshop en cadeaubonnen worden wel online met kaart betaald op het moment van aankoop, volgens de secties 13 tot en met 17.\n\nDe boeking is pas definitief na uitdrukkelijke bevestiging door de aanbieder.\n\nHerroepingsrecht: de huur van een boot of waterscooter voor een specifieke datum is een vrijetijdsdienst en valt, conform artikel 103.l van het Spaanse Koninklijk Wetsbesluit 1/2007, niet onder het herroepingsrecht van 14 dagen. Wijzigingen en annuleringen vallen onder sectie 7.",
        },
        {
          title: "4. Vereisten voor de huurder",
          body: "- De schipper moet 18 jaar of ouder zijn en een geldig identiteitsbewijs of paspoort tonen.\n- De schipper moet het originele vaarbewijs tonen (Licencia de Navegación, PER, PNB, Kapitein Jacht of Europees equivalent). Sinds 1 oktober 2026 (RD 1188/2025) worden er geen boten zonder vaarbewijs meer verhuurd; bij de excursie met professionele schipper heeft de klant geen vaarbewijs nodig.\n- Minderjarigen moeten vergezeld zijn van een verantwoordelijke volwassene en tijdens de vaart verplicht een reddingsvest dragen.",
        },
        {
          title: "5. Borg en betalingsvoorwaarden",
          body: "Voor vertrek wordt een waarborgsom betaald (500 € voor boten met vaarbewijs), die bij terugkomst volledig wordt terugbetaald als de boot in dezelfde staat wordt ingeleverd. Het geldende bedrag is altijd het bedrag dat bij de boeking wordt vermeld en in het contract dat in de haven wordt ondertekend.\n\nDe klant kan vrijwillig de Verlaagde waarborgsom afsluiten, die het ingehouden bedrag verlaagt tegen een vaste prijs. Het is een eigen commerciële garantie en geen verzekeringsovereenkomst; de prijs ervan wordt niet terugbetaald.\n\nBij schade, verlies van materiaal of overtreding van het toegestane vaargebied kan de aanbieder de waarborgsom geheel of gedeeltelijk inhouden om de kosten te dekken.",
        },
        {
          title: "6. Vaargebied en duur",
          body: "Toegestaan gebied: noordwaarts tot de haven van Sant Feliu de Guíxols en in elk geval binnen twee zeemijl uit de kust en binnen de grenzen van het vaarbewijs van de schipper. Wie buiten dat gebied vaart, is voor die tocht niet door de verzekering gedekt.\n\nDe maximumsnelheid in havens en in de betonde vaargeulen bij de stranden bedraagt 3 knopen. De zwemzone moet worden gerespecteerd, er moet buiten de gele boeien worden geankerd, op meer dan 200 m van stranden en kliffen worden gevaren en 100 m afstand worden gehouden tot duikersboeien.\n\nDe boten moeten vóór het einde van het geboekte tijdslot terug zijn in de haven van Blanes. Vindt de check-out zonder bericht later plaats dan afgesproken, dan wordt per fractie van 30 minuten vertraging het geldende uurtarief van de boot, verhoogd met 50 %, in rekening gebracht (bij boten zonder prijs voor 1 uur is het uurtarief de helft van de 2-uursprijs van het seizoen).",
        },
        {
          title: "7. Annuleringsbeleid",
          body: "- Gratis datumwijziging tot 7 dagen voor vertrek, op basis van beschikbaarheid van de boot.\n- Afgelasting wegens slecht weer door het bedrijf: de klant kiest tussen een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld van de betaalde bedragen.\n- Objectief afgelastingscriterium: een officiële AEMET-kustwaarschuwing voor het vaargebied tijdens het huurtijdvak, aanhoudende wind of windstoten boven twintig knopen, of de beslissing van het personeel van het bedrijf om veiligheidsredenen.\n- Afgesloten Slechtweergarantie: de klant kan tot het vertrekuur zelf annuleren met volledige terugbetaling van de voor de huur betaalde bedragen (exclusief de prijs van de garantie zelf, die niet terugbetaalbaar is) wanneer de AEMET-verwachting die de dag ervoor is gepubliceerd voor het gebied en het tijdvak van de huur een kustwaarschuwing of aanhoudende wind of windstoten van vijftien knopen of meer aangeeft, ook als het bedrijf de tocht mogelijk acht.\n- Kan de tocht niet doorgaan door een oorzaak die aan het bedrijf toe te rekenen is (defect of anders), dan worden de betaalde bedragen terugbetaald.\n- Buiten de bovenstaande gevallen geeft annulering door de klant of niet-verschijnen geen recht op terugbetaling van bevestigde boekingen met aanbetaling.\n\nDe Slechtweergarantie en de Verlaagde borg zijn eigen commerciële garanties van Costa Brava Rent a Boat en vormen geen verzekeringsovereenkomst. De beslissing tot afgelasting wegens weersomstandigheden ligt bij de aanbieder en wordt genomen om veiligheidsredenen, onverminderd het recht van de klant met de Slechtweergarantie. Schriftelijke melding aan info@costabravarentaboat.com of WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Verplichtingen van de klant",
          body: "De klant verplicht zich om:\n- De boot te gebruiken conform de instructies die tijdens de veiligheidsbriefing zijn gegeven.\n- De toegestane maximumcapaciteit voor elke boot niet te overschrijden.\n- Geen verboden activiteiten uit te voeren (illegale visserij, toegang tot beschermde zeereservaten, gebruik van middelen tijdens het varen, enz.).\n- Elk incident, defect of ongeval onmiddellijk te melden aan de aanbieder.\n- De regelgeving van de Maritieme Autoriteit van Girona en de maritieme bebording te respecteren.",
        },
        {
          title: "9. Aansprakelijkheid en verzekering",
          body: "Alle boten beschikken over de verplichte WA-verzekering voor pleziervaartuigen (Koninklijk Besluit 607/1999), uitgebreid met een vrijwillige aansprakelijkheidsdekking, die schade aan derden dekt. Daarnaast is er een ongevallendekking voor de opvarenden, met medische hulp en een uitkering bij overlijden of invaliditeit volgens de kapitalen van de polis van elke boot. De dekking geldt tijdens het varen binnen het toegestane gebied en tot het toegelaten aantal plaatsen van elke boot: bij overschrijding vervalt de dekking voor de hele tocht.\n\nUitgesloten zijn activiteiten waarbij voorwerpen worden gesleept (bananen, opblaasbanden, ski's en dergelijke), waarvoor de huurder aansprakelijk is. Evenmin gedekt is schade door nalatig gebruik, dronkenschap, varen buiten het toegestane gebied, ongunstige weersomstandigheden die na waarschuwing zijn genegeerd, of het niet opvolgen van de veiligheidsinstructies.\n\nVóór vertrek wordt de klant geïnformeerd over de precieze reikwijdte van de polis; schade die de dekking of de waarborgsom overstijgt, komt voor rekening van de huurder.",
        },
        {
          title: "10. Intellectueel eigendom",
          body: "Alle inhoud van de website (teksten, afbeeldingen, logo's, merken, ontwerp) is eigendom van Costa Brava Rent a Boat of van derden met een licentie. Reproductie, distributie of wijziging zonder uitdrukkelijke schriftelijke toestemming is verboden.",
        },
        {
          title: "11. Toepasselijk recht en jurisdictie",
          body: "Deze voorwaarden worden beheerst door het Spaanse recht. Voor elk geschil zijn de rechtbanken van Blanes bevoegd, onverminderd het forum dat de consument wettelijk toekomt en waarvan hij in geen geval afstand doet.\n\nOfficiële klachtenformulieren staan ter beschikking van de consument, die zich ook kan wenden tot de openbare consumentendiensten (Agència Catalana del Consum).",
        },
        {
          title: "12. Wijzigingen",
          body: "Costa Brava Rent a Boat behoudt zich het recht voor om deze voorwaarden op elk moment te wijzigen door de nieuwe versie op de website te publiceren. De toepasselijke versie is die welke van kracht is op het moment van de reservering.",
        },
        {
          title: "13. Onlineshop: identificatie van de verkoper",
          body: "De secties 13 tot en met 16 regelen uitsluitend de aankoop van de fysieke producten in de sectie Shop van deze website (cadeaubonnen en waterscooteractiviteiten vallen onder de secties 17 en 18) (collectie Costa Brava Culture, in samenwerking met Laura Cabanas). De verkoper van deze producten is DAMAR COSTA BRAVA S.L., fiscaal nummer (CIF) B22566327, met adres voor kennisgevingen aan Carrer Esplanada del Port, 17300 Blanes, Girona, Spanje, telefoon +34 611 500 372 en e-mail info@costabravarentaboat.com (hierna: de verkoper). De secties 1 tot en met 12 betreffen de bootverhuurdienst en zijn niet van toepassing op aankopen in de shop.",
        },
        {
          title: "14. Onlineshop: prijzen, betaling en levering",
          body: "Alle prijzen in de shop worden weergegeven in euro's en zijn inclusief btw. De betaling gebeurt vooraf via de beveiligde betaalomgeving van Stripe; de verkoper heeft geen toegang tot de kaartgegevens en bewaart ze niet.\n\nLeveringsopties:\n- Gratis afhalen in de haven van Blanes, tijdstip af te spreken via WhatsApp.\n- Gratis afhalen in de winkel van Laura Cabanas, Carrer del Carme 5, Lloret de Mar.\n- Thuisbezorging op het Spaanse vasteland voor 4,95 EUR, met een geschatte levertijd van 3 tot 7 werkdagen vanaf de betalingsbevestiging.\n\nAls een product na de betaling niet beschikbaar blijkt, informeert de verkoper de klant zo snel mogelijk en betaalt hij het betreffende bedrag terug.",
        },
        {
          title: "15. Onlineshop: herroepingsrecht",
          body: "De klant heeft het recht om de aankoop zonder opgave van redenen te herroepen binnen 14 kalenderdagen na ontvangst of afhaling van het product. Daarvoor volstaat een ondubbelzinnige verklaring binnen die termijn, per e-mail aan info@costabravarentaboat.com of per WhatsApp naar +34 611 500 372, met vermelding van het bestelnummer. Dit model mag worden gebruikt, maar is niet verplicht: hierbij deel ik mee dat ik mijn koopovereenkomst herroep voor het volgende product [product], besteld op [datum] en ontvangen op [datum]; naam, adres en datum.\n\nHet product moet ongebruikt en in de originele staat worden geretourneerd binnen maximaal 14 kalenderdagen na de mededeling, door het af te geven bij een van de twee afhaalpunten of het te versturen naar het adres dat de verkoper opgeeft; de directe kosten van terugzending zijn voor rekening van de klant. De verkoper betaalt alle ontvangen betalingen terug, inclusief de oorspronkelijke leveringskosten indien van toepassing, binnen 14 kalenderdagen na de herroepingsmededeling en via hetzelfde betaalmiddel als bij de aankoop; de terugbetaling kan worden opgeschort totdat het product of een bewijs van terugzending is ontvangen.",
        },
        {
          title: "16. Onlineshop: wettelijke garantie en klachten",
          body: "Alle producten van de shop hebben de wettelijke conformiteitsgarantie van 3 jaar vanaf de levering, overeenkomstig het Spaanse Koninklijk Wetgevend Besluit 1/2007. Vertoont het product een gebrek aan overeenstemming (een fabricagefout, transportschade of een andere afwijking van wat is gekocht), dan kan de klant kosteloos reparatie of vervanging eisen en, als dat niet mogelijk of onevenredig is, een prijsverlaging of ontbinding van de koop; in die gevallen zijn de retourkosten voor rekening van de verkoper.\n\nVoor elke klacht over de shop kan de klant zich tot de verkoper wenden via de kanalen vermeld in sectie 13. Er zijn klachtenformulieren beschikbaar voor consumenten.",
        },
        {
          title: "17. Cadeaubonnen",
          body: "Cadeaubonnen worden online met bankkaart gekocht en per e-mail geleverd met een unieke code. Ze zijn 12 maanden geldig vanaf uitgifte, inwisselbaar voor elke verhuurdienst onder voorbehoud van beschikbaarheid, en niet te splitsen over meerdere boekingen of in te wisselen voor geld.\n\nU kunt de aankoop van een cadeaubon binnen 14 kalenderdagen na aankoop herroepen, zonder opgave van redenen, zolang de code niet is ingewisseld: schrijf naar info@costabravarentaboat.com of via WhatsApp naar +34 611 500 372, en we betalen het bedrag binnen maximaal 14 dagen terug via hetzelfde betaalmiddel. Wordt de bon niet binnen de geldigheidstermijn gebruikt, dan wordt het bedrag niet terugbetaald.",
        },
        {
          title: "18. Waterscooters en andere wateractiviteiten",
          body: "De waterscooters en de eFoil die op deze website worden aangeboden, werken op aanvraag: de website verzamelt het verzoek en de dienst wordt rechtstreeks op het vertrekpunt bevestigd, afgesloten en betaald. Er is geen vaarbewijs vereist en de activiteit vindt altijd plaats op een afgebakend circuit of tijdens een begeleide excursie.\n\nDe deelnemer moet ouder zijn dan 18 jaar (of als minderjarige vergezeld worden door een verantwoordelijke volwassene bij de formules die dit toestaan), te allen tijde de instructies van de gids opvolgen en gedurende de hele activiteit een reddingsvest dragen. De concrete financiële voorwaarden, de eventuele waarborgsom en het annuleringsbeleid voor deze activiteiten zijn die welke bij bevestiging van de aanvraag aan de klant worden meegedeeld.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Juridische Mededeling",
      lastUpdated: "Laatst bijgewerkt: november 2026",
      identificationTitle: "1. Identificatiegegevens van de aanbieder",
      labels: {
        legalName: "Statutaire naam",
        taxId: "Fiscaal nummer (CIF)",
        registry: "Handelsregister",
        address: "Statutaire zetel",
        phone: "Telefoon",
        email: "E-mail",
        activity: "Activiteit",
      },
      activityValue: "Verhuur van pleziervaartuigen (met vaarbewijs of met schipper) en van waterscooters in de haven van Blanes (Girona), en verkoop van producten uit de eigen collectie en cadeaubonnen via de webshop.",
      sections: [
        {
          title: "2. Voorwerp en toepassingsgebied",
          body: "Deze juridische mededeling bevat de informatie die artikel 10 van de Spaanse wet 34/2002 inzake diensten van de informatiemaatschappij en elektronische handel (LSSI-CE) verplicht ter beschikking te stellen van de gebruikers van de website costabravarentaboat.com.\n\nToegang tot de website verleent de hoedanigheid van gebruiker en houdt aanvaarding in van de hier opgenomen voorwaarden. De contractuele voorwaarden van de verhuur en van de webshop staan in de Algemene Voorwaarden en in de Algemene Huurvoorwaarden, die voorrang hebben op deze mededeling voor alles wat de contractsluiting betreft.",
        },
        {
          title: "3. Intellectuele en industriële eigendom",
          body: "De inhoud van deze website (teksten, foto's, illustraties, logo's, merken, ontwerp en code) is eigendom van de aanbieder of van derden die het gebruik ervan hebben toegestaan. Reproductie, verspreiding, openbaarmaking of bewerking zonder uitdrukkelijke schriftelijke toestemming is verboden.\n\nMerken en handelsnamen van derden die op de site kunnen verschijnen, behoren toe aan hun respectieve houders; vermelding ervan impliceert geen sponsoring of aanbeveling.",
        },
        {
          title: "4. Aansprakelijkheid en links naar derden",
          body: "De aanbieder is niet aansprakelijk voor het gebruik dat gebruikers maken van de inhoud van de website, noch voor schade door serviceonderbrekingen buiten zijn controle.\n\nDe site kan links bevatten naar websites van derden (bijvoorbeeld partnerbedrijven of betaalproviders). De aanbieder controleert de inhoud daarvan niet en aanvaardt er geen aansprakelijkheid voor; een link impliceert geen relatie, goedkeuring of toezicht.",
        },
        {
          title: "5. Toepasselijk recht en geschillenbeslechting",
          body: "Deze juridische mededeling wordt beheerst door het Spaanse recht. Voor elk geschil zijn de rechtbanken van Blanes bevoegd, onverminderd het forum dat de consument wettelijk toekomt.\n\nOfficiële klachtenformulieren zijn beschikbaar voor de klant, die zich ook kan wenden tot de openbare consumentendiensten (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Toegankelijkheidsverklaring",
      lastUpdated: "Conform Koninklijk Besluit 1112/2018 van 7 september",
      sections: [
        {
          title: "Toewijding aan toegankelijkheid",
          body: "Costa Brava Rent a Boat verbindt zich ertoe haar website costabravarentaboat.com toegankelijk te maken in overeenstemming met Koninklijk Besluit 1112/2018 van 7 september betreffende de toegankelijkheid van websites en mobiele applicaties van de publieke sector, en rekening houdend met de Web Content Accessibility Guidelines (WCAG) 2.1, niveau AA.\n\nHoewel deze site privaat is en niet strikt onderworpen is aan RD 1112/2018 (dat voornamelijk van toepassing is op de publieke sector), verbinden we ons vrijwillig tot het bereiken en handhaven van het WCAG 2.1 AA-conformiteitsniveau ten behoeve van al onze gebruikers.",
        },
        {
          title: "Status van conformiteit",
          body: "Deze website is gedeeltelijk conform WCAG 2.1, niveau AA. De bekende niet-conformiteiten worden hieronder beschreven.\n\nConforme aspecten:\n- Aria-label labels op alle interactieve elementen\n- Alt-attributen op afbeeldingen\n- Volledige toetsenbordnavigatie in formulieren en aangepaste dropdowns\n- Minimale grootte van aanraakvlakken (44×44 px)\n- WCAG AA kleurcontrastverhouding in hoofdtekst\n- Formulieren met aria-describedby, aria-invalid en aria-required\n- Semantische structuur met hiërarchische koppen\n- Navigatiemenu met aria-expanded, aria-hidden en aria-current\n- Landmark-regio's (nav, main, footer) op alle pagina's\n- Modale dialogen met role=dialog, aria-modal en focusbeheer\n- Dropdowns met ARIA-rollen (combobox, listbox, option) en pijltjesnavigatie\n- Carrousels met aria-live=polite en aria-roledescription\n- Decoratieve pictogrammen gemarkeerd met aria-hidden=true\n- Tabellen met scope=col in koppen\n- Galerij met semantische knoppen die toegankelijk zijn via toetsenbord",
        },
        {
          title: "Bekende niet-conformiteiten",
          body: "- Contrast van placeholders: sommige formuliervelden hebben placeholder-tekst met een contrast lager dan 4.5:1 (browserbeperking).\n- CSP-header met inline scripts: het inhoudsbeveiligingsbeleid bevat unsafe-inline vereist door Google Tag Manager. We evalueren alternatieven op basis van nonce.\n\nLaatste audit uitgevoerd: maart 2026. Volgende herziening gepland: september 2026.",
        },
        {
          title: "Contact en klachten",
          body: "Als u een toegankelijkheidsbarrière op onze website detecteert of toegang nodig heeft tot inhoud in een alternatief formaat, kunt u contact met ons opnemen:\n- E-mail: info@costabravarentaboat.com\n- Telefoon: +34 611 500 372\n\nWe verbinden ons ertoe binnen maximaal 5 werkdagen te reageren.\n\nAls u geen bevredigend antwoord ontvangt, kunt u een klacht indienen via het portaal van de Spaanse algemene overheid (https://administracion.gob.es).",
        },
        {
          title: "Datum van bijwerking",
          body: "Deze verklaring is bijgewerkt op 17 maart 2026 door middel van zelfevaluatie.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "Door",
    publishedOn: "Gepubliceerd op",
    updatedOn: "Bijgewerkt op",
    readMore: "Meer over de auteur",
    verifiedProfilesLabel: "Geverifieerde profielen",
  },

  homeReviewsBlock: {
    title: "Wat onze klanten zeggen",
    subtitle: "Geverifieerde Google Maps-recensies",
    viewAll: "Alle recensies bekijken",
    fallbackAuthor: "Geverifieerde klant",
  },

  contentSummary: {
    keyTakeawaysTitle: "Belangrijkste punten",
    quickFactsTitle: "Snelle feiten",
  },

  cookieBanner: {
    ariaLabel: "Cookiemelding",
    wink: "Zoute koekjes, zoals de zee.",
    message:
      "Eigen cookies zijn standaard aan boord. Cookies van derden voor analyse en advertenties komen alleen mee als je accepteert.",
    cookiesPolicy: "Cookiebeleid",
    privacyPolicy: "Privacybeleid",
    essentialOnly: "Alleen essentiële",
    acceptAll: "Alles accepteren",
  },

  relatedLocations: {
    boatTitle: "Bestemmingen per boot",
    boatIntro: "Vaar vanuit de haven van Blanes naar het noorden van de Costa Brava",
    carTitle: "Verblijf je in de buurt?",
    carIntro: "Als je aan de kust van de Maresme verblijft, ligt de haven van Blanes op een paar minuten rijden.",
    categoriesTitle: "Type boten",
    categoriesIntro: "Vind de perfecte boot voor jouw ervaring",
    viewDetails: "Bekijk details",
    viewBoats: "Bekijk boten",
    locations: {
      costaBrava: {
        name: "Bootverhuur aan de Costa Brava",
        description: "Ontdek de hele kust per boot: routes, baaien en bestemmingen vanuit de haven van Blanes.",
        duration: "Hele regio",
      },
      blanes: {
        name: "Bootverhuur in Blanes",
        description: "Thuishaven met gratis parkeren vlak bij de ligplaats. Vertrekpunt van alle tochten.",
        duration: "Thuishaven",
      },
      lloret: {
        name: "Tocht naar Lloret de Mar",
        description: "Levendige stranden en verborgen baaien. Vanuit Blanes bereik je Lloret in 15-25 minuten varend langs de kust.",
        duration: "15-25 min per boot",
      },
      tossa: {
        name: "Bezoek Tossa de Mar",
        description: "Middeleeuws stadje beschermd door stadsmuren, het historische juweel van de Costa Brava. Bereikbaar met een boot met vaarbewijs of een excursie met schipper.",
        duration: "30-45 min met vaarbewijs",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "Het dichtstbijzijnde bootverhuurpunt voor wie in Malgrat verblijft.",
        duration: "10 min met de auto",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Resortgebied op een kwartier van de haven van Blanes.",
        duration: "15 min met de auto",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, het oude centrum en de haven van Blanes op 20 minuten.",
        duration: "20 min met de auto",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Hotelzone met directe verbinding per R1-trein of auto.",
        duration: "18 min met de auto",
      },
      palafolls: {
        name: "Palafolls",
        description: "Het perfecte uitje vanaf de campings van Palafolls.",
        duration: "12 min met de auto",
      },
      tordera: {
        name: "Tordera",
        description: "Toegangspoort tot de Costa Brava, met makkelijk parkeren bij de haven.",
        duration: "15 min met de auto",
      },
    },
    categories: {
      licenseFree: {
        name: "Zonder vaarbewijs: regels 2026",
        description: "Sinds 1 oktober 2026 worden er geen boten meer zonder vaarbewijs verhuurd. Je opties: zelf varen met de titulín of een tocht met schipper.",
        features: ["Met titulín", "Zonder examen", "Of vaar met schipper"],
      },
      licensed: {
        name: "Boten met vaarbewijs",
        description: "Krachtige boten voor gevorderd varen met vaarbewijs.",
        features: ["80-115 pk", "Hogere snelheid", "Grotere actieradius"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Wat onze gasten na de vaart vertellen",
      subtitle:
        "Echte beoordelingen van gezinnen, koppels en groepen die met ons vanuit Blanes uitvoeren. Zonder filters, zonder bewerking.",
      ratingLabel: "Op basis van {count} beoordelingen",
    },
    intro: {
      title: "Echte ervaringen op zee",
      paragraph1:
        "Elk seizoen vertrekken honderden gezinnen, koppels en vriendengroepen vanuit de haven van Blanes om de mooiste baaien van de Costa Brava te ontdekken. Dit zijn hun woorden, ongefilterd.",
      paragraph2:
        "We helpen je in 8 talen, verhuren motorboten met de Licencia de Navegación en bieden de privé-excursie met schipper als je liever achterover leunt. Wij zeggen het niet zelf: het komt van wie al aan boord is geweest.",
      imageAlt: "Koppel vaart op een Trimarchi 57S langs de Costa Brava",
    },
    filter: { title: "Filter op boot", all: "Alle" },
    card: { viewBoat: "{boat} bekijken" },
    pagination: {
      showMore: "Meer beoordelingen tonen",
      showing: "{shown} van {total} weergegeven",
    },
    photoBreakAlt: "Zonsondergang op zee langs de Costa Brava",
    cta: {
      title: "Klaar voor je eigen verhaal op zee?",
      paragraph:
        "Boeken zonder online betaling: je schrijft ons, we bevestigen via WhatsApp, en op de dag stap je gewoon aan boord.",
      primary: "Bekijk onze vloot",
      secondary: "Veelgestelde vragen",
    },
    countries: {
      ar: "Argentinië",
      at: "Oostenrijk",
      be: "België",
      ca: "Canada",
      ch: "Zwitserland",
      cl: "Chili",
      co: "Colombia",
      cz: "Tsjechië",
      de: "Duitsland",
      dk: "Denemarken",
      es: "Spanje",
      fr: "Frankrijk",
      gb: "Verenigd Koninkrijk",
      ie: "Ierland",
      it: "Italië",
      mx: "Mexico",
      nl: "Nederland",
      no: "Noorwegen",
      pl: "Polen",
      pt: "Portugal",
      ru: "Rusland",
      se: "Zweden",
      us: "Verenigde Staten",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · Nieuw concept!",
      title: "Deel een boot. Ontmoet mensen. Beleef de Costa Brava.",
      subtitle:
        "Stap aan boord van een gedeelde tocht vanuit Blanes en breng een halve dag door in de baaien met nieuwe mensen.",
      priceHook: "4 uur · €40/persoon",
      priceNote: "Slechts €10 per persoon per uur",
      scarcity: "Beperkte plaatsen per boot · wachtlijst open",
      socialProof: "{rating}★ op Google · {count} reviews",
      cta: "Gratis aanmelden",
    },
    chips: [
      "Wie de titulín heeft, vaart",
      "Eén van de groep vaart",
      "Vanuit de haven van Blanes",
      "April–Oktober",
    ],
    faqTitle: "Veelgestelde vragen",
    faq: [
      {
        q: "Heb ik een vaarbewijs nodig?",
        a: "Ja: sinds 1 oktober 2026 eist de wet dat wie vaart minstens de Licencia de Navegación (titulín) heeft (te halen in 1 dag, zonder examen). De rest van de groep gaat mee als passagier. We passen de gedeelde tochten aan deze regel aan: schrijf je in en we laten het je weten.",
      },
      {
        q: "Wat kost het?",
        a: "€10 per persoon per uur. Een halve dag van 4 uur komt op €40 per persoon bij het delen van de boot. Betaling wordt apart geregeld, zonder online betalingen.",
      },
      {
        q: "Ben ik met mensen die ik niet ken?",
        a: "Ja, dat is juist de bedoeling: we brengen meerdere mensen of kleine groepen samen op dezelfde boot om nieuwe mensen te ontmoeten. Kleine groepen van 4 tot 5.",
      },
      {
        q: "Wanneer en vanwaar vertrekken we?",
        a: "Vanuit de haven van Blanes, april tot oktober (09:00–20:00). We bereiden de eerste tochten voor: schrijf je in en we laten het weten.",
      },
    ],
    form: {
      title: "Reserveer je plek op de lijst",
      subtitle: "We laten het je weten over de eerste tochten. Vrijblijvend.",
      name: "Naam",
      namePlaceholder: "Je voor- en achternaam",
      phone: "Telefoon / WhatsApp",
      email: "E-mail",
      emailHint: "Optioneel",
      people: "Met hoeveel zijn jullie?",
      when: "Wanneer zou je willen gaan?",
      whenFlexible: "Flexibel / wanneer dan ook",
      whenOptions: ["Flexibel / wanneer dan ook", "Juni", "Juli", "Augustus", "September"],
      pilot: "Zou je zelf willen varen?",
      pilotHint: "Om te varen heb je de Licencia de Navegación (titulín) nodig. Het helpt ons de groep te organiseren.",
      pilotYes: "Ja, geen probleem",
      pilotMaybe: "Misschien",
      pilotNo: "Liever dat iemand anders vaart",
      message: "Wil je ons nog iets vertellen?",
      messagePlaceholder: "Vertel ons wat je zoekt (optioneel)",
      submit: "Gratis aanmelden",
      submitting: "Verzenden...",
      reassurance: "Vrijblijvend · beperkte plaatsen",
      successTitle: "Je staat op de lijst!",
      successText: "Bedankt. Je hoort het als eerste zodra we de gedeelde tochten openen.",
      errorText: "We konden je gegevens niet verzenden. Probeer opnieuw of stuur ons een bericht op WhatsApp.",
      requiredError: "Vul alsjeblieft je naam en telefoon in.",
    },
  },
  routes: {
    title: 'Voorgestelde Routes',
    subtitle: 'Ontdek de beste bootroutes vanuit de haven van Blanes',
    bookBoat: 'Boot boeken',
    introText: 'Vanuit de haven van Blanes, de poort naar de Costa Brava, heeft u directe toegang tot enkele van de meest spectaculaire kustroutes van de Middellandse Zee. Elke route is ontworpen voor verschillende ervaringsniveaus en duur, van uitstapjes van 1 uur tot dagexcursies. Ontdek onze',
    introFleetLink: 'beschikbare boten',
    introSuffix: 'om de perfecte boot voor uw route te vinden.',
    lloretTitle: 'Lloret de Mar per boot',
    lloretDesc: 'Gouden stranden, verborgen baaien en nachtleven. Slechts 25 min per boot vanuit Blanes.',
    tossaTitle: 'Tossa de Mar per boot',
    tossaDesc: 'De middeleeuwse Vila Vella, indrukwekkende kliffen en de meest ongerepte baaien van de Costa Brava.',
    pricesTitle: 'Prijzen en tarieven',
    pricesDesc: "Bekijk de seizoensprijzen van onze motorboten met vaarbewijs en van de privé-excursie met schipper.",
    guide: {
      heading: 'Gids voor varen langs de Costa Brava vanuit Blanes',
      geographyTitle: 'De kustlijn: van Blanes naar Tossa de Mar',
      geographyBody: 'De haven van Blanes markeert het begin van de Costa Brava. Varend richting het noorden geeft de rots Sa Palomera de weg vrij naar een opeenvolging van baaien met turquoise water: Cala Sant Francesc, Santa Cristina en Cala Treumal voordat je Lloret de Mar bereikt (ongeveer 25 minuten varen), en verderop Cala Boadella en de ongerepte baaien van Tossa de Mar, met de middeleeuwse Vila Vella op de klippen boven zee. Met een boot met vaarbewijs is de route Blanes–Tossa zo\'n 30-45 minuten rustig varen langs de kust.',
      seaTitle: 'Zeecondities en wind',
      seaBody: "Het zuidelijke deel van de Costa Brava is over het algemeen comfortabel bevaarbaar in de zomer. 's Ochtends is de zee meestal kalm; 's middags kan de garbí opkomen, de zuidwestelijke bries die het wateroppervlak licht rimpelt. De wind om in de gaten te houden is de tramontana, een sterke noordenwind die snel kan opsteken: raadpleeg altijd het zeeweersbericht voordat je uitvaart. Met onze motorboten met vaarbewijs, die je vaart met de Licencia de Navegación, verken je al deze baaien veilig.",
      calasTitle: 'Baaien en snorkelen',
      calasBody: 'De baaien tussen Blanes en Tossa hebben rotsachtige bodems en kristalhelder water, ideaal om te ankeren en te snorkelen. Cala Bona, Cala Treumal en Santa Cristina bieden beschutte wateren; in Lloret vind je Cala Boadella; en richting Tossa liggen Cala Llevadó, Cala Giverola en Cala Pola, waarvan vele alleen per boot bereikbaar zijn. Denk eraan om op zandbodem te ankeren (nooit op de beschermde posidonia-weiden) en voldoende ankerlijn uit te geven zodat het anker goed grijpt.',
      seasonTitle: 'Beste periode om te varen',
      seasonBody: 'Het vaarseizoen loopt van april tot oktober, met verhuurtijden van 09:00 tot 20:00 uur. Juli en augustus bieden de warmste en meest stabiele zee, ideaal voor zwemmen en snorkelen; juni en september zijn perfect voor wie rustigere baaien en gouden licht zoekt. Buiten het seizoen zijn we gesloten. In de zomermaanden is het aan te raden vooraf te reserveren: de beschikbaarheid van boten en tijdslots is beperkt.',
    },
  },
  lastUpdated: {
    label: 'Laatst bijgewerkt',
  },
  relatedContent: {
    sectionTitle: "Misschien vind je dit ook interessant",
    learnMore: "Meer informatie",
    types: {
      blog: "Blog",
      actividad: "Activiteit",
      ubicacion: "Locatie",
      guia: "Gids",
    },
    items: {
      locationBlanes: [
        { title: "De hele Costa Brava per boot verkennen", description: "Routes, baaien en bestemmingen vanaf de haven van Blanes" },
        { title: "De 10 mooiste baaien van Blanes per boot", description: "Ontdek de mooiste baaien die alleen vanaf zee bereikbaar zijn" },
        { title: "Snorkeltocht per boot", description: "De beste snorkelbaaien bij Blanes" },
        { title: "Jetski huren zonder vaarbewijs", description: "Jetski-circuit en begeleide tocht vanuit Blanes" },
        { title: "Vaarroutes vanuit Blanes", description: "5 routes met interactieve kaarten" },
      ],
      locationLloret: [
        { title: "Mooiste baaien van de Costa Brava per boot", description: "De 10 spectaculairste baaien tussen Blanes en Tossa" },
        { title: "Boottocht bij zonsondergang", description: "Zonsondergang beleven op een boot" },
        { title: "Boten met vaarbewijs", description: "Vaar zelf naar Lloret en Tossa met de titulín" },
        { title: "Scooterverhuur in Lloret de Mar", description: "Verken de Costa Brava over de weg, scooters vanaf 45€/dag met verzekering inbegrepen" },
        { title: "Jetski huren bij Lloret", description: "Jetski-circuit en begeleide waterscootertocht vanuit Blanes, zonder vaarbewijs" },
      ],
      locationTossa: [
        { title: "Meer bestemmingen aan de Costa Brava", description: "Ontdek alle routes en baaien van de Costa Brava per boot" },
        { title: "Mooiste baaien van de Costa Brava per boot", description: "De 10 spectaculairste baaien tussen Blanes en Tossa" },
        { title: "Boten met vaarbewijs", description: "Bereik Tossa in 30 min met onze krachtige boten" },
        { title: "Vissen vanaf de boot", description: "Sportvissen in de wateren van de Costa Brava" },
        { title: "Jetski-tocht naar Tossa", description: "Begeleide jetski-route van Blanes naar Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Botenverhuur in Blanes", description: "Thuishaven met gratis parkeren en alle voorzieningen" },
        { title: "Tocht naar Lloret de Mar", description: "Spectaculaire stranden en baaien op 25 min varen" },
        { title: "Vaar naar Tossa de Mar", description: "Middeleeuwse Vila Vella en kristalheldere baaien op 30-45 min met vaarbewijs" },
        { title: "Mooiste baaien van de Costa Brava per boot", description: "De 10 spectaculairste baaien tussen Blanes en Tossa" },
      ],
      activitySnorkel: [
        { title: "Mooiste baaien van Blanes per boot", description: "Baaien met kristalhelder water, perfect om te snorkelen" },
        { title: "Boten met vaarbewijs", description: "Snorkelbaaien van Blanes tot Tossa, met de titulín" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
        { title: "Jetski-circuit", description: "Jetski-adrenaline zonder vaarbewijs voor de kust van Blanes" },
      ],
      activityFamilies: [
        { title: "Wat neem je mee op een boot", description: "Complete checklist voor je dag op zee" },
        { title: "Snorkeltocht", description: "Een perfecte activiteit voor kinderen" },
        { title: "Prijzen botenverhuur", description: "Bekijk tarieven per seizoen" },
      ],
      activitySunset: [
        { title: "Vaarroutes vanuit Blanes", description: "5 routes met interactieve kaarten" },
        { title: "Mooiste baaien van de Costa Brava per boot", description: "De 10 spectaculairste baaien tussen Blanes en Tossa" },
        { title: "Boten met vaarbewijs", description: "Het gouden uur vanaf je eigen motorboot, met de titulín" },
      ],
      activityFishing: [
        { title: "Boten met vaarbewijs", description: "Krachtige boten voor visgebieden" },
        { title: "Vaarroutes vanuit Blanes", description: "Ontdek de beste plekken" },
        { title: "Botenverhuur Costa Brava", description: "8 boten beschikbaar in Blanes" },
        { title: "Jetski-tocht", description: "Begeleide jetski-route van Blanes naar Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "Boot zonder vs. met vaarbewijs", description: "Complete vergelijkingsgids" },
        { title: "Boten voor gezinnen", description: "Een dag met het gezin, met de titulín of met schipper" },
        { title: "Wat neem je mee op de boot", description: "Checklist voor je dag op zee" },
        { title: "Jetski huren zonder vaarbewijs", description: "Jetski-circuit en begeleide tocht vanuit Blanes" },
      ],
      categoryLicensed: [
        { title: "Boot zonder vs. met vaarbewijs", description: "Complete vergelijkingsgids" },
        { title: "Vissen vanaf de boot", description: "Boten met vaarbewijs voor visgebieden" },
        { title: "Tocht naar Tossa de Mar", description: "Bereikbaar in 30 min met een boot met vaarbewijs" },
        { title: "De botenroute van Blanes naar Tossa", description: "Tijden, baaien en tips om hem zelf te varen" },
        { title: "Privé-excursie met schipper", description: "Zonder vaarbewijs en zonder sturen: de schipper brengt jullie naar Tossa" },
        { title: "Boat Club in Blanes", description: "Vaar met een maandelijkse bijdrage. Wachtlijst open" },
      ],
      jetskiHub: [
        { title: "Jetski-circuit", description: "Bestuur een jetski zonder vaarbewijs op een bewaakt circuit voor Blanes" },
        { title: "Begeleide jetski-tocht naar Tossa", description: "Begeleide route van Blanes naar Tossa de Mar met instructeur" },
        { title: "eFoil in Blanes", description: "Zweef boven het water op een elektrisch board, met instructeur en zonder vaarbewijs" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
      ],
      jetskiCircuito: [
        { title: "Jetski huren in Blanes", description: "Alle jetski-ervaringen zonder vaarbewijs" },
        { title: "Begeleide jetski-tocht naar Tossa", description: "Begeleide route van Blanes naar Tossa de Mar met instructeur" },
        { title: "eFoil in Blanes", description: "Zweef boven het water op een elektrisch board, met instructeur en zonder vaarbewijs" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
      ],
      jetskiExcursion: [
        { title: "Jetski huren in Blanes", description: "Alle jetski-ervaringen zonder vaarbewijs" },
        { title: "Jetski-circuit zonder vaarbewijs", description: "Eerste kennismaking op een bewaakt circuit voor Blanes" },
        { title: "Tocht naar Tossa de Mar", description: "Ontdek de Vila Vella en haar kristalheldere baaien" },
        { title: "eFoil in Blanes", description: "Zweef boven het water op een elektrisch board, met instructeur en zonder vaarbewijs" },
      ],
      efoilBlanes: [
        { title: "Jetski huren in Blanes", description: "Alle jetski-ervaringen zonder vaarbewijs" },
        { title: "Jetski-circuit", description: "Bestuur een jetski zonder vaarbewijs op een bewaakt circuit voor Blanes" },
        { title: "Begeleide jetski-tocht naar Tossa", description: "Begeleide route van Blanes naar Tossa de Mar met instructeur" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
      ],
      locationMalgrat: [
        { title: "Jetski huren in Blanes", description: "Jetski-circuit en begeleide tocht, op een paar minuten van Malgrat" },
        { title: "Jetski-circuit", description: "Bestuur een jetski zonder vaarbewijs op een bewaakt circuit voor Blanes" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
      ],
      locationSantaSusanna: [
        { title: "Jetski huren in Blanes", description: "Jetski-circuit en begeleide tocht, op een paar minuten van Santa Susanna" },
        { title: "Jetski-circuit", description: "Bestuur een jetski zonder vaarbewijs op een bewaakt circuit voor Blanes" },
        { title: "Botenverhuur Blanes", description: "Alles over een boot huren in de haven van Blanes" },
      ],
      scooters: [
        { title: "Boot huren in Lloret de Mar", description: "Spectaculaire stranden en baaien vanuit de haven van Blanes" },
        { title: "Boten met vaarbewijs", description: "Vaar zelf met de titulín, die je in 1 dag haalt zonder examen" },
        { title: "Jetski huren zonder vaarbewijs", description: "Circuit en begeleide jetski-tocht vanuit Blanes" },
        { title: "Tocht naar Tossa de Mar", description: "Ontdek de Vila Vella en haar kristalheldere baaien" },
      ],
      boatClub: [
        { title: "Boot huren in Blanes", description: "Alles over een boot huren in de haven van Blanes" },
        { title: "Boten met vaarbewijs", description: "Vaar zelf met je vaarbewijs" },
        { title: "Boot huren met schipper", description: "Privétocht met schipper vanuit de haven van Blanes" },
        { title: "Vaarbewijs (Titulín)", description: "Wat het is en wat je ermee mag varen" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Snorkelen per boot vanuit Blanes: de beste baaien | Costa Brava Rent a Boat',
        seoDescription: "Snorkelen per boot vanuit Blanes in Cala Sant Francesc, Sa Forcanera of Cala Treumal. Sinds 1 oktober 2026 met de titulín op onze motorboten of met schipper op de privé-excursie.",
        h1: 'Snorkelen per boot vanuit Blanes',
        intro: "Vanuit de haven van Blanes bereik je binnen enkele minuten varen baaien met kristalhelder water en rotsachtige bodems, perfect voor het snorkelen. Met de titulín vaar je een van onze motorboten, kies je je eigen baai, anker je en duik je op je eigen tempo het water in; zonder vaarbewijs ga je mee met schipper op de privé-excursie.",
        spotsTitle: 'Beste baaien om te snorkelen bij Blanes',
        spots: [
          {
            name: 'Cala Sant Francesc (Cala Bona)',
            description: 'Beschutte inham met pijnbomen aan de uitgang van Blanes, met rustig water en zijkanten vol leven: de beste eerste ankerplek om te snorkelen met het gezin.',
          },
          {
            name: 'Sa Forcanera',
            description: 'Kleine baai onder de kliffen van de Botanische Tuin Marimurtra, met diep en helder water, ideaal om boven rotsachtige bodems te zwemmen.',
          },
          {
            name: 'Cala Treumal',
            description: 'Op de grens tussen Blanes en Lloret, met een bodem van rotsen en zand die vissen aantrekt; goede ankerplaats beschut tegen de zuidwestenwind.',
          },
          {
            name: 'Punta de Santa Anna',
            description: 'Naast het kasteel van Sant Joan, rotsachtige wanden die in zee afdalen met uitstekend zicht om mediterrane fauna te observeren.',
          },
        ],
        boatsTitle: 'Welke boot kiezen om te snorkelen',
        boatsIntro: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of ga je mee met schipper. Met de titulín vaar je een van onze drie motorboten met vaarbewijs, voor 6 of 7 personen; op de privé-excursie met schipper, voor maximaal 6 personen, heeft niemand van de groep een vaarbewijs nodig.",
        practicalTitle: 'Praktische informatie',
        practicalBody: "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Al deze baaien liggen op enkele minuten van de haven. Neem je duikbril en snorkel mee, zonnebescherming en water. Denk eraan om op zand te ankeren, nooit op de posidonia-weiden.",
        faqTitle: 'Veelgestelde vragen',
        faq: [
          {
            q: 'Heb ik een vaarbewijs nodig om te snorkelen per boot vanuit Blanes?',
            a: "Ja: sinds 1 oktober 2026 heb je om zelf te varen minstens de Licencia de Navegación (titulín) nodig (te halen in 1 dag, zonder examen). Heeft niemand van de groep een vaarbewijs, dan brengt de privé-excursie met schipper jullie naar de baaien.",
          },
          {
            q: 'Is de snorkeluitrusting inbegrepen?',
            a: "We raden aan je eigen duikbril en snorkel mee te nemen, zo heb je een comfortabele pasvorm. Let op: brandstof is niet inbegrepen en wordt apart betaald op basis van het verbruik.",
          },
        ],
        ctaTitle: 'Reserveer je snorkeltocht in Blanes',
        ctaText: "Kies je datum en boot, met de titulín of met schipper, en beleef de beste snorkeldag in de baaien van Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Snorkelen per boot in Lloret de Mar: Cala Boadella en Banys | Costa Brava Rent a Boat',
        seoDescription: 'Ontdek de beste snorkelbaaien van Lloret de Mar per boot vanuit Blanes: Cala Boadella, Cala Banys, Cala dels Frares. Boot met vaarbewijs, ongeveer 25 minuten varen.',
        h1: 'Snorkelen per boot in Lloret de Mar',
        intro: 'Lloret de Mar verbergt enkele van de baaien met het beste water van de zuidelijke Costa Brava, waarvan velen alleen over zee bereikbaar zijn. Als je vanuit Blanes vertrekt, bereik je in ongeveer 25 minuten varen de rotsachtige plekjes waar je kunt snorkelen zonder de massa\'s van het strand.',
        spotsTitle: 'Beste baaien om te snorkelen in Lloret de Mar',
        spots: [
          {
            name: 'Cala Boadella',
            description: 'Een van de mooiste baaien van Lloret; het zuidelijke, rotsachtige uiteinde met helder water laat vissen zien zodra je je hoofd onder water steekt.',
          },
          {
            name: 'Cala Banys',
            description: 'Rotsachtige inham met donkere kliffen en diep water, een klassieker voor rotssnorkelen met goed zicht.',
          },
          {
            name: 'Cala dels Frares',
            description: 'Kleine baai met kiezelstenen omringd door verticale wanden, schuilplaats voor mediterrane fauna ideaal om rustig te zwemmen.',
          },
          {
            name: 'Santa Cristina',
            description: 'Brede zandbaai met rotsachtige uiteinden; de zijkanten bieden gemakkelijk en veilig snorkelen, perfect voor beginners.',
          },
        ],
        boatsTitle: 'Welke boot kiezen om Lloret te bereiken',
        boatsIntro: "Om de baaien van Lloret te bereiken heb je een van onze boten met vaarbewijs nodig, die je vaart met de titulín, of de privé-excursie met schipper. Ze leggen de afstand vanuit Blanes af in ongeveer 25 minuten en geven je de vrijheid om meerdere baaien in één tocht te bezoeken.",
        practicalTitle: 'Praktische informatie',
        practicalBody: 'Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. De tocht naar de baaien van Lloret duurt ongeveer 25 minuten rustig varen langs de kust. Neem je duikbril en snorkel mee, zonnebescherming en water. Anker op zand, nooit op de posidonia-weiden.',
        faqTitle: 'Veelgestelde vragen',
        faq: [
          {
            q: 'Hoe lang duurt het van Blanes naar de baaien van Lloret per boot?',
            a: 'Ongeveer 25 minuten rustig varen langs de kust, afhankelijk van de baai en de staat van de zee.',
          },
          {
            q: 'Welke baaien van Lloret zijn het beste om te snorkelen?',
            a: 'Cala Boadella, Cala Banys en Cala dels Frares vallen op door hun rotsachtige bodem en de helderheid van het water.',
          },
        ],
        ctaTitle: 'Reserveer je snorkeltocht in Lloret de Mar',
        ctaText: 'Kies je datum en boot met vaarbewijs, en ontdek de snorkelbaaien van Lloret met vertrek vanuit Blanes.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Snorkelen per boot in Tossa de Mar: ongerepte baaien en beschermde wateren | Costa Brava Rent a Boat',
        seoDescription: 'Snorkel in het heldere water van Tossa de Mar: La Mar Menuda, Cala Giverola, Cala Pola. Boottocht met vaarbewijs vanuit Blanes, 30-45 minuten varen.',
        h1: 'Snorkelen per boot in Tossa de Mar',
        intro: 'Tossa de Mar is een van de beste snorkelbestemmingen aan de Costa Brava: een deel van de kustlijn is beschermd, met rotsachtige bodems en weiden vol leven. Vanuit Blanes is het ongeveer 30-45 minuten varen met een boot met vaarbewijs naar de meest ongerepte baaien.',
        spotsTitle: 'Beste baaien om te snorkelen in Tossa de Mar',
        spots: [
          {
            name: 'La Mar Menuda',
            description: 'Naast de oude binnenstad, een baai met beschut water en rotsachtige bodem, zeer gewaardeerd door duikers en snorkelaars vanwege de rijke fauna.',
          },
          {
            name: 'Cala Giverola',
            description: 'Diepe baai ingeklemd tussen bergen, met bijzonder helder water en rotsachtige wanden perfect om zwemmend vissen te observeren.',
          },
          {
            name: 'Cala Pola',
            description: 'Beschermde natuurlijke omgeving ten noorden van Tossa, met een bodem van rotsen en zand en uitstekende helderheid.',
          },
          {
            name: 'Cala Futadera',
            description: 'Ongerepte baai zonder toegang per auto, alleen over zee of via een pad; schoon en rustig water, een exclusieve snorkelankerplek.',
          },
        ],
        boatsTitle: 'Welke boot kiezen om Tossa te bereiken',
        boatsIntro: "Tossa ligt op 30-45 minuten van Blanes met een van onze boten met vaarbewijs, die je vaart met de titulín, of met de privé-excursie met schipper. Zo kun je de dag besteden aan het verkennen van meerdere baaien.",
        practicalTitle: 'Praktische informatie',
        practicalBody: 'Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. De vaartocht naar Tossa duurt 30-45 minuten; daarom is het aan te raden om periodes van 4 uur of meer te reserveren om rustig van de bestemming te genieten. Neem je duikbril en snorkel mee, zonnebescherming en water. Respecteer de beschermde zones en anker alleen op zand.',
        faqTitle: 'Veelgestelde vragen',
        faq: [
          {
            q: 'Kun je van Blanes naar Tossa met een boot zonder vaarbewijs?',
            a: "Nee. Sinds 1 oktober 2026 heb je om te huren minstens de Licencia de Navegación (titulín) nodig; daarmee ben je in 30-45 minuten vanuit Blanes in Tossa. Zonder vaarbewijs kun je met schipper mee op de privé-excursie.",
          },
          {
            q: 'Waarom is Tossa goed om te snorkelen?',
            a: 'Een deel van de kustlijn is beschermd, met zeer goed bewaarde rotsachtige bodems en weiden; baaien als La Mar Menuda of Giverola bieden uitstekend zicht.',
          },
        ],
        ctaTitle: 'Reserveer je snorkeltocht in Tossa de Mar',
        ctaText: 'Kies je datum en boot met vaarbewijs, en besteed de dag aan de beschermde baaien van Tossa met vertrek vanuit Blanes.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Snorkelen per boot langs de Costa Brava: de beste baaien vanuit Blanes | Costa Brava Rent a Boat',
        seoDescription: "Verken per boot de beste snorkelbaaien van de zuidelijke Costa Brava, van Blanes tot Tossa de Mar, met de titulín op onze motorboten of met schipper op de privé-excursie.",
        h1: 'Snorkelen per boot langs de Costa Brava',
        intro: 'Het zuidelijke deel van de Costa Brava, van Blanes tot Tossa de Mar, concentreert tientallen baaien met rotsachtige bodems en helder water, ideaal om te snorkelen. Vanuit de haven van Blanes kun je kiezen tussen een korte tocht naar de dichtstbijzijnde baaien of een hele dag de kust verkennen.',
        spotsTitle: 'Onmisbare snorkelbaaien aan de zuidelijke Costa Brava',
        spots: [
          {
            name: 'Cala Sant Francesc (Blanes)',
            description: "De meest toegankelijke, beschutte en familievriendelijke baai: het perfecte startpunt, op enkele minuten van de haven.",
          },
          {
            name: 'Cala Boadella (Lloret)',
            description: 'Rotsachtig hoekje met helder water, een van de beste snorkelplaatsen van het middelste deel van de kust.',
          },
          {
            name: 'Cala Giverola (Tossa)',
            description: 'Diepe baai met kristalhelder water tussen bergen, al aan het noordelijke uiteinde van de route.',
          },
          {
            name: 'Cala Pola (Tossa)',
            description: 'Beschermde natuurlijke omgeving met bodem van rotsen en zand, een beloning voor wie de volledige oversteek maakt.',
          },
        ],
        boatsTitle: 'Welke boot kiezen afhankelijk van hoe ver je wilt gaan',
        boatsIntro: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of ga je mee met schipper. Onze motorboten met vaarbewijs geven je de vrijheid om op één dag baaien van Blanes, Lloret en Tossa te combineren; op de privé-excursie vaart onze schipper de route.",
        practicalTitle: 'Praktische informatie',
        practicalBody: "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Met een boot met vaarbewijs ben je in ongeveer 25 minuten in Lloret en in 30-45 minuten in Tossa. Neem je duikbril en snorkel mee, zonnebescherming en water. Anker altijd op zand, nooit op posidonia.",
        faqTitle: 'Veelgestelde vragen',
        faq: [
          {
            q: 'Welk deel van de Costa Brava kan ik in één tocht afleggen?',
            a: "Met een boot met vaarbewijs of met de privé-excursie met schipper kun je baaien van Blanes, Lloret en Tossa op één dag combineren.",
          },
          {
            q: 'Wat is de beste tijd om te snorkelen?',
            a: 'Van juni tot september is de zee warmer en helderder; juli en augustus bieden de beste omstandigheden, juni of september rustigere baaien.',
          },
        ],
        ctaTitle: 'Reserveer je snorkelroute langs de Costa Brava',
        ctaText: 'Kies je boot naar gelang hoe ver je wilt gaan en ontdek de beste baaien van de kust met vertrek vanuit Blanes.',
      },
      families__locationBlanes: {
        seoTitle: "Boot huren voor gezinnen in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Een dagje varen met het gezin vanuit Blanes: rustige baaien, ondiep water en ruime, stabiele boten tot 7 plaatsen. Met de titulín of met schipper op de privé-excursie.",
        h1: "Boot huren voor gezinnen in Blanes",
        intro:
          "Een dagje varen met het gezin vanuit de haven van Blanes is een van de leukste plannen van de Costa Brava: beschutte baaien op enkele minuten afstand, rustig water waar de kinderen kalm kunnen zwemmen en ruime, stabiele boten. Met de titulín sta je zelf aan het roer; met schipper hoeven jullie alleen te genieten.",
        spotsTitle: "Beste baaien voor gezinnen in de buurt van Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Zandstrandje beschut door pijnbomen, met rustig en ondiep water aan de oever: de favoriet voor gezinnen met kleine kinderen." },
          { name: "Cala Treumal", description: "Klein baaitje van zand en rots tussen Blanes en Lloret, beschut tegen de wind, ideaal om te ankeren en te zwemmen zonder golfslag." },
          { name: "Baai van Blanes en Sa Palomera", description: "Het grote strand van Blanes naast de rots van Sa Palomera, met voorzieningen dichtbij en open maar rustig water voor een eerste duik zonder ver van de haven te gaan." },
        ],
        boatsTitle: "Welke boot kiezen voor een gezinsuitje",
        boatsIntro:
          "Voor gezinnen raden we ruime en stabiele boten aan, voor 6 of 7 personen. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of ga je mee met schipper op de privé-excursie, waarbij niemand van de groep een vaarbewijs nodig heeft.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. We hebben reddingsvesten in alle maten aan boord, ook voor kinderen. Neem zonnebescherming, een pet, water en wat te eten mee. De baaien dicht bij Blanes liggen op enkele minuten van de haven.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Is varen met kinderen veilig?", a: "Ja. We hebben reddingsvesten voor kinderen aan boord, de nabije baaien zijn rustig en ondiep, en we leggen je de bediening en de veiligheid uit voor je vertrekt." },
          { q: "Heb ik een vaarbewijs nodig voor een gezinsuitje vanuit Blanes?", a: "Ja: sinds 1 oktober 2026 heeft wie vaart minstens de Licencia de Navegación (titulín) nodig (te halen in 1 dag, zonder examen). Heeft niemand van het gezin een vaarbewijs, dan is de privé-excursie met schipper de optie: onze schipper vaart de boot." },
        ],
        ctaTitle: "Reserveer je dagje varen met het gezin in Blanes",
        ctaText: "Kies datum en boot, en geniet van een dag op zee met je dierbaren met vertrek vanuit de haven van Blanes.",
      },
      families__locationLloret: {
        seoTitle: "Boot huren voor gezinnen in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Dagje varen met het gezin in Lloret de Mar met vertrek vanuit Blanes (~25 min met een boot met vaarbewijs): zandstranden, rustige baaien en ruime boten tot 7 plaatsen.",
        h1: "Boot huren voor gezinnen in Lloret de Mar",
        intro:
          "Lloret de Mar combineert ruime zandstranden en beschutte baaien, perfect voor een dagje met het gezin. Met vertrek vanuit Blanes kom je er in zo'n 25 minuten rustig varen en doe je de stranden aan met de vrijheid om te ankeren waar je wilt.",
        spotsTitle: "Beste stranden en baaien voor gezinnen in Lloret",
        spots: [
          { name: "Santa Cristina", description: "Ruim strand met fijn zand, rustig water en voorzieningen dichtbij, een van de meest comfortabele van de streek om met kinderen te gaan." },
          { name: "Cala Boadella", description: "Baai van zand en rots omringd door pijnbomen, met helder water en beschutte zones, ideaal om met het gezin te zwemmen." },
          { name: "Platja de Fenals", description: "Ruim en beschut strand met een zachte helling, perfect om dichtbij te ankeren en de dag door te brengen met de allerkleinsten." },
        ],
        boatsTitle: "Welke boot kiezen om met het gezin naar Lloret te varen",
        boatsIntro:
          "Lloret ligt voorbij de 2 zeemijl, dus je komt er met een van onze boten met vaarbewijs. Ze zijn ruim en stabiel (de Pacific Craft 625 biedt plaats aan tot 7 personen) en overbruggen het traject vanuit Blanes in zo'n 25 minuten.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Het traject tot Lloret duurt zo'n 25 minuten. We hebben reddingsvesten in alle maten aan boord; neem zonnebescherming, een pet, water en wat te eten mee.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Hoelang duurt het van Blanes naar Lloret per boot?", a: "Zo'n 25 minuten rustig varen langs de kust met een boot met vaarbewijs." },
          { q: "Welk strand van Lloret is het beste met kinderen?", a: "Santa Cristina en Fenals, vanwege hun zand, rustig water en nabije voorzieningen." },
        ],
        ctaTitle: "Reserveer je dagje varen met het gezin in Lloret",
        ctaText: "Kies datum en een boot met vaarbewijs, en geniet met het gezin van de stranden van Lloret met vertrek vanuit Blanes.",
      },
      families__locationTossa: {
        seoTitle: "Boot huren voor gezinnen in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Dagje varen met het gezin in Tossa de Mar vanuit Blanes (30-45 min met een boot met vaarbewijs): de Platja Gran, beschutte baaien en ruime boten tot 7 plaatsen.",
        h1: "Boot huren voor gezinnen in Tossa de Mar",
        intro:
          "Tossa de Mar schenkt gezinnen een onvergetelijk plaatje: de middeleeuwse Vila Vella boven de zee en baaien met helder water. Vanuit Blanes is het zo'n 30-45 minuten varen met een boot met vaarbewijs, ideaal voor een uitstapje van een hele dag.",
        spotsTitle: "Beste stranden en baaien voor gezinnen in Tossa",
        spots: [
          { name: "Platja Gran de Tossa", description: "Het hoofdstrand, van zand en aan de voet van het kasteel; rustig water en alle voorzieningen voor een comfortabele dag met kinderen." },
          { name: "La Mar Menuda", description: "Beschutte baai naast de oude stadskern, met kalm water, perfect om te ankeren en met het gezin te zwemmen." },
          { name: "Cala Llevadó", description: "Natuurlijke omgeving van pijnbomen en kristalhelder water; een rustigere baai voor wie de drukte wil ontvluchten." },
        ],
        boatsTitle: "Welke boot kiezen om met het gezin naar Tossa te varen",
        boatsIntro:
          "Tossa ligt op 30-45 minuten van Blanes met een van onze boten met vaarbewijs, ruim en tot 7 plaatsen, die je vaart met de titulín; jullie kunnen ook met schipper mee op de privé-excursie. Het is aan te raden een halve dag of langer te reserveren.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Het varen tot Tossa duurt 30-45 minuten. We hebben reddingsvesten in alle maten aan boord; neem zonnebescherming, een pet, water en eten voor de dag mee.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Kun je met het gezin naar Tossa met een boot zonder vaarbewijs?", a: "Nee. Sinds 1 oktober 2026 heb je om te huren minstens de Licencia de Navegación (titulín) nodig; daarmee zijn jullie in 30-45 minuten vanuit Blanes in Tossa. Zonder vaarbewijs kunnen jullie met schipper mee op de privé-excursie." },
          { q: "Is het een goed plan voor een hele dag?", a: "Ja: vanwege de afstand reserveer je het beste een halve of hele dag en combineer je de Platja Gran met een nabijgelegen baai." },
        ],
        ctaTitle: "Reserveer je dagje varen met het gezin in Tossa",
        ctaText: "Kies datum en een boot met vaarbewijs, en beleef een dag met het gezin in Tossa de Mar met vertrek vanuit Blanes.",
      },
      families__locationCostaBrava: {
        seoTitle: "Boot huren voor gezinnen aan de Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Dagje varen met het gezin langs de zuidelijke Costa Brava vanuit Blanes: rustige baaien en zandstranden van Blanes tot Tossa, met de titulín op onze motorboten of met schipper op de privé-excursie.",
        h1: "Boot huren voor gezinnen langs de Costa Brava",
        intro:
          "De zuidelijke Costa Brava, van Blanes tot Tossa de Mar, is gemaakt om met het gezin van te genieten: beschutte baaien, zandstranden en rustig water. Vanuit de haven van Blanes kies je tussen een korte tocht naar de nabije baaien of een hele dag de kust verkennen.",
        spotsTitle: "Onmisbare baaien en stranden voor gezinnen",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "De meest toegankelijke en beschutte, op enkele minuten van de haven: het perfecte plan om met kinderen te beginnen." },
          { name: "Santa Cristina (Lloret)", description: "Groot zandstrand met voorzieningen en rustig water, in het middelste deel van de kust." },
          { name: "Platja Gran de Tossa", description: "Zand aan de voet van de middeleeuwse Vila Vella, een beloning voor wie de volledige oversteek maakt met een boot met vaarbewijs." },
        ],
        boatsTitle: "Welke boot kiezen naar gelang hoe ver je wilt gaan",
        boatsIntro:
          "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of ga je mee met schipper. Onze motorboten met vaarbewijs, ruim en tot 7 plaatsen, komen tot Lloret en Tossa; de privé-excursie met schipper is voor maximaal 6 personen.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Met een boot met vaarbewijs ben je in ongeveer 25 minuten in Lloret en in 30-45 minuten in Tossa. We hebben reddingsvesten in alle maten aan boord.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Welk traject kunnen we met het gezin in één dag afleggen?", a: "Met een boot met vaarbewijs of met de privé-excursie met schipper: baaien van Blanes, Lloret en Tossa op één dag." },
          { q: "Wat is de beste tijd om met kinderen te gaan?", a: "Van juni tot september, met een warmere en rustigere zee; juli en augustus bieden de beste zwemomstandigheden." },
        ],
        ctaTitle: "Reserveer je dagje varen met het gezin langs de Costa Brava",
        ctaText: "Kies je boot naar gelang hoe ver je wilt gaan en geniet met het gezin van de kust met vertrek vanuit Blanes.",
      },
      sunset__locationBlanes: {
        seoTitle: "Boottocht bij zonsondergang in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Vaar laat in de namiddag vanuit Blanes en geniet van het gouden licht over de kust, de rots van Sa Palomera en de baai. Rustige boottocht, met de titulín of met schipper.",
        h1: "Boottocht bij zonsondergang in Blanes",
        intro:
          "Laat in de namiddag, wanneer het licht goudkleurig wordt, toont de kust van Blanes haar mooiste gezicht vanaf zee. Een rustige boottocht met vertrek vanuit de haven van Blanes om de rots van Sa Palomera en de kliffen te zien oplichten in de laatste zonnestralen.",
        spotsTitle: "Beste plekjes voor de zonsondergang in de buurt van Blanes",
        spots: [
          { name: "Sa Palomera", description: "De rots die het begin van de Costa Brava markeert; met het lage licht kleuren haar silhouet en de baai van Blanes in warme tinten." },
          { name: "Kliffen van Marimurtra", description: "De rotswanden onder de Botanische Tuin, bijzonder fotogeniek wanneer de zon de kust streelt." },
          { name: "Baai van Blanes", description: "Rustig water tegenover het dorp, perfect om te ankeren, te proosten en te zien hoe de lichten van de haven aangaan." },
        ],
        boatsTitle: "Welke boot kiezen voor de zonsondergang",
        boatsIntro:
          "Voor de zonsondergang raden we een korte en ontspannen tocht dicht bij Blanes aan. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) een van onze motorboten, of ga je mee met schipper op de privé-excursie.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, met vertrektijden tot 20:00 uur vanuit de haven van Blanes; de late namiddag is de tijdspanne met het mooiste licht. Aan de Costa Brava gaat de zon achter de kust onder, dus je geniet meer van het gouden licht en de verlichte kliffen dan van de zonsondergang boven het water. Neem een licht jasje mee: tegen het einde van de namiddag koelt het af.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Hoe laat vertrek je voor de zonsondergang?", a: "We varen tot 20:00 uur; de late namiddag biedt het gouden licht. We raden je aan 1 of 2 uur aan het einde van de dag te reserveren." },
          { q: "Heb ik een vaarbewijs nodig?", a: "Ja: sinds 1 oktober 2026 heb je minstens de Licencia de Navegación (titulín) nodig (te halen in 1 dag, zonder examen). Zonder vaarbewijs kun je met schipper mee op de privé-excursie." },
        ],
        ctaTitle: "Reserveer je tocht bij zonsondergang in Blanes",
        ctaText: "Kies datum en boot, en geniet van het gouden uur op zee met vertrek vanuit de haven van Blanes.",
      },
      sunset__locationLloret: {
        seoTitle: "Boottocht bij zonsondergang in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Zonsondergang per boot in Lloret de Mar met vertrek vanuit Blanes (~25 min met een boot met vaarbewijs): gouden licht over de kliffen van Cala Banys en het kasteel van Lloret.",
        h1: "Boottocht bij zonsondergang in Lloret de Mar",
        intro:
          "De kust van Lloret de Mar, met haar kliffen en haar kasteel boven de zee, wordt spectaculair laat in de namiddag. Met vertrek vanuit Blanes in zo'n 25 minuten met een boot met vaarbewijs kom je op tijd voor het mooiste licht van de dag.",
        spotsTitle: "Beste plekjes voor de zonsondergang in Lloret",
        spots: [
          { name: "Cala Banys", description: "Donkere kliffen en rotsachtige hoekjes die met het lage licht een van de meest dramatische beelden van de streek opleveren." },
          { name: "Castell d'en Plaja", description: "Het iconische kasteel boven het strand van Lloret, prachtig gezien vanaf zee wanneer het tegen de avond verlicht wordt." },
          { name: "Santa Cristina", description: "Ruime en beschutte baai, ideaal om rustig te ankeren en te zien hoe het gouden licht de pijnbomen baadt." },
        ],
        boatsTitle: "Welke boot kiezen om bij zonsondergang naar Lloret te varen",
        boatsIntro:
          "Lloret ligt voorbij de 2 zeemijl, dus de tocht maak je met een van onze boten met vaarbewijs, comfortabel en met een goed zonnedek. Ze overbruggen het traject vanuit Blanes in zo'n 25 minuten.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, met vertrektijden tot 20:00 uur vanuit de haven van Blanes. Aan de Costa Brava gaat de zon achter de kust onder: je geniet van het gouden licht over de kliffen en het kasteel meer dan van de zonsondergang boven zee. Neem een licht jasje mee voor de terugtocht.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Hoelang duurt het van Blanes naar Lloret bij zonsondergang?", a: "Zo'n 25 minuten met een boot met vaarbewijs; het is aan te raden met wat marge te vertrekken om het mooiste licht te benutten." },
          { q: "Zie je de zonsondergang boven de zee?", a: "Aan deze kust gaat de zon achter het land onder, niet boven het water; het mooie is het gouden licht en de verlichte kliffen en het kasteel." },
        ],
        ctaTitle: "Reserveer je tocht bij zonsondergang in Lloret",
        ctaText: "Kies datum en een boot met vaarbewijs, en beleef het gouden uur aan de kust van Lloret met vertrek vanuit Blanes.",
      },
      sunset__locationTossa: {
        seoTitle: "Boottocht bij zonsondergang in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Zonsondergang per boot in Tossa de Mar vanuit Blanes (30-45 min met een boot met vaarbewijs): de verlichte middeleeuwse Vila Vella en het gouden licht over de baaien.",
        h1: "Boottocht bij zonsondergang in Tossa de Mar",
        intro:
          "Weinig beelden van de Costa Brava evenaren de Vila Vella van Tossa de Mar, verlicht tegen de avond en gezien vanaf zee. Vanuit Blanes is het zo'n 30-45 minuten varen met een boot met vaarbewijs naar dit unieke decor.",
        spotsTitle: "Beste plekjes voor de zonsondergang in Tossa",
        spots: [
          { name: "Vila Vella", description: "De middeleeuwse stadsmuren boven de zee, die bij het vallen van de avond oplichten in warme tinten: het meest iconische beeld van Tossa." },
          { name: "La Mar Menuda", description: "Beschutte baai naast de oude stadskern, perfect om te ankeren en de kust te aanschouwen in het lage licht." },
          { name: "Cala Giverola", description: "Diepe baai tussen bergen, met rustig water, ideaal voor een serene ankerstop voor de terugtocht." },
        ],
        boatsTitle: "Welke boot kiezen om bij zonsondergang naar Tossa te varen",
        boatsIntro:
          "Voor de tocht naar Tossa gebruiken we onze boten met vaarbewijs, comfortabel en met een goed zonnedek, die je vaart met de titulín; je kunt ook met schipper mee op de privé-excursie. Het traject vanuit Blanes duurt 30-45 minuten.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, met vertrektijden tot 20:00 uur vanuit de haven van Blanes. Vanwege de afstand (30-45 min) plan je het vertrek zo dat je het laatste licht benut en rustig terugkeert. Aan deze kust gaat de zon achter het land onder: het spectaculaire is de verlichte Vila Vella. Neem een licht jasje mee.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Is er tijd om bij zonsondergang heen en terug naar Tossa te varen?", a: "Ja, mits goed gepland: het is 30-45 minuten per traject, dus reserveer best meerdere uren en vertrek met marge." },
          { q: "Wat maakt de zonsondergang in Tossa bijzonder?", a: "De middeleeuwse Vila Vella boven de zee, die bij het vallen van de avond verlicht wordt en op een unieke manier vanaf de boot te zien is." },
        ],
        ctaTitle: "Reserveer je tocht bij zonsondergang in Tossa",
        ctaText: "Kies datum en een boot met vaarbewijs, en aanschouw de verlichte Vila Vella vanaf zee met vertrek vanuit Blanes.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Boottocht bij zonsondergang langs de Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Zonsondergang per boot langs de zuidelijke Costa Brava vanuit Blanes: gouden licht over kliffen, baaien en de Vila Vella van Tossa. Met de titulín op onze motorboten of met schipper op de privé-excursie.",
        h1: "Boottocht bij zonsondergang langs de Costa Brava",
        intro:
          "De zuidelijke Costa Brava, van Blanes tot Tossa, biedt laat in de namiddag een opeenvolging van kliffen, baaien en dorpen die oplichten in het gouden licht. Vanuit de haven van Blanes kies je tussen een korte tocht dichtbij of een langere tocht langs de kust.",
        spotsTitle: "Beste plekjes van de kust bij zonsondergang",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "De rots die de Costa Brava opent, op enkele minuten van de haven: het eenvoudigste plan voor het gouden uur." },
          { name: "Cala Banys (Lloret)", description: "Dramatische kliffen die opvallen in het lage licht, in het middelste deel van de kust." },
          { name: "Vila Vella (Tossa)", description: "De verlichte middeleeuwse stadsmuren boven de zee, de beloning van de volledige oversteek met een boot met vaarbewijs." },
        ],
        boatsTitle: "Welke boot kiezen naar gelang hoe ver je wilt gaan",
        boatsIntro:
          "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of ga je mee met schipper. Met onze motorboten met vaarbewijs vaar je het traject tot Lloret en Tossa; op de privé-excursie vaart onze schipper de tocht.",
        practicalTitle: "Praktische informatie",
        practicalBody:
          "Seizoen van april tot oktober, met vertrektijden tot 20:00 uur vanuit de haven van Blanes. Aan deze kust gaat de zon achter het land onder: je geniet van het gouden licht en de verlichte dorpen en kliffen. Met een boot met vaarbewijs kom je tot Lloret of Tossa. Neem een licht jasje mee.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Waar zie je de mooiste zonsondergang vanaf de boot?", a: "Dicht bij Blanes, Sa Palomera; op het volledige traject is de verlichte Vila Vella van Tossa het meest spectaculair." },
          { q: "Heb ik een boot met vaarbewijs nodig?", a: "Ja: sinds 1 oktober 2026 vaar je al onze huurboten met minstens de Licencia de Navegación (titulín). Heb je geen vaarbewijs, ga dan met schipper mee op de privé-excursie." },
        ],
        ctaTitle: "Reserveer je tocht bij zonsondergang langs de Costa Brava",
        ctaText: "Kies je boot naar gelang hoe ver je wilt gaan en jaag het gouden uur na met vertrek vanuit Blanes.",
      },
      fishing__locationBlanes: {
        seoTitle: "Boot huren om te vissen in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Ga vissen per boot vanuit Blanes met onze boten met vaarbewijs. Wateren en rotsachtige bodems voor de kust. Je hebt een vergunning voor recreatieve visserij nodig; wij informeren je.",
        h1: "Boot huren om te vissen in Blanes",
        intro:
          "Per boot gaan vissen vanuit de haven van Blanes is een geweldige manier om te genieten van de zee van de Costa Brava. We verhuren je een boot met vaarbewijs waarmee je de nabije wateren en bodems langs de kust kunt bereiken voor een dag recreatieve visserij.",
        spotsTitle: "Visgebieden in de buurt van Blanes",
        spots: [
          { name: "Wateren voor Sa Palomera", description: "De omgeving van de rots, met rotsachtige bodems waar rotsvissen op korte afstand van de haven gebruikelijk is." },
          { name: "Rotsachtige bodems van de kust van Blanes", description: "Stroken rots en zand voor de kustlijn, toegankelijk voor een rustig uitje van een halve dag." },
          { name: "Buitenzone van de baai", description: "Iets dieper water voor wie geluk wil beproeven buiten de luwte van de baai, altijd binnen de regelgeving." },
        ],
        boatsTitle: "Welke boot kiezen om te vissen",
        boatsIntro:
          "Om te vissen gebruiken we onze boten met vaarbewijs, die je vaart met de titulín: ze hebben de autonomie en het bereik om je tussen visgebieden te verplaatsen en de dag comfortabel door te brengen.",
        practicalTitle: "Praktische informatie en regelgeving",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Om te vissen heb je de vergunning voor recreatieve visserij van Catalonië nodig, die de verantwoordelijkheid van de klant is. Respecteer de minimummaten, de beschermde soorten en de gereguleerde zones. De visuitrusting is niet inbegrepen.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Heb ik een vergunning nodig om vanaf de boot te vissen?", a: "Ja. Recreatieve visserij in Catalonië vereist een vergunning, die de klant aanvraagt en aanlevert. De boothuur omvat deze niet." },
          { q: "Is er visuitrusting aan boord?", a: "Nee, de visuitrusting is niet inbegrepen; we verhuren je de boot met vaarbewijs voor je uitje." },
        ],
        ctaTitle: "Reserveer je visuitje in Blanes",
        ctaText: "Kies datum en een boot met vaarbewijs, en bereid je dag recreatieve visserij voor met vertrek vanuit de haven van Blanes.",
      },
      fishing__locationLloret: {
        seoTitle: "Boot huren om te vissen in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Recreatieve visserij per boot in Lloret de Mar vanuit Blanes (~25 min met een boot met vaarbewijs). Rotsachtige bodems voor de kust. Visvergunning ten laste van de klant.",
        h1: "Boot huren om te vissen in Lloret de Mar",
        intro:
          "De kust van Lloret de Mar, met kliffen en rotsachtige bodems, biedt goede gebieden voor recreatieve visserij. Met vertrek vanuit Blanes met een boot met vaarbewijs kom je er in zo'n 25 minuten en heb je autonomie om je tussen punten te verplaatsen.",
        spotsTitle: "Visgebieden in de buurt van Lloret",
        spots: [
          { name: "Bodems van Cala Banys", description: "Strook van kliffen en rots waar rotsvissen gebruikelijk is, voor de kust van Lloret." },
          { name: "Wateren van Fenals", description: "Iets meer open zone naast de punt van Fenals, om verschillende technieken op één dag te proberen." },
          { name: "Kustlijn tussen Lloret en Tossa", description: "Rotsachtige en weinig verstedelijkte kust met interessante bodems, altijd met respect voor de gereguleerde zones." },
        ],
        boatsTitle: "Welke boot kiezen om naar Lloret te varen om te vissen",
        boatsIntro:
          "Lloret ligt voorbij de 2 zeemijl, dus je komt er met een van onze boten met vaarbewijs, met autonomie om je tussen visgebieden te verplaatsen. Het traject vanuit Blanes duurt zo'n 25 minuten.",
        practicalTitle: "Praktische informatie en regelgeving",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Je hebt de vergunning voor recreatieve visserij van Catalonië nodig (ten laste van de klant). Respecteer minimummaten, beschermde soorten en gereguleerde zones. De visuitrusting is niet inbegrepen.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Hoelang duurt het van Blanes naar Lloret per boot?", a: "Zo'n 25 minuten met een boot met vaarbewijs, die we gebruiken voor de visuitjes." },
          { q: "Heb ik een visvergunning nodig?", a: "Ja, de vergunning voor recreatieve visserij van Catalonië levert de klant aan; de boothuur omvat deze niet." },
        ],
        ctaTitle: "Reserveer je visuitje in Lloret",
        ctaText: "Kies datum en een boot met vaarbewijs, en bereid je visdag voor de kust van Lloret voor met vertrek vanuit Blanes.",
      },
      fishing__locationTossa: {
        seoTitle: "Boot huren om te vissen in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Recreatieve visserij per boot bij Tossa de Mar vanuit Blanes (30-45 min met een boot met vaarbewijs). Let op: een deel van de kustlijn is een beschermd reservaat waar vissen beperkt is.",
        h1: "Boot huren om te vissen in Tossa de Mar",
        intro:
          "De wateren van Tossa de Mar zijn beroemd om hun rijkdom, voor een groot deel dankzij hun bescherming. Vanuit Blanes is het zo'n 30-45 minuten met een boot met vaarbewijs, maar houd er goed rekening mee dat een deel van deze kustlijn een beschermde zone is waar vissen beperkt is.",
        spotsTitle: "Visgebieden en beschermde gebieden in Tossa",
        spots: [
          { name: "Wateren buiten het reservaat", description: "Recreatieve visserij is alleen mogelijk buiten de beschermde zones; informeer je over de geldende grenzen voor je je lijn uitzet." },
          { name: "Kustlijn tussen Lloret en Tossa", description: "Stroken rots buiten het beschermde gebied waar rotsvissen met vergunning is toegestaan." },
          { name: "Zeereservaat van Tossa (beschermd)", description: "Een strook van haar kustlijn is beschermd en vissen is beperkt of verboden: respecteer dit altijd." },
        ],
        boatsTitle: "Welke boot kiezen om naar Tossa te varen",
        boatsIntro:
          "De tocht naar Tossa maak je met een van onze boten met vaarbewijs, met autonomie voor de dag. Het traject vanuit Blanes duurt 30-45 minuten.",
        practicalTitle: "Praktische informatie en regelgeving",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Een deel van de kustlijn van Tossa is een beschermde zone waar vissen beperkt is: respecteer de grenzen ervan. Je hebt de vergunning voor recreatieve visserij van Catalonië nodig (ten laste van de klant) en je moet maten en soorten respecteren. De visuitrusting is niet inbegrepen.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Mag je vissen in Tossa de Mar?", a: "Alleen buiten de beschermde zones en met een vergunning voor recreatieve visserij. Een deel van de kustlijn is een reservaat waar vissen beperkt of verboden is." },
          { q: "Kom je er met een boot zonder vaarbewijs?", a: "Nee. Sinds 1 oktober 2026 heb je om te huren minstens de Licencia de Navegación (titulín) nodig; daarmee ben je er in 30-45 minuten vanuit Blanes." },
        ],
        ctaTitle: "Reserveer je visuitje bij Tossa",
        ctaText: "Kies datum en een boot met vaarbewijs, respecteer de beschermde zones en bereid je visdag voor met vertrek vanuit Blanes.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Boot huren om te vissen aan de Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Recreatieve visserij per boot langs de zuidelijke Costa Brava vanuit Blanes. Boten met vaarbewijs om je tussen zones te verplaatsen. Visvergunning ten laste van de klant; respecteer de beschermde gebieden.",
        h1: "Boot huren om te vissen langs de Costa Brava",
        intro:
          "De zuidelijke Costa Brava, van Blanes tot Tossa, wisselt rotsachtige bodems, kapen en open water af die haar tot een goede bestemming voor recreatieve visserij maken. Vanuit de haven van Blanes verhuren we je een boot met vaarbewijs om je tussen de verschillende zones te verplaatsen.",
        spotsTitle: "Visgebieden aan de zuidelijke Costa Brava",
        spots: [
          { name: "Wateren voor Blanes", description: "Rotsachtige bodems dicht bij de haven, het eenvoudigste startpunt voor een uitje van een halve dag." },
          { name: "Kustlijn van Lloret", description: "Kliffen en rots rond Cala Banys en Fenals, met goede gebieden voor rotsvissen." },
          { name: "Kust van Tossa (met beschermd reservaat)", description: "Rijke wateren, maar met een beschermde strook waar vissen beperkt is: vis alleen buiten dit gebied." },
        ],
        boatsTitle: "Welke boot kiezen om langs de kust te vissen",
        boatsIntro:
          "Voor de visserij gebruiken we boten met vaarbewijs, met de nodige autonomie om de kust tussen zones af te leggen. De Licencia de Navegación (titulín) volstaat (te halen in 1 dag, zonder examen).",
        practicalTitle: "Praktische informatie en regelgeving",
        practicalBody:
          "Seizoen van april tot oktober, vertrektijden van 09:00 tot 20:00 uur vanuit de haven van Blanes. Je hebt de vergunning voor recreatieve visserij van Catalonië nodig (ten laste van de klant). Respecteer minimummaten, beschermde soorten en, heel in het bijzonder, de gereguleerde zones zoals het reservaat van Tossa. De visuitrusting is niet inbegrepen.",
        faqTitle: "Veelgestelde vragen",
        faq: [
          { q: "Wat heb ik nodig om vanaf de boot te vissen?", a: "De vergunning voor recreatieve visserij van Catalonië, die de klant aanlevert, en respect voor de regelgeving inzake maten, soorten en beschermde zones." },
          { q: "Waar kun je vissen aan de zuidelijke Costa Brava?", a: "Op de rotsachtige bodems voor Blanes en Lloret, altijd buiten de beschermde gebieden zoals een deel van de kustlijn van Tossa." },
        ],
        ctaTitle: "Reserveer je visuitje langs de Costa Brava",
        ctaText: "Kies je boot met vaarbewijs, respecteer de regelgeving en de beschermde zones, en bereid je visdag voor met vertrek vanuit Blanes.",
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Nautische Woordenlijst, Bootverhuur Costa Brava | Costa Brava Rent a Boat',
      description: 'Woordenlijst van essentiële nautische termen: LNB, PER, PNB, knopen, zeemijlen, lengte, ankeren, baaien en delen van de boot. Praktisch lexicon voor bootverhuur in Blanes.',
      keywords: 'nautische woordenlijst, wat is LNB, wat is PER, wat is PNB, zeemijlen, knopen, lengte, ankeren, woordenlijst boten',
    },
    breadcrumbName: 'Nautische Woordenlijst',
    h1: 'Nautische Woordenlijst',
    intro: '{count} essentiële termen voor het huren van een boot aan de Costa Brava. Vaarbewijzen, meeteenheden, delen van de boot en maritiem vocabulaire.',
    filterAll: 'Alle',
    ctaTitle: 'Klaar om je boot te huren?',
    ctaDesc: "Nu je de terminologie beheerst, kies je boot om de Costa Brava te verkennen: met de titulín of met schipper.",
    ctaFleet: 'Bekijk de vloot',
    ctaFaq: 'Veelgestelde vragen',
    schemaName: 'Nautische woordenlijst, Bootverhuur Costa Brava',
    schemaDescription: 'Definities van essentiële nautische termen voor het huren van een boot aan de Costa Brava: vaarbewijzen, meeteenheden, delen van de boot en maritieme terminologie.',
    categories: {
      titulacion: 'Vaarbewijzen',
      unidad: 'Meeteenheden',
      accion: 'Handelingen',
      parte: 'Delen van boot en kust',
      equipamiento: 'Uitrusting',
      seguridad: 'Veiligheid aan boord',
      meteo: 'Meteorologie en zee',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Minimaal erkend Spaans vaarvaardigheidsbewijs volgens RD 875/2014. Maakt het besturen mogelijk van vaartuigen tot 6 meter lengte, met geschikte motor voor de romp en tot 2 zeemijl uit de kust, overdag. Dit is het minimaal vereiste vaarbewijs voor de vergunde boten in onze vloot (Mingolla Brava 19, Trimarchi 57S en Pacific Craft 625). Geen examen: de erkende vaarschool certificeert de opleiding en geeft het vaarbewijs op eigen verantwoordelijkheid af.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Spaans vaarvaardigheidsbewijs van hoger niveau dan de LN. Maakt het besturen mogelijk van vaartuigen tot 8 meter lengte en tot 5 zeemijl uit de kust. Aan te raden voor wie flexibiliteit qua vaargebied wil. Levenslang geldig na het behalen van het theoretisch examen + praktijkcursus.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Spaans vaarvaardigheidsbewijs van hoger niveau dan de LNB. Maakt het besturen mogelijk van vaartuigen tot 15 meter lengte en tot 12 zeemijl uit de kust. Vereist theoretisch examen + vaarpraktijk + radiocommunicatie.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Oud vaarvaardigheidsbewijs dat in 2014 is vervangen door de LNB. Maakt het besturen mogelijk van vaartuigen tot 8 meter tot 5 zeemijl. Wie dit bezit kan het blijven gebruiken zonder te hoeven upgraden naar LNB.',
        category: 'titulacion',
      },
      {
        term: 'Milla náutica',
        definition: 'Internationale nautische afstandseenheid gelijk aan 1.852 meter (1,852 km). Vaartuigen zonder vaarbewijs mogen in Spanje maximaal 2 zeemijl uit de kust varen (3,7 km).',
        category: 'unidad',
      },
      {
        term: 'Nudo',
        definition: 'Nautische snelheidseenheid gelijk aan 1 zeemijl per uur (1,852 km/u). Vaartuigen zonder vaarbewijs zijn beperkt tot 5 knopen (9,3 km/u). Boten met vaarbewijs kunnen veel hogere snelheden bereiken.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Totale lengte van de boot, gemeten van boeg tot achtersteven. Eenheid: meters. In Spanje bepaalt de lengte het minimaal vereiste vaarbewijs: tot 5m kan zonder bewijs, tot 8m vereist LNB, tot 15m vereist PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Maximale breedte van de boot, gemeten van de ene zijde naar de andere op het breedste punt. Eenheid: meters. Bepaalt samen met de lengte de stabiliteit en beschikbare ruimte aan boord.',
        category: 'unidad',
      },
      {
        term: 'CV (caballos de vapor)',
        definition: 'Eenheid voor motorvermogen. Boten zonder vaarbewijs zijn in Spanje beperkt tot 15 pk. Boten met vaarbewijs hebben doorgaans 40-150 pk, wat sneller varen en groter bereik mogelijk maakt.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'Het ankeren van de boot door het anker op de zeebodem te laten zakken om stilliggend te blijven in een baai of gebied zonder aanlegplaats. Vereist het kiezen van een zandbodem (geen rotsen), voldoende touw laten vieren (3-4 keer de diepte) en controleren of het anker goed vast zit.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Kleine, beschutte baai aan de kust, meestal omringd door kliffen of vegetatie. Aan de Costa Brava zijn er tientallen baaien die alleen per boot bereikbaar zijn, met kristalhelder water en rotsachtige bodems ideaal voor snorkelen.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Havenfaciliteit voor pleziervaartuigen met ligplaatsen, brandstof, water, elektriciteit en hellingsvoorzieningen. De haven van Blanes (Girona) is dé referentiejachthaven van de zuidelijke Costa Brava.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Voorkant van de boot, tegenovergesteld aan de achtersteven. Op plezierboten bevindt zich hier meestal het belangrijkste zonnedek en het witte navigatielicht.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Achterkant van de boot, tegenovergesteld aan de boeg. Hier bevinden zich de buitenboordmotor, de zwemladder en meestal de centrale tafelzone.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Rechterzijde van de boot kijkend van achtersteven naar boeg. Wordt gekenmerkt door het groene navigatielicht. Ezelsbruggetje: \'Stuurboord = rechts\'.',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Linkerzijde van de boot kijkend van achtersteven naar boeg. Wordt gekenmerkt door het rode navigatielicht.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Uitklapbaar zonnescherm dat de kuip van de boot overdekt en schaduw biedt. Essentieel bij varen met kinderen of in de zomer.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Gevoerde zone van de boot om te zonnen, meestal vooraan of achteraan. Premium boten hebben dubbel zonnedek (voor en achter).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Centrale zone van de boot waar de zitplaatsen, de stuurpositie en de tafel zich bevinden. Dit is de operationele ruimte van de boot tijdens het varen.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Spaans vaarvaardigheidsbewijs van hoger niveau dan de PER. Maakt het besturen mogelijk van vaartuigen tot 24 meter lengte en tot 150 zeemijl uit de kust. Breidt de PER uit met navigatie, meteorologie en technisch Engels. Niet nodig voor boten uit onze vloot, maar is de referentie voor kustoverschrijdende navigatie.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Diepte die een boot nodig heeft om te drijven zonder de bodem te raken, gemeten vanaf de waterlijn tot het laagste punt van de kiel of de schroef. Eenheid: meters. Lichte pleziervaartuigen hebben een geringe diepgang, waardoor ze dicht bij ondiepe baaien kunnen komen.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Richting waarin de boot vaart, gemeten in graden (0° tot 360°) ten opzichte van het noorden: 0°/360° noorden, 90° oosten, 180° zuiden, 270° westen. Een stabiele koers aanhouden is de basis van de navigatie tussen Blanes en de baaien van de Costa Brava.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'Afgelegde afstand of vaartocht gedurende één dag. In de kustpleziervaart wordt het informeel gebruikt om te verwijzen naar de volledige tocht of dag op zee.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Oude diepte-eenheid gelijk aan 1,8288 meter (6 voet). Komt nog steeds voor op sommige zeekaarten en bij zeelieden om te verwijzen naar de bodem of de lengte van het touw bij het ankeren.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Manoeuvre om de boot te naderen en af te meren aan een kade, steiger of aanlegplaats. Vereist snelheidscontrole, anticipatie op wind en stroming en bescherming van de romp met stootwillen.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'De touwen losmaken die de boot aan de ligplaats vasthouden om te vertrekken; het tegenovergestelde van afmeren. Informeel betekent \'de trossen losgooien\' zoveel als uitvaren.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'De koers van de boot wijzigen door de boeg naar één kant te draaien. Beschrijft ook de volledige draai om de richting om te keren.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Slecht weer of zware deining doorstaan door de boot met de boeg of de boeg-zij naar de golven te houden op lage snelheid, om slingeren en zware slagen van de zee te minimaliseren.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Machineopdrachten. \'Vooruit\' is de boot vooruit stuwen; \'achteruit\' is de boot achteruit stuwen. Essentieel bij havenmanoeuvres en bij het ankeren.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'De boeg van de boot richten op een specifiek punt: de golven, de wind of de gewenste koers. Met de boeg in de golven is de basistechniek om veilig te varen bij golven.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Langwerpig onderdeel aan de onderkant van de romp dat stabiliteit en stijfheid aan de boot geeft en zijwaartse drift vermindert. Bij lichte motorboten is deze weinig uitgesproken.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Romp of drijvende constructie van de boot die hem drijvend houdt en de andere onderdelen draagt. Het meest gebruikelijk in de pleziervaart is glasvezel; er zijn ook aluminium of houten rompen.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Beweegbaar onderdeel onder de achtersteven dat bij draaien de waterstroom afbuigt en de boot van koers doet veranderen. Wordt bediend met het stuurwiel of de helmstok bij de stuurpositie.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Draaiend onderdeel met bladen dat, aangedreven door de motor, de boot voortstuwt door water te verplaatsen. Bij buitenboordmotoren zit deze geïntegreerd in de motorstaart.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Zijkant van de boot nabij de boeg, tussen boeg en midscheeps. Men spreekt van bakboord- of stuurboordboeg; \'zee op de boeg\' is deining die van die kant komt.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Zijkant van de boot nabij de achtersteven, tussen midscheeps en achtersteven. Men spreekt van bakboord- of stuurboordachterschip.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Lijn waar het wateroppervlak de romp raakt wanneer de boot drijft met normale belading. Scheidt het onderwater gedeelte van het bovenwater gedeelte.',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Metalen voorwerp dat via een ketting of touw aan de boot verbonden op de zeebodem wordt neergelaten om te ankeren en de positie te behouden. Een dreg is een type licht anker met meerdere armen gebruikelijk op kleine boten.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Zeemansnaam voor elk touw aan boord: er wordt nooit \'touw\' gezegd. Touwen worden gebruikt om af te meren, te ankeren, te slepen of onderdelen van de boot vast te zetten.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Cilindrische of bolvormige elementen, meestal opblaasbaar, die aan de zijkant worden gehangen om de romp te beschermen tegen stoten tegen de kade of andere boten bij het afmeren.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'Metalen T-vormig beslag op het dek waar meertouwen worden vastgemaakt. Maakt het snel vastmaken en losmaken van het touw mogelijk.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Instrument dat de waterdiepte onder de romp meet door ultrasone golven uit te zenden en de echo van de bodem te meten. Onmisbaar om veilig te ankeren en vastlopen te vermijden.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'De GPS geeft de positie van de boot via satelliet; de plotter toont deze op een elektronische zeekaart met dieptes, bakens en gevaren. De zeekaart is de officiële kaart van de zee.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Verplichte individuele drijfhulp aan boord, één per persoon. Houdt iemand die overboord valt drijvend. Dragen is verplicht in risicovolle situaties en sterk aanbevolen voor kinderen en niet-zwemmers.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Ronde reddingsboei die naar een overboord gevallen persoon wordt gegooid om zich aan vast te houden tijdens de redding. Heeft meestal een lijn en soms een licht voor lokalisatie.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Noodsituatie waarbij iemand overboord valt. De manoeuvre bestaat uit het aanwijzen van de drenkeling, deze niet uit het oog verliezen, een reddingsboei gooien en voorzichtig met de boeg in de wind terugvaren om hem op te pikken.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Pyrotechnisch veiligheidsmateriaal (handvuurpijlen, raketten met parachute, rooksignalen) om hulp te vragen en gelokaliseerd te worden bij een noodsituatie op zee.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'Radio op zeer hoge frequentie voor maritieme communicatie. Kanaal 16 is de internationale nood-, spoed- en oproepfrequentie, bewaakt door de kustwacht.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Set medische hulpmiddelen, verplicht afhankelijk van het vaargebied, om zeeziekte, snijwondjes, zonnebrand en kleine spoedgevallen tijdens de vaartocht te behandelen.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Sterke, koude en droge noordenwind kenmerkend voor de Golf van Lion en het noorden van de Costa Brava. Kan snel opsteken en de vaart bemoeilijken; raadzaam de voorspelling te raadplegen voor vertrek vanuit Blanes.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Zuidwestenwind typisch voor zomermiddagen aan de Costa Brava, geassocieerd met zeebries. Meestal matig en verfrissend, hoewel het \'s middags de zee kan rimpelen.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'Zuidenwind (middag) aan de Catalaanse kust. Warm en vochtig, kondigt meestal een weerverandering en toenemende deining aan.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Deining gevormd door verre wind of reeds gepasseerde wind die de kust bereikt als lange, regelmatige golven, ook zonder plaatselijke wind. Kan het ankeren in open baaien oncomfortabel maken.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'Zeetoestanden volgens golfhoogte: \'gekabbelde zee\' zijn zeer kleine golven (tot 0,5 m) en \'matige deining\' golven van 0,5 tot 1,25 m. Dit zijn termen uit het maritiem weerbericht.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Strandvlaggen: groene vlag (zwemmen toegestaan), gele vlag (voorzichtigheid, zwemmen met beperkingen) en rode vlag (zwemmen verboden). Geven ook richting over de zeetoestand om uit te varen.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Specifieke voorspelling voor de zee (wind, zeetoestand, zicht en verschijnselen) uitgegeven door de AEMET per gebied. Raadplegen voor elke vaartocht is de eerste veiligheidsregel.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Jet ski',
    requestCta: 'Boeken',
    fromLabel: 'vanaf',
    modal: {
      title: 'Vraag je jet ski aan',
      subtitle: 'Kies het tijdslot en wij bevestigen de beschikbaarheid.',
      slot: 'Tijdslot',
      date: 'Gewenste datum',
      datePlaceholder: 'Welke dag zou je willen?',
      people: 'Personen',
      name: 'Naam',
      namePlaceholder: 'Je voor- en achternaam',
      firstName: 'Voornaam',
      firstNamePlaceholder: 'Voornaam',
      lastName: 'Achternaam',
      lastNamePlaceholder: 'Achternaam',
      phone: 'Telefoon / WhatsApp',
      email: 'E-mail',
      emailHint: 'Optioneel',
      submit: 'Aanvraag versturen',
      submitting: 'Verzenden...',
      reassurance: 'Vrijblijvend · wij bevestigen via WhatsApp of e-mail',
      whatsappDirect: 'Ik stuur liever een bericht via WhatsApp',
      successTitle: 'Tik op verzenden in WhatsApp!',
      successText: 'We hebben WhatsApp geopend met je aanvraag. Tik op Verzenden en we bevestigen de beschikbaarheid snel.',
      errorText: 'We konden je aanvraag niet versturen. Probeer het opnieuw of stuur ons een bericht via WhatsApp.',
      requiredError: 'Vul alsjeblieft je naam en telefoonnummer in.',
    },
  },
  jetskiHub: {
    "seoTitle": "Jetski's huren in Blanes (Costa Brava) | Zonder vaarbewijs",
    "navLabel": "Jetski's",
    "hero": {
      "title": "Jetski's huren in Blanes",
      "subtitle": "Bestuur een jetski zonder vaarbewijs aan de Costa Brava: een uitgebakend circuit voor de kust van Blanes of een begeleide tour naar Tossa de Mar. Reddingsvest en brandstof inbegrepen.",
      "cta": "Bekijk de ervaringen",
    },
    "intro": "Twee manieren om zonder vaarbewijs van de jetski te genieten vanuit de haven van Blanes. Kies het circuit voor een eerste kennismaking of de begeleide tour, met een instructeur, om de kust tot Tossa de Mar te verkennen.",
    "productsTitle": "Onze jetski-ervaringen",
    "faqTitle": "Veelgestelde vragen",
    "pricesTitle": "Prijzen jetski huren in Blanes",
    "guide": [
      {
        "title": "Circuit of tocht? Zo kies je",
        "text": "Heb je nog nooit op een waterscooter gezeten of heb je weinig tijd, begin dan met het circuit: vanaf 15 minuten, in een afgebakend gebied voor Blanes en in je eigen tempo. Voel je je zeker en wil je de kust zien, dan neemt de tocht met instructeur je mee langs de baaien van Blanes en Lloret de Mar richting Tossa de Mar, in 1 of 2 uur."
      },
      {
        "title": "Waterscooter zonder vaarbewijs aan de Costa Brava",
        "text": "Om in Spanje op eigen houtje een waterscooter te besturen heb je een vaarbewijs nodig. Zonder vaarbewijs kan het op twee manieren, en die bieden we allebei aan: binnen een afgebakend circuit of op een tocht onder leiding van een gediplomeerde instructeur. Je moet alleen 18 jaar zijn om te besturen en je identiteitskaart of paspoort meenemen."
      },
      {
        "title": "Verblijf je in Lloret, Malgrat, Santa Susanna of Tossa?",
        "text": "Blanes ligt op een paar minuten rijden van Lloret de Mar, Malgrat de Mar en Santa Susanna, en heeft een treinstation aan lijn R1 van Rodalies. Boek hier en we sturen je het exacte ontmoetingspunt via WhatsApp."
      },
      {
        "title": "En de eFoil?",
        "text": "Zin in iets anders? Probeer de eFoil: een elektrisch board dat boven het water uitkomt dankzij een vleugel onder water. Les met instructeur vanaf 30 minuten, zonder vaarbewijs en zonder ervaring."
      },
      {
        "title": "Seizoen en reserveren",
        "text": "De jetski's varen van het voorjaar tot de herfst, zolang de zee het toelaat. In juli en augustus raken de tijdsloten snel vol: stuur je aanvraag een paar dagen van tevoren en we bevestigen de beschikbaarheid vrijblijvend via WhatsApp."
      }
    ],
    "faq": [
      {
        "q": "Heb ik een vaarbewijs nodig voor de jetski?",
        "a": "Nee. Geen van onze ervaringen vereist een vaarbewijs: op het parcours rijd je in een uitgezet gebied en tijdens de excursie gaat een gediplomeerde instructeur met je mee."
      },
      {
        "q": "Hoeveel personen kunnen er per jetski mee?",
        "a": "Tussen 1 en 2 personen per jetski, afhankelijk van de ervaring die je kiest."
      },
      {
        "q": "Waar vertrekken ze vandaan?",
        "a": "Vanuit de haven van Blanes (Girona), aan dezelfde steiger als onze boten."
      },
      {
        "q": "Hoe oud moet je zijn?",
        "a": "18 jaar om te besturen. Passagiers mogen mee vanaf 14 jaar; minderjarigen met toestemming van een ouder of wettelijke voogd."
      },
      {
        "q": "Welke documenten heb ik nodig?",
        "a": "Een identiteitskaart of paspoort is verplicht op de dag van de activiteit. Een vaarbewijs of ervaring is niet nodig."
      },
      {
        "q": "Wat moet ik meenemen?",
        "a": "Zwemkleding, een handdoek en zonnebrand. In de koelere maanden een thermoshirt of wetsuit. Het zwemvest krijg je van ons."
      },
      {
        "q": "Wat als het slecht weer is?",
        "a": "Als de zee het niet toelaat om uit te varen, zoeken we kosteloos een andere datum."
      },
      {
        "q": "Hoe reserveer ik?",
        "a": "Kies de ervaring en het tijdslot, geef de datum op en verstuur je aanvraag. We bevestigen de beschikbaarheid via WhatsApp; tot dan zit je nergens aan vast."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil in Blanes",
      "seoTitle": "eFoil in Blanes: les met instructeur, zonder vaarbewijs of ervaring",
      "hero": {
        "title": "E-Foil in Blanes",
        "subtitle": "Vlieg boven het water op een elektrisch hydrofoilboard. Met instructeur, zonder vaarbewijs en zonder ervaring."
      },
      "chips": [
        "Zonder vaarbewijs",
        "Instructeur inbegrepen",
        "Vanaf 30 minuten",
        "1 persoon"
      ],
      "intro": "Een e-foil is een board met een vleugel onder water en een elektromotor: zodra het vaart maakt komt het omhoog en zweef je geruisloos boven het water. De instructeur gaat met je mee vanaf het strand en leert het je vanaf nul, een voorafgaande cursus is niet nodig. Er zijn ook packs van 5 en 10 uur om verder te komen; vraag het ons via WhatsApp.",
      "faq": [
        {
          "q": "Heb ik een vaarbewijs of ervaring nodig?",
          "a": "Nee. Geen diploma en geen eerdere sessie nodig: de instructeur leert het je tijdens de les vanaf nul."
        },
        {
          "q": "Is er een minimumleeftijd?",
          "a": "Er is geen leeftijdsgrens. Minderjarigen hebben toestemming nodig van een ouder of wettelijke voogd."
        },
        {
          "q": "Wat moet ik meenemen?",
          "a": "Alleen zwemkleding. In koude maanden een thermoshirt of wetsuit. Vest en veiligheidsmateriaal krijg je van ons."
        },
        {
          "q": "Is er een borg?",
          "a": "Ja, 20€ per e-foil op de dag zelf, die je bij het afronden via dezelfde betaalwijze terugkrijgt."
        },
        {
          "q": "En als het weer omslaat?",
          "a": "De activiteit kan om weersredenen worden uitgesteld en we plannen kosteloos een andere datum."
        },
        {
          "q": "Is het moeilijk om te leren?",
          "a": "Minder dan het lijkt. De elektromotor doet het werk en de instructeur begeleidt je stap voor stap: de meeste mensen komen in hun eerste sessie al los van het water."
        },
        {
          "q": "Kunnen we met z'n tweeën?",
          "a": "Ja. Naast de individuele sessies van 30 en 60 minuten is er een tandemoptie van 60 minuten voor twee personen."
        },
        {
          "q": "Wat als ik te laat ben?",
          "a": "Kom op tijd: elke sessie heeft een vast begintijdstip en te laat komen kan betekenen dat je je reservering verliest."
        }
      ],
      "howTitle": "Zo gaat een eFoil-les",
      "how": [
        "Een eFoil is een board met een mast en een vleugel onder water, aangedreven door een elektromotor die je met een draadloze afstandsbediening regelt. Zodra je vaart maakt, tilt de vleugel het board op en zweef je bijna geruisloos boven het water.",
        "De les begint op het strand van Blanes. De instructeur legt de afstandsbediening en je houding uit, en je gaat liggend of geknield op het board het water in. Voel je je op je gemak, dan ga je staan en kom je los.",
        "Je kunt kiezen uit 30 of 60 minuten, of de tandemoptie van 60 minuten voor twee personen. Wil je verder komen, dan zijn er pakketten van 5 en 10 uur: vraag het ons via WhatsApp."
      ],
      "requirements": [
        "Geen minimumleeftijd: minderjarigen hebben toestemming nodig van een ouder of wettelijke voogd",
        "Identiteitskaart of paspoort verplicht op de dag van de activiteit",
        "Borg van 20€ per eFoil, die je na afloop terugkrijgt",
        "Geen vaarbewijs of ervaring nodig"
      ],
      "included": [
        "Instructeur tijdens de hele sessie",
        "eFoil-board en accu",
        "Vest en veiligheidsmateriaal",
        "Aansprakelijkheidsverzekering"
      ]
    },
    pricePerTwo: "1 persoon · {price}€ voor 2",
    requirementsTitle: "Voorwaarden",
    priceColDuration: "Duur",
    priceColOne: "1 persoon",
    priceColTwo: "2 personen",
    moreTitle: "Meer ervaringen op het water",
    specCapacity: "1-2 personen",
    "fromLabel": "vanaf",
    "ctaRequest": "Boeken",
    "slotsTitle": "Tijdsloten & prijzen",
    "includedTitle": "Inbegrepen",
    "faqTitle": "Veelgestelde vragen",
    "reassurance": "Vrijblijvend · we bevestigen via WhatsApp",
    "circuito": {
      "navLabel": "Jetski-circuit",
      "seoTitle": "Jetski circuit in Blanes zonder vaarbewijs | 15 tot 60 min",
      "hero": {
        "title": "Jetski-circuit in Blanes",
        "subtitle": "Neem het stuur van een jetski op een uitgezet parcours voor Blanes. Geen vaarbewijs nodig, vanaf 15 minuten.",
      },
      "chips": [
        "Geen vaarbewijs nodig",
        "1-2 personen",
        "Vanaf 15 min"
      ],
      "intro": "Je eerste keer op een jetski, zonder gedoe: we leggen alles uit en je vaart in een veilig gebied voor de haven van Blanes.",
      "faq": [
        {
          "q": "Heb ik een vaarbewijs nodig?",
          "a": "Nee. Het parcours ligt in een uitgezet, gemarkeerd gebied voor de haven van Blanes."
        },
        {
          "q": "Hoeveel personen per jetski?",
          "a": "Tot 2 personen per jetski."
        },
        {
          "q": "Minimumleeftijd?",
          "a": "18 jaar om te besturen. Passagiers mogen mee vanaf 14 jaar; minderjarigen met toestemming van een ouder of wettelijke voogd."
        },
        {
          "q": "Wat moet ik meenemen?",
          "a": "Zwemkleding, een handdoek, zonnebrand en je identiteitskaart of paspoort. In de koelere maanden een thermoshirt of wetsuit. Het zwemvest krijg je van ons."
        },
        {
          "q": "Wat als het slecht weer is?",
          "a": "Als de zee het niet toelaat om uit te varen, zoeken we kosteloos een andere datum."
        },
        {
          "q": "Kan ik foto's of video krijgen?",
          "a": "Ja, er is een foto- en videopakket dat je vooraf reserveert. Vraag erom als je je aanvraag verstuurt."
        },
        {
          "q": "Wat is het verschil met de tocht?",
          "a": "Op het circuit vaar je vrij rond binnen een afgebakend gebied voor Blanes. Bij de tocht ga je de open zee op, in een rij achter een instructeur, langs de kust richting Tossa de Mar."
        }
      ],
      "howTitle": "Zo gaat het circuit",
      "how": [
        "Voor vertrek geeft de instructeur je op de wal een veiligheidsbriefing: hoe je gas geeft en remt, hoe je draait en welke signalen je op het water ziet. Je trekt een goedgekeurd zwemvest aan en we lopen met je mee naar de waterscooter.",
        "Het circuit is een afgebakend en gemarkeerd gebied voor Blanes, bedoeld om te leren varen zonder bootverkeer om je heen. Je bestuurt de jetski zelf vanaf de eerste minuut, in je eigen tempo, terwijl de instructeur vanaf het water toezicht houdt.",
        "Is het je eerste keer, dan is 15 of 30 minuten genoeg om vertrouwen te krijgen. Met 45 of 60 minuten heb je tijd om los te komen en van de snelheid te genieten. Met z'n tweeën kun je samen op dezelfde jetski."
      ],
      "requirements": [
        "18 jaar om de jetski te besturen",
        "Passagiers vanaf 14 jaar, met toestemming van een ouder of voogd als ze minderjarig zijn",
        "Identiteitskaart of paspoort verplicht op de dag van de activiteit",
        "Geen vaarbewijs of ervaring nodig"
      ],
      "included": [
        "Goedgekeurd zwemvest",
        "Veiligheidsbriefing",
        "Afgebakend circuit onder toezicht van een instructeur",
        "Brandstof",
        "Aansprakelijkheidsverzekering"
      ]
    },
    "excursion": {
      "navLabel": "Jetski-tour met begeleider",
      "seoTitle": "Begeleide jetskitocht van Blanes naar Tossa de Mar, geen vaarbewijs",
      "hero": {
        "title": "Jetski-tour van Blanes naar Tossa",
        "subtitle": "Verken de Costa Brava op een jetski, vergezeld door een gediplomeerde begeleider, met een begeleide route van Blanes naar Tossa de Mar. Zonder vaarbewijs.",
      },
      "chips": [
        "Geen vaarbewijs nodig",
        "Gids naar Tossa",
        "Brandstof inbegrepen",
        "1-2 personen"
      ],
      "intro": "Een begeleide route langs de baaien en kliffen van de Costa Brava, met een begeleider die de hele tijd met je meegaat. Brandstof en verzekering inbegrepen.",
      "faq": [
        {
          "q": "Heb ik een vaarbewijs nodig?",
          "a": "Nee. Je wordt tijdens de hele tour vergezeld door een gediplomeerde begeleider."
        },
        {
          "q": "Wat is inbegrepen?",
          "a": "Brandstof, aansprakelijkheidsverzekering, begeleider/gids, reddingsvest en een veiligheidsbriefing."
        },
        {
          "q": "Hoe lang duurt het?",
          "a": "Er is een optie van 1 uur of 2 uur richting Tossa de Mar."
        },
        {
          "q": "Vanaf welke leeftijd?",
          "a": "18 jaar om te besturen. Passagiers mogen mee vanaf 14 jaar; minderjarigen met toestemming van een ouder of wettelijke voogd."
        },
        {
          "q": "Heb ik ervaring nodig?",
          "a": "Nee. Voor vertrek krijg je een veiligheidsbriefing en de hele route volg je de begeleider, die het tempo en de koers bepaalt."
        },
        {
          "q": "Wat moet ik meenemen?",
          "a": "Zwemkleding, een handdoek, zonnebrand en je identiteitskaart of paspoort. In de koelere maanden een thermoshirt of wetsuit."
        },
        {
          "q": "Wat als het slecht weer is?",
          "a": "Als de zee het niet toelaat om uit te varen, zoeken we kosteloos een andere datum."
        },
        {
          "q": "Kan ik foto's of video krijgen?",
          "a": "Ja, er is een foto- en videopakket dat je vooraf reserveert. Vraag erom als je je aanvraag verstuurt."
        }
      ],
      "howTitle": "Zo gaat de tocht",
      "how": [
        "Jullie vertrekken als groep vanuit Blanes met een gediplomeerde begeleider die voorop vaart. De waterscooters varen in een rij achter hem aan, op veilige afstand, en je bestuurt je eigen jetski de hele tijd zelf.",
        "De route volgt de kust naar het noorden: Sa Palomera, de baaien van Blanes, de kust van Lloret de Mar en de kliffen richting Tossa de Mar. Hoe ver je komt hangt af van de duur die je kiest en van de zee: de begeleider past de route aan.",
        "Zo zie je de Costa Brava vanaf het water zonder vaarbewijs of ervaring: de briefing vooraf legt alles uit wat je nodig hebt om veilig te varen."
      ],
      "requirements": [
        "18 jaar om de jetski te besturen",
        "Passagiers vanaf 14 jaar, met toestemming van een ouder of voogd als ze minderjarig zijn",
        "Identiteitskaart of paspoort verplicht op de dag van de activiteit",
        "Geen vaarbewijs of ervaring nodig"
      ],
      "included": [
        "Gediplomeerde begeleider die de route leidt",
        "Brandstof",
        "Aansprakelijkheidsverzekering",
        "Goedgekeurd zwemvest",
        "Veiligheidsbriefing"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: 10% korting op je bootverhuur in Blanes in 2027",
    seoDescription: "Haal je persoonlijke ADIOSPEDRO-code op: 10% korting op de huurprijs van je boot in Blanes voor 2027.",
    hero: { title: "Doei, Pedro. 10% korting op je boot in 2027.", subtitle: "Haal je persoonlijke ADIOSPEDRO-code op en vraag je boot in Blanes aan met 10% korting op de huur.", cta: "Ik wil mijn code" },
    facts: ["10% op de bootverhuur", "Voor verhuur in 2027", "Aanvragen tot 31 maart"],
    form: {
      title: "Wil je je code?",
      subtitle: "Vul je gegevens in en we maken je persoonlijke code aan.",
      name: "Je naam",
      email: "Je e-mail",
      phone: "Mobiel (WhatsApp)",
      instagram: "Je Instagram-naam (@naam)",
      marketing: "Ik wil nieuws en aanbiedingen van Costa Brava Rent a Boat per e-mail ontvangen. Optioneel: de code is hoe dan ook van jou.",
      privacy: "De gegevens moeten echt zijn: we controleren ze wanneer je de korting inwisselt. We gebruiken je gegevens om de code aan te maken en deze actie af te handelen. Verantwoordelijke: DAMAR COSTA BRAVA S.L. Meer informatie in het",
      privacyLink: "privacybeleid",
      submit: "Mijn code ophalen",
      submitting: "Aanmaken...",
      errName: "Vul je naam in",
      errEmail: "Controleer je e-mail",
      errPhone: "Vul een geldig Spaans mobiel nummer in: 9 cijfers, beginnend met 6 of 7.",
      errInstagram: "Vul je Instagram-naam in (letters, cijfers, punten en underscores).",
      errGeneric: "We konden je code niet aanmaken. Probeer het zo meteen opnieuw.",
    },
    success: {
      title: "Je code staat klaar",
      text: "Kopieer hem en stuur ons een WhatsApp-bericht zodat hij geregistreerd is. Hij wordt automatisch toegepast als je een datum in 2027 kiest.",
      whatsapp: "Costa Brava verwittigen",
      waMessage: "Hoi, ik ben {name}. Ik heb net mijn code {code} (10% voor 2027) gekregen en wil hem laten registreren. Als ik wil komen, schrijf ik jullie hier.",
      codeLabel: "Jouw code",
      copy: "Kopiëren",
      copied: "Gekopieerd",
      book: "Mijn boot aanvragen met de code",
    },
    stepsTitle: "Bedankt Pedro, ik wil mijn code",
    steps: [
      { t: "Meld je aan", d: "Laat je naam, e-mail, mobiele nummer en Instagram achter en we maken je persoonlijke code aan." },
      { t: "Deel en volg ons", d: "Deel de post in je Instagram-story en volg @costabravarentaboat." },
      { t: "Vraag je boot aan", d: "Gebruik je code met hetzelfde mobiele nummer: hij trekt 10% af van de huurprijs. Kies een datum in 2027." },
    ],
    follow: "Volgen op Instagram",
    termsTitle: "Voorwaarden van de actie",
    terms: [
      { q: "Welke korting zit erin?", a: "10% op de huurprijs van de boot. Niet geldig voor extra's, dekkingen, borg, shop en jetski." },
      { q: "Voor welke data geldt hij?", a: "Voor verhuur met datum in 2027, aangevraagd tot 31 maart 2027. Elke code is eenmalig te gebruiken." },
      { q: "Waarom moet ik me aanmelden?", a: "De code is persoonlijk: hij bevat je mobiele nummer (bijvoorbeeld ADIOSPEDRO-611500372) en werkt alleen met dat nummer. Daarom moeten de gegevens echt zijn: we controleren ze bij het inwisselen." },
      { q: "Kan ik hem combineren met andere aanbiedingen?", a: "Eén code per verhuur. Niet te combineren met cadeaubonnen of andere aanbiedingen. Afhankelijk van beschikbaarheid." },
      { q: "Is het een bevestigde boeking?", a: "Nee, het is een aanvraag. We bevestigen beschikbaarheid en eindprijs via WhatsApp of e-mail." },
      { q: "Wie verwerkt mijn gegevens?", a: "DAMAR COSTA BRAVA S.L. We gebruiken je naam, e-mail, mobiele nummer en Instagram-naam om de code aan te maken, de actie uit te voeren en je gegevens bij het inwisselen te controleren. We sturen alleen nieuws als je het vakje aanvinkt, en je kunt je altijd afmelden. Voor inzage of verwijdering van je gegevens schrijf je naar info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Vuurwerk van Blanes vanaf de boot · 25 en 26 juli | Costa Brava Rent a Boat",
    seoDescription:
      "Beleef de 54e vuurwerkwedstrijd van Blanes vanaf zee: boottocht van 5 uur op zaterdag 25 en zondag 26 juli voor 60€ per persoon, met 3 glazen cava of frisdrank, coca-brood en tapas. Beperkt aantal plaatsen.",
    navLabel: "Vuurwerk Blanes",
    hero: {
      eyebrow: "Haven van Blanes · 25 en 26 juli",
      title: "Het vuurwerk van Blanes, vanaf zee",
      subtitle:
        "De 54e Internationale Vuurwerkwedstrijd van de Costa Brava, gezien vanaf de boot: de hele show boven Sa Palomera, weerspiegeld in het water en ver van de drukte.",
    },
    chips: ["Zaterdag 25 juli", "Zondag 26 juli", "60€ per persoon", "Beperkt aantal plaatsen"],
    intro:
      "Elk jaar eind juli steekt Blanes zijn vuurwerkshows af vanaf Sa Palomera om 22:30 uur, en elke avond vullen 120.000 tot 150.000 mensen het strand. Vanaf de boot beleef je alles voor anker recht tegenover de rots, met muziek, feestsfeer en de hele show voor je.",
    detailsTitle: "Hoe het werkt",
    details: [
      {
        name: "Vertrek vanuit de haven van Blanes",
        description:
          "Tocht van 5 uur: we vertrekken in de namiddag en keren terug na het vuurwerk. De exacte inschepingstijd wordt bij de reservering bevestigd.",
      },
      {
        name: "Eerste rij vanaf het water",
        description:
          "We ankeren tegenover Sa Palomera, waar het vuurwerk om 22:30 uur wordt afgestoken. Geen rijen, geen plek zoeken op het strand.",
      },
      {
        name: "Reserveren via WhatsApp",
        description:
          "Stuur ons een bericht met de avond en het aantal plaatsen, en we bevestigen meteen. De betaling wordt geregeld zodra de reservering is bevestigd.",
      },
    ],
    includesTitle: "Wat het ticket omvat",
    includes: [
      "3 glazen cava of frisdrank",
      "Coca-brood aan boord",
      "Tapas uit de streek: ham, fuet en kazen",
      "Muziek en sfeer aan boord",
    ],
    capacityNote:
      "Boot met een maximale capaciteit van 100 tot 120 personen, voor meer comfort tijdens deze speciale evenementen.",
    programTitle: "De twee avonden",
    program: [
      { day: "Zaterdag 25 juli", pyro: "Show door Pirotecnia Xaraiva (Ourense)" },
      { day: "Zondag 26 juli", pyro: "Show door Pirotecnia Valenciana (Valencia)" },
    ],
    priceLabel: "60€",
    priceMeta: "per persoon · tocht van 5 uur",
    cta: "Reserveren via WhatsApp",
    ctaNote: "We antwoorden meteen. Beperkt aantal plaatsen, op volgorde van reservering.",
    whatsappMessage:
      "Hallo, ik wil graag plaatsen reserveren voor de boottocht naar het vuurwerk van Blanes (25 of 26 juli).",
    faqTitle: "Veelgestelde vragen",
    faq: [
      {
        q: "Hoe laat begint het vuurwerk?",
        a: "Het vuurwerk wordt elke avond van de wedstrijd om 22:30 uur vanaf Sa Palomera afgestoken. De boot ligt ruim van tevoren voor anker tegenover de rots.",
      },
      {
        q: "Waar vertrekt de boot?",
        a: "Vanuit de haven van Blanes. Bij de reservering bevestigen we de exacte inschepingstijd en het verzamelpunt in de haven.",
      },
      {
        q: "Wat gebeurt er bij slecht weer?",
        a: "Annuleren wij wegens slecht weer, dan kies je een nieuwe datum, een tegoedbon van 12 maanden of je geld terug. Met de Slechtweergarantie kun je ook zelf annuleren met volledige terugbetaling als de verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer geeft.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Garanties",
    heroTitle: "Als de zee nee zegt, ligt het antwoord al vast",
    heroSubtitle:
      "Annuleren wij wegens slecht weer, dan kies jij: een nieuwe datum, een tegoedbon van 12 maanden of je geld terug. Met de Slechtweergarantie beslis je bovendien zelf: geeft de verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer, dan annuleer je en krijg je alles terug. Zonder kleine lettertjes.",
    weatherTitle: "Als de verwachting niet meezit",
    withoutLabel: "Zonder garantie",
    withoutBody: "Annuleren wij wegens slecht weer, dan kies je: een nieuwe datum zonder kosten, een tegoedbon voor het betaalde bedrag (12 maanden geldig) of je geld volledig terug. Besluit jij niet te varen terwijl wij wel uitvaren, dan is er geen terugbetaling: de datum wijzigen is alleen gratis tot 7 dagen van tevoren.",
    withLabel: "Met de Slechtweergarantie",
    withBody: "Bovendien beslis jij: geeft de AEMET-verwachting van de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer voor jouw tijdslot, dan annuleer je tot het vertrekuur en krijg je alles terug, exclusief de prijs van de garantie zelf.",
    criteriaTitle: "Wanneer wij de tocht afgelasten",
    criteriaMarks: ["AEMET", "20 kn", "Het bedrijf"],
    criteria: [
      "Een officiële AEMET-kustwaarschuwing voor ons vaargebied tijdens jouw huurperiode.",
      "Aanhoudende wind of windstoten boven 20 knopen.",
      "De beslissing van ons personeel om veiligheidsredenen, ook als de twee gevallen hierboven niet gelden.",
    ],
    depositTitle: "Verlaagde borg",
    depositBody: "De borg geef je af voor vertrek en krijg je volledig terug als de boot terugkomt zoals hij vertrok. Met deze garantie staat er minder geld vast.",
    colStandard: "Standaardborg",
    colReduced: "Met de garantie",
    notInsurance: "De Slechtweergarantie en de Verlaagde borg zijn eigen commerciële garanties van Costa Brava Rent a Boat en vormen geen verzekeringsovereenkomst.",
    ctaTitle: "Kies je garanties bij het boeken",
    ctaLabel: "Boeken en garanties toevoegen",
    conditionsLink: "Lees de algemene huurvoorwaarden",
  },
  navigationLicensePage: {
    seoTitle: "Spaans vaarbewijs (Titulín) in Blanes | Wat je ermee mag",
    seoDescription:
      "Wat de Licencia de Navegación (titulín) is, wat ermee mag en welke boten je ermee vaart. Zonder examen. Vanaf oktober 2026 verplicht om te huren.",
    navLabel: "Vaarbewijs",
    hero: {
      title: "De Licencia de Navegación (titulín)",
      subtitle: "Haal je vaarbewijs in één dag, zonder examen en zonder dat het ooit verloopt.",
    },
    heroBadges: {
      hours: ["uur", "in één dag"],
      exams: ["examens", "verloopt nooit"],
    },
    paths: {
      title: "De cursus in drie stappen",
      tiles: [
        { imageAlt: "Boot in de haven van Blanes, met een rode boei en de kust op de achtergrond" },
        { imageAlt: "Roer en bestuurdersstoel van een huurboot, met de haven van Blanes op de achtergrond" },
        { imageAlt: "Gezin aan boord van een huurboot voor anker in een baai aan de Costa Brava" },
      ],
    },
    chips: ["In 1 dag te halen (6 uur)", "Geen examen", "Verloopt nooit", "Geldig in heel Spanje"],
    newRule: {
      title: "Wetswijziging: wat er op 1 oktober 2026 gebeurt",
      body:
        "Koninklijk Besluit 1188/2025 wijzigt de Spaanse regels voor vaarbewijzen (RD 875/2014): sinds 1 oktober 2026 is voor het huren van elke motorboot een vaarbewijs nodig, ook voor de kleine boten die tot dan toe zonder vaarbewijs werden verhuurd. De vrijstelling voor boten tot 5 meter en 15 pk geldt alleen nog voor boten voor privégebruik.",
      note:
        "Tot 30 september 2026 verhuurden we boten zonder vaarbewijs; sinds 1 oktober niet meer. Met de Licencia de Navegación, die je in 1 dag haalt zonder examen, vaar je onze drie motorboten met vaarbewijs; zonder vaarbewijs ga je mee met schipper op de privé-excursie.",
    },
    whatIs: {
      title: "Wat is de Licencia de Navegación (de titulín)?",
      body:
        "Het is het Spaanse instapvaarbewijs, geregeld in RD 875/2014. Er is geen examen: erkende watersportscholen en de zeil- en motorbootfederaties geven hem af na een cursus van één dag met 2 uur theorie en 4 uur praktijk aan boord. Te halen vanaf 18 jaar, of met 16 of 17 met toestemming van ouders of voogd.",
    },
    allows: {
      title: "Wat mag je nog meer met de Basislicentie?",
      daylightLabel: "Wanneer mag je varen met de Basislicentie?",
      items: [
        "Recreatieve motorboten tot 6 meter lengte besturen",
        "Tot 2 zeemijl van een haven, jachthaven of schuilplaats varen",
        "Varen bij daglicht, wanneer de Costa Brava op zijn mooist is",
        "Je mag ook waterscooters rijden.",
      ],
      limits: {
        label: "Welke grenzen heeft de titulín?",
        title: "Een van de beperkingen is dat je 's nachts niet mag varen.",
        body: "Daarvoor bestaan de hogere bewijzen (PNB en PER), die wel een examen vereisen.",
      },
      note:
        "Voor grotere boten, nachtvaart of verder uit de kust bestaan de hogere Spaanse vaarbewijzen (PNB en PER), waarvoor wel een examen nodig is.",
    },
    bento: {
      durationLabel: "Duur van de cursus",
      durationFigure: "6",
      durationUnit: "uur",
      durationNote: "2 theorie en 4 praktijk, op één dag",
      durationCellsAria: "2 uur theorie en 4 uur praktijk",
      validLabel: "Geldigheid",
      validStatement: "Geldig in heel Spanje",
      examLabel: "Examen",
      examFigure: "0",
      examUnit: "examens",
      examNote: "Geen examen. Het fysieke bewijs komt na ongeveer 2 weken",
      expiryLabel: "Vervaldatum",
      expiryStatement: "Verloopt nooit",
      rangeLabel: "Hoe ver kom je?",
      rangeFigure: "2",
      rangeUnit: "zeemijlen",
      rangeNote: "Vanaf een haven of beschutte plek.",
      rangeAria: "Route van 2 zeemijlen vanaf een haven",
      lengthLabel: "Hoe lang mag je boot zijn?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Recreatieboten met motor.",
      fleetLabel: "Met de titulín vaar je",
      fleetCta: "Bekijk de boten",
      photoAlt: "Boot voor anker in een baai met helder water aan de Costa Brava",
    },
    course: {
      title: "Zo haal je hem: een cursus van 6 uur, zonder examen",
      steps: [
        {
          title: "2 uur theorie",
          description:
            "Basisregels, vaargrenzen, veiligheid en betonning. Bij een erkende watersportschool of federatie.",
        },
        {
          title: "4 uur praktijk aan boord",
          description:
            "Manoeuvres, aanleggen en echt varen op een lesboot met instructeur.",
        },
        {
          title: "Je hebt je vaarbewijs",
          description:
            "Na de cursus wordt je vaarbewijs geregeld en het fysieke bewijs komt binnen ongeveer twee weken bij je aan. Zonder examen en zonder vervaldatum.",
        },
      ],
      note:
        "De cursus wordt gegeven door erkende watersportscholen en federaties, niet door ons: jij kiest waar en wanneer je hem volgt. Met de titulín in handen boek je elke boot uit onze vloot met vaarbewijs.",
    },
    fleet: {
      title: "Met de Basislicentie is deze vloot van jou!",
      body:
        "De Licencia de Navegación is genoeg om onze speedboten Mingolla Brava 19, Trimarchi 57S en Pacific Craft 625 te huren, met motoren van 80, 110 en 115 pk en Tossa de Mar binnen bereik. Sinds oktober 2026 is het bovendien het minimale vaarbewijs dat de wet eist om welke motorboot dan ook te huren. Eén cursusdag, vele zomers zelf aan het roer.",
      cta: "Bekijk de boten die je mag besturen",
    },
    faqTitle: "Veelgestelde vragen over de titulín",
    faq: [
      {
        q: "Heb ik nu al een vaarbewijs nodig om een boot te huren?",
        a: "Ja. Sinds 1 oktober 2026 eist RD 1188/2025 een vaarbewijs van iedereen die een motorboot huurt, ook voor boten tot 5 meter en 15 pk die vroeger zonder vaarbewijs werden verhuurd. De Licencia de Navegación is het snelst te halen: in 1 dag, zonder examen.",
      },
      {
        q: "Hoe lang duurt de cursus en is er een examen?",
        a: "Eén dag: 2 uur theorie en 4 uur praktijk aan boord. Er is geen examen; na afloop wordt het vaarbewijs geregeld en het fysieke bewijs komt binnen ongeveer twee weken bij je aan.",
      },
      {
        q: "Wat mag ik besturen met de Licencia de Navegación?",
        a: "Motorboten tot 6 meter lengte, overdag en tot 2 zeemijl van een haven of schuilplaats, plus waterscooters van klasse C. In onze vloot dekt hij de Mingolla Brava 19, de Trimarchi 57S en de Pacific Craft 625.",
      },
      {
        q: "Verloopt hij? Vanaf welke leeftijd kan ik hem halen?",
        a: "Hij verloopt nooit en is geldig in heel Spanje. Je kunt hem halen vanaf 18 jaar, of met 16 of 17 als je ouders of voogd toestemming tekenen.",
      },
      {
        q: "Ik heb een vaarbewijs uit een ander land, is dat geldig?",
        a: "Als het gelijkwaardig is (ICC, het Franse Permis Côtier, het Duitse SBF See en andere Europese vaarbewijzen), ja. Op onze pagina met boten met vaarbewijs staat een gratis online check: controleer het vóór je boekt en neem het originele document mee op de dag zelf.",
      },
      {
        q: "En als ik helemaal geen vaarbewijs wil halen?",
        a: "Je kunt de privé-excursie met schipper boeken: een professional vaart de boot en niemand aan boord heeft een vaarbewijs nodig, op elke datum van het seizoen. Sinds 1 oktober 2026 verhuren we geen boten zonder vaarbewijs meer.",
      },
    ],
    alternative: {
      title: "Liever niet zelf aan het roer?",
      body:
        "Bij de privé-excursie met schipper heb je geen enkel vaarbewijs nodig, nu niet en ook niet onder de nieuwe wet: een professionele schipper brengt jullie naar baaien en zeegrotten tussen Blanes en Tossa de Mar terwijl jullie er alleen maar van genieten.",
      cta: "Bekijk de excursie met schipper",
      imageAlt: "Voorsteven van de privé-excursieboot voor anker in een baai tussen Blanes en Tossa de Mar",
    },
    boatClub: {
      text:
        "Met de titulín kun je ook varen met een maandelijkse bijdrage bij de Boat Club in Blanes, waarvan de wachtlijst open is.",
      cta: "Bekijk de Boat Club in Blanes",
    },
    ctaTitle: "Met de titulín in handen wacht de boot op je",
    ctaText:
      "Schrijf ons via WhatsApp voor beschikbare data en boten. Heb je nog geen vaarbewijs, dan vraagt de privé-excursie met schipper er geen.",
    ctaButton: "Stuur ons een WhatsApp",
    whatsappMessage:
      "Hallo, ik heb (of haal binnenkort) de Licencia de Navegación (titulín) en wil graag informatie over het huren van een boot.",
  },
  activitiesPage: {
    seoTitle: "Wat te doen in Blanes en Lloret de Mar naast de boot | Activiteiten",
    seoDescription: "Parasailing, buggy's, wakeboarden, suppen, opblaasbare attracties en een escape room in Blanes, Lloret de Mar en Fenals, vanaf 15 EUR. Te boeken via Activitatum; de boten en jetski's zijn van ons.",
    navLabel: "Activiteiten",
    hero: {
      title: "Wat te doen in Blanes en Lloret naast varen",
      subtitle: "Een boottocht duurt een halve dag. Blanes en Lloret liggen tien minuten uit elkaar, dus de rest van de dag past er helemaal in: dit is wat binnen handbereik ligt.",
    },
    chips: [
      "Vanaf 15 EUR",
      "Blanes en Lloret",
      "Directe boeking",
    ],
    intro: "Wij verhuren hier niets van: lokale bedrijven voeren het uit en je boekt via Activitatum, het bureau waarmee we samenwerken. Het staat hier omdat dit de vraag is die we het vaakst krijgen als je de boot terugbrengt.",
    teaserTitle: "En de rest van de dag?",
    teaserText: "Parasailing, buggy's, wakeboarden of suppen, op tien minuten van de haven. Wij verhuren ze niet: dat doet Activitatum, het activiteitenbureau waarmee we samenwerken.",
    afterBoatTitle: "De middag na de boot",
    afterBoatIntro: "Dit vertrekt allemaal vanaf het strand van Blanes, op loopafstand van de haven waar we afmeren. Het zijn sessies van tien tot twintig minuten: ze passen tussen het inleveren van de boot en het avondeten.",
    landDayTitle: "De dag zonder zee",
    landDayIntro: "Plannen van een halve dag in Lloret, voor als de wind de tocht wegneemt of je gewoon geen zin hebt om het over te doen.",
    rainyDayTitle: "En als het regent",
    priceFrom: "vanaf",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "De opblaasbare attractie die opstijgt door de trek van de boot. Vijf minuten, ervaring niet nodig.",
      },
      bananaBoat: {
        name: "Banana boat",
        note: "De klassieker achter de boot, vier tot acht personen per rit. In een groep het goedkoopste van het strand.",
      },
      paddle: {
        name: "Suppen",
        note: "Een uur op de plank door de baai. Rechtop staan lukt na een minuut of tien.",
      },
      wakeboard: {
        name: "Wakeboarden en waterskiën",
        note: "Met instructeur in de boot. Vijftien minuten is genoeg voor meerdere pogingen en om overeind te komen.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Een opblaasbare schijf achter de boot die draait tot er iemand af valt. Iedereen valt eraf.",
      },
      parasailing: {
        name: "Parasailing boven de baai van Lloret",
        note: "Tweehonderd meter kabel, opstijgen en landen vanaf het platform van de boot. Je gaat droog omhoog en komt droog terug.",
      },
      buggy: {
        name: "Buggy langs de kust",
        note: "Twee uur over onverharde wegen in het achterland van Lloret met een stop bij een uitzichtpunt. Rijbewijs B volstaat.",
      },
      holidayPack: {
        name: "Holiday Pack",
        note: "Drie wateractiviteiten op dezelfde middag, goedkoper dan los geboekt.",
      },
      escapeRoom: {
        name: "Escape room in Malgrat de Mar",
        note: "Negentig minuten binnen, op tien minuten van Blanes. Het plan voor dagen met tramuntana.",
      },
    },
    operatedByTitle: "Te boeken via Activitatum",
    operatedByText: "Activitatum is het activiteitenbureau waarmee we samenwerken, met dezelfde eigenaar als wij. Het brengt de agenda en de betaling van de aanbieders in Blanes, Lloret en Fenals samen. Wat op een motor over het water gaat blijft van ons: boten en jetski's boek je op deze site.",
    cta: "Bekijk activiteiten in Blanes",
    ctaSecondary: "Bekijk activiteiten in Lloret de Mar",
    ctaNote: "Activitatum opent in een nieuw tabblad.",
    faqTitle: "Veelgestelde vragen",
    faq: [
      {
        q: "Vertrekken de activiteiten vanaf dezelfde plek als de boten?",
        a: "Die in Blanes wel: het strand ligt naast de haven waar we afmeren. Die in Lloret de Mar liggen op zo'n tien minuten met de auto.",
      },
      {
        q: "Kan ik een activiteit doen op dezelfde dag dat ik de boot huur?",
        a: "Dat is het gebruikelijke. Een tocht van een halve dag laat de middag vrij, en de wateractiviteiten duren tussen tien minuten en een uur.",
      },
      {
        q: "Waarom wordt er op een andere site geboekt?",
        a: "Omdat andere bedrijven ze uitvoeren. Activitatum brengt de lokale aanbieders samen in één agenda, met directe bevestiging en het ticket op je telefoon.",
      },
      {
        q: "Verhuren jullie daar ook jetski's?",
        a: "Nee. De jetski's en de boten zijn van ons en worden hier geboekt, op deze site, zonder tussenpersoon.",
      },
    ],
  },
  coastrentOffice: {
    title: "Boekingskantoor in Lloret de Mar",
    opensOn: "opent op 1 februari 2027",
    open: "geopend",
    departures: "De boten vertrekken vanuit de haven van Blanes, op 10 minuten.",
    catalogCta: "Alle voertuigen van Coast Rent",
    paddlePick: "Suppen in Lloret de Mar (Coast Rent)",
    postBooking: "En op het land? Scooter, fiets of sup in Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Scooter- en motorverhuur in Lloret de Mar | Coast Rent",
    seoDescription:
      "Huur scooters, motoren en fietsen in Lloret de Mar bij Coast Rent: scooters vanaf 45€/dag, verzekering inbegrepen, reserveren zonder creditcard en gratis annuleren. Combineer het met je bootdag aan de Costa Brava.",
    navLabel: "Scooters",
    hero: {
      title: "Scooter- en motorverhuur in Lloret de Mar",
      subtitle:
        "Verken de Costa Brava over de weg met Coast Rent: scooters vanaf 45€/dag, motoren vanaf 75€/dag en fietsen vanaf 15€/dag in Lloret de Mar, met verzekering, helm en onbeperkte kilometers inbegrepen.",
    },
    chips: ["Scooters vanaf 45€/dag", "Verzekering inbegrepen", "Reserveren zonder kaart", "Gratis annuleren"],
    intro:
      "De zee is niet de enige manier om de Costa Brava te ontdekken. Met een motor of scooter verbind je Lloret de Mar, Tossa de Mar en de bochtige kustwegen langs de kliffen in je eigen tempo. Coast Rent in Lloret de Mar verhuurt scooters, motoren en fietsen met ophalen binnen enkele minuten en gratis annuleren.",
    vehiclesTitle: "Beschikbare voertuigen",
    vehicles: [
      {
        name: "Scooter 50cc",
        description: "Piaggio Liberty 50, ideaal om je door Lloret en langs de nabije kust te verplaatsen. Vanaf 45€/dag; rijbewijs AM of B volstaat.",
      },
      {
        name: "Scooter 125cc",
        description: "Kymco Sky Town 125 of MITT Urban 125: de perfecte balans voor tochten langs de Costa Brava. Vanaf 45€/dag; rijbewijs B van minstens 3 jaar of A1.",
      },
      {
        name: "Motoren 125cc en 650cc",
        description: "Motron X-Nord 125 vanaf 75€/dag, of CF Moto 650 MT vanaf 105€/dag voor lange ritten langs de Costa Brava en het binnenland van Girona (rijbewijs A2 of A).",
      },
      {
        name: "Fiets",
        description: "Een Rockrider, zonder rijbewijs, voor ritjes over de boulevard van Lloret. Vanaf 15€/dag.",
      },
    ],
    operatedByTitle: "Een service van Coast Rent",
    operatedByText:
      "De verhuur van scooters en motoren wordt verzorgd door Coast Rent, een lokaal bedrijf in Lloret de Mar dat wij aanbevelen. Reserveren, overdracht en klantenservice verlopen rechtstreeks via hun website, beschikbaar in jouw taal.",
    combineTitle: "Combineer zee en weg",
    combineText:
      "'s Ochtends de boot vanuit de haven van Blanes, met de titulín of met schipper; 's middags met de scooter naar Tossa de Mar over een van de mooiste kustwegen van Catalonië. Blanes en Lloret liggen 10 minuten van elkaar: je kunt beide op dezelfde dag doen.",
    cta: "Bekijk beschikbaarheid op coastrent.es",
    ctaNote: "Opent de website van Coast Rent in een nieuw tabblad.",
    faqTitle: "Veelgestelde vragen",
    faq: [
      {
        q: "Welk rijbewijs heb ik nodig om een scooter te huren in Lloret de Mar?",
        a: "Voor de 50cc-scooter volstaat rijbewijs AM of een autorijbewijs (B). Voor de 125cc heb je rijbewijs B van minstens 3 jaar oud of A1 nodig. De CF Moto 650 MT vereist rijbewijs A2 of A. Voor de fiets is geen rijbewijs nodig.",
      },
      {
        q: "Moet ik een borg betalen?",
        a: "Ja. Bij het ophalen laat je, afhankelijk van het voertuig, een borg van 50 tot 300€ achter, die je volledig terugkrijgt als je het onbeschadigd inlevert. Voor het reserveren is geen creditcard of vooruitbetaling nodig, en de WA-verzekering is inbegrepen in de prijs.",
      },
      {
        q: "Kan ik mijn reservering annuleren?",
        a: "Ja, annuleren is gratis tot 24 uur voor het ophalen.",
      },
      {
        q: "Kan ik de scooter combineren met een bootdag?",
        a: "Ja. Onze boten vertrekken vanuit de haven van Blanes, op zo'n 10 minuten van Lloret de Mar. Je kunt dus 's ochtends varen en 's middags de kust verkennen per scooter, of andersom.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club in Blanes (Costa Brava): varen met maandbijdrage",
    seoDescription:
      "Vaarclub in de haven van Blanes met maandbijdrage. Vaar langs de Costa Brava, ligplaats en onderhoud inbegrepen. Gratis wachtlijst.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Haven van Blanes · Costa Brava",
        title: "Boat Club in Blanes. Varen zonder een boot te kopen!",
        subtitle:
          "Een vaarclub met maandabonnement in Blanes. Betaal een vaste bijdrage, reserveer je tochten en vergeet ligplaats en onderhoud.",
      subtitleShort: "Eén vaste maandbijdrage, en geen zorgen over ligplaats en onderhoud.",
      feeBadge: ["per maand", "laagste prijs"],
      askShort: "Vraag het ons",
    },
    cta: "Zet me op de wachtlijst",
    ctaWhatsapp: "Vraag het via WhatsApp",
    ctaNote: "Pre-launch: je inschrijven is gratis en vrijblijvend.",
    closeTitle: "Schrijf je in op de wachtlijst van de Boat Club in Blanes",
    howTitle: "Hoe werkt de Boat Club?",
    howImageAlt: "Stel aan boord van de Trimarchi 57S, een van de boten van de vloot, varend in de haven",
    steps: [
      {
        title: "Je kiest een plan",
        text: "Je kiest het plan dat het best bij je past, wij leggen uit hoe het werkt en je tekent schriftelijk voordat je iets betaalt.",
      },
      {
        title: "Je reserveert je tijdslot",
        text: "Je kiest dag en tijdslot in de kalender: 3 per dag van mei tot en met augustus en 2 in de rest van het seizoen, van elk 4 uur. Je kunt er twee op dezelfde dag nemen en gebruikt dan twee reserveringen. Je bent altijd terug voor het donker.",
      },
      {
        title: "Je komt, en we gaan varen!",
        text: "Je vaart uit vanuit de haven van Blanes, zonder schipper en met je vaarbewijs. Zee, zon en de Costa Brava in je eigen tempo. Bij terugkomst doe je de check-out van de boot en dan ben je klaar tot je volgende tocht.",
      },
    ],
    includesTitle: "Wat de maandelijkse bijdrage omvat",
    includes: [
      "Ligplaats in de haven van Blanes, onderhoud en controles van de boot",
      "Reserveringsagenda van de club, met dezelfde regels voor alle leden",
      "Last Call: vrije tijdsloten in de laatste 48 uur ervoor, zonder een van je reserveringen te gebruiken",
      "2 uur praktijktraining op de boot met ons team als je lid wordt, voordat je zelf uitvaart",
      "Korting op het huren van de andere boten van Costa Brava Rent a Boat: 50 % in april, mei, september en oktober, en 30 % in juni, juli en augustus",
      "Tot 7 personen aan boord, jijzelf inbegrepen",
    ],
    plansTitle: "Boat Club: plannen en prijzen",
    plansIntro: "Varen zonder een boot te kopen",
    plans: [
      {
        name: "Doordeweeks",
        price: "220 €",
        per: "per maand",
        summary: "Om van maandag tot vrijdag te varen.",
        features: [
          "2 reserveringen tegelijk, van maandag tot vrijdag",
        ],
        note: "Weekenden niet inbegrepen.",
      },
      {
        name: "Volledige week",
        price: "350 €",
        per: "per maand",
        summary: "Doordeweeks en in het weekend.",
        features: [
          "3 reserveringen tegelijk, van maandag tot vrijdag",
          "Elk weekend 1 tijdslot, gegarandeerd",
        ],
        note: "Slechts 4 plekken met weekend in de hele club, verdeeld over Volledige week en Duo.",
      },
      {
        name: "Duo",
        price: "490 €",
        per: "per maand",
        summary: "Voor twee leden die het plan delen.",
        features: [
          "3 reserveringen tegelijk, van maandag tot vrijdag",
          "Elk weekend 1 tijdslot voor jullie samen, gegarandeerd",
          "Tweede lid inbegrepen",
        ],
        note: "Slechts 4 plekken met weekend in de hele club, verdeeld over Volledige week en Duo.",
      },
    ],
    plansFootnote:
      "Prijzen gepland voor de lancering, inclusief btw, plus een eenmalig inschrijfgeld van 500 € waarop de korting niet geldt. Het contract geldt voor één seizoen, van april tot oktober (7 maandbijdragen). We bevestigen alles schriftelijk voordat je iets betaalt.",
    offSeason: {
      name: "Lente en Herfst",
      price: "190 €",
      per: "per maand",
      summary: "Om te varen als het rustiger is, zonder zomer.",
      totalLine: "4 maandbijdragen: april, mei, september en oktober. {total} per seizoen",
      features: [
        "Reserveringen doordeweeks",
        "Weekenden alleen als er plek is",
      ],
      note: "Tot 4 plekken, naast de 12 zomerleden. Juni, juli en augustus zijn niet inbegrepen.",
    },
    weekend: {
      title: "Weekenden: slechts 4 plekken",
      all: "Maximaal 12 leden in de zomer",
      some: "4 met weekend (Volledige week en Duo)",
      rows: [
        { label: "Gegarandeerd", text: "1 tijdslot elk weekend, ook in juni, juli en augustus" },
        { label: "Als het vrij is", text: "Het andere tijdslot van die dag is ook voor jou" },
        { label: "Reserveren", text: "Minstens 24 uur van tevoren. Daarna wordt een nog vrij tijdslot opengesteld voor verhuur" },
      ],
      note: "Behalve bij slecht weer of pech. Gaat de clubboot stuk, dan vaar je met een andere van onze boten met vaarbewijs als er een vrij is; zo niet, dan haal je de tocht in.",
    },
    signup: {
      title: "Inschrijfgeld van 500 €: wanneer je minder betaalt",
      rows: [
        { label: "Je hebt al bij ons gehuurd", text: "Half inschrijfgeld: 250 €" },
        { label: "Je huurde in 2025 of 2026", text: "Half inschrijfgeld (250 €) en de eerste bijdrage voor de helft" },
        { label: "Je bent oprichtend lid: je legt je plek vast vóór 1 april 2027", text: "Half inschrijfgeld (250 €) en dezelfde bijdrage in je tweede seizoen" },
        { label: "Je probeert de clubboot eerst met een huur van 2 uur", text: "Word je binnen 30 dagen lid, dan trekken we wat je betaalde af van het inschrijfgeld" },
      ],
      note: "De halve eerste bijdrage combineert niet met de korting bij eenmalig betalen. De voordelen op het inschrijfgeld zijn niet te combineren: het gunstigste voor jou geldt, en de proeftocht telt niet als eerdere huur.",
    },
    outing: {
      title: "Wat kost elke tocht?",
      intro:
        "Hoe vaker je uitvaart, hoe minder je per tocht betaalt. We rekenen met een tocht van een tijdslot van 4 uur tegen de bijdragen van het seizoen, zonder inschrijfgeld.",
      question: "Hoe vaak zou je in het seizoen uitvaren?",
      rentalRow: "Dezelfde boot 4 uur huren, vanaf",
      trips: "{n} tochten",
      perPartner: "per lid",
      rentalRef:
        "Dezelfde boot 4 uur huren kost vanaf {price}, zonder brandstof: bij weinig tochten is huren nog steeds voordeliger.",
      fuelNote: "De brandstof komt bij beide opties apart.",
    },
    proof: {
      title: "Beheerd door het team dat al de boten in de haven beheert",
      text: "Costa Brava Rent a Boat verhuurt boten in de haven van Blanes en heeft een {rating} op 5 met {count} beoordelingen op Google. De club wordt door hetzelfde team beheerd.",
      link: "Bekijk de beoordelingen op Google",
    },
    pricing: {
      payLabel: "Betaalwijze",
      payMonthly: "Maandelijks betalen",
      payUpfront: "Eenmalig betalen",
      paySaving: "Bespaar {amount}",
      monthlyLine: "{months} maandbijdragen van april tot oktober: {total} per seizoen",
      upfrontLine: "Per seizoen, in één betaling. Maand voor maand zou het {total} zijn",
      perPartner: "{amount} per lid per maand",
      signupLine: "+ {amount} inschrijfgeld, eenmalig, met 2 uur training",
      allPlans: "Bij elk plan: na een tocht kun je meteen de volgende reserveren, tot 30 dagen vooruit.",
      planCta: "Ik heb interesse",
    },
    compareTitle: "Boat Club, huren of een eigen boot in Blanes?",
    compareIntro: "Er is geen eenduidig antwoord: het hangt af van hoe vaak je uitvaart.",
    compare: [
      {
        title: "Per uur huren",
        lead: "Een paar tochten per jaar?",
        text: "Je betaalt alleen als je vaart en je zit nergens aan vast. Het beste als je een paar keer per jaar vaart, en we blijven verhuren zoals altijd.",
      },
      {
        title: "Lid worden van de club",
        lead: "Regelmatig varen?",
        text: "Vaste bijdrage en een aantal tochten op een boot aan de steiger in Blanes, zonder ligplaats of onderhoud voor jouw rekening. Het loont als je tijdens het seizoen regelmatig wilt uitvaren.",
      },
      {
        title: "Een boot kopen",
        lead: "Heel veel varen?",
        text: "Hij is van jou wanneer je wilt, maar ligplaats, verzekering, onderhoud en de waarde die hij elk jaar verliest zijn voor jouw rekening. Het loont als je ontzettend veel vaart.",
      },
    ],
    requirementsTitle: "Voorwaarden om lid te worden van de Boat Club",
    requirements: [
      "Een geldige Licencia de Navegación Básica (LNB, het Spaanse basisvaarbewijs): je vaart zonder schipper en we controleren het bewijs voor elke tocht.",
      "Zorg dragen voor de boot: de brandstof van je tochten is voor jouw rekening, je doet bij terugkomst de check-out, geeft de sleutels terug en laat de boot schoon achter.",
      "Heb je nog geen vaarbewijs? Lees [[hoe je het kunt halen]] of schrijf ons en we wijzen je de weg.",
    ],
    faqTitle: "Veelgestelde vragen over de Boat Club in Blanes",
    faq: [
      {
        q: "Wat is een boat club?",
        a: "Een ledenclub waarvan de leden samen een boot gebruiken. Je betaalt een maandelijkse bijdrage, reserveert je tochten en de club regelt de ligplaats, het onderhoud en het beheer van het vaartuig.",
      },
      {
        q: "Is het zoals een deel van een boot kopen?",
        a: "Nee. Je koopt toegang, geen eigendom. Je bent lid van de club, geen mede-eigenaar van de boot, en wat je afneemt is een aantal tochten.",
      },
      {
        q: "Kan ik me nu al inschrijven en betalen?",
        a: "Op dit moment is er alleen een wachtlijst. Inschrijven kost niets en verplicht je tot niets. Zodra we plekken openen, schrijven we je met de voorwaarden schriftelijk.",
      },
      {
        q: "Heb ik een vaarbewijs nodig?",
        a: "Ja. Je vaart zonder schipper en er is een geldige [[Licencia de Navegación Básica (LNB)]] nodig. We controleren die voor elke tocht.",
      },
      {
        q: "Hoeveel leden komen er per boot?",
        a: "Maximaal 12 in de zomer, en slechts 4 daarvan met weekendplan, zodat reserveren makkelijk blijft. Daarnaast zijn er tot 4 plekken van het plan Lente en Herfst, zonder juni, juli en augustus.",
      },
      {
        q: "Wat kost de Boat Club in Blanes?",
        a: "De geplande plannen lopen van 220 tot 490 euro per maand over het seizoen van april tot oktober (7 maandbijdragen), inclusief btw, plus een eenmalig inschrijfgeld van 500 euro. Je kunt maand voor maand betalen of eenmalig met 10 % korting op de bijdragen. Voor lente en herfst is er een apart plan van 190 euro per maand (4 maandbijdragen). Alles wordt schriftelijk bevestigd voordat je betaalt.",
      },
      {
        q: "Wat moet ik zelf doen?",
        a: "De brandstof van je tochten betalen, bij terugkomst de check-out doen, de sleutels teruggeven en de boot schoon achterlaten. De ligplaats en het onderhoud regelt de club.",
      },
      {
        q: "Is het beter dan huren?",
        a: "Dat hangt af van hoe vaak je uitvaart. Als je een paar keer per jaar vaart, is per uur huren meestal voordeliger, en dat blijven we doen. De club is voor wie regelmatig wil varen.",
      },
      {
        q: "Hoeveel personen mogen er met me mee?",
        a: "De boot biedt plaats aan maximaal 7 personen aan boord, jijzelf inbegrepen. Dat is het maximale aantal plekken van de boot en het mag niet worden overschreden.",
      },
      {
        q: "Hoe werken weekendreserveringen?",
        a: "Slechts 4 plekken hebben een weekendplan (Volledige week en Duo), van maximaal 12 leden in de zomer. Elk van hen heeft elk weekend 1 gegarandeerd tijdslot, ook in juni, juli en augustus. Je reserveert minstens 24 uur van tevoren: daarna wordt het tijdslot dat nog vrij is opengesteld voor verhuur. Behalve bij slecht weer of pech.",
      },
      {
        q: "Welke training zit bij het inschrijfgeld en wat is de Last Call?",
        a: "Voordat je zelf uitvaart, krijg je 2 uur praktijktraining op de boot met ons team, ook als je het halve inschrijfgeld betaalt. Het is niet de cursus voor het vaarbewijs: dat moet je al hebben. Met Last Call kun je de tijdsloten reserveren die in de laatste 48 uur ervoor nog vrij zijn, zonder een van je reserveringen te gebruiken.",
      },
      {
        q: "En als mijn vaarbewijs niet Spaans is?",
        a: "Schrijf ons met de gegevens van je vaarbewijs en we controleren het voordat we je inschrijven. Vaarbewijzen uit andere landen worden stuk voor stuk bekeken.",
      },
      {
        q: "Is er een plan alleen voor lente en herfst?",
        a: "Ja: Lente en Herfst, 190 euro per maand in 4 maandbijdragen (april, mei, september en oktober), met reserveringen doordeweeks en weekenden alleen als er plek is. Er zijn tot 4 plekken, naast de 12 zomerleden, en juni, juli en augustus zijn niet inbegrepen.",
      },
    ],
    waitlist: {
      title: "Wachtlijst van de Boat Club",
      intro:
        "Laat je gegevens achter en we schrijven je zodra we plekken openen. Je betaalt nu niets.",
      firstName: "Voornaam",
      lastName: "Achternaam",
      phone: "Telefoon",
      email: "E-mail (optioneel)",
      license: "Heb je de Licencia de Navegación Básica (LNB)?",
      licenseYes: "Ja, die heb ik",
      licenseNo: "Nog niet",
      planLabel: "Plan waarin je geïnteresseerd bent",
      planAny: "Dat weet ik nog niet",
      submit: "Inschrijven",
      submitting: "Verzenden…",
      successTitle: "Je staat op de lijst",
      successText:
        "We hebben je ingeschreven. We schrijven je via WhatsApp zodra we plekken openen.",
      error:
        "We konden het niet verzenden. Controleer naam en telefoonnummer, of schrijf ons via WhatsApp.",
      privacy: "We gebruiken je gegevens alleen om je over de Boat Club te informeren.",
      privacyLink: "Privacybeleid",
      close: "Sluiten",
    },
  },
  captainedPage: {
    seoTitle: "Bootverhuur met Schipper Costa Brava | Vanuit Blanes",
    seoDescription:
      "Privé boottocht met schipper vanuit Blanes: baaien en grotten tot Tossa de Mar, zwemstop inbegrepen. Tot 6 personen, vanaf 265€ voor 2 uur. {rating}★ op Google.",
    heroTitle: "Bootverhuur met schipper aan de Costa Brava",
    heroSubtitle: "Jouw privé boottocht van Blanes naar Tossa de Mar, zonder vaarbewijs of ervaring, vanaf {price} EUR voor 2 uur.",
    heroSecondaryCta: "Vaarbewijs? Boten zonder schipper",
    heroImageAlt: "Boot voor anker in een turquoise baai aan de Costa Brava, met zwemmers in de buurt",
    heroDescription:
      "Jij hoeft alleen te genieten: onze professionele schipper brengt jullie naar baaien met helder water en zeegrotten tussen Blanes en Tossa de Mar, en gaat voor anker op het mooiste plekje van de dag zodat jullie kunnen zwemmen. Zonder vaarbewijs, zonder ervaring en zonder je ergens zorgen over te maken.",
    badgeSkipper: "Professionele schipper inbegrepen",
    badgeCapacity: "Tot 6 personen",
    badgeNoLicense: "Geen vaarbewijs of ervaring nodig",
    whatIsTitle: "Wat is de privé boottocht met schipper",
    whatIsIntro:
      "Het is een bootverhuur waarbij de schipper inbegrepen is: je reserveert de hele boot voor je groep en een professional zorgt voor het varen, de route en het ankeren. Niemand aan boord heeft een vaarbewijs nodig en het plan past zich aan jullie aan, niet aan het schema van een gedeelde tour.",
    cardSkipperTitle: "De schipper kent elke baai",
    cardSkipperDesc:
      "De schipper kiest de route en de ankerplek van de dag op basis van de wind en de staat van de zee, en vertelt jullie onderweg wat jullie zien.",
    cardCovesTitle: "Baaien en grotten die je te voet niet bereikt",
    cardCovesDesc:
      "Plekjes aan de kust tussen Blanes en Tossa de Mar die alleen over zee bereikbaar zijn, ver van de volle stranden.",
    cardSwimTitle: "Zwemstop",
    cardSwimDesc:
      "Voor anker in een baai met helder water en tijd om te zwemmen. Jullie kunnen snorkeluitrusting of een suppboard als extra toevoegen.",
    cardComfortTitle: "Boot uitgerust voor de dag",
    cardComfortDesc:
      "Zonnedek voor en achter, biminitop, zoetwaterdouche, tafel en bluetoothspeakers voor jullie muziek.",
    synonymsTitle: "Boot met schipper, privé excursie of boottocht: het is hetzelfde",
    synonymsBody:
      "Bootverhuur met schipper, privé boottocht, privé rondvaart of private boat tour zijn verschillende namen voor hetzelfde plan: een boot alleen voor jouw groep met een professional aan het roer. Het tegenovergestelde is huren zonder schipper (je vaart zelf).",
    routeTitle: "De route: van Blanes naar Tossa de Mar langs de baaien",
    routeIntro:
      "Er is geen vast parcours: de schipper bepaalt de route en de ankerplek op basis van de zee van die dag. Dit is de gebruikelijke route als het weer meezit.",
    routeStops: [
      "Haven van Blanes: inschepen en vertrekken met jullie schipper. Er is parkeren naast de boot als extra.",
      "Cala Sant Francesc en Santa Cristina: de eerste baaien met helder water, op een paar minuten van de haven.",
      "Lloret de Mar en Fenals: stranden en kliffen gezien vanaf zee, de gebruikelijke zone om te ankeren en te zwemmen.",
      "Tossa de Mar en de zeegrotten: het wildste stuk, met de middeleeuwse vestingmuur gezien vanaf het water (30-45 min varen vanuit Blanes).",
    ],
    routeNote:
      "Is er een baai waar jullie graag naartoe willen? Zeg het bij het inschepen tegen de schipper: als de zee het toelaat, wordt die in de route opgenomen.",
    includedTitle: "Wat de prijs omvat",
    includedItems: [
      "Professionele schipper",
      "Ligplaats in de haven van Blanes",
      "Schoonmaak van de boot",
      "Aansprakelijkheidsverzekering met ongevallendekking voor de opvarenden",
      "Btw",
    ],
    notIncludedTitle: "Wat niet inbegrepen is",
    notIncludedItems: [
      "Brandstof: die wordt aan het einde afgerekend op basis van het werkelijke verbruik van de tocht",
      "Optionele extra's: koelbox, snorkeluitrusting, suppboard of parkeren naast de boot",
    ],
    fuelNote:
      "Brandstof is niet bij de prijs inbegrepen. Bij terugkomst in de haven wordt bijgetankt wat verbruikt is en betaal je op basis van het werkelijke verbruik van jullie tocht.",
    boatTitle: "De boot: Pacific Craft 625 Open",
    boatIntro:
      "De tocht wordt gemaakt aan boord van onze grootste boot, een Pacific Craft 625 Open met een Yamaha-motor van 115 pk: stabiel, snel en gemaakt om de dag in de zon tussen de baaien door te brengen.",
    boatCta: "Bekijk de details van de privé boottocht",
    specCapacityLabel: "Plaatsen",
    specEngineLabel: "Motor",
    specLengthLabel: "Lengte",
    specDepositLabel: "Borg",
    pricingTitle: "Prijzen van de privé boottocht met schipper",
    pricingIntro:
      "De prijs is per boot, niet per persoon: met zes komt dat neer op vanaf 45€ per persoon voor 2 uur. Seizoen van april tot oktober, vertrek tussen 9:00 en 20:00.",
    pricingColDuration: "Duur",
    pricingDurations: ["2 uur", "3 uur", "4 uur"],
    seasonLow: "April-juni en september",
    seasonMid: "Juli",
    seasonHigh: "Augustus",
    pricingNote:
      "Borg van 200€ die na afloop van de tocht wordt teruggegeven. De brandstof wordt apart betaald op basis van het verbruik.",
    forWhomTitle: "Voor wie is deze tocht",
    forWhomItems: [
      {
        title: "Vieringen en jubilea",
        text: "Een verjaardag, een huwelijksaanzoek of een jubileum met de hele boot voor jullie alleen. Vertel ons bij het reserveren wat jullie vieren en voeg de koelbox als extra toe om koel mee te nemen wat jullie willen.",
      },
      {
        title: "Gezinnen met kinderen",
        text: "De schipper zorgt voor de boot en jij voor je gezin. Zwemvesten en veiligheidsuitrusting aan boord, en zwemmen in rustige, ondiepe baaien.",
      },
      {
        title: "Vriendengroepen",
        text: "Tot 6 personen met muziek via bluetooth, dubbel zonnedek en stops om het water in te springen. Het perfecte dagplan zonder dat iemand nuchter aan het roer hoeft te blijven.",
      },
      {
        title: "Koppels",
        text: "Twee uur bij zonsondergang voor anker tegenover de kust, zonder andere mensen aan boord. De privéversie van een boottocht langs de Costa Brava.",
      },
    ],
    howToTitle: "Hoe je jouw tocht met schipper reserveert",
    howToIntro: "Van de aanvraag tot de duik in de eerste baai in vijf stappen.",
    howToSteps: [
      {
        title: "Kies dag en duur",
        text: "Tochten van 2, 3 of 4 uur, van april tot oktober, tussen 9:00 en 20:00. Twijfelen jullie? Met 3 uur kom je rustig tot de omgeving van Tossa, zwemstop inbegrepen.",
      },
      {
        title: "Stuur je aanvraag",
        text: "Reserveer via de website of via WhatsApp. Wij bevestigen de beschikbaarheid en het ontmoetingspunt, en de betaling gebeurt persoonlijk op de dag van vertrek.",
      },
      {
        title: "Kom naar de haven van Blanes",
        text: "Meld je zo'n 15 minuten van tevoren met identiteitskaart of paspoort. De borg van 200€ wordt in de haven afgegeven en na afloop teruggegeven.",
      },
      {
        title: "Varen, ankeren en zwemmen",
        text: "De schipper past de route aan de zee van die dag aan: baaien, grotten en een stop voor anker om te zwemmen waar het water het mooist is.",
      },
      {
        title: "Terug naar de haven",
        text: "Bij terugkomst betaal je de brandstof op basis van het werkelijke verbruik en krijg je de borg terug. Dan hoef je alleen nog de datum van de volgende keer te kiezen.",
      },
    ],
    vsTitle: "Met schipper of zelf varen?",
    vsIntro:
      "Beide opties bestaan in onze vloot. Het verschil is wie de boot bestuurt: op de privé boottocht doet onze schipper dat en heeft niemand een vaarbewijs nodig; huur je zonder schipper (je vaart zelf), dan ben jij de schipper.",
    vsCaptainedTitle: "Met schipper: deze boottocht",
    vsCaptainedText:
      "Voor wie helemaal wil ontspannen, iets te vieren heeft of geen vaarbewijs heeft en toch tot de grotten van Tossa wil komen zonder beperking in vermogen.",
    vsSelfDriveTitle: "Zonder schipper: je vaart zelf",
    vsSelfDriveText:
      "Met de Licencia de Navegación (te halen in 1 dag, zonder examen) of een hoger vaarbewijs kun je onze speedboten van 80-115 pk huren en je eigen route bepalen.",
    vsLinkLicensed: "Speedboten zonder schipper (met vaarbewijs)",
    vsLinkFree: "Wat de titulín is",
    faq: [
      {
        q: "Heb ik een vaarbewijs of ervaring nodig voor deze tocht?",
        a: "Nee. De professionele schipper is inbegrepen en zorgt voor het varen, de route en het ankeren. Jullie hoeven alleen maar aan boord te stappen en te genieten.",
      },
      {
        q: "Hoeveel mensen kunnen er mee?",
        a: "Tot 6 personen, en de schipper neemt geen van jullie plaatsen in. De limiet is strikt: de verzekeringspolis vermeldt de opvarenden van de boot en we kunnen niemand extra meenemen.",
      },
      {
        q: "Wat is bij de prijs inbegrepen?",
        a: "Professionele schipper, ligplaats, schoonmaak, btw en een aansprakelijkheidsverzekering met ongevallendekking voor de opvarenden. De brandstof is niet inbegrepen: die wordt aan het einde afgerekend op basis van het werkelijke verbruik van de tocht.",
      },
      {
        q: "Wat kost de privé boottocht?",
        a: "Vanaf 265€ voor 2 uur van april tot juni en in september, 285€ in juli en 310€ in augustus. Er zijn ook tochten van 3 uur (vanaf 350€) en 4 uur (vanaf 420€). De prijs is per boot, voor maximaal 6 personen.",
      },
      {
        q: "Welke route varen we en wie bepaalt die?",
        a: "De gebruikelijke route gaat langs de baaien tussen Blanes en Tossa de Mar: Cala Sant Francesc, Santa Cristina, Fenals, Lloret en de grotten in de omgeving van Tossa. De schipper kiest de route en de ankerplek op basis van de wind en de staat van de zee, en kan de baai die jullie vragen opnemen als de omstandigheden het toelaten.",
      },
      {
        q: "Kunnen we zwemmen en snorkelen?",
        a: "Ja. De tocht bevat een stop voor anker in een baai om te zwemmen. Willen jullie snorkelen of suppen, dan voeg je dat bij het reserveren toe als extra.",
      },
      {
        q: "Wat gebeurt er bij slecht weer?",
        a: "Annuleren wij wegens slecht weer, dan kies je een nieuwe datum, een tegoedbon voor het betaalde bedrag met 12 maanden geldigheid of je geld terug. Met de Slechtweergarantie kun je bovendien zelf annuleren met volledige terugbetaling als de AEMET-verwachting van de dag ervoor een kustwaarschuwing of 15 knopen of meer geeft.",
      },
      {
        q: "Wat is het verschil met een boot huren zonder schipper?",
        a: "Als je zonder schipper huurt, vaar je zelf, en daarvoor heb je minstens de Licencia de Navegación nodig. Op de privé boottocht wordt de boot gevaren door onze schipper: niemand van de groep heeft een vaarbewijs nodig en jullie gaan allemaal als passagier mee. Het is de optie om helemaal te ontspannen of voor groepen zonder vaarbewijs.",
      },
    ],
    linksTitle: "Blijf ontdekken",
    linksBlanes: "Bootverhuur in Blanes",
    linksTossa: "Bootverhuur in Tossa de Mar",
    linksPricing: "Alle prijzen van de vloot",
    linksGarantias: "Slechtweergarantie en verlaagde borg",
    linksBlogTossa: "De route Blanes-Tossa per boot, stap voor stap",
    crossLinkLabel: "Privé boottocht met schipper",
    ctaTitle: "Reserveer jouw privé boottocht met schipper",
    ctaDescription:
      "Vertel ons welke dag jullie willen uitvaren en met hoeveel jullie zijn. Wij bevestigen de beschikbaarheid meteen en de betaling gebeurt persoonlijk, zonder online afrekenen.",
    ctaButton: "Reserveren via WhatsApp",
  },
  shopPage: {
    gate: {
      title: 'Winkel in vroege toegang',
      subtitle: 'We bereiden de lancering voor. Voer het wachtwoord in om een kijkje te nemen.',
      placeholder: 'Wachtwoord',
      button: 'Binnenkomen',
      error: 'Onjuist wachtwoord',
    },
    seoTitle: "Shop: Costa Brava Culture T-shirts en tote bags | Costa Brava Rent a Boat",
    seoDescription:
      "T-shirts en tote bags uit de Costa Brava Culture collectie, ontworpen met Laura Cabanas (Lloret de Mar). Gelimiteerde editie, veilig betalen en gratis ophalen in de haven van Blanes of verzending naar het Spaanse vasteland.",
    navLabel: "Shop",
    hero: {
      collabBadge: "Samenwerking met Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Een capsulecollectie ontworpen met Laura Cabanas, modeontwerpster uit Lloret de Mar: een oversized T-shirt in twee kleuren en een tote bag, met de illustratie van onze boot langs de kust.",
      limitedNote: "Gelimiteerde editie: op is op.",
      credit: "Illustratie van Laura Cabanas. Gefotografeerd in de haven van Blanes.",
      meta: "3 stuks",
      cta: "Bekijk de stukken",
    },
    products: {
      tee: {
        name: "Costa Brava Culture T-shirt",
        description:
          "Oversized katoenen T-shirt met de logo's van Costa Brava Rent a Boat en Laura Cabanas op de borst en de grote illustratie op de rug.",
      },
      tote: {
        name: "Costa Brava Culture tote bag",
        description:
          "Koningsblauwe stoffen tas met de Costa Brava Culture illustratie in het wit. Voor het strand, de boodschappen of je bootdag.",
      },
    },
    colors: {
      butter: "Botergeel",
      navy: "Marineblauw",
      royal: "Koningsblauw",
    },
    colorLabel: "Kleur",
    sizeLabel: "Maat",
    viewBack: "Achterkant bekijken",
    viewFront: "Voorkant bekijken",
    viewEditorial: "Op straat",
    addToCart: "In winkelwagen",
    outOfStock: "Uitverkocht",
    lowStock: "Laatste stuks",
    unitsLeft: "Nog {n} over",
    alsoIn: "Ook in {color}",
    selectSizeFirst: "Kies je maat om verder te gaan",
    fitNote: "Unisex oversized pasvorm. Wil je hem strakker, bestel dan een maat kleiner.",
    trust: {
      pickup: "Gratis ophalen in de haven van Blanes",
      shipping: "Levering op het Spaanse vasteland in 3 tot 7 dagen",
      payment: "Veilig betalen met kaart, Apple Pay of Google Pay",
    },
    pack: {
      title: "Neem ze allebei",
      text: "T-shirt en tote bag in dezelfde bestelling: het pakket trekken we af bij het afrekenen en thuisbezorging is gratis.",
      saving: "Je bespaart",
      instead: "in plaats van",
      cta: "Kies een T-shirt",
    },
    boatCta: {
      title: "De boot past niet in de tas",
      text: "De illustratie komt van een van onze boten in de haven van Blanes, waar we motorboten per uur verhuren en tochten met schipper maken.",
      cta: "Bekijk boten en prijzen",
    },
    cart: {
      title: "Je winkelwagen",
      empty: "Je winkelwagen is leeg. Voeg een T-shirt of tote bag toe om te beginnen.",
      quantity: "Aantal",
      remove: "Verwijderen",
      subtotal: "Subtotaal",
      added: "Toegevoegd aan je winkelwagen",
      discount: "Pakket T-shirt + tote",
      freeShippingReached: "Gratis thuisbezorging inbegrepen",
      toFreeShipping: "Je hebt nog {importe} nodig voor gratis bezorging",
      shippingNote: "Gratis ophalen in de haven van Blanes of verzending naar het Spaanse vasteland (4,95 EUR). Je kiest bij het afrekenen.",
      checkout: "Afrekenen",
      checkoutLoading: "Betaling voorbereiden...",
      securePayment: "Veilig betalen met kaart, Apple Pay of Google Pay",
      itemUnavailable: "Sommige artikelen in je winkelwagen zijn uitverkocht en gemarkeerd. Verwijder ze om verder te gaan.",
      genericError: "De betaling kon niet worden gestart. Probeer het over een paar seconden opnieuw.",
      legalNote: "Door te betalen accepteer je de {enlace}.",
      legalNoteLink: "verkoopvoorwaarden van de shop",
    },
    delivery: {
      title: "Bezorging",
      pickupTitle: "Ophalen in de haven van Blanes",
      pickupText:
        "Gratis. We nemen contact op om het ophalen af te spreken; heb je een boottocht geboekt, dan geven we het je diezelfde dag in de haven.",
      pickupLauraTitle: 'Ophalen bij Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Gratis. Haal je bestelling op bij de Laura Cabanas-winkel in Carrer del Carme 5, Lloret de Mar. We bevestigen openingstijden en adres bij je bestelling.',
      shippingTitle: "Thuisbezorging",
      shippingText: "Verzending naar het Spaanse vasteland voor 4,95 EUR. Je ontvangt het binnen 3 tot 7 werkdagen.",
    },
    designer: {
      title: "Over Laura Cabanas",
      text:
        "Laura Cabanas is modeontwerpster uit Lloret de Mar. Deze capsule is ontstaan uit een gedeelde zomer aan de Costa Brava: haar lijnen en onze boten, in stukken gemaakt om de Middellandse Zee te dragen.",
      cta: "Bezoek lauracabanas.com",
    },
    success: {
      title: "Bestelling bevestigd",
      text: "Bedankt voor je aankoop. We hebben je het betaalbewijs per e-mail gestuurd en nemen contact op om de bezorging af te spreken.",
      pending: "Je betaling wordt bevestigd...",
      cta: "Verder winkelen",
      orderLabel: "Bestelling",
      total: "Totaal betaald",
      discount: "Pakketkorting",
    },
    cancelled: {
      title: "Betaling geannuleerd",
      text: "Er is niets afgeschreven. Je winkelwagen blijft bewaard voor als je de bestelling wilt afronden.",
    },
    faqTitle: "Veelgestelde vragen",
    faq: [
      {
        q: "Hoe werkt het ophalen in de haven van Blanes?",
        a: "Kies bij het afrekenen de ophaaloptie (gratis). We nemen contact op om een moment af te spreken; heb je een bootreservering, dan overhandigen we de bestelling op de dag van je tocht in dezelfde haven.",
      },
      {
        q: "Verzenden jullie buiten Spanje?",
        a: "Voorlopig verzenden we alleen naar het Spaanse vasteland (4,95 EUR, levering in 3 tot 7 werkdagen). Ben je op vakantie in de buurt, dan is ophalen in de haven van Blanes gratis.",
      },
      {
        q: "Hoe valt het T-shirt?",
        a: "Het is een unisex oversized pasvorm. Wil je het strakker, dan raden we een maat kleiner dan normaal aan.",
      },
      {
        q: "Wie zit er achter het ontwerp?",
        a: "De Costa Brava Culture collectie is ontworpen met Laura Cabanas, modeontwerpster uit Lloret de Mar, in samenwerking met Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'Met schipper',
      licensed: 'Met vaarbewijs',
      noLicense: 'Zonder vaarbewijs',
    },
    pages: {
      barcelona: {
        title: 'Boten voor je uitje vanuit Barcelona',
        description: 'Op 1 uur met de auto of de R1-trein is de haven van Blanes de dichtstbijzijnde plek om een boot te huren aan de Costa Brava: boten met de Licencia de Navegación of een privétocht met schipper.',
      },
      lloret: {
        title: 'Populaire boten voor je route naar Lloret de Mar',
        description: 'De boten die we het meest verhuren voor de route naar Lloret: met de Licencia de Navegación bereik je het strand van Lloret en verder, en met schipper heb je geen vaarbewijs nodig. Tot 7 personen afhankelijk van de boot.',
      },
      blanes: {
        title: 'Populaire boten in de haven van Blanes',
        description: 'De hele vloot vertrekt vanuit dezelfde haven van Blanes: boten voor 6-7 personen met de Licencia de Navegación en de privétocht met schipper. Dit zijn de meest geboekte.',
      },
      malgrat: {
        title: 'Populaire boten om te huren vanuit de haven van Blanes',
        description: "Op 10 minuten van Malgrat de Mar. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      santaSusanna: {
        title: 'Populaire boten om te huren vanuit de haven van Blanes',
        description: "Op 15 minuten van Santa Susanna. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      calella: {
        title: 'Populaire boten om te huren vanuit de haven van Blanes',
        description: "Op 20 minuten van Calella. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      pineda: {
        title: 'Populaire boten om te huren vanaf de haven van Blanes',
        description: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      palafolls: {
        title: 'Populaire boten om te huren vanaf de haven van Blanes',
        description: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      tordera: {
        title: 'Populaire boten om te huren vanaf de haven van Blanes',
        description: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Dit zijn de boten die je naar Lloret en Tossa de Mar brengen.",
      },
      tossa: {
        title: 'Boten voor je route naar Tossa de Mar',
        description: "Dit zijn de boten die Tossa de Mar bereiken: met de Licencia de Navegación, te halen in 1 dag, zonder examen, of met onze privétocht met schipper, waarvoor je geen vaarbewijs nodig hebt.",
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Costa Brava',
    destLloret: 'Lloret de Mar - 25 min',
    destTossa: 'Tossa de Mar - 45 min',
    destBlanesCoves: 'Baaien van Blanes',
    whyRentImgAlt: 'Vrienden genieten van een dagje varen met snorkelen aan de Costa Brava',
    coastBreakImgAlt: 'Boot voor anker in een baai met kristalhelder water aan de Costa Brava',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Heb ik een vaarbewijs nodig om een boot te huren in Blanes?',
          answer: "Ja. Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación, de titulín, is genoeg: te halen in 1 dag, zonder examen. Heb je die niet, boek dan de privétocht met schipper: hij vaart, jij geniet.",
        },
        {
          question: 'Hoeveel kost het om een boot te huren in de haven van Blanes?',
          answer: 'Boten met Licencia de Navegación huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € in het laagseizoen (april-juni, september-oktober), en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Inclusief btw, ligplaats, schoonmaak en verzekering; brandstof betaal je apart.',
        },
        {
          question: 'Waar kan ik naartoe varen vanuit Blanes?',
          answer: 'Vanuit de haven van Blanes kun je Cala Brava bezoeken (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min) en Tossa de Mar (45 min). Boten met vaarbewijs hebben een groter bereik voor verder gelegen bestemmingen.',
        },
        {
          question: 'Is er parkeergelegenheid bij de haven van Blanes?',
          answer: 'Ja. Er is gratis parkeren bij de haven van Blanes. Ook zijn er restaurants, nautische winkels en een tankstation in de havenwijk.',
        },
        {
          question: 'Wat is de beste tijd om een boot te huren in Blanes?',
          answer: 'Het seizoen loopt van april tot oktober. Juni en september bieden de beste prijzen en minder drukte. Augustus is hoogseizoen met de beste zeecondities maar hogere prijzen.',
        },
        {
          question: 'Kan ik een boot huren in Blanes op dezelfde dag?',
          answer: 'Ja, we accepteren last-minute reserveringen als er beschikbaarheid is. Neem contact op via WhatsApp op +34 611 500 372 om beschikbaarheid voor dezelfde dag te controleren.',
        },
        {
          question: 'Is varen vanuit Blanes veilig als het mijn eerste keer is?',
          answer: 'Ja. Bij de privétocht met schipper vaar je met een professional aan boord. Vaar je zelf, dan doe je dat met de Licencia de Navegación en voor vertrek leggen we je de boot, het ankeren en de veiligheidsuitrusting uit. Alle boten hebben reddingsvesten en noodmateriaal aan boord.',
        },
        {
          question: 'Hoe kom ik bij Haven Blanes?',
          answer: 'Haven Blanes ligt 60 km van Barcelona (1u met de auto via A-2/C-32/AP-7, afslag 9 richting Blanes), 35 km van Girona (40 min via AP-7 afslag 9) en 100 km van de Franse grens. Met de trein de R1 Rodalies-lijn vanaf Barcelona-Sants (1u 30 min naar station Blanes, dan 10 min met bus L2 of taxi naar de haven). Dichtstbijzijnde luchthaven: Girona-Costa Brava (35 km, 30 min).',
        },
        {
          question: 'Zijn er winkels of restaurants in Haven Blanes?',
          answer: 'Ja. Het havengebied van Blanes heeft meerdere restaurants met terras aan zee (specialiteit rijstgerechten en verse vis), een kleine supermarkt voor proviand, een nautische winkel, tankstation, openbare toiletten en douches. Het strand van Blanes centrum ligt direct naast de haven. Na de boottocht kunt u eten in de haven of naar de oude stad van Blanes lopen (10 min lopen).',
        },
      ],
      hero: {
        title: 'Bootverhuur in Blanes',
        subtitle: "Bootverhuur direct in de haven van Blanes. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper: boten voor 6-7 personen en een privétocht voor maximaal 6. Gratis parkeren op 100 m van de ligplaats. Vanaf hier vaar je naar Sa Palomera (5 min), Cala Sant Francesc (8 min), Cala Treumal (15 min), Lloret de Mar (15-25 min) en Tossa de Mar (30-45 min).",
        badgePort: 'Haven van Blanes',
        badgeCapacity: 'Tot 7 personen',
        badgeDuration: '2-8 uur',
        imageAlt: 'Baai met turquoise water bij de haven van Blanes, vertrekpunt van de vloot',
      },
      sections: {
        whyBlanesTitle: 'Waarom kiezen voor Blanes voor je bootverhuur?',
        strategicLocation: 'Strategische Ligging',
        strategicLocationDesc: 'Blanes is de zuidelijke poort van de Costa Brava, met directe toegang tot de meest spectaculaire baaien. Vanuit de haven van Blanes kun je noordwaarts varen naar Lloret de Mar of zuidwaarts de kust verkennen richting Malgrat de Mar.',
        safePorts: 'Veilige en Complete Haven',
        safePortsDesc: 'De haven van Blanes biedt alle faciliteiten: parkeren, restaurants, nautische winkels, brandstof en diensten. Een perfect vertrekpunt voor je maritieme avontuur.',
        accessibleCoves: 'Bereikbare Baaien',
        accessibleCovesDesc: 'Vanuit Blanes heb je gemakkelijk toegang tot Cala Brava, Cala Sant Francesc, de stranden van Lloret en vele ongerepte baaien. Korte afstanden, meer tijd om te genieten.',
        allLevels: 'Voor Alle Niveaus',
        allLevelsDesc: 'Of het nu je eerste keer is of je een ervaren zeiler bent, Blanes biedt rustig water voor beginners en spannende routes voor avonturiers.',
        destinationsTitle: 'Belangrijkste Bestemmingen vanuit Blanes',
        calaBrava: 'Cala Brava',
        calaBravaTime: '15 minuten varen',
        calaBravaDesc: 'Ongerepte baai met kristalhelder water. Perfect voor snorkelen en ontspanning.',
        lloretDeMar: 'Lloret de Mar',
        lloretTime: '25 minuten varen',
        lloretDesc: 'Levendige stranden met strandtenten en watersporten.',
        calaSantFrancesc: 'Cala Sant Francesc',
        calaSantFrancescTime: '10 minuten varen',
        calaSantFrancescDesc: 'Beschutte baai ideaal voor gezinnen met kleine kinderen.',
        servicesTitle: 'Diensten in de Haven van Blanes',
        portAmenities: 'Havenfaciliteiten',
        freeParking: 'Gratis parkeren beschikbaar',
        fuelStation: 'Maritiem tankstation',
        restaurants: 'Restaurants en cafés',
        nauticalShops: 'Nautische winkels',
        howToGet: 'Hoe te Bereiken',
        fromBarcelona: 'Vanuit Barcelona: AP-7 richting Girona, afslag Blanes (60 min)',
        fromGirona: 'Vanuit Girona: N-II richting Blanes (45 min)',
        fromFrance: 'Vanuit Frankrijk: AP-7 richting Barcelona, afslag Blanes',
        publicTransport: 'Openbaar vervoer: RENFE trein lijn R1 naar Blanes',
        ctaTitle: 'Klaar om vanuit Blanes te vertrekken?',
        ctaDescription: 'Reserveer je boot en ontdek de mooiste baaien van de Costa Brava',
        ctaButton: 'Reserveren vanuit Blanes',
        mapTitle: 'Locatie - Haven van Blanes',
        fleetTitle: 'Onze Vloot in de Haven van Blanes',
        fleetIntro: 'Onze vloot ligt in de haven van Blanes, klaar om te varen van april tot oktober. Sinds 1 oktober 2026 wordt er alleen met vaarbewijs verhuurd: 3 boten met vaarbewijs (Mingolla Brava 19, Trimarchi 57S en Pacific Craft 625, voor 6-7 personen) die je vaart met de Licencia de Navegación, en een privétocht met schipper voor wie liever niet zelf stuurt. Alle boten worden dagelijks gecontroleerd en zijn WA-verzekerd.',
        fleetNoLicense: 'Zonder vaarbewijs',
        fleetLicense: 'Met vaarbewijs',
        fleetFrom: 'Vanaf',
        fleetViewDetails: 'Details bekijken',
        guideTitle: 'Complete Gids: Boot Huren in Blanes',
        guideRequirementsTitle: 'Voorwaarden om een boot te huren',
        guideRequirementsText: "Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación is genoeg (de titulín: te halen in 1 dag, zonder examen); PNB, PER of Europese equivalenten gelden ook. Je moet ook ouder dan 18 zijn en een ID-kaart of paspoort tonen. Voor vertrek leggen we je de boot, het ankeren en de veiligheidsuitrusting uit. Zonder vaarbewijs kun je mee op de privétocht met schipper, daarvoor is er geen nodig.",
        guideSeasonTitle: 'Seizoen en tijden',
        guideSeasonText: 'Het bootseizoen in Blanes loopt van april tot oktober. We bieden drie tijdsloten: ochtend (9:00-13:00), middag (14:00-18:00) en hele dag (9:00-18:00). Juni en september zijn ideaal: aangename temperaturen, kalme zee en minder drukte.',
        guideIncludedTitle: 'Wat is inbegrepen',
        guideIncludedText: 'De huur omvat btw, ligplaats, schoonmaak, WA-verzekering, goedgekeurde veiligheidsuitrusting (reddingsvesten, brandblusser, noodfakkels) en een zwemtrap. Brandstof is bij geen enkele boot inbegrepen: je betaalt die apart op basis van het werkelijke verbruik.',
        guideBookingTitle: 'Hoe te reserveren',
        guideBookingText: 'U kunt reserveren via onze website (we bevestigen via WhatsApp binnen 2 uur), via WhatsApp op +34 611 500 372 in het Spaans, Engels en Catalaans, of direct in de haven van Blanes bij beschikbaarheid.',
        pricingTitle: 'Prijzen Boothuur in Blanes 2026',
        pricingIntro: 'Onze tarieven varieren per seizoen en huurduur. Alle prijzen zijn inclusief BTW, ligplaats en reiniging.',
        pricingSeasons: 'Laagseizoen: april-juni en september-oktober. Middenseizoen: juli. Hoogseizoen: augustus. In het weekend geldt een toeslag van 15%.',
        pricingBoatCol: 'Boot',
        pricingCapacityCol: 'Capaciteit',
        pricingLowCol: 'Laagseizoen (2u)',
        pricingHighCol: 'Hoogseizoen (2u)',
        pricingFuelNote: '* Brandstof is bij geen enkele boot inbegrepen en betaal je apart.',
        pricingFullDetails: 'Alle tarieven en duur bekijken',
        experiencesTitle: 'Populaire Ervaringen vanuit Blanes',
        expSnorkelTitle: 'Snorkelen bij Cala Brava',
        expSnorkelDesc: 'Vaar 15 minuten naar Cala Brava en ontdek de onderwaterwereld. Kristalhelder water met tot 15 meter zicht. Snorkeluitrusting te huur voor slechts 7,50 €.',
        expSunsetTitle: 'Zonsondergangstocht',
        expSunsetDesc: 'Boek het laatste middagslot en geniet van de zonsondergang op zee. Het gouden licht op de kliffen van de Costa Brava is onvergetelijk.',
        expTossaTitle: 'Dagtrip naar Tossa de Mar',
        expTossaDesc: 'Met de titulín of met een schipper vaar je 30-45 min naar het noorden tot de Vila Vella van Tossa de Mar, langs verborgen baaien en spectaculaire kliffen. Ga voor anker voor de middeleeuwse muren en zwem in turquoise water.',
        expFishingTitle: 'Sportvissen',
        expFishingDesc: 'De wateren voor Blanes zijn rijk aan goudbrasem, zeebaars en zeebrasem. Anker boven de rotsachtige zeebodem tussen Blanes en Lloret voor een dag vissen.',
        nearbyTownsTitle: 'Plaatsen in de buurt van de haven van Blanes',
        nearbyTownsIntro: 'Toeristen die verblijven aan de kust van Maresme kunnen gemakkelijk de haven van Blanes bereiken:',
        nearbyTownsMalgratTime: '10 min',
        nearbyTownsSantaSusannaTime: '15 min',
        nearbyTownsCalellaTime: '20 min met de auto',
        nearbyTownsConjunction: 'en',
        nearbyTownsTransport: 'Ook bereikbaar met de RENFE-trein lijn R1.',
        crossLinksTitle: 'Ontdek onze diensten vanuit Blanes',
        crossLinkCostaBrava: 'Verken de hele Costa Brava per boot',
        crossLinkLicenseFree: 'Zonder vaarbewijs: wat verandert er per 1 oktober',
        crossLinkLicensed: 'Boten met vaarbewijs in Blanes',
        crossLinkPricing: 'Prijzen en tarieven per seizoen',
        crossLinkLloret: 'Boottocht naar Lloret de Mar',
        crossLinkTossa: 'Vaar naar Tossa de Mar',
        mapIframeTitle: 'Locatiekaart - Haven van Blanes',
      },
      schema: {
        name: 'Bootverhuur in Blanes, Costa Brava',
        description: 'Bootverhuur in Blanes met Licencia de Navegación of met schipper. Haven van Blanes, Costa Brava. Boten voor maximaal 7 personen.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Heb ik een vaarbewijs of ervaring nodig om Lloret per boot te bereiken?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Met de titulín vaar je zelf in ongeveer 15-25 minuten naar het strand van Lloret; bij de privétocht met schipper heb je geen vaarbewijs of ervaring nodig.",
        },
        {
          question: 'Hoe ver kan ik varen vanuit Blanes richting Lloret?',
          answer: 'Met de Licencia de Navegación bereik je de hele kust van Lloret: de 7 baaien tussen Blanes en het strand van Fenals, het stadsstrand van Lloret, Cala Banys en Cala Canyelles, en je kunt doorvaren tot Tossa de Mar. Tot 30 september 2026 moesten boten zonder vaarbewijs bij Fenals blijven; die optie bestaat niet meer.',
        },
        {
          question: 'Wat kost het om een boot te huren naar Lloret?',
          answer: 'Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € (laagseizoen), de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.',
        },
        {
          question: 'Kan ik via Lloret naar Tossa de Mar varen?',
          answer: 'Ja. Tossa ligt ongeveer 4-5 mijl ten noorden van Fenals. Vanuit Blanes ben je er in 30-45 minuten met een boot voor de Licencia de Navegación (LN) of, zonder vaarbewijs, met de privétocht met schipper.',
        },
        {
          question: 'Wat gebeurt er als het slecht weer is?',
          answer: 'Als de voorspelling >20 knopen aanhoudende wind of een waarschuwing voor golven >1,5 m aangeeft, varen we niet uit en kies je: een nieuwe datum zonder kosten, een tegoedbon van 12 maanden of je geld terug. Het traject Blanes–Fenals wordt door de kust zelf beschermd tegen de Tramuntana en is daardoor ook bij noordenwind een van de veiligste voor beginners.',
        },
        {
          question: 'Hoe kom ik van Lloret de Mar naar de haven van Blanes?',
          answer: 'Met de auto is het 10 minuten via de GI-682 (gratis parkeren op 100 m van de haven). Met de bus duurt de lijn Lloret-Blanes ongeveer 20 minuten. Een taxi kost ongeveer 15-18 euro. In Lloret zelf is geen verhuurbasis: alle afvaarten vertrekken vanuit de haven van Blanes.',
        },
        {
          question: 'Welke baaien zie ik op de bootroute naar Lloret?',
          answer: 'Vanuit de haven van Blanes vaar je langs Cala Sant Francesc, Sa Forcanera, het strand van Santa Cristina, Cala Treumal en Cala Sa Boadella voordat je het strand van Fenals bereikt. Het zijn de meest gefotografeerde baaien van de zuidelijke Costa Brava en na Fenals gaat de route verder tot het stadsstrand van Lloret.',
        },
      ],
      hero: {
        title: 'Bootverhuur Lloret de Mar: Route vanuit Blanes met Vaarbewijs of Schipper',
        subtitle: "Van de haven van Blanes tot het strand van Lloret, met onderweg zeven ongerepte baaien van de Costa Brava. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
        badgeFrom: 'Vanuit haven Blanes',
        badgeTime: '15-25 min varen',
        badgeCapacity: 'Tot 7 personen per boot',
      },
      sections: {
        whyLloretTitle: 'Waarom Lloret de Mar bezoeken per boot?',
        uniquePerspective: 'Uniek Perspectief',
        uniquePerspectiveDesc: 'Lloret de Mar zien vanaf de zee biedt je een volledig ander perspectief. Bewonder de iconische kliffen, verborgen baaien en het beroemde beeld "La Mujer Marinera" vanaf het water.',
        spectacularBeaches: 'Spectaculaire Stranden',
        spectacularBeachesDesc: 'Lloret heeft enkele van de beste stranden van de Costa Brava: Playa de Lloret, Cala Boadella, Santa Cristina en Cala Treumal. Elk met zijn eigen bijzondere charme.',
        vibrantAtmosphere: 'Levendige Sfeer',
        vibrantAtmosphereDesc: 'Lloret de Mar staat bekend om zijn levendige sfeer, strandtenten, restaurants met zeezicht en een breed scala aan entertainment. Perfect voor verschillende soorten bezoekers.',
        easyAccess: 'Gemakkelijke Toegang per Boot',
        easyAccessDesc: 'Slechts 25 minuten varen van Blanes naar Lloret. Je kunt ankeren bij de belangrijkste stranden of de meer afgelegen baaien verkennen voordat je het centrum bereikt.',
        beachesTitle: 'Belangrijkste Stranden en Baaien van Lloret de Mar',
        playaLloret: 'Playa de Lloret',
        playaLloretSub: 'Hoofdstrand - 1,5 km',
        playaLloretDesc: 'Het hoofdstrand van Lloret met alle voorzieningen, restaurants en levendige sfeer.',
        calaBoadella: 'Cala Boadella',
        calaBoadellaSub: 'Naturistenstrand',
        calaBoadellaDesc: 'Rustige naturistenbaai ten zuiden van Lloret, ideaal voor wie rust zoekt.',
        santaCristina: 'Santa Cristina',
        santaCristinaSub: 'Familiestrand',
        santaCristinaDesc: 'Prachtig familiestrand met kerkjes en uitstekend uitzicht. Minder druk dan het hoofdstrand.',
        whatToDoTitle: 'Wat te Doen in Lloret de Mar',
        entertainment: 'Entertainment en Vrije Tijd',
        nightlife: 'Discotheken en nachtleven',
        restaurantsSea: 'Restaurants aan zee',
        waterSports: 'Watersporten',
        santaClotildeMirador: 'Uitzichtpunt Santa Clotilde',
        pointsOfInterest: 'Bezienswaardigheden',
        mujerMarinera: 'Beeld "La Mujer Marinera"',
        castilloSantJoan: 'Kasteel Sant Joan',
        jardinesSantaClotilde: 'Tuinen van Santa Clotilde',
        sportsMarina: 'Jachthaven',
        navigationTipsTitle: 'Vaartips naar Lloret',
        recommendedRoute: 'Aanbevolen Route',
        recommendedRouteDesc: 'Vanuit de haven van Blanes, vaar naar het noorden langs de kust. Je passeert Cala Sant Francesc en S\'Abanell voordat je Lloret bereikt. Houd altijd de kust in zicht.',
        bestTimes: 'Beste Tijden',
        bestTimesDesc: 'In de ochtend (9:00-12:00) om drukte te vermijden. In de middag (16:00-19:00) om van de levendigere sfeer te genieten. Vermijd weekenden in het hoogseizoen als je rust zoekt.',
        whereToAnchor: 'Waar Ankeren',
        whereToAnchorDesc: 'Playa de Lloret: aangewezen zone voor recreatievaart (bewegwijzerd). Cala Boadella: vrij ankeren maar met respect voor zwemmers. Santa Cristina: ankeren in de zuidelijke zone van het strand.',
        safety: 'Veiligheid',
        safetyDesc: 'Lloret kan meer scheepvaartverkeer hebben. Houd veilige afstand tot andere vaartuigen. Respecteer de zwemzones en de markeerboeitjes.',
        ctaTitle: 'Klaar voor je Uitstapje naar Lloret de Mar?',
        ctaDescription: 'Reserveer je boot vanuit de haven van Blanes en ontdek de mooiste stranden van Lloret de Mar met volledige vrijheid en comfort.',
        ctaButton: 'Uitstapje naar Lloret Reserveren',
        crossLinkingText: 'Wij bieden ook service aan toeristen die verblijven in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> en <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Vanuit deze kustplaatsen aan de Maresme bereik je de haven van Blanes in 10-20 minuten met de auto.',
        relatedTitle: 'Gerelateerde diensten en bestemmingen',
        relatedLicenseFree: 'Zonder vaarbewijs: wat verandert er per 1 oktober',
        relatedPricing: 'Bekijk prijzen per seizoen',
        relatedTossa: 'Vaar door naar Tossa de Mar',
        relatedCostaBrava: 'Bootverhuur aan de Costa Brava',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Kan ik met de boot vanuit Blanes naar Tossa de Mar?',
          answer: 'Ja. Met de Licencia de Navegación (LN), de titulín van 1 dag zonder examen, vaar je zelf met een van onze boten in 30-45 minuten naar Tossa. Zonder vaarbewijs boek je de privétocht met schipper. Sinds 1 oktober 2026 worden boten zonder vaarbewijs niet meer verhuurd.',
        },
        {
          question: 'Hoe lang duurt het met de boot van Blanes naar Tossa?',
          answer: 'Tussen 30 en 45 minuten vanuit de haven van Blanes. 7 mijl spectaculaire kust met kliffen en maagdelijke baaien.',
        },
        {
          question: 'Hoeveel kost de privé-excursie met schipper naar Tossa?',
          answer: 'Pacific Craft 625 met professionele schipper, maximaal 4 uur, tot 6 personen (plus de schipper). Vanaf {excursionBaja4h} € voor 4 uur in het laagseizoen (april-juni, september-sluiting). Inclusief btw, schipper, aanlegplaats, reiniging en verzekering. Brandstof apart.',
        },
        {
          question: 'Hoeveel kost huren naar Tossa met de Licencia de Navegación (LN)?',
          answer: 'Vaste pakketten 2 u / 4 u / 8 u, zonder schipper. Vanaf {licBaja2h} € (2 u laagseizoen) met de boten met vaarbewijs. 3 seizoenscategorieën. Borg 500 €. Btw, aanlegplaats, reiniging en verzekering inbegrepen; brandstof apart.',
        },
        {
          question: 'Kan ik in het dorp Tossa aanleggen met de boot?',
          answer: 'Er is geen openbare toeristische aanlegplaats in Tossa. Je kunt wel ankeren in nabijgelegen baaien zoals Cala Llevadó, Mar d\'en Roig of Cala Pola.',
        },
        {
          question: 'Is het de moeite waard om naar Tossa te varen als ik geen vaarbewijs heb?',
          answer: 'Ja, via de privé-excursie met schipper (Pacific Craft 625, 4 u, vanaf {excursionBaja4h} €). Dit is de enige optie zonder vaarbewijs.',
        },
      ],
      hero: {
        title: 'Boottochten naar Tossa de Mar',
        subtitle: 'Ontdek het mooiste middeleeuwse dorp van de Costa Brava vanuit de haven van Blanes. 30-45 min varen naar de beroemde Vila Vella van Tossa de Mar.',
        badgeFrom: 'Vanuit haven Blanes',
        badgeTime: '30-45 min varen',
        badgeCapacity: '4-7 personen',
      },
      sections: {
        whyTossaTitle: 'Waarom Tossa de Mar bezoeken per boot?',
        jewelCostaBrava: 'Het Juweel van de Costa Brava',
        jewelCostaBravaDesc: 'Tossa de Mar wordt beschouwd als een van de mooiste dorpen van Spanje. De beroemde Vila Vella (oude stad) met zijn vestingmuren uit de 12e eeuw is uniek aan de hele Costa Brava en biedt spectaculair uitzicht vanaf de zee.',
        historicHeritage: 'Historisch Erfgoed',
        historicHeritageDesc: 'De middeleeuwse muren rond de Vila Vella zijn een Nationaal Historisch-Artistiek Monument. Vanaf de zee heb je het beste uitzicht op deze 13e-eeuwse vesting die de kust beschermde tegen piraten en indringers.',
        paradisiacalCoves: 'Paradijselijke Baaien',
        paradisiacalCovesDesc: 'Tossa heeft enkele van de meest ongerepte en kristalheldere baaien van de Costa Brava: Cala Pola, Cala Bona, Cala d\'es Codolar. Veel zijn alleen bereikbaar vanaf zee, perfect om te ankeren en in alle rust te genieten.',
        panoramicNavigation: 'Panoramische Vaart',
        panoramicNavigationDesc: '30-45 min varen langs de kust laat je kliffen zien, geheime baaien, en het silhouet van Tossa dat aan de horizon groeit tot het al zijn majesteit onthult. Een onvergetelijke ervaring.',
        attractionsTitle: 'Belangrijkste Attracties van Tossa de Mar',
        vilaVella: 'Vila Vella',
        vilaVellaSub: '12e eeuw - Nationaal Erfgoed',
        vilaVellaDesc: 'Middeleeuwse vestingstad met muren, torens en geplaveide straatjes. Spectaculair uitzicht vanaf de zee.',
        playaGrande: 'Playa Grande',
        playaGrandeSub: 'Hoofdstrand',
        playaGrandeDesc: 'Ruim strand met goudkleurig zand, beschut door de middeleeuwse muren. Perfect om dichtbij te ankeren.',
        virginCoves: 'Ongerepte Baaien',
        virginCovesSub: 'Alleen bereikbaar over zee',
        virginCovesDesc: 'Cala Pola, Cala Bona, Es Codolar. Kristalhelder water en absolute rust.',
        whatToDoTitle: 'Wat te Doen in Tossa de Mar',
        cultureHistory: 'Cultuur en Geschiedenis',
        exploreVilaVella: 'De middeleeuwse Vila Vella verkennen',
        climbWalls: 'De muren en torens beklimmen',
        municipalMuseum: 'Gemeentemuseum',
        tossaLighthouse: 'Vuurtoren van Tossa',
        natureRelax: 'Natuur en Ontspanning',
        diveCrystalWaters: 'Duiken in kristalhelder water',
        anchorSecretCoves: 'Ankeren in geheime baaien',
        coastalPaths: 'Kustpaden',
        sunsetFromSea: 'Zonsondergangen vanaf de zee',
        navigationTipsTitle: 'Vaartips naar Tossa',
        recommendedRoute: 'Aanbevolen Route',
        recommendedRouteDesc: 'Vanuit de haven van Blanes, vaar noordwaarts langs Lloret de Mar. Volg de kust tot je de middeleeuwse torens van Tossa ziet. Het silhouet van de Vila Vella is van verre onmiskenbaar.',
        bestSeason: 'Beste Seizoen',
        bestSeasonDesc: 'Mei tot oktober. De maanden juni en september bieden de beste balans: goed weer, kalme zee en minder drukte. Vermijd augustus als je rust zoekt.',
        anchoringZones: 'Ankergebieden',
        anchoringZonesDesc: 'Playa Grande: aangewezen zone voor recreatievaart. Cala Pola: vrij ankeren in kristalhelder water. Es Codolar: ongerepte baai ideaal om de dag door te brengen. Houd afstand van de aangeduide zwemzones.',
        safeNavigation: 'Veilig Varen',
        safeNavigationDesc: 'De tocht naar Tossa vereist planning. Controleer het weer, neem voldoende brandstof en water mee. Respecteer de snelheidslimieten in kustzones en houd de kust altijd in zicht.',
        ctaTitle: 'Klaar om Tossa de Mar te Ontdekken?',
        ctaDescription: 'Reserveer je boot vanuit de haven van Blanes en beleef de unieke ervaring om over zee aan te komen bij het mooiste middeleeuwse dorp van de Costa Brava.',
        ctaButton: 'Uitstapje naar Tossa Reserveren',
        warningTitle: 'Twee manieren om vanuit Blanes naar Tossa te gaan',
        warningBody: "Sinds 1 oktober 2026 worden boten zonder vaarbewijs niet meer verhuurd. Om vanuit Blanes naar Tossa te gaan heb je twee opties: (1) zelf varen met de Licencia de Navegación (vaste pakketten 2 u / 4 u / 8 u vanaf {licBaja2h} € met Mingolla Brava 19, Trimarchi 57S of Pacific Craft 625, inclusief btw, ligplaats, schoonmaak en verzekering; brandstof en borg van 500 € apart), of (2) de <a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Privé-excursie met Schipper</a> (Pacific Craft 625 + schipper, max. 4 u, tot 6 pers., vanaf {excursionBaja4h} € voor 4 uur inclusief btw, schipper, ligplaats, schoonmaak en verzekering; brandstof apart). Heb je het vaarbewijs nog niet, dan haal je de Licencia de Navegación in 1 dag, zonder examen.",
        crossLinkingText: 'We bieden ook service voor toeristen die verblijven in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> en <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Vanuit deze plaatsen aan de kust van de Maresme bereik je de haven van Blanes in 10-20 minuten met de auto.',
        relatedTitle: 'Gerelateerde services en bestemmingen',
        relatedCostaBrava: 'Meer bestemmingen aan de Costa Brava',
        relatedLicensed: 'Boten met vaarbewijs om Tossa te bereiken',
        relatedPricing: 'Bekijk prijzen en seizoenen',
        relatedLloret: 'Tussenroute: Lloret de Mar per boot',
        relatedBlanes: 'Vertrekhaven: Blanes',
      },
    },
    malgrat: {
      hero: {
        title: 'Boothuur bij Malgrat de Mar',
        subtitle: 'Op vakantie in Malgrat de Mar? De haven van Blanes is slechts 10 minuten met de auto. Huur een boot en ontdek de mooiste baaien van de Costa Brava.',
        badgeDistance: '8 km van Blanes',
        badgeTime: '10 min met de auto',
        badgeBeach: 'Familiestrand',
        imageAlt: 'Baai aan de Costa Brava met kliffen en pijnbomen, 25 minuten varen vanaf de haven van Blanes',
      },
      sections: {
        whyRentTitle: 'Waarom een boot huren vanuit Blanes?',
        closestPort: 'De Dichtstbijzijnde Haven',
        closestPortDesc: 'Blanes is de dichtstbijzijnde jachthaven bij Malgrat de Mar, op slechts 10 minuten via de N-II. Boten met vaarbewijs en een tocht met schipper, klaar om uit te varen met alle comfort.',
        varietyBoats: 'Met Vaarbewijs of Schipper',
        varietyBoatsDesc: "Boten voor 6-7 personen die je vaart met de Licencia de Navegación (te halen in 1 dag, zonder examen), of een privétocht met schipper voor maximaal 6 personen.",
        fuelIncluded: 'Duidelijke Prijzen',
        fuelIncludedDesc: 'Vaste pakketten van 2, 4 of 8 uur inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je apart op basis van het werkelijke verbruik.',
        noExperience: 'Geen Vaarbewijs? Vaar met Schipper',
        noExperienceDesc: 'Heb je nog nooit gevaren, dan is de privétocht met schipper jouw optie: jij geniet van de baaien en hij vaart. Wil je zelf aan het roer, dan haal je de titulín in 1 dag, zonder examen.',
        townAttractionsTitle: 'Bezienswaardigheden in Malgrat de Mar',
        attraction1: 'Strand van Malgrat',
        attraction1Desc: 'Groot zandstrand met goudkleurig zand en alle voorzieningen. Ideaal voor gezinnen.',
        attraction2: 'Parc Francesc Macià',
        attraction2Desc: 'Groot stadspark met tuinen en speeltuinen. Perfect voor een wandeling.',
        attraction3: 'Strandpromenade',
        attraction3Desc: 'Promenade langs de zee met restaurants en uitzicht op de Middellandse Zee.',
        howToGetTitle: 'Bereikbaarheid Haven van Blanes',
        byCar: 'Met de Auto',
        byCarDesc: 'Vanuit Malgrat neemt u de N-II richting Blanes. 8 km, ongeveer 10 minuten.',
        byTaxi: 'Met de Taxi',
        byTaxiDesc: 'Taxi van Malgrat naar de haven van Blanes: circa 12-15 €, 10 minuten.',
        byPublicTransport: 'Openbaar Vervoer',
        byPublicTransportDesc: 'RENFE-trein lijn R1 van Malgrat naar Blanes (5 min., elke 30 min.). Vanaf het station 15 min. lopen.',
        parkingAtBlanes: 'Parkeren in Blanes',
        parkingAtBlanesDesc: 'Gratis parkeerplaatsen beschikbaar nabij de haven van Blanes. In de zomer vroeg komen.',
        boatDestinationsTitle: 'Per Boot Ontdekken vanuit Blanes',
        boatDestinationsDesc: 'Vaar naar Lloret de Mar (25 min.) en Tossa de Mar (30-45 min) en ontdek baaien zoals Cala Sant Francesc en Cala Brava.',
        ctaTitle: 'Vanuit Malgrat? Uw Boot Wacht in Blanes',
        ctaDescription: 'Slechts 10 minuten met de auto. Reserveer en ontdek de Costa Brava.',
        ctaButton: 'Boot Reserveren vanuit Blanes',
      },
      faqItems: [
        {
          question: 'Hoe ver ligt Malgrat de Mar van de haven van Blanes?',
          answer: 'Malgrat de Mar ligt op slechts 8 km van de haven van Blanes, ongeveer 10 minuten rijden via de N-II. Je kunt er ook komen met de trein RENFE lijn R1 in slechts 5 minuten.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Heb ik een vaarbewijs nodig?',
          answer: "Ja. Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación, de titulín, is genoeg: te halen in 1 dag, zonder examen. Heb je die niet, boek dan de privétocht met schipper: hij vaart, jij geniet.",
        },
        {
          question: 'Is er parkeergelegenheid bij de haven van Blanes?',
          answer: 'Ja, er is gratis parkeren beschikbaar bij de haven van Blanes. In het hoogseizoen raden we aan vroeg te komen om een plek te garanderen, of overweeg de trein/taxi.',
        },
        {
          question: 'Kan ik de boot direct vanuit Malgrat de Mar huren?',
          answer: 'Nee. Malgrat de Mar heeft geen jachthaven of verhuurpunt voor motorboten. De dichtstbijzijnde haven bij Malgrat is de haven van Blanes (8 km, 10 min met de auto of 5 min met trein R1). Alle boten vertrekken vanuit en keren terug naar de haven van Blanes.',
        },
        {
          question: 'Welke baaien kan ik per boot vanuit Blanes bereiken als ik in Malgrat verblijf?',
          answer: 'Vanuit Blanes vaar je in ongeveer 25 minuten langs de kust 7 baaien voorbij: Sa Forcanera, Cala Sant Francesc, Cala de s\'Agulla, Cala Treumal, het strand van Santa Cristina, Cala Sa Boadella en het strand van Fenals (ten zuiden van Lloret). Met een boot voor de Licencia de Navegación (LN) of met de privétocht met schipper vaar je door tot Lloret centrum en Tossa de Mar (30-45 min).',
        },
        {
          question: 'Is er een transferservice van hotels in Malgrat naar de haven van Blanes?',
          answer: 'We bieden geen directe transfer, maar de rit is zeer kort: 5 minuten met trein R1 (Malgrat → Blanes) of 10 minuten met auto/taxi (kosten ongeveer 12-15 €). Het station van Blanes ligt op 10 minuten lopen van de haven. Er is ook lokale bus L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'Hoe ver ligt Santa Susanna van de haven van Blanes?',
          answer: 'Santa Susanna ligt op 12 km van de haven van Blanes, ongeveer 15 minuten rijden via de N-II. Je kunt er ook komen met de trein RENFE lijn R1 in slechts 10 minuten.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes als ik in Santa Susanna ben?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Heb ik een vaarbewijs nodig om een boot te huren?',
          answer: "Ja. Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación, de titulín, is genoeg: te halen in 1 dag, zonder examen. Heb je die niet, boek dan de privétocht met schipper: hij vaart, jij geniet.",
        },
        {
          question: 'Is het makkelijk om met het openbaar vervoer te komen vanuit Santa Susanna?',
          answer: 'Ja, de RENFE lijn R1 verbindt Santa Susanna met Blanes in slechts 10 minuten. De treinen rijden elke 30 minuten in het hoogseizoen. Het station van Blanes ligt op 10 minuten lopen van de haven.',
        },
        {
          question: 'Is er bootverhuur in Santa Susanna zelf?',
          answer: 'Nee. Santa Susanna heeft een breed strand maar geen jachthaven of motorbootverhuur. De dichtstbijzijnde haven is de haven van Blanes (12 km, 15 min met de auto of 10 min met trein R1). Dit is het meest praktische verhuurpunt als je in Santa Susanna verblijft.',
        },
        {
          question: 'Wat is de beste bootexcursie als ik in Santa Susanna verblijf?',
          answer: "Vanuit Blanes raden we aan: (a) privétocht met schipper van 4 uur naar Tossa en Cala Bona (vanaf {excursionBaja4h} €, ideaal zonder vaarbewijs of vaarervaring); (b) boot met Licencia de Navegación (LN) voor 4 uur om te ankeren in 2-3 baaien tussen Blanes en Lloret of door te varen naar Tossa (vanaf 255 € / 4 u). Heeft niemand in de groep een vaarbewijs, dan haal je de titulín in 1 dag, zonder examen.",
        },
        {
          question: 'Kan ik een bootexcursie bij zonsondergang maken vanuit Santa Susanna?',
          answer: 'Ja, dat is erg populair. Vanuit Blanes kun je bij zonsondergang (18:30-21:00 afhankelijk van de maand) uitvaren met een boot voor de Licencia de Navegación in een pakket van 2 uur, vanaf {licBaja2h} €, of met de privétocht met schipper. Je vaart in gouden licht langs de 7 baaien. Vanuit Santa Susanna ben je er in 15 min met de auto of 10 min met de trein. Reserveer in de zomer op tijd.',
        },
        {
          question: 'Kan ik vanuit Santa Susanna een boottocht maken zonder zelf te varen?',
          answer: 'Ja. Boek de privétocht met schipper: een boottocht vanuit de haven van Blanes van 2 tot 4 uur voor maximaal 6 personen, met stops om te zwemmen en te snorkelen. Geen vaarbewijs nodig. Ideaal als je met het gezin reist en gewoon wilt genieten.',
        },
      ],
      hero: {
        title: 'Boothuur bij Santa Susanna',
        subtitle: 'Op vakantie in Santa Susanna? De haven van Blanes ligt op slechts 15 minuten rijden. Huur een boot met de titulín of vaar met een schipper en ontdek de Costa Brava.',
        badgeDistance: '12 km van Blanes',
        badgeTime: '15 min met de auto',
        badgeBeach: 'Resortzone',
        imageAlt: 'Kust met kliffen en turquoise water van de Costa Brava, per boot bereikbaar vanuit Blanes',
      },
      sections: {
        whyRentTitle: 'Waarom een boot huren vanuit Blanes?',
        closestPort: 'De Dichtstbijzijnde Haven',
        closestPortDesc: 'De haven van Blanes is het dichtstbijzijnde verhuurpunt voor Santa Susanna. Op slechts 15 minuten rijden, met boten met vaarbewijs en een tocht met schipper klaar voor jouw avontuur.',
        varietyBoats: 'Boten voor Iedereen',
        varietyBoatsDesc: 'Met de Licencia de Navegación vaar je boten voor 6-7 personen; zonder vaarbewijs ga je mee met een schipper op de privétocht (tot 6 personen).',
        fuelIncluded: 'Geen Verborgen Kosten',
        fuelIncludedDesc: 'Btw, ligplaats, schoonmaak, verzekering, reddingsvesten en veiligheidsuitrusting inbegrepen. Brandstof betaal je apart op basis van verbruik.',
        noExperience: 'Eerste Keer? Geen Probleem',
        noExperienceDesc: 'Heb je nog nooit gevaren, dan is de privétocht met schipper jouw optie: jij geniet van de baaien en hij vaart. Wil je zelf aan het roer, dan haal je de titulín in 1 dag, zonder examen.',
        townAttractionsTitle: 'Bezienswaardigheden in Santa Susanna',
        attraction1: 'Strand van Santa Susanna',
        attraction1Desc: 'Lang zandstrand met rustig, ondiep water. Perfect voor gezinnen met kinderen.',
        attraction2: 'Castell de Can Rates',
        attraction2Desc: 'Historische verdedigingstoren uit de 16e eeuw, nu een cultureel centrum met tentoonstellingen en evenementen.',
        attraction3: 'Resort- en Spazone',
        attraction3Desc: 'Santa Susanna staat bekend om zijn hotelresorts met spa, zwembaden en entertainment voor het hele gezin.',
        howToGetTitle: 'Bereikbaarheid Haven van Blanes',
        byCar: 'Met de Auto',
        byCarDesc: 'Vanuit Santa Susanna neemt u de N-II richting noorden naar Blanes. 12 km, ongeveer 15 minuten.',
        byTaxi: 'Met de Taxi',
        byTaxiDesc: 'Taxi van Santa Susanna naar de haven van Blanes: circa 18-22 €, 15 minuten.',
        byPublicTransport: 'Openbaar Vervoer',
        byPublicTransportDesc: 'RENFE-trein lijn R1 van Santa Susanna naar Blanes (10 min., elke 30 min.). Vanaf het station 15 min. lopen.',
        parkingAtBlanes: 'Parkeren in Blanes',
        parkingAtBlanesDesc: 'Gratis parkeerplaatsen beschikbaar nabij de haven van Blanes. In de zomer vroeg komen.',
        boatDestinationsTitle: 'Per Boot Ontdekken vanuit Blanes',
        boatDestinationsDesc: 'Vaar naar Lloret de Mar (25 min.) en Tossa de Mar (30-45 min) en ontdek baaien zoals Cala Sant Francesc en Cala Brava.',
        ctaTitle: 'Vanuit Santa Susanna? Slechts 15 Minuten van Uw Avontuur',
        ctaDescription: 'De haven van Blanes wacht op je. Boek met de titulín of met een schipper en ontdek de Costa Brava vanaf zee.',
        ctaButton: 'Boot Reserveren vanuit Blanes',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'Hoe ver ligt Calella van de haven van Blanes?',
          answer: 'Calella ligt op 17 km van de haven van Blanes, ongeveer 20 minuten rijden via de N-II. Je kunt er ook komen met de trein RENFE lijn R1 in slechts 15 minuten.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes als ik in Calella ben?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Heb ik eerdere ervaring nodig om een boot te huren?',
          answer: "Ervaring is niet nodig. Bij de privétocht met schipper vaar je niet zelf. Wil je zelf aan het roer, dan heb je de Licencia de Navegación nodig (te halen in 1 dag, zonder examen) en voor vertrek leggen we je de boot, het ankeren en de veiligheidsregels uit.",
        },
        {
          question: 'Kan ik heen en terug vanuit Calella met het openbaar vervoer?',
          answer: 'Ja, de RENFE lijn R1 verbindt Calella met Blanes in 15 minuten. De treinen rijden elke 30 minuten in het seizoen. Het station van Blanes ligt op ongeveer 10 minuten lopen van de haven.',
        },
        {
          question: 'Is er bootverhuur in Calella zelf?',
          answer: 'Calella is de grootste plaats in dit gebied maar heeft geen jachthaven met motorbootverhuur. De dichtstbijzijnde havens zijn Blanes (17 km naar het noorden, beste vloot in de regio) en Arenys de Mar (15 km naar het zuiden, hogere prijzen). We raden Blanes aan voor de beste prijs-kwaliteitverhouding en directe verbinding met R1 in 15 minuten.',
        },
        {
          question: 'Kan ik een bootexcursie maken van Calella naar Tossa de Mar?',
          answer: 'Niet rechtstreeks vanuit Calella (daar is geen verhuur). Vanuit Blanes wel: met een boot voor de Licencia de Navegación (LN) bereik je Tossa in 30-45 min (vanaf {licBaja2h} €/2u), of met onze privétocht met schipper van 4 uur naar Tossa inclusief Cala Bona en de Vila Vella (vanaf {excursionBaja4h} € voor maximaal 6 personen, plus de schipper), zonder vaarbewijs.',
        },
        {
          question: 'Hoeveel kost de trein R1 van Calella naar Blanes?',
          answer: 'Een enkel ticket R1 Calella → Blanes kost ongeveer 3 € (ATM tarief zone 4-5). Met een T-Casual kaart voor 10 ritten is het goedkoper. Duur: 15 minuten. Frequentie: elke 30 minuten in het seizoen. Van het station van Blanes naar de haven is het 10 minuten lopen of 3 min met de taxi.',
        },
      ],
      hero: {
        title: 'Boothuur bij Calella',
        subtitle: 'Verblijft u in Calella? Slechts 20 minuten met de auto naar de haven van Blanes. Huur een boot voor een unieke ervaring.',
        badgeDistance: '17 km van Blanes',
        badgeTime: '20 min met de auto',
        badgeBeach: 'Playa Gran',
        imageAlt: 'Verborgen baai aan de Costa Brava met helder water, op de vaarroute vanuit Blanes',
      },
      sections: {
        whyRentTitle: 'Waarom een boot huren vanuit Blanes?',
        closestPort: 'De Dichtstbijzijnde Haven',
        closestPortDesc: 'Blanes is de best bereikbare jachthaven vanuit Calella. Op 20 minuten via de C-32 of N-II, met boten met vaarbewijs, een tocht met schipper en professionele service.',
        varietyBoats: 'Complete Vloot',
        varietyBoatsDesc: "Boten voor wie de Licencia de Navegación heeft (te halen in 1 dag, zonder examen) en een privétocht met schipper voor wie liever niet zelf vaart.",
        fuelIncluded: 'Duidelijke Prijs',
        fuelIncludedDesc: 'Btw, ligplaats, schoonmaak, reddingsvesten en veiligheidsuitrusting inbegrepen. Brandstof betaal je apart.',
        noExperience: 'Voor Alle Niveaus',
        noExperienceDesc: 'Heb je nog nooit gevaren, dan is de privétocht met schipper jouw optie: jij geniet van de baaien en hij vaart. Wil je zelf aan het roer, dan haal je de titulín in 1 dag, zonder examen.',
        townAttractionsTitle: 'Bezienswaardigheden in Calella',
        attraction1: 'Playa Gran de Calella',
        attraction1Desc: 'Het hoofdstrand van Calella: een lange strook goudkleurig zand met restaurants, bars en alle voorzieningen.',
        attraction2: 'Vuurtoren van Calella',
        attraction2Desc: 'Historische vuurtoren op een heuvel met spectaculair panoramisch uitzicht op de Middellandse Zee.',
        attraction3: 'Parc Dalmau en Oude Stad',
        attraction3Desc: 'Prachtig bosrijk park met schaduwrijke paden en het charmante historische centrum van Calella met middeleeuwse straatjes.',
        howToGetTitle: 'Bereikbaarheid Haven van Blanes',
        byCar: 'Met de Auto',
        byCarDesc: 'Vanuit Calella neemt u de N-II richting noorden naar Blanes. 17 km, ongeveer 20 minuten.',
        byTaxi: 'Met de Taxi',
        byTaxiDesc: 'Taxi van Calella naar de haven van Blanes: circa 25-30 €, 20 minuten.',
        byPublicTransport: 'Openbaar Vervoer',
        byPublicTransportDesc: 'RENFE-trein lijn R1 van Calella naar Blanes (15 min., elke 30 min.). Vanaf het station 15 min. lopen.',
        parkingAtBlanes: 'Parkeren in Blanes',
        parkingAtBlanesDesc: 'Gratis parkeerplaatsen beschikbaar nabij de haven van Blanes. In de zomer vroeg komen.',
        boatDestinationsTitle: 'Per Boot Ontdekken vanuit Blanes',
        boatDestinationsDesc: 'Vaar naar Lloret de Mar (25 min.) en Tossa de Mar (30-45 min) en ontdek baaien zoals Cala Sant Francesc en Cala Brava.',
        ctaTitle: 'Vanuit Calella? Uw Avontuur Begint in Blanes',
        ctaDescription: 'Op 20 minuten rijden van de haven van Blanes. Met de titulín of met een schipper ontdek je de Costa Brava.',
        ctaButton: 'Boot Reserveren vanuit Blanes',
      },
    },
    costaBrava: {
      hero: {
        title: 'Bootverhuur aan de Costa Brava',
        subtitle: "Ontdek de mooiste baaien en stranden van de Costa Brava aan boord van onze boten. Vertrek vanuit de haven van Blanes, in het hart van de Catalaanse kust. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
        badgePort: 'Haven van Blanes',
        badgeCapacity: 'Tot 7 personen',
        badgeLicense: 'Met titulín of schipper',
      },
      sections: {
        introP1: 'De Costa Brava is een van de meest spectaculaire nautische bestemmingen in de Middellandse Zee. Met meer dan 200 kilometer kustlijn tussen Blanes en de Franse grens biedt het een unieke combinatie van kliffen, baaien met kristalhelder water en middeleeuwse dorpen.',
        introP2: "Bij Costa Brava Rent a Boat bieden we de eenvoudigste bootverhuur aan de Costa Brava: kies je boot in de haven van Blanes en vaar in je eigen tempo. Om zelf te varen is de Licencia de Navegación genoeg (te halen in 1 dag, zonder examen); heb je die niet, vaar dan mee met onze schipper. Voor vertrek leggen we je de boot uit en geven we je alles voor een perfecte dag op zee.",
        introP3: 'De prijs omvat btw, ligplaats, schoonmaak, WA-verzekering en veiligheidsuitrusting; brandstof betaal je apart op basis van verbruik. Geen verborgen kosten. Boek vandaag en ontdek waarom duizenden gezinnen elke zomer de Costa Brava kiezen voor hun vaaravonturen.',
        whyChooseTitle: 'Waarom de Costa Brava kiezen voor bootverhuur',
        covesTitle: 'Baaien en stranden onbereikbaar over land',
        covesDesc: 'De Costa Brava verbergt tientallen baaien die alleen per boot bereikbaar zijn. Vanuit Blanes bereikt u in slechts 15-45 minuten ongerepte stranden met turquoise water.',
        calmWatersTitle: 'Kalm, beschut water',
        calmWatersDesc: 'De orientatie van de kust en de talrijke baaien zorgen voor ideale vaarcondities, zelfs voor beginners.',
        accessibleTitle: 'Bereikbaar vanuit Barcelona en Girona',
        accessibleDesc: 'Onze thuishaven in Blanes ligt op slechts 70 minuten van Barcelona en 35 minuten van Girona via de snelweg. Gratis parkeren naast de haven.',
        allLevelsTitle: 'Voor alle niveaus',
        allLevelsDesc: 'Of je nu nog nooit gevaren hebt of een ervaren schipper bent, we hebben een optie voor je: de privétocht met schipper als je liever niet zelf vaart, en boten van 80 tot 115 pk die je met de Licencia de Navegación vaart om verder te gaan.',
        navigationGuideTitle: 'Vaargids Costa Brava',
        routeBlanesLloret: 'Blanes - Lloret de Mar: 15-30 min, makkelijk',
        routeBlanesLloretDesc: 'Een van de populairste routes aan de Costa Brava. Perfect voor een halfdagse tocht met een stop bij Cala Treumal.',
        routeBlanesTossa: 'Blanes - Tossa de Mar: 30-45 min, gemiddeld, met vaarbewijs of schipper',
        routeBlanesTossaDesc: 'De spectaculairste route van de hele kust. Langs Lloret de Mar en zijn baaien bereik je de iconische Vila Vella van Tossa de Mar, de middeleeuwse vesting boven de Middellandse Zee. Je vaart hem met een boot voor de Licencia de Navegación of met de privétocht met schipper.',
        routeBlaneSantFeliu: 'Blanes - Sant Feliu de Guixols: 1,5 uur, gevorderd, vaarbewijs vereist',
        routeBlaneSantFeliuDesc: 'Zeilen op open zee dat planning en aandacht voor weersomstandigheden vereist.',
        routeBlaneCalaBrava: 'Blanes - Cala Brava: 15 min, makkelijk',
        routeBlaneCalaBravaDesc: 'Het perfecte korte uitstapje voor families en beginners. Slechts 15 minuten van de haven van Blanes naar deze ongerepte baai.',
        boatTypesTitle: 'Soorten Boten voor de Costa Brava',
        noLicenseTitle: 'Tocht met Schipper',
        noLicensePower: 'Professionele schipper aan boord',
        noLicenseCapacity: 'Tot 6 personen aan boord',
        noLicenseNavigation: 'Geen vaarbewijs nodig',
        noLicenseFuel: 'Brandstof bij geen enkele boot inbegrepen',
        noLicensePrice: 'Tochten van 2 tot 4 uur',
        noLicenseDesc: 'De privétocht met schipper is de optie voor gezinnen en groepen die de baaien willen ontdekken zonder zelf te varen: de schipper kiest de baai van de dag op basis van de wind en jij geniet. Vertrek vanuit de haven van Blanes met de Pacific Craft 625, voor maximaal 6 personen plus de schipper. Inclusief btw, schipper, ligplaats, schoonmaak en verzekering; brandstof betaal je apart.',
        licensedTitle: 'Boten Met Vaarbewijs',
        licensedPower: '80 pk tot 115 pk',
        licensedCapacity: 'Tot 7 personen aan boord',
        licensedNavigation: 'Navigatie op open zee zonder beperkingen',
        licensedFuel: 'Brandstof NIET inbegrepen (aparte borg)',
        licensedPrice: 'Pakketten van 2, 4 en 8 uur',
        licensedDesc: 'Voor gekwalificeerde zeilers die verder willen verkennen dan de directe kust. Meer vermogen, bereik en capaciteit. Brandstof wordt apart berekend. De Licencia de Navegación (LN) volstaat; ook PNB, PER of Europese equivalenten zijn geldig.',
        bestCovesTitle: 'De Mooiste Baaien van de Costa Brava per Boot',
        calaBravaName: 'Cala Brava',
        calaBravaDesc: 'Een verborgen juweeltje op slechts 15 minuten varen van Blanes. Intens turquoise water en een spectaculaire zeebodem om te snorkelen.',
        calaSantFrancescName: 'Cala Sant Francesc',
        calaSantFrancescDesc: 'Gelegen tussen Blanes en Lloret de Mar, deze fijne zandbaai met helder water is perfect voor families.',
        calaTreumalName: 'Cala Treumal',
        calaTreumalDesc: 'Op de grens tussen Blanes en Lloret combineert Cala Treumal subtropische vegetatie met kristalhelder Middellands Zeewater.',
        calaBBoadellaName: 'Cala Boadella',
        calaBBoadellaDesc: 'Beschouwd als de mooiste baai van Lloret de Mar. Goudkleurig zandstrand beschut door beboste kliffen.',
        platjaPalomeraName: 'Platja de Sa Palomera',
        platjaPalomeraDesc: 'Het meest iconische strand van Blanes, dat het officiële begin van de Costa Brava markeert.',
        pricingTitle: 'Bootverhuurt Prijzen Costa Brava 2026',
        ctaTitle: 'Boek Uw Boot aan de Costa Brava',
        ctaDescription: 'Kies je boot, datum en tijd: met de titulín of met een schipper. Verzekering en veiligheidsuitrusting inbegrepen. Boek via WhatsApp: we bevestigen binnen 2 uur.',
        ctaButton: 'Boek via WhatsApp',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Heb ik ervaring nodig om een boot te huren aan de Costa Brava?',
        experienceA: "Nee, ervaring is niet nodig. Bij de privétocht met schipper vaar je niet zelf. Om zelf te varen is de Licencia de Navegación genoeg (te halen in 1 dag, zonder examen) en moet je ouder dan 18 zijn; voor vertrek laten we je zien hoe je manoeuvreert, ankert en de veiligheidsuitrusting gebruikt. Ons team is de hele tocht telefonisch bereikbaar.",
        distanceQ: 'Hoe ver kan ik varen vanuit Blanes?',
        distanceA: 'Met de Licencia de Navegación, overdag en dicht bij de kust, bereik je vanuit Blanes Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min), Cala Treumal en Tossa de Mar (30-45 min) en, op een hele dag, Sant Feliu de Guíxols. Met de privétocht met schipper vaar je de route zonder vaarbewijs.',
        weatherQ: 'Wat gebeurt er bij slecht weer op de dag van mijn boeking?',
        weatherA: 'Veiligheid is onze prioriteit. Annuleren wij wegens slecht weer, dan kiest u tussen een nieuwe datum zonder kosten, een voucher voor het betaalde bedrag met 12 maanden geldigheid of volledige terugbetaling in geld. Met de Slechtweergarantie kunt u bovendien zelf annuleren met volledige terugbetaling (exclusief de prijs van de garantie) als de AEMET-verwachting van de dag ervoor een kustwaarschuwing of wind van 15 knopen of meer geeft.',
        petsQ: 'Mag ik huisdieren meenemen op de boot?',
        petsA: 'Ja, huisdieren zijn welkom op al onze boten. Wij raden aan om vers water, een handdoek en geschikte zonnebescherming voor uw dier mee te nemen.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'Hoe ver ligt Tordera van de haven van Blanes?',
          answer: 'Tordera ligt op slechts 10 km van de haven van Blanes, ongeveer 15 minuten rijden via de C-32 of de lokale weg. Je kunt er ook komen met de trein RENFE lijn R1 in slechts 8 minuten vanaf het station van Blanes.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes als ik in Tordera woon?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Heb ik een vaarbewijs nodig?',
          answer: "Ja. Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación, de titulín, is genoeg: te halen in 1 dag, zonder examen. Heb je die niet, boek dan de privétocht met schipper: hij vaart, jij geniet.",
        },
        {
          question: 'Is er parkeergelegenheid bij de haven van Blanes?',
          answer: 'Ja, er is gratis parkeren beschikbaar bij de haven van Blanes. Vanuit Tordera kun je comfortabel parkeren, aangezien het een minder toeristische zone is dan andere kustplaatsen, waardoor er zelfs in het hoogseizoen meestal wel plek is.',
        },
      ],
      seo: {
        title: "Bootverhuur Tordera | Haven Blanes op 15 min | Vaarbewijs of Schipper",
        description: "Op vakantie in Tordera? De haven van Blanes is 15 min verderop. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
        ogTitle: 'Boot Huren Tordera | Delta del Tordera per Boot',
        ogDescription: 'Van Tordera naar de haven van Blanes in 15 min. Met titulín of met schipper.',
      },
      schema: {
        name: 'Bootverhuur bij Tordera',
        description: 'Huur boten in de haven van Blanes, op slechts 15 minuten rijden van Tordera. Met de Licencia de Navegación of met een schipper.',
      },
      breadcrumbName: 'Bootverhuur Tordera',
      sections: {
        heroTitle: 'Bootverhuur bij Tordera',
        heroSubtitle: 'Tordera is een rustige woonplaats in het binnenland die dient als toegangspoort tot de Costa Brava. Op slechts 15 minuten rijden van de Haven van Blanes, of 8 minuten met de trein, is het een ideaal uitgangspunt om van de zee te genieten. Met gemakkelijk parkeren in de haven en zonder de drukte van de kust, is varen vanuit Blanes de beste keuze voor bewoners en bezoekers van Tordera.',
        heroBadgeCar: '10 km / 15 min met de auto',
        heroBadgeTransport: 'RENFE R1: 8 min',
        heroBadgeExtra: 'Gemakkelijk parkeren',
        whyTitle: 'Waarom een boot huren vanuit Blanes als je in Tordera bent?',
        whyCard1Title: 'Jouw dichtstbijzijnde haven',
        whyCard1Desc: 'De Haven van Blanes ligt op slechts 10 km van Tordera, waardoor het de dichtstbijzijnde en meest toegankelijke bootverhuurlocatie is. Of je nu inwoner bent of op doorreis, binnen 15 minuten kun je varen door het kristalheldere water van de Costa Brava. De verbinding over de weg is direct en zonder complicaties.',
        whyCard2Title: 'Met Vaarbewijs of Schipper',
        whyCard2Desc: "Met de Licencia de Navegación (te halen in 1 dag, zonder examen) vaar je onze boten voor 6-7 personen. Heeft niemand in de groep een vaarbewijs, dan neemt de privétocht met schipper tot 6 personen mee.",
        whyCard3Title: 'Duidelijke prijzen, geen verrassingen',
        whyCard3Desc: 'Pakketten van 2, 4 of 8 uur inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart op basis van het werkelijke verbruik.',
        whyCard4Title: 'Geen voorafgaande ervaring nodig',
        whyCard4Desc: 'Bij de privétocht met schipper heb je geen ervaring of vaarbewijs nodig. Vaar je zelf, dan leggen we je voor vertrek de boot, de basisregels van het varen en de mooiste plekjes uit.',
        townTitle: 'Tordera: toegangspoort tot de Costa Brava',
        townIntro: 'Tordera is een rustige en goed bereikbare gemeente, gelegen in de vallei van de rivier de Tordera. Zijn strategische positie tussen het binnenland en de kust maakt het een uitstekende uitvalsbasis om de Costa Brava te verkennen. Veel bewoners van Tordera profiteren van de nabijheid van de Haven van Blanes om te genieten van de watersport zonder de drukte van de grote kustplaatsen.',
        townCard1Title: 'Binnenland en natuur',
        townCard1Desc: 'Woonplaats omringd door natuur, met Montnegre en Corredor als nabijgelegen natuurparken. Combineer wandelingen in het binnenland met een dag varen langs de kust.',
        townCard2Title: 'Op minuten van de kust',
        townCard2Desc: 'Hoewel het in het binnenland ligt, heeft Tordera snelle toegang tot zowel de Maresme als de Costa Brava. De Haven van Blanes is jouw directe verbinding met de Middellandse Zee.',
        townCard3Title: 'Goed bereikbaar',
        townCard3Desc: 'Met RENFE treinstation (lijn R1), snelweg C-32 en goede lokale wegen, is de Haven van Blanes vanuit Tordera snel en comfortabel te bereiken met elk vervoermiddel.',
        howTitle: 'Hoe kom je van Tordera naar de Haven van Blanes',
        howCarTitle: 'Met de auto (15 minuten)',
        howCarDesc: 'Vanuit Tordera neem je de weg richting Blanes (GI-600 of C-32). Het is 10 km rechtstreeks naar de Haven van Blanes. Parkeren in de havenzone is gratis en over het algemeen goed beschikbaar, vooral als je \'s ochtends aankomt.',
        howTaxiTitle: 'Per taxi',
        howTaxiDesc: 'Een taxi van Tordera naar de Haven van Blanes kost ongeveer 15-20 €. Het is een snelle en comfortabele optie voor heen en terug.',
        howTransportTitle: 'Met de RENFE trein (8 minuten)',
        howTransportDesc: 'De R1 Rodalies lijn van RENFE verbindt Tordera met Blanes in slechts 8 minuten. Het is de snelste en voordeligste optie. De treinen vertrekken in het seizoen elke 30 minuten. Vanaf het station Blanes is de haven 10-15 minuten lopen via de boulevard.',
        howParkingTitle: 'Parkeren in Blanes',
        howParkingDesc: 'Er is gratis parkeren bij de Haven van Blanes. Bewoners van Tordera hebben het voordeel dat ze vroeg vanuit het binnenland kunnen aankomen, waardoor het vinden van een parkeerplaats meestal gemakkelijker is dan voor mensen die van verder gelegen kustplaatsen komen.',
        destsTitle: 'Wat kun je per boot zien vanuit Blanes?',
        destsIntro: 'Vanuit de Haven van Blanes kun je noordwaarts varen langs de spectaculaire kust van de Costa Brava. Ontdek baaien met turquoise water verborgen tussen kliffen, stranden alleen bereikbaar via zee, en charmante plaatsjes zoals Lloret de Mar en het historische Tossa de Mar met zijn ommuurde middeleeuwse stad.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Baaien van Blanes',
        pricingTitle: 'Prijzen bootverhuur',
        pricingIntro: 'Transparante prijzen, inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart.',
        pricingNoLicTitle: 'Privétocht met schipper',
        pricingNoLicFrom: 'Vanaf {excursionBaja2h} € / 2 uur',
        pricingNoLicCapacity: 'Capaciteit: tot 6 personen, zonder vaarbewijs',
        pricingLicTitle: 'Boten met vaarbewijs',
        pricingLicFrom: 'Vanaf {licBaja2h} € / 2 uur',
        pricingLicEngines: 'Motoren van 80 tot 115 PK',
        pricingLicCapacity: 'Capaciteit: tot 7 personen',
        pricingButton: 'Bekijk alle prijzen en boten',
        ctaTitle: 'Reserveer je boot vanuit Tordera',
        ctaDesc: 'In 15 minuten met de auto of 8 minuten met de trein ben je in de Haven van Blanes klaar om uit te varen. Neem via WhatsApp contact met ons op om je boot te reserveren en de Costa Brava vanaf het water te ontdekken.',
        ctaButton: 'Reserveren via WhatsApp',
        faqTitle: 'Veelgestelde vragen over boot huren vanuit Tordera',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'Hoe ver ligt Palafolls van de haven van Blanes?',
          answer: 'Palafolls ligt op slechts 8 km van de haven van Blanes, ongeveer 12 minuten rijden. Het is een van de dichtstbijzijnde gemeenten bij de haven, wat het een ideaal startpunt maakt voor een bootexcursie langs de Costa Brava.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes als ik in Palafolls ben?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Kan ik vanaf de camping in Palafolls gemakkelijk naar de haven van Blanes?',
          answer: 'Ja, vanaf de campings in de omgeving van Palafolls (zoals La Masía of Neptuno) bereik je de haven van Blanes in ongeveer 10-15 minuten met de auto. Er zijn buslijnen die beide plaatsen verbinden, hoewel de auto de meest comfortabele optie is.',
        },
        {
          question: 'Heb ik ervaring nodig om een boot te huren?',
          answer: "Ervaring is niet nodig. Bij de privétocht met schipper vaar je niet zelf. Wil je zelf aan het roer, dan heb je de Licencia de Navegación nodig (te halen in 1 dag, zonder examen) en voor vertrek leggen we je de boot, het ankeren en de veiligheidsregels uit.",
        },
      ],
      seo: {
        title: "Bootverhuur Palafolls | Haven Blanes op 12 min | Vaarbewijs of Schipper",
        description: "Op vakantie in Palafolls? De haven van Blanes is 12 min verderop. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
        ogTitle: 'Boot Huren Palafolls | 12 min naar Haven Blanes',
        ogDescription: 'Van Palafolls naar de haven van Blanes in 12 min. Met titulín of met schipper.',
      },
      schema: {
        name: 'Bootverhuur bij Palafolls',
        description: 'Huur boten in de haven van Blanes, op slechts 12 minuten rijden van Palafolls. Met de Licencia de Navegación of met een schipper.',
      },
      breadcrumbName: 'Bootverhuur Palafolls',
      sections: {
        heroTitle: 'Bootverhuur bij Palafolls',
        heroSubtitle: 'Palafolls is een gemeente in het binnenland van de Maresme, bekend om zijn vele campings en natuurresorts. Op slechts 12 minuten rijden van de haven van Blanes is het het perfecte vertrekpunt voor een boottocht langs de Costa Brava. Met de titulín of met een schipper is het de ideale activiteit voor campinggezinnen die iets anders zoeken.',
        heroBadgeCar: '8 km / 12 min met de auto',
        heroBadgeTransport: 'Zeer dicht bij Blanes',
        heroBadgeExtra: 'Campingzone',
        whyTitle: 'Waarom een boot huren vanuit Blanes als je in Palafolls bent?',
        whyCard1Title: 'Op 12 minuten van de haven',
        whyCard1Desc: 'Palafolls is een van de dichtstbijzijnde gemeenten van de Haven van Blanes. Met slechts 8 km afstand kun je \'s ochtends van de camping vertrekken, een paar uur varen langs de Costa Brava en op tijd terug zijn voor de lunch. Het is de perfecte excursie voor een andere vakantiedag.',
        whyCard2Title: 'Ideaal voor kampeerders',
        whyCard2Desc: 'Als je verblijft op een van de campings in Palafolls zoals La Masía, Neptuno, of de bungalowcomplexen in de omgeving, is het huren van een boot de topactiviteit die je vakantie uniek maakt. Veel gezinnen van nabijgelegen campings bezoeken ons elk seizoen.',
        whyCard3Title: 'Duidelijke prijzen, geen verrassingen',
        whyCard3Desc: 'Pakketten van 2, 4 of 8 uur inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart op basis van het werkelijke verbruik.',
        whyCard4Title: 'Geen voorafgaande ervaring nodig',
        whyCard4Desc: 'Bij de privétocht met schipper heb je geen ervaring of vaarbewijs nodig. Vaar je zelf, dan leggen we je voor vertrek de boot, de basisregels van het varen en de mooiste plekjes uit.',
        townTitle: 'Palafolls: campings, natuur en zee',
        townIntro: 'Palafolls combineert de rust van een dorpje in het binnenland met de nabijheid van de zee. Het brede aanbod aan campings en landelijke accommodaties trekt elke zomer duizenden Europese gezinnen. Vul je verblijf aan met een dag varen langs de mooiste baaien van de Costa Brava.',
        townCard1Title: 'Campingzone',
        townCard1Desc: 'Camping La Masía, Neptuno en andere toeristische complexen in de omgeving trekken gezinnen uit heel Europa. Een boottocht is de perfecte activiteit om de vakantie compleet te maken.',
        townCard2Title: 'Op minuten van de zee',
        townCard2Desc: 'Hoewel Palafolls een gemeente in het binnenland is, liggen de stranden van Blanes en Malgrat op minder dan 10 minuten. De Haven van Blanes is jouw toegangspoort tot de Costa Brava via zee.',
        townCard3Title: 'Natuur en kasteel',
        townCard3Desc: 'Het Kasteel van Palafolls en de wandelpaden in de omgeving bieden rustige wandelingen. Combineer natuur in het binnenland met de opwinding van varen door kristalhelder water.',
        howTitle: 'Hoe kom je van Palafolls naar de Haven van Blanes',
        howCarTitle: 'Met de auto (12 minuten)',
        howCarDesc: 'Vanuit Palafolls neem je de BV-6001 richting Blanes. Het is slechts 8 km naar de Haven van Blanes. De reis is snel en eenvoudig, met goede bewegwijzering. Vanaf de campings in de omgeving is de route nog directer.',
        howTaxiTitle: 'Per taxi',
        howTaxiDesc: 'Een taxi van Palafolls naar de Haven van Blanes kost ongeveer 12-18 €. Het is een comfortabele optie als je geen eigen auto hebt.',
        howTransportTitle: 'Per bus',
        howTransportDesc: 'Palafolls heeft geen treinstation, maar er zijn buslijnen die verbinding maken met Blanes. De reis duurt ongeveer 20 minuten. Raadpleeg de dienstregelingen van de lokale lijnen in het hoogseizoen, aangezien de frequentie tijdens de zomer toeneemt.',
        howParkingTitle: 'Parkeren in Blanes',
        howParkingDesc: 'Er is gratis parkeren beschikbaar bij de Haven van Blanes. In het hoogseizoen (juli-augustus) raden we aan vroeg te komen om een parkeerplaats te garanderen.',
        destsTitle: 'Wat kun je per boot zien vanuit Blanes?',
        destsIntro: 'Vanuit de Haven van Blanes kun je noordwaarts varen en de spectaculaire kust van de Costa Brava verkennen. Verborgen baaien met turquoise water, met dennenbomen bedekte kliffen en het indrukwekkende silhouet van Tossa de Mar aan de horizon. Dit alles binnen handbereik vanaf de boot.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Baaien van Blanes',
        pricingTitle: 'Prijzen bootverhuur',
        pricingIntro: 'Transparante prijzen, inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart.',
        pricingNoLicTitle: 'Privétocht met schipper',
        pricingNoLicFrom: 'Vanaf {excursionBaja2h} € / 2 uur',
        pricingNoLicCapacity: 'Capaciteit: tot 6 personen, zonder vaarbewijs',
        pricingLicTitle: 'Boten met vaarbewijs',
        pricingLicFrom: 'Vanaf {licBaja2h} € / 2 uur',
        pricingLicEngines: 'Motoren van 80 tot 115 PK',
        pricingLicCapacity: 'Capaciteit: tot 7 personen',
        pricingButton: 'Bekijk alle prijzen en boten',
        ctaTitle: 'Reserveer je boot vanuit Palafolls',
        ctaDesc: 'In 12 minuten ben je in de Haven van Blanes klaar om uit te varen. De perfecte excursie vanaf je camping. Neem via WhatsApp contact met ons op om te reserveren.',
        ctaButton: 'Reserveren via WhatsApp',
        faqTitle: 'Veelgestelde vragen over boot huren vanuit Palafolls',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'Hoe ver ligt Pineda de Mar van de haven van Blanes?',
          answer: 'Pineda de Mar ligt op 15 km van de haven van Blanes, ongeveer 18 minuten rijden via de N-II. Je kunt er ook komen met de trein RENFE lijn R1 in slechts 12 minuten vanaf het station van Blanes.',
        },
        {
          question: 'Hoeveel kost het huren van een boot vanuit Blanes als ik in Pineda de Mar ben?',
          answer: "Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper. Boten met vaarbewijs huur je in pakketten van 2, 4 of 8 uur vanaf {licBaja2h} € en de privétocht met schipper vanaf {excursionBaja2h} € (2 uur). Brandstof betaal je apart.",
        },
        {
          question: 'Heb ik een vaarbewijs nodig om een boot te huren?',
          answer: "Ja. Sinds 1 oktober 2026 (RD 1188/2025) heb je een vaarbewijs nodig om een gehuurde motorboot te besturen. De Licencia de Navegación, de titulín, is genoeg: te halen in 1 dag, zonder examen. Heb je die niet, boek dan de privétocht met schipper: hij vaart, jij geniet.",
        },
        {
          question: 'Kan ik van Pineda de Mar naar Blanes met het openbaar vervoer?',
          answer: 'Ja, de RENFE lijn R1 verbindt Pineda de Mar met Blanes in 12 minuten. De treinen rijden elke 30 minuten in het seizoen. Het station van Blanes ligt op ongeveer 10 minuten lopen van de haven.',
        },
        {
          question: 'Is er bootverhuur in Pineda de Mar zelf?',
          answer: 'Nee, Pineda de Mar heeft geen jachthaven met bootverhuur. De dichtstbijzijnde haven voor het hele Alt Maresme (Malgrat, Santa Susanna, Pineda en Calella) is de haven van Blanes, 18 minuten met de auto of 12 minuten met de R1-trein.',
        },
        {
          question: 'Welke baaien kan ik bezoeken vanuit Blanes?',
          answer: 'Met een boot voor de Licencia de Navegación of met de privétocht met schipper bezoek je Cala Sant Francesc, Sa Forcanera, het strand van Santa Cristina, Cala Sa Boadella en het strand van Fenals (ten zuiden van Lloret), en kun je doorvaren tot Tossa de Mar.',
        },
        {
          question: 'Kan ik een boottocht maken zonder zelf te varen?',
          answer: 'Ja. Als je liever niet zelf vaart, boek dan de privétocht met schipper: een boottocht vanuit de haven van Blanes van 2 tot 8 uur, tot 6 personen, met stops om te zwemmen en te snorkelen in de baaien. Geen vaarbewijs nodig.',
        },
      ],
      seo: {
        title: "Bootverhuur Pineda de Mar | Haven Blanes op 18 min | Vaarbewijs of Schipper",
        description: "Op vakantie in Pineda de Mar? De haven van Blanes is 18 min verderop. Sinds 1 oktober 2026 huur je met de Licencia de Navegación (te halen in 1 dag, zonder examen) of vaar je met een schipper.",
        ogTitle: 'Boot Huren Pineda de Mar | 18 min naar Haven Blanes',
        ogDescription: 'Van Pineda de Mar naar de haven van Blanes in 18 min. Met titulín of met schipper.',
      },
      schema: {
        name: 'Bootverhuur bij Pineda de Mar',
        description: 'Huur boten in de haven van Blanes, op slechts 18 minuten rijden van Pineda de Mar. Met de Licencia de Navegación of met een schipper.',
      },
      breadcrumbName: 'Bootverhuur Pineda de Mar',
      sections: {
        heroTitle: 'Bootverhuur bij Pineda de Mar',
        heroSubtitle: "Pineda de Mar is een van de belangrijkste toeristische bestemmingen aan de kust van de Maresme, met tientallen hotels en all-inclusive resorts. De haven van Blanes, op slechts 18 minuten rijden of 12 minuten met de trein, is het dichtstbijzijnde verhuurpunt. Geniet van de Costa Brava met de Licencia de Navegación (te halen in 1 dag, zonder examen) of met een schipper.",
        heroBadgeCar: '15 km / 18 min met de auto',
        heroBadgeTransport: 'RENFE R1: 12 min',
        heroBadgeExtra: 'Kust van Maresme',
        heroImageAlt: 'Turquoise water van de Costa Brava op 18 minuten van Pineda de Mar, vertrekkend vanuit de haven van Blanes',
        whyTitle: 'Waarom een boot huren vanuit Blanes als je in Pineda de Mar bent?',
        whyCard1Title: 'De dichtstbijzijnde haven met bootverhuur',
        whyCard1Desc: 'Pineda de Mar heeft geen jachthaven of bootverhuurdienst. De Haven van Blanes is de dichtstbijzijnde plek waar je een boot kunt huren, op slechts 15 km via de N-II. Als je verblijft in een van de vele hotels in Pineda, vaar je binnen 20 minuten door het kristalheldere water van de Costa Brava.',
        whyCard2Title: 'Met Vaarbewijs of Schipper',
        whyCard2Desc: "Met de Licencia de Navegación (te halen in 1 dag, zonder examen) vaar je onze boten voor 6-7 personen. Heeft niemand in de groep een vaarbewijs, dan neemt de privétocht met schipper tot 6 personen mee.",
        whyCard3Title: 'Duidelijke prijzen, geen verrassingen',
        whyCard3Desc: 'Pakketten van 2, 4 of 8 uur inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart op basis van het werkelijke verbruik.',
        whyCard4Title: 'Geen voorafgaande ervaring nodig',
        whyCard4Desc: 'Bij de privétocht met schipper heb je geen ervaring of vaarbewijs nodig. Vaar je zelf, dan leggen we je voor vertrek de boot, de basisregels van het varen en de mooiste plekjes uit.',
        townTitle: 'Pineda de Mar: activiteiten voor hotelgasten',
        townIntro: 'Pineda de Mar staat bekend om zijn brede hotelaanbod, met talrijke hotels en resorts die gezinnen uit heel Europa aantrekken. Als je op zoek bent naar een andere activiteit tijdens je vakantie, is het huren van een boot en het verkennen van de Costa Brava vanaf het water een onvergetelijke ervaring die je strandverblijf perfect aanvult.',
        townCard1Title: 'Eersteklas hotelzone',
        townCard1Desc: 'Tientallen hotels en all-inclusive resorts aan de eerste strandlijn. Ontsnap een paar uur voor de vaarervaring die je vakantie uniek maakt.',
        townCard2Title: 'Strand van Pineda',
        townCard2Desc: 'Meer dan 1 km goudkleurig zandstrand met alle voorzieningen. Na het varen keer je terug naar je hotel om te ontspannen aan zee.',
        townCard3Title: 'Perfect voor gezinnen',
        townCard3Desc: 'Pineda is dé gezinsbestemming. De privétocht met schipper is ideaal voor een familie-uitje langs de kust: de schipper vaart en jullie genieten.',
        howTitle: 'Hoe kom je van Pineda de Mar naar de Haven van Blanes',
        howCarTitle: 'Met de auto (18 minuten)',
        howCarDesc: 'Neem de N-II noordwaarts richting Blanes. Het is 15 km comfortabel en direct rijden. Vanaf de meeste hotels in Pineda de Mar ben je in ongeveer 18 minuten bij de Haven van Blanes. De route loopt langs de kust en is zeer aangenaam.',
        howTaxiTitle: 'Per taxi',
        howTaxiDesc: 'Een taxi van Pineda de Mar naar de Haven van Blanes kost ongeveer 20-25 €. Het is een goede optie als je geen auto hebt of je niet wilt zorgen maken over parkeren.',
        howTransportTitle: 'Met de RENFE trein (12 minuten)',
        howTransportDesc: 'De R1 Rodalies lijn van RENFE verbindt Pineda de Mar met Blanes in slechts 12 minuten. De treinen vertrekken in het hoogseizoen elke 30 minuten. Vanaf het station Blanes is de haven ongeveer 10-15 minuten lopen via de boulevard.',
        howParkingTitle: 'Parkeren in Blanes',
        howParkingDesc: 'Er is gratis parkeren beschikbaar bij de Haven van Blanes. In het hoogseizoen (juli-augustus) raden we aan vroeg te komen of de trein te overwegen als comfortabel en snel alternatief.',
        destsTitle: 'Wat kun je per boot zien vanuit Blanes?',
        destsIntro: 'Vanuit de haven van Blanes vaar je naar het noorden langs de spectaculaire Costa Brava. Ontdek verborgen baaien, indrukwekkende kliffen en middeleeuwse dorpen zoals Tossa de Mar. Met de Licencia de Navegación of met een schipper bereik je de mooiste baaien van de streek en zelfs Tossa.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Baaien van Blanes',
        pricingTitle: 'Prijzen bootverhuur',
        pricingIntro: 'Transparante prijzen, inclusief btw, ligplaats, schoonmaak en verzekering. Brandstof betaal je bij alle boten apart.',
        pricingNoLicTitle: 'Privétocht met schipper',
        pricingNoLicFrom: 'Vanaf {excursionBaja2h} € / 2 uur',
        pricingNoLicCapacity: 'Capaciteit: tot 6 personen, zonder vaarbewijs',
        pricingLicTitle: 'Boten met vaarbewijs',
        pricingLicFrom: 'Vanaf {licBaja2h} € / 2 uur',
        pricingLicEngines: 'Motoren van 80 tot 115 PK',
        pricingLicCapacity: 'Capaciteit: tot 7 personen',
        pricingButton: 'Bekijk alle prijzen en boten',
        ctaTitle: 'Reserveer je boot vanuit Pineda de Mar',
        ctaDesc: 'In 18 minuten ben je in de Haven van Blanes klaar om uit te varen. Neem via WhatsApp contact met ons op om je boot te reserveren en een unieke ervaring op de Costa Brava te beleven.',
        ctaButton: 'Reserveren via WhatsApp',
        faqTitle: 'Veelgestelde vragen over boot huren vanuit Pineda de Mar',
      },
    },
    newsletter: {
      title: 'Gratis gids voor geheime baaien',
      subtitle: 'Ontvang onze gids met de 10 beste baaien van de Costa Brava die alleen per boot bereikbaar zijn',
      placeholder: 'Uw e-mail',
      button: 'Gratis gids versturen',
      success: 'Gids verzonden! Controleer uw e-mail.',
      error: 'Verzenden mislukt. Probeer opnieuw.',
    },
  },
  activitiesSection: {
    title: "Meer dan een boot: jetski en eFoil",
    subtitle: "Neem het stuur van een jetski in Blanes of zweef boven het water op een eFoil. Zonder vaarbewijs en zonder ervaring: we leggen alles uit voordat je vertrekt.",
    subtitleShort: "Jetski of eFoil in Blanes.\nZonder vaarbewijs of ervaring:\nwe leggen alles uit voor vertrek.",
  },
  titulinSection: {
    title: "Wat de titulín is en welke boten je ermee vaart",
    subtitle: "Instapvaarbewijs: 6 uur bij een erkende school, zonder examen en levenslang geldig. Daarmee vaar je met onze drie boten met vaarbewijs.",
    ctaPrimary: "Wat is de titulín?",
    captainedLine: "Liever niet zelf aan het roer?",
    captainedCta: "Vaar mee met een professionele schipper",
  },
  businessLinesSection: {
    title: "Kies hoe je wilt varen",
    subtitle:
      "Per uur, met een maandelijkse ledenbijdrage of lerend voor je vaarbewijs.",
    tiles: [
      {
        name: "Boot huren",
        status: "Met vaarbewijs of schipper\nPer uur vanuit de haven van Blanes",
        statusShort: "Met vaarbewijs of schipper\nPer uur vanuit Blanes",
        cta: "Bekijk de vloot",
        imageAlt: "Huurboot voor anker in een baai van de Costa Brava",
      },
      {
        name: "Boat Club",
        status: "Gedeelde boot vanaf 220 € per maand\nWachtlijst open!",
        statusShort: "Gedeelde boot vanaf 220 €/maand\nWachtlijst open!",
        cta: "Bekijk de Boat Club",
        imageAlt: "Stuurstand van een boot in de haven van Blanes",
      },
      {
        name: "Vaarschool",
        status: "Binnenkort in de haven van Blanes\nNog geen inschrijving en geen plekken open",
        statusShort: "Binnenkort in Blanes\nNog geen inschrijving",
        cta: "Bekijk de school",
        imageAlt: "Handen aan het stuur van een varende boot",
      },
    ],
  },
  extrasSection: {
    title: "Extra's voor je dag op zee",
    subtitle: "Voeg ze toe aan elke boot van de vloot, bij het reserveren of in de haven. Dezelfde prijs op alle boten.",
    packsTitle: "Voordeelpakketten",
    packSaving: "In plaats van {price} los",
  },
};
