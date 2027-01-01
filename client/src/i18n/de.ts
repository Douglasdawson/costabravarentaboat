import type { Translations } from "../lib/translations";

export const de: Translations = {
  account: {
    signIn: "Anmelden",
    close: "Schließen",
    loginTitle: "Anmelden",
    registerTitle: "Konto erstellen",
    registerIntro: "Ihr Mietverlauf, 5 % Rabatt nach jeder Fahrt und der Zugang zur Bootsschule und zum Boat Club, alles an einem Ort.",
    email: "E-Mail",
    password: "Passwort",
    passwordHint: "Mindestens 8 Zeichen",
    showPassword: "Passwort anzeigen",
    hidePassword: "Passwort verbergen",
    firstName: "Vorname",
    lastName: "Nachname",
    phonePrefix: "Vorwahl",
    phone: "Telefon",
    howHeard: "Wie haben Sie von uns erfahren?",
    howHeardOptions: {
      social: "Soziale Netzwerke",
      ai: "Ein KI-Assistent (ChatGPT, Gemini...)",
      friend: "Freunde oder Familie",
      search: "Suchmaschine (Google, Bing...)",
      ad: "Eine Online-Anzeige",
      press: "Ein Presseartikel",
      other: "Sonstiges",
    },
    marketingOptIn: "Ich möchte Angebote und Neuigkeiten von Costa Brava Rent a Boat per E-Mail erhalten. Das ist freiwillig.",
    acceptPrefix: "Ich akzeptiere die ",
    termsLabel: "Allgemeinen Geschäftsbedingungen",
    acceptMid: " und habe die ",
    privacyLabel: "Datenschutzerklärung",
    acceptSuffix: " gelesen.",
    submitRegister: "Konto erstellen",
    submitLogin: "Anmelden",
    working: "Einen Moment...",
    haveAccount: "Sie haben schon ein Konto?",
    noAccount: "Noch kein Konto?",
    goLogin: "Melden Sie sich an",
    goRegister: "Erstellen Sie eines",
    sendLink: "Anmeldelink per E-Mail erhalten",
    linkSent: "Falls zu dieser E-Mail ein Konto existiert, haben wir Ihnen einen Anmeldelink geschickt.",
    registeredTitle: "Konto erstellt",
    registeredBody: "Wir haben Ihnen einen Link zur Bestätigung Ihrer E-Mail geschickt. Solange Sie ihn nicht geöffnet haben, können wir Ihnen weder Ihre Mieten noch Ihren Rabatt zeigen.",
    errInvalid: "E-Mail oder Passwort falsch.",
    errExists: "Mit dieser E-Mail existiert bereits ein Konto. Bitte melden Sie sich an.",
    errGeneric: "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut.",
    errRate: "Zu viele Versuche. Bitte versuchen Sie es in einigen Minuten erneut.",
    greeting: "Hallo, {name}",
    logout: "Abmelden",
    tabs: {
      rentals: "Mieten",
      school: "Bootsschule",
      club: "Boat Club",
    },
    signedOutTitle: "Melden Sie sich an, um Ihr Konto zu sehen",
    signedOutBody: "Melden Sie sich an oder erstellen Sie Ihr Konto, um Ihre Mieten, Ihren Rabatt und Ihre Bereiche zu sehen.",
    verify: {
      title: "E-Mail bestätigen",
      body: "Wir haben einen Link an {email} geschickt. Solange Sie ihn nicht geöffnet haben, können wir Ihnen weder Ihre Mieten noch Ihren Rabatt zeigen.",
      resend: "Link erneut senden",
      sent: "Link gesendet. Bitte prüfen Sie Ihren Posteingang.",
      verifying: "Ihre E-Mail wird bestätigt...",
      failed: "Der Link ist abgelaufen oder wurde bereits verwendet. Fordern Sie einen neuen an.",
    },
    rentals: {
      balanceTitle: "Ihr verfügbarer Rabatt",
      balanceRule: "Sie erhalten 5 %, sobald eine Miete abgeschlossen ist. Der Rabatt verfällt nie, Sie können das gesamte Guthaben oder nur einen Teil einlösen, und maximal sammeln sich 25 % an.",
      balanceEmpty: "Sie haben noch keinen Rabatt: 5 % kommen nach jeder abgeschlossenen Miete dazu.",
      redeemTitle: "Rabatt einlösen",
      redeemAmount: "Einzulösender Prozentsatz",
      redeemCta: "Code über {percent} % erzeugen",
      redeemHelp: "Sie erhalten einen persönlichen Code für eine einmalige Verwendung. Nennen Sie ihn bei Ihrer nächsten Buchungsanfrage.",
      codesTitle: "Ihre Codes",
      codeAvailable: "Verfügbar",
      codeUsed: "Eingelöst",
      copy: "Kopieren",
      copied: "Kopiert",
      historyTitle: "Mietverlauf",
      status: {
        completed: "Abgeschlossen",
        upcoming: "Bevorstehend",
        pending: "Bestätigung ausstehend",
        cancelled: "Storniert",
      },
      hours: "{n} Std.",
      emptyTitle: "Noch keine Mieten",
      emptyBody: "Ihre erste Fahrt erscheint hier, und damit beginnen Sie, Rabatt zu sammeln.",
      emptyCta: "Boot buchen",
      loadError: "Ihr Verlauf konnte nicht geladen werden. Bitte versuchen Sie es in einigen Minuten erneut.",
    },
    sister: {
      schoolTitle: "Bootsschule",
      schoolBody: "Ihr Zeugnis, Ihre Rechnungen, die Unterlagen Ihrer Akte und Ihr Code, um Freunde einzuladen.",
      schoolCta: "Meinen Schulbereich öffnen",
      schoolNone: "Mit dieser E-Mail ist noch kein Kurs verknüpft. Falls Sie sich mit einer anderen E-Mail angemeldet haben, melden Sie sich mit dieser an.",
      schoolMore: "Den Kurs kennenlernen",
      clubTitle: "Boat Club",
      clubBody: "Ihr Tarif, die Reservierung von Ausfahrten, das Abfahrtsprotokoll und die Beiträge.",
      clubCta: "Meinen Clubbereich öffnen",
      clubNone: "Mit dieser E-Mail ist noch keine Mitgliedschaft im Club verknüpft.",
      clubMore: "Den Boat Club kennenlernen",
      opening: "Wird geöffnet...",
      unavailable: "Dieser Bereich ist von hier aus noch nicht verfügbar. Bitte versuchen Sie es später erneut.",
      error: "Der Bereich konnte nicht geöffnet werden. Bitte versuchen Sie es erneut.",
    },
  },
  nav: {
    school: "Nautikschule",
    home: "Startseite",
    licensedBoats: "Boote mit Schein",
    captained: "Mit Skipper",
    boats: "Boote",
    allFleet: "Gesamte Flotte",
    more: "Mehr",
    fleet: "Flotte",
    booking: "Buchung",
    contact: "Kontakt",
    faq: "FAQ",
    giftCards: "Geschenkkarten",
    viewComponents: "Komponenten Anzeigen",
    jetski: "Jetskis",
    scooters: "Roller",
    activities: "Aktivitäten",
    tienda: "Shop",
    bookNow: "Verfügbarkeit prüfen",
    myAccount: "Mein Konto",
    skipToContent: "Zum Inhalt springen",
    changeLanguage: "Sprache wechseln",
  },
  photoLightbox: {
    title: "Bildbetrachter",
    close: "Betrachter schließen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    altFallback: "Foto eines Bootserlebnisses an der Costa Brava von {name}",
  },
  hero: {
    title: "Bootsverleih, Boat Club\nund Nautikschule in Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Bootsverleih, Boat Club\nund Nautikschule",
    subtitle:
      "Mieten Sie ein Motorboot im Hafen von Blanes und steuern Sie es selbst: bis zu 115 PS, 7 Plätze und freie Fahrt bis Tossa de Mar. Die einfache Licencia de Navegación oder ein gleichwertiger ausländischer Schein genügt, und wir prüfen ihn online vor Ihrer Buchung. Noch keinen Schein? Dann fahren Sie mit einem professionellen Skipper.",
    subtitleLine1:
      "Miete ein Boot, werde Teil unseres Boat Clubs oder mach deinen Bootsführerschein.",
    subtitleShort: "Miete ein Boot, werde Teil des Boat Clubs\noder mach den Bootsführerschein.",
    subtitleLine2:
      "Noch keinen Schein? Sie fahren mit Skipper, oder mit dem Titulín steuern Sie selbst.",
    subtitleMobile: "Motorboote mit Schein ab Blanes. Freie Fahrt bis Tossa de Mar.",
    specsLine: "Bis 115 PS \u00B7 7 Pl\u00E4tze \u00B7 Freie Fahrt bis Tossa de Mar und dar\u00FCber hinaus",
    licenseNote:
      "Die einfache Licencia de Navegaci\u00F3n gen\u00FCgt. Ausl\u00E4ndische Scheine pr\u00FCfen wir online vor der Buchung.",
    bookNow: "Verf\u00FCgbarkeit pr\u00FCfen",
    findYourBoat: "Jetzt buchen",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Buchen",
    ctaTitulinShort: "Führerschein machen",
    ctaTitulin: "Möchten Sie Ihren Bootsführerschein?",
    licenseFreeUntil:
      "Noch keinen Schein? Bis zum 30. September k\u00F6nnen Sie noch ohne mieten.",
    licenseFreeUntilCta: "Boote ohne F\u00FChrerschein ansehen",
    imageAlt:
      "Mietboot auf t\u00FCrkisfarbenem Wasser nahe den Buchten von Blanes, Costa Brava",
    viewFleet: "Alle Boote ansehen",
    trustText: "Ohne Verpflichtung \u2022 Transparente Preise",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Standort",
    googleRating: "4.8/5 auf Google",
    reviewsLabel: "Bewertungen",
    clients: "+5000 Kunden",
    insured: "Versichert",
    experience: "+5 Jahre Erfahrung",
    instantConfirmation: "Sofortige Best\u00E4tigung",
    marqueeText:
      "Bootsverleih in Blanes | Mit Führerschein | Titulín | Mit Skipper",
    askWhatsApp: "Fragen Sie uns per WhatsApp",
    testimonialQuote: "Unglaubliche Erfahrung, wir kommen wieder",
    testimonialQuoteShort: "Wir kommen wieder",
    summaryTitle: "Costa Brava Rent a Boat im Überblick",
    summaryShort: "Motorboote mit Bootsführerschein oder mit Skipper ab dem Hafen von Blanes, dazu Jetskis, eFoil und der Boat Club. Service in 8 Sprachen.",
    summaryGeoPostEra: "Costa Brava Rent a Boat betreibt im Hafen von Blanes drei Bereiche: die Vermietung von Motorbooten mit 80 bis 115 PS für Skipper mit Schein und eine private Ausfahrt mit Kapitän, dazu Jetskis und eFoil; den Boat Club, ein gemeinsames Boot mit Monatsbeitrag ab 220 € und offener Warteliste; und eine Nautikschule, die im Hafen eröffnen wird und noch keine Anmeldung hat. Seit dem 1. Oktober 2026 verlangt das RD 1188/2025 für die Miete einen Bootsführerschein: Es reicht die Licencia de Navegación, an 1 Tag ohne Prüfung erhältlich, oder ein gleichwertiger ausländischer Schein, den wir online prüfen. Service in 8 Sprachen. Saison von April bis Oktober.",
    summaryGeo:
      "Costa Brava Rent a Boat betreibt die gr\u00F6\u00DFte Bootsverleihflotte im Hafen von Blanes mit 9 Boote: 3 Motorboote von 80 bis 115 PS f\u00FCr Skipper mit Schein, 5 Boote ohne F\u00FChrerschein (mietbar bis zum 30. September 2026, wenn das RD 1188/2025 von jedem Mieter einen Bootsf\u00FChrerschein verlangt) und 1 Privatausflug mit Skipper. Die Licencia de Navegaci\u00F3n, der eint\u00E4gige Titul\u00EDn ohne Pr\u00FCfung, oder ein gleichwertiger ausl\u00E4ndischer Schein, den wir online pr\u00FCfen. Beratung in 8 Sprachen. Saison April bis Oktober. 4,8\u2605 bei Google mit \u00FCber 300 Bewertungen.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Täglich von 09:00 bis 20:00 Uhr geöffnet, von April bis Oktober.",
    coves: "Vom Hafen aus erreichbare Buchten: Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella und Fenals.",
  },

  lifetimeStats: {
    title: "So lange sind wir schon auf dem Wasser",
    subtitle: "Jede Zahl stammt aus unserem eigenen Vermietungsregister, seit unserem Start.",
    seasons: "Sommer auf dem Meer",
    seasonsLabel: "Seit {year}",
    rentals: "Vermietungen",
    rentalsLabel: "Abgeschlossene Ausfahrten",
    customers: "Kunden",
    customersLabel: "Sind mit uns gefahren",
  },

  fleet: {
    title: "Wähle dein Erlebnis auf dem Meer",
    subtitle:
      "Je nach Gruppengröße und gewünschtem Erlebnis.",
    helpText: "Nicht sicher welches? Wir helfen dir in unter 5 Minuten",
    callButton: "Anrufen +34 611 500 372",
    whatsappHelpPrefill:
      "Hallo! Ich brauche Hilfe bei der Auswahl des besten Bootes zur Miete in Blanes. Könnten Sie mich zu Preisen und Verfügbarkeit beraten?",
  },
  boats: {
    viewDetails: "Details anzeigen",
    book: "Preis ansehen",
    notAvailable: "Nicht verfügbar",
    from: "ab",
    upTo: "Bis zu",
    people: "Pers.",
    hours: "1-8 Stunden",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Wählen Sie zwischen 2h, 4h oder 8h, um unser {boatName} zu mieten",
    withLicense: "Mit Führerschein",
    navigationLicenseName: "Navigationslizenz (LN)",
    withoutLicense: "Kein Führerschein nötig",
    available: "Verfügbar",
    occupied: "Besetzt",
    more: "mehr",
    mostPopular: "Am beliebtesten",
    perPerson: "Person",
    popularDuration: "Am beliebtesten: 4h",
    seasonPriceLow: "Nebensaison-Preis",
    seasonPriceMid: "Zwischensaison-Preis",
    weeklyBookings: "{count} Buchungen diese Woche",
    bestForBudget: "Bester Preis",
    bestForSundeck: "Bestes Sonnendeck",
    bestForFamilies: "Familien-Favorit",
    bestForPremium: "Premium ohne Lizenz",
    bestForPremiumPostEra: "Premium bis 15 PS",
    imageAltNoLicensePostEra:
      "Boot {name} mit Skipper in Blanes, Costa Brava mieten: {capacity} Personen, ab {price}€",
    imageAltNoLicense:
      "Boot mieten {name} ohne Führerschein in Blanes, Costa Brava, {capacity} Personen, ab {price}€",
    imageAltWithLicense:
      "Boot mieten {name} mit Führerschein in Blanes, Costa Brava, {capacity} Personen, ab {price}€",
  },
  features: {
    title: "Warum Costa Brava Rent a Boat Wählen",
    subtitle: "Alles was Sie für ein perfektes Seeerlebnis brauchen",
    withoutLicense: {
      title: "Was der Titulín ist",
      description: "Einsteiger-Bootsschein, ohne Prüfung und ohne Ablaufdatum. Ausgestellt von zugelassenen Wassersportschulen.",
    },
    withLicense: {
      title: "Motorboote f\u00FCr Skipper mit Schein",
      description: "Mehr Leistung, mehr Reichweite. Erkunden Sie die ganze Costa Brava ohne Grenzen.",
    },
    includes: {
      title: "Keine Preis\u00FCberraschungen",
      description: "Der angezeigte Preis ist der Endpreis. Keine versteckten Kosten im Hafen.",
    },
    security: {
      title: "Maximale Sicherheit",
      description: "Boote werden jeden Morgen geprüft, mit zugelassener Sicherheitsausrüstung.",
    },
    capacity: {
      title: "Bis zu 7 Personen",
      description: "Boote für Paare, Familien oder Freundesgruppen. Du wählst das passende.",
    },
    flexibleHours: {
      title: "Du Bestimmst die Dauer",
      description:
        "Von 1 Stunde zum Ausprobieren bis zu einem ganzen Tag mit 8 Stunden Buchten erkunden.",
    },
    location: {
      title: "10 Min zu den Besten Buchten",
      description: "Direkte Abfahrt vom Hafen Blanes, dem Tor zur Costa Brava.",
    },
    personalAttention: {
      title: "Wir Begleiten Dich",
      description: "Beratung vorher, währenddessen und danach. Immer erreichbar per WhatsApp.",
    },
    whyUs: "Warum Costa Brava Rent a Boat Blanes?",
    whyUsSub:
      "Klare Preise, keine Überraschungen und die beste Beratung für Ihren Tag auf dem Meer.",
    extrasTitle: "Verfügbare Extras",
    extrasSub: "Vervollständigen Sie Ihr Erlebnis mit unseren optionalen Extras.",
    extras: {
      snorkel: {
        name: "Schnorchel",
        description: "Komplette Schnorchelausrüstung um das Meeresleben zu entdecken",
      },
      paddle: {
        name: "Stand-Up-Paddle",
        description: "Stand-Up-Paddle-Board zum Erkunden von Buchten und Küsten",
      },
      cooler: {
        name: "Kühlbox mit Getränken",
        description: "Kühlbox mit Eis und erfrischenden Getränken für Ihren Tag auf See",
      },
      privateTour: {
        name: "Private Tour",
        description: "Private Tour mit Kapitän inklusive für ein exklusives Erlebnis",
        price: "Ab 265€",
      },
      parking: {
        name: "Parkplatz",
        description: "Parkplatz in der Nähe des Hafens für mehr Komfort",
        price: "10€/Tag",
      },
    },
    exploreMore: "Entdecken Sie unsere Services",
    exploreLinks: {
      licenseFree: "Boote ohne Führerschein",
      licenseFreePostEra: "Boote ohne Führerschein: was sich im Oktober 2026 ändert",
      licensed: "Boote mit Führerschein",
      navigationLicense: "Licencia de Navegaci\u00F3n (Titul\u00EDn)",
      pricing: "Preise und Tarife",
      costaBrava: "Bootsverleih Costa Brava",
      blog: "Navigations-Blog",
    },
  },
  neverSailed: {
    title: "Zum ersten Mal auf einem Boot?",
    subtitle: "In 3 Schritten segeln Sie durch die schönsten Buchten der Costa Brava",
    step1Title: "Ankunft am Hafen von Blanes",
    step1Desc: "Wir erwarten Sie im Hafen. Parkplätze in der Nähe verfügbar.",
    step2Title: "Wir schulen Sie in 15 Minuten",
    step2Desc: "Wir zeigen Ihnen alles, was Sie für sicheres Fahren brauchen.",
    step3Title: "Genießen Sie die Buchten",
    step3Desc: "Fahren Sie frei durch die besten Buchten der Costa Brava.",
    cta: "Boote ohne Führerschein ansehen",
    ctaPostEra: "Motorboote mit Titulín ansehen",
  },
  contact: {
    title: "Fragen?",
    subtitle: "Antwort in unter 5 Minuten per WhatsApp. Unverbindlich.",
    name: "Name",
    email: "E-Mail",
    phone: "Telefon",
    message: "Nachricht",
    send: "Nachricht Senden",
    whatsapp: "WhatsApp",
    location: "Hafen Blanes, Girona",
    schedule: "Öffnungszeiten",
    scheduleTime: "Saison: April - Oktober",
    emailLabel: "E-Mail",
    emailResponse: "Antwort innerhalb 24h",
    locationLabel: "Standort",
    locationCity: "Costa Brava, Spanien",
    seasonLabel: "Saison",
    seasonMonths: "April - Oktober",
    flexibleHours: "Flexible Zeiten",
    consultWhatsApp: "Schreib uns, Antwort in 5 Min",
    discoverMore: "Mehr Optionen Entdecken",
    discoverMoreSub: "Entdecken Sie unsere Ziele und Bootstypen",
    viewDetails: "Details Anzeigen",
    viewBoats: "Boote Anzeigen",
    navBlanesTitle: "Bootvermietung Blanes",
    navBlanesBadge: "Hauptstandort",
    navBlanesDesc:
      "Heimathafen mit allem Komfort. Perfekter Ausgangspunkt für die Erkundung der gesamten Costa Brava.",
    navBlanesTag1: "Sicherer Hafen",
    navBlanesTag2: "Kostenloser Parkplatz",
    navBlanesTag3: "Restaurants",
    navLloretTitle: "Ausflug nach Lloret de Mar",
    navLloretBadge: "25 Min. von Blanes",
    navLloretDesc:
      "Lebhafte Strände und versteckte Buchten. Von Blanes erreichen Sie es in 25 Minuten entlang der Küste.",
    navLloretTag1: "Berühmte Strände",
    navLloretTag2: "Einsame Buchten",
    navLloretTag3: "Nachtleben",
    navTossaTitle: "Besuch in Tossa de Mar",
    navTossaBadge: "45 Min. von Blanes",
    navTossaDesc:
      "Mittelalterliches Dorf mit Burg und kristallklarem Wasser. Ein mediterranes Paradies, das Sie nicht verpassen sollten.",
    navTossaTag1: "Mittelalterliche Burg",
    navTossaTag2: "Kristallklares Wasser",
    navTossaTag3: "Malerisches Dorf",
    navLicensedTitle: "Boote Mit Führerschein",
    navLicensedDesc: "Leistungsstarke Boote für fortgeschrittenes Segeln mit Bootsführerschein.",
    navLicensedTag1: "80-115 PS",
    navLicensedTag2: "Höhere Geschwindigkeit",
    navLicensedTag3: "Bis Tossa de Mar",
    mapTitle: "Wir befinden uns im Hafen von Blanes",
    mapSubtitle: "Einfacher Zugang und Parkplatz in der Nähe des Marinayachthafens.",
    viewMap: "Auf Google Maps anzeigen",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Bootsverleih mit und ohne Führerschein in Blanes, Costa Brava.",
    descriptionPostEra: "Bootsverleih mit Bootsführerschein in Blanes, Costa Brava. Mit Titulín oder Ausfahrt mit Skipper.",
    quickLinks: "Schnelllinks",
    contact: "Kontakt",
    followUs: "Folgen Sie Uns",
    rights: "Alle Rechte vorbehalten.",
    terms: "Geschäftsbedingungen",
    privacy: "Datenschutzrichtlinie",
    whatsappInfo: "Information über WhatsApp",
    operatingSeason: "Betriebssaison: April - Oktober",
    callsAndWhatsapp: "Anrufe und WhatsApp",
    responseTime: "Antwort innerhalb von 24h",
    location: "Hafen Blanes",
    region: "Girona, Costa Brava",
    services: "Dienstleistungen",
    hours: "Öffnungszeiten",
    businessHours: "9:00 - 20:00 (Hochsaison)",
    flexibleHours: "Flexible Zeiten nach Verfügbarkeit",
    legal: "Rechtliches",
    call: "Anrufen",
    cancelationPolicy: "Stornierungsrichtlinie",
    newsletterEmailError: "Geben Sie eine gültige E-Mail-Adresse ein",
    extrasSnorkel: "Extras: Schnorchel",
    extrasPaddle: "Extras: Stand-Up-Paddle",
    extrasSeascooter: "Extras: Seascooter",
    hourlyRental: "Stundenmiete",
    portParking: "Parkplatz im Hafen",
    whatsappMessage: "Hallo, ich möchte Informationen zur Bootvermietung",
    information: "Informationen",
    blog: "Blog",
    faqLabel: "Häufige Fragen",
    customerReviews: "Kundenbewertungen",
    cookiesPolicy: "Cookie-Richtlinie",
    cookieSettings: "Cookie-Einstellungen",
    newsletterLegal: "Mit der Anmeldung erklärst du dich einverstanden, den Guide und gelegentliche E-Mails mit Neuigkeiten und Angeboten von DAMAR COSTA BRAVA S.L. zu erhalten. Du kannst dich in jeder E-Mail abmelden. Mehr dazu in unserer {privacyPolicy}.",
    legalNotice: "Impressum",
    rentalConditions: "Mietbedingungen",
    destinations: "Reiseziele",
    gallery: "Galerie",
    accessibility: "Barrierefreiheit",
    independentOperator: "Eigener Betrieb · Hafen von Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat ist ein unabhängiges Unternehmen. Nicht zu verwechseln mit anderen Anbietern mit ähnlichem Namen.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Bootsverleih nach Ort",
    locations: {
      blanes: "Bootsverleih Blanes",
      lloret: "Bootsverleih Lloret de Mar",
      tossa: "Bootsverleih Tossa de Mar",
      malgrat: "Bootsverleih Malgrat de Mar",
      santaSusanna: "Bootsverleih Santa Susanna",
      calella: "Bootsverleih Calella",
      pinedaDeMar: "Bootsverleih Pineda de Mar",
      palafolls: "Bootsverleih Palafolls",
      tordera: "Bootsverleih Tordera",
      barcelona: "Bootsverleih nahe Barcelona",
      costaBrava: "Bootsverleih Costa Brava",
    },
    pricing: "Preise",
    boatsNearBarcelona: "Boote nahe Barcelona",
  },
  booking: {
    title: "Buchungsanfrage stellen",
    modalSubtitle: "Dauert nur 2 Minuten. Bestätigung per WhatsApp.",
    specialRateTitle: "Sonderpreis für dieses Datum",
    specialRateBody: "nachfrageabhängiger Preis",
    specialRateFooter: "Der Endpreis im nächsten Schritt ist bereits inklusive.",
    seasonCountdown:
      "Preise der Saison 2026 steigen am 1. Juni · noch {days} Tage · heute bestätigen",
    selectBoat: "Boot Auswählen",
    dateTime: "Datum & Uhrzeit",
    customerDetails: "Kundendaten",
    payment: "Bestätigung",
    confirmation: "Bestätigung",
    date: "Datum",
    time: "Uhrzeit",
    duration: "Dauer",
    extras: "Extras",
    customerInfo: "Kundeninformation",
    total: "Gesamt",
    payNow: "Anfrage senden",
    backToFleet: "Zurück zur Flotte",
    next: "Weiter",
    back: "Zurück",
    complete: "Abschließen",
    selectDuration: "Dauer auswählen",
    oneHour: "1 Stunde",
    twoHours: "2 Stunden",
    threeHours: "3 Stunden",
    fourHours: "4 Stunden - Halber Tag",
    sixHours: "6 Stunden",
    eightHours: "8 Stunden - Ganzer Tag",
    searchAvailability: "Verfügbarkeit Prüfen",
    searchShort: "Prüfen",
    dateRequired: "Datum erforderlich",
    dateRequiredDesc: "Bitte wählen Sie ein Datum",
    boatRequired: "Boot erforderlich",
    boatRequiredDesc: "Bitte wählen Sie ein Boot",
    durationRequired: "Dauer erforderlich",
    durationRequiredDesc: "Bitte wählen Sie eine Dauer",
    connectionError: "Verbindungsfehler",
    connectionErrorDesc: "Verbindung zum Server konnte nicht hergestellt werden",
    verifying: "Verfügbarkeit prüfen...",
    verifyingShort: "Prüfen...",
    selectDate: "Datum auswählen",
    selectYourBoat: "Wählen Sie Ihr Boot",
    continue: "Weiter",
    customerData: "Kundendaten",
    continueToPayment: "Anfrage prüfen",
    stripePaymentSecure:
      "Wir bestätigen die Verfügbarkeit per WhatsApp innerhalb von 2 Stunden. Keine Verpflichtung bis dahin.",
    firstName: "Vorname",
    lastName: "Nachname",
    phone: "Telefon",
    emailLabel: "E-Mail",
    numberOfPeople: "Personen",
    preferredTime: "Startzeit",
    selectTime: "Auswählen...",
    boat: "Boot",
    withLicense: "Mit Lizenz",
    withoutLicense: "Ohne Lizenz",
    select: "Auswählen...",
    pricesUpdateByDate: "Die Preise werden je nach Datum aktualisiert",
    sendBookingRequest: "Per WhatsApp anfragen",
    needHelp: "Brauchen Sie Hilfe?",
    people: "Personen",
    firstNameRequired: "Pflichtfeld: Vorname",
    firstNameRequiredDesc: "Bitte geben Sie Ihren Vornamen ein",
    lastNameRequired: "Pflichtfeld: Nachname",
    lastNameRequiredDesc: "Bitte geben Sie Ihren Nachnamen ein",
    phoneRequired: "Pflichtfeld: Telefon",
    phoneRequiredDesc: "Bitte geben Sie Ihre Telefonnummer ein",
    emailRequired: "Pflichtfeld: E-Mail",
    emailRequiredDesc: "Bitte geben Sie Ihre E-Mail-Adresse ein",
    emailInvalid: "Ungültige E-Mail",
    emailInvalidDesc: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
    peopleRequired: "Pflichtfeld: Personen",
    peopleRequiredDesc: "Bitte geben Sie die Anzahl der Personen an",
    timeRequired: "Pflichtfeld: Uhrzeit",
    timeRequiredDesc: "Bitte wählen Sie eine Startzeit",
    extrasDetails: {
      parking: { name: "Parkplatz im Hafen", description: "Parkplatz im Hafen und vor dem Boot" },
      cooler: { name: "Kühlbox", description: "Kühlbox für kalte Getränke" },
      snorkel: { name: "Schnorchelset", description: "Komplette Schnorchelausrüstung" },
      paddle: { name: "Paddleboard", description: "Stand-Up-Paddleboard" },
      seascooter: { name: "Seascooter", description: "Unterwasserscooter" },
    },
    summaryTitle: "Buchungsübersicht",
    summaryDate: "Datum:",
    summarySchedule: "Zeitplan:",
    summaryBoat: "Boot:",
    summaryBasePrice: "Grundpreis:",
    summaryTotal: "Gesamt:",
    close: "Schließen",
    pay: "Senden",
    sendRequest: "Buchung anfragen",
    error: "Fehler",
    missingFields: "Bitte füllen Sie alle erforderlichen Felder aus.",
    missingPersonalData: "Bitte vervollständigen Sie alle erforderlichen persönlichen Daten.",
    boatNotFound: "Boot nicht gefunden",
    bookingError: "Fehler beim Erstellen der Buchung",
    paymentError: "Fehler beim Senden der Anfrage",
    noPaymentSession: "Die Anfrage konnte nicht erstellt werden",
    bookingCreated: "Buchung erstellt",
    redirectingPayment: "Ihre Buchungsanfrage wird gesendet...",
    acceptTerms:
      "Ich akzeptiere die Allgemeinen Geschäftsbedingungen und die Datenschutzrichtlinie",
    termsAndConditions: "Allgemeine Geschäftsbedingungen",
    privacyPolicy: "Datenschutzrichtlinie",
    boatType: "Bootstyp",
    allBoats: "Alle",
    optional: "optional",
    nationality: "Nationalität",
    searchNationality: "Nationalität suchen",
    person: "Person",
    deposit: "Kaution",
    subtotal: "Zwischensumme",
    season: "Saison",
    getQuote: "Angebot einholen",
    creatingQuote: "Angebot wird erstellt...",
    quoteDescription:
      "Erhalten Sie den Endpreis mit saisonalen Tarifen und erstellen Sie eine 30-minütige temporäre Reservierung.",
    quoteCreated: "Angebot erstellt.",
    quoteTimeLimit: "Sie haben 30 Minuten, um Ihre Anfrage zu bestätigen.",
    processingPayment: "Anfrage wird gesendet...",
    estimatedPriceNote:
      "*Geschätzter Preis. Der Endpreis wird mit den saisonalen Tarifen berechnet.",
    scheduleAndDuration: "Zeitplan und Dauer",
    startTime: "Startzeit",
    iAcceptThe: "Ich akzeptiere die",
    andThe: "und die",
    extrasSection: {
      title: "Extras & Pakete",
      packs: "Rabattierte Pakete",
      individual: "Einzelne Extras",
      included: "Enthält",
      savings: "Sie sparen",
      noPack: "Kein Paket",
      selected: "ausgewählt",
      packSelected: "Paket ausgewählt",
    },
    coveragesMoreInfo: "So funktionieren sie",
    coverages: {
      title: "Optionale Zusatzleistungen",
      weatherName: "Schlechtwetter-Garantie",
      weatherDesc: "Meldet die AEMET-Vorhersage am Vortag eine Warnung oder 15 Knoten und mehr, stornierst du und bekommst alles zurück.",
      depositName: "Reduzierte Kaution",
      depositDesc: "Du hinterlegst {amount}€ Kaution{standard} am Tag der Ausfahrt.",
      stepTitle: "Wenn das Meer nicht mitspielt",
      stepSubtitle: "Du entscheidest, wie du abgesichert sein willst.",
      withoutLabel: "Ohne Garantie",
      withoutBody: "Sagen wir ab: neuer Termin, Gutschein oder Geld zurück, du wählst. Fahren wir und du nicht: keine Erstattung.",
      withLabel: "Mit Garantie",
      withBody: "Du entscheidest: 15 Knoten oder eine Warnung in der Vorhersage vom Vortag? Stornieren, alles zurück.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Offizielle Küstenwarnung für das Gebiet in deinem Zeitfenster.",
      triggerWindMark: "20 Knoten",
      triggerWind: "Anhaltender Wind oder Böen darüber, oder Entscheidung des Unternehmens aus Sicherheitsgründen.",
      standardSuffix: " statt {std}",
      noneCta: "Ohne Zusatzleistungen fortfahren",
      criteriaShort: "Wir sagen ab bei AEMET-Warnung oder Wind über 20 Knoten. Mit der Garantie kannst du schon bei 15 Knoten in der Vorhersage vom Vortag stornieren.",
      warnTitle: "Ohne Schlechtwetter-Garantie fortfahren?",
      warnBody:
        "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du trotzdem zwischen neuem Termin, Gutschein oder Erstattung. Ist die Ausfahrt aber möglich und du verzichtest wegen der Vorhersage, gibt es keine Erstattung.",
      warnAdd: "Für {price}€ hinzufügen",
      warnContinue: "Ohne Garantie fortfahren",
    },
    confirmTitle: "Buchung bestätigen",
    confirmSubtitle: "Überprüfe die Details. Bestätigung per WhatsApp in weniger als 2 Stunden.",
    summaryClient: "Kunde",
    estimatedTotal: "Geschätzter Gesamtbetrag",
    basePrice: "Grundpreis",
    discountApplied: "Rabatt angewendet",
    priceConfirmedWhatsApp: "Der endgültige Preis wird per WhatsApp bestätigt",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Reserviert",
    timeSlotMaxDurationSuffix: " · nur {n}h verfügbar",
    errors: {
      codeValidation: {
        title: "Code konnte nicht überprüft werden",
        description: "Wir konnten den Rabattcode nicht verifizieren. Bitte versuche es erneut.",
      },
      inquirySave: {
        title: "Anfrage konnte nicht gespeichert werden",
        description: "Deine WhatsApp-Nachricht ist angekommen, aber wir konnten sie intern nicht protokollieren.",
      },
    },
    requestSent: {
      title: "Anfrage per WhatsApp gesendet",
      description: "Schau in WhatsApp, um deine Buchung zu bestätigen.",
    },
    gdprConsent:
      "Ich habe die {privacyPolicy} und die {termsAndConditions} gelesen und akzeptiere sie. Meine Daten werden zur Verwaltung meiner Buchung verarbeitet (DSGVO Art. 6.1.b).",
    gdprPassive:
      "Mit dem Absenden dieser Anfrage akzeptieren Sie unsere {privacyPolicy}, die {termsAndConditions} und die {siteTerms}.",
    errorGeneric: "Ein unerwarteter Fehler ist aufgetreten",
    errorPayment: "Fehler beim Senden der Anfrage",
    backToHome: "Zurück zur Startseite",
    gdprPrivacyLink: "Datenschutzrichtlinie",
    gdprTermsLink: "Allgemeinen Mietbedingungen",
    gdprSiteTermsLink: "Allgemeinen Geschäftsbedingungen",
    stepExperience: "Erlebnis",
    stepPersonalize: "Personalisieren",
    stepPay: "Bestätigung",
    stepCounter: "Schritt {current} von {total}",
    chooseBoatFirst: "Wählen Sie ein Boot, um eine Zeit zu wählen",
    chooseTimeFirst: "Wahlen Sie zuerst Datum und Boot",
    quoteConfirmedTitle: "Fast fertig. Eine Nachricht und wir legen ab.",
    quoteConfirmedNote: "Wir reservieren das Boot, sobald wir Ihre Nachricht gelesen haben.",
    whatsappFlowTitle: "Wir leiten Sie zu WhatsApp weiter, alles ist vorbereitet",
    whatsappFlowBody:
      "Tippen Sie auf Senden und wir antworten, sobald wir Ihre Nachricht lesen. Wir bestätigen die Verfügbarkeit und die Zahlung erfolgt am Tag des Ausflugs.",
    openingWhatsapp: "WhatsApp wird geöffnet…",
    requestViaWhatsapp: "Per WhatsApp anfragen",
    whatsappFooterNote: "Sie müssen nur auf Senden tippen. Unverbindlich bis zur Bestätigung.",
  },
  faq: {
    title: "Häufig Gestellte Fragen",
    subtitle:
      "Finden Sie Antworten auf alle Ihre Fragen zur Bootsvermietung in Blanes, Costa Brava.",
    askQuestion: "Frage Stellen",
    bookNow: "Jetzt Buchen",
    moreQuestions: "Weitere Fragen?",
    pricing: {
      title: "Buchungen und Preise",
      questions: {
        prices: "Was sind die Mietpreise?",
        howToBook: "Wie kann ich eine Buchung vornehmen?",
        payment: "Welche Zahlungsmethoden akzeptieren Sie?",
        cancellation: "Was ist die Stornierungsrichtlinie?",
      },
    },
    licenses: {
      title: "Lizenzen und Anforderungen",
      questions: {
        withoutLicense: "Kann ich ohne Bootsführerschein mieten?",
        withLicense: "Welche Lizenzen akzeptieren Sie für große Boote?",
        minAge: "Was ist das Mindestalter zum Mieten?",
        experience: "Brauche ich vorherige Segelerfahrung?",
      },
    },
    includes: {
      title: "Was ist in der Miete enthalten",
      questions: {
        included: "Was ist im Preis enthalten?",
        fuel: "Muss ich extra Kraftstoff bezahlen?",
        extras: "Welche Extras kann ich hinzufügen?",
        bring: "Was sollte ich mitbringen?",
      },
    },
    navigation: {
      title: "Navigation und Sicherheit",
      questions: {
        zone: "Wo kann ich navigieren?",
        safety: "Welche Sicherheitsmaßnahmen haben Sie?",
        weather: "Was passiert bei schlechtem Wetter?",
        emergency: "Was mache ich in einem Notfall?",
      },
    },
    practical: {
      title: "Praktische Information",
      questions: {
        schedule: "Was sind die verfügbaren Zeiten?",
        arrival: "Wann sollte ich am Hafen ankommen?",
        parking: "Ist Parken verfügbar?",
        luggage: "Kann ich Gepäck am Hafen lassen?",
      },
    },
    season: {
      title: "Saison und Verfügbarkeit",
      questions: {
        when: "Wann ist die Saison geöffnet?",
        availability: "Wie kann ich die Verfügbarkeit prüfen?",
        advance: "Wie weit im Voraus sollte ich buchen?",
      },
    },
  },
  common: {
    loading: "Laden...",
    error: "Fehler",
    success: "Erfolg",
    yes: "Ja",
    no: "Nein",
    close: "Schließen",
    cancel: "Abbrechen",
    confirm: "Bestätigen",
    save: "Speichern",
    edit: "Bearbeiten",
    delete: "Löschen",
    search: "Suchen",
    filter: "Filtern",
    sort: "Sortieren",
    showMore: "Mehr anzeigen",
    showLess: "Weniger anzeigen",
  },
  breadcrumbs: {
    home: "Startseite",
    boats: "Boote",
    fleet: "Flotte",
    locations: "Standorte",
    categories: "Kategorien",
    legal: "Rechtliches",
    faq: "FAQ",
    categoryLicenseFree: "Boote ohne Führerschein",
    categoryLicensed: "Boote mit Führerschein",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Bootsverleih Malgrat de Mar",
    locationSantaSusanna: "Bootsverleih Santa Susanna",
    locationCalella: "Bootsverleih Calella",
    privacyPolicy: "Datenschutz",
    termsConditions: "Geschäftsbedingungen",
    cookiesPolicy: "Cookie-Richtlinie",
    gallery: "Galerie",
    blog: "Blog",
    about: "Über Uns",
    giftCards: "Geschenkkarten",
    routes: "Routen",
    testimonios: "Bewertungen",
  },
  relatedBoats: {
    title: "Das könnte Ihnen auch gefallen",
    viewDetails: "Details anzeigen",
    from: "ab",
  },
  availability: {
    title: "Verfügbarkeit",
    available: "Verfügbar",
    partial: "Teilweise",
    booked: "Gebucht",
    offSeason: "Nebensaison",
    slotsFor: "Zeitfenster für",
    noSlots: "Keine Zeitfenster für dieses Datum verfügbar",
    selectDay: "Wählen Sie einen Tag, um verfügbare Zeitfenster zu sehen",
    book: "Buchen",
  },
  gallery: {
    title: "Fotogalerie",
    subtitle: "Fotos unserer Kunden an der Costa Brava",
    sharePhoto: "Teilen Sie Ihr Foto",
    noPhotos: "Noch keine Fotos.",
    submitTitle: "Teilen Sie Ihr Foto",
    photo: "Foto",
    yourName: "Ihr Name",
    caption: "Beschreibung (optional)",
    boat: "Boot",
    tripDate: "Datum",
    submit: "Foto senden",
    choosePhoto: "Foto auswählen",
    changePhoto: "Foto ändern",
    uploading: "Wird hochgeladen...",
    onlyImages: "Nur Bilder sind erlaubt",
    tooBig: "Das Bild darf höchstens 10 MB groß sein",
    uploadError: "Das Foto konnte nicht hochgeladen werden. Bitte versuchen Sie es erneut.",
    photoRequired: "Wählen Sie zuerst ein Foto aus",
    chooseBoat: "Boot auswählen",
    sending: "Wird gesendet...",
    sent: "Foto gesendet",
    sentText: "Wir prüfen es vor der Veröffentlichung.",
    sendError: "Das Foto konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
  },
  giftCardBanner: {
    title: "Verschenken Sie ein einzigartiges Erlebnis auf dem Meer",
    subtitle: "Geschenkkarten ab 50 €. Das perfekte Geschenk für jeden Anlass.",
    cta: "Geschenkkarte kaufen",
  },
  boatClubPromo: {
    eyebrow: "Eine andere Art, aufs Wasser zu kommen",
    title: "Costa Brava Boat Club",
    subtitle: "Ihr Boot das ganze Jahr, ohne es zu kaufen. Monatlicher Beitrag, begrenzte Plätze pro Boot und Online-Buchung, wann immer Sie segeln möchten.",
    perk1: "Das ganze Jahr segeln",
    perk2: "Begrenzte Plätze pro Boot",
    perk3: "Online buchen über Ihr Dashboard",
    priceFrom: "Ab",
    priceAmount: "200 €",
    pricePer: "pro Monat",
    cta: "Den Club entdecken",
    dismiss: "Jetzt nicht",
  },
  codeValidation: {
    haveCode: "Haben Sie einen Geschenk-, Rabatt-, Freundes- oder Schülercode?",
    phoneMismatch: "Dieser Code ist an eine andere Telefonnummer gebunden: verwenden Sie die Nummer Ihrer Anmeldung",
    notApplicable: "Dieser Code gilt nur für die Boote mit Führerschein",
    dateNotApplicable: "Dieser Code gilt nicht für das gewählte Datum: er gilt für Mieten im Jahr 2027",
    enterCode: "Code eingeben",
    validate: "Prüfen",
    validGiftCard: "Gültige Geschenkkarte",
    validDiscount: "Gültiger Rabattcode",
    invalidCode: "Ungültiger oder abgelaufener Code",
    value: "Wert",
    discount: "Rabatt",
    applied: "Angewendet",
    apply: "Anwenden",
    notFound: "Diesen Code gibt es nicht, Schreibweise prüfen",
    expired: "Dieser Code ist abgelaufen",
    consumed: "Dieser Code wurde bereits eingelöst",
    cancelled: "Dieser Code wurde storniert",
    inactive: "Dieser Code ist noch nicht aktiv",
    serverError: "Wir konnten den Code gerade nicht prüfen: bitte versuche es erneut",
    validReferral: "Gültiger Freundescode",
    referralPerk: "Du bekommst das Premium-Paket gratis (30€). Wir bestätigen es per WhatsApp.",
  },
  giftCards: {
    title: "Geschenkkarten",
    subtitle: "Verschenken Sie ein unvergessliches Erlebnis auf dem Meer an der Costa Brava",
    selectAmount: "Betrag wählen",
    customAmount: "Individueller Betrag",
    details: "Ihre Daten",
    yourName: "Ihr Name",
    yourEmail: "Ihre E-Mail",
    yourNameRequired: "Ihr Name ist erforderlich",
    yourEmailRequired: "Ihre E-Mail ist erforderlich",
    recipientInfo: "Empfängerdaten",
    recipientName: "Name des Empfängers",
    recipientEmail: "E-Mail des Empfängers",
    recipientNameRequired: "Der Name des Empfängers ist erforderlich",
    recipientEmailRequired: "Die E-Mail des Empfängers ist erforderlich",
    message: "Persönliche Nachricht (optional)",
    messagePlaceholder: "Schreiben Sie eine Nachricht für den Empfänger...",
    total: "Gesamt",
    validOneYear: "1 Jahr gültig",
    allBoats: "Einlösbar für alle Boote",
    buy: "Gutschein anfragen",
    processing: "Anfrage wird gesendet...",
    purchaseSuccess: "Anfrage erhalten",
    purchaseSuccessDesc:
      "Wir schreiben dir per E-Mail mit den Schritten zum Abschluss der Zahlung. Sobald sie bestätigt ist, senden wir den Gutschein an den Empfänger. Keine Online-Zahlung.",
    code: "Kartencode",
    forRecipient: "Für",
    backHome: "Zurück zur Startseite",
    buyAnother: "Noch einen anfragen",
    whyTitle: "Warum ein Bootserlebnis verschenken?",
    whyP1:
      "Ein originelles Geschenk, das man nicht vergisst. Durch die Buchten der Costa Brava fahren, versteckte Strände entdecken und das Mittelmeer genießen: ein einzigartiges Erlebnis, das jedes materielle Geschenk übertrifft.",
    whyP2:
      "Unsere Geschenkkarten gelten für jedes unserer {count} Boote: die führerscheinpflichtigen Motorboote und die private Tour mit Skipper. Der Beschenkte wählt das Boot, das Datum und die Dauer nach Wunsch, während der gesamten Saison (April bis Oktober).",
    whyP3:
      "Perfekt für Geburtstage, Jahrestage, Junggesellen- und Junggesellinnenabschiede oder einfach, um jemand Besonderen zu überraschen. Das Meer ist immer das beste Geschenk.",
    viewFleet: "Flotte ansehen",
    ctaTitle: "Das Meer ist immer das beste Geschenk",
    faqTitle: "Häufige Fragen zu Geschenkkarten",
    faqItems: [
      {
        question: "Wie lange ist die Geschenkkarte gültig?",
        answer:
          "Die Geschenkkarte ist ab dem Kaufdatum 1 Jahr lang gültig. Sie kann jederzeit während der Schifffahrtssaison (April bis Oktober) eingelöst werden.",
      },
      {
        question: "Kann der Beschenkte das Boot auswählen?",
        answer:
          "Ja, der Beschenkte kann jedes Boot unserer Flotte wählen, vorbehaltlich der Verfügbarkeit. Reicht der Wert der Karte nicht für den Gesamtpreis, kann er die Differenz bezahlen.",
      },
      {
        question: "Wie wird die Geschenkkarte eingelöst?",
        answer:
          "Der Beschenkte erhält per E-Mail einen einmaligen Code. Zum Einlösen genügt es, uns per WhatsApp unter +34 611 500 372 oder per E-Mail zu kontaktieren und den Code sowie das gewünschte Datum anzugeben.",
      },
    ],
    ctaSubtitle:
      "Überrasche jemand Besonderen mit einem unvergesslichen Erlebnis in den Buchten der Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "Dieses Boot wird nicht mehr vermietet",
    retiredBody: "Seit dem 1. Oktober 2026 schreibt das Gesetz für die Miete jedes Motorboots einen Bootsführerschein vor, und dieses Boot gehörte zu unserer führerscheinfreien Flotte. Mit dem Einsteigerschein fahren Sie unsere Motorboote, und wenn Sie lieber nicht selbst steuern, fahren Sie mit Skipper.",
    retiredCta: "Verfügbare Flotte ansehen",
    notFound: "Boot nicht gefunden",
    loadError:
      "Das Boot konnte nicht geladen werden. Warte einen Moment und versuche es erneut.",
    backToFleet: "Zurück zur Flotte",
    description: "Beschreibung",
    fuelIncluded: "Kraftstoff inbegriffen!",
    whatsappPrefill:
      "Hallo, ich interessiere mich für die {boatName}. Könnten Sie mir mehr Informationen geben?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Niedrig",
    seasonMid: "Mittel",
    seasonHigh: "Hoch",
    priceIncludes: "Im Preis enthalten:",
    pricesForDay: "Preise für {day}",
    backToSeasonPrices: "Saisonpreise ansehen",
    specialRateIncrease: "Sondertarif",
    specialRateDiscount: "Rabatt angewendet",
    loadingPrices: "Preise werden geladen…",
    noPricesForDate: "Für dieses Datum ist kein Tarif konfiguriert",
    occupiedHoursForDay: "Von {ranges} bereits reserviert",
    checkAvailability: "Wählen Sie ein Datum und Sie sehen die Preise",
    selectDateTitle: "Ihr Tag, Ihr Preis",
    selectDateBody: "Wählen Sie den Tag und wir zeigen die freien Termine und den echten Preis.",
    heroChipsLabel: "Vertrauen und Garantien",
    heroChipReviews: "{rating} · {count} Google-Bewertungen",
    heroChipFuelInsurance: "Treibstoff und Versicherung inklusive",
    heroChipInsurance: "Versicherung inklusive",
    heroChipWeather: "Sagen wir ab: neuer Termin oder Geld zurück",
    recommendedBadge: "Empfohlen",
    viewsToday: "Aufrufe dieses Boots heute",
    viewCustomerGallery: "Kundenfotogalerie ansehen",
    fuelIncludedShort: "Kraftstoff inklusive",
    fuelNotIncludedNote: "Kraftstoff nicht inbegriffen (nach Verbrauch)",
    mainFeatures: "Hauptmerkmale",
    noFeatures: "Keine Merkmale verfügbar",
    technicalSpecs: "Technische Spezifikationen",
    specModel: "Modell:",
    specLength: "Länge:",
    specBeam: "Breite:",
    specEngine: "Motor:",
    specFuel: "Kraftstoff:",
    specCapacity: "Kapazität:",
    specDeposit: "Kaution:",
    equipmentIncluded: "Ausstattung Inbegriffen",
    noEquipment: "Keine Ausstattung verfügbar",
    licenseFreeAdvantages: "Vorteile von Booten ohne Führerschein",
    totalAccessibility: "Volle Zugänglichkeit",
    noLicenseNeeded: "Kein Führerschein oder Qualifikation erforderlich",
    quickLearning: "Schnelles Lernen (15 Minuten)",
    lowerCost: "Geringere Mietkosten",
    perfectBeginners: "Perfekt für Anfänger",
    guaranteedFun: "Garantierter Spaß",
    accessCoves: "Zugang zu Buchten und Stränden vom Meer aus",
    idealFamilies: "Ideal für Familien mit Kindern",
    safeCoastalNavigation: "Sichere Küstennavigationszone",
    immediateAvailability: "Sofortige Verfügbarkeit",
    availableExtras: "Verfügbare Extras",
    extrasNote:
      "Sie können diese Extras bei der Online-Buchung oder direkt im Hafen vor der Abfahrt hinzufügen.",
    importantInfo: "Wichtige Informationen",
    essentialDoc: "Erforderlich: Gültigen Personalausweis oder Reisepass mitbringen",
    essentialDocLicense: " und originalen Bootsführerschein",
    licenseRequired: "Bootsführerschein erforderlich",
    noLicenseRequired: "Kein Bootsführerschein erforderlich",
    idealForGroups: "Ideal für Familien und Gruppen bis zu {capacity} Personen",
    perfectExplore: "Perfekt um die Buchten der Costa Brava zu erkunden",
    fuelInsuranceIncluded: "Kraftstoff, Versicherung und Sicherheitsausrüstung inbegriffen",
    fuelNotIncluded:
      "Kraftstoff NICHT inbegriffen, Versicherung und Sicherheitsausrüstung inbegriffen",
    conditions: "Bedingungen:",
    rentalConditions: "die allgemeinen Mietbedingungen",
    beforeBooking: "vor der Buchung.",
    whatToBringTitle: "Was Sie zum Bootverleih an der Costa Brava mitbringen sollten",
    whatToBringItems: [
      "Wasserfeste Sonnencreme (LSF 50+ empfohlen)",
      "Sonnenbrille mit Halteband",
      "Bequeme Kleidung und rutschfeste Schuhe (weiße Sohle)",
      "Handtuch und Badesachen",
      "Wasser und leichte Snacks für die Fahrt",
      "Kappe oder Hut als Sonnenschutz",
    ],
    whatToBringTip:
      "Kommen Sie 15 Minuten vor Abfahrt im Hafen von Blanes für das Sicherheitsbriefing.",
    imageAria: "Bild",
    ssrPricesTitle: "Preise nach Saison",
    ssrPricesIntro: "Preise in Euro je nach Mietdauer, inklusive MwSt.",
    ssrMaxDuration: "Maximale Mietdauer: {hours} Stunden.",
    ssrInsurance: "Versicherung: Jedes Boot ist mit der gesetzlich vorgeschriebenen Haftpflichtversicherung (RD 607/1999) versichert, erweitert um eine freiwillige Haftpflicht für Schäden an Dritten, sowie mit einer Unfalldeckung für die Insassen gemäß der Police des jeweiligen Boots. Die Unfalldeckung gilt für die zugelassene Personenzahl: Wird sie überschritten, ist die gesamte Ausfahrt nicht versichert.",
    ssrBookingNote: "Buchung auf Anfrage: Wir bestätigen die Verfügbarkeit per WhatsApp, und die Zahlung erfolgt persönlich im Hafen von Blanes, ohne Online-Zahlung.",
  },
  wizard: {
    stepBoat: "Boot",
    stepTrip: "Ausflug",
    stepExtras: "Extras",
    stepYourData: "Ihre Daten",
    stepConfirm: "Bestätigen",
    estimatedTime: "~2 Min",
    chooseYourBoat: "Welches Boot passt zu dir?",
    haveNauticalLicense: "Haben Sie einen Bootsführerschein?",
    withoutLicense: "Ich habe keinen",
    withLicense: "Ja, ich habe einen",
    selectABoat: "Wählen Sie ein Boot",
    selectDate: "Datum wählen",
    yourTrip: "Dein Ausflug",
    howLongHowMany: "Wie lange möchtest du genießen?",
    duration: "Dauer",
    departureTime: "Abfahrtszeit",
    selectTime: "Zeit wählen",
    numberOfPeople: "Anzahl der Personen",
    maxCapacityError: "Dieses Boot hat eine maximale Kapazität von {max} Personen",
    yourData: "Ihre Daten",
    confirmViaWhatsApp: "Bestätigung per WhatsApp in weniger als 2 Stunden",
    firstName: "Vorname",
    lastName: "Nachname",
    fullName: "Vollständiger Name",
    phone: "Telefon",
    searchCountry: "Land suchen...",
    email: "E-Mail",
    emailHelper: "Wir senden dir hier die Zusammenfassung, wenn du sie eingibst",
    date: "Datum",
    durationMinPeakSeason: "Min. {duration} im August (Hochsaison)",
    durationMinWeekend: "Min. {duration} am Wochenende",
    mostPopular: "Am beliebtesten",
    suggestedDate: "Nächster verfügbarer Samstag",
    missingFieldsTitle: "Bitte prüfe die markierten Felder",
    missingFieldsDesc: "Einige Angaben fehlen. Schau dir die rot markierten Felder an.",
  },
  bookingWizard: {
    steps: {
      whenWho: "Wann legst du ab?",
      whenWhoShort: "Wann?",
      yourBoat: "Dein Boot",
      departureDuration: "Uhrzeit",
      upgradeYourDay: "Extras",
      coverages: "Garantien",
      yourDetails: "Bestätigen",
    },
    hints: {
      pricesNextStep: "Im nächsten Schritt sehen Sie die aktuellen Preise für Ihr Datum.",
      boatNotAvailableForDate: "Keine Verfügbarkeit für {date}. Probieren Sie einen anderen Tag oder ein anderes Boot.",
      capacityExceeded: "Dieses Boot bietet Platz für maximal {max} Personen. Wechseln Sie das Boot oder verkleinern Sie die Gruppe.",
      noOnlinePayment: "Keine Online-Zahlung: wir bestätigen per WhatsApp",
      submitReassurance: "Wir antworten innerhalb von 2 Stunden. Keine Online-Zahlung, unverbindlich.",
    },
    boatStatus: {
      partial: "Nur noch wenige Stunden frei",
      booked: "An diesem Tag ausgebucht",
      changeDate: "Datum ändern",
      seeOtherBoat: "Anderes Boot ansehen",
    },
    multiBoat: {
      title: "Ihre Boote",
      subtitle: "Für {n} Personen benötigen wir 2 Boote",
      recommended: "Empfohlen",
      combinedCapacity: "{n} Personen insgesamt",
      noCombinations: "Keine verfügbaren Kombinationen für diese Gruppe.",
      chooseManually: "Boote manuell auswählen",
    },
    fuel: {
      included: "Kraftstoff inklusive",
      notIncluded: "Kraftstoff nicht inklusive",
    },
    restoreBanner: {
      message: "Wir machen da weiter, wo du aufgehört hast",
      startOver: "Neu starten",
    },
    exitIntent: {
      title: "Deine Buchung ist noch da",
      description: "Sollen wir sie per WhatsApp bestätigen?",
      cta: "Auf WhatsApp chatten",
      whatsappMessage: "Hallo, ich wollte gerade ein Boot in Blanes buchen. Können Sie mir helfen, die Verfügbarkeit zu bestätigen?",
    },
    boatReq: {
      captained: "Mit Skipper, ohne Bootsschein",
      licensed: "Mit Navigationsschein",
    },
    licenseVerifier: {
      title: "Prüfe deinen Bootsführerschein",
      subtitle: "30 Sekunden, um zu prüfen, ob dein Schein zur Bootsmiete in Spanien berechtigt.",
      panelEyebrow: "Prüfe deinen Schein · 30 Sek.",
      compactCta: "Prüfe deinen Schein in 30 Sek.",
      panelHelper: "Prüfe, ob dein Schein zur Miete in Spanien berechtigt.",
      discoverCta: "Gilt dein Bootsführerschein? Prüfe es in 1 Minute",
      countryLabel: "Land, das deinen Schein ausgestellt hat",
      countryPlaceholder: "Land auswählen",
      countrySearchPlaceholder: "Land suchen...",
      countryNotFound: "Keine Länder gefunden.",
      licenseTypeLabel: "Scheintyp",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Nationaler Bootsführerschein",
        icc_only: "Ich habe nur das ICC (International Certificate of Competence)",
        other: "Andere",
      },
      hasIccLabel: "Hast du ein ICC (International Certificate of Competence)?",
      hasIccYes: "Ja",
      hasIccNo: "Nein",
      verify: "Prüfen",
      skip: "Später prüfen",
      change: "Ändern",
      result: {
        valid: "Dein Schein ist in Spanien gültig",
        probablyValid: "Wahrscheinlich gültig",
        needsIcc: "Du brauchst ein ICC",
        notRecognized: "Dein Schein wird nicht direkt anerkannt",
        insufficient: "Dein Schein erreicht das Mindestniveau nicht",
        inlandOnly: "Dein Schein gilt nur für Binnengewässer",
      },
      resultDesc: {
        valid: "Dein nationaler Schein gilt in Spanien mit den Befugnissen, die er dir in deinem Heimatland gibt.",
        probablyValid: "Bring das Original-ICC am Miettag mit. Wir prüfen es vor dem Auslaufen.",
        needsIcc: "Dein Land stellt das ICC aus. Beantrage es bei deinem Wassersportverband vor der Reise.",
        notRecognized: "Dein nationaler Schein wird in Spanien nicht direkt anerkannt. Schreib uns auf WhatsApp und wir prüfen die Optionen.",
        insufficient: "Dein Schein liegt unterhalb der spanischen Licencia de Navegación (LN), dem Minimum für unsere Flotte mit Führerschein. Überlege, die LN oder einen höheren Schein zu erwerben.",
        inlandOnly: "Dein Schein berechtigt zu Flüssen und Seen, nicht zur Seefahrt, und gilt daher nicht für unsere Boote. Mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) kannst du sie steuern, oder du fährst mit Skipper auf der privaten Tour.",
      },
      pill: {
        valid: "Gültig",
        probablyValid: "Wahrscheinlich gültig",
        needsIcc: "ICC erforderlich",
        notRecognized: "Nicht anerkannt",
        insufficient: "Unzureichend",
        inlandOnly: "Nur Binnengewässer",
        unknown: "Nicht geprüft",
      },
      equivalentTo: "Entspricht {level} im spanischen System",
      meetsFleet: "Gültig für unsere lizenzpflichtige Flotte.",
      insufficientForFleet: "Unzureichend für unsere Flotte. Du brauchst PER oder höher.",
      ctaContinue: "Weiter",
      ctaContinueAnyway: "Trotzdem weiter",
      ctaSwitchToUnlicensed: "Führerscheinfreie Boote ansehen",
      ctaWhatsApp: "Per WhatsApp kontaktieren",
      whatsappTemplate: "Hallo, ich habe einen Bootsführerschein aus {country} und möchte bestätigen, ob er zur Miete reicht.",
      offlineHint: "Du bist offline. WhatsApp öffnet sich trotzdem und sendet die Nachricht, sobald du wieder online bist.",
      disclaimer: "Orientierende Information nach Königlichem Dekret 875/2014. Die endgültige Genehmigung liegt bei der Hafenmeisterei.",
      disclaimerLink: "Vorschrift ansehen",
    },
    slotConflict: {
      title: "{time} ist nicht mehr verfügbar",
      subtitle: "Wir schlagen diese Zeiten in der Nähe vor:",
      noAlternatives: "Keine freien Zeiten mehr an diesem Tag. Wähle ein anderes Datum oder schreib uns per WhatsApp.",
      changeDate: "Datum ändern",
      checking: "Verfügbarkeit wird geprüft…",
      toastTitle: "Wähle eine Alternative",
      toastDesc: "Deine bevorzugte Uhrzeit ist nicht mehr verfügbar.",
    },
  },
  validation: {
    required: "Hier fehlt etwas",
    invalidEmail: "Prüfe die E-Mail: @ oder .com fehlt",
    invalidPhone: "Nur Zahlen, ohne Leerzeichen oder Bindestriche",
    futureDate: "Wählen Sie ein zukünftiges Datum",
    minPeople: "Mindestens 1 Person",
    addName: "Trag deinen Namen ein",
    addPhone: "Trag deine Telefonnummer ein",
    pickDate: "Wähle ein Datum",
    pickTime: "Wähle eine Uhrzeit",
    pickDuration: "Wie lange möchtest du fahren?",
    pickBoat: "Wähle ein Boot",
    addPeople: "Wie viele seid ihr?",
  },
  reviews: {
    googleReviews: "bei Google",
    opinions: "Bewertungen",
    title: "Tausende Familien haben es schon erlebt",
    subtitle: "Echte Erfahrungen von Kunden, die jeden Sommer wiederkommen",
    viewAll: "Alle Bewertungen anzeigen",
    boatReviewsTitle: "Kundenbewertungen",
    reviewCount: "Bewertungen",
  },
  destinations: {
    fromBlanes: "Ziele ab Blanes",
    fromBlanesSub:
      "Entdecken Sie die spektakulärsten Orte der Costa Brava von unserem Heimathafen in Blanes",
    boatTypes: "Bootstypen",
    boatTypesSub:
      "Wählen Sie den Bootstyp, der am besten zu Ihren Erfahrungen und Bedürfnissen passt",
    viewDetails: "Details Anzeigen",
    viewBoats: "Boote Anzeigen",
    tossaName: "Besuch in Tossa de Mar",
    tossaDesc:
      "Mittelalterliches Dorf, umgeben von Mauern. Das schönste historische Juwel der Costa Brava.",
    tossaDuration: "1h Bootsfahrt",
    tossaH1: "Vila Vella",
    tossaH2: "Mittelalterliche Geschichte",
    tossaH3: "Kristallklares Wasser",
    licenseFree: "Boote Ohne Führerschein",
    licenseFreeDesc:
      "Boote bis 15 PS, die keinen Bootsführerschein benötigen. Perfekt für Anfänger und Familien.",
    licenseFreeFeat1: "Bis zu 15 PS",
    licenseFreeFeat2: "4-5 Personen",
    licenseFreeFeat3: "Einfache Handhabung",
  },
  homepageLocations: {
    sectionTitle: "Bootsvermietung an der Costa Brava",
    sectionSubtitle: "Segeln Sie vom Hafen Blanes zu den besten Zielen an der Küste",
    sailTo: "Ziele per Boot",
    nearbyTowns: "Nahegelegene Orte",
    blanes: "Boot mieten Blanes",
    blanesDesc: "Heimathafen: alle Boote starten hier",
    costaBrava: "Boot mieten Costa Brava",
    costaBravaDesc: "Entdecken Sie die besten Buchten der Costa Brava",
    lloret: "Boot mieten Lloret de Mar",
    lloretDesc: "25 Min. Fahrt: Strände und versteckte Buchten",
    tossa: "Boot mieten Tossa de Mar",
    tossaDesc: "30-45 Min. Fahrt mit Führerschein: mittelalterliches Städtchen",
    malgrat: "Boote nahe Malgrat de Mar",
    malgratDesc: "10 Min. Fahrt zum Hafen Blanes",
    santaSusanna: "Boote nahe Santa Susanna",
    santaSusannaDesc: "15 Min. Fahrt zum Hafen Blanes",
    calella: "Boote nahe Calella",
    calellaDesc: "20 Min. Fahrt zum Hafen Blanes",
    pineda: "Boote nahe Pineda de Mar",
    pinedaDesc: "18 Min. Fahrt: direkte Zugverbindung",
    palafolls: "Boote nahe Palafolls",
    palafollsDesc: "12 Min. Fahrt: ideal von den Campingplätzen",
    tordera: "Boote nahe Tordera",
    torderaDesc: "15 Min. Fahrt: Tor zur Costa Brava",
    barcelona: "Boot mieten nahe Barcelona",
    barcelonaDesc: "1 Std. Fahrt: die nächste Costa Brava",
  },
  categoryLicenseFree: {
    synonymsTitle: "Motorboot, Barke oder Wasserfahrzeug? Dasselbe",
    synonymsBody: "Egal wie du suchst: Motorboot mieten an der Costa Brava, Wasserfahrzeug ohne Schein leihen oder eine Barke in Blanes mieten. Unsere 4 führerscheinfreien Boote sind Freizeit-Motorboote bis 5 Meter und 15 PS, die jeder Erwachsene ohne Bootsführerschein fahren darf. Gleiches Boot, gleicher Preis ab 85€/Std. inkl. Kraftstoff, wie auch immer du es nennst.",
    heroTitle: "Boote Ohne Führerschein in Blanes",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Boote ohne Führerschein in Blanes: seit dem 1. Oktober 2026 vermieten wir sie nicht mehr",
    postEraHeroDescription: "Seit dem 1. Oktober 2026 schreibt das Gesetz für die Miete jedes Motorboots einen Bootsführerschein vor, deshalb haben wir unsere kleinen führerscheinfreien Boote aus der Vermietung genommen. Mit dem Titulín, an 1 Tag ohne Prüfung erhältlich, fahren Sie unsere Motorboote; und wer nicht selbst steuern möchte, fährt mit Skipper.",
    postEraBadge: "Titulín oder Skipper",
    postEraCtaButton: "Motorboote mit Titulín ansehen",
    postEraNoticeTitle: "Was sich am 1. Oktober 2026 ändert",
    postEraNoticeBody: "Bis zum 30. September 2026 haben wir kleine Boote ganz ohne Schein vermietet. Seit dem 1. Oktober verlangt das Gesetz vom Mieter mindestens die Licencia de Navegación, und diese Boote werden nicht mehr vermietet. Damit steuern Sie jedes Boot bis 6 Meter innerhalb von 2 Seemeilen vor der Küste, auch unsere drei führerscheinpflichtigen Motorboote. Ohne Schein bleibt die private Tour mit Skipper.",
    postEraNoticeLink: "Was der Titulín ist und welche Boote er erlaubt",
    postEraFaqCarnetAnswer: "Ja. Seit dem 1. Oktober 2026 (Königliches Dekret 1188/2025) braucht man zum Mieten jedes Motorboots einen Bootsführerschein, deshalb vermieten wir keine führerscheinfreien Boote mehr. Das Minimum ist die Licencia de Navegación (Titulín): ein Tageskurs mit 2 Stunden Theorie und 4 Stunden Praxis, ohne Prüfung, unbefristet, ausgestellt von zugelassenen Bootsschulen. Damit fahren Sie unsere drei führerscheinpflichtigen Motorboote. Ohne Schein können Sie bei der privaten Tour mit Skipper mitfahren.",
    heroDescription:
      "4 führerscheinfreie Boote ab 85€/h im Hafen Blanes, Kraftstoff inklusive. Bis zu 5 Personen, ohne Führerschein oder Bootsschein, ohne Vorerfahrung. 15-minütige Sicherheitseinweisung und los geht's zu den Buchten der Costa Brava: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina und Sa Boadella bis zum Strand von Fenals (Lloret de Mar).",
    badgeNoLicense: "Kein Führerschein Erforderlich",
    badgePower: "Bis 15 PS",
    badgeCapacity: "4-7 Personen",
    whatAreTitle: "Was sind Boote Ohne Führerschein?",
    freeNavigation: "Freie Navigation",
    freeNavigationDesc:
      "Boote ohne Führerschein sind Wasserfahrzeuge mit einer Leistung von bis zu 15 PS (11 kW), die ohne offiziellen Bootsführerschein gefahren werden dürfen. Perfekt für alle, die das Meer ohne Komplikationen genießen möchten.",
    easyToHandle: "Einfach zu Steuern",
    easyToHandleDesc:
      "Diese Boote sind intuitiv und sicher konzipiert. Mit einfachen Bedienelementen und garantierter Stabilität kann jeder in wenigen Minuten lernen, sie zu steuern.",
    safeLimits: "Sichere Grenzen",
    safeLimitsDesc:
      "Gesetzlich ist die Fahrt auf 2 Seemeilen von der Küste und in geschützten Gewässern beschränkt. Das garantiert, dass Sie sich stets in einer sicheren Zone befinden und leicht zum Hafen zurückkehren können.",
    completeEquipment: "Komplette Ausstattung",
    completeEquipmentDesc:
      "Alle unsere Boote beinhalten die vorgeschriebene Sicherheitsausrüstung, Rettungswesten, Feuerlöscher und Extras wie Kühlbox, Sonnendach, Schnorchelausrüstung und Funkgerät.",
    fleetTitle: "Unsere Flotte Ohne Führerschein",
    advantagesTitle: "Vorteile von Booten Ohne Führerschein",
    totalAccessibility: "Totale Zugänglichkeit",
    noLicenseNeeded: "Kein Führerschein oder Qualifikation nötig",
    quickLearning: "Schnelles Erlernen (15 Minuten)",
    lowerCost: "Geringere Mietkosten",
    perfectBeginners: "Perfekt für Anfänger",
    guaranteedFun: "Garantierter Spaß",
    accessCoves: "Zugang zu Buchten und Stränden vom Meer aus",
    idealFamilies: "Ideal für Familien mit Kindern",
    safeCoastalNavigation: "Navigation in sicherer Küstenzone",
    immediateAvailability: "Sofortige Verfügbarkeit",
    safetyTitle: "Sicherheit und Anforderungen",
    minRequirements: "Mindestanforderungen",
    minAge: "Mindestalter: 18 Jahre (Fahrer)",
    validId: "Gültiger Personalausweis",
    deposit: "Kaution: 200 € (wird erstattet)",
    safetyBriefing: "Sicherheitseinweisung (15 Min.)",
    safetyIncluded: "Sicherheit Inklusive",
    lifeJackets: "Rettungswesten für alle",
    fireExtinguisher: "Feuerlöscher und Notfallausrüstung",
    vhfRadio: "VHF-Funkgerät zur Kommunikation",
    civilLiability: "Haftpflichtversicherung",
    ctaTitle: "Bereit für Ihr Erstes Abenteuer Ohne Führerschein?",
    ctaDescription:
      "Mieten Sie ein Boot ohne Führerschein und entdecken Sie die Freiheit, an der Costa Brava ohne Komplikationen zu fahren. Ideal für Anfänger und Familien!",
    ctaButton: "Boot Ohne Führerschein Buchen",
    regulationTitle: "Vorschriften für das Fahren ohne Bootsführerschein in Spanien",
    regulationIntro:
      "In Spanien regelt das Königliche Dekret 875/2014 die nautischen Qualifikationen und legt fest, dass Boote mit Motoren bis zu 11,26 kW (15 PS) ohne jeglichen Bootsführerschein oder Qualifikation gefahren werden dürfen. Diese Regelung ermöglicht es jeder Person ab 18 Jahren, ein Boot ohne Führerschein völlig legal zu mieten und zu fahren.",
    regulationRequirements:
      "Die Anforderungen sind einfach: mindestens 18 Jahre alt sein, ein Sicherheitsbriefing vor der Abfahrt erhalten (bei uns immer inklusive), Schwimmwesten für alle Passagiere mitführen und die festgelegten Navigationsgrenzen einhalten. Keine Vorkenntnisse oder spezielle Ausbildung erforderlich.",
    regulationAllowed:
      "Mit einem Boot ohne Führerschein können Sie frei entlang der Küste von Blanes fahren, in Buchten und an Stränden ankern, schnorcheln, auf dem Meer sonnenbaden und die Klippen der Costa Brava erkunden. All dies innerhalb eines Radius von 2 Seemeilen von der Küste und bei günstigen Wetterbedingungen.",
    regulationNotAllowed:
      "Boote ohne Führerschein dürfen nicht nachts fahren, sich nicht weiter als 2 Seemeilen von der Küste entfernen und nicht mehr Passagiere befördern, als in den technischen Spezifikationen des Bootes angegeben. Diese Einschränkungen dienen der Sicherheit aller Bootsfahrer.",
    regulationFuelIncluded:
      "Bei unseren Booten ohne Führerschein ist der Treibstoff im Mietpreis inbegriffen. Sie müssen sich keine Sorgen um das Tanken oder zusätzliche Treibstoffkosten machen. Der angezeigte Preis ist der Endpreis.",
    comparisonTitle: "Detaillierter Vergleich Unserer Boote ohne Führerschein",
    comparisonIntro:
      "Wir haben 4 Boote ohne Führerschein im Hafen von Blanes, jedes mit eigenem Charakter. Schau in die Tabelle, um das Boot zu finden, das am besten zu deinen Plänen passt.",
    comparisonBoatName: "Boot",
    comparisonCapacity: "Kapazitat",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideal fur",
    comparisonPriceLow: "Preis 2h (Nebensaison)",
    comparisonPriceHigh: "Preis 2h (Hochsaison)",
    comparisonSolar450: "Sonnenbaden mit grossem Sonnendeck",
    comparisonRemus450: "Familien und Paare (am beliebtesten)",
    comparisonAstec400: "Paare, bester Preis pro Person",
    comparisonAstec480: "Premium-Erlebnis mit Bluetooth",
    testimonialsTitle: "Was Unsere Kunden Sagen",
    testimonial1Name: "Familie Garcia, Madrid",
    testimonial1Text:
      "Wir haben die Remus 450 für einen Tag mit den Kindern gemietet. Man zeigte uns in 10 Minuten, wie man sie bedient, und wir ankerten in einer wunderschönen Bucht zum Schnorcheln. Die Kleinen hörten nicht auf, ins Wasser zu springen. Wir kommen bestimmt wieder.",
    testimonial1Context: "Familie mit 2 Kindern, 4-stundige Miete im Juli",
    testimonial2Name: "Laura und Marc, Barcelona",
    testimonial2Text:
      "Wir fuhren bei Sonnenuntergang mit der Solar 450 raus und es war ein unvergessliches Erlebnis. Die Costa Brava in goldenen Tonen vom Meer aus zu sehen, kein Motorenlarm, vor den Klippen geankert... Romantisch und sehr einfach zu bedienen.",
    testimonial2Context: "Paar, 2-stundige Sonnenuntergangsmiete im September",
    testimonial3Name: "Javiers Gruppe, Saragossa",
    testimonial3Text:
      "Wir waren 4 Freunde und nahmen die Astec 480 mit Bluetooth. Wir erkundeten mehrere Buchten von Blanes nach Suden, spielten Musik und hielten an, um im kristallklaren Wasser zu schwimmen. Bester Plan des Sommers, ohne Zweifel.",
    testimonial3Context: "Gruppe von 4 Freunden, 6-stundige Miete im August",
    testimonial4Name: "Sarah, London",
    testimonial4Text:
      "Ich war nervos, weil ich noch nie ein Boot gefahren hatte, aber das Team von Costa Brava Rent a Boat erklarte mir alles geduldig. Innerhalb von 15 Minuten fuhr ich alleine. Das Gefuhl von Freiheit auf dem Mittelmeer ist unvergleichlich.",
    testimonial4Context: "Touristin, erstes Mal auf einem Boot, 3-stundige Miete im Juni",
    faqSpeedQuestion: "Wie schnell fahren Boote ohne Führerschein?",
    faqSpeedAnswer:
      "Boote ohne Führerschein mit einem 15-PS-Motor erreichen eine Höchstgeschwindigkeit von etwa 12-15 Knoten (ca. 22-28 km/h). Das ist eine komfortable und sichere Geschwindigkeit für Küstenfahrten, Ankern in Buchten und Genuss der Landschaft in entspanntem Tempo.",
    faqChildrenQuestion: "Kann ich Kinder auf ein Boot ohne Führerschein mitnehmen?",
    faqChildrenAnswer:
      "Ja, Kinder jeden Alters sind an Bord willkommen. Der Fahrer muss mindestens 18 Jahre alt sein, aber Passagiere können jeden Alters sein. Alle unsere Boote sind mit Schwimmwesten in allen Größen ausgestattet, einschließlich Kindergrößen. Viele Familien wählen unsere Boote ohne Führerschein gerade wegen ihrer Stabilität und Sicherheit.",
    faqDistanceQuestion: "Wie weit kann ich ohne Führerschein von Blanes aus fahren?",
    faqDistanceAnswer:
      "Die Vorschriften erlauben das Fahren bis zu 2 Seemeilen (3,7 km) von der Küste. Vom Hafen Blanes aus können Sie zahlreiche Buchten nordwärts (Richtung Lloret de Mar) und südwärts (Richtung Malgrat de Mar) erkunden. In 2-3 Stunden können Sie mehrere Buchten besuchen, zum Schnorcheln ankern und gemütlich zum Hafen zurückkehren.",
    faqCarnetQuestion: "Brauche ich einen Bootsführerschein zum Mieten?",
    faqCarnetAnswer:
      "Nein, du brauchst keinerlei Führerschein oder nautisches Zeugnis für unsere führerscheinfreien Boote bis 15 PS. Du musst nur 18 Jahre alt sein, einen gültigen Ausweis dabei haben und an unserer 15-minütigen Sicherheitseinweisung vor dem Auslaufen teilnehmen. Kein Kurs, keine Prüfung, keine vorherigen Formalitäten. Viele Kunden suchen uns als \"Bootsverleih ohne Führerschein\" oder \"ohne Schein\": es ist das gleiche Produkt.",
    faqExperienceQuestion: "Und wenn ich noch nie ein Boot gefahren bin?",
    faqExperienceAnswer:
      "Das ist der häufigste Fall unter unseren Kunden. Führerscheinfreie Boote sind genau für Personen ohne Vorerfahrung gemacht: intuitive Bedienung, schwacher Motor (15 PS), Fahrt bei 5 Knoten (Schiebegeschwindigkeit) und geschütztes Küstengebiet. In der 15-minütigen Einweisung zeigen wir Ihnen, wie Sie im Hafen manövrieren, ankern, das UKW-Funkgerät nutzen und zur Anlegestelle zurückkehren. Bisher hat noch kein Kunde nach der Einweisung Probleme mit dem Boot gehabt.",
    faqGroupSizeQuestion: "Wie viele Personen passen in ein führerscheinfreies Boot?",
    faqGroupSizeAnswer:
      "Unsere 4 führerscheinfreien Boote bieten Platz für 4 bis 5 Personen (Erwachsene und Kinder zählen gleich). Die Remus 450 ist ideal für Paare oder kleine Familien, und Solar 450, Remus 450 II und Astec 480 nehmen bis zu 5 Personen auf. Wenn du 6 oder 7 Plätze brauchst, schau dir die Boote mit Führerschein an (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) oder unseren Privaten Ausflug mit Skipper. Der Preis ist pro Boot, nicht pro Person, je mehr Personen, desto günstiger pro Kopf.",
    faqWhichBoatQuestion: "Welches Boot darf ich ohne Führerschein fahren?",
    faqWhichBoatAnswer:
      "In Spanien darfst du ohne jede Qualifikation ein Boot von bis zu 5 Metern Länge mit einem Motor von bis zu 15 PS (11 kW) führen, gemäß dem Königlichen Dekret 875/2014. Unsere 4 führerscheinfreien Boote (Solar 450, Remus 450, Remus 450 II und Astec 480) halten dieses Limit ein: bis zu 5 Personen, Kraftstoff inklusive und ohne Führerschein. Du musst nur über 18 sein und vor dem Ablegen das 15-minütige Briefing absolvieren.",
    faqPriceQuestion: "Wie viel kostet die stundenweise Miete eines Boots ohne Führerschein?",
    faqPriceAnswer:
      "Die Preise beginnen bei 85€/Std. inklusive Kraftstoff. Wir arbeiten mit Zeitfenstern: 1 Stunde ab 85€, 2 Stunden ab 135€ und ein halber Tag (4 Stunden) ab 180€ in der Nebensaison. In der Hauptsaison und an Wochenenden steigen die Preise. Keine Plattformgebühren und keine zusätzlichen Kraftstoffkosten: Der gebuchte Preis ist der Endpreis.",
    faqWeatherQuestion: "Was passiert bei schlechtem Wetter?",
    faqWeatherAnswer:
      "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Das Kriterium ist objektiv: eine offizielle AEMET-Küstenwarnung für das Gebiet im Zeitfenster deiner Miete, anhaltender Wind oder Böen über 20 Knoten, oder die Entscheidung unseres Personals aus Sicherheitsgründen. Mit der Schlechtwetter-Garantie kannst du außerdem bis zur Abfahrtszeit selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn die am Vortag veröffentlichte AEMET-Vorhersage für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten meldet. Ohne die Garantie gibt es keine Erstattung, wenn die Ausfahrt möglich ist und du lieber nicht kommst.",
    howToTitle: "Wie man in Blanes ein Boot ohne Führerschein mietet (5 Schritte)",
    howToIntro:
      "Ein Boot ohne Führerschein im Hafen von Blanes zu mieten ist einfacher als gedacht. Hier sind die 5 Schritte des Ablaufs – von der Buchung bis zur Rückgabe – damit Sie genau wissen, was Sie am Tag der Abfahrt erwartet.",
    howToStep1Title: "1. Boot und Uhrzeit wählen",
    howToStep1Text:
      "Sieh dir unsere führerscheinfreie Flotte an (Solar 450, Remus 450, Remus 450 II und Astec 480) und wähle das Boot, das am besten zu deiner Gruppe passt. Buche per WhatsApp (+34 611 500 372) oder über die Website mit Angabe von Datum, Uhrzeit und Personenzahl. Wir bestätigen die Verfügbarkeit innerhalb von 2 Stunden.",
    howToStep2Title: "2. 30 Minuten vor Abfahrt im Hafen von Blanes eintreffen",
    howToStep2Text:
      "Unsere Basis befindet sich im Hafen von Blanes (Girona), erreichbar mit dem Auto aus Barcelona (1 Std.), Lloret de Mar (15 Min.) oder Tossa de Mar (30 Min.). Kostenlose Parkplätze im Hafengebiet. Bringen Sie den Ausweis oder Reisepass des Fahrers (mindestens 18 Jahre) und die Kaution von 200 € mit (Karte oder Bar, wird vollständig zurückgegeben).",
    howToStep3Title: "3. Sicherheitseinweisung (15 Minuten)",
    howToStep3Text:
      "Vor dem Ablegen zeigt dir unser Team vor Ort, wie man das Boot im Hafen handhabt: Motor starten und stoppen, langsam manövrieren, in einer Bucht ankern, das VHF-Funkgerät benutzen und zum Liegeplatz zurückkehren. Wir beantworten alle deine Fragen. Keine Vorerfahrung nötig: die Einweisung ist für Anfänger konzipiert.",
    howToStep4Title: "4. Die Buchten der Costa Brava erkunden",
    howToStep4Text:
      "Sie verlassen den Hafen von Blanes mit inkludiertem Benzin und freier Kurswahl innerhalb der 2-Seemeilen-Grenze. Die beliebtesten Buchten: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina und Sa Boadella, bis zum Playa de Fenals (Lloret de Mar). Ankern Sie, wo Sie möchten, schwimmen, schnorcheln und kehren Sie in Ihrem Tempo zurück.",
    howToStep5Title: "5. Boot zurückgeben und Kaution erhalten",
    howToStep5Text:
      "Kehren Sie zur vereinbarten Zeit in den Hafen von Blanes zurück. Unser Team überprüft das Boot (5 Min.) und wenn alles in Ordnung ist, erstatten wir Ihnen die Kaution von 200 € sofort zurück. Keine Formalitäten, keine zusätzlichen Gebühren. Der Preis, zu dem Sie gebucht haben, ist der Endpreis.",
    howToDurationLabel: "Dauer des Vorgangs",
    howToDurationValue: "Buchung 5 Min. · Einweisung 15 Min. · freie Navigation",
    howToCostLabel: "Preis ab",
    howToCostValue: "85 €/Std. mit inkludiertem Benzin",
    vsMarketplacesTitle: "Warum direkt in Blanes buchen statt über einen Marktplatz",
    vsMarketplacesIntro:
      "Einige Marktplätze bewerben führerscheinfreie Boote an der Costa Brava ab 55 €/Tag. Das klingt günstig, aber der angezeigte Preis ist nicht der, den Sie zahlen. Das ändert sich, wenn Sie direkt bei uns statt über eine Vermittlungsplattform buchen.",
    vsMarketplacesCol1: "Direkt hier buchen",
    vsMarketplacesCol2: "Vermittlungsmarktplätze",
    vsMarketplacesRow1Label: "Benzin",
    vsMarketplacesRow1Direct: "Im Preis inbegriffen",
    vsMarketplacesRow1Market: "Separat (meist 25–50 € extra)",
    vsMarketplacesRow2Label: "Plattformgebühr",
    vsMarketplacesRow2Direct: "0 €: du zahlst direkt an den Anbieter",
    vsMarketplacesRow2Market: "5–15 % auf den Gesamtbetrag",
    vsMarketplacesRow3Label: "Sicherheitseinweisung",
    vsMarketplacesRow3Direct: "Lokales Team in 8 Sprachen (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Je nach Anbieter, meist nur Spanisch",
    vsMarketplacesRow4Label: "Support am Abfahrtstag",
    vsMarketplacesRow4Direct: "WhatsApp direkt mit dem Team im Hafen",
    vsMarketplacesRow4Market: "E-Mail-Support des Marktplatzes, nicht des Anbieters",
    vsMarketplacesRow5Label: "Stornierung",
    vsMarketplacesRow5Direct: "Kostenlose Terminänderung bis 7 Tage vorher",
    vsMarketplacesRow5Market: "Marktplatzrichtlinie + Anbietergebühr",
    vsMarketplacesConclusion:
      "Der Endpreis über einen Marktplatz ist nach Addition von Benzin, Gebühr und Extras meist 20–35 % höher als angekündigt. Unsere 85 €/Std. sind bereits alles inklusive: Benzin, Ausrüstung, Einweisung, Haftpflichtversicherung und Unterstützung im Hafen.",
  },
  categoryLicensed: {
    heroTitle: "Motorboot ohne Skipper mieten in Blanes",
    heroSubtitle: "Du steuerst bis nach Tossa de Mar, mit deiner Licencia de Navegación, ab {price} EUR für 2 Stunden.",
    heroSecondaryCta: "Kein Schein? Ausflug mit Skipper",
    heroImageAlt: "Motorboot im türkisfarbenen Wasser vor der Stadtmauer von Tossa de Mar",
    heroDescription:
      "Drei führerscheinpflichtige Motorboote mit 80 bis 115 PS im Hafen von Blanes. Du stehst am Steuer, mit deiner Licencia de Navegación oder einem gleichwertigen ausländischen Schein, den wir vor deiner Ausfahrt online prüfen. Ab 175 EUR für 2 Stunden.",
    badgeLicense: "Licencia de Navegación genügt",
    badgePower: "80-115 PS",
    badgeCapacity: "6-7 Personen",
    whatAreTitle: "Was ist ein Motorboot mit Führerschein?",
    advancedNavigation: "Mehr Leistung, mehr Reichweite",
    advancedNavigationDesc:
      "Unsere Motorboote haben Motoren mit 80 bis 115 PS, gegenüber 15 PS bei einem Einsteigerboot. Das bedeutet echte Reisegeschwindigkeit und Buchten, die für ein kleines Boot außer Reichweite liegen.",
    greaterFreedom: "Du bestimmst den Kurs",
    greaterFreedomDesc:
      "Ohne Skipper an Bord machst du den Plan, innerhalb des Gebiets, das dein Schein erlaubt: früh raus und fast allein vor Santa Cristina ankern, vor Fenals zu Mittag essen oder am Vormittag in Tossa auftauchen.",
    professionalEquipment: "Komplette Ausstattung",
    professionalEquipmentDesc:
      "Zugelassene Sicherheitsausrüstung, Sonnendach für Schatten, Dusche und Badeleiter. Jedes Motorboot wird zwischen zwei Ausfahrten geprüft, und vor dem Ablegen gehen wir die Bedienung in der technischen Einweisung mit dir durch.",
    superiorPerformance: "Gemacht für den ganzen Tag",
    superiorPerformanceDesc:
      "Mit 6 und 7 Plätzen und Reichweite für den ganzen Tag sind sie die Wahl für Gruppen und Familien, die eine echte Route wollen: stundenweise, halbtags oder ganztags.",
    synonymsTitle: "Motorboot, Sportboot oder Boot mit Führerschein? Dasselbe",
    synonymsBody:
      "An der Costa Brava heißt es mal Motorboot, mal Sportboot, mal Boot mit Führerschein. Gemeint sind Motorboote mit mehr als 15 PS, für die ein Bootsführerschein Pflicht ist. Und ohne Skipper mieten heißt genau das: Du hast keinen bezahlten Skipper an Bord, weil du selbst der Skipper bist.",
    routeTitle: "Von Blanes nach Tossa, selbst am Steuer: die Route",
    routeIntro:
      "Du legst im Hafen von Blanes ab und stehst nach einer Viertelstunde vor Lloret de Mar. Von dort öffnet sich die Küste in Buchten bis zur Bucht von Tossa de Mar mit ihrer Burg über dem Meer: 30-45 Minuten Fahrt mit jedem unserer Motorboote.",
    routeStopLloret: "Lloret de Mar und der Strand von Fenals: 15 Minuten vom Hafen",
    routeStopSantaCristina: "Cala Santa Cristina und Cala Treumal: ruhiges Ankern zwischen Blanes und Lloret",
    routeStopCanyelles: "Cala Canyelles: der letzte Halt vor dem Steilküstenabschnitt nach Tossa",
    routeStopTossa: "Tossa de Mar: Bucht mit mittelalterlicher Burg, 30-45 Minuten am Steuer",
    requirementsTitle: "Anforderungen und Führerscheine",
    acceptedLicenses: "Akzeptierte Führerscheine",
    licenciaNavegacion: "Licencia de Navegación (LN): die Mindestqualifikation, sie genügt für unsere gesamte Flotte",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Capitán de Yate (Yachtkapitän)",
    icc: "ICC (Internationaler Befähigungsnachweis)",
    euEquivalent: "Gleichwertige EU-Führerscheine",
    verifierLead: "Schein aus einem anderen Land? Prüfe ihn hier in 30 Sekunden:",
    additionalRequirements: "Zusätzliche Anforderungen",
    minAge: "Mindestalter: 18 Jahre",
    validId: "Gültiger Personalausweis",
    validLicense: "Gültiger Bootsführerschein (bring das Original mit)",
    deposit: "Kaution: 500 € (wird erstattet)",
    technicalBriefing: "Technische Einweisung inklusive",
    fleetTitle: "Unsere Flotte Mit Führerschein",
    comparisonTitle: "Welches Motorboot nehme ich? Schneller Vergleich",
    comparisonIntro:
      "Alle drei legen im Hafen von Blanes ab und lassen sich mit der Licencia de Navegación fahren. Unterschiedlich sind Leistung, Plätze und Charakter: Diese Tabelle fasst es zusammen, mit dem Preis für 2 Stunden je Saison.",
    comparisonBoatName: "Motorboot",
    comparisonCapacity: "Plätze",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideal für",
    comparisonPriceLow: "2 Std. Nebensaison",
    comparisonPriceHigh: "2 Std. August",
    comparisonMingolla: "Einstieg ins Motorboot: wendig, einfach und das günstigste",
    comparisonTrimarchi: "Italienischer Sportcharakter für Routen mit Tempo",
    comparisonPacific: "Gruppen bis 7: das größte und stabilste der drei",
    regulationTitle: "Was die Vorschriften sagen",
    regulationIntro:
      "Seit dem RD 875/2014 verlangt das Führen eines Sportboots mit mehr als 15 PS eine offizielle nautische Qualifikation. Unsere drei Motorboote liegen über dieser Grenze, für die Miete ohne Skipper brauchst du also deinen gültigen Schein: Mit der Licencia de Navegación darfst du bereits unsere gesamte Flotte fahren.",
    regulationForeign:
      "Stammt dein Schein aus einem anderen EWR-Land, gilt die europäische Gegenseitigkeit, und wir akzeptieren auch den internationalen ICC. Bring ihn am Tag der Ausfahrt im Original mit, zusammen mit deinem Ausweis.",
    regulationFuelDeposit:
      "Der Kraftstoff ist nicht inbegriffen: Er wird nach tatsächlichem Verbrauch separat abgerechnet. Die Kaution beträgt 500 EUR und wird am Ende erstattet, wenn das Boot so zurückkommt, wie es losgefahren ist.",
    howToTitle: "So mietest du in Blanes ein Motorboot ohne Skipper",
    howToIntro:
      "Von der ersten Nachricht bis zur Ausfahrt sind es fünf Schritte, und keiner verlangt eine Onlinezahlung: Du buchst, lässt deinen Schein prüfen und zahlst am Tag der Ausfahrt im Hafen.",
    howToStep1Title: "Motorboot und Zeitfenster wählen",
    howToStep1Text:
      "Vergleiche die drei Motorboote in der Tabelle und entscheide, wie viele Stunden du willst: 2 Stunden, einen halben oder einen ganzen Tag. Schreib uns per WhatsApp oder buche über die Website.",
    howToStep2Title: "Deinen Schein prüfen",
    howToStep2Text:
      "Nutze den Online-Prüfer auf dieser Seite: Du wählst Land und Schein und weißt sofort, ob er gilt. Die spanische Licencia de Navegación deckt bereits die gesamte Flotte ab.",
    howToStep3Title: "Komm in den Hafen von Blanes",
    howToStep3Text:
      "Bring am Tag der Ausfahrt den Originalschein, deinen Ausweis und die Kaution von 500 EUR mit. Die Miete wird im Hafen bezahlt, ohne Onlinezahlung.",
    howToStep4Title: "Einweisung und Kurs auf Tossa",
    howToStep4Text:
      "Wir gehen Boot und Fahrgebiet in ein paar Minuten mit dir durch, und schon fährst du los: Lloret liegt 15 Minuten entfernt, Tossa de Mar 30-45.",
    howToStep5Title: "Zurückgeben und Kaution zurückbekommen",
    howToStep5Text:
      "Komm zur vereinbarten Zeit zurück, wir rechnen den Kraftstoff nach tatsächlichem Verbrauch ab und geben dir die Kaution sofort zurück, wenn alles in Ordnung ist.",
    vsMarketplacesTitle: "Direkt buchen oder über eine Plattform",
    vsMarketplacesIntro:
      "Unsere Motorboote stehen auch auf Vermietportalen. Boot und Hafen sind dieselben; was sich ändert, ist, mit wem du vor und während deiner Ausfahrt zu tun hast.",
    vsMarketplacesCol1: "Direkt bei uns",
    vsMarketplacesCol2: "Über eine Plattform",
    vsMarketplacesRow1Label: "Mit wem du sprichst",
    vsMarketplacesRow1Direct: "Mit den Eignern per WhatsApp, von der ersten Nachricht bis zur Übergabe",
    vsMarketplacesRow1Market: "Mit dem Nachrichtensystem des Portals und dessen Antwortzeiten",
    vsMarketplacesRow2Label: "Dein ausländischer Schein",
    vsMarketplacesRow2Direct: "Wir prüfen ihn online vor der Buchung",
    vsMarketplacesRow2Market: "Wird am Tag der Ausfahrt im Hafen geprüft",
    vsMarketplacesRow3Label: "Schlechtwetter-Garantie",
    vsMarketplacesRow3Direct: "Optional: Storno mit voller Erstattung, wenn die Vorhersage vom Vortag 15 Knoten erreicht",
    vsMarketplacesRow3Market: "Je nach den Bedingungen des jeweiligen Portals",
    vsMarketplacesRow4Label: "Terminänderungen",
    vsMarketplacesRow4Direct: "Kostenlos bis 7 Tage vorher, direkt mit uns",
    vsMarketplacesRow4Market: "Über den Vermittler abgewickelt",
    vsMarketplacesConclusion:
      "Gleiches Boot, gleicher Hafen: Wer direkt bucht, spricht mit denen, die das Motorboot übergeben, hat seinen Schein schon vor der Anreise geprüft und kann die Schlechtwetter-Garantie hinzubuchen.",
    faqSinPatronQuestion: "Kann ich an der Costa Brava ein Boot ohne Skipper mieten?",
    faqSinPatronAnswer:
      "Ja. Unsere drei Motorboote werden ohne Skipper vermietet: Der Skipper bist du, mit deiner Licencia de Navegación oder einem höheren gültigen Schein. Und wenn du lieber nicht selbst fährst, haben wir einen privaten Ausflug mit Berufsskipper.",
    faqTossaQuestion: "Kann ich von Blanes aus selbst nach Tossa de Mar fahren?",
    faqTossaAnswer:
      "Ja. Vom Hafen von Blanes erreichst du die Bucht von Tossa de Mar in 30-45 Minuten mit jedem unserer Motorboote mit Führerschein.",
    faqLanchaQuestion: "Welche Motorboote kann ich in Blanes mieten und für wie viele Personen?",
    faqLanchaAnswer:
      "Drei Motorboote mit 80 bis 115 PS: die Mingolla Brava 19 für 6 Personen, die Trimarchi 57S für 7 und die Pacific Craft 625 für 7. Alle legen im Hafen von Blanes ab, stundenweise, halbtags oder ganztags.",
    faqTitulacionQuestion: "Welchen Schein brauche ich mindestens? Genügt die Licencia de Navegación?",
    faqTitulacionAnswer:
      "Ja, die Licencia de Navegación (der spanische Basisschein) genügt für unsere gesamte Flotte mit Führerschein. Ebenso gelten PNB, PER und jeder höhere Schein sowie die gleichwertigen Scheine aus der EU.",
    faqForeignLicenseQuestion: "Gilt mein ausländischer Schein (SBF See, Permis Cotier, ICC)?",
    faqForeignLicenseAnswer:
      "Ja, wir akzeptieren gleichwertige ausländische Scheine: den deutschen SBF See (Sportbootführerschein See), den französischen Permis Cotier, den internationalen ICC und die Entsprechungen aus Ländern des EWR. Prüfe es im Online-Prüfer auf dieser Seite und bring den Schein am Tag der Ausfahrt im Original mit.",
    faqPriceQuestion: "Was kostet die stundenweise Miete eines Motorboots in Blanes?",
    faqPriceAnswer:
      "Ab 175 EUR für 2 Stunden in der Nebensaison und ab 210 EUR im August, je nach Motorboot. Halber und ganzer Tag haben eigene Tarife je Saison: Die Vergleichstabelle auf dieser Seite und die Preisseite zeigen die Details. Der Kraftstoff wird separat bezahlt.",
    faqFuelQuestion: "Ist der Kraftstoff bei den Booten mit Führerschein inbegriffen?",
    faqFuelAnswer:
      "Nein. Bei den Motorbooten mit Führerschein wird der Kraftstoff nach dem tatsächlichen Verbrauch der Ausfahrt separat bezahlt. Versicherung und Sicherheitsausrüstung sind dagegen immer inbegriffen.",
    faqDepositQuestion: "Wie funktioniert die Kaution von 500 Euro?",
    faqDepositAnswer:
      "Sie wird am Tag der Ausfahrt hinterlegt und vollständig erstattet, wenn das Motorboot in demselben Zustand zurückkommt, in dem es losgefahren ist. Es gibt außerdem eine optionale Deckung für eine reduzierte Kaution, wenn du lieber weniger Geld blockierst.",
    faqWeatherQuestion: "Was passiert, wenn am Miettag schlechtes Wetter ist?",
    faqWeatherAnswer:
      "Du kannst den Termin bis 7 Tage vor der Ausfahrt kostenlos ändern. Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Mit der Schlechtwetter-Garantie kannst du außerdem selbst stornieren und erhältst alles zurück, wenn die AEMET-Vorhersage vom Vortag eine Küstenwarnung oder Wind ab 15 Knoten meldet.",
    faqCrossLinkLabel: "Die Motorboote mit Führerschein ansehen",
    crossLinkFromFree: "Hast du einen Schein? Motorboote mit 80 bis 115 PS bis Tossa",
    linksTitle: "Weiter stöbern",
    linksBlanes: "Hafen von Blanes: der Startpunkt",
    linksTossa: "Bootsverleih in Tossa de Mar",
    linksBlogTossa: "Die Route Blanes nach Tossa Schritt für Schritt",
    linksPricing: "Preise nach Saison und Dauer",
    linksNoLicense: "Keinen Schein? Fahr mit Skipper",
    linksSkipper: "Lieber mit Skipper? Privater Ausflug mit Kapitän",
    ctaTitle: "Hast du den Schein? Dein Motorboot wartet in Blanes",
    ctaDescription:
      "Sag uns Tag, Stunden und wie viele ihr seid, und wir bestätigen die Verfügbarkeit sofort. Ohne Onlinezahlung: Du buchst per WhatsApp und zahlst im Hafen.",
    ctaButton: "Mein Motorboot buchen",
  },
  blogPage: {
    title: "Navigations-Blog",
    subtitle:
      "Ratgeber, Tipps und Reiseziele, um Ihr Bootserlebnis an der Costa Brava optimal zu genießen",
    breadcrumbHome: "Startseite",
    breadcrumbBlog: "Blog",
    article: "Artikel",
    articles: "Artikel",
    inCategory: "in",
    filterPlaceholder: "Nach Kategorie filtern",
    allCategories: "Alle Kategorien",
    searchPlaceholder: "Artikel suchen",
    noArticles: "Keine Artikel in dieser Kategorie",
    errorTitle: "Fehler beim Laden der Artikel",
    errorDescription:
      "Die Blog-Artikel konnten derzeit nicht geladen werden. Bitte versuchen Sie es später erneut.",
    retry: "Erneut versuchen",
    prevPage: "Vorherige Seite",
    nextPage: "Nächste Seite",
    goToPage: "Zur Seite",
    featuredArticle: "Empfohlen",
    readMore: "Artikel lesen",
    minRead: "Min. Lesezeit",
    ctaBanner: "Wei\u00DFt du schon, welches Boot? Buche ab 75\u20AC/h",
    ctaBannerButton: "Jetzt buchen",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Mein Boot finden",
  },
  socialProof: {
    googleReviews: "auf Google",
    happyCustomers: "zufriedene Kunden",
    since2020: "Seit 2020 in Blanes",
  },

  comparison: {
    title: "Haben Sie einen Bootsf\u00FChrerschein?",
    subtitle: "Drei Wege, vom Hafen Blanes aufs Wasser zu kommen, mit oder ohne Schein.",
    withLicense: "Ja, ich habe einen",
    withLicenseDesc: "Sie steuern selbst. Mehr Leistung, mehr Reichweite und freie Fahrt bis Tossa de Mar.",
    licenseRequired: "Die einfache Licencia de Navegaci\u00F3n gen\u00FCgt",
    licenseFeature1: "Starke Motorboote bis {maxHP} PS",
    licenseFeature2: "Bis zu 7 Pl\u00E4tze und mehr Reichweite",
    licenseFeature3: "Tossa de Mar in 30-45 Minuten",
    licenseFeature4: "Ausl\u00E4ndische Scheine pr\u00FCfen wir online",
    titulin: "Noch nicht, ich will einen machen",
    titulinDesc:
      "Der Titulín ist der Einsteiger-Bootsschein. Mit ihm steuern Sie unsere Boote mit Lizenz, und zugelassene Wassersportschulen stellen ihn aus.",
    titulinBadge: "An 1 Tag, ohne Prüfung",
    titulinFeature1: "2 Stunden Theorie und 4 an Bord",
    titulinFeature2: "Ohne Prüfung, physischer Schein in etwa 2 Wochen",
    titulinFeature3: "L\u00E4uft nie ab, gilt in ganz Spanien",
    titulinFeature4: "Er deckt unsere drei Boote mit Lizenz ab",
    titulinCta: "So funktioniert es",
    captained: "Nein, und ich m\u00F6chte nicht steuern",
    captainedDesc:
      "Ein professioneller Skipper bringt Sie zu Buchten und Meeresh\u00F6hlen zwischen Blanes und Tossa, w\u00E4hrend Sie einfach genie\u00DFen.",
    captainedBadge: "Ohne Schein und Erfahrung",
    captainedFeature1: "Professioneller Skipper an Bord",
    captainedFeature2: "Niemand an Bord braucht einen Schein",
    captainedFeature3: "Bis zu 6 Personen, mit Badestopp",
    captainedFeature4: "Vom neuen Gesetz nicht betroffen",
    captainedCta: "Ausflug ansehen",
    licenseFreeBannerTitle: "Noch keinen Schein? Bis zum 30. September 2026",
    licenseFreeBannerBody:
      "Das RD 1188/2025 verlangt ab dem 1. Oktober 2026 von jedem Mieter einen Bootsf\u00FChrerschein. Bis dahin vermieten wir unsere f\u00FChrerscheinfreien Boote wie immer, Benzin inklusive.",
    licenseFreeBannerCta: "Boote ohne F\u00FChrerschein ansehen",
    fromPrice: "Ab",
    compare: "Boote vergleichen",
    tableCapacity: "Kapazität",
    tableLicense: "Lizenz",
    tableEngine: "Motor",
    tableDuration: "Dauer",
    tablePriceFrom: "Preis ab",
    tablePricePerPerson: "Preis/Person ab",
    tableRating: "Bewertung",
    tableFuelIncluded: "Treibstoff inklusive",
    tableYes: "Ja",
    tableNo: "Nein",
    viewBoats: "Boote ansehen",
    viewAll: "Alle ansehen",
  },

  socialProofToast: {
    booked: "Hat gebucht",
    forPeople: "für {n} Personen",
    from: "aus",
    minutesAgo: "Vor {n} Min.",
    hoursAgo: "Vor {n}h",
    daysAgo: "Vor {n} Tagen",
    recently: "Kürzlich",
  },

  pricing: {
    save: "Sparen",
    highSeason: "Hochsaison",
    depositLabel: "Kaution",
    depositRefundable: "erstattbar",
    payAtPort: "Wird im Hafen bezahlt und erstattet",
  },

  priceSummary: {
    base: "Basis",
    extras: "Extras",
    discount: "Rabatt",
    total: "Gesamt",
    seeDetails: "Details anzeigen",
  },

  recommendation: {
    howManyPeople: "Wie viele Personen seid ihr?",
    people: "Personen",
    recommendedForYou: "Empfohlen für Sie",
    bestFor: "Ideal für {n} Personen",
    all: "Alle",
    licenseFilter: "Führerschein",
    withoutLicense: "Kein Führerschein nötig",
    withLicense: "Führerschein erforderlich",
  },

  boatQuiz: {
    dialogTitle: "Quiz: Finde dein Boot",
    title: "Finde dein ideales Boot",
    subtitle: "Beantworte 3 Fragen und wir empfehlen dir das perfekte Boot",
    q1: "Wie viele Personen seid ihr?",
    q1options: ["2 Personen", "3-4 Personen", "5 Personen", "6+ Personen"],
    q2: "Wie lange möchtet ihr fahren?",
    q2options: ["1-2 Stunden", "3-4 Stunden (halber Tag)", "6-8 Stunden (ganzer Tag)"],
    q3: "Wie hoch ist euer Budget?",
    q3options: ["Günstig", "Mittel (100-200€)", "Kein Limit"],
    result: "Euer ideales Boot ist...",
    bestMatch: "Beste Wahl",
    alsoConsider: "Auch in Betracht ziehen",
    bookNow: "Jetzt buchen",
    viewDetails: "Details ansehen",
    back: "Zurück",
    restart: "Von vorne beginnen",
    people: "Personen",
    noMatchTitle: "Keine exakte Übereinstimmung gefunden",
    noMatchCta: "Schreib uns per WhatsApp",
    reasons: {
      "astec-400": "Perfekt für Paare. Der beste Preis pro Person der gesamten Flotte.",
      "solar-450": "Großes Sonnendeck zum Sonnenbaden. Ideal, um die Buchten zu genießen.",
      "remus-450": "Stabil und einfach zu handhaben. Hervorragend für Familien.",
      "remus-450-ii":
        "Schwesterboot der Remus 450, bereit wenn die erste gebucht ist. Gleiche Stabilität, gleicher Plan.",
      "astec-480": "Die Premium-Option ohne Führerschein. Bluetooth und mehr Platz.",
      "mingolla-brava-19": "Geräumig für Gruppen. Dusche und Esstisch an Bord.",
      "trimarchi-57s": "Stark und schnell. Erreicht Tossa de Mar in 30 Minuten.",
      "pacific-craft-625":
        "Das größte, luxuriöseste und kompletteste. Für ein einzigartiges Erlebnis.",
      "excursion-privada":
        "Ganztags ohne Sorgen. Professioneller Skipper, geheime Buchten und maximaler Komfort.",
    },
  },

  reviewSummary: {
    title: "Zusammenfassung Ihrer Buchung",
    modify: "Ändern",
    modifyShort: "Bearbeiten",
    schedule: "Zeitplan",
  },

  endowment: {
    yourTripIn: "Ihr Ausflug mit {boat}",
    customizeExperience: "Gestalten Sie Ihr Erlebnis",
    confirmYourBooking: "Bestätigen Sie Ihre Buchung",
    yourPrice: "Ihr Preis",
    yourTrip: "Ihr Ausflug",
    yourExperience: "Ihr Erlebnis",
    confirmStep: "Bestätigen",
    yourBoat: "Ihr {boat}",
  },

  homeHowTo: {
    name: "So mieten Sie ein Boot in Blanes, Costa Brava",
    description: "Schritt-für-Schritt-Anleitung zur Bootsmiete in Blanes: Schein prüfen, Boot wählen und buchen.",
    steps: [
      { name: "Schein prüfen", text: "Die Licencia de Navegación genügt für die gesamte Flotte mit Schein, und gleichwertige ausländische Scheine (ICC, Permis Côtier, SBF See) prüfen wir vor der Buchung kostenlos online. Ohne Schein buchen Sie die private Ausfahrt mit Skipper, die keinen verlangt." },
      { name: "Boot wählen", text: "Motorboote mit 80 bis 115 PS, die Sie selbst fahren, oder eine private Ausfahrt mit professionellem Skipper. Der Treibstoff wird separat berechnet." },
      { name: "Datum und Uhrzeit wählen", text: "Wählen Sie Datum, Startzeit und Dauer. Verfügbar von April bis Oktober, 09:00-20:00 Uhr." },
      { name: "Buchung bestätigen", text: "Buchen Sie per WhatsApp (+34 611 500 372) oder über die Website. Wenn Sie selbst fahren, bringen Sie am Abfahrtstag den Originalschein mit." },
      { name: "Einweisung und los", text: "Sicherheitseinweisung im Hafen von Blanes, dann freie Fahrt zu den Buchten und bis nach Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Häufig gestellte Fragen",
    subtitle: "Die Antworten die du suchst, ohne Kleingedrucktes",
    viewAll: "Alle häufig gestellten Fragen ansehen",
    items: [
      {
        id: "normativa2026",
        question: "Stimmt es, dass 2026 die f\u00FChrerscheinfreie Bootsmiete endet?",
        answer:
          "Ja, das Gesetz hat sich geändert: Das RD 1188/2025 verlangt seit dem 1. Oktober 2026 einen Bootsführerschein für die Miete jedes Motorboots, und seitdem vermieten wir keine führerscheinfreien Boote mehr. Es genügt die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich, oder jeder höhere oder gleichwertige ausländische Schein. Der Ausflug mit Skipper ist nicht betroffen: Dort führt ein Profi das Boot.",
      },
      {
        id: "titulin",
        question: "Was ist der Titul\u00EDn und wie bekomme ich ihn?",
        answer:
          "Der Titulín ist die Licencia de Navegación: der schnellste Bootsschein Spaniens. Man erhält ihn an einem Tag mit 2 Stunden Theorie und 4 Stunden Praxis an Bord, ohne Prüfung, und er läuft nie ab. Er erlaubt Boote bis 6 Meter, tagsüber und bis 2 Seemeilen von einem Schutzhafen: in unserer Flotte die Mingolla Brava 19, die Trimarchi 57S und die Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "Wie hoch sind die Mietpreise?",
        answer:
          "Boote mit Führerschein ab {licBaja2h}€ für 2 Stunden in der Nebensaison, ohne Treibstoff (2h, 4h, 8h). Private Tour mit Skipper ab {excursionBaja2h}€ für 2 Stunden. Die Preise variieren je nach Saison (Juli/August) und Boot.",
      },
      {
        id: "sin-licencia",
        question: "Kann ich ein Boot ohne Bootsf\u00FChrerschein mieten?",
        answer:
          "Seit dem 1. Oktober 2026 nicht mehr: Das RD 1188/2025 verlangt von jedem Mieter eines Motorboots einen Schein. Die Licencia de Navegación (Titulín) machen Sie an einem Tag, ohne Prüfung, an einer zugelassenen Wassersportschule. Wenn Sie lieber keinen Schein machen möchten: Der Ausflug mit Skipper braucht keinen.",
      },
      {
        id: "incluye",
        question: "Was ist im Preis inbegriffen?",
        answer:
          "Alle Vermietungen beinhalten: ausgestattetes Boot, Schwimmwesten, Sicherheitskit, Anker, Badeleiter, Bedienungsanleitung und Grundversicherung. Der Treibstoff wird separat nach Verbrauch abgerechnet.",
      },
      {
        id: "cancelacion",
        question: "Wie lautet die Stornierungsrichtlinie?",
        answer:
          "Kostenlose Terminänderung bis 7 Tage vor der Ausfahrt (nach Verfügbarkeit). Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Mit gebuchter Schlechtwetter-Garantie kannst du außerdem selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn AEMET am Vortag für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten vorhersagt, auch wenn die Ausfahrt möglich wäre. Außerhalb dieser Fälle werden bestätigte Buchungen mit Anzahlung nicht in Geld erstattet.",
      },
      {
        id: "mal-tiempo",
        question: "Was passiert bei schlechtem Wetter?",
        answer:
          "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Das Kriterium ist objektiv: eine offizielle AEMET-Küstenwarnung für das Gebiet im Zeitfenster deiner Miete, anhaltender Wind oder Böen über 20 Knoten, oder die Entscheidung unseres Personals aus Sicherheitsgründen. Mit der Schlechtwetter-Garantie kannst du außerdem bis zur Abfahrtszeit selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn die am Vortag veröffentlichte AEMET-Vorhersage für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten meldet. Ohne die Garantie gibt es keine Erstattung, wenn die Ausfahrt möglich ist und du lieber nicht kommst.",
      },
      {
        id: "experiencia",
        question: "Brauche ich Vorerfahrung?",
        answer:
          "Sie brauchen keine weitere Erfahrung als die des Titulín, der Praxisstunden einschließt. Vor der Abfahrt geben wir Ihnen eine vollständige Erklärung des Bootes (10-15 Min.), und wenn Sie lieber nicht selbst steuern, fahren Sie mit Skipper.",
      },
      {
        id: "comida-bebida",
        question: "Darf ich Essen und Getränke mitbringen?",
        answer:
          "Natürlich! Sie können Ihr eigenes Essen, Getränke und Snacks mitbringen. Wir haben eine Kühlbox an Bord. Wir bitten nur darum, aus Sicherheitsgründen kein Glas mitzubringen.",
      },
      {
        id: "fianza",
        question: "Was ist die Kaution und wann wird sie zurückgegeben?",
        answer:
          "Die Kaution ist eine Sicherheitsleistung (200-500€ je nach Boot), die im Hafen vor der Abfahrt gezahlt und bei Rückgabe vollständig erstattet wird, wenn das Boot in gutem Zustand ist.",
      },
      {
        id: "equipamiento-seguridad",
        question: "Welche Sicherheitsausrüstung ist inklusive?",
        answer:
          "Alle unsere Boote verfügen über Schwimmwesten für alle Passagiere, Erste-Hilfe-Kasten, Feuerlöscher, Anker und Signalisierungsset gemäß den Vorschriften.",
      },
      {
        id: "descuentos",
        question: "Gibt es Rabatte für Gruppen oder Frühbucher?",
        answer:
          "Der angezeigte Preis ist der Endpreis: Wir arbeiten nicht mit Rabattcodes. Ganztagesfahrten sind pro Stunde günstiger als halbe Tage, und für große Gruppen erstellen wir ein Angebot per WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "Wie weit kann ich navigieren?",
        answer:
          "Im Norden bis Sant Feliu de Guíxols, im Süden ohne Limit. Wir empfehlen die Buchten von Sa Forcanera, Cala Bona und Cala Sant Francesc.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Ihr Boot ist reserviert für",
    expired: "Ihre Reservierung ist abgelaufen",
    selectAnother: "Bitte wählen Sie ein anderes Zeitfenster",
    hurry: "Beeilen Sie sich",
    expiredSoft:
      "Ihre Auswahl hat sich möglicherweise geändert. Sie können fortfahren, aber wir empfehlen, die Verfügbarkeit zu überprüfen.",
    verifyButton: "Überprüfen",
  },

  scarcity: {
    soldOutToday: "Heute ausgebucht",
    onlyXSlots: "Nur {count} Plätze heute",
    availableToday: "Heute verfügbar",
  },


  confirmation: {
    title: "Buchungsanfrage erfolgreich gesendet",
    responseTime: "Wir antworten innerhalb von 2 Std. per WhatsApp",
    summary: "Übersicht Ihrer Anfrage",
    labels: {
      boat: "Boot",
      date: "Datum",
      time: "Uhrzeit",
      duration: "Dauer",
      people: "Personen",
      price: "Preis",
    },
    copyError: "Fehler beim Kopieren",
    copyErrorDescription: "Kopieren in die Zwischenablage nicht möglich.",
    copyCode: "Code kopieren",
    checklist: "Was mitnehmen",
    checklistItems: [
      "Sonnenschutz und Mütze",
      "Handtuch",
      "Wasser und Snacks",
      "Wasserdichte Kamera oder Handyhülle",
      "Warme Kleidung (auf See kann es kühl werden)",
    ],
    whatsNext: "Nächste Schritte",
    whatsNextSteps: [
      "Sie erhalten eine Bestätigung per WhatsApp innerhalb von 2 Stunden",
      "24h vorher: Erinnerung mit Anweisungen",
      "Am Miettag: Erscheinen Sie am Puerto de Blanes",
    ],
    shareTitle: "Teilen Sie Ihr Abenteuer",
    shareWhatsApp: "Auf WhatsApp teilen",
    copyLink: "Link kopieren",
    shareWhatsAppMessage: "Ich miete ein Boot in Blanes bei Costa Brava Rent a Boat",
    repeatBooking: "Möchten Sie wiederkommen?",
    saveDiscount: "Sparen Sie 10% bei Ihrer nächsten Buchung",
    discountCode: "Verwenden Sie den Code",
    linkCopied: "Link kopiert",
    close: "Schließen",
  },
  authority: {
    foreignLicenseVerified: "Wir pr\u00FCfen Ihren ausl\u00E4ndischen Schein",
    yearsExperience: "7+ Sommer Erfahrung",
    fullInsurance: "Versicherung inklusive",
    happyCustomers: "5000+ zufriedene Kunden",
    fleetInsured: "Haftpflicht- und Unfallversicherung inklusive",
    zeroIncidents: "0 Sicherheitsvorfälle",
    certifiedCaptains: "Zertifizierte Kapitäne",
    officialPort: "Offizieller Hafen von Blanes",
    registeredBusiness: "Registriertes Unternehmen in Spanien",
    maritimeInsurance: "Haftpflicht- und Insassen-Unfallschutz",
    gdprCompliant: "DSGVO-konform",
  },
  reciprocity: {
    captainTip: "Tipp vom Kapitän",
    captainTipText:
      "Wenn es Ihr erstes Mal ist, wählen Sie ein Boot ohne Führerschein für 4h am Morgen. Das Meer ist ruhiger und Sie haben genug Zeit, 2-3 Buchten zu erkunden.",
    whatToBring: "Was Sie an Bord mitnehmen sollten",
    sunscreen: "Biologisch abbaubare Sonnencreme (schützt das Meer)",
    towels: "Handtücher und Badebekleidung",
    waterSnacks: "Wasser und Snacks",
    sunglasses: "Sonnenbrille mit Band",
    camera: "Wasserdichte Kamera (GoPro)",
    freeGuideTitle: "Kostenloser Führer zu geheimen Buchten",
    freeGuideSubtitle:
      "Erhalten Sie unseren Führer mit den 10 besten Buchten der Costa Brava, die nur per Boot erreichbar sind",
    sendFreeGuide: "Kostenlosen Führer senden",
    freeGuideSent: "Führer gesendet! Prüfen Sie Ihre E-Mail.",
  },
  notFound: {
    title: "Seite nicht gefunden",
    description: "Die gesuchte Seite existiert nicht oder wurde verschoben",
    backHome: "Zurück zur Startseite",
  },
  cancelBooking: {
    tokenNotFound: "Stornierungs-Token nicht gefunden",
  },

  a11y: {
    goToHomePage: "Zur Startseite von Costa Brava Rent a Boat",
    bookBoatNow: "Jetzt Boot buchen",
    accessMyAccount: "Auf mein Konto zugreifen",
    openNavMenu: "Navigationsmenu offnen",
    closeNavMenu: "Navigationsmenu schliessen",
    mobileNavMenu: "Mobiles Navigationsmenu",
    switchToLightMode: "Zum hellen Modus wechseln",
    switchToDarkMode: "Zum dunklen Modus wechseln",
    decreasePeople: "Personenzahl verringern",
    increasePeople: "Personenzahl erhohen",
    remove: "Entfernen",
    bookingForm: "Buchungsformular",
    goBackToStep: "Zuruck zum vorherigen Schritt",
    continueToStep: "Weiter zum nachsten Schritt",
    submitBookingWhatsApp: "Buchungsanfrage per WhatsApp senden",
    sendingBooking: "Buchungsanfrage wird gesendet…",
    openingWhatsApp: "WhatsApp wird geöffnet",
    retry: "Erneut versuchen",
    sending: "Wird gesendet…",
    maxPeople: "Höchstens {max} Personen pro Buchung.",
    minPeople: "Mindestens eine Person muss dabei sein.",
    filterByLicense: "Nach Bootsfuhrerschein filtern",
    phonePrefix: "Telefonvorwahl",
    scrollToTop: "Nach oben scrollen",
    close: "Schliessen",
    callPhone: "Telefonnummer anrufen",
    sendEmail: "E-Mail senden an",
    viewOnMap: "Standort auf Google Maps anzeigen",
    checkWhatsApp: "Verfügbarkeit per WhatsApp prüfen",
    viewBoatDetails: "Bootdetails anzeigen",
    gridView: "Rasteransicht",
    reviewPrev: "Vorherige Bewertung",
    reviewNext: "Nächste Bewertung",
    stepOf: "von",
    adminAccess: "Admin-Zugang",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Übernimm das Steuer eines Jetskis auf einem markierten Rundkurs vor Blanes. Ideal, um den Adrenalinkick des Jetski-Fahrens ohne Führerschein zu erleben: Sicherheitseinweisung und Schwimmweste inklusive.",
    "jetski-excursion-monitor":
      "Erkunde die Costa Brava auf dem Jetski in Begleitung eines lizenzierten Guides, mit geführter Route von Blanes Richtung Tossa de Mar vorbei an den Buchten von Blanes und Lloret. Ohne Führerschein, mit Einweisung, Schwimmweste und Kraftstoff für die Tour inklusive.",
    "solar-450":
      "Für Sonnenliebhaber gemacht. Sein gepolstertes Solarium ist das größte der gesamten führerscheinfreien Flotte: Ankern Sie in einer türkisfarbenen Bucht nahe Blanes und entspannen Sie wie nirgendwo sonst. Kein Bootsführerschein nötig, wir zeigen Ihnen in 15 Minuten, wie es geht. Treibstoff, Versicherung und Sicherheitsausrüstung inklusive.",
    "remus-450":
      "Das meistgemietete Boot in Blanes und die erste Wahl für Paare und Familien mit Kindern. Sein Bi-Mini-Verdeck bedeckt das gesamte Boot und schützt die Kleinen vor der Sonne. Seine Stabilität macht es ideal für Erstfahrer auf dem Meer. Perfekt für 2-5 Personen, die einen ruhigen Tag in kristallklaren Buchten suchen. Wir zeigen Ihnen in 15 Minuten, wie man es steuert. Treibstoff, Versicherung und Sicherheitsausrüstung inklusive.",
    "remus-450-ii":
      "Gleiches Modell wie unser beliebtestes Boot, mit garantierter Verfügbarkeit selbst im Hochsommer August. Ideal, wenn die Remus 450 bereits gebucht ist: Genießen Sie denselben Komfort, dieselbe Stabilität und das Bi-Mini-Verdeck, das Familien an der Costa Brava so schätzen. Treibstoff, Versicherung und Sicherheitsausrüstung inklusive.",
    "astec-400":
      "Die günstigste Option für Paare und Familien, die das Meer genießen möchten, ohne zu viel auszugeben. Bei 2-4 Passagieren ist der Preis pro Person der niedrigste der gesamten Flotte. Stabil, leicht zu handhaben und mit Bi-Mini-Verdeck zum Schutz der Kleinen. Ankern Sie in ruhigen Buchten nahe Blanes, kein Bootsführerschein erforderlich. Treibstoff, Versicherung und Sicherheitsausrüstung inklusive.",
    "astec-480":
      "Das Premium-Erlebnis ohne Führerschein. Mit 4,80 m, Bluetooth-Lautsprechern, gepolstertem Solarium und doppeltem Kraftstofftank ist es das kompletteste führerscheinfreie Boot in Blanes. Segeln Sie mit Ihrer Lieblingsmusik zu den schönsten Buchten der Costa Brava. Treibstoff, Versicherung und Sicherheitsausrüstung inklusive.",
    "trimarchi-57s":
      "110 PS italienisches Design für Gruppen bis 7 Personen, die gleichermaßen Adrenalin und Komfort suchen. Doppeltes Solarium an Bug und Heck zum Sonnenbaden, ein Tisch in der Mitte zum Mittagessen vor Anker in einer Bucht und die Power, jeden Winkel zwischen Blanes und Tossa de Mar in Minuten zu erreichen. Das Boot für alle, die Geschwindigkeit wollen, ohne auf etwas zu verzichten. Licencia de Navegación (LN) oder höher erforderlich.",
    "mingolla-brava-19":
      "Das ideale Motorboot, um die gesamte Küste zu erkunden: Lloret de Mar in 15 Minuten, Tossa de Mar in einer halben Stunde. Mit 80 PS, GPS und Echolot erreichen Sie Buchten, die andere Boote nicht erreichen. Süßwasserdusche, Bluetooth und Edelstahlbügel für Wassersport. Alles, um die Costa Brava in voller Freiheit zu erkunden. Licencia de Navegación (LN) oder höher erforderlich.",
    "pacific-craft-625":
      "Das beste Mietboot in Blanes. 5,90 m eingetragene Länge (die «625» ist der Handelsname, nicht das Maß), Yamaha 115 PS und luxuriöser Platz für 7. Doppeltes Solarium, Tisch für Mahlzeiten vor Anker, Süßwasserdusche und elektronische Steuerung. Für alle, die keine Kompromisse eingehen und das kompletteste Bootserlebnis an der Costa Brava suchen. Licencia de Navegación (LN) oder höher erforderlich.",
    "excursion-privada":
      "Sie genießen einfach, unser professioneller Skipper bringt Sie zu geheimen Buchten, Meerhöhlen und zu Fuß unzugänglichen Orten zwischen Blanes und Tossa de Mar. Sie ankern in der perfekten Bucht des Tages, ausgewählt nach Wind und Strömungen. Ideal für Feiern, Jubiläen oder Familien, die einen exklusiven Privatausflug an der Costa Brava ganz ohne Sorgen erleben möchten.",
  },
  boatTeasers: {
    "jetski-circuito": "Markierter Rundkurs vor Blanes, Sicherheitseinweisung und Schwimmweste inklusive.",
    "jetski-excursion-monitor": "Geführte Jetski-Tour mit Instruktor von Blanes nach Tossa de Mar. Treibstoff inklusive.",
    "solar-450": "Das größte gepolsterte Sonnendeck der Flotte, zum Ankern in einer Bucht und Sonnenbaden.",
    "remus-450": "Sonnensegel über dem ganzen Boot und hohe Stabilität: ideal für Familien mit Kindern.",
    "remus-450-ii": "Gleiches Modell wie die Remus 450, mit Sonnensegel und Stabilität, falls die erste ausgebucht ist.",
    "astec-400": "Einfaches, stabiles Boot für 2-4 Personen, mit Sonnensegel und dem niedrigsten Preis pro Person.",
    "astec-480": "Die vollständigste ihrer Klasse: Bluetooth-Musik, gepolstertes Sonnendeck und doppelter Tank.",
    "trimarchi-57s": "110 PS und doppeltes Sonnendeck für bis zu 7 Personen, mit Tisch zum Essen vor Anker.",
    "mingolla-brava-19": "80 PS mit GPS und Echolot: Lloret in 15 Minuten, Tossa de Mar in einer halben Stunde.",
    "pacific-craft-625": "Yamaha 115 PS, doppeltes Sonnendeck und Platz für 7 Personen. Das vollständigste Boot mit Lizenz.",
    "excursion-privada": "Sie genießen nur: professioneller Skipper, Buchten und Meereshöhlen zwischen Blanes und Tossa de Mar.",
  },

  // TODO: pro-translate — nur funktionale Übersetzung, vor produktivem Einsatz lektorieren (DE ist ein wichtiger Markt)
  rangeFromBlanes: {
    eyebrowHome: "TATSÄCHLICHE NAVIGATIONSREICHWEITE",
    headlineHome:
      "Wie weit Sie von Blanes aus mit Ihrem Schein kommen",
    introHome:
      "Mit der Licencia de Navegación (LN) oder einem höheren Schein fahren Sie unsere Boote mit 80 bis 115 PS und die Küste öffnet sich: Lloret in 15 Minuten, Cala Canyelles, Tossa de Mar in 30-45 Minuten und als Tagestour Sant Feliu und Platja d'Aro. Ohne Schein fahren Sie dieselbe Route mit Skipper.",
    eyebrowLloret: "ERSTER ABSCHNITT · 25 MIN FAHRT",
    headlineLloret: "Die 7 Buchten zwischen Blanes und Playa de Fenals",
    introLloret:
      "In Reihenfolge ab Hafen Blanes. Kumulierte Entfernungen bei 5-Knoten-Marschfahrt.",
    sinLicenciaTitle:
      "Die Buchten zwischen Blanes und Fenals (7 Stopps)",
    limitLabel: "ENDE DES ABSCHNITTS",
    limitBoxTitle: "Warum endet der Abschnitt in Fenals?",
    limitBoxBody:
      "Bis zum 30. September 2026 war der Strand von Fenals die Grenze für führerscheinfreie Boote (2 Meilen vor der Küste, 5 Knoten, 15 PS). Seit dem 1. Oktober werden keine Boote mehr ohne Schein vermietet: Mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder mit Skipper geht die Route weiter nach Norden.",
    noteNorthOfFenals:
      "Hinweis: Der Strand von Lloret (Zentrum), Cala Banys und Cala Canyelles liegen nördlich von Fenals; mit dem Titulín oder mit Skipper erreichen Sie sie ebenfalls.",
    conLicenciaTitle:
      "Mit der Licencia de Navegaci\u00F3n (LN): die ganze K\u00FCste",
    conLicenciaIntro:
      "Mit einer Licencia de Navegaci\u00F3n (LN) oder Skipper an Bord geht die Route weiter nach Norden:",
    ext: {
      lloretCenter: "Lloret-Zentrum und Cala Banys (nach Fenals)",
      canyelles: "Cala Canyelles: kleiner Yachthafen",
      morisca: "Cala Morisca: ohne Straßenzugang, mit dem Boot gut erreichbar",
      tossa: "Tossa de Mar: mittelalterliche Vila Vella vom Meer (~30-45 min)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (halb- / ganztägig)",
    },
    ctaFleet:
      "Was der Titulín ist",
    ctaLicensed: "Boote mit Licencia de Navegación",
    internalLinks:
      'Möchten Sie alle Routen sehen? Schauen Sie sich <a href="/de/boot-mieten-blanes" class="underline text-primary hover:text-primary/80">Bootsverleih in Blanes</a> an, <a href="/de/boot-mieten-lloret-de-mar" class="underline text-primary hover:text-primary/80">Boot mieten in Lloret de Mar</a>, die lizenzierte Erweiterung <a href="/de/boot-mieten-tossa-de-mar" class="underline text-primary hover:text-primary/80">nach Tossa de Mar</a>, alle <a href="/de/boot-mieten-costa-brava" class="underline text-primary hover:text-primary/80">Routen entlang der Costa Brava</a> und <a href="/de/boot-mieten-nahe-barcelona" class="underline text-primary hover:text-primary/80">Bootsverleih nahe Barcelona</a>. Vollständige Preise in <a href="/de/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Was kostet es, ein Boot in Blanes zu mieten</a>.',
  },

  editorialMoment: {
    copy: "Buchten, die nur existieren, wenn du mit dem Boot ankommst.",
    alt: "Luftaufnahme einer versteckten Bucht an der Costa Brava mit türkisfarbenem Wasser, einem vor einer pinienbewachsenen Klippe ankernden Boot und zwei Schwimmern im Wasser",
  },

  emotionTags: {
    sunLovers: "Für Sonnenliebhaber",
    familyFavorite: "Familienfavorit",
    alwaysAvailable: "Immer verfügbar",
    bestPrice: "Bester Preis pro Person",
    premiumNoLicense: "Premium ohne Führerschein",
    explorer: "Der Entdecker",
    adrenaline: "Pures Adrenalin",
    luxury: "Das Luxuserlebnis",
    vip: "VIP: einfach genießen",
  },
  bookingTrust: {
    customers: "5000+ Kunden",
    rating: "4.8 Google",
    confirmation: "Antwort in weniger als 2 Stunden",
    securePayment: "Sichere Buchung",
    insuranceIncluded: "Versicherung inklusive",
    replyTime: "Antwort innerhalb von 2 Std. per WhatsApp",
  },
  returnVisitor: {
    welcomeBack: "Willkommen zurück",
    stillThinking: "Denken Sie noch über das {boat} nach?",
    continueBooking: "Dort weitermachen, wo Sie aufgehört haben",
    checkAvailability: "Verfügbarkeit prüfen",
  },
  neuro: {
    mostPopular: "Am beliebtesten",
    bestValue: "Bestes Preis-Leistungs-Verhältnis",
    perHour: "/Stunde",
  },
  valueStack: {
    title: "Im Preis enthalten:",
    fuelIncluded: "Kraftstoff inklusive",
    insurance: "Haftpflichtversicherung mit Unfallschutz für die Insassen",
    safetyEquipment: "Komplette Sicherheitsausrüstung",
    briefing: "15-minütige Einweisung inklusive",
    securePayment: "Sichere Buchung",
    gpsAndSonar: "GPS und Echolot inklusive",
    professionalSkipper: "Professioneller Skipper inklusive",
  },
  liveInterest: {
    viewing: "{count} Personen schauen sich dieses Boot gerade an",
  },
  adaptiveUrgency: {
    highDemandWeekend: "Hohe Nachfrage an diesem Wochenende",
    bookingsToday: "{count} Buchungen heute",
    mostBookedWeek: "Am meisten gebucht diese Woche",
    onlyXSlots: "Nur noch {count} Stunden für den {date} verfügbar",
    limitedAvailability: "Begrenzte Verfügbarkeit",
  },
  trustEscalation: {
    familiesThisSeason: "100+ Familien diese Saison",
    bookingsThisWeek: "{count}+ Buchungen diese Woche",
    officialPort: "Offizieller Hafen von Blanes",
    googleRating: "4,8 bei Google",
    fullInsurance: "Versicherung inklusive",
    yearsExperience: "5 Jahre Erfahrung",
  },
  sensoryHero: {
    morningLine: "Spüre die Mittelmeerbrise auf deiner Haut",
    afternoonLine: "Morgen könnte das dein Sonnenuntergang sein",
    eveningLine: "Wache morgen auf dem Wasser auf",
    nightLine: "Morgen wartet das Meer auf dich",
    seasonLow: "Ruhige Saison: Buchten nur für dich",
    seasonMid: "Die beste Zeit des Sommers beginnt jetzt",
    seasonHigh: "Letzte freie Plätze im August: warte nicht länger",
    seasonOff: "Die Saison beginnt im April",
  },
  pricingPage: {
    heroTitle: "Preise für Bootsvermietung in Blanes",
    heroSubtitle:
      "Sehen und vergleichen Sie die Preise unserer führerscheinpflichtigen Motorboote und der privaten Tour mit Skipper. Neben-, Mittel- und Hochsaison.",
    fuelBadge: "Benzin extra, nach Verbrauch",
    fleetCountSuffix: "verfügbare Boote",
    portAccessible: "Hafen von Blanes: erreichbar ab",
    seasonLabels: {
      BAJA: "Apr-Jun, Sep-Okt",
      MEDIA: "Juli",
      ALTA: "August",
    },
    seasonNames: {
      BAJA: "Nebensaison",
      MEDIA: "Mittelsaison",
      ALTA: "Hochsaison",
    },
    seasonShort: {
      BAJA: "Neben",
      MEDIA: "Mittel",
      ALTA: "Hoch",
    },
    licenseTypes: {
      none: "Ohne Führerschein",
      navegacion: "Küstenpatent",
      pnb: "PNB erforderlich",
      per: "PER erforderlich",
      patron_yate: "Patrón de Yate",
      capitan_yate: "Capitán de Yate",
      captained: "Mit Skipper",
    },
    licenseFallback: "Mit Führerschein",
    table: {
      boat: "Boot",
      capacity: "Kapazität",
      license: "Führerschein",
    },
    fuelIncludedTag: "Benzin inkl.",
    fuelIncludedFull: "Benzin inklusive",
    perHour: "/Std.",
    perHourLong: "/Stunde",
    from: "Ab",
    reserveButton: "Reservieren",
    reserveSpecificButton: "{name} reservieren",
    peopleSuffix: "Personen",
    info: {
      whatIncludesTitle: "Was ist im Preis enthalten?",
      fuelIncludedItem: "<strong>Benzin extra</strong>, nach dem tatsächlichen Verbrauch der Ausfahrt",
      insurance: "Haftpflichtversicherung mit Unfallschutz für die Insassen",
      briefing: "15-minütige Einweisung vor dem Ablegen",
      equipment: "Schnorchel- und Paddle-Surf-Ausrüstung (nach Verfügbarkeit)",
      importantTitle: "Wichtige Informationen",
      minPerHour:
        "Die angezeigten Preise sind der <strong>Mindestwert pro Stunde</strong>. Je nach gewählter Mietdauer kann der Stundenpreis variieren.",
      deposit:
        "Es wird eine <strong>Kaution</strong> verlangt, die bei problemloser Rückgabe des Bootes erstattet wird.",
      freeCancellation:
        "<strong>Kostenlose Datumsänderung</strong> bei einer Änderung mindestens 7 Tage im Voraus.",
      licenseRequired:
        "Boote mit Führerschein erfordern eine gültige <strong>Licencia de Navegación oder einen höheren Schein</strong> (PNB/PER). Die spanische Licencia de Navegación genügt für unsere gesamte Flotte mit Führerschein.",
    },
    faqTitle: "Häufig gestellte Fragen zu Preisen",
    faq: {
      q1: "Was kostet es, ein Boot ohne Führerschein in Blanes zu mieten?",
      a1Template:
        "Seit dem 1. Oktober 2026 vermieten wir keine führerscheinfreien Boote mehr: Das RD 1188/2025 verlangt für die Miete jedes Motorboots einen Bootsführerschein. Mit der Licencia de Navegación (Titulín, an 1 Tag erhältlich, ohne Prüfung) mieten Sie unsere Motorboote ab {licBaja2h} € für 2 Stunden in der Nebensaison; ohne Schein kostet die private Tour mit Skipper ab {excursionBaja2h} € für 2 Stunden.",
      q2: "Ist das Benzin im Preis inbegriffen?",
      a2: "Nein. Bei keinem unserer Boote ist das Benzin inbegriffen: Es wird nach dem tatsächlichen Verbrauch der Ausfahrt separat abgerechnet.",
      q3: "Gibt es einen Preisunterschied zwischen Neben- und Hochsaison?",
      a3: "Ja. Die Nebensaison (April-Juni und September-Oktober) bietet die günstigsten Preise. Die Mittelsaison ist im Juli mit mittleren Preisen, und die Hochsaison im August mit den höchsten Tarifen. Wir empfehlen eine Buchung in der Nebensaison für das beste Preis-Leistungs-Verhältnis.",
      q4: "Was kostet es, ein Boot mit Führerschein zu mieten?",
      a4Template:
        "Boote mit Führerscheinpflicht in Blanes kosten ab {licBaja2h} €/2 Std. in der Nebensaison. Die Licencia de Navegación (LN) oder ein höherer Schein genügt. Es sind leistungsstärkere Boote mit größerer Reichweite, um die Costa Brava zu erkunden.",
    },
    cta: {
      title: "Buchen Sie Ihr Boot zum besten Preis",
      subtitle: "Wähle dein Boot, Datum und Uhrzeit. Wir bestätigen innerhalb von 2 Stunden.",
      button: "Jetzt reservieren",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Bootsverleih in der Nähe von Barcelona",
      description:
        "Nur 70 Minuten von Barcelona bietet Ihnen der Hafen Blanes das beste Bootserlebnis der Costa Brava. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
      badgeDistance: "70 Min. von Barcelona",
      badgeLicense: "Mit Titulín oder Skipper",
      badgeWaters: "Kristallklares Wasser",
    },
    whyBlanes: {
      title: "Warum in Blanes mieten und nicht in Barcelona",
      betterPricesTitle: "Bessere Preise",
      betterPricesBody:
        "In Blanes gibt es die Boote mit Schein als Pakete ab {licBaja2h} € für 2 Stunden und die private Tour mit Skipper ab {excursionBaja2h} €, inklusive MwSt., Liegeplatz und Versicherung. Die Buchten liegen Minuten vom Hafen entfernt, so nutzen Sie jede Mietstunde.",
      crystalWatersTitle: "Kristallklares Wasser",
      crystalWatersBody:
        "Die Costa Brava bietet kristallklares, türkisfarbenes Wasser, das Sie an der Küste Barcelonas nicht finden werden. Versteckte Buchten, felsige Untergründe zum Schnorcheln und spektakuläre Naturlandschaften.",
      lessTrafficTitle: "Weniger Schiffsverkehr",
      lessTrafficBody:
        "Der Hafen von Barcelona hat starken Verkehr von Fähren, Kreuzfahrtschiffen und Handelsschiffen. In Blanes navigieren Sie ruhig durch saubere Gewässer ohne Menschenmassen.",
      realCostaBravaTitle: "Die authentische Costa Brava",
      realCostaBravaBody:
        "Von Blanes aus können Sie geheime Buchten wie Cala Sant Francesc erkunden, Lloret de Mar oder sogar Tossa de Mar erreichen. Es ist das Tor zur echten Costa Brava mit Steilküsten, Pinien und smaragdgrünem Wasser.",
    },
    howToGet: {
      title: "So kommen Sie von Barcelona nach Blanes",
      carTitle: "Mit dem Auto",
      carDuration: "<strong>70 Minuten</strong> über die AP-7",
      carBody:
        "Nehmen Sie die Autobahn AP-7 Richtung Girona/Frankreich. Ausfahrt 9 (Blanes). Kostenlose Parkplätze am Hafen.",
      trainTitle: "Mit dem Zug",
      trainDuration: "<strong>90 Minuten</strong> RENFE Rodalies",
      trainBody:
        "Linie R1 von Barcelona Sants oder Passeig de Gràcia nach Blanes. Züge alle 30 Minuten. Bahnhof 10 Min. vom Hafen entfernt.",
      busTitle: "Mit dem Bus",
      busDuration: "<strong>80 Minuten</strong> ab Estación del Nord",
      busBody:
        "Direktbusse ab Estación del Nord Barcelona. Mehrere tägliche Verbindungen in der Sommersaison.",
    },
    boats: {
      title: "Unsere Boote",
      noLicenseTitle: "Tour mit Skipper",
      noLicenseBody:
        "Für bis zu 6 Personen, ohne Schein: Unser Skipper fährt und bringt Sie zu den schönsten Buchten zwischen Blanes und Tossa. Treibstoff wird separat bezahlt.",
      noLicenseBullet1: "Bis zu 6 Personen",
      noLicenseBullet2: "Ausfahrten von 2 bis 4 Stunden",
      licensedTitle: "Boote mit Führerschein",
      licensedBody:
        "3 leistungsstarke Boote für bis zu 7 Personen. Die Licencia de Navegación (LN) oder ein höherer Schein genügt. Größere Reichweite und Geschwindigkeit, um die gesamte Costa Brava zu erkunden.",
      licensedBullet1: "Bis zu 7 Personen pro Boot",
      licensedBullet2: "Ganztagesmiete verfügbar",
      viewAllCta: "Alle Boote ansehen",
    },
    faqTitle: "Häufig gestellte Fragen",
    faqItems: [
      {
        question: "Kann ich in der Nähe von Barcelona ein Boot ohne Führerschein mieten?",
        answer: "Seit dem 1. Oktober 2026 (RD 1188/2025) nicht mehr: Für ein gemietetes Motorboot brauchen Sie einen Schein. In Blanes, 70 Minuten von Barcelona über die AP-7, haben Sie zwei Optionen: mit der Licencia de Navegación mieten (an 1 Tag erhältlich, ohne Prüfung) oder mit Skipper auf unserer privaten Tour hinausfahren, für die Sie keinen Schein brauchen.",
      },
      {
        question: "Wie lange dauert die Fahrt von Barcelona nach Blanes?",
        answer: "Mit dem Auto über die AP-7 etwa 70 Minuten. Mit dem RENFE-Zug (Linie R1 Rodalies) etwa 90 Minuten ab Barcelona Sants oder Passeig de Gràcia. Es gibt auch direkte Busse ab der Estació del Nord.",
      },
      {
        question: "Was kostet eine Bootsmiete in Blanes, wenn ich aus Barcelona komme?",
        answer: "Die Boote mit Schein gibt es als Pakete ab {licBaja2h} € für 2 Stunden, die private Tour mit Skipper ab {excursionBaja2h} €, inklusive MwSt., Liegeplatz und Versicherung; Treibstoff wird separat bezahlt. Außerdem liegen die Buchten der Costa Brava Minuten vom Hafen entfernt, mit klarerem Wasser und weniger Bootsverkehr als in Barcelona.",
      },
    ],
    cta: {
      title: "Entfliehen Sie Barcelona und segeln Sie an der Costa Brava",
      subtitle:
        "Nur 70 Minuten von Barcelona. Mit dem Titulín oder mit Skipper warten kristallklares Wasser und geheime Buchten auf Sie.",
      reserveButton: "Boot reservieren",
      viewPricesButton: "Preise ansehen",
    },
    blog: {
      title: "Blog-Artikel",
      description:
        'Erfahren Sie mehr über das Segeln an der Costa Brava in unserem <a href="{blogPath}" class="text-primary hover:underline font-medium">Nautik-Blog</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Hallo! Ich interessiere mich für eine Buchung der {boatName} (ab {price}€). Könnten Sie mir bei Verfügbarkeit und Preisen weiterhelfen? Vielen Dank!",
    bookingWithBoat:
      "Hallo! Ich interessiere mich für eine Buchung der {boatName}. Könnten Sie mir bei Verfügbarkeit und Preisen weiterhelfen? Vielen Dank!",
    bookingGeneric:
      "Hallo! Ich würde gerne ein Boot mieten. Könnten Sie mir bei Verfügbarkeit und Preisen weiterhelfen?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "Saison {year}: Bootsverleih an der Costa Brava",
      description:
        "Boote in Blanes, Costa Brava mieten: Motorboote mit der Licencia de Navegación oder private Tour mit Skipper. Saison von April bis Oktober.",
    },
    coves: {
      listName: "Buchten, die mit dem Boot vom Hafen Blanes erreichbar sind",
      listDescription:
        "Geordnete Liste der 8 wichtigsten Buchten zwischen Blanes und Playa de Fenals, in weniger als 25 Minuten Fahrzeit vom Hafen Blanes erreichbar.",
      propTimeFromPort: "Fahrzeit vom Port de Blanes",
      propDistance: "Nautische Entfernung vom Port de Blanes",
      propDistanceUnit: "Seemeilen",
      propLicenseRequired: "Führerschein erforderlich",
      propEndpoint: "Nördlichste Bucht der Route",
      descriptions: {
        saPalomera:
          "Markanter Felsen im Port de Blanes, Orientierungspunkt an der Küste. Erste natürliche Anlaufstelle. Kristallklares Wasser.",
        saForcanera:
          "Unberührte felsige Bucht mit Kiesboden. Artenreiche Meeresfauna, ideal zum Schnorcheln.",
        calaSantFrancescBlanes:
          "Bucht mit Pinien bis zum Sand und türkisfarbenem Wasser. Geschützt vor Nordwind. Ideal für ersten Schnorchelausflug.",
        calaDeSAgulla: "Kleine halbwilde Bucht, schwieriger Zugang zu Land. Transparentes Wasser.",
        calaTreumal:
          "Felsige Bucht mit Pinien, kristallklares Wasser. Ruhiger Ankerplatz. Zugang zu Fuß über Küstenweg.",
        playaDeSantaCristina:
          "Ruhiger Familienstrand mit Pinienwald. Strandservice in der Saison. Sandboden.",
        calaSaBoadella:
          "Halbwilde Bucht mit FKK-Bereich. Felsen und Pinien. Zugang zu Fuß schwierig, Boot ist die beste Option.",
        playaDeFenals:
          "Stadtstrand südlich von Lloret de Mar, nur wenige Minuten mit dem Boot von Blanes entfernt.",
      },
    },
  },
  licenseTypes: {
    none: "Kein Führerschein erforderlich",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Bootsführerschein für Küstengewässer (PNB)",
    per: "Sportbootführerschein für Freizeitboote (PER)",
    patron_yate: "Yachtführerschein",
    capitan_yate: "Yachtkapitän",
  },
  boatFaq: {
    title: "Häufig gestellte Fragen zu {name}",
    q1: "Wie viel kostet die Miete der {name}?",
    a1Intro: "Pakete in der Nebensaison (April-Juni und September-Oktober):",
    a1PackItem: "{hours}h ab {price}€",
    a1Empty: "Die aktuellen Preise erfährst du bei deiner Buchung per WhatsApp.",
    q2: "Wie viele Personen passen auf die {name}?",
    a2: "Die {name} hat eine Kapazität von {capacity} Personen. Ideal für {audience}.",
    audienceSmall: "Paare und kleine Familien",
    audienceMedium: "Familien und Freundesgruppen",
    audienceLarge: "große Gruppen und Feiern",
    q3: "Benötige ich einen Bootsführerschein für die {name}?",
    a3None:
      "Nein, für die {name} ist kein Bootsführerschein erforderlich. Du musst lediglich mindestens 18 Jahre alt sein. Vor dem Ablegen erhältst du eine 15-minütige Einweisung in die Bedienung des Bootes.",
    a3Captained:
      "Du brauchst weder Führerschein noch Erfahrung: Die {name} fährt immer mit unserem professionellen Skipper. Du gehst an Bord und genießt die Fahrt.",
    a3Licensed:
      "Ja, für die {name} wird {license} benötigt. Du musst deine gültige Lizenz vor dem Ablegen vorlegen.",
    a3Fallback: "ein gültiger Bootsführerschein",
    q4: "Was ist in der Miete der {name} enthalten?",
    a4Base: "Die Miete umfasst: {items}.",
    a4Empty: "Die Miete umfasst die Grundausstattung des Bootes.",
    a4FuelIncluded: "Der Kraftstoff ist im Preis enthalten.",
    a4FuelNotIncluded:
      "Der Kraftstoff ist nicht im Preis enthalten (wird separat je nach Verbrauch berechnet).",
    qFuel: "Kann der Kraftstoff in der Miete der {name} enthalten sein?",
    aFuel:
      "Ja, aber nur wenn dies vor Abschluss der Miete vereinbart wird: Da unser Skipper eine festgelegte Route fährt, können wir den Verbrauch im Voraus festlegen und dir einen Preis inklusive Kraftstoff anbieten. In diesem Fall liegt der Mietpreis über dem der Standard-Pakete. Ohne vorherige Vereinbarung wird der Kraftstoff separat je nach Verbrauch berechnet.",
    q5: "Wie lautet die Stornierungsbedingung?",
    a5: "Kostenlose Terminänderung bis 7 Tage vor der Ausfahrt (nach Verfügbarkeit). Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Mit gebuchter Schlechtwetter-Garantie kannst du außerdem selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn AEMET am Vortag für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten vorhersagt, auch wenn die Ausfahrt möglich wäre. Außerhalb dieser Fälle werden bestätigte Buchungen mit Anzahlung nicht in Geld erstattet.",
  },
  activitySunset: {
    faqItems: [
      {
        question: "Wann sollte ich zu einem Bootsausflug bei Sonnenuntergang aufbrechen?",
        answer:
          "Wir empfehlen, 2 Stunden vor Sonnenuntergang aufzubrechen. So haben Sie genügend Zeit, entlang der Küste zu fahren, eine schöne Bucht zu finden und es sich vor der goldenen Stunde gemütlich zu machen. Im Sommer (Juni-Juli) brechen Sie gegen 19:00-19:30 Uhr auf. Im Frühling und Herbst gegen 17:30-18:30 Uhr. Unser Team im Hafen teilt Ihnen am Tag Ihrer Abfahrt die genaue Uhrzeit des Sonnenuntergangs mit.",
      },
      {
        question: "Brauche ich einen Bootsführerschein für einen Sonnenuntergangsausflug?",
        answer:
          "Ja: Seit dem 1. Oktober 2026 braucht man zum Steuern mindestens die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich; damit fahren Sie jedes unserer Motorboote. Hat niemand in der Gruppe einen Schein, fahren Sie mit Skipper auf der privaten Tour: Ein Profi steuert das Boot und Sie genießen einfach den Sonnenuntergang.",
      },
      {
        question:
          "Ist es sicher, bei Sonnenuntergang mit dem Boot unterwegs zu sein und bei wenig Licht zurückzukehren?",
        answer:
          "Ja. Alle unsere Boote sind mit Navigationslichtern für den Einsatz bei Dunkelheit ausgestattet. Der Hafen von Blanes ist gut beleuchtet und bei Einbruch der Dunkelheit einfach anzusteuern. Wir empfehlen, spätestens 30 Minuten nach Sonnenuntergang zurückzukehren, wenn es noch hell genug ist. Unser Team informiert Sie über die Rückfahrtroute.",
      },
      {
        question: "Was kostet ein Bootsausflug bei Sonnenuntergang?",
        answer:
          "Der Preis gilt pro Boot, nicht pro Person: Eine 2-stündige Ausfahrt mit einem unserer Motorboote mit Führerschein oder auf der privaten Tour mit Skipper wird unter der ganzen Gruppe geteilt. Auf der Preisseite finden Sie den Tarif jedes Bootes je nach Saison. Das Benzin wird separat nach Verbrauch abgerechnet.",
      },
    ],
    sunsetTimes: [
      {
        month: "April",
        time: "20:15 - 20:30",
        suggestion: "Fahren Sie um 18:30 Uhr los, um die gesamte goldene Stunde zu genießen.",
      },
      {
        month: "Mai",
        time: "20:45 - 21:00",
        suggestion:
          "Fahren Sie um 19:00 Uhr los und erleben Sie den kompletten Sonnenuntergang über dem Meer.",
      },
      {
        month: "Juni",
        time: "21:15 - 21:30",
        suggestion:
          "Fahr um 19:30 Uhr los. Es sind die längsten Sonnenuntergänge des Jahres.",
      },
      {
        month: "Juli",
        time: "21:15 - 21:30",
        suggestion: "Fahren Sie um 19:30 Uhr los, um die warmen Sommerabende zu genießen.",
      },
      {
        month: "August",
        time: "20:45 - 21:00",
        suggestion: "Fahren Sie um 19:00 Uhr los; die Tage werden bereits wieder kürzer.",
      },
      {
        month: "September",
        time: "20:00 - 20:15",
        suggestion: "Fahren Sie um 18:15 Uhr los für das warme Licht des frühen Herbstes.",
      },
      {
        month: "Oktober",
        time: "19:00 - 19:15",
        suggestion: "Fahren Sie um 17:15 Uhr los für die ersten Herbstsonnenuntergänge.",
      },
    ],
    viewpoints: [
      {
        name: "Aussichtspunkt Cala Sant Francesc",
        description:
          "Ankern Sie vor Cala Sant Francesc und beobachten Sie, wie die Sonne hinter den Hügeln von Blanes verschwindet. Die Klippen werden spektakulär vom goldenen Licht erfasst und das Wasser wechselt von Bernstein zu Rosa.",
        distance: "20 Minuten vom Hafen",
      },
      {
        name: "Offenes Meer vor Sa Palomera",
        description:
          "Positionieren Sie das Boot mit Blick auf den markanten Felsen Sa Palomera von Blanes. Wenn die Sonne hinter dem Ort untergeht, bildet der Fels eine dramatische Silhouette vor dem orangefarbenen Himmel.",
        distance: "10 Minuten vom Hafen",
      },
      {
        name: "Küstenabschnitt zwischen Blanes und Lloret",
        description:
          "Die Küste zwischen Blanes und Lloret de Mar bietet freien Blick nach Westen. Keine Gebäude, keine Menschenmassen: nur du, das Meer und ein fantastischer Sonnenuntergang.",
        distance: "25 Minuten vom Hafen",
      },
    ],
    romanticIdeas: [
      {
        title: "Bringen Sie ein Picknick mit",
        description:
          "Bereiten Sie Käse, Aufschnitt, Oliven, Brot und eine Flasche Cava oder Wein vor. Genießen Sie den Aperitif in einer Bucht schaukelnd, während der Himmel seine Farbe wechselt.",
      },
      {
        title: "Musik an Bord",
        description:
          "Nehmen Sie einen kleinen Bluetooth-Lautsprecher mit einer ausgewählten Playlist mit. Sanfter Jazz, Akustikgitarre oder entspannende elektronische Musik passen perfekt zur goldenen Stunde.",
      },
      {
        title: "Halten Sie den Moment fest",
        description:
          "Das Licht der goldenen Stunde (30-60 Minuten vor Sonnenuntergang) ist am schmeichelhaftesten für Fotos. Nutzen Sie den Porträtmodus Ihres Smartphones für spektakuläre Ergebnisse.",
      },
      {
        title: "Baden Sie zur goldenen Stunde",
        description:
          "Nehmen Sie kurz vor Sonnenuntergang ein Bad. Das Wasser ist am späten Nachmittag wärmer und Schwimmen im goldenen Licht ist ein unvergessliches Erlebnis.",
      },
    ],
    heroTitle: "Bootsausflug bei Sonnenuntergang ab Blanes",
    heroDescription:
      "Erleben Sie den Sonnenuntergang über der Costa Brava vom Deck Ihres eigenen Bootes aus. Fahren Sie vom Hafen Blanes ab, navigieren Sie zwischen versteckten Buchten und genießen Sie das magischste Licht des Tages über dem Mittelmeer. Mit dem Titulín auf einem unserer Motorboote oder mit Skipper auf der privaten Tour.",
    badgeGoldenHour: "Aussicht zur goldenen Stunde",
    badgeDuration: "2 Stunden empfohlen",
    badgeCouples: "Perfekt für Paare",
    whyTitle: "Warum ein Bootsausflug bei Sonnenuntergang ab Blanes",
    whyGoldenHourTitle: "Die goldene Stunde des Mittelmeers",
    whyGoldenHourDesc:
      "Es ist etwas Außergewöhnliches, den Sonnenuntergang vom Meer aus zu sehen. Das Licht wird golden, dann bernsteinfarben, dann rosa. Die Klippen der Costa Brava leuchten, als stünden sie in Flammen. Das Wasser verwandelt sich in einen Spiegel, der alle Farben des Himmels widerspiegelt. Es ist die Art von Erlebnis, die einen Urlaub unvergesslich macht.",
    whyPrivateTitle: "Ihr ganz privates Erlebnis",
    whyPrivateDesc:
      "Anders als bei Gruppen-Sonnenuntergangstouren gehört das Boot nur Ihnen. Sie entscheiden, wo Sie ankern, wie lange Sie bleiben und was Sie an Bord mitbringen. Kein Reiseleiter, der Sie drängt, keine anderen Touristen. Nur Sie und das Mittelmeer in seinem schönsten Moment.",
    whyAffordableTitle: "Mit Titulín oder mit Skipper",
    whyAffordableDesc:
      "Mit der Licencia de Navegación, an 1 Tag ohne Prüfung erhältlich, fahren Sie jedes unserer Motorboote mit bis zu 7 Plätzen. Der Preis gilt pro Boot, nicht pro Person, und geteilt durch die Gruppe ist er günstig. Wenn Sie lieber nicht selbst steuern, bringt Sie die private Tour mit Skipper zu den schönsten Aussichten.",
    whyTemperatureTitle: "Perfekte Abendtemperatur",
    whyTemperatureDesc:
      "Am späten Nachmittag hat sich die Tageshitze gelegt. Die Meeresbrise hält Sie angenehm kühl. Das Wasser ist nach einem Tag voller Sonneneinstrahlung am wärmsten. Es ist der ideale Moment, um im Wasser zu sein – ob zum Schwimmen, Treiben oder einfach zuzuschauen, wie der Himmel die Farben wechselt.",
    viewpointsTitle: "Die besten Sonnenuntergangsaussichten vom Meer",
    sunsetTimesTitle: "Sonnenuntergangszeiten und Abfahrtsempfehlungen",
    sunsetTimesTableMonth: "Monat",
    sunsetTimesTableTime: "Sonnenuntergangszeit",
    sunsetTimesTableDeparture: "Empfohlene Abfahrt",
    sunsetTimesNote:
      "Die Zeiten sind Näherungswerte und variieren von Woche zu Woche leicht. Unser Team im Hafen teilt Ihnen am Tag Ihrer Abfahrt die genaue Sonnenuntergangszeit mit und empfiehlt die beste Abfahrtsstunde.",
    romanticIdeasTitle: "Ideen, um den Moment besonders zu machen",
    whatToBringTitle: "Was Sie zum Sonnenuntergangsausflug mitbringen sollten",
    whatToBringEssentials: "Unverzichtbar",
    whatToBringEssentialItems: [
      "Leichte Jacke oder Pullover (es kühlt nach dem Sonnenuntergang ab)",
      "Sonnenbrille (die tiefstehende Sonne kann blenden)",
      "Handy oder Kamera für Fotos",
      "Badeanzug, falls Sie zur goldenen Stunde schwimmen möchten",
    ],
    whatToBringNice: "Empfehlenswert",
    whatToBringNiceItems: [
      "Picknick oder Aperitif: Käse, Aufschnitt, Oliven",
      "Wein, Cava oder Getränke in einer Kühltasche",
      "Bluetooth-Lautsprecher für Musik",
      "Handtücher, falls Sie schwimmen möchten",
    ],
    exploreMore: "Weitere Erlebnisse entdecken",
    linkNoLicense: "Boote mit Führerschein",
    linkSnorkel: "Schnorchelausflug",
    linkPrices: "Preise und Tarife",
    linkBlanes: "Info zum Hafen Blanes",
    linkRoutes: "Seerouten",
    faqTitle: "Häufig gestellte Fragen",
    ctaTitle: "Ihren Bootsausflug bei Sonnenuntergang ab Blanes buchen",
    ctaDescription:
      "Die magischste Art, einen Tag an der Costa Brava zu beenden. Abfahrten vom Hafen Blanes von April bis Oktober, mit dem Titulín oder mit Skipper.",
    ctaWhatsApp: "Per WhatsApp buchen",
    ctaViewBoats: "Verfügbare Boote ansehen",
    breadcrumbHome: "Startseite",
    breadcrumbSunset: "Bootsausflug bei Sonnenuntergang",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Kann ich Schnorchelausrüstung mit dem Boot mieten?",
        answer:
          "Ja. Wir bieten Schnorchelsets (Maske, Schnorchel und Flossen) für 7,50 € pro Person an. Die Ausrüstung wird beim Einsteigen abgeholt und am Ende der Miete zurückgegeben. Sie können auch Ihre eigene Ausrüstung ohne zusätzliche Kosten mitbringen.",
      },
      {
        question: "Wann ist die beste Zeit zum Schnorcheln in Blanes?",
        answer:
          "Von Juni bis September liegt die Wassertemperatur zwischen 22 und 26 Grad, ideal zum Schnorcheln ohne Neoprenanzug. Die beste Sicht hat man im Juni und September, wenn es weniger Besucher gibt und das Wasser ruhiger ist. Im Juli und August ist das Wasser wärmer, aber an windigen Tagen kann es mehr Wellengang geben.",
      },
      {
        question: "Ist Schnorcheln vom Boot aus ohne Erfahrung sicher?",
        answer:
          "Absolut. Vor der Abfahrt geben wir Ihnen eine 15-minütige Sicherheitseinweisung, in der wir erklären, wie man das Boot richtig ankert. Alle Boote sind mit Schwimmwesten ausgestattet. Wir empfehlen Anfängern das Schnorcheln in geschützten Buchten wie Cala Sant Francesc.",
      },
      {
        question: "Wie viele Buchten kann ich bei einem Schnorchelausflug besuchen?",
        answer:
          "In 2 Stunden können Sie 1-2 Buchten mit ausreichend Zeit zum Schnorcheln besuchen. In 4 Stunden können Sie eine komplette Route mit 3-4 Buchten machen. Wir empfehlen mindestens 3 Stunden, um das Schnorcheln und die Bootsfahrt in Ruhe zu genießen.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 Minuten vom Hafen",
        depth: "2-8 Meter",
        highlights:
          "Neptungras, Geißbrassen, Brandbrassen, Seesterne. Gemischter Sand- und Felsuntergrund mit ausgezeichneter Sicht.",
        ideal: "Ideal für Anfänger und Familien dank kristallklarem Wasser und geringer Strömung.",
      },
      {
        name: "Cala Bona",
        distance: "15 Minuten vom Hafen",
        depth: "3-10 Meter",
        highlights:
          "Felsformationen, junge Zackenbarsche, Kraken, Nacktschnecken. Unterwasserwände mit reichem Meeresleben.",
        ideal:
          "Perfekt für fortgeschrittenes Schnorcheln. Boot ankern und die felsige Küste erkunden.",
      },
      {
        name: "Cala Treumal",
        distance: "25 Minuten vom Hafen",
        depth: "2-6 Meter",
        highlights:
          "Neptungraswiesen, Seepferdchen (geschützte Art), Schwärme von Riffbarschen und Lippfischen.",
        ideal:
          "Die ruhigste Bucht für entspanntes Schnorcheln. Türkisfarbenes Wasser und wenig Andrang.",
      },
    ],
    recommendedBoats: [
      {
        name: "Private Tour mit Skipper (bis zu 6 Personen)",
        duration: "2-4 Stunden empfohlen",
        price: "Skipper inklusive",
        description:
          "Unser Skipper bringt Sie zu den Buchten mit der besten Sicht des Tages und ankert, damit Sie direkt ins Wasser springen können. Niemand in der Gruppe braucht einen Bootsführerschein.",
      },
      {
        name: "Boote mit Führerschein (6-7 Personen)",
        duration: "4-6 Stunden empfohlen",
        price: "Ab 90 €/Stunde",
        description:
          "Größere Reichweite für den Besuch mehrerer Buchten in einem Ausflug. Ideal für Gruppen, die Schnorcheln mit einer Fahrt nach Lloret oder Tossa verbinden möchten.",
      },
    ],
    depthLabel: "Tiefe:",
    heroTitle: "Schnorchel-Bootsausflug ab Blanes",
    heroDescription:
      "Entdecken Sie die Unterwasserwelt der Costa Brava von unseren Booten im Hafen von Blanes aus. Fahren Sie zu den schönsten Buchten, ankern Sie und tauchen Sie in kristallklares Wasser mit einer Sicht von bis zu 15 Metern ein. Schnorchelausrüstung verfügbar für 7,50 €/Person.",
    badgeSpots: "3 Schnorchelbuchten",
    badgeVisibility: "Sicht 10-15m",
    badgeDuration: "2-4 Stunden empfohlen",
    whyTitle: "Warum vom Boot aus schnorcheln",
    whyAccessTitle: "Zugang zu unerreichbaren Buchten",
    whyAccessDesc:
      "Die besten Schnorchelbuchten an der Costa Brava haben keinen Straßenzugang oder erfordern lange Fußmärsche. Vom Boot aus kommen Sie direkt an, ankern wenige Meter vom Ufer entfernt und springen ins Wasser. Keine Menschenmassen, kein Laufen mit der Ausrüstung in der Sonne.",
    whyBaseTitle: "Ihre eigene schwimmende Basis",
    whyBaseDesc:
      "Das Boot ist Ihr Bezugspunkt im Wasser. Sie können Handtücher, Essen und Getränke an Bord lassen. Ruhen Sie sich zwischen den Tauchgängen aus, trocknen Sie in der Sonne an Deck und wechseln Sie die Bucht, wann immer Sie wollen, in wenigen Minuten.",
    whyMultiTitle: "Mehrere Spots in einer Ausfahrt",
    whyMultiDesc:
      "Bei einer 3-4-stündigen Ausfahrt können Sie 2-3 verschiedene Buchten besuchen. Jede hat ein eigenes Ökosystem: Posidonia-Wiesen, felsige Böden, senkrechte Wände. Es ist wie drei Schnorchelausflüge in einem.",
    whyNoExpTitle: "Mit Titulín oder mit Skipper",
    whyNoExpDesc:
      "Mit dem Titulín, an 1 Tag ohne Prüfung erhältlich, steuern Sie eines unserer Motorboote, und vor der Abfahrt erklären wir Ihnen das Boot in 15 Minuten. Hat niemand in der Gruppe einen Schein, bringt Sie die Tour mit Skipper zu den Buchten. Schnorcheln ist die zugänglichste Wasseraktivität: Sie brauchen nur Maske, Schnorchel und Lust zu entdecken.",
    spotsTitle: "Beste Schnorchelbuchten in der Nähe von Blanes",
    equipmentTitle: "Schnorchelausrüstung inklusive und verfügbar",
    includedTitle: "Bei jedem Boot inbegriffen",
    includedItems: [
      "Rettungswesten für alle Passagiere",
      "Badeleiter zum Ein- und Aussteigen ins Wasser",
      "Sonnensegel / Bimini für Schatten an Deck",
      "Anker zum Ankern in den Buchten",
    ],
    rentalTitle: "Zusätzliche Miete: 7,50 €/Person",
    rentalItems: [
      "Hochwertige Schnorchelmaske",
      "Schnorchel mit Wasserstopp-Ventil",
      "Verstellbare Flossen (verschiedene Größen verfügbar)",
      "Sie können auch Ihre eigene Ausrüstung mitbringen",
    ],
    boatsTitle: "Empfohlene Boote zum Schnorcheln",
    routeTitle: "Empfohlene Schnorchelroute (3 Stunden)",
    routeSteps: [
      {
        title: "Hafen von Blanes - Abfahrt",
        desc: "15-minütige Einweisung, Abholung der Schnorchelausrüstung. Abfahrt nach Norden entlang der Küste.",
      },
      {
        title: "Cala Bona - Erster Halt (45 Min.)",
        desc: "Ankern und Schnorcheln zwischen Felsformationen. Suchen Sie nach Kraken in den Spalten und beobachten Sie die Schwärme von Mönchsfischen.",
      },
      {
        title: "Cala Sant Francesc - Zweiter Halt (45 Min.)",
        desc: "Das Kronjuwel. Posidonia-Wiese mit Geißbrassen, Brandbrassen und Seesternen. Kristallklares Wasser und weißer Sandboden.",
      },
      {
        title: "Rückkehr zum Hafen von Blanes",
        desc: "Rückfahrt mit Blick auf die Küste. Rückgabe der Schnorchelausrüstung im Hafen.",
      },
    ],
    exploreTitle: "Entdecken Sie weitere Aktivitäten und Services",
    linkNoLicense: "Private Tour mit Skipper",
    linkLicensed: "Boote mit Führerschein",
    linkFamilies: "Boote für Familien",
    linkPrices: "Preise und Tarife",
    linkRoutes: "Seerouten",
    ctaTitle: "Buchen Sie Ihren Schnorchelausflug ab Blanes",
    ctaDescription:
      "Wählen Sie Ihr Boot, fügen Sie die Schnorchelausrüstung hinzu und entdecken Sie die Unterwasserwelt der Costa Brava. Abfahrten vom Hafen von Blanes von April bis Oktober.",
    ctaWhatsApp: "Per WhatsApp buchen",
    ctaViewBoats: "Verfügbare Boote ansehen",
    faqTitle: "Häufige Fragen zum Schnorcheln per Boot",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "Ab welchem Alter dürfen Kinder mit an Bord?",
        answer:
          "Es gibt kein Mindestalter. Babys und Kinder jeden Alters sind willkommen. Alle Minderjährigen müssen während der Fahrt eine zugelassene Schwimmweste tragen. Für Babys empfehlen wir kurze Ausflüge von 1-2 Stunden und ruhige Seetage.",
      },
      {
        question: "Brauche ich einen Bootsführerschein, um ein Familienboot zu mieten?",
        answer:
          "Ja: Seit dem 1. Oktober 2026 verlangt das Gesetz für die Miete jedes Motorboots mindestens die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich. Hat niemand in der Familie einen Schein, ist die private Tour mit Skipper die Lösung: Ein Profi steuert das Boot.",
      },
      {
        question: "Was ist im Mietpreis enthalten?",
        answer:
          "Der Preis beinhaltet Versicherung, Schwimmwesten für alle (einschließlich Kinder) und die Einweisung ins Boot vor der Abfahrt. Das Benzin wird separat nach Verbrauch abgerechnet, und die Schnorchelausrüstung kostet extra (7,50 €/Person).",
      },
      {
        question: "Was sollten wir für einen Bootsausflug mit Kindern mitnehmen?",
        answer:
          "Wir empfehlen mitzubringen: Sonnencreme mit hohem Lichtschutzfaktor (wasserfest), Kappen oder Hüte, reichlich Wasser, Snacks oder Picknick, Handtücher, Badesachen und Wechselkleidung. Optional: Unterwasserkamera, Strandspielzeug und eigene Schnorchelausrüstung.",
      },
    ],
    safetyFeatures: [
      {
        title: "Kinder-Schwimmwesten",
        description:
          "Alle Boote sind mit zugelassenen Schwimmwesten für Kinder jeden Alters und jeder Größe ausgestattet. Kinder müssen diese während der Fahrt tragen.",
      },
      {
        title: "Umfassende Sicherheitseinweisung",
        description:
          "Vor der Abfahrt nehmen wir uns 15 Minuten Zeit, um die Bedienung des Bootes, die sicheren Fahrtgebiete und die Grundregeln zu erklären. Wir beantworten alle Fragen vor dem Ablegen.",
      },
      {
        title: "Stabile und geräumige Boote",
        description:
          "Unsere Motorboote haben einen Fiberglasrumpf, sind stabil und geräumig, mit 6 oder 7 Plätzen. Wenn Sie lieber nicht selbst steuern, übernimmt das auf der privaten Tour unser Skipper.",
      },
      {
        title: "Geschütztes Fahrgebiet",
        description:
          "Die Küste zwischen Blanes und Lloret bietet vom Wellengang geschützte Buchten. Wir empfehlen ruhige Buchten, in denen Kinder sicher baden können.",
      },
    ],
    familyRoutes: [
      {
        name: "Kurze Familienroute (2 Stunden)",
        stops: ["Hafen von Blanes", "Cala Sant Francesc", "Rückfahrt"],
        description:
          "Ideal für Familien mit kleinen Kindern. Kurze Fahrt zu einer geschützten Bucht mit flachem, kristallklarem Wasser. Zeit zum Baden, sanftem Schnorcheln und Picknick an Bord.",
        price: "2 Std., mit Titulín oder mit Skipper",
        tip: "Perfekt für die erste Bootserfahrung mit Kindern. Die Bucht hat einen Sandbereich und ruhiges Wasser.",
      },
      {
        name: "Große Familienroute (4 Stunden)",
        stops: [
          "Hafen von Blanes",
          "Cala Bona",
          "Cala Sant Francesc",
          "Strand von Fenals",
          "Rückfahrt",
        ],
        description:
          "Das komplette Erlebnis für Familien. Drei Stopps mit ausreichend Zeit, um jede Bucht zu erkunden. Kombiniert Baden, Schnorcheln, Picknick und spektakuläre Ausblicke auf die Küste.",
        price: "4 Std., mit Titulín oder mit Skipper",
        tip: "Empfohlen für Kinder ab 4 Jahren. Essen, Wasser, Sonnencreme und Mützen mitbringen.",
      },
    ],
    heroTitle: "Bootsverleih für Familien an der Costa Brava",
    heroDescription:
      "Ein sicheres und spaßiges Abenteuer für die ganze Familie. Motorboote mit Führerschein ab dem Hafen von Blanes, die Sie mit dem Titulín steuern, oder die private Tour mit Skipper, mit Kinder-Schwimmwesten und geschützten Buchten, die perfekt für Kinder sind.",
    badgeNoLicense: "Titulín oder Skipper",
    badgeKidsVests: "Kinder-Schwimmwesten inklusive",
    badgeFuel: "Ruhige Buchten für Kinder",
    whyTitle: "Warum es perfekt für Familien ist",
    whyMemoriesTitle: "Ein Erlebnis, das sie immer in Erinnerung behalten werden",
    whyMemoriesDesc:
      "Ein Boot als Familie zu mieten ist viel mehr als eine Fahrt über das Meer. Es bedeutet, gemeinsam versteckte Buchten zu entdecken, Fische unter Wasser zu beobachten, ein Picknick auf türkisblauem Wasser zu genießen und Erinnerungen zu schaffen, von denen die Kinder noch jahrelang erzählen werden. An der Costa Brava bietet die Küste zwischen Blanes und Lloret die perfekte Kulisse.",
    whyNoStressTitle: "Kein Stress, keine Komplikationen",
    whyNoStressDesc:
      "Mit dem Titulín, an 1 Tag ohne Prüfung erhältlich, steuern Sie selbst, und vor der Abfahrt erklären wir Ihnen das Boot in 15 Minuten. Wenn Sie komplett abschalten möchten, steuert auf der privaten Tour unser Skipper. Sie müssen nur mit Lust auf Spaß kommen.",
    whyCalmCovesTitle: "Ruhige Buchten für Kinder",
    whyCalmCovesDesc:
      "Wir empfehlen geschützte Buchten mit flachem, wellenfreiem Wasser. Cala Sant Francesc hat einen Sanduntergrund, ideal für sicheres Baden für Kinder. Cala Bona bietet kristallklares Wasser, perfekt für erste Schnorchelerlebnisse.",
    whyFlexTitle: "Volle Flexibilität",
    whyFlexDesc:
      "Sie bestimmen das Tempo. Wenn die Kinder länger in einer Bucht bleiben wollen, kein Problem. Wenn jemand müde wird, fahren wir zurück. Keine festen Zeiten, keine Pflichtrouten. Es ist Ihr Boot, Ihr Plan, Ihr Tag auf dem Meer.",
    safetyTitle: "Sicherheit für die ganze Familie",
    routesTitle: "Empfohlene Routen für Familien",
    stopsLabel: "Stopps:",
    tipLabel: "Tipp:",
    whatToBringTitle: "Was Sie für einen Tag auf dem Boot mit Kindern mitnehmen sollten",
    essentialTitle: "Unverzichtbar",
    essentialItems: [
      "Sonnencreme LSF 50+ wasserfest",
      "Viel Wasser (mindestens 1 Liter pro Person)",
      "Kappen oder Hüte zum Sonnenschutz",
      "Handtücher",
    ],
    recommendedTitle: "Empfohlen",
    recommendedItems: [
      "Snacks oder vorbereitetes Picknick",
      "UV-Shirts für Kinder",
      "Sonnenbrille mit Halteschnur",
      "Trockene Kleidung für die Rückfahrt",
    ],
    optionalTitle: "Optional",
    optionalItems: [
      "Unterwasserkamera oder wasserdichte Handyhülle",
      "Eigene Schnorchelausrüstung",
      "Kleine Kühlbox mit Eis",
      "Aufblasbare Strandspielzeuge",
    ],
    exploreTitle: "Entdecken Sie mehr über unsere Angebote",
    linkNoLicense: "Boote mit Führerschein",
    linkSnorkel: "Schnorchelausflug",
    linkPrices: "Preise und Tarife",
    linkBlanes: "Hafen von Blanes",
    linkRoutes: "Seerouten",
    ctaTitle: "Ein Boot für die ganze Familie buchen",
    ctaDescription:
      "Stabile, geräumige Boote, mit dem Titulín oder mit Skipper. Der perfekte Plan für einen Familientag an der Costa Brava. Abfahrten vom Hafen von Blanes von April bis Oktober.",
    ctaWhatsApp: "Per WhatsApp buchen",
    ctaViewBoats: "Boote mit Führerschein ansehen",
    faqTitle: "Häufig gestellte Fragen zu Familienbooten",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Ist Angelausrüstung in den Booten enthalten?",
        answer:
          "Nein. Sie müssen Ihre eigene Angelausrüstung mitbringen (Ruten, Rollen, Köder, Köderfische). Unsere Boote stellen die Navigationsplattform bereit, beinhalten jedoch kein Angelmaterial. In Blanes gibt es Schiffszubehörgeschäfte in Hafennähe, wo Sie frischen Köder und Grundausstattung kaufen können.",
      },
      {
        question: "Benötige ich einen Angelschein, um vom Boot aus zu angeln?",
        answer:
          "Ja. Für das Freizeitangeln auf See benötigen Sie den maritimen Freizeitangelschein der Generalitat de Catalunya. Sie können ihn online auf gencat.cat für ca. 14 € erwerben (Gültigkeit 2 Jahre). Er unterscheidet sich vom Bootsführerschein: Der Angelschein ist zum Angeln, der Bootsführerschein zum Führen des Bootes.",
      },
      {
        question: "Welches Boot brauche ich zum Meeresangeln?",
        answer:
          "Zum Angeln nutzen wir unsere führerscheinpflichtigen Boote, die Sie mit der Licencia de Navegación (Titulín) oder einem höheren Schein steuern. Sie eignen sich für das Grundangeln in nahen Buchten (Wolfsbarsche, Goldbrassen) und, im Rahmen Ihres Scheins, für Fahrten in offenere Gewässer (Bernsteinmakrelen, Schleppangeln). Kontaktieren Sie uns per WhatsApp und wir beraten Sie entsprechend Ihrer Erfahrung.",
      },
      {
        question: "Welche Fischereivorschriften gelten an der Costa Brava?",
        answer:
          "Das Freizeitangeln in Catalunya hat Fangbeschränkungen: maximal 5 kg pro Person und Tag (außer wenn ein einzelnes Exemplar dieses Gewicht überschreitet). Es gibt Mindestgrößen je Art (Wolfsbarsch 36 cm, Goldbrasse 20 cm). Das Angeln in Meeresschutzgebieten und Badezonen ist verboten. Einige Techniken wie das Harpunenfischen erfordern eine spezielle Lizenz.",
      },
    ],
    fishSpecies: [
      {
        name: "Wolfsbarsch (Dicentrarchus labrax)",
        season: "Ganzjährig, am besten im Herbst und Winter",
        where: "Felsige Zonen in Küstennähe, Flussmündungen",
        technique: "Spinnfischen mit Kunstködern, Schleppangeln",
      },
      {
        name: "Goldbrasse (Sparus aurata)",
        season: "Frühling und Sommer",
        where: "Sand- und Seegrasböden in Küstennähe",
        technique: "Grundangeln mit Naturköder (Wurm, Garnele)",
      },
      {
        name: "Große Bernsteinmakrele (Seriola dumerili)",
        season: "Juni bis Oktober",
        where: "Offene Gewässer, 2-5 Meilen von der Küste",
        technique: "Jigging, Schleppangeln mit großen Kunstködern",
      },
      {
        name: "Zahnbrasse (Dentex dentex)",
        season: "Frühling und Herbst",
        where: "Felsiger Grund zwischen 20-60 m Tiefe",
        technique: "Grundangeln, leichtes Jigging",
      },
      {
        name: "Kalmar (Loligo vulgaris)",
        season: "Herbst und Winter (September-Februar)",
        where: "Sandböden in der Nähe von Seegraswiesen",
        technique: "Angeln mit Tintenfischködern",
      },
    ],
    recommendedBoats: [
      {
        type: "Boote mit Lizenz",
        capacity: "6-7 Personen",
        autonomy: "Größere Reichweite und Aktionsradius",
        price: "Ab 90 €/Stunde (Benzin nicht inkludiert)",
        advantages: [
          "Zugang zu weiter entfernten Angelgebieten (5+ Meilen)",
          "Mehr Leistung für Schlepp- und Jigging-Angeln",
          "Viel Platz für Angelausrüstung",
          "Möglichkeit, auch bei bewegterer See auszufahren",
        ],
        recommendation: "Empfohlen für erfahrene Angler, die in offenen Gewässern fischen möchten.",
      },
    ],
    fishingSpots: [
      {
        name: "Felsen von Sa Palomera",
        distance: "10 Minuten vom Hafen",
        target: "Wolfsbarsche, Geißbrassen, Meerbrassen",
        description:
          "Die Felsformationen vor Sa Palomera sind ein Klassiker für Küsten-Spinnfischen. Grund zwischen 5-15 Metern mit reichem Leben.",
      },
      {
        name: "Gebiet Cala Bona - Cala Sant Francesc",
        distance: "15-20 Minuten vom Hafen",
        target: "Goldbrassen, Zahnbrassen, Kraken",
        description:
          "Gemischter Fels- und Sandgrund zwischen 10-25 Metern. Hervorragend zum Grundangeln mit Naturköder.",
      },
      {
        name: "Offene Gewässer vor Blanes",
        distance: "30-45 Minuten vom Hafen",
        target: "Bernsteinmakrelen, Bonitos, Goldmakrelen",
        description:
          "3-5 Meilen von der Küste, Tiefen von 40-80 Metern. Nur mit Booten mit Lizenz erreichbar. Jigging und Schleppangeln.",
      },
    ],
    heroTitle: "Angeln vom Boot in Blanes – Costa Brava",
    heroDescription:
      "Mieten Sie ein Boot im Hafen von Blanes und fahren Sie in den Gewässern der Costa Brava angeln. Wolfsbarsche, Goldbrassen, Bernsteinmakrelen und mehr. Boote mit Führerschein, die Sie mit dem Titulín oder einem höheren Schein steuern. Bringen Sie Ihre Ausrüstung mit, wir stellen das Boot.",
    badgeSpecies: "5+ Zielarten",
    badgeLicense: "Mit Titulín oder höher",
    badgeDuration: "4–6 Stunden empfohlen",
    whyTitle: "Warum von Blanes aus angeln",
    whyLocationTitle: "Strategische Lage",
    whyLocationDesc:
      "Blanes liegt an dem Punkt, wo die Küste ihren Charakter wechselt: im Süden die Sandstrände des Maresme, im Norden die felsige Küste der Costa Brava. Dieser Übergang schafft eine außergewöhnliche Vielfalt mariner Lebensräume für den Angelsport: Sandböden, Posidonia-Wiesen, Felsformationen und offenes Wasser – alles in weniger als 30 Minuten Fahrtzeit erreichbar.",
    whyPortTitle: "Bequemer und gut ausgestatteter Hafen",
    whyPortDesc:
      "Der Hafen von Blanes bietet kostenlose Parkplätze, eine Schiffstankstelle und Geschäfte, wo Sie frischen Köder kaufen können. Sie legen ab und sind in 10 Minuten bereits in ertragreichen Angelgebieten. Nach der Rückkehr können Sie den Fang reinigen und in den Hafenrestaurants essen.",
    whyVarietyTitle: "Artenvielfalt",
    whyVarietyDesc:
      "Die Gewässer vor Blanes beherbergen eine große Artenvielfalt. Küstennah finden Sie Wolfsbarsche, Goldbrassen, Geißbrassen und Meerbrassen. Etwas weiter draußen in offenen Gewässern: Bernsteinmakrelen, Bonitos und Zahnbrassen. Im Herbst und Winter ist der Tintenfischfang mit Potera ausgezeichnet.",
    whySeasonTitle: "Verlängerte Saison",
    whySeasonDesc:
      "Obwohl die Bootsverleih-Saison von April bis Oktober geht, bietet jeder Monat seine eigenen Angelmöglichkeiten. Frühling für Goldbrassen, Sommer für Bernsteinmakrelen, Herbst für Tintenfische und Zahnbrassen. In Blanes gibt es immer etwas zu fangen.",
    speciesTitle: "Arten, die Sie in Blanes fangen können",
    seasonLabel: "Saison:",
    whereLabel: "Wo:",
    techniqueLabel: "Technik:",
    boatsTitle: "Empfohlene Boote zum Angeln",
    spotsTitle: "Angelgebiete ab Blanes",
    targetLabel: "Zielarten:",
    regulationsTitle: "Angelvorschriften und -regelungen",
    licenseTitle: "Angelschein Pflicht",
    licenseDesc:
      "Um vom Boot aus auf See zu angeln, benötigen Sie den maritimen Freizeitangelschein der Generalitat de Catalunya. Sie können ihn online auf gencat.cat für ca. 14 € erwerben (Gültigkeit 2 Jahre).",
    catchLimitsTitle: "Fangbeschränkungen",
    catchLimitsItems: [
      "Maximal 5 kg pro Person und Tag",
      "Übersteigt ein einzelnes Exemplar 5 kg, gilt es als Tageskontingent",
      "Maximal 2 Ruten pro Person",
    ],
    minSizesTitle: "Wichtigste Mindestgrößen",
    minSizesItems: [
      "Wolfsbarsch: 36 cm",
      "Goldbrasse: 20 cm",
      "Zahnbrasse: 35 cm",
      "Bernsteinmakrele: 40 cm",
    ],
    prohibitedTitle: "Verbotene Zonen",
    prohibitedDesc:
      "Das Angeln in ausgeschilderten Badegebieten, Meeresschutzgebieten und innerhalb von Häfen ist verboten. Halten Sie stets die Bojen- und Schutzzonenkennzeichnungen ein.",
    equipmentTitle: "Angelausrüstung: Bringen Sie Ihre eigene mit",
    whatToBringTitle: "Was Sie mitbringen sollten",
    whatToBringItems: [
      "Ruten und Rollen (Spinning, Jigging oder Grundangeln)",
      "Kunstköder, Blei und Haken",
      "Frischer Köder (erhältlich in Hafengeschäften)",
      "Kühlbox mit Eis für den Fang",
      "Angelzange und Messer",
    ],
    whereBaitTitle: "Wo Sie in Blanes Köder kaufen können",
    whereBaitDesc:
      "In der Nähe des Hafens von Blanes gibt es mehrere Schiffsausrüster, wo Sie frischen Köder (Amerikanerwurm, Koreanerwurm, Garnele) und Grundangelmaterial kaufen können. Wir empfehlen, den Köder am selben Tag der Abfahrt zu kaufen, um maximale Frische zu gewährleisten.",
    recommendationsTitle: "Empfehlungen",
    recommendationsDesc:
      "Bringen Sie Sonnencreme, viel Wasser, Kappe und polarisierte Sonnenbrille mit (helfen, Fische im Wasser zu sehen). Ein langärmeliges Shirt schützt während der Angelstunden vor der Sonne. Vergessen Sie nicht, den Angelschein ausgedruckt oder auf dem Handy dabei zu haben.",
    exploreTitle: "Weitere Aktivitäten und Angebote entdecken",
    linkLicensed: "Boote mit Führerschein",
    linkNoLicense: "Was der Titulín ist",
    linkSnorkel: "Schnorchelausflug",
    linkPrices: "Preise und Tarife",
    linkBlanes: "Hafen von Blanes",
    ctaTitle: "Ihr Boot zum Angeln in Blanes buchen",
    ctaDescription:
      "Bringen Sie Ihre Ausrüstung mit – wir stellen das Boot. Wolfsbarsche, Goldbrassen, Bernsteinmakrelen und mehr warten in den Gewässern der Costa Brava. Abfahrten vom Hafen von Blanes.",
    ctaWhatsApp: "Per WhatsApp buchen",
    ctaViewBoats: "Boote mit Führerschein ansehen",
    faqTitle: "Häufig gestellte Fragen zum Angeln vom Boot",
  },
  faqPage: {
    schemaName: "Häufig gestellte Fragen - Bootsvermietung in Blanes",
    schemaDescription: "Antworten auf alle Fragen zur Bootsvermietung in Blanes, Costa Brava",
    whatsappGenericMessage:
      "Hallo, ich habe eine Frage zur Bootsvermietung. Können Sie mir helfen?",
    contactTitle: "Weitere Fragen?",
    contactDesc:
      "Falls Sie die gesuchte Antwort nicht gefunden haben, sind wir für Sie da. Unser Team antwortet schnell und hilft Ihnen gerne bei allen Fragen weiter.",
    contactWhatsApp: "Per WhatsApp anfragen",
    contactBooking: "Direkt buchen",
    searchPlaceholder: "Suche: Kaution, Haustiere…",
    searchCount: "{n} Antworten",
    searchCountOne: "1 Antwort",
    searchEmpty: "Zu „{q}“ haben wir nichts gefunden. Frag uns, wir antworten per WhatsApp.",
    searchClear: "Suche löschen",
    categories: {
      all: "Alle",
      reservas: "Buchungen und Preise",
      comparativas: "Vergleiche und Empfehlungen",
      licencias: "Lizenzen und Anforderungen",
      incluye: "Was ist inbegriffen",
      navegacion: "Navigation und Sicherheit",
      practica: "Praktische Informationen",
      temporada: "Saison",
    },
    items: {
      precios: {
        question: "Wie hoch sind die Mietpreise?",
        answer:
          "Unsere Preise variieren je nach Boot und Mietdauer. Boote mit Führerschein ab {licBaja2h}€ ohne Benzin (2h, 4h, 8h). Private Tour mit Skipper ab {excursionBaja2h}€ für 2 Stunden.",
      },
      reserva: {
        question: "Wie kann ich eine Buchung vornehmen?",
        answer:
          "Eine Buchung ist ganz einfach: 1) Wählen Sie Ihr Lieblingsboot, 2) Wählen Sie Datum, Uhrzeit und Dauer, 3) Geben Sie Ihre Daten und Extras ein, 4) Senden Sie Ihre Anfrage, 5) Wir bestätigen die Verfügbarkeit per WhatsApp und die Zahlung erfolgt direkt bei uns (keine Online-Zahlung).",
      },
      pago: {
        question: "Welche Zahlungsmethoden akzeptieren Sie?",
        answer:
          "Wir akzeptieren Kredit-/Debitkarte (Visa, Mastercard), Banküberweisung, Bargeld (nur im Hafen, vor Abfahrt) und Bizum (für spanische Kunden). Zur Bestätigung der Buchung ist eine Anzahlung von 50€ erforderlich.",
      },
      cancelacion: {
        question: "Wie lautet die Stornierungsbedingung?",
        answer:
          "Kostenlose Terminänderung bis 7 Tage vor der Ausfahrt (nach Verfügbarkeit). Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Mit gebuchter Schlechtwetter-Garantie kannst du außerdem selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn AEMET am Vortag für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten vorhersagt, auch wenn die Ausfahrt möglich wäre. Außerhalb dieser Fälle werden bestätigte Buchungen mit Anzahlung nicht in Geld erstattet.",
      },
      sinLicencia: {
        question: "Kann ich ein Boot ohne Bootsf\u00FChrerschein mieten?",
        answer:
          "Seit dem 1. Oktober 2026 nicht mehr: Das RD 1188/2025 verlangt für die Miete jedes Motorboots einen Bootsführerschein, und wir haben unsere führerscheinfreien Boote aus der Vermietung genommen. Es genügt die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich. Ohne Schein können Sie mit Skipper auf der privaten Tour fahren.",
      },
      normativa2026: {
        question: "Stimmt es, dass 2026 das führerscheinfreie Bootmieten endet?",
        answer:
          "Ja, das Gesetz hat sich geändert: Das RD 1188/2025 verlangt seit dem 1. Oktober 2026 einen Bootsführerschein für die Miete jedes Motorboots, und seitdem vermieten wir keine führerscheinfreien Boote mehr. Es genügt die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich, oder jeder höhere oder gleichwertige ausländische Schein. Der Ausflug mit Skipper ist nicht betroffen: Dort führt ein Profi das Boot.",
      },
      titulin: {
        question: "Was ist der Titulín und wie bekomme ich ihn?",
        answer:
          "Der Titulín ist die Licencia de Navegación: Spaniens schnellster Bootsführerschein. Sie erhalten ihn an einem Tag mit 2 Stunden Theorie und 4 Stunden Praxis in einer zugelassenen Wassersportschule, ohne Prüfung, und er läuft nie ab. Er erlaubt Boote bis 6 Meter, bei Tag und bis zu 2 Meilen von einem Schutzort: In unserer Flotte deckt er die Mingolla Brava 19, die Trimarchi 57S und die Pacific Craft 625 ab.",
      },
      licenciasAceptadas: {
        question: "Welche Lizenzen akzeptieren Sie für größere Boote?",
        answer:
          "Für Boote mit Führerschein genügt die Licencia de Navegación (LN), die Mindestqualifikation: Sie deckt unsere gesamte Flotte ab. Wir akzeptieren außerdem PNB (Patrón de Navegación Básica), PER (Patrón de Embarcaciones de Recreo), Capitán de Yate, gleichwertige europäische Scheine (der deutsche SBF See, Sportbootführerschein See, ist ausdrücklich akzeptiert) und anerkannte internationale Scheine wie den ICC. Sie müssen den Originalschein am Miettag vorlegen.",
      },
      edadMinima: {
        question: "Was ist das Mindestalter für die Anmietung?",
        answer:
          "Der Bootsführer muss mindestens 18 Jahre alt sein. Für Passagiere gibt es keine Altersbeschränkung (mit verantwortlichem Erwachsenen). Kinder unter 12 Jahren müssen eine Rettungsweste tragen. Der Bootsführer muss einen gültigen Personalausweis oder Reisepass vorlegen.",
      },
      experiencia: {
        question: "Benötige ich Vorerfahrung im Bootfahren?",
        answer:
          "Vorerfahrung ist nicht erforderlich. Wir bieten eine vollständige Einweisung in die Bedienung, eine Karte des zugelassenen Bereichs, Sicherheitstipps, direkten Kontakt für Notfälle und einfach zu bedienende Boote.",
      },
      queIncluye: {
        question: "Was ist im Preis inbegriffen?",
        answer:
          "Inbegriffen: ausgestattetes Boot, Rettungswesten, Sicherheitsausrüstung, Anker und Leine, Badeleiter, Anleitung und Karte, Grundversicherung und telefonischer Support. Der Kraftstoff wird separat nach Verbrauch abgerechnet.",
      },
      combustible: {
        question: "Muss ich Kraftstoff bezahlen?",
        answer:
          "Bei keinem unserer Boote ist der Kraftstoff inbegriffen. Die Boote mit Führerschein werden mit vollem Tank übergeben, und am Ende der Mietzeit begleitet Sie unser Team zur Tankstelle, um den Tank wieder aufzufüllen. Bei der privaten Tour mit Skipper wird der Kraftstoff separat bezahlt, sofern vor der Buchung kein Festpreis vereinbart wurde.",
      },
      extras: {
        question: "Welche Extras kann ich hinzufügen?",
        answer:
          "Verfügbare Extras: Paddle Board (+30€), Schnorchelbrille (+5€), Wasserkamera GoPro (+30€) und professioneller Skipper (+100€).",
      },
      queLlevar: {
        question: "Was sollte ich mitbringen?",
        answer:
          "Unverzichtbar: Personalausweis oder Reisepass, Bootsführerschein (falls zutreffend), Sonnenschutz, Kappe/Hut und Handtücher. Empfohlen: Essen und Getränke, Sonnenbrille, rutschfestes Schuhwerk, Wechselkleidung und Kamera/Handy in wasserdichter Tasche.",
      },
      porDondeNavegar: {
        question: "Wo darf ich fahren?",
        answer:
          "Zugelassener Bereich: im Norden bis Sant Feliu de Guíxols; im Süden ohne Limit. Mit der Licencia de Navegación fahren Sie bis zu 2 Seemeilen vor der Küste. Empfohlene Buchten: Cala Brava, Cala Sant Francesc, Playa de Lloret.",
      },
      seguridad: {
        question: "Welche Sicherheitsmaßnahmen gibt es?",
        answer:
          "Zugelassene Rettungswesten für alle, vorschriftsmäßige Sicherheitsausrüstung, GPS und Plotter in großen Booten, vollständige Schifffahrtszeichen, 24h-Notfallkontakt und tägliche Bootsinspektionen.",
      },
      malTiempo: {
        question: "Was passiert bei schlechtem Wetter?",
        answer:
          "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Das Kriterium ist objektiv: eine offizielle AEMET-Küstenwarnung für das Gebiet im Zeitfenster deiner Miete, anhaltender Wind oder Böen über 20 Knoten, oder die Entscheidung unseres Personals aus Sicherheitsgründen. Mit der Schlechtwetter-Garantie kannst du außerdem bis zur Abfahrtszeit selbst stornieren und erhältst alles zurück (ohne den Preis der Garantie selbst), wenn die am Vortag veröffentlichte AEMET-Vorhersage für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten meldet. Ohne die Garantie gibt es keine Erstattung, wenn die Ausfahrt möglich ist und du lieber nicht kommst.",
      },
      emergencia: {
        question: "Was mache ich im Notfall?",
        answer:
          "Notfallverfahren: 1) Ruhe bewahren, 2) Rufen Sie uns sofort an unter +34 611 500 372, 3) Wir orten Ihre Position dank der GPS-Geräte in unseren Booten. Notrufnummern sind im Briefing enthalten.",
      },
      horarios: {
        question: "Welche Zeiten sind verfügbar?",
        answer:
          "Mietzeiten: Vormittag (09:00 - 13:00), Nachmittag (14:00 - 18:00), Ganztägig (09:00 - 17:00), Sonnenuntergang (18:00 - 21:00). Die Zeiten können je nach Saison und Verfügbarkeit variieren.",
      },
      llegadaPuerto: {
        question: "Wann sollte ich am Hafen ankommen?",
        answer:
          "Wir empfehlen, 30 Minuten vor Abfahrt anzukommen für Check-in und Dokumentenprüfung, vollständiges Sicherheitsbriefing, Erklärung der Bedienung, Übergabe von Material und Karte sowie zur Klärung letzter Fragen.",
      },
      parking: {
        question: "Gibt es Parkmöglichkeiten?",
        answer:
          "Parkmöglichkeiten: Hafenparkplatz 10€/Miete (innerhalb des Hafens direkt am Boot), Blaue Zone 1,5€/Stunde (10 Min. zu Fuß), Kostenloser Parkplatz (20/30 Min. zu Fuß). In der Hochsaison empfehlen wir, einen Platz zu reservieren.",
      },
      equipaje: {
        question: "Kann ich Gepäck im Hafen lassen?",
        answer:
          "Optionen für Gepäck: Im Boot (begrenzter aber sicherer Platz), Hafenschließfächer (5€/Tag pro Koffer), Hotel/Apartment (wir empfehlen, großes Gepäck dort zu lassen). Vermeiden Sie Wertsachen.",
      },
      temporada: {
        question: "Wann ist die Saison geöffnet?",
        answer:
          "Hochsaison: Juni - September. Nebensaison: April-Mai und Oktober. Geschlossen: November - März. Die beste Zeit ist Mai-Juni und September (weniger überfüllt, gutes Wetter).",
      },
      disponibilidad: {
        question: "Wie kann ich die Verfügbarkeit prüfen?",
        answer:
          "Sie können die Verfügbarkeit über unsere Website (Echtzeitkalender), WhatsApp (sofortige Antwort), Telefon (Direktanruf) oder E-Mail (detaillierte Anfragen) prüfen.",
      },
      antelacion: {
        question: "Wie lange im Voraus sollte ich buchen?",
        answer:
          "Empfehlungen: Hochsaison mindestens 1-2 Wochen, Wochenenden 3-5 Tage, unter der Woche Buchung am selben Tag möglich, große Gruppen so früh wie möglich. Im Juli-August mindestens 2 Wochen im Voraus buchen.",
      },
      comidaBebida: {
        question: "Kann ich Essen und Getränke an Bord mitbringen?",
        answer:
          "Selbstverständlich! Sie können Ihr eigenes Essen, Getränke und Snacks mitbringen. Wir haben eine Kühlbox an Bord. Wir bitten nur, aus Sicherheitsgründen kein Glas zu verwenden.",
      },
      fianza: {
        question: "Was ist die Kaution und wann wird sie zurückerstattet?",
        answer:
          "Die Kaution ist eine Sicherheitsleistung (200-500€ je nach Boot), die vor Abfahrt im Hafen bezahlt wird und bei Rückgabe in gutem Zustand vollständig zurückerstattet wird.",
      },
      equipoSeguridad: {
        question: "Welche Sicherheitsausrüstung ist im Boot enthalten?",
        answer:
          "Alle unsere Boote enthalten Rettungswesten für alle Passagiere, Erste-Hilfe-Set, Feuerlöscher, Anker und Signalisierungsset gemäß Vorschriften.",
      },
      descuentos: {
        question: "Gibt es Rabatte für Gruppen oder Frühbucher?",
        answer:
          "Der angezeigte Preis ist der Endpreis: Wir arbeiten nicht mit Rabattcodes. Ganztagesfahrten sind pro Stunde günstiger als halbe Tage, und für große Gruppen erstellen wir ein Angebot per WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "Wie weit kann ich von Blanes aus fahren?",
        answer:
          "Im Norden bis Sant Feliu de Guíxols, im Süden ohne Limit. Wir empfehlen die Buchten Sa Forcanera, Cala Bona und Cala Sant Francesc.",
      },
      mascotas: {
        question: "Kann ich Haustiere an Bord mitnehmen?",
        answer:
          "Ja, Haustiere sind auf unseren Booten willkommen. Wir empfehlen, frisches Wasser und ein Handtuch für Ihr Haustier mitzubringen. Das Tier sollte eine Rettungsweste tragen, falls verfügbar.",
      },
      pesca: {
        question: "Kann man vom Boot aus angeln?",
        answer:
          "Ja, Sie können von unseren Booten aus angeln. Sie benötigen Ihre eigene Freizeitfischerei-Lizenz. Wir stellen keine Angelausrüstung zur Verfügung, aber Sie können Ihre eigene mitbringen.",
      },
      diferenciaLicencia: {
        question: "Was ist der Unterschied zwischen Booten ohne und mit Führerschein?",
        answer:
          "Bis zum 30. September 2026 haben wir führerscheinfreie Boote bis 15 PS und 4-5 Plätze vermietet. Seit dem 1. Oktober 2026 verlangt das Gesetz für die Miete einen Schein, deshalb vermieten wir unsere führerscheinpflichtigen Motorboote: Motoren mit 80-115 PS, bis zu 7 Personen und genug Reichweite bis Tossa de Mar, ab {licBaja2h}€ (Treibstoff nicht inbegriffen). Es genügt die Licencia de Navegación, an 1 Tag ohne Prüfung erhältlich.",
      },
      precioBlanesVsLloret: {
        question: "Ist es günstiger, ein Boot in Blanes oder in Lloret de Mar zu mieten?",
        answer:
          "Wir fahren vom Hafen von Blanes mit unserer eigenen Flotte: Motorboote mit Führerschein ab {licBaja2h}€ für 2 Stunden in der Nebensaison und die private Tour mit Skipper. Da wir nicht von Vermittlern abhängen, bieten wir günstigere Preise als andere Orte wie Lloret de Mar oder Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "Welches Boot empfehlen Sie für eine große Gruppe?",
        answer:
          "Für große Gruppen empfehlen wir die Pacific Craft 625 (bis zu 7 Personen, mit Führerschein) oder unsere private Ausfahrt mit Skipper (bis zu 6 Personen, ohne Führerschein nötig). Die Ausfahrt mit Skipper ist ideal, wenn niemand in der Gruppe einen Bootsführerschein hat, da ein professioneller Kapitän Sie zu den besten Buchten bringt.",
      },
      precioCostaBrava: {
        question: "Wie viel kostet es, ein Boot an der Costa Brava zu mieten?",
        answer:
          "An der Costa Brava können Sie in Blanes ein Motorboot mit Führerschein ab {licBaja2h}€ für 2 Stunden mieten (Treibstoff extra), mit der Licencia de Navegación oder einem höheren Schein. Ohne Schein kostet die private Tour mit Skipper ab {excursionBaja2h}€. Die Preise variieren je nach Dauer, Bootstyp und Saison. Juli und August sind Hochsaison mit höheren Preisen; Juni und September bieten das beste Preis-Leistungs-Verhältnis.",
      },
      tossaBarco: {
        question: "Kann man von Blanes mit dem Boot nach Tossa de Mar fahren?",
        answer:
          "Ja, Tossa de Mar liegt 30-45 Minuten mit dem Boot von Blanes entfernt, mit einem unserer Motorboote mit Führerschein oder mit unserer privaten Tour mit Skipper. Die Küstenroute von Blanes nach Tossa ist spektakulär, mit unberührten Buchten und Klippen.",
      },
      excursionPatron: {
        question: "Wie viel kostet eine Bootsausfahrt mit Skipper?",
        answer:
          "Unsere privaten Ausfahrten mit professionellem Skipper beginnen bei {excursionBaja2h}€ für 2 Stunden für bis zu 6 Personen. Der Skipper bringt Sie zu den besten Buchten, übernimmt die gesamte Navigation und Sie benötigen keinen Führerschein. Die perfekte Option für Familien oder Gruppen, die sich um nichts kümmern möchten.",
      },
      seguroSinExperiencia: {
        question: "Ist es sicher, ein Boot ohne Erfahrung zu mieten?",
        answer:
          "Absolut sicher. Vor dem Auslaufen gibt Ihnen unser Team ein 15-minütiges Briefing, in dem wir die Bedienung des Bootes, die Navigationsregeln und das zugelassene Gebiet erklären. Wer steuert, hat mindestens die Licencia de Navegación mit Praxisstunden, und das Gebiet um Blanes hat ruhiges, geschütztes Wasser. Wenn Sie lieber nicht selbst steuern, fahren Sie mit Skipper.",
      },
      barcoVsExcursion: {
        question: "Was ist besser: ein Boot mieten oder eine Ausfahrt mit Skipper?",
        answer:
          "Das hängt davon ab, was Sie suchen. Ein Motorboot mit Führerschein zu mieten (ab {licBaja2h}€ für 2 Stunden, mit dem Titulín) gibt Ihnen völlige Freiheit, in Ihrem eigenen Tempo zu fahren und auf eigene Faust zu erkunden. Die Tour mit Skipper (ab {excursionBaja2h}€/2h) ist ideal, wenn Sie sich völlig entspannen möchten, keinen Schein haben oder zu weiter entfernten Buchten wie Tossa de Mar gebracht werden wollen.",
      },
      mejorEpoca: {
        question: "Was ist die beste Zeit, um ein Boot in Blanes zu mieten?",
        answer:
          "September ist der Top-Monat: Das Meerwasser hat seine wärmste Temperatur (24-25°C), die Preise sind Nebensaison, es gibt weniger Touristen und die Wetterbedingungen sind ausgezeichnet. Juni und die erste Julihälfte sind ebenfalls sehr gute Optionen.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Startseite",
    breadcrumbBlog: "Blog",
    backToBlog: "Zurück zum Blog",
    relatedArticles: "Verwandte Artikel",
    readMore: "Weiterlesen",
    notFoundTitle: "Artikel nicht gefunden",
    notFoundDescription: "Der gesuchte Artikel existiert nicht oder wurde entfernt.",
    shareArticle: "Artikel teilen",
    copyLink: "Link kopieren",
    linkCopied: "Kopiert!",
    share: "Teilen",
    minRead: "Min. Lesezeit",
    previousArticle: "Vorheriger Artikel",
    nextArticle: "Nächster Artikel",
    newsletterTitle: "Kostenloser Führer zu geheimen Buchten",
    newsletterSubtitle:
      "Erhalten Sie unseren Führer zu den besten Buchten, die nur per Boot erreichbar sind",
    newsletterPlaceholder: "Ihre E-Mail",
    newsletterButton: "Senden",
    newsletterSuccess: "Führer gesendet! Überprüfen Sie Ihre E-Mail.",
    newsletterError: "Fehler beim Senden. Bitte versuchen Sie es erneut.",
    tableOfContents: "Inhaltsverzeichnis",
    ctaTitle: "Bereit für Ihr Abenteuer?",
    ctaSubtitle: "Miete ein Motorboot mit dem Titulín oder fahr mit Skipper ab dem Hafen von Blanes",
    ctaBookNow: "Jetzt buchen",
    ctaWhatsApp: "Auf WhatsApp fragen",
    relatedDestinationsTitle: "Verwandte Reiseziele",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Heimathafen. Motorboote mit Führerschein und Tour mit Skipper.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Buchten und Strände 25 Min. mit dem Boot von Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Mittelalterliche Vila Vella und die schönsten Buchten der Costa Brava.",
  },
  legalPages: {
    legalDisclaimer:
      "Dieser Text ist in mehreren Sprachen verfügbar. Im Falle von Unstimmigkeiten oder Mehrdeutigkeiten in der Übersetzung ist die spanische Version (Castellano) in jeder Hinsicht rechtsverbindlich.",
    privacy: {
      heroTitle: "Datenschutzerklärung",
      lastUpdated: "Letzte Aktualisierung: Dezember 2026",
      sections: [
        {
          title: "1. Verantwortlicher für die Datenverarbeitung",
          body: "Identität: DAMAR COSTA BRAVA S.L. (Handelsmarke Costa Brava Rent a Boat)\nSteuernummer (CIF): B22566327\nAnschrift: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spanien\nTelefon: +34 611 500 372\nKontakt-E-Mail: info@costabravarentaboat.com",
        },
        {
          title: "2. Personenbezogene Daten, die wir erheben",
          body: "Daten, die Sie uns mitteilen:\n- Buchung oder Anfrage: Vor- und Nachname, Telefonnummer, E-Mail-Adresse, Sprache, Datum und Uhrzeit, Boot, Anzahl der Personen und Extras.\n- Wenn Sie ein Boot über Ihr Konto bei Escola Nàutica Blanes anfragen, die zum selben Unternehmen gehört, erhalten wir von dort dieselben Daten, den angegebenen Bootsführerschein und Ihren Rabattcode.\n- Shop und Geschenkgutscheine: Name, E-Mail-Adresse, Telefonnummer und, wenn Sie Lieferung nach Hause wählen, die Lieferadresse. Die Kartendaten verarbeitet direkt Stripe; wir sehen und speichern sie nicht.\n- Kostenloser Guide und Newsletter: Ihre E-Mail-Adresse und Sprache.\n- Zusammen mit Ihrer Buchungsanfrage speichern wir die Herkunft des Besuchs (die Kampagne oder Website, über die Sie zu uns gekommen sind).\n- Im Hafen, zur Unterzeichnung des Vertrags: Ausweisdokument und Bootsführerschein des Bootsführers.\n\nBeim Surfen erhobene Daten:\n- Technische Cookies und Präferenz-Cookies (Sprache, Ihre Cookie-Auswahl).\n- Nur wenn Sie Cookies akzeptieren: Navigationsdaten (IP-Adresse, Browser, besuchte Seiten) und Cookie-Kennungen von Google Analytics, Google Ads und Meta.\n\nWir erheben keine Daten besonderer Kategorien (Gesundheit, ethnische Herkunft, politische Meinungen usw.) und keine Daten von Minderjährigen unter 14 Jahren.",
        },
        {
          title: "3. Zweck der Verarbeitung und Rechtsgrundlage",
          body: "Wir verarbeiten Ihre Daten zu folgenden Zwecken und auf folgender Rechtsgrundlage (DSGVO):\n\n- Verwaltung und Bestätigung von Bootsbuchungen: Art. 6 Abs. 1 lit. b, Vertragserfüllung oder vorvertragliche Maßnahmen auf Ihre Anfrage\n- Versand von Erinnerungen und Mitteilungen zur Buchung: Art. 6 Abs. 1 lit. b, Vertragserfüllung\n- Verkauf und Lieferung von Shop-Produkten und Geschenkgutscheinen: Art. 6 Abs. 1 lit. b, Vertragserfüllung\n- Kundenbetreuung und Bearbeitung von Vorfällen: Art. 6 Abs. 1 lit. b und lit. f, Vertragserfüllung / berechtigtes Interesse\n- Versand des kostenlosen Guides und gelegentlicher E-Mails mit Neuigkeiten und Angeboten: Art. 6 Abs. 1 lit. a, Einwilligung bei der Anmeldung (Abmeldung über jede E-Mail möglich)\n- Statistische Analyse des Web-Traffics (Google Analytics): Art. 6 Abs. 1 lit. a, Einwilligung (Cookie-Banner)\n- Messung der Wirksamkeit unserer Anzeigen (Google Ads und Meta): Art. 6 Abs. 1 lit. a, Einwilligung (Cookie-Banner). Nur wenn Sie eingewilligt haben, übermitteln wir beim Absenden einer Buchungsanfrage Ihre gehashte (SHA-256) E-Mail-Adresse und Telefonnummer, Ihre IP-Adresse und Ihren Browser an Meta, um zu erfahren, welche Anzeige sie ausgelöst hat\n- Erfüllung gesetzlicher und steuerlicher Pflichten: Art. 6 Abs. 1 lit. c, rechtliche Verpflichtung\n\nWir treffen keine automatisierten Entscheidungen mit rechtlicher Wirkung Ihnen gegenüber und erstellen keine Profile auf Grundlage Ihrer Buchungsdaten.\n\nAktion ADIOSPEDRO: Wenn du dich auf der Aktionsseite registrierst, verarbeiten wir deinen Namen, deine E-Mail, Handynummer und deinen Instagram-Namen, um deinen Code zu erstellen, die Aktion abzuwickeln und zu prüfen, ob die Angaben echt sind, wenn du den Rabatt einlöst (Art. 6 Abs. 1 lit. b). Wenn du das entsprechende Kästchen anklickst, auch um dir Neuigkeiten und Angebote zu senden (Art. 6 Abs. 1 lit. a). Wenn du Neuigkeiten akzeptierst, werden die E-Mails über Resend (USA), einen Auftragsverarbeiter, versendet. Speicherdauer: bis 12 Monate nach Ende der Aktion; Neuigkeiten bis zur Abmeldung.",
        },
        {
          title: "4. Speicherfristen",
          body: "- Buchungsdaten, Shop-Bestellungen und Geschenkgutscheine: 5 Jahre ab Datum der Leistung oder des Kaufs (RD 1619/2012, Ley 58/2003 General Tributaria).\n- WhatsApp-/E-Mail-Kommunikation: 1 Jahr ab letzter Kommunikation, sofern keine laufende Reklamation vorliegt.\n- Newsletter: bis zu Ihrer Abmeldung.\n- Web-Analysedaten (Google Analytics): 14 Monate.\n- Cookies: Die Speicherdauer jedes Cookies ist in der Cookie-Richtlinie angegeben.",
        },
        {
          title: "5. Empfänger und internationale Datenübermittlungen",
          body: "Zur Erbringung der Leistung verarbeiten folgende Anbieter Ihre Daten in unserem Auftrag (Auftragsverarbeiter):\n\n- Neon Inc. (USA): Datenbank, in der Buchungen, Bestellungen und Anmeldungen gespeichert werden. Übermittlung auf Grundlage der Standardvertragsklauseln der Europäischen Kommission.\n- Hetzner Online GmbH (Deutschland): Hosting des Webservers in Rechenzentren in der EU.\n- Resend (Resend, Inc., USA): Versand von Bestätigungs-, Erinnerungs- und Newsletter-E-Mails. Übermittlung auf Grundlage der Standardvertragsklauseln der Europäischen Kommission.\n- Twilio Inc. (USA): interne WhatsApp-Benachrichtigungen an das Team bei Eingang einer Buchung. Übermittlung auf Grundlage des EU-US Data Privacy Framework und der Standardvertragsklauseln.\n- Stripe Payments Europe Ltd. (Irland): Kartenzahlung von Shop-Bestellungen und Geschenkgutscheinen. Stripe handelt als Auftragsverarbeiter für die Zahlungsabwicklung und als eigenständiger Verantwortlicher für seine eigenen gesetzlichen Pflichten (Betrugsprävention und Finanzvorschriften).\n\nNur wenn Sie Cookies akzeptieren:\n- Google LLC (USA): Google Analytics, Google Tag Manager und Google Ads. Übermittlung auf Grundlage des EU-US Data Privacy Framework.\n- Meta Platforms Ireland Ltd. (Irland): Meta-Pixel und Conversions API, um unsere Anzeigen auf Facebook und Instagram zu messen. Meta kann Daten auf Grundlage des EU-US Data Privacy Framework in die USA übermitteln.\n\nWeitere Empfänger:\n- WhatsApp (Meta Platforms Ireland Ltd.): Kommunikationskanal für die Buchungsverwaltung, nur wenn Sie uns per WhatsApp schreiben. Diese Kommunikation unterliegt auch der Datenschutzerklärung von WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): Wenn Sie eine Shop-Bestellung in ihrem Geschäft abholen, teilen wir ihr Ihren Namen und die Bestellnummer mit, damit sie Ihnen die Bestellung aushändigen kann.\n- Versandunternehmen: Wenn Sie Lieferung nach Hause wählen, Ihr Name, Ihre Adresse und Telefonnummer für die Zustellung.\n- Behörden und Gerichte, sofern gesetzlich vorgeschrieben.\n\nWir verkaufen Ihre Daten nicht und geben sie nicht zu kommerziellen Zwecken an Dritte weiter.",
        },
        {
          title: "6. Ihre Rechte (Betroffenenrechte)",
          body: "Gemäß Art. 15 bis 22 DSGVO und LOPD-GDD haben Sie das Recht auf:\n\n- Auskunft: Bestätigung darüber zu erhalten, ob wir Ihre Daten verarbeiten, und ggf. eine Kopie zu erhalten.\n- Berichtigung: Korrektur unrichtiger Daten zu verlangen.\n- Löschung (Recht auf Vergessenwerden): Löschung Ihrer Daten zu verlangen, wenn sie für die Zwecke, für die sie erhoben wurden, nicht mehr erforderlich sind, sofern keine gesetzliche Aufbewahrungspflicht besteht.\n- Widerspruch: der Verarbeitung auf Grundlage eines berechtigten Interesses zu widersprechen.\n- Einschränkung der Verarbeitung: die Aussetzung der Verarbeitung zu verlangen, während eine Beschwerde geprüft wird.\n- Datenübertragbarkeit: Ihre Daten in einem strukturierten, maschinenlesbaren Format zu erhalten.\n- Widerruf der Einwilligung: Sie können Ihre Einwilligung jederzeit widerrufen, ohne dass dies die Rechtmäßigkeit der vorherigen Verarbeitung berührt. Für Cookies über „Cookie-Einstellungen“ in der Fußzeile; für den Newsletter über den Abmeldelink in jeder E-Mail.\n\nSo machen Sie Ihre Rechte geltend: Senden Sie eine E-Mail an info@costabravarentaboat.com und geben Sie an, welches Recht Sie ausüben möchten, und zwar von der E-Mail-Adresse, mit der Sie gebucht oder sich angemeldet haben. Ein Ausweisdokument verlangen wir nur, wenn wir begründete Zweifel an Ihrer Identität haben (Art. 12.6 DSGVO). Wir antworten innerhalb von maximal 1 Monat.\n\nWenn Sie der Ansicht sind, dass die Verarbeitung nicht der DSGVO entspricht, haben Sie das Recht, bei der spanischen Datenschutzbehörde (AEPD) Beschwerde einzulegen: www.aepd.es",
        },
        {
          title: "7. Sicherheitsmaßnahmen",
          body: "Wir wenden geeignete technische und organisatorische Maßnahmen an, um Ihre Daten gemäß Art. 32 DSGVO vor unbefugtem Zugriff, Verlust oder versehentlicher Zerstörung zu schützen:\n- Verschlüsselte Übertragung über HTTPS (TLS 1.2+)\n- Eingeschränkter Datenzugriff durch Authentifizierung\n- HTTP-Sicherheitsheader (Content-Security-Policy, X-Frame-Options usw.)\n- Ratenbegrenzung (Rate Limiting) zur Angriffsabwehr",
        },
        {
          title: "8. Cookies",
          body: "Ausführliche Informationen zu den von uns verwendeten Cookies finden Sie in unserer Cookie-Richtlinie.",
        },
        {
          title: "9. Warteliste von Escola Nàutica Blanes",
          body: "Wenn Sie sich auf die Warteliste von Escola Nàutica Blanes eintragen, erklärt dieser Abschnitt, was wir mit Ihren Daten tun. Es ist derselbe Text, den Sie neben dem Formular sehen.\n\n- Daten: Vor- und Nachname, E-Mail-Adresse, Telefonnummer (optional), Sprache, Code der Person, die Sie eingeladen hat (optional), und die Herkunft des Besuchs (die Kampagne oder Website, über die Sie zu uns gekommen sind).\n- Verantwortlicher: DAMAR COSTA BRAVA S.L., Inhaberin von Costa Brava Rent a Boat und von Escola Nàutica Blanes.\n- Zweck: Sie per E-Mail zu informieren, sobald die Schule ihren ersten Kurstermin hat, und Ihnen Ihren Einladungscode zu geben; wenn Sie uns Ihre Telefonnummer geben, auch Ihren Kundenrabatt zu prüfen. Keine Werbung Dritter und kein Datenverkauf.\n- Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie durch Ankreuzen des Kästchens erteilen. Wir speichern Datum und Uhrzeit der Einwilligung. Sie können sie jederzeit widerrufen; die frühere Verarbeitung bleibt davon unberührt.\n- Speicherdauer: Bis wir Sie über die Eröffnung informiert haben und Sie entscheiden, ob Sie interessiert sind, oder bis Sie die Löschung verlangen. Kommt das Schulprojekt nicht zustande, werden die Daten ebenfalls gelöscht.\n- Empfänger: Niemand sonst, außer den technischen Dienstleistern, die für den Betrieb der Website nötig sind (Hosting von Server und Datenbank) und als Auftragsverarbeiter handeln. Die Warteliste wird im eigenen System der Schule geführt. Google Analytics erhält nur die Information, dass sich jemand eingetragen hat, ohne Name, E-Mail oder Telefonnummer.\n- Ihre Rechte: Sie können Auskunft über Ihre Daten, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie der Verarbeitung widersprechen. Schreiben Sie an {schoolEmail}, wir kümmern uns darum. Wenn Sie ein Konto haben, können Sie Ihre Daten selbst einsehen und löschen. Wenn Sie meinen, dass wir Ihr Anliegen nicht richtig bearbeitet haben, können Sie sich bei der spanischen Datenschutzbehörde (aepd.es) beschweren.",
        },
        {
          title: "10. Warteliste des Boat Club",
          body: "Wenn Sie sich auf die Warteliste des Boat Club eintragen, erklärt dieser Abschnitt, was wir mit Ihren Daten tun.\n\n- Daten: Vor- und Nachname, Telefonnummer, E-Mail-Adresse (optional), Sprache, ob Sie die Basislizenz für die Navigation besitzen, der Tarif, der Sie interessiert, und die Herkunft des Besuchs (die Kampagne oder Website, über die Sie zu uns gekommen sind).\n- Verantwortlicher: DAMAR COSTA BRAVA S.L., Inhaberin von Costa Brava Rent a Boat und des Boat Club.\n- Zweck: Sie zu informieren, sobald wir Plätze öffnen, und Ihnen die Tarife zu erklären. Keine Werbung Dritter und kein Datenverkauf.\n- Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie durch das Absenden des Formulars erteilen. Sie können sie jederzeit widerrufen; die frühere Verarbeitung bleibt davon unberührt.\n- Speicherdauer: Bis wir Plätze öffnen und Sie entscheiden, ob Sie interessiert sind, oder bis Sie die Löschung verlangen.\n- Empfänger: Niemand sonst, außer den technischen Dienstleistern, die für den Betrieb der Website nötig sind (Hosting von Server und Datenbank) und als Auftragsverarbeiter handeln.\n- Messung: Wir zählen in Google Analytics, dass sich jemand eingetragen hat, ohne Name, E-Mail oder Telefonnummer. Wenn Sie die Marketing-Cookies akzeptieren, melden wir es außerdem mit Ihrer verschlüsselten E-Mail-Adresse und Telefonnummer an Meta, um unsere Anzeigen zu messen.\n- Ihre Rechte: Sie können Auskunft über Ihre Daten, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen sowie der Verarbeitung widersprechen. Schreiben Sie an costabravarentaboat@gmail.com, wir kümmern uns darum. Wenn Sie meinen, dass wir Ihr Anliegen nicht richtig bearbeitet haben, können Sie sich bei der spanischen Datenschutzbehörde (aepd.es) beschweren.",
        },
        {
          title: "11. Anfragen über KI-Assistenten",
          body: "Wir bieten einen Konnektor mit reinem Lesezugriff an, damit KI-Assistenten wie Claude oder ChatGPT unsere Boote, Preise und Verfügbarkeit abfragen können, wenn Sie ihn nutzen möchten.\n\n- Was wir erhalten: die Daten jeder Anfrage (zum Beispiel das Boot, das Datum oder die gesuchten Wörter), die IP-Adresse und die Kennung des Assistentendienstes. Ihre Unterhaltung erhalten wir nicht, und der Konnektor fragt nie nach Ihrem Namen, Ihrer E-Mail-Adresse oder Ihrer Telefonnummer.\n- Zweck und Rechtsgrundlage: Beantwortung der Anfrage und Schutz des Dienstes vor Missbrauch. Berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO).\n- Speicherdauer: Wir speichern die Anfragen nicht. Die IP-Adresse wird nur kurzzeitig verwendet, um die Zahl der Anfragen zu begrenzen. Schlägt eine Anfrage fehl, kann ein technischer Fehlereintrag gespeichert werden, damit wir den Fehler beheben können.\n- Empfänger: Niemand sonst, außer den technischen Dienstleistern, die den Dienst hosten.\n- Buchungen: Der Konnektor bucht nicht. Wenn Sie den Link öffnen und das Anfrageformular absenden, gelten die Abschnitte 2 bis 5, und wir speichern, über welchen Assistenten Sie gekommen sind.\n- Der Assistent: Ihre Unterhaltung wird vom Anbieter des Assistenten nach dessen eigener Datenschutzerklärung verarbeitet.",
        },
        {
          title: "12. Änderungen dieser Richtlinie",
          body: "Wir können diese Datenschutzerklärung aktualisieren, um rechtliche Änderungen oder Änderungen an unseren Diensten widerzuspiegeln. Wir informieren Sie über wesentliche Änderungen durch einen Hinweis auf der Website. Das Datum der letzten Aktualisierung wird stets am Anfang dieses Dokuments angezeigt.",
        },
      ],
    },
    cookies: {
      heroTitle: "Cookie-Richtlinie",
      lastUpdated: "Letzte Aktualisierung: November 2026",
      sections: [
        {
          title: "1. Was Cookies sind",
          body: "Ein Cookie ist eine kleine Datei, die eine Website in Ihrem Browser speichert, um sich Informationen über Ihren Besuch zu merken. Diese Richtlinie erläutert gemäß Artikel 22.2 des Gesetzes 34/2002 (LSSI-CE), welche Cookies und ähnlichen Technologien (etwa den lokalen Speicher des Browsers) costabravarentaboat.com verwendet, wofür und wie lange.",
        },
        {
          title: "2. Technische Cookies und Präferenz-Cookies (immer aktiv)",
          body: "Sie sind erforderlich, damit die Website funktioniert oder sich Ihre Auswahl merkt. Sie erfordern keine Einwilligung.\n\n- cookieConsent (eigenes, Cookie und lokaler Speicher): speichert Ihre Auswahl im Cookie-Banner. Dauer: 1 Jahr.\n- costa-brava-language (eigenes, Cookie und lokaler Speicher): gewählte Sprache. Dauer: 1 Jahr.\n- theme (eigenes, lokaler Speicher): heller oder dunkler Modus. Dauerhaft, bis Sie die Browserdaten löschen.\n- cbrb_lastVisit (eigenes, lokaler Speicher): Datum Ihres letzten Besuchs, um Ihnen bei der Rückkehr den Willkommenshinweis anzuzeigen. Dauerhaft, bis Sie die Browserdaten löschen.\n- Sitzungs-Cookies des Buchungsvorgangs und des Shop-Warenkorbs (eigene): werden beim Schließen des Browsers gelöscht.\n- Stripe-Cookies (Drittanbieter, nur auf der Zahlungsseite): Betrugsprävention bei der Zahlung.",
        },
        {
          title: "3. Eigener Sitzungsspeicher zur Kampagnenmessung",
          body: "Daten, die nur während des Besuchs in Ihrem Browser gespeichert und beim Schließen gelöscht werden. Sie werden nicht an Dritte weitergegeben.\n\n- cb_attribution und cbrab_utm (eigene, Sitzungsspeicher): Herkunft des Besuchs (utm-Parameter der Kampagne, über die Sie gekommen sind). Wenn Sie eine Buchungsanfrage senden, wird sie zusammen mit dieser gespeichert, damit wir wissen, welche Kampagne funktioniert.\n- ab_session_id (eigenes, Sitzungsspeicher): zufällige Kennung, um bei A/B-Tests einheitlich dieselbe Version der Seite anzuzeigen.",
        },
        {
          title: "4. Analyse-Cookies (nur mit Ihrer Einwilligung)",
          body: "Sie ermöglichen es uns, Besuche zu zählen und zu erkennen, welche Seiten am besten funktionieren. Sie werden nur gesetzt, wenn Sie auf „Alle akzeptieren“ klicken; bis dahin wird kein Google-Skript geladen.\n\n- _ga (Google Analytics, Google LLC): unterscheidet eindeutige Nutzer. Dauer: 2 Jahre.\n- _ga_<ID> (Google Analytics, Google LLC): speichert den Sitzungsstatus. Dauer: 2 Jahre.",
        },
        {
          title: "5. Werbe-Cookies (nur mit Ihrer Einwilligung)",
          body: "Sie dienen dazu zu messen, welche Anzeigen auf Google, Facebook und Instagram Buchungen bringen. Sie werden nur gesetzt, wenn Sie auf „Alle akzeptieren“ klicken.\n\n- _gcl_au und _gcl_aw (Google Ads, Google LLC): ordnen Besuche und Buchungen einer Google-Anzeige zu. Dauer: 90 Tage.\n- _fbp (Meta Platforms Ireland Ltd.): erkennt den Browser, um Meta-Anzeigen zu messen. Dauer: 90 Tage.\n- _fbc (Meta Platforms Ireland Ltd.): speichert den Klick auf eine Meta-Anzeige. Dauer: 90 Tage.\n- _msclkid (Microsoft Advertising, eigenes): speichert den Klick auf eine Bing-Anzeige. Dauer: 90 Tage.\n\nMit Ihrer Einwilligung nutzen wir außerdem die Conversions API von Meta, die in der Datenschutzerklärung erläutert wird.",
        },
        {
          title: "6. So akzeptieren, ablehnen oder widerrufen Sie Ihre Einwilligung",
          body: "Beim ersten Besuch sehen Sie ein Banner mit zwei gleichwertigen Optionen: „Alle akzeptieren“ und „Nur essenzielle“. Wenn Sie „Nur essenzielle“ wählen, werden nur die technischen Cookies aus Abschnitt 2 und der Sitzungsspeicher aus Abschnitt 3 verwendet.\n\nSie können Ihre Meinung jederzeit über den Link „Cookie-Einstellungen“ in der Fußzeile ändern: Das Banner erscheint erneut, und wenn Sie Ihre Einwilligung widerrufen, löschen wir die Analyse- und Werbe-Cookies und laden die Seite neu.\n\nSie können Cookies auch in den Einstellungen Ihres Browsers (Chrome, Firefox, Safari oder Edge) blockieren oder löschen. Wenn Sie die technischen Cookies blockieren, funktionieren Teile der Website möglicherweise nicht mehr.",
        },
        {
          title: "7. Internationale Datenübermittlungen",
          body: "Google und Meta können Daten in den Vereinigten Staaten verarbeiten. Diese Übermittlungen erfolgen auf Grundlage des EU-US Data Privacy Framework. Weitere Informationen in der Datenschutzerklärung.",
        },
        {
          title: "8. Kontakt",
          body: "Wenn Sie Fragen zu dieser Richtlinie haben, schreiben Sie uns an info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "Der Mietvertrag ist auf Spanisch verfasst, und diese Fassung ist maßgeblich. Die entsprechenden Klauseln in Ihrer Sprache finden Sie in den {termsLink}.",
      langNoticeLink: "Allgemeinen Geschäftsbedingungen",
    },

    terms: {
      heroTitle: "Allgemeine Geschäftsbedingungen",
      lastUpdated: "Letzte Aktualisierung: November 2026",
      sections: [
        {
          title: "1. Angaben zum Betreiber",
          body: "Firmenname: DAMAR COSTA BRAVA S.L. (tätig unter der Handelsmarke Costa Brava Rent a Boat)\nSteuernummer (CIF): B22566327\nGeschäftssitz: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spanien\nKontakttelefon: +34 611 500 372\nE-Mail: info@costabravarentaboat.com\nTätigkeit: Vermietung von Freizeitbooten (mit Bootsführerschein oder mit Skipper) und Jetskis im Hafen von Blanes, Costa Brava.",
        },
        {
          title: "2. Gegenstand",
          body: "Diese Allgemeinen Geschäftsbedingungen regeln die Vertragsbeziehung zwischen Costa Brava Rent a Boat (im Folgenden: der Anbieter) und jeder Person, die die Website costabravarentaboat.com nutzt oder die Bootsvermietungsdienste in Anspruch nimmt (im Folgenden: der Kunde).\n\nDie Nutzung der Website und die Vornahme einer Buchung setzen die vollständige und vorbehaltlose Annahme dieser Bedingungen voraus.",
        },
        {
          title: "3. Buchungsablauf",
          body: "Die Website nimmt Buchungsanfragen entgegen. Der Kunde füllt ein Formular mit Datum, Boot, Dauer und Kontaktdaten aus. Der Anbieter bestätigt die Verfügbarkeit manuell und sendet eine Bestätigung per WhatsApp oder E-Mail.\n\nBei der Bootsvermietung erfolgt die Zahlung vor Ort im Hafen von Blanes beim Einschiffen: Die Website bucht den Mietbetrag nicht automatisch ab. Shop-Produkte und Geschenkgutscheine werden dagegen beim Kauf online per Karte bezahlt, gemäß den Abschnitten 13 bis 17.\n\nDie Buchung ist erst nach ausdrücklicher Bestätigung des Anbieters verbindlich.\n\nWiderrufsrecht: Die Miete eines Bootes oder Jetskis für ein bestimmtes Datum ist eine Freizeitdienstleistung und unterliegt gemäß Artikel 103.l des spanischen Königlichen Gesetzesdekrets 1/2007 nicht dem 14-tägigen Widerrufsrecht. Änderungen und Stornierungen richten sich nach Abschnitt 7.",
        },
        {
          title: "4. Anforderungen an den Mieter",
          body: "- Der Bootsführer muss mindestens 18 Jahre alt sein und einen gültigen Personalausweis oder Reisepass vorlegen.\n- Der Bootsführer muss den Original-Bootsführerschein vorlegen (Licencia de Navegación, PER, PNB, Capitán de Yate oder europäisches Äquivalent). Seit dem 1. Oktober 2026 (RD 1188/2025) werden keine Boote ohne Führerschein vermietet; bei der Ausfahrt mit professionellem Skipper benötigt der Kunde keinen Führerschein.\n- Minderjährige müssen von einem verantwortlichen Erwachsenen begleitet werden und während der Fahrt eine Schwimmweste tragen.",
        },
        {
          title: "5. Kaution und Zahlungsbedingungen",
          body: "Vor dem Auslaufen wird eine Kaution hinterlegt (500 € bei führerscheinpflichtigen Booten), die bei der Rückkehr vollständig erstattet wird, sofern das Boot im selben Zustand zurückgegeben wird. Maßgeblich ist stets der Betrag, der zum Zeitpunkt der Buchung angegeben wird und im Vertrag steht, der im Hafen unterschrieben wird.\n\nDer Kunde kann freiwillig die Reduzierte Kaution buchen, die den einbehaltenen Betrag gegen einen Festpreis senkt. Es handelt sich um eine eigene kommerzielle Garantie und nicht um einen Versicherungsvertrag; ihr Preis ist nicht erstattungsfähig.\n\nBei Schäden, Verlust von Ausrüstung oder Verletzung des zugelassenen Fahrtgebiets kann der Anbieter die Kaution ganz oder teilweise zur Deckung der Kosten einbehalten.",
        },
        {
          title: "6. Fahrtgebiet und Dauer",
          body: "Zugelassenes Gebiet: nördlich bis zum Hafen von Sant Feliu de Guíxols und in jedem Fall innerhalb von zwei Meilen von der Küste sowie innerhalb der Grenzen des Führerscheins des Bootsführers. Wer außerhalb dieses Gebiets fährt, verliert für die Ausfahrt den Versicherungsschutz.\n\nDie Höchstgeschwindigkeit in Häfen und in den betonnten Fahrrinnen der Strände beträgt 3 Knoten. Die Badezone ist zu respektieren, außerhalb der gelben Bojen zu ankern, mehr als 200 m von Stränden und Klippen entfernt zu fahren und 100 m Abstand zu Taucherbojen zu halten.\n\nDie Boote müssen vor Ablauf des gebuchten Zeitfensters in den Hafen von Blanes zurückkehren. Erfolgt der Check-out ohne Ankündigung später als vereinbart, wird für jeweils angefangene 30 Minuten Verspätung der geltende Stundentarif des Bootes zuzüglich 50 % berechnet (bei Booten ohne 1-Stunden-Preis entspricht der Stundentarif der Hälfte des 2-Stunden-Preises der Saison).",
        },
        {
          title: "7. Stornierungsbedingungen",
          body: "- Kostenlose Terminänderung bis 7 Tage vor der Ausfahrt, nach Verfügbarkeit des Bootes.\n- Absage wegen schlechten Wetters durch das Unternehmen: Der Kunde wählt zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung der gezahlten Beträge in Geld.\n- Objektives Absagekriterium: eine offizielle AEMET-Küstenwarnung für das Fahrtgebiet im Zeitfenster der Miete, anhaltender Wind oder Böen über zwanzig Knoten, oder die Entscheidung des Personals des Unternehmens aus Sicherheitsgründen.\n- Gebuchte Schlechtwetter-Garantie: Der Kunde kann bis zur Abfahrtszeit selbst stornieren und erhält die für die Miete gezahlten Beträge vollständig zurück (ohne den Preis der Garantie selbst, der nicht erstattet wird), wenn die am Vortag veröffentlichte AEMET-Vorhersage für das Gebiet und das Zeitfenster der Miete eine Küstenwarnung oder anhaltenden Wind oder Böen von fünfzehn Knoten oder mehr meldet, auch wenn das Unternehmen die Ausfahrt für möglich hält.\n- Kann die Ausfahrt aus einem vom Unternehmen zu vertretenden Grund (Defekt o. Ä.) nicht stattfinden, werden die gezahlten Beträge erstattet.\n- Außerhalb der genannten Fälle begründen die Stornierung durch den Kunden oder das Nichterscheinen keinen Anspruch auf Erstattung bestätigter Buchungen mit Anzahlung.\n\nDie Schlechtwetter-Garantie und die Reduzierte Kaution sind eigene kommerzielle Garantien von Costa Brava Rent a Boat und stellen keinen Versicherungsvertrag dar. Die Entscheidung über eine Absage wegen Wetterbedingungen liegt beim Anbieter und erfolgt aus Sicherheitsgründen. Schriftliche Mitteilung an info@costabravarentaboat.com oder WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Pflichten des Kunden",
          body: "Der Kunde verpflichtet sich:\n- das Boot gemäß den im Sicherheitsbriefing erhaltenen Anweisungen zu nutzen.\n- die für jedes Boot zulässige Höchstkapazität nicht zu überschreiten.\n- keine verbotenen Aktivitäten durchzuführen (illegale Fischerei, Befahren geschützter Meeresreservate, Konsum von Substanzen während der Fahrt usw.).\n- dem Anbieter jeden Vorfall, jede Panne oder jeden Unfall unverzüglich zu melden.\n- die Vorschriften der Hafenkapitänsbehörde Girona und die Seezeichen zu beachten.",
        },
        {
          title: "9. Haftung und Versicherung",
          body: "Alle Boote verfügen über die gesetzlich vorgeschriebene Haftpflichtversicherung für Freizeitboote (Königliches Dekret 607/1999), erweitert durch eine freiwillige Haftpflichtdeckung, die für Schäden an Dritten aufkommt. Zusätzlich besteht ein Unfallschutz für die Insassen mit medizinischer Versorgung und Leistungen bei Tod oder Invalidität gemäß den Kapitalien der Police des jeweiligen Bootes. Der Schutz gilt während der Fahrt im zugelassenen Gebiet und bis zur zugelassenen Personenzahl des Bootes: wird sie überschritten, entfällt der Schutz für die gesamte Ausfahrt.\n\nAusgeschlossen sind Aktivitäten mit dem Schleppen von Geräten (Bananenboote, Reifen, Wasserski und Ähnliches), für die der Mieter haftet. Ebenfalls nicht gedeckt sind Schäden durch fahrlässigen Gebrauch, Trunkenheit, Fahrt außerhalb des erlaubten Gebiets, trotz Warnung missachtete ungünstige Wetterbedingungen oder Nichtbeachtung der Sicherheitsanweisungen.\n\nVor dem Auslaufen wird der Kunde über den genauen Umfang der Police informiert; Schäden, die die Deckung oder die Kaution übersteigen, trägt der Mieter.",
        },
        {
          title: "10. Geistiges Eigentum",
          body: "Alle Inhalte der Website (Texte, Bilder, Logos, Marken, Design) sind Eigentum von Costa Brava Rent a Boat oder von Dritten mit Lizenz. Ihre Vervielfältigung, Verbreitung oder Änderung ohne ausdrückliche schriftliche Genehmigung ist untersagt.",
        },
        {
          title: "11. Anwendbares Recht und Gerichtsstand",
          body: "Diese Bedingungen unterliegen spanischem Recht. Für Streitigkeiten sind die Gerichte von Blanes zuständig, unbeschadet des dem Verbraucher gesetzlich zustehenden Gerichtsstands, auf den er in keinem Fall verzichtet.\n\nAmtliche Beschwerdeformulare stehen Verbrauchern zur Verfügung, die sich außerdem an die öffentlichen Verbraucherschutzstellen wenden können (Agència Catalana del Consum).",
        },
        {
          title: "12. Änderungen",
          body: "Costa Brava Rent a Boat behält sich das Recht vor, diese Bedingungen jederzeit zu ändern und die neue Version auf der Website zu veröffentlichen. Die anwendbare Version ist die zum Zeitpunkt der Buchung gültige.",
        },
        {
          title: "13. Online-Shop: Identifikation des Verkäufers",
          body: "Die Abschnitte 13 bis 16 regeln ausschließlich den Kauf der physischen Produkte im Shop-Bereich dieser Website (Geschenkgutscheine und Jetski-Aktivitäten richten sich nach den Abschnitten 17 und 18) (Kollektion Costa Brava Culture, in Zusammenarbeit mit Laura Cabanas). Verkäufer dieser Produkte ist DAMAR COSTA BRAVA S.L., Steuernummer (CIF) B22566327, mit Zustellanschrift in Carrer Esplanada del Port, 17300 Blanes, Girona, Spanien, Telefon +34 611 500 372 und E-Mail info@costabravarentaboat.com (im Folgenden der Verkäufer). Die Abschnitte 1 bis 12 betreffen den Bootsverleih und gelten nicht für Käufe im Shop.",
        },
        {
          title: "14. Online-Shop: Preise, Zahlung und Lieferung",
          body: "Alle Preise im Shop sind in Euro und inklusive Mehrwertsteuer angegeben. Die Zahlung erfolgt im Voraus über das sichere Zahlungsportal Stripe; der Verkäufer hat keinen Zugriff auf die Kartendaten und speichert sie nicht.\n\nLieferoptionen:\n- Kostenlose Abholung am Hafen von Blanes, Terminabsprache per WhatsApp.\n- Kostenlose Abholung im Geschäft von Laura Cabanas, Carrer del Carme 5, Lloret de Mar.\n- Lieferung nach Hause auf das spanische Festland für 4,95 EUR, mit einer geschätzten Lieferzeit von 3 bis 7 Werktagen ab Zahlungsbestätigung.\n\nSollte ein Produkt nach der Zahlung nicht verfügbar sein, informiert der Verkäufer den Kunden so schnell wie möglich und erstattet den entsprechenden Betrag.",
        },
        {
          title: "15. Online-Shop: Widerrufsrecht",
          body: "Der Kunde hat das Recht, den Kauf ohne Angabe von Gründen innerhalb von 14 Kalendertagen ab Erhalt oder Abholung des Produkts zu widerrufen. Dazu genügt eine eindeutige Erklärung innerhalb dieser Frist per E-Mail an info@costabravarentaboat.com oder per WhatsApp an +34 611 500 372 unter Angabe der Bestellnummer. Dieses Muster kann verwendet werden, ist aber nicht verpflichtend: Hiermit widerrufe ich meinen Kaufvertrag über das folgende Produkt [Produkt], bestellt am [Datum] und erhalten am [Datum]; Name, Anschrift und Datum.\n\nDas Produkt muss unbenutzt und im Originalzustand innerhalb von höchstens 14 Kalendertagen ab der Mitteilung zurückgegeben werden, entweder an einem der beiden Abholpunkte oder per Versand an die vom Verkäufer angegebene Adresse; die unmittelbaren Kosten der Rücksendung trägt der Kunde. Der Verkäufer erstattet alle erhaltenen Zahlungen, einschließlich etwaiger ursprünglicher Lieferkosten, innerhalb von 14 Kalendertagen ab der Widerrufserklärung und über dasselbe Zahlungsmittel wie beim Kauf; die Erstattung kann zurückgehalten werden, bis das Produkt oder ein Nachweis der Rücksendung eingegangen ist.",
        },
        {
          title: "16. Online-Shop: gesetzliche Gewährleistung und Beschwerden",
          body: "Alle Produkte des Shops haben die gesetzliche Gewährleistung von 3 Jahren ab Lieferung gemäß dem spanischen Königlichen Gesetzesdekret 1/2007. Weist das Produkt einen Mangel auf (Herstellungsfehler, Transportschaden oder eine andere Abweichung vom Gekauften), kann der Kunde kostenlos Reparatur oder Ersatz verlangen und, falls dies nicht möglich oder unverhältnismäßig ist, eine Preisminderung oder die Auflösung des Kaufs; in diesen Fällen trägt der Verkäufer die Rücksendekosten.\n\nFür Beschwerden im Zusammenhang mit dem Shop kann sich der Kunde über die in Abschnitt 13 genannten Kanäle an den Verkäufer wenden. Beschwerdeformulare stehen den Verbrauchern zur Verfügung.",
        },
        {
          title: "17. Geschenkgutscheine",
          body: "Geschenkgutscheine werden online per Bankkarte gekauft und per E-Mail mit einem eindeutigen Code zugestellt. Sie sind ab Ausstellung 12 Monate gültig, gegen jede Mietleistung nach Verfügbarkeit einlösbar und weder auf mehrere Buchungen aufteilbar noch in Geld umtauschbar.\n\nSie können den Kauf eines Geschenkgutscheins innerhalb von 14 Kalendertagen ab dem Kauf ohne Angabe von Gründen widerrufen, sofern der Code noch nicht eingelöst wurde: Schreiben Sie einfach an info@costabravarentaboat.com oder per WhatsApp an +34 611 500 372, und wir erstatten Ihnen den Betrag über dasselbe Zahlungsmittel innerhalb von höchstens 14 Tagen. Wird der Gutschein innerhalb der Gültigkeitsdauer nicht eingelöst, wird der Betrag nicht erstattet.",
        },
        {
          title: "18. Jetskis und weitere Wasseraktivitäten",
          body: "Die auf dieser Website angebotenen Jetskis und das eFoil werden auf Anfrage vermittelt: Die Website nimmt die Anfrage entgegen, und die Leistung wird direkt am Startpunkt bestätigt, gebucht und bezahlt. Sie erfordern keinen Bootsführerschein und finden stets in einem abgegrenzten Parcours oder auf einer geführten Ausfahrt statt.\n\nTeilnehmende müssen über 18 Jahre alt sein (oder in den Formaten, die dies zulassen, als Minderjährige von einem verantwortlichen Erwachsenen begleitet werden), jederzeit den Anweisungen des Guides folgen und während der gesamten Aktivität eine Rettungsweste tragen. Die konkreten wirtschaftlichen Bedingungen, eine etwaige Kaution und die für diese Aktivitäten geltenden Stornierungsbedingungen sind diejenigen, die dem Kunden bei Bestätigung der Anfrage mitgeteilt werden.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Impressum",
      lastUpdated: "Letzte Aktualisierung: November 2026",
      identificationTitle: "1. Angaben zum Anbieter",
      labels: {
        legalName: "Firmenname",
        taxId: "Steuernummer (CIF)",
        registry: "Handelsregister",
        address: "Geschäftssitz",
        phone: "Telefon",
        email: "E-Mail",
        activity: "Tätigkeit",
      },
      activityValue: "Vermietung von Freizeitbooten (mit Bootsführerschein oder mit Skipper) und Jetskis im Hafen von Blanes (Girona) sowie Verkauf von Produkten der eigenen Kollektion und Geschenkgutscheinen über den Online-Shop.",
      sections: [
        {
          title: "2. Gegenstand und Geltungsbereich",
          body: "Dieses Impressum enthält die Angaben, die Artikel 10 des spanischen Gesetzes 34/2002 über Dienste der Informationsgesellschaft und elektronischen Geschäftsverkehr (LSSI-CE) den Nutzern der Website costabravarentaboat.com zugänglich zu machen vorschreibt.\n\nDer Zugriff auf die Website begründet die Nutzereigenschaft und bedeutet die Annahme der hier genannten Bedingungen. Die vertraglichen Bedingungen der Vermietung und des Shops sind in den Allgemeinen Geschäftsbedingungen und in den Allgemeinen Mietbedingungen geregelt, die diesem Impressum in allen Vertragsfragen vorgehen.",
        },
        {
          title: "3. Geistiges und gewerbliches Eigentum",
          body: "Die Inhalte dieser Website (Texte, Fotografien, Illustrationen, Logos, Marken, Gestaltung und Code) stehen im Eigentum des Anbieters oder Dritter, die deren Nutzung genehmigt haben. Vervielfältigung, Verbreitung, öffentliche Wiedergabe oder Bearbeitung ohne ausdrückliche schriftliche Genehmigung sind untersagt.\n\nMarken und Handelsnamen Dritter, die auf der Website erscheinen können, gehören ihren jeweiligen Inhabern; ihre Nennung bedeutet weder Sponsoring noch Empfehlung.",
        },
        {
          title: "4. Haftung und Links zu Dritten",
          body: "Der Anbieter haftet weder für die Nutzung der Website-Inhalte durch die Nutzer noch für Schäden aus Betriebsunterbrechungen, die außerhalb seines Einflussbereichs liegen.\n\nDie Website kann Links zu Websites Dritter enthalten (etwa Partnerunternehmen oder Zahlungsdienstleister). Der Anbieter kontrolliert deren Inhalte nicht und übernimmt dafür keine Haftung; ein Link begründet weder Beziehung noch Billigung oder Aufsicht.",
        },
        {
          title: "5. Anwendbares Recht und Streitbeilegung",
          body: "Dieses Impressum unterliegt spanischem Recht. Für Streitigkeiten sind die Gerichte von Blanes zuständig, unbeschadet des dem Verbraucher gesetzlich zustehenden Gerichtsstands.\n\nAmtliche Beschwerdeformulare stehen den Kunden zur Verfügung, die sich außerdem an die öffentlichen Verbraucherschutzstellen wenden können (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Barrierefreiheitserklärung",
      lastUpdated: "Gemäß Real Decreto 1112/2018 vom 7. September",
      sections: [
        {
          title: "Bekenntnis zur Barrierefreiheit",
          body: "Costa Brava Rent a Boat verpflichtet sich, seine Website costabravarentaboat.com gemäß Real Decreto 1112/2018 vom 7. September über die Barrierefreiheit von Websites und mobilen Anwendungen des öffentlichen Sektors und unter Berücksichtigung der Web Content Accessibility Guidelines (WCAG) 2.1, Stufe AA, barrierefrei zu gestalten.\n\nObwohl diese Website privater Natur ist und nicht streng dem RD 1112/2018 unterliegt (das hauptsächlich für den öffentlichen Sektor gilt), verpflichten wir uns freiwillig, die Konformitätsstufe WCAG 2.1 AA zum Nutzen aller unserer Nutzer zu erreichen und aufrechtzuerhalten.",
        },
        {
          title: "Konformitätsstatus",
          body: "Diese Website ist teilweise konform mit WCAG 2.1, Stufe AA. Die bekannten Nichtkonformitäten werden im Folgenden aufgeführt.\n\nKonforme Aspekte:\n- Aria-label-Attribute bei allen interaktiven Elementen\n- Alt-Attribute bei Bildern\n- Vollständige Tastaturnavigation in Formularen und benutzerdefinierten Dropdowns\n- Mindestgröße von Touch-Bereichen (44×44 px)\n- WCAG-AA-Farbkontrastverhältnis im Haupttext\n- Formulare mit aria-describedby, aria-invalid und aria-required\n- Semantische Struktur mit hierarchischen Überschriften\n- Navigationsmenü mit aria-expanded, aria-hidden und aria-current\n- Landmark-Regions (nav, main, footer) auf allen Seiten\n- Modale Dialoge mit role=dialog, aria-modal und Fokusmanagement\n- Dropdowns mit ARIA-Rollen (combobox, listbox, option) und Pfeilnavigation\n- Karussells mit aria-live=polite und aria-roledescription\n- Dekorative Symbole mit aria-hidden=true markiert\n- Tabellen mit scope=col in Überschriften\n- Galerie mit semantischen, per Tastatur zugänglichen Schaltflächen",
        },
        {
          title: "Bekannte Nichtkonformitäten",
          body: "- Kontrast von Platzhaltern: Einige Formularfelder weisen Platzhaltertext mit einem Kontrast unter 4,5:1 auf (Browserbeschränkung).\n- CSP-Header mit Inline-Skripten: Die Content Security Policy enthält unsafe-inline, das von Google Tag Manager benötigt wird. Wir prüfen Nonce-basierte Alternativen.\n\nLetzte Überprüfung durchgeführt: März 2026. Nächste Überprüfung geplant: September 2026.",
        },
        {
          title: "Kontakt und Beschwerden",
          body: "Wenn Sie auf unserer Website eine Barriere feststellen oder Inhalte in einem alternativen Format benötigen, können Sie uns kontaktieren:\n- E-Mail: info@costabravarentaboat.com\n- Telefon: +34 611 500 372\n\nWir verpflichten uns, innerhalb von maximal 5 Werktagen zu antworten.\n\nWenn Sie keine zufriedenstellende Antwort erhalten, können Sie eine Beschwerde über das Portal der spanischen Staatsverwaltung einreichen (https://administracion.gob.es).",
        },
        {
          title: "Datum der Aktualisierung",
          body: "Diese Erklärung wurde am 17. März 2026 durch Selbstbewertung aktualisiert.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "Von",
    publishedOn: "Veröffentlicht am",
    updatedOn: "Aktualisiert am",
    readMore: "Mehr über den Autor",
    verifiedProfilesLabel: "Verifizierte Profile",
  },

  homeReviewsBlock: {
    title: "Was unsere Kunden sagen",
    subtitle: "Verifizierte Google Maps Bewertungen",
    viewAll: "Alle Bewertungen ansehen",
    fallbackAuthor: "Verifizierter Kunde",
  },

  contentSummary: {
    keyTakeawaysTitle: "Wichtigste Punkte",
    quickFactsTitle: "Schnelle Fakten",
  },

  cookieBanner: {
    ariaLabel: "Cookie-Hinweis",
    wink: "Salzige Cookies, wie das Meer.",
    message:
      "Eigene Cookies sind serienmäßig an Bord. Cookies von Drittanbietern für Analyse und Werbung kommen nur mit, wenn du zustimmst.",
    cookiesPolicy: "Cookie-Richtlinie",
    privacyPolicy: "Datenschutzerklärung",
    essentialOnly: "Nur essenzielle",
    acceptAll: "Alle akzeptieren",
  },

  relatedLocations: {
    boatTitle: "Ziele per Boot",
    boatIntro: "Fahre vom Hafen Blanes in den Norden der Costa Brava",
    carTitle: "Übernachtest du in der Nähe?",
    carIntro: "Wenn du an der Maresme-Küste bist, liegt der Hafen von Blanes nur wenige Autominuten entfernt.",
    categoriesTitle: "Bootstypen",
    categoriesIntro: "Finde das perfekte Boot für deine Erfahrung",
    viewDetails: "Details ansehen",
    viewBoats: "Boote ansehen",
    locations: {
      costaBrava: {
        name: "Bootsverleih an der Costa Brava",
        description: "Entdecke die ganze Küste per Boot: Routen, Buchten und Ziele ab dem Hafen von Blanes.",
        duration: "Gesamte Region",
      },
      blanes: {
        name: "Bootsverleih in Blanes",
        description: "Heimathafen mit kostenlosem Parkplatz nahe dem Liegeplatz. Startpunkt aller Ausfahrten.",
        duration: "Heimathafen",
      },
      lloret: {
        name: "Ausflug nach Lloret de Mar",
        description: "Lebhafte Strände und versteckte Buchten. Von Blanes erreichen Sie Lloret in 15-25 Minuten entlang der Küste.",
        duration: "15-25 Min. mit dem Boot",
      },
      tossa: {
        name: "Besuche Tossa de Mar",
        description: "Von Stadtmauern geschütztes mittelalterliches Städtchen, das historische Juwel der Costa Brava. Erreichbar mit Boot mit Führerschein oder Exkursion mit Skipper.",
        duration: "30-45 Min. mit Führerschein",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "Der nächstgelegene Bootsverleih für alle, die in Malgrat übernachten.",
        duration: "10 Min. mit dem Auto",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Resort-Zone, eine Viertelstunde vom Hafen Blanes entfernt.",
        duration: "15 Min. mit dem Auto",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, Altstadt und der Hafen von Blanes in 20 Minuten.",
        duration: "20 Min. mit dem Auto",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Hotelzone mit direkter Anbindung per R1-Zug oder Auto.",
        duration: "18 Min. mit dem Auto",
      },
      palafolls: {
        name: "Palafolls",
        description: "Der perfekte Ausflug von den Campingplätzen in Palafolls.",
        duration: "12 Min. mit dem Auto",
      },
      tordera: {
        name: "Tordera",
        description: "Tor zur Costa Brava, mit einfachem Parken am Hafen.",
        duration: "15 Min. mit dem Auto",
      },
    },
    categories: {
      licenseFree: {
        name: "Ohne Führerschein: Regeln 2026",
        description: "Seit dem 1. Oktober 2026 werden keine Boote mehr ohne Schein vermietet. Ihre Optionen: mit dem Titulín selbst steuern oder mit Skipper ausfahren.",
        features: ["Mit Titulín", "Ohne Prüfung", "Oder mit Skipper"],
      },
      licensed: {
        name: "Boote mit Führerschein",
        description: "Leistungsstarke Boote für fortgeschrittene Navigation mit Bootsführerschein.",
        features: ["80-115 PS", "Höhere Geschwindigkeit", "Größere Reichweite"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Was unsere Gäste nach der Fahrt sagen",
      subtitle:
        "Echte Bewertungen von Familien, Paaren und Gruppen, die mit uns von Blanes aus in See gestochen sind. Ohne Filter, ohne Retusche.",
      ratingLabel: "Auf Grundlage von {count} Bewertungen",
    },
    intro: {
      title: "Echte Erlebnisse auf dem Meer",
      paragraph1:
        "Jede Saison legen Hunderte Familien, Paare und Freundesgruppen vom Hafen von Blanes ab, um die schönsten Buchten der Costa Brava zu entdecken. Das sind ihre Worte, ungefiltert.",
      paragraph2:
        "Wir betreuen in 8 Sprachen, vermieten Motorboote mit der Licencia de Navegación und bieten die private Tour mit Skipper, wenn Sie lieber entspannen möchten. Wir sagen es nicht selbst: Es sagen die, die bereits an Bord waren.",
      imageAlt: "Paar segelt mit einer Trimarchi 57S entlang der Costa Brava",
    },
    filter: { title: "Nach Boot filtern", all: "Alle" },
    card: { viewBoat: "{boat} ansehen" },
    pagination: {
      showMore: "Weitere Bewertungen anzeigen",
      showing: "{shown} von {total} angezeigt",
    },
    photoBreakAlt: "Sonnenuntergang beim Segeln entlang der Costa Brava",
    cta: {
      title: "Bereit für deine eigene Geschichte auf See?",
      paragraph:
        "Buchen ohne Online-Zahlung: Du schreibst uns, wir bestätigen per WhatsApp, und am Tag musst du nur noch an Bord gehen.",
      primary: "Unsere Flotte ansehen",
      secondary: "Häufige Fragen",
    },
    countries: {
      ar: "Argentinien",
      at: "Österreich",
      be: "Belgien",
      ca: "Kanada",
      ch: "Schweiz",
      cl: "Chile",
      co: "Kolumbien",
      cz: "Tschechien",
      de: "Deutschland",
      dk: "Dänemark",
      es: "Spanien",
      fr: "Frankreich",
      gb: "Vereinigtes Königreich",
      ie: "Irland",
      it: "Italien",
      mx: "Mexiko",
      nl: "Niederlande",
      no: "Norwegen",
      pl: "Polen",
      pt: "Portugal",
      ru: "Russland",
      se: "Schweden",
      us: "USA",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · Neues Konzept!",
      title: "Boot teilen. Leute kennenlernen. Costa Brava erleben.",
      subtitle:
        "Steigen Sie bei einer geteilten Fahrt ab Blanes ein und verbringen Sie einen halben Tag in den Buchten mit neuen Leuten.",
      priceHook: "4 Stunden · 40€/Person",
      priceNote: "Nur 10€ pro Person und Stunde",
      scarcity: "Begrenzte Plätze pro Boot · Warteliste offen",
      socialProof: "{rating}★ auf Google · {count} Bewertungen",
      cta: "Kostenlos anmelden",
    },
    chips: [
      "Es steuert, wer den Titulín hat",
      "Einer aus der Gruppe steuert",
      "Ab dem Hafen von Blanes",
      "April–Oktober",
    ],
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Brauche ich einen Führerschein?",
        a: "Ja: Seit dem 1. Oktober 2026 schreibt das Gesetz vor, dass wer steuert, mindestens die Licencia de Navegación (Titulín) hat, an 1 Tag ohne Prüfung erhältlich. Der Rest der Gruppe fährt als Passagier mit. Wir passen die geteilten Fahrten gerade an diese Regel an: Tragen Sie sich ein und wir melden uns.",
      },
      {
        q: "Was kostet es?",
        a: "10€ pro Person und Stunde. Ein halber Tag mit 4 Stunden kommt auf 40€ pro Person bei geteiltem Boot. Die Zahlung wird separat abgewickelt, ohne Online-Zahlung.",
      },
      {
        q: "Bin ich mit Leuten zusammen, die ich nicht kenne?",
        a: "Ja, genau das ist der Sinn: Wir bringen mehrere Personen oder kleine Gruppen auf demselben Boot zusammen, um neue Leute kennenzulernen. Kleine Gruppen von 4 bis 5.",
      },
      {
        q: "Wann und von wo starten wir?",
        a: "Ab dem Hafen von Blanes, April bis Oktober (09:00–20:00). Wir bereiten die ersten Fahrten vor: Tragen Sie sich ein und wir melden uns.",
      },
    ],
    form: {
      title: "Sichern Sie sich Ihren Platz auf der Liste",
      subtitle: "Wir informieren Sie über die ersten Fahrten. Unverbindlich.",
      name: "Name",
      namePlaceholder: "Ihr Vor- und Nachname",
      phone: "Telefon / WhatsApp",
      email: "E-Mail",
      emailHint: "Optional",
      people: "Wie viele sind Sie?",
      when: "Wann möchten Sie fahren?",
      whenFlexible: "Flexibel / egal wann",
      whenOptions: ["Flexibel / egal wann", "Juni", "Juli", "August", "September"],
      pilot: "Würden Sie selbst steuern?",
      pilotHint: "Zum Steuern braucht man die Licencia de Navegación (Titulín). Es hilft uns, die Gruppe zu organisieren.",
      pilotYes: "Ja, kein Problem",
      pilotMaybe: "Vielleicht",
      pilotNo: "Lieber soll jemand anderes steuern",
      message: "Möchten Sie uns noch etwas sagen?",
      messagePlaceholder: "Sagen Sie uns, was Sie suchen (optional)",
      submit: "Kostenlos anmelden",
      submitting: "Wird gesendet...",
      reassurance: "Unverbindlich · begrenzte Plätze",
      successTitle: "Sie stehen auf der Liste!",
      successText: "Danke. Sie erfahren als Erste, sobald wir die geteilten Fahrten öffnen.",
      errorText: "Wir konnten Ihre Daten nicht senden. Versuchen Sie es erneut oder schreiben Sie uns auf WhatsApp.",
      requiredError: "Bitte füllen Sie Ihren Namen und Telefon aus.",
    },
  },
  routes: {
    title: 'Vorgeschlagene Routen',
    subtitle: 'Entdecken Sie die besten Bootsrouten ab dem Hafen von Blanes',
    bookBoat: 'Boot buchen',
    introText: 'Vom Hafen von Blanes, dem Tor zur Costa Brava, haben Sie direkten Zugang zu einigen der spektakulärsten Küstenrouten des Mittelmeers. Jede Route ist für verschiedene Erfahrungsstufen und Dauern konzipiert, von 1-stündigen Ausflügen bis zu Ganztagesexkursionen. Entdecken Sie unsere',
    introFleetLink: 'verfügbaren Boote',
    introSuffix: 'um das perfekte Boot für Ihre Route zu finden.',
    lloretTitle: 'Lloret de Mar per Boot',
    lloretDesc: 'Goldene Strande, versteckte Buchten und Nachtleben. Nur 25 Min. per Boot ab Blanes.',
    tossaTitle: 'Tossa de Mar per Boot',
    tossaDesc: 'Die mittelalterliche Vila Vella, beeindruckende Klippen und die unberuhrtesten Buchten der Costa Brava.',
    pricesTitle: 'Preise und Tarife',
    pricesDesc: "Sehen Sie die Saisonpreise unserer führerscheinpflichtigen Motorboote und der privaten Tour mit Skipper.",
    guide: {
      heading: 'Leitfaden zum Befahren der Costa Brava von Blanes aus',
      geographyTitle: 'Die Küste: von Blanes nach Tossa de Mar',
      geographyBody: 'Der Hafen von Blanes markiert den Beginn der Costa Brava. Wenn Sie nach Norden fahren, folgt auf den Felsen Sa Palomera eine Abfolge von Buchten mit türkisfarbenem Wasser: Cala Sant Francesc, Santa Cristina und Cala Treumal, bevor Sie Lloret de Mar erreichen (etwa 25 Minuten mit dem Boot), und weiter Cala Boadella und die unberührten Buchten von Tossa de Mar mit der mittelalterlichen Vila Vella, die das Meer überragt. Mit einem Boot mit Führerschein dauert die Strecke Blanes–Tossa etwa 30-45 Minuten ruhiger Fahrt entlang der Küste.',
      seaTitle: 'Meeresbedingungen und Winde',
      seaBody: "Der südliche Abschnitt der Costa Brava bietet im Sommer im Allgemeinen komfortables Fahren. Morgens ist das Meer meist ruhig; nachmittags kann der Garbí aufkommen, die Südwestbrise, die die Oberfläche leicht kräuselt. Der Wind, auf den man achten sollte, ist die Tramontana, ein starker Nordwind, der schnell aufziehen kann: Prüfen Sie immer den Seewetterbericht, bevor Sie ablegen. Mit unseren führerscheinpflichtigen Motorbooten, die Sie mit der Licencia de Navegación steuern, erkunden Sie all diese Buchten sicher.",
      calasTitle: 'Buchten und Schnorcheln',
      calasBody: 'Die Buchten zwischen Blanes und Tossa haben felsige Böden und kristallklares Wasser, ideal zum Ankern und Schnorcheln. Cala Bona, Cala Treumal und Santa Cristina bieten geschützte Gewässer; in Lloret die Cala Boadella; und in Richtung Tossa Cala Llevadó, Cala Giverola und Cala Pola, viele nur vom Meer aus erreichbar. Denk daran, auf sandigem Grund zu ankern (niemals auf den geschützten Posidonia-Wiesen) und genügend Leine zu geben, damit der Anker greift.',
      seasonTitle: 'Beste Zeit zum Fahren',
      seasonBody: 'Die Fahrsaison läuft von April bis Oktober mit Abfahrtszeiten von 09:00 bis 20:00 Uhr. Juli und August bieten das wärmste und stabilste Meer, ideal zum Baden und Schnorcheln; Juni und September sind perfekt für alle, die weniger überfüllte Buchten und goldenes Licht suchen. Außerhalb der Saison sind wir nicht in Betrieb. In den Sommermonaten empfiehlt sich eine frühzeitige Reservierung: Die Verfügbarkeit von Booten und Zeitfenstern ist begrenzt.',
    },
  },
  lastUpdated: {
    label: 'Letzte Aktualisierung',
  },
  relatedContent: {
    sectionTitle: "Das könnte Sie auch interessieren",
    learnMore: "Mehr erfahren",
    types: {
      blog: "Blog",
      actividad: "Aktivität",
      ubicacion: "Standort",
      guia: "Ratgeber",
    },
    items: {
      locationBlanes: [
        { title: "Die ganze Costa Brava mit dem Boot erkunden", description: "Routen, Buchten und Ziele ab dem Hafen von Blanes" },
        { title: "Die 10 schönsten Buchten von Blanes mit dem Boot", description: "Entdecken Sie die schönsten Buchten, die nur vom Meer aus erreichbar sind" },
        { title: "Schnorchel-Bootstour", description: "Die besten Schnorchelbuchten bei Blanes" },
        { title: "Jetski-Verleih ohne Führerschein", description: "Jetski-Rundkurs und geführte Tour ab Blanes" },
        { title: "Bootsrouten ab Blanes", description: "5 Routen mit interaktiven Karten" },
      ],
      locationLloret: [
        { title: "Die besten Buchten der Costa Brava mit dem Boot", description: "Die 10 spektakulärsten Buchten zwischen Blanes und Tossa" },
        { title: "Bootstour bei Sonnenuntergang", description: "Sonnenuntergangserlebnis auf dem Boot" },
        { title: "Boote mit Führerschein", description: "Mit dem Titulín selbst nach Lloret und Tossa fahren" },
        { title: "Rollerverleih in Lloret de Mar", description: "Erkunden Sie die Costa Brava auf der Straße, Roller ab 45€/Tag mit Versicherung inklusive" },
        { title: "Jetskis bei Lloret", description: "Rundkurs und geführte Jetski-Tour ab Blanes, ohne Führerschein" },
      ],
      locationTossa: [
        { title: "Weitere Ziele an der Costa Brava", description: "Entdecken Sie alle Routen und Buchten der Costa Brava mit dem Boot" },
        { title: "Die besten Buchten der Costa Brava mit dem Boot", description: "Die 10 spektakulärsten Buchten zwischen Blanes und Tossa" },
        { title: "Boote mit Führerschein", description: "Erreichen Sie Tossa in 30 Min. mit unseren leistungsstarken Booten" },
        { title: "Angeln vom Boot", description: "Sportangeln in den Gewässern der Costa Brava" },
        { title: "Jetski-Tour nach Tossa", description: "Geführte Jetski-Route von Blanes nach Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Bootsverleih in Blanes", description: "Heimathafen mit kostenlosem Parkplatz und allen Services" },
        { title: "Ausflug nach Lloret de Mar", description: "Spektakuläre Strände und Buchten 25 Min. mit dem Boot entfernt" },
        { title: "Fahren Sie nach Tossa de Mar", description: "Mittelalterliche Vila Vella und kristallklare Buchten, 30-45 Min. mit Führerschein" },
        { title: "Die besten Buchten der Costa Brava mit dem Boot", description: "Die 10 spektakulärsten Buchten zwischen Blanes und Tossa" },
      ],
      activitySnorkel: [
        { title: "Die besten Buchten von Blanes mit dem Boot", description: "Buchten mit kristallklarem Wasser, perfekt zum Schnorcheln" },
        { title: "Boote mit Führerschein", description: "Schnorchelbuchten von Blanes bis Tossa, mit dem Titulín" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
        { title: "Jetski-Rundkurs", description: "Jetski-Adrenalin ohne Führerschein vor Blanes" },
      ],
      activityFamilies: [
        { title: "Was man auf ein Boot mitnimmt", description: "Komplette Checkliste für Ihren Tag auf See" },
        { title: "Schnorchelausflug", description: "Eine perfekte Aktivität für Kinder" },
        { title: "Bootsverleih-Preise", description: "Preise nach Saison ansehen" },
      ],
      activitySunset: [
        { title: "Bootsrouten ab Blanes", description: "5 Routen mit interaktiven Karten" },
        { title: "Die besten Buchten der Costa Brava mit dem Boot", description: "Die 10 spektakulärsten Buchten zwischen Blanes und Tossa" },
        { title: "Boote mit Führerschein", description: "Die goldene Stunde vom eigenen Motorboot aus, mit dem Titulín" },
      ],
      activityFishing: [
        { title: "Boote mit Führerschein", description: "Leistungsstarke Boote für Angelgebiete" },
        { title: "Bootsrouten ab Blanes", description: "Entdecken Sie die besten Gebiete" },
        { title: "Bootsverleih Costa Brava", description: "8 Boote in Blanes verfügbar" },
        { title: "Jetski-Tour", description: "Geführte Jetski-Route von Blanes nach Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "Boot ohne vs. mit Führerschein", description: "Kompletter Vergleichsratgeber" },
        { title: "Boote für Familien", description: "Ein Familientag mit dem Titulín oder mit Skipper" },
        { title: "Was man aufs Boot mitnimmt", description: "Checkliste für Ihren Tag auf See" },
        { title: "Jetski-Verleih ohne Führerschein", description: "Jetski-Rundkurs und geführte Tour ab Blanes" },
      ],
      categoryLicensed: [
        { title: "Boot ohne vs. mit Führerschein", description: "Kompletter Vergleichsratgeber" },
        { title: "Angeln vom Boot", description: "Boote mit Führerschein für Angelgebiete" },
        { title: "Ausflug nach Tossa de Mar", description: "In 30 Min. mit einem Boot mit Führerschein erreichbar" },
        { title: "Die Bootsroute von Blanes nach Tossa", description: "Zeiten, Buchten und Tipps für die Fahrt am eigenen Steuer" },
        { title: "Private Tour mit Skipper", description: "Ohne Schein und ohne Steuern: Der Skipper bringt Sie nach Tossa" },
        { title: "Boat Club in Blanes", description: "Fahren mit Monatsbeitrag. Warteliste offen" },
      ],
      jetskiHub: [
        { title: "Jetski-Rundkurs", description: "Fahren Sie einen Jetski ohne Führerschein auf einem überwachten Rundkurs vor Blanes" },
        { title: "Geführte Jetski-Tour nach Tossa", description: "Geführte Route von Blanes nach Tossa de Mar mit Betreuer" },
        { title: "eFoil in Blanes", description: "Fliegen Sie mit einem elektrischen Board über das Wasser, mit Lehrer und ohne Führerschein" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
      ],
      jetskiCircuito: [
        { title: "Jetski-Verleih in Blanes", description: "Alle Jetski-Erlebnisse ohne Führerschein" },
        { title: "Geführte Jetski-Tour nach Tossa", description: "Geführte Route von Blanes nach Tossa de Mar mit Betreuer" },
        { title: "eFoil in Blanes", description: "Fliegen Sie mit einem elektrischen Board über das Wasser, mit Lehrer und ohne Führerschein" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
      ],
      jetskiExcursion: [
        { title: "Jetski-Verleih in Blanes", description: "Alle Jetski-Erlebnisse ohne Führerschein" },
        { title: "Jetski-Rundkurs ohne Führerschein", description: "Erster Kontakt auf einem überwachten Rundkurs vor Blanes" },
        { title: "Ausflug nach Tossa de Mar", description: "Entdecken Sie die Vila Vella und ihre kristallklaren Buchten" },
        { title: "eFoil in Blanes", description: "Fliegen Sie mit einem elektrischen Board über das Wasser, mit Lehrer und ohne Führerschein" },
      ],
      efoilBlanes: [
        { title: "Jetski-Verleih in Blanes", description: "Alle Jetski-Erlebnisse ohne Führerschein" },
        { title: "Jetski-Rundkurs", description: "Fahren Sie einen Jetski ohne Führerschein auf einem überwachten Rundkurs vor Blanes" },
        { title: "Geführte Jetski-Tour nach Tossa", description: "Geführte Route von Blanes nach Tossa de Mar mit Betreuer" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
      ],
      locationMalgrat: [
        { title: "Jetski-Verleih in Blanes", description: "Rundkurs und geführte Jetski-Tour, nur wenige Minuten von Malgrat entfernt" },
        { title: "Jetski-Rundkurs", description: "Fahren Sie einen Jetski ohne Führerschein auf einem überwachten Rundkurs vor Blanes" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
      ],
      locationSantaSusanna: [
        { title: "Jetski-Verleih in Blanes", description: "Rundkurs und geführte Jetski-Tour, nur wenige Minuten von Santa Susanna entfernt" },
        { title: "Jetski-Rundkurs", description: "Fahren Sie einen Jetski ohne Führerschein auf einem überwachten Rundkurs vor Blanes" },
        { title: "Bootsverleih Blanes", description: "Alles über Bootsmiete im Hafen von Blanes" },
      ],
      scooters: [
        { title: "Bootsverleih in Lloret de Mar", description: "Spektakuläre Strände und Buchten ab dem Hafen von Blanes" },
        { title: "Boote mit Führerschein", description: "Selbst steuern mit dem Titulín, an 1 Tag ohne Prüfung erhältlich" },
        { title: "Jetski-Verleih ohne Führerschein", description: "Rundkurs und geführte Jetski-Tour ab Blanes" },
        { title: "Ausflug nach Tossa de Mar", description: "Entdecken Sie die Vila Vella und ihre kristallklaren Buchten" },
      ],
      boatClub: [
        { title: "Bootsverleih in Blanes", description: "Alles zur Bootsmiete im Hafen von Blanes" },
        { title: "Boote mit Führerschein", description: "Steuern Sie Ihr Boot selbst mit dem Bootsführerschein" },
        { title: "Boot mieten mit Skipper", description: "Private Ausfahrt mit Skipper ab dem Hafen von Blanes" },
        { title: "Bootsführerschein (Titulín)", description: "Was er ist und was er erlaubt" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Schnorcheln mit dem Boot ab Blanes: beste Buchten | Costa Brava Rent a Boat',
        seoDescription: "Schnorcheln mit dem Boot ab Blanes in Cala Sant Francesc, Sa Forcanera oder Cala Treumal. Seit dem 1. Oktober 2026 mit dem Titulín auf unseren Motorbooten oder mit Skipper auf der privaten Tour.",
        h1: 'Schnorcheln mit dem Boot ab Blanes',
        intro: "Vom Hafen Blanes aus erreichst du in wenigen Fahrminuten Buchten mit kristallklarem Wasser und felsigem Grund, perfekt zum Schnorcheln. Mit dem Titulín steuerst du eines unserer Motorboote, wählst deine Bucht, wirfst Anker und gehst in deinem Tempo ins Wasser; ohne Schein fährst du mit Skipper auf der privaten Tour.",
        spotsTitle: 'Beste Buchten zum Schnorcheln in der Nähe von Blanes',
        spots: [
          {
            name: 'Cala Sant Francesc (Cala Bona)',
            description: 'Geschützte Bucht mit Pinien direkt vor Blanes, ruhiges Wasser und seitliche Felsen voller Leben: der beste erste Ankerplatz zum Schnorcheln mit der Familie.',
          },
          {
            name: 'Sa Forcanera',
            description: 'Kleine Bucht unterhalb der Klippen des Botanischen Gartens Marimurtra, mit tiefem und transparentem Wasser, ideal zum Schwimmen über felsigem Grund.',
          },
          {
            name: 'Cala Treumal',
            description: 'An der Grenze zwischen Blanes und Lloret, Untergrund aus Fels und Sand, der Fische anzieht; guter Ankerplatz, geschützt vor dem Garbí.',
          },
          {
            name: 'Punta de Santa Anna',
            description: 'Neben der Burg Sant Joan, Felswände, die ins Meer abfallen, mit hervorragender Sicht zur Beobachtung mediterraner Fauna.',
          },
        ],
        boatsTitle: 'Welches Boot zum Schnorcheln wählen',
        boatsIntro: "Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fährst mit Skipper. Mit dem Titulín steuerst du eines unserer drei führerscheinpflichtigen Motorboote mit 6 oder 7 Plätzen; auf der privaten Tour mit Skipper, für bis zu 6 Personen, braucht niemand aus der Gruppe einen Schein.",
        practicalTitle: 'Praktische Informationen',
        practicalBody: "Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Alle diese Buchten liegen nur wenige Minuten vom Hafen entfernt. Bring deine Taucherbrille und Schnorchel, Sonnenschutz und Wasser mit. Denk daran, über Sand zu ankern, niemals über Seegraswiesen.",
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          {
            q: 'Brauche ich einen Führerschein, um mit dem Boot von Blanes aus zu schnorcheln?',
            a: "Ja: Seit dem 1. Oktober 2026 brauchst du zum Steuern mindestens die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich. Hat niemand aus der Gruppe einen Schein, bringt euch die private Tour mit Skipper zu den Buchten.",
          },
          {
            q: 'Ist die Schnorchelausrüstung inbegriffen?',
            a: "Wir empfehlen, deine eigene Brille und Schnorchel mitzubringen, damit du eine bequeme Größe hast. Beachte, dass das Benzin nicht inklusive ist: Es wird separat nach Verbrauch abgerechnet.",
          },
        ],
        ctaTitle: 'Buche deinen Schnorchelausflug in Blanes',
        ctaText: "Wähle Datum und Boot, mit Titulín oder mit Skipper, und plane den besten Schnorcheltag in den Buchten von Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Schnorcheln mit dem Boot in Lloret de Mar: Calas Boadella und Banys | Costa Brava Rent a Boat',
        seoDescription: 'Entdecke die besten Schnorchelbuchten von Lloret de Mar mit dem Boot ab Blanes: Cala Boadella, Cala Banys, Cala dels Frares. Boot mit Führerschein, ca. 25 Minuten Fahrt.',
        h1: 'Schnorcheln mit dem Boot in Lloret de Mar',
        intro: 'Lloret de Mar verbirgt einige der Buchten mit dem besten Wasser an der südlichen Costa Brava, viele nur vom Meer aus erreichbar. Von Blanes aus erreichst du in etwa 25 Fahrminuten diese felsigen Winkel und erkundest sie schnorchelnd ohne die Menschenmassen vom Strand.',
        spotsTitle: 'Beste Buchten zum Schnorcheln in Lloret de Mar',
        spots: [
          {
            name: 'Cala Boadella',
            description: 'Eine der schönsten Buchten von Lloret; ihr südliches Ende ist felsig mit klarem Wasser, wo man Fische schon beim ersten Eintauchen sehen kann.',
          },
          {
            name: 'Cala Banys',
            description: 'Felsige Einbuchtung mit dunklen Klippen und tiefem Wasser, ein Klassiker zum Felssschnorcheln mit guter Sicht.',
          },
          {
            name: 'Cala dels Frares',
            description: 'Kleine Kieselbucht umgeben von senkrechten Wänden, Zufluchtsort mediterraner Fauna, ideal zum langsamen Schwimmen.',
          },
          {
            name: 'Santa Cristina',
            description: 'Weitläufige Sandbucht mit felsigen Enden; die Seiten bieten einfaches und sicheres Schnorcheln, perfekt für Anfänger.',
          },
        ],
        boatsTitle: 'Welches Boot wählen, um nach Lloret zu gelangen',
        boatsIntro: "Um die Buchten von Lloret zu erreichen, brauchst du eines unserer führerscheinpflichtigen Boote, die du mit dem Titulín steuerst, oder die private Tour mit Skipper. Sie schaffen die Strecke ab Blanes in etwa 25 Minuten und geben dir die Freiheit, mehrere Buchten in einer Ausfahrt zu verbinden.",
        practicalTitle: 'Praktische Informationen',
        practicalBody: 'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Die Fahrt zu den Buchten von Lloret dauert etwa 25 Minuten ruhige Fahrt entlang der Küste. Bring deine Taucherbrille und Schnorchel, Sonnenschutz und Wasser mit. Ankere über Sand, niemals über Seegraswiesen.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          {
            q: 'Wie lange dauert die Fahrt von Blanes zu den Buchten von Lloret mit dem Boot?',
            a: 'Etwa 25 Minuten ruhige Fahrt entlang der Küste, je nach Bucht und Seegang.',
          },
          {
            q: 'Welche Buchten von Lloret sind am besten zum Schnorcheln?',
            a: 'Cala Boadella, Cala Banys und Cala dels Frares zeichnen sich durch ihren felsigen Grund und die Transparenz des Wassers aus.',
          },
        ],
        ctaTitle: 'Buche deinen Schnorchelausflug in Lloret de Mar',
        ctaText: 'Wähle Datum und Boot mit Führerschein und entdecke die Schnorchelbuchten von Lloret ab Blanes.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Schnorcheln mit dem Boot in Tossa de Mar: unberührte Buchten und geschützte Gewässer | Costa Brava Rent a Boat',
        seoDescription: 'Schnorchle im klaren Wasser von Tossa de Mar: La Mar Menuda, Cala Giverola, Cala Pola. Bootsfahrt mit Führerschein ab Blanes, 30-45 Minuten Fahrt.',
        h1: 'Schnorcheln mit dem Boot in Tossa de Mar',
        intro: 'Tossa de Mar ist eines der besten Schnorchelziele an der Costa Brava: Ein Teil seiner Küste ist geschützt, mit felsigem Grund und Wiesen voller Leben. Von Blanes sind es etwa 30-45 Fahrminuten mit einem Boot mit Führerschein zu seinen unberührtesten Buchten.',
        spotsTitle: 'Beste Buchten zum Schnorcheln in Tossa de Mar',
        spots: [
          {
            name: 'La Mar Menuda',
            description: 'Neben der Altstadt, eine Bucht mit geschütztem Wasser und felsigem Grund, sehr geschätzt von Tauchern und Schnorchlern wegen ihres Artenreichtums.',
          },
          {
            name: 'Cala Giverola',
            description: 'Tiefe Bucht zwischen Bergen eingeklemmt, mit besonders klarem Wasser und Felswänden, perfekt zum Schwimmen und Fischbeobachten.',
          },
          {
            name: 'Cala Pola',
            description: 'Geschützte Naturlandschaft nördlich von Tossa, mit Fels- und Sandgrund und hervorragender Transparenz.',
          },
          {
            name: 'Cala Futadera',
            description: 'Unberührte Bucht ohne Straßenzugang, nur per Boot oder Wanderweg erreichbar; sauberes und ruhiges Wasser, ein exklusiver Schnorchelankerplatz.',
          },
        ],
        boatsTitle: 'Welches Boot wählen, um nach Tossa zu gelangen',
        boatsIntro: "Tossa liegt 30-45 Minuten von Blanes entfernt, mit einem unserer führerscheinpflichtigen Boote, die du mit dem Titulín steuerst, oder mit der privaten Tour mit Skipper. So kannst du den Tag damit verbringen, mehrere Buchten zu erkunden.",
        practicalTitle: 'Praktische Informationen',
        practicalBody: 'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Die Fahrt nach Tossa dauert 30-45 Minuten; daher empfiehlt es sich, Zeiträume von 4 Stunden oder mehr zu buchen, um das Ziel ohne Eile zu genießen. Bring deine Taucherbrille und Schnorchel, Sonnenschutz und Wasser mit. Respektiere die Schutzzonen und ankere nur über Sand.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          {
            q: 'Kann man von Blanes nach Tossa mit einem Boot ohne Führerschein fahren?',
            a: "Nein. Seit dem 1. Oktober 2026 brauchst du zum Mieten mindestens die Licencia de Navegación (Titulín); damit erreichst du Tossa in 30-45 Minuten ab Blanes. Ohne Schein kannst du mit Skipper auf der privaten Tour fahren.",
          },
          {
            q: 'Warum ist Tossa gut zum Schnorcheln?',
            a: 'Ein Teil seiner Küste ist geschützt, mit sehr gut erhaltenen Felsböden und Wiesen; Buchten wie La Mar Menuda oder Giverola bieten hervorragende Sicht.',
          },
        ],
        ctaTitle: 'Buche deinen Schnorchelausflug in Tossa de Mar',
        ctaText: 'Wähle Datum und Boot mit Führerschein und widme den Tag den geschützten Buchten von Tossa ab Blanes.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Schnorcheln mit dem Boot entlang der Costa Brava: die besten Buchten ab Blanes | Costa Brava Rent a Boat',
        seoDescription: "Erkunde mit dem Boot die besten Schnorchelbuchten der südlichen Costa Brava, von Blanes bis Tossa de Mar, mit dem Titulín auf unseren Motorbooten oder mit Skipper auf der privaten Tour.",
        h1: 'Schnorcheln mit dem Boot entlang der Costa Brava',
        intro: 'Der südliche Abschnitt der Costa Brava, von Blanes bis Tossa de Mar, vereint Dutzende von Buchten mit felsigem Grund und transparentem Wasser, ideal zum Schnorcheln. Vom Hafen Blanes aus kannst du zwischen einem kurzen Ausflug zu den nächstgelegenen Buchten oder einem ganzen Tag entlang der Küste wählen.',
        spotsTitle: 'Unverzichtbare Schnorchelbuchten an der südlichen Costa Brava',
        spots: [
          {
            name: 'Cala Sant Francesc (Blanes)',
            description: "Die zugänglichste, geschützte und familienfreundliche Bucht: der perfekte Ausgangspunkt, nur wenige Minuten vom Hafen entfernt.",
          },
          {
            name: 'Cala Boadella (Lloret)',
            description: 'Felsiger Winkel mit klarem Wasser, einer der besten Schnorchelankerplätze im mittleren Abschnitt der Küste.',
          },
          {
            name: 'Cala Giverola (Tossa)',
            description: 'Tiefe Bucht mit kristallklarem Wasser zwischen Bergen, bereits im nördlichen Ende der Route.',
          },
          {
            name: 'Cala Pola (Tossa)',
            description: 'Geschützte Naturlandschaft mit Fels- und Sandgrund, Belohnung für diejenigen, die die vollständige Überfahrt machen.',
          },
        ],
        boatsTitle: 'Welches Boot wählen, je nachdem wie weit du fahren möchtest',
        boatsIntro: "Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fährst mit Skipper. Unsere führerscheinpflichtigen Motorboote geben dir die Freiheit, an einem Tag Buchten von Blanes, Lloret und Tossa zu verbinden; auf der privaten Tour übernimmt unser Skipper die Route.",
        practicalTitle: 'Praktische Informationen',
        practicalBody: "Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Mit einem führerscheinpflichtigen Boot erreichst du Lloret in etwa 25 Minuten und Tossa in 30-45 Minuten. Bring deine Taucherbrille und Schnorchel, Sonnenschutz und Wasser mit. Ankere immer über Sand, niemals über Seegras.",
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          {
            q: 'Welchen Abschnitt der Costa Brava kann ich bei einer Fahrt erkunden?',
            a: "Mit einem führerscheinpflichtigen Boot oder mit der privaten Tour mit Skipper kannst du an einem Tag Buchten von Blanes, Lloret und Tossa verbinden.",
          },
          {
            q: 'Was ist die beste Zeit zum Schnorcheln?',
            a: 'Von Juni bis September ist das Meer wärmer und klarer; Juli und August bieten die besten Bedingungen, Juni oder September ruhigere Buchten.',
          },
        ],
        ctaTitle: 'Buche deine Schnorchel-Route entlang der Costa Brava',
        ctaText: 'Wähle dein Boot je nachdem, wie weit du fahren möchtest, und entdecke die besten Buchten der Küste ab Blanes.',
      },
      families__locationBlanes: {
        seoTitle: 'Bootsverleih für Familien in Blanes | Costa Brava Rent a Boat',
        seoDescription:
          "Ein Familientag auf dem Boot ab Blanes: ruhige Buchten, flaches Wasser und geräumige, stabile Boote mit bis zu 7 Plätzen. Mit dem Titulín oder mit Skipper auf der privaten Tour.",
        h1: 'Bootsverleih für Familien in Blanes',
        intro:
          "Ein Tag auf dem Boot mit der Familie ab dem Hafen Blanes gehört zu den schönsten Erlebnissen an der Costa Brava: geschützte Buchten nur wenige Minuten entfernt, ruhiges Wasser, in dem die Kinder unbeschwert baden, und geräumige, stabile Boote. Mit dem Titulín steuerst du selbst; mit Skipper müsst ihr nur genießen.",
        spotsTitle: 'Die besten Buchten für Familien in der Nähe von Blanes',
        spots: [
          { name: 'Cala Sant Francesc (Cala Bona)', description: 'Von Pinien geschützte Sandbucht mit ruhigem, flachem Wasser am Ufer: der Favorit für Familien mit kleinen Kindern.' },
          { name: 'Cala Treumal', description: 'Kleine Sand- und Felsbucht zwischen Blanes und Lloret, windgeschützt, ideal zum Ankern und Baden ohne Wellengang.' },
          { name: 'Bucht von Blanes und Sa Palomera', description: 'Der große Strand von Blanes neben dem Felsen Sa Palomera, mit Einrichtungen in der Nähe und offenem, aber ruhigem Wasser für ein erstes Bad ganz in Hafennähe.' },
        ],
        boatsTitle: 'Welches Boot für einen Familienausflug wählen',
        boatsIntro:
          "Für Familien empfehlen wir geräumige, stabile Boote mit 6 oder 7 Plätzen. Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fährst mit Skipper auf der privaten Tour, bei der niemand aus der Gruppe einen Schein braucht.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          "Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Wir haben Schwimmwesten in allen Größen an Bord, auch für Kinder. Bring Sonnenschutz, Mütze, Wasser und einen Snack mit. Die Buchten rund um Blanes liegen nur wenige Minuten vom Hafen entfernt.",
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Ist es sicher, mit Kindern Boot zu fahren?', a: 'Ja. Wir stellen Rettungswesten für Kinder, die nahegelegenen Buchten sind ruhig und flach, und wir erklären dir vor der Abfahrt die Bedienung und die Sicherheit.' },
          { q: 'Braucht man für einen Familienausflug ab Blanes einen Führerschein?', a: "Ja: Seit dem 1. Oktober 2026 braucht, wer steuert, mindestens die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich. Hat niemand in der Familie einen Schein, ist die private Tour mit Skipper die Lösung: Unser Skipper steuert das Boot." },
        ],
        ctaTitle: 'Buche deinen Familien-Bootstag in Blanes',
        ctaText: 'Wähle Datum und Boot und genieße einen Tag auf dem Meer mit deinen Liebsten ab dem Hafen Blanes.',
      },
      families__locationLloret: {
        seoTitle: 'Bootsverleih für Familien in Lloret de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Ein Tag auf dem Boot mit der Familie in Lloret de Mar ab Blanes (~25 Min. mit Boot mit Führerschein): Sandstrände, ruhige Buchten und geräumige Boote mit bis zu 7 Plätzen.',
        h1: 'Bootsverleih für Familien in Lloret de Mar',
        intro:
          'Lloret de Mar verbindet weite Sandstrände und geschützte Buchten, perfekt für einen Tag mit der Familie. Von Blanes aus erreichst du es in rund 25 Minuten ruhiger Fahrt und kannst seine Strände mit der Freiheit erkunden, überall zu ankern.',
        spotsTitle: 'Die besten Strände und Buchten für Familien in Lloret',
        spots: [
          { name: 'Santa Cristina', description: 'Weiter Strand mit feinem Sand, ruhigem Wasser und Einrichtungen in der Nähe, einer der bequemsten der Gegend für einen Ausflug mit Kindern.' },
          { name: 'Cala Boadella', description: 'Von Pinien umgebene Sand- und Felsbucht mit sauberem Wasser und geschützten Bereichen, ideal zum Baden mit der Familie.' },
          { name: 'Platja de Fenals', description: 'Weiter, geschützter Strand mit sanftem Gefälle, perfekt, um in der Nähe zu ankern und den Tag mit den Kleinsten zu verbringen.' },
        ],
        boatsTitle: 'Welches Boot wählen, um mit der Familie nach Lloret zu gelangen',
        boatsIntro:
          'Lloret liegt jenseits der 2 Seemeilen, daher erreicht man es mit einem unserer Boote mit Führerschein. Sie sind geräumig und stabil (die Pacific Craft 625 fasst bis zu 7 Personen) und bewältigen die Strecke ab Blanes in etwa 25 Minuten.',
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Die Strecke nach Lloret dauert etwa 25 Minuten. Wir stellen Rettungswesten in allen Größen; bring Sonnenschutz, Mütze, Wasser und etwas zu essen mit.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Wie lange dauert die Fahrt von Blanes nach Lloret mit dem Boot?', a: 'Etwa 25 Minuten ruhiger Fahrt entlang der Küste mit einem Boot mit Führerschein.' },
          { q: 'Welcher Strand in Lloret ist mit Kindern am besten?', a: 'Santa Cristina und Fenals, wegen ihres Sandes, des ruhigen Wassers und der nahegelegenen Einrichtungen.' },
        ],
        ctaTitle: 'Buche deinen Familien-Bootstag in Lloret',
        ctaText: 'Wähle Datum und Boot mit Führerschein und genieße die Strände von Lloret mit der Familie ab Blanes.',
      },
      families__locationTossa: {
        seoTitle: 'Bootsverleih für Familien in Tossa de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Ein Tag auf dem Boot mit der Familie in Tossa de Mar ab Blanes (30-45 Min. mit Boot mit Führerschein): die Platja Gran, geschützte Buchten und geräumige Boote mit bis zu 7 Plätzen.',
        h1: 'Bootsverleih für Familien in Tossa de Mar',
        intro:
          'Tossa de Mar schenkt Familien ein unvergessliches Postkartenmotiv: die mittelalterliche Vila Vella über dem Meer und Buchten mit klarem Wasser. Von Blanes sind es etwa 30-45 Minuten Fahrt mit einem Boot mit Führerschein, ideal für einen Ganztagesausflug.',
        spotsTitle: 'Die besten Strände und Buchten für Familien in Tossa',
        spots: [
          { name: 'Platja Gran de Tossa', description: 'Der Hauptstrand, aus Sand und am Fuße der Burg; ruhiges Wasser und alle Einrichtungen für einen bequemen Tag mit Kindern.' },
          { name: 'La Mar Menuda', description: 'Geschützte Bucht neben der Altstadt, mit ruhigem Wasser, perfekt zum Ankern und Baden mit der Familie.' },
          { name: 'Cala Llevadó', description: 'Natürliche Umgebung aus Pinien und kristallklarem Wasser; eine ruhigere Bucht für alle, die dem Trubel entfliehen möchten.' },
        ],
        boatsTitle: 'Welches Boot wählen, um mit der Familie nach Tossa zu gelangen',
        boatsIntro:
          "Tossa liegt 30-45 Minuten von Blanes entfernt, mit einem unserer führerscheinpflichtigen Boote, geräumig und mit bis zu 7 Plätzen, die du mit dem Titulín steuerst; ihr könnt auch mit Skipper auf der privaten Tour fahren. Am besten bucht ihr einen halben Tag oder länger.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Die Fahrt nach Tossa dauert 30-45 Minuten. Wir stellen Rettungswesten in allen Größen; bring Sonnenschutz, Mütze, Wasser und Verpflegung für den Tag mit.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Kann man mit der Familie mit einem Boot ohne Führerschein nach Tossa fahren?', a: "Nein. Seit dem 1. Oktober 2026 braucht man zum Mieten mindestens die Licencia de Navegación (Titulín); damit erreicht ihr Tossa in 30-45 Minuten ab Blanes. Ohne Schein könnt ihr mit Skipper auf der privaten Tour fahren." },
          { q: 'Ist es ein guter Plan für einen ganzen Tag?', a: 'Ja: Aufgrund der Entfernung ist es ideal, einen halben oder ganzen Tag zu buchen und die Platja Gran mit einer nahegelegenen Bucht zu verbinden.' },
        ],
        ctaTitle: 'Buche deinen Familien-Bootstag in Tossa',
        ctaText: 'Wähle Datum und Boot mit Führerschein und erlebe einen Familientag in Tossa de Mar ab Blanes.',
      },
      families__locationCostaBrava: {
        seoTitle: 'Bootsverleih für Familien an der Costa Brava | Costa Brava Rent a Boat',
        seoDescription:
          "Familientag auf dem Boot an der südlichen Costa Brava ab Blanes: ruhige Buchten und Sandstrände von Blanes bis Tossa, mit dem Titulín auf unseren Motorbooten oder mit Skipper auf der privaten Tour.",
        h1: 'Bootsverleih für Familien entlang der Costa Brava',
        intro:
          'Die südliche Costa Brava, von Blanes bis Tossa de Mar, ist wie geschaffen, um sie mit der Familie zu genießen: geschützte Buchten, Sandstrände und ruhiges Wasser. Ab dem Hafen Blanes wählst du zwischen einem kurzen Ausflug zu den nahegelegenen Buchten oder einem Tag entlang der Küste.',
        spotsTitle: 'Unverzichtbare familienfreundliche Buchten und Strände',
        spots: [
          { name: 'Cala Sant Francesc (Blanes)', description: "Die zugänglichste und geschützteste, nur wenige Minuten vom Hafen entfernt: der perfekte Plan für den Einstieg mit Kindern." },
          { name: 'Santa Cristina (Lloret)', description: 'Großer Sandstrand mit Einrichtungen und ruhigem Wasser, im mittleren Abschnitt der Küste.' },
          { name: 'Platja Gran de Tossa', description: 'Sand am Fuße der mittelalterlichen Vila Vella, die Belohnung für alle, die die gesamte Überfahrt mit einem Boot mit Führerschein machen.' },
        ],
        boatsTitle: 'Welches Boot wählen, je nachdem wie weit du fahren möchtest',
        boatsIntro:
          "Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fährst mit Skipper. Unsere führerscheinpflichtigen Motorboote, geräumig und mit bis zu 7 Plätzen, erreichen Lloret und Tossa; die private Tour mit Skipper bietet Platz für bis zu 6 Personen.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          "Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Mit einem führerscheinpflichtigen Boot erreichst du Lloret in etwa 25 Minuten und Tossa in 30-45 Minuten. Wir haben Schwimmwesten in allen Größen an Bord.",
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Welchen Abschnitt können wir mit der Familie an einem Tag zurücklegen?', a: "Mit einem führerscheinpflichtigen Boot oder mit der privaten Tour mit Skipper: Buchten von Blanes, Lloret und Tossa an einem Tag." },
          { q: 'Wann ist die beste Zeit für einen Ausflug mit Kindern?', a: 'Von Juni bis September, wenn das Meer wärmer und ruhiger ist; Juli und August bieten die besten Badebedingungen.' },
        ],
        ctaTitle: 'Buche deinen Familien-Bootstag entlang der Costa Brava',
        ctaText: 'Wähle dein Boot je nachdem, wie weit du fahren möchtest, und genieße die Küste mit der Familie ab Blanes.',
      },
      sunset__locationBlanes: {
        seoTitle: 'Bootsausflug bei Sonnenuntergang in Blanes | Costa Brava Rent a Boat',
        seoDescription:
          "Fahre am späten Nachmittag ab Blanes hinaus und genieße das goldene Licht über der Küste, dem Felsen Sa Palomera und der Bucht. Entspannte Bootsfahrt, mit dem Titulín oder mit Skipper.",
        h1: 'Bootsausflug bei Sonnenuntergang in Blanes',
        intro:
          'Am späten Nachmittag, wenn das Licht golden wird, zeigt sich die Küste von Blanes vom Meer aus von ihrer schönsten Seite. Ein entspannter Bootsausflug ab dem Hafen Blanes, um den Felsen Sa Palomera und die Klippen in den letzten Sonnenstrahlen aufleuchten zu sehen.',
        spotsTitle: 'Die schönsten Orte für den Sonnenuntergang in der Nähe von Blanes',
        spots: [
          { name: 'Sa Palomera', description: 'Der Felsen, der den Beginn der Costa Brava markiert; im tiefen Licht färben sich seine Silhouette und die Bucht von Blanes in warmen Tönen.' },
          { name: 'Klippen von Marimurtra', description: 'Die Felswände unterhalb des Botanischen Gartens, besonders fotogen, wenn die Sonne die Küste streift.' },
          { name: 'Bucht von Blanes', description: 'Ruhiges Wasser vor dem Ort, perfekt zum Ankern, Anstoßen und Zusehen, wie die Lichter des Hafens angehen.' },
        ],
        boatsTitle: 'Welches Boot für den Sonnenuntergang wählen',
        boatsIntro:
          "Für den Sonnenuntergang empfehlen wir eine kurze, entspannte Ausfahrt rund um Blanes. Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) eines unserer Motorboote oder fährst mit Skipper auf der privaten Tour.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          'Saison von April bis Oktober, mit Abfahrten bis 20:00 Uhr ab Hafen Blanes; die Zeit am späten Nachmittag schenkt das beste Licht. An der Costa Brava geht die Sonne hinter der Küste unter, du genießt also eher das goldene Licht und die beleuchteten Klippen als den Sonnenuntergang über dem Wasser. Bring eine leichte Jacke mit: Am Abend wird es kühler.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Um welche Uhrzeit ist die Abfahrt bei Sonnenuntergang?', a: 'Wir fahren bis 20:00 Uhr; die letzte Zeit am Nachmittag bietet das goldene Licht. Wir empfehlen, 1 oder 2 Stunden am späten Tag zu buchen.' },
          { q: 'Brauche ich einen Führerschein?', a: "Ja: Seit dem 1. Oktober 2026 braucht man mindestens die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich. Ohne Schein kannst du mit Skipper auf der privaten Tour fahren." },
        ],
        ctaTitle: 'Buche deinen Ausflug bei Sonnenuntergang in Blanes',
        ctaText: 'Wähle Datum und Boot und genieße die goldene Stunde auf dem Meer ab dem Hafen Blanes.',
      },
      sunset__locationLloret: {
        seoTitle: 'Bootsausflug bei Sonnenuntergang in Lloret de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Sonnenuntergang auf dem Boot in Lloret de Mar ab Blanes (~25 Min. mit Boot mit Führerschein): goldenes Licht über den Klippen von Cala Banys und der Burg von Lloret.',
        h1: 'Bootsausflug bei Sonnenuntergang in Lloret de Mar',
        intro:
          'Die Küste von Lloret de Mar mit ihren Klippen und ihrer Burg über dem Meer wird am späten Nachmittag spektakulär. Von Blanes aus erreichst du sie in rund 25 Minuten mit einem Boot mit Führerschein, rechtzeitig zum besten Licht des Tages.',
        spotsTitle: 'Die schönsten Orte für den Sonnenuntergang in Lloret',
        spots: [
          { name: 'Cala Banys', description: 'Dunkle Klippen und felsige Winkel, die im tiefen Licht eine der dramatischsten Ansichten der Gegend bieten.' },
          { name: 'Castell d\'en Plaja', description: 'Die ikonische Burg über dem Strand von Lloret, wunderschön vom Meer aus zu sehen, wenn sie am Abend beleuchtet wird.' },
          { name: 'Santa Cristina', description: 'Weite, geschützte Bucht, ideal zum gemütlichen Ankern und um zuzusehen, wie das goldene Licht die Pinien überzieht.' },
        ],
        boatsTitle: 'Welches Boot wählen, um bei Sonnenuntergang nach Lloret zu gelangen',
        boatsIntro:
          'Lloret liegt jenseits der 2 Seemeilen, daher erfolgt der Ausflug mit einem unserer Boote mit Führerschein, bequem und mit gutem Sonnendeck. Sie bewältigen die Strecke ab Blanes in etwa 25 Minuten.',
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          'Saison von April bis Oktober, mit Abfahrten bis 20:00 Uhr ab Hafen Blanes. An der Costa Brava geht die Sonne hinter der Küste unter: Du genießt das goldene Licht über den Klippen und der Burg eher als den Sonnenuntergang über dem Meer. Bring eine leichte Jacke für die Rückfahrt mit.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Wie lange dauert die Fahrt von Blanes nach Lloret bei Sonnenuntergang?', a: 'Etwa 25 Minuten mit einem Boot mit Führerschein; es empfiehlt sich, mit etwas Vorlauf loszufahren, um das beste Licht zu nutzen.' },
          { q: 'Sieht man den Sonnenuntergang über dem Meer?', a: 'An dieser Küste geht die Sonne hinter dem Land unter, nicht über dem Wasser; das Schöne ist das goldene Licht und die beleuchteten Klippen und die Burg.' },
        ],
        ctaTitle: 'Buche deinen Ausflug bei Sonnenuntergang in Lloret',
        ctaText: 'Wähle Datum und Boot mit Führerschein und erlebe die goldene Stunde an der Küste von Lloret ab Blanes.',
      },
      sunset__locationTossa: {
        seoTitle: 'Bootsausflug bei Sonnenuntergang in Tossa de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Sonnenuntergang auf dem Boot in Tossa de Mar ab Blanes (30-45 Min. mit Boot mit Führerschein): die beleuchtete mittelalterliche Vila Vella und das goldene Licht über den Buchten.',
        h1: 'Bootsausflug bei Sonnenuntergang in Tossa de Mar',
        intro:
          'Nur wenige Bilder der Costa Brava kommen der bei einbrechender Dämmerung beleuchteten Vila Vella von Tossa de Mar gleich, vom Meer aus betrachtet. Von Blanes sind es etwa 30-45 Minuten Fahrt mit einem Boot mit Führerschein bis zu dieser einzigartigen Kulisse.',
        spotsTitle: 'Die schönsten Orte für den Sonnenuntergang in Tossa',
        spots: [
          { name: 'Vila Vella', description: 'Die mittelalterlichen Mauern über dem Meer, die sich am Abend in warmen Tönen entzünden: das ikonischste Bild von Tossa.' },
          { name: 'La Mar Menuda', description: 'Geschützte Bucht neben der Altstadt, perfekt zum Ankern und um die Küste im tiefen Licht zu betrachten.' },
          { name: 'Cala Giverola', description: 'Tiefe Bucht zwischen Bergen, mit ruhigem Wasser, ideal für einen friedlichen Ankerstopp vor der Rückfahrt.' },
        ],
        boatsTitle: 'Welches Boot wählen, um bei Sonnenuntergang nach Tossa zu gelangen',
        boatsIntro:
          "Für die Fahrt nach Tossa nutzen wir unsere führerscheinpflichtigen Boote, bequem und mit großer Liegefläche, die du mit dem Titulín steuerst; du kannst auch mit Skipper auf der privaten Tour fahren. Die Strecke ab Blanes dauert 30-45 Minuten.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          'Saison von April bis Oktober, mit Abfahrten bis 20:00 Uhr ab Hafen Blanes. Aufgrund der Entfernung (30-45 Min.) plane die Abfahrt so, dass du das letzte Licht nutzt und die Rückfahrt in Ruhe antrittst. An dieser Küste geht die Sonne hinter dem Land unter: Das Spektakuläre ist die beleuchtete Vila Vella. Bring eine leichte Jacke mit.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Reicht die Zeit für Hin- und Rückfahrt nach Tossa bei Sonnenuntergang?', a: 'Ja, mit Planung: Es sind 30-45 Minuten pro Strecke, daher empfiehlt es sich, mehrere Stunden zu buchen und mit Vorlauf loszufahren.' },
          { q: 'Was macht den Sonnenuntergang in Tossa besonders?', a: 'Die mittelalterliche Vila Vella über dem Meer, die am Abend beleuchtet wird und vom Boot aus einzigartig zu sehen ist.' },
        ],
        ctaTitle: 'Buche deinen Ausflug bei Sonnenuntergang in Tossa',
        ctaText: 'Wähle Datum und Boot mit Führerschein und betrachte die beleuchtete Vila Vella vom Meer aus ab Blanes.',
      },
      sunset__locationCostaBrava: {
        seoTitle: 'Bootsausflug bei Sonnenuntergang entlang der Costa Brava | Costa Brava Rent a Boat',
        seoDescription:
          "Sonnenuntergang auf dem Boot an der südlichen Costa Brava ab Blanes: goldenes Licht über Klippen, Buchten und der Vila Vella von Tossa. Mit dem Titulín auf unseren Motorbooten oder mit Skipper auf der privaten Tour.",
        h1: 'Bootsausflug bei Sonnenuntergang entlang der Costa Brava',
        intro:
          'Die südliche Costa Brava, von Blanes bis Tossa, bietet am späten Nachmittag eine Abfolge von Klippen, Buchten und Orten, die sich im goldenen Licht entzünden. Ab dem Hafen Blanes wählst du zwischen einem kurzen Ausflug in der Nähe oder einer längeren Fahrt entlang der Küste.',
        spotsTitle: 'Die schönsten Orte der Küste bei Sonnenuntergang',
        spots: [
          { name: 'Sa Palomera (Blanes)', description: "Der Felsen, der die Costa Brava eröffnet, nur wenige Minuten vom Hafen entfernt: der einfachste Plan für die goldene Stunde." },
          { name: 'Cala Banys (Lloret)', description: 'Dramatische Klippen, die im tiefen Licht hervortreten, im mittleren Abschnitt der Küste.' },
          { name: 'Vila Vella (Tossa)', description: 'Die beleuchteten mittelalterlichen Mauern über dem Meer, die Belohnung der vollständigen Überfahrt mit einem Boot mit Führerschein.' },
        ],
        boatsTitle: 'Welches Boot wählen, je nachdem wie weit du fahren möchtest',
        boatsIntro:
          "Seit dem 1. Oktober 2026 mietest du mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fährst mit Skipper. Mit unseren führerscheinpflichtigen Motorbooten fährst du die Strecke bis Lloret und Tossa; auf der privaten Tour übernimmt unser Skipper die Fahrt.",
        practicalTitle: 'Praktische Informationen',
        practicalBody:
          "Saison von April bis Oktober, mit Abfahrten bis 20:00 Uhr ab Hafen Blanes. An dieser Küste geht die Sonne hinter dem Land unter: Du genießt das goldene Licht und die angestrahlten Dörfer und Klippen. Mit einem führerscheinpflichtigen Boot erreichst du Lloret oder Tossa. Bring eine leichte Jacke mit.",
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Wo sieht man vom Boot aus den schönsten Sonnenuntergang?', a: 'In der Nähe von Blanes Sa Palomera; auf der gesamten Strecke ist die beleuchtete Vila Vella von Tossa am spektakulärsten.' },
          { q: 'Brauche ich ein Boot mit Führerschein?', a: "Ja: Seit dem 1. Oktober 2026 werden alle unsere Mietboote mit mindestens der Licencia de Navegación (Titulín) gesteuert. Wenn du keinen Schein hast, fahr mit Skipper auf der privaten Tour." },
        ],
        ctaTitle: 'Buche deinen Ausflug bei Sonnenuntergang entlang der Costa Brava',
        ctaText: 'Wähle dein Boot je nachdem, wie weit du fahren möchtest, und jage die goldene Stunde ab Blanes.',
      },
      fishing__locationBlanes: {
        seoTitle: 'Bootsverleih zum Angeln in Blanes | Costa Brava Rent a Boat',
        seoDescription:
          'Fahre zum Angeln mit dem Boot ab Blanes mit unseren Booten mit Führerschein. Gewässer und felsiger Grund vor der Küste. Du benötigst eine Lizenz für die Freizeitfischerei; wir informieren dich.',
        h1: 'Bootsverleih zum Angeln in Blanes',
        intro:
          'Zum Angeln mit dem Boot ab dem Hafen Blanes aufzubrechen, ist eine wunderbare Art, das Meer der Costa Brava zu genießen. Wir vermieten dir ein Boot mit Führerschein, mit dem du dich den küstennahen Gewässern und Gründen für einen Tag der Freizeitfischerei nähern kannst.',
        spotsTitle: 'Angelzonen in der Nähe von Blanes',
        spots: [
          { name: 'Gewässer vor Sa Palomera', description: 'Die Umgebung des Felsens, mit felsigem Grund, wo die Felsfischerei nur kurze Distanz vom Hafen entfernt üblich ist.' },
          { name: 'Felsiger Grund der Küste von Blanes', description: 'Fels- und Sandabschnitte vor der Küste, erreichbar für einen entspannten Halbtagesausflug.' },
          { name: 'Äußerer Bereich der Bucht', description: 'Etwas tieferes Wasser für alle, die ihr Glück außerhalb des Schutzes der Bucht versuchen wollen, stets im Rahmen der Vorschriften.' },
        ],
        boatsTitle: 'Welches Boot zum Angeln wählen',
        boatsIntro:
          "Zum Angeln nutzen wir unsere führerscheinpflichtigen Boote, die du mit dem Titulín steuerst: Sie haben die Reichweite, um zwischen Angelgebieten zu wechseln und den Tag bequem zu verbringen.",
        practicalTitle: 'Praktische Informationen und Vorschriften',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Zum Angeln benötigst du die katalanische Lizenz für die Freizeitfischerei, die in der Verantwortung des Kunden liegt. Beachte die Mindestgrößen, die geschützten Arten und die regulierten Zonen. Die Angelausrüstung ist nicht inbegriffen.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Brauche ich eine Lizenz, um vom Boot aus zu angeln?', a: 'Ja. Die Freizeitfischerei in Katalonien erfordert eine Lizenz, die der Kunde beantragt und mitbringt. Die Bootsmiete schließt sie nicht ein.' },
          { q: 'Ist Angelausrüstung an Bord?', a: 'Nein, die Angelausrüstung ist nicht inbegriffen; wir vermieten dir das Boot mit Führerschein für deinen Ausflug.' },
        ],
        ctaTitle: 'Buche deinen Angelausflug in Blanes',
        ctaText: 'Wähle Datum und Boot mit Führerschein und bereite deinen Tag der Freizeitfischerei ab dem Hafen Blanes vor.',
      },
      fishing__locationLloret: {
        seoTitle: 'Bootsverleih zum Angeln in Lloret de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Freizeitfischerei mit dem Boot in Lloret de Mar ab Blanes (~25 Min. mit Boot mit Führerschein). Felsiger Grund vor der Küste. Angellizenz zu Lasten des Kunden.',
        h1: 'Bootsverleih zum Angeln in Lloret de Mar',
        intro:
          'Die Küste von Lloret de Mar mit ihren Klippen und felsigen Gründen bietet gute Zonen für die Freizeitfischerei. Von Blanes aus erreichst du sie mit einem Boot mit Führerschein in etwa 25 Minuten und hast die Reichweite, dich zwischen den Plätzen zu bewegen.',
        spotsTitle: 'Angelzonen in der Nähe von Lloret',
        spots: [
          { name: 'Gründe von Cala Banys', description: 'Abschnitt aus Klippen und Fels, wo die Felsfischerei vor der Küste von Lloret üblich ist.' },
          { name: 'Gewässer von Fenals', description: 'Etwas offenere Zone neben der Spitze von Fenals, um an einem Tag verschiedene Techniken auszuprobieren.' },
          { name: 'Küste zwischen Lloret und Tossa', description: 'Felsige, wenig bebaute Küste mit interessanten Gründen, stets unter Beachtung der regulierten Zonen.' },
        ],
        boatsTitle: 'Welches Boot wählen, um zum Angeln nach Lloret zu gelangen',
        boatsIntro:
          'Lloret liegt jenseits der 2 Seemeilen, daher erreicht man es mit einem unserer Boote mit Führerschein, mit der Reichweite, sich zwischen den Angelzonen zu bewegen. Die Strecke ab Blanes dauert etwa 25 Minuten.',
        practicalTitle: 'Praktische Informationen und Vorschriften',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Du benötigst die katalanische Lizenz für die Freizeitfischerei (zu Lasten des Kunden). Beachte Mindestgrößen, geschützte Arten und regulierte Zonen. Die Angelausrüstung ist nicht inbegriffen.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Wie lange dauert die Fahrt von Blanes nach Lloret mit dem Boot?', a: 'Etwa 25 Minuten mit einem Boot mit Führerschein, die wir für die Angelausflüge verwenden.' },
          { q: 'Braucht man eine Angellizenz?', a: 'Ja, die katalanische Lizenz für die Freizeitfischerei bringt der Kunde mit; die Bootsmiete schließt sie nicht ein.' },
        ],
        ctaTitle: 'Buche deinen Angelausflug in Lloret',
        ctaText: 'Wähle Datum und Boot mit Führerschein und bereite deinen Angeltag vor Lloret ab Blanes vor.',
      },
      fishing__locationTossa: {
        seoTitle: 'Bootsverleih zum Angeln in Tossa de Mar | Costa Brava Rent a Boat',
        seoDescription:
          'Freizeitfischerei mit dem Boot in der Nähe von Tossa de Mar ab Blanes (30-45 Min. mit Boot mit Führerschein). Achtung: Ein Teil der Küste ist geschütztes Reservat, in dem das Angeln eingeschränkt ist.',
        h1: 'Bootsverleih zum Angeln in Tossa de Mar',
        intro:
          'Die Gewässer von Tossa de Mar sind für ihren Reichtum berühmt, zu großen Teilen dank ihres Schutzes. Von Blanes sind es etwa 30-45 Minuten mit einem Boot mit Führerschein, aber man sollte unbedingt beachten, dass ein Teil dieser Küste Schutzgebiet mit eingeschränkter Fischerei ist.',
        spotsTitle: 'Angelzonen und Schutzgebiete in Tossa',
        spots: [
          { name: 'Gewässer außerhalb des Reservats', description: 'Die Freizeitfischerei ist nur außerhalb der Schutzgebiete möglich; informiere dich vor dem Auswerfen über die geltenden Grenzen.' },
          { name: 'Küste zwischen Lloret und Tossa', description: 'Felsabschnitte außerhalb des Schutzgebiets, in denen die Felsfischerei mit Lizenz erlaubt ist.' },
          { name: 'Meeresreservat von Tossa (geschützt)', description: 'Ein Streifen seiner Küste ist geschützt und das Angeln eingeschränkt oder verboten: respektiere es stets.' },
        ],
        boatsTitle: 'Welches Boot wählen, um nach Tossa zu gelangen',
        boatsIntro:
          "Die Fahrt nach Tossa machst du mit einem unserer führerscheinpflichtigen Boote, mit genug Reichweite für den ganzen Tag. Die Strecke ab Blanes dauert 30-45 Minuten.",
        practicalTitle: 'Praktische Informationen und Vorschriften',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Ein Teil der Küste von Tossa ist Schutzgebiet, in dem das Angeln eingeschränkt ist: respektiere seine Grenzen. Du benötigst die katalanische Lizenz für die Freizeitfischerei (zu Lasten des Kunden) und musst Größen und Arten beachten. Die Angelausrüstung ist nicht inbegriffen.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Darf man in Tossa de Mar angeln?', a: 'Nur außerhalb der Schutzgebiete und mit Lizenz für die Freizeitfischerei. Ein Teil der Küste ist Reservat, in dem das Angeln eingeschränkt oder verboten ist.' },
          { q: 'Gelangt man mit einem Boot ohne Führerschein hin?', a: "Nein. Seit dem 1. Oktober 2026 braucht man zum Mieten mindestens die Licencia de Navegación (Titulín); damit bist du in 30-45 Minuten ab Blanes dort." },
        ],
        ctaTitle: 'Buche deinen Angelausflug in der Nähe von Tossa',
        ctaText: 'Wähle Datum und Boot mit Führerschein, respektiere die Schutzgebiete und bereite deinen Angeltag ab Blanes vor.',
      },
      fishing__locationCostaBrava: {
        seoTitle: 'Bootsverleih zum Angeln an der Costa Brava | Costa Brava Rent a Boat',
        seoDescription:
          'Freizeitfischerei mit dem Boot entlang der südlichen Costa Brava ab Blanes. Boote mit Führerschein, um dich zwischen den Zonen zu bewegen. Angellizenz zu Lasten des Kunden; respektiere die Schutzgebiete.',
        h1: 'Bootsverleih zum Angeln entlang der Costa Brava',
        intro:
          'Die südliche Costa Brava, von Blanes bis Tossa, wechselt zwischen felsigen Gründen, Landspitzen und offenen Gewässern, was sie zu einem guten Ziel für die Freizeitfischerei macht. Ab dem Hafen Blanes vermieten wir dir ein Boot mit Führerschein, um dich zwischen den verschiedenen Zonen zu bewegen.',
        spotsTitle: 'Angelzonen an der südlichen Costa Brava',
        spots: [
          { name: 'Gewässer vor Blanes', description: 'Felsiger Grund in Hafennähe, der einfachste Ausgangspunkt für einen Halbtagesausflug.' },
          { name: 'Küste von Lloret', description: 'Klippen und Fels rund um Cala Banys und Fenals, mit guten Zonen für die Felsfischerei.' },
          { name: 'Küste von Tossa (mit geschütztem Reservat)', description: 'Reiche Gewässer, aber mit einem geschützten Streifen, in dem das Angeln eingeschränkt ist: angle nur außerhalb davon.' },
        ],
        boatsTitle: 'Welches Boot zum Angeln entlang der Küste wählen',
        boatsIntro:
          "Zum Angeln nutzen wir führerscheinpflichtige Boote mit der nötigen Reichweite, um die Küste zwischen den Angelgebieten abzufahren. Es genügt die Licencia de Navegación (Titulín), an 1 Tag ohne Prüfung erhältlich.",
        practicalTitle: 'Praktische Informationen und Vorschriften',
        practicalBody:
          'Saison von April bis Oktober, Abfahrten von 09:00 bis 20:00 Uhr ab Hafen Blanes. Du benötigst die katalanische Lizenz für die Freizeitfischerei (zu Lasten des Kunden). Beachte Mindestgrößen, geschützte Arten und ganz besonders die regulierten Zonen wie das Reservat von Tossa. Die Angelausrüstung ist nicht inbegriffen.',
        faqTitle: 'Häufig gestellte Fragen',
        faq: [
          { q: 'Was brauche ich, um vom Boot aus zu angeln?', a: 'Die katalanische Lizenz für die Freizeitfischerei, die der Kunde mitbringt, und die Beachtung der Vorschriften zu Größen, Arten und Schutzgebieten.' },
          { q: 'Wo darf man an der südlichen Costa Brava angeln?', a: 'Auf dem felsigen Grund vor Blanes und Lloret, stets außerhalb der Schutzgebiete wie eines Teils der Küste von Tossa.' },
        ],
        ctaTitle: 'Buche deinen Angelausflug entlang der Costa Brava',
        ctaText: 'Wähle dein Boot je nachdem, wie weit du fahren möchtest, und bereite deinen Angeltag entlang der Küste ab Blanes vor.',
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Nautisches Glossar · Bootsverleih Costa Brava | Costa Brava Rent a Boat',
      description: 'Glossar wichtiger nautischer Begriffe: LNB, PER, PNB, Knoten, Seemeilen, Länge, Ankern, Buchten und Bootsteile. Praktisches Wörterbuch für die Bootsmiete in Blanes.',
      keywords: 'nautisches glossar, was ist LNB, was ist PER, was ist PNB, seemeilen, knoten, bootslänge, ankern, boots glossar',
    },
    breadcrumbName: 'Nautisches Glossar',
    h1: 'Nautisches Glossar',
    intro: '{count} wichtige Begriffe für die Bootsmiete an der Costa Brava. Befähigungsnachweise, Maßeinheiten, Bootsteile und nautisches Vokabular.',
    filterAll: 'Alle',
    ctaTitle: 'Bereit, Ihr Boot zu mieten?',
    ctaDesc: "Jetzt, da Sie die Terminologie beherrschen, wählen Sie Ihr Boot, um die Costa Brava zu erkunden: mit dem Titulín oder mit Skipper.",
    ctaFleet: 'Zur Flotte',
    ctaFaq: 'Häufige Fragen',
    schemaName: 'Nautisches Glossar · Bootsverleih Costa Brava',
    schemaDescription: 'Definitionen wichtiger nautischer Begriffe für die Bootsmiete an der Costa Brava: Befähigungsnachweise, Maßeinheiten, Bootsteile und maritime Terminologie.',
    categories: {
      titulacion: 'Befähigungsnachweise',
      unidad: 'Maßeinheiten',
      accion: 'Aktionen',
      parte: 'Bootsteile und Küste',
      equipamiento: 'Ausstattung',
      seguridad: 'Sicherheit an Bord',
      meteo: 'Wetter und Meer',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Spanischer Bootsführerschein der untersten Stufe, anerkannt durch das RD 875/2014. Berechtigt zum Führen von Booten bis 6 Meter Länge mit zum Rumpf passendem Motor und bis 2 Seemeilen von der Küste entfernt, bei Tageslicht. Dies ist der Mindestführerschein für die lizenzpflichtigen Boote unserer Flotte (Mingolla Brava 19, Trimarchi 57S und Pacific Craft 625). Keine Prüfung: die zugelassene Bootsfahrschule bescheinigt die Ausbildung und stellt den Schein in eigener Verantwortung aus.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Spanischer Bootsführerschein, höher als der LN. Berechtigt zum Führen von Booten bis 8 Meter Länge und bis 5 Seemeilen von der Küste entfernt. Empfehlenswert für alle, die mehr Flexibilität beim Fahrtgebiet wünschen. Lebenslang gültig nach bestandener theoretischer Prüfung + Praxiskurs.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Spanischer Bootsführerschein, höher als der LNB. Berechtigt zum Führen von Booten bis 15 Meter Länge und bis 12 Seemeilen von der Küste entfernt. Erfordert theoretische Prüfung + Navigations-Praxis + Seefunkzeugnis.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Alter Bootsführerschein, der 2014 durch den LNB ersetzt wurde. Berechtigt zum Führen von Booten bis 8 Meter und bis 5 Seemeilen. Inhaber behalten ihre Gültigkeit, ohne auf den LNB aktualisieren zu müssen.',
        category: 'titulacion',
      },
      {
        term: 'Milla náutica',
        definition: 'Internationale Maßeinheit für Entfernungen auf See, entspricht 1.852 Metern (1,852 km). Führerscheinfreie Boote dürfen in Spanien maximal 2 Seemeilen von der Küste entfernt fahren (3,7 km).',
        category: 'unidad',
      },
      {
        term: 'Nudo',
        definition: 'Maßeinheit für Geschwindigkeit auf See, entspricht 1 Seemeile pro Stunde (1,852 km/h). Führerscheinfreie Boote sind auf 5 Knoten (9,3 km/h) begrenzt. Lizenzpflichtige Boote können deutlich höhere Geschwindigkeiten erreichen.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Gesamtlänge des Bootes, gemessen vom Bug bis zum Heck. Einheit: Meter. In Spanien bestimmt die Länge den erforderlichen Mindestführerschein: bis 5 m kann führerscheinfrei sein, bis 8 m erfordert LNB, bis 15 m erfordert PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Maximale Breite des Bootes, gemessen von einer Seite zur anderen an der breitesten Stelle. Einheit: Meter. Bestimmt zusammen mit der Länge die Stabilität und den verfügbaren Platz an Bord.',
        category: 'unidad',
      },
      {
        term: 'CV (caballos de vapor)',
        definition: 'Maßeinheit für die Motorleistung. Führerscheinfreie Boote sind in Spanien auf 15 PS begrenzt. Lizenzpflichtige Boote haben typischerweise 40-150 PS, was schnellere Fahrt und größere Reichweite ermöglicht.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'Das Boot durch Auswerfen des Ankers auf dem Meeresgrund an einer Stelle halten, um in einer Bucht oder einem Gebiet ohne Liegeplatz zu verweilen. Erfordert sandigen Grund (nicht felsig), ausreichend Leine (3-4 mal die Wassertiefe) und Überprüfung des Ankerhalts.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Kleine, geschützte Bucht an der Küste, typischerweise von Klippen oder Vegetation umgeben. An der Costa Brava gibt es Dutzende Buchten, die nur auf dem Seeweg erreichbar sind, mit kristallklarem Wasser und felsigem Grund, ideal zum Schnorcheln.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Hafen für Sportboote mit Liegeplätzen, Kraftstoff-, Wasser-, Strom- und Slipanlagen. Der Hafen von Blanes (Girona) ist der führende Yachthafen an der südlichen Costa Brava.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Vorderer Teil des Bootes, dem Heck gegenüberliegend. Bei Sportbooten befindet sich hier meist die Hauptliegefläche und das weiße Navigationslicht.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Hinterer Teil des Bootes, dem Bug gegenüberliegend. Hier befinden sich der Außenbordmotor, die Badeleiter und typischerweise der zentrale Tischbereich.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Rechte Seite des Bootes, vom Heck zum Bug blickend. Wird durch das grüne Navigationslicht gekennzeichnet. Merksatz: \'Estribor = rechts\' (beide beginnen im Spanischen mit E).',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Linke Seite des Bootes, vom Heck zum Bug blickend. Wird durch das rote Navigationslicht gekennzeichnet.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Klappbares Sonnendach, das den Cockpitbereich des Bootes überdacht und Schatten spendet. Unverzichtbar bei Fahrten mit Kindern oder im Sommer.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Gepolsterter Bereich des Bootes zum Sonnenbaden, typischerweise am Bug oder Heck. Premium-Boote haben doppelte Liegeflächen (Bug und Heck).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Zentraler Bereich des Bootes mit Sitzen, Steuerstand und Tisch. Dies ist der Arbeitsbereich des Bootes während der Fahrt.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Spanischer Bootsführerschein, höher als der PER. Berechtigt zum Führen von Booten bis 24 Meter Länge und bis 150 Seemeilen von der Küste. Erweitert den PER um Navigation, Meteorologie und technisches Englisch. Für kein Boot unserer Flotte erforderlich, aber die Referenz für Hochseenavigation.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Tiefe, die ein Boot zum Schwimmen benötigt, ohne Grund zu berühren, gemessen von der Wasserlinie bis zum tiefsten Punkt des Kiels oder der Schraube. Einheit: Meter. Leichte Sportboote haben geringen Tiefgang, was das Anlaufen flacher Buchten ermöglicht.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Richtung, in die das Boot fährt, gemessen in Grad (0° bis 360°) relativ zu Nord: 0°/360° Nord, 90° Ost, 180° Süd, 270° West. Einen konstanten Kurs zu halten ist die Grundlage der Navigation zwischen Blanes und den Buchten der Costa Brava.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'An einem Tag zurückgelegte Strecke oder durchgeführte Navigation. Bei der Küstenfahrt wird der Begriff umgangssprachlich für den kompletten Törn oder Seetag verwendet.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Alte Maßeinheit für Tiefe, entspricht 1,8288 Metern (6 Fuß). Erscheint noch auf manchen Seekarten und wird von Seeleuten für die Tiefe oder die Länge der beim Ankern ausgelegten Leine verwendet.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Manöver, bei dem das Boot an eine Mole, einen Steg oder Anleger herangebracht und festgemacht wird. Erfordert Geschwindigkeitskontrolle, Vorausberechnung von Wind und Strömung sowie Schutz des Rumpfes durch Fender.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'Die Leinen lösen, die das Boot am Liegeplatz halten, um die Fahrt zu beginnen; das Gegenteil von Festmachen. Umgangssprachlich bedeutet ‚largar amarras\' ablegen.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'Den Kurs des Bootes ändern, indem der Bug zu einer Seite gedreht wird. Beschreibt auch die vollständige Drehung zur Umkehr der Fahrtrichtung.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Schlechtes Wetter oder schwere See durchstehen, indem das Boot mit dem Bug oder der Bug-Seite zur Dünung bei geringer Geschwindigkeit gehalten wird, um Schaukeln und Welleneinbrüche zu minimieren.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Maschinenbefehle. ‚Dar avante\' heißt das Boot vorwärts antreiben; ‚dar atrás\' (oder zurücksetzen) heißt es rückwärts antreiben. Unverzichtbar bei Hafenmanövern und beim Ankern.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'Den Bug des Bootes auf einen bestimmten Punkt ausrichten: die Wellen, den Wind oder den gewünschten Kurs. Den Bug zur See zu richten ist die grundlegende Technik für sicheres Fahren bei Wellengang.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Längsverlaufendes Bauteil an der Unterseite des Rumpfes, das dem Boot Stabilität und Steifigkeit verleiht und seitliches Abtreiben verringert. Bei leichten Motorbooten ist es wenig ausgeprägt.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Körper oder schwimmende Struktur des Bootes, die es über Wasser hält und alle anderen Elemente trägt. Am häufigsten bei Sportbooten ist Glasfaser; es gibt auch welche aus Aluminium oder Holz.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Bewegliches Teil unter dem Heck, das beim Drehen den Wasserstrom umlenkt und das Boot den Kurs ändern lässt. Wird mit dem Steuerrad oder der Pinne am Steuerstand bedient.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Rotierendes Bauteil mit Flügeln, das vom Motor angetrieben das Boot durch Wasserverdrängung vorwärts bewegt. Bei Außenbordmotoren ist es in den Motorschaft integriert.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Bereich der Schiffsseite nahe dem Bug, zwischen diesem und der Mitte. Man spricht von Backbord- oder Steuerbord-Bug; ‚See von der Amura\' ist Wellengang aus diesem Bereich.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Bereich der Schiffsseite nahe dem Heck, zwischen der Mitte und dem Heck. Man spricht von Backbord- oder Steuerbord-Heck.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Linie, wo die Wasseroberfläche den Rumpf bei schwimmendem Boot mit normaler Beladung berührt. Trennt den Unterwasserschiff (eingetaucht) vom Überwasserschiff (herausragend).',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Metallstück, das mit Kette oder Leine am Boot befestigt auf den Meeresgrund geworfen wird, um zu ankern und die Position zu halten. Der Draggen ist ein leichter Ankertyp mit mehreren Krallen, üblich bei kleinen Booten.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Seemännische Bezeichnung für jedes Seil an Bord: man sagt niemals ‚Seil\'. Leinen dienen zum Festmachen, Ankern, Schleppen oder Sichern von Bootselementen.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Zylindrische oder kugelförmige Elemente, normalerweise aufblasbar, die an der Bordwand aufgehängt werden, um den Rumpf vor Stößen gegen die Mole oder andere Boote beim Anlegen zu schützen.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'T-förmiges Metallteil, das am Deck befestigt ist, wo die Festmacherleinen belegt werden. Ermöglicht schnelles Befestigen und Lösen der Leine.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Instrument, das die Wassertiefe unter dem Rumpf misst, indem es Ultraschall aussendet und das Echo vom Grund misst. Unverzichtbar zum sicheren Ankern und zur Vermeidung von Grundberührung.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'Das GPS bestimmt die Position des Bootes per Satellit; der Kartenplotter zeigt sie auf einer elektronischen Seekarte mit Tiefen, Tonnen und Gefahren an. Die Seekarte ist die offizielle Karte des Meeres.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Persönliche Auftriebsmittel, an Bord vorgeschrieben, eines pro Person. Hält eine ins Wasser gefallene Person über Wasser. Tragen ist in Gefahrensituationen Pflicht und für Minderjährige und Nichtschwimmer sehr empfehlenswert.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Ringförmiger Schwimmkörper, der einer über Bord gegangenen Person zugeworfen wird, damit sie sich festhalten kann, während sie geborgen wird. Meist mit einer Wurfleine (Leine) und manchmal mit Ortungslicht.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Notfall, bei dem eine Person über Bord fällt. Das Manöver besteht darin, auf die verunglückte Person zu zeigen, sie nicht aus den Augen zu verlieren, einen Rettungsring zu werfen und vorsichtig unter Luvannäherung zurückzukehren, um sie zu bergen.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Pyrotechnisches Sicherheitsmaterial (Handfackeln, Fallschirmraketen, Rauchsignale) zum Anfordern von Hilfe und zur Ortung im Notfall auf See.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'UKW-Funkgerät für die Seefunkkommunikation. Kanal 16 ist die internationale Notfall-, Dringlichkeits- und Anruffrequenz, die vom Seenotrettungsdienst überwacht wird.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Medizinisches Material an Bord, je nach Fahrtgebiet vorgeschrieben, zur Behandlung von Seekrankheit, Schnittwunden, Sonnenbrand und kleinen Notfällen während des Törns.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Starker, kalter und trockener Nordwind, charakteristisch für den Golf von Lion und die nördliche Costa Brava. Kann schnell aufkommen und die Navigation erschweren; vor Abfahrt von Blanes sollte die Vorhersage geprüft werden.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Südwestwind, typisch für Sommernachmittage an der Costa Brava, verbunden mit der Seebrise. Meist mäßig und erfrischend, kann aber nachmittags die See kräuseln.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'Südwind (Mittag) an der katalanischen Küste. Warm und feucht, kündigt meist Wetterwechsel und zunehmenden Seegang an.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Dünung durch fernen oder bereits vergangenen Wind, die als lange, regelmäßige Wellen die Küste erreicht, auch ohne lokalen Wind. Kann das Ankern in exponierten Buchten ungemütlich machen.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'Seezustände nach Wellenhöhe: ‚mar rizada\' sind sehr kleine Wellen (bis 0,5 m) und ‚marejada\' Wellen von 0,5 bis 1,25 m. Dies sind Begriffe aus dem Seewetterbericht.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Strandflaggen: grüne Flagge (Baden erlaubt), gelbe Flagge (Vorsicht, Baden mit Einschränkungen) und rote Flagge (Baden verboten). Geben auch Orientierung über den Seezustand für Bootsausfahrten.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Spezielle Vorhersage für die See (Wind, Seegang, Sicht und Phänomene), von der AEMET nach Zonen herausgegeben. Die Konsultation vor jeder Fahrt ist die erste Sicherheitsregel.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Jet ski',
    requestCta: 'Buchen',
    fromLabel: 'ab',
    modal: {
      title: 'Jet Ski anfragen',
      subtitle: 'Wähle ein Zeitfenster und wir bestätigen die Verfügbarkeit.',
      slot: 'Zeitfenster',
      date: 'Wunschdatum',
      datePlaceholder: 'An welchem Tag möchtest du fahren?',
      people: 'Personen',
      name: 'Name',
      namePlaceholder: 'Dein Vor- und Nachname',
      firstName: 'Vorname',
      firstNamePlaceholder: 'Vorname',
      lastName: 'Nachname',
      lastNamePlaceholder: 'Nachname',
      phone: 'Telefon / WhatsApp',
      email: 'E-Mail',
      emailHint: 'Optional',
      submit: 'Anfrage senden',
      submitting: 'Wird gesendet...',
      reassurance: 'Unverbindlich · wir bestätigen per WhatsApp oder E-Mail',
      whatsappDirect: 'Ich schreibe lieber per WhatsApp',
      successTitle: 'Auf Senden in WhatsApp tippen!',
      successText: 'Wir haben WhatsApp mit deiner Anfrage geöffnet. Tippe auf Senden und wir bestätigen die Verfügbarkeit gleich.',
      errorText: 'Wir konnten deine Anfrage nicht senden. Versuche es erneut oder schreib uns per WhatsApp.',
      requiredError: 'Bitte gib deinen Namen und deine Telefonnummer an.',
    },
  },
  jetskiHub: {
    "seoTitle": "Jetski mieten in Blanes (Costa Brava) | Ohne Führerschein",
    "navLabel": "Jetskis",
    "hero": {
      "title": "Jetski-Verleih in Blanes",
      "subtitle": "Fahre einen Jetski ohne Führerschein an der Costa Brava: markierter Rundkurs vor Blanes oder geführte Tour nach Tossa de Mar. Schwimmweste und Kraftstoff inklusive.",
      "cta": "Erlebnisse ansehen",
    },
    "intro": "Zwei Möglichkeiten, den Jetski ohne Führerschein vom Hafen von Blanes aus zu genießen. Wähle den Rundkurs für einen ersten Kontakt oder die geführte Tour, mit einem Guide, um die Küste bis nach Tossa de Mar zu erkunden.",
    "productsTitle": "Unsere Jetski-Erlebnisse",
    "faqTitle": "Häufige Fragen",
    "pricesTitle": "Preise für den Jetski-Verleih in Blanes",
    "guide": [
      {
        "title": "Rundkurs oder Tour? So wählst du",
        "text": "Wenn du noch nie einen Jetski gefahren bist oder wenig Zeit hast, fang mit dem Rundkurs an: ab 15 Minuten, in einem markierten Bereich vor Blanes und in deinem eigenen Tempo. Wenn du dich schon sicher fühlst und die Küste sehen willst, bringt dich die Tour mit Guide in 1 oder 2 Stunden an den Buchten von Blanes und Lloret de Mar vorbei in Richtung Tossa de Mar."
      },
      {
        "title": "Jetski ohne Führerschein an der Costa Brava",
        "text": "Um in Spanien auf eigene Faust Jetski zu fahren, braucht man einen Bootsführerschein. Ohne Führerschein gibt es zwei Möglichkeiten, und genau diese beiden bieten wir an: auf einem markierten Rundkurs oder auf einer Tour mit einem ausgebildeten Guide. Du musst nur 18 Jahre alt sein, um zu fahren, und deinen Personalausweis oder Reisepass dabeihaben."
      },
      {
        "title": "Wenn du in Lloret, Malgrat, Santa Susanna oder Tossa wohnst",
        "text": "Blanes liegt nur wenige Autominuten von Lloret de Mar, Malgrat de Mar und Santa Susanna entfernt und hat einen Bahnhof der Rodalies-Linie R1. Buche hier und wir schicken dir den genauen Treffpunkt per WhatsApp."
      },
      {
        "title": "Und das eFoil?",
        "text": "Lust auf etwas anderes? Probier das eFoil: ein elektrisches Board, das sich dank eines Unterwasserflügels über das Wasser erhebt. Stunde mit Lehrer ab 30 Minuten, ohne Führerschein und ohne Vorkenntnisse."
      },
      {
        "title": "Saison und Buchung",
        "text": "Die Jetskis fahren von Frühling bis Herbst, sofern das Meer es zulässt. Im Juli und August sind die Zeitfenster schnell ausgebucht: Schick deine Anfrage ein paar Tage im Voraus, und wir bestätigen die Verfügbarkeit per WhatsApp, unverbindlich."
      }
    ],
    "faq": [
      {
        "q": "Brauche ich einen Führerschein für den Jetski?",
        "a": "Nein. Keines unserer Erlebnisse erfordert einen Führerschein: Auf dem Rundkurs fährst du in einem markierten Bereich, und auf der geführten Tour begleitet dich ein ausgebildeter Guide."
      },
      {
        "q": "Wie viele Personen können pro Jetski mitfahren?",
        "a": "Zwischen 1 und 2 Personen pro Jetski, je nach gewähltem Erlebnis."
      },
      {
        "q": "Von wo starten sie?",
        "a": "Vom Hafen von Blanes (Girona), am selben Steg wie unsere Boote."
      },
      {
        "q": "Wie alt muss man sein?",
        "a": "18 Jahre zum Fahren. Mitfahrer dürfen ab 14 Jahren mit; Minderjährige brauchen die Zustimmung eines Elternteils oder Erziehungsberechtigten."
      },
      {
        "q": "Welche Dokumente brauche ich?",
        "a": "Personalausweis oder Reisepass sind am Tag der Aktivität Pflicht. Ein Führerschein oder Vorkenntnisse sind nicht nötig."
      },
      {
        "q": "Was soll ich mitbringen?",
        "a": "Badekleidung, Handtuch und Sonnenschutz. In den kühleren Monaten ein Thermoshirt oder einen Neoprenanzug. Die Schwimmweste stellen wir."
      },
      {
        "q": "Was passiert bei schlechtem Wetter?",
        "a": "Wenn das Meer keine Ausfahrt zulässt, suchen wir kostenlos einen neuen Termin."
      },
      {
        "q": "Wie buche ich?",
        "a": "Wähle das Erlebnis und das Zeitfenster, gib das Datum an und sende die Anfrage. Wir bestätigen die Verfügbarkeit per WhatsApp; bis dahin gehst du keinerlei Verpflichtung ein."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil in Blanes",
      "seoTitle": "eFoil in Blanes: Kurs mit Lehrer, ohne Führerschein",
      "hero": {
        "title": "E-Foil in Blanes",
        "subtitle": "Fliege über dem Wasser auf einem elektrischen Hydrofoil-Board. Mit Guide, ohne Führerschein und ohne Vorkenntnisse."
      },
      "chips": [
        "Ohne Führerschein",
        "Guide inklusive",
        "Ab 30 Minuten",
        "1 Person"
      ],
      "intro": "Ein E-Foil ist ein Board mit einem Unterwasserflügel und Elektromotor: Sobald es Fahrt aufnimmt, hebt es ab und du gleitest lautlos über dem Wasser. Der Guide fährt vom Strand aus mit dir hinaus und bringt dir alles von Grund auf bei, ein Vorkurs ist nicht nötig. Es gibt auch 5er- und 10er-Stundenpakete zum Weiterlernen; frag uns per WhatsApp.",
      "faq": [
        {
          "q": "Brauche ich einen Führerschein oder Erfahrung?",
          "a": "Nein. Weder ein Schein noch eine frühere Einheit sind nötig: Der Guide bringt es dir während der Stunde von Grund auf bei."
        },
        {
          "q": "Gibt es ein Mindestalter?",
          "a": "Es gibt keine Altersgrenze. Minderjährige brauchen die Zustimmung eines Elternteils oder Erziehungsberechtigten."
        },
        {
          "q": "Was soll ich mitbringen?",
          "a": "Nur Badekleidung. In der kalten Jahreszeit ein Thermoshirt oder einen Neoprenanzug. Weste und Sicherheitsausrüstung stellen wir."
        },
        {
          "q": "Gibt es eine Kaution?",
          "a": "Ja, 20€ pro E-Foil am Tag der Aktivität, die am Ende über dasselbe Zahlungsmittel zurückgehen."
        },
        {
          "q": "Was passiert bei schlechtem Wetter?",
          "a": "Die Aktivität kann aus Wettergründen verschoben werden und wir finden kostenlos einen neuen Termin."
        },
        {
          "q": "Ist es schwer zu lernen?",
          "a": "Weniger, als es aussieht. Der Elektromotor übernimmt die Arbeit und der Lehrer führt dich Schritt für Schritt: Die meisten heben schon in der ersten Stunde ab."
        },
        {
          "q": "Können wir zu zweit kommen?",
          "a": "Ja. Neben den Einzelstunden von 30 und 60 Minuten gibt es eine 60-minütige Tandem-Variante für zwei Personen."
        },
        {
          "q": "Was passiert, wenn ich zu spät komme?",
          "a": "Komm bitte pünktlich: Jede Stunde hat eine feste Uhrzeit, und bei Verspätung kann die Buchung verfallen."
        }
      ],
      "howTitle": "So läuft die eFoil-Stunde ab",
      "how": [
        "Das eFoil ist ein Board mit einem Mast und einem Flügel unter Wasser, angetrieben von einem Elektromotor, den du mit einer kabellosen Fernbedienung steuerst. Sobald es Fahrt aufnimmt, hebt der Flügel das Board an und du gleitest fast lautlos über das Wasser.",
        "Die Stunde beginnt am Strand von Blanes. Der Lehrer erklärt dir die Fernbedienung und die Haltung, und du gehst liegend oder kniend auf dem Board ins Wasser. Sobald du dich sicher fühlst, stehst du auf und hebst ab.",
        "Du kannst 30 oder 60 Minuten wählen oder die 60-minütige Tandem-Variante für zwei Personen. Wer weiter Fortschritte machen will, bekommt 5er- und 10er-Stundenpakete: Frag uns per WhatsApp."
      ],
      "requirements": [
        "Kein Mindestalter: Minderjährige brauchen die Zustimmung eines Elternteils oder Erziehungsberechtigten",
        "Personalausweis oder Reisepass am Tag der Aktivität Pflicht",
        "Kaution von 20€ pro eFoil, die am Ende zurückerstattet wird",
        "Ohne Führerschein und ohne Vorkenntnisse"
      ],
      "included": [
        "Lehrer während der gesamten Stunde",
        "eFoil-Board und Akku",
        "Schwimmweste und Sicherheitsausrüstung",
        "Haftpflichtversicherung"
      ]
    },
    pricePerTwo: "1 Person · {price}€ für 2",
    requirementsTitle: "Voraussetzungen",
    priceColDuration: "Dauer",
    priceColOne: "1 Person",
    priceColTwo: "2 Personen",
    moreTitle: "Weitere Erlebnisse auf dem Wasser",
    specCapacity: "1-2 Personen",
    "fromLabel": "ab",
    "ctaRequest": "Buchen",
    "slotsTitle": "Zeitfenster & Preise",
    "includedTitle": "Inklusive",
    "faqTitle": "Häufige Fragen",
    "reassurance": "Unverbindlich · Bestätigung per WhatsApp",
    "circuito": {
      "navLabel": "Jet-Ski-Rundkurs",
      "seoTitle": "Jetski-Rundkurs in Blanes ohne Führerschein | 15 bis 60 Min",
      "hero": {
        "title": "Jet-Ski-Rundkurs in Blanes",
        "subtitle": "Übernimm das Steuer eines Jetskis auf einem markierten Rundkurs vor Blanes. Ohne Führerschein, ab 15 Minuten."
      },
      "chips": [
        "Kein Führerschein nötig",
        "1-2 Personen",
        "Ab 15 Min"
      ],
      "intro": "Dein erstes Mal auf dem Jet-Ski, ganz entspannt: Wir erklären alles und du fährst in einem sicheren Bereich vor dem Hafen von Blanes.",
      "faq": [
        {
          "q": "Brauche ich einen Führerschein?",
          "a": "Nein. Der Rundkurs findet in einem markierten, ausgeschilderten Bereich vor dem Hafen von Blanes statt."
        },
        {
          "q": "Wie viele Personen pro Jet-Ski?",
          "a": "Bis zu 2 Personen pro Jet-Ski."
        },
        {
          "q": "Mindestalter?",
          "a": "18 Jahre zum Fahren. Mitfahrer dürfen ab 14 Jahren mit; Minderjährige brauchen die Zustimmung eines Elternteils oder Erziehungsberechtigten."
        },
        {
          "q": "Was soll ich mitbringen?",
          "a": "Badekleidung, Handtuch, Sonnenschutz und deinen Personalausweis oder Reisepass. In den kühleren Monaten ein Thermoshirt oder einen Neoprenanzug. Die Schwimmweste stellen wir."
        },
        {
          "q": "Was passiert bei schlechtem Wetter?",
          "a": "Wenn das Meer keine Ausfahrt zulässt, suchen wir kostenlos einen neuen Termin."
        },
        {
          "q": "Kann ich Fotos oder Videos bekommen?",
          "a": "Ja, es gibt ein Foto- und Videopaket, das im Voraus gebucht wird. Gib es einfach bei deiner Anfrage an."
        },
        {
          "q": "Was ist der Unterschied zur Tour?",
          "a": "Auf dem Rundkurs fährst du frei in einem markierten Bereich vor Blanes. Bei der Tour fährst du aufs offene Meer, in einer Reihe hinter einem Guide, entlang der Küste in Richtung Tossa de Mar."
        }
      ],
      "howTitle": "So läuft der Rundkurs ab",
      "how": [
        "Vor dem Start gibt dir der Guide an Land eine Sicherheitseinweisung: wie man Gas gibt und bremst, wie man lenkt und welche Zeichen du auf dem Wasser siehst. Du ziehst die zugelassene Schwimmweste an und wir begleiten dich zum Jetski.",
        "Der Rundkurs ist ein markierter und ausgeschilderter Bereich vor Blanes, gedacht zum Fahrenlernen ohne Bootsverkehr ringsum. Du fährst ab der ersten Minute selbst, in deinem Tempo, und der Guide beaufsichtigt dich vom Wasser aus.",
        "Beim ersten Mal reichen 15 oder 30 Minuten, um Sicherheit zu gewinnen. Mit 45 oder 60 Minuten bleibt Zeit, locker zu werden und die Geschwindigkeit zu genießen. Wenn ihr zu zweit seid, könnt ihr zusammen auf demselben Jetski fahren."
      ],
      "requirements": [
        "18 Jahre zum Fahren des Jetskis",
        "Mitfahrer ab 14 Jahren, Minderjährige mit Zustimmung eines Elternteils oder Erziehungsberechtigten",
        "Personalausweis oder Reisepass am Tag der Aktivität Pflicht",
        "Ohne Führerschein und ohne Vorkenntnisse"
      ],
      "included": [
        "Zugelassene Schwimmweste",
        "Sicherheitseinweisung",
        "Markierter Rundkurs unter Aufsicht eines Guides",
        "Kraftstoff",
        "Haftpflichtversicherung"
      ]
    },
    "excursion": {
      "navLabel": "Jet-Ski-Tour mit Monitor",
      "seoTitle": "Geführte Jetski-Tour von Blanes nach Tossa de Mar",
      "hero": {
        "title": "Jet-Ski-Tour von Blanes nach Tossa",
        "subtitle": "Erkunde die Costa Brava mit dem Jet-Ski in Begleitung eines ausgebildeten Monitors, auf einer geführten Route von Blanes nach Tossa de Mar. Ohne Führerschein."
      },
      "chips": [
        "Kein Führerschein nötig",
        "Guide nach Tossa",
        "Kraftstoff inklusive",
        "1-2 Personen"
      ],
      "intro": "Eine geführte Route entlang der Buchten und Klippen der Costa Brava, mit einem Monitor die ganze Zeit an deiner Seite. Kraftstoff und Versicherung inklusive.",
      "faq": [
        {
          "q": "Brauche ich einen Führerschein?",
          "a": "Nein. Du wirst während der gesamten Tour von einem ausgebildeten Monitor begleitet."
        },
        {
          "q": "Was ist inklusive?",
          "a": "Kraftstoff, Haftpflichtversicherung, Monitor/Guide, Schwimmweste und Sicherheitseinweisung."
        },
        {
          "q": "Wie lange dauert es?",
          "a": "Es gibt eine Option von 1 Stunde oder 2 Stunden Richtung Tossa de Mar."
        },
        {
          "q": "Mindestalter?",
          "a": "18 Jahre zum Fahren. Mitfahrer dürfen ab 14 Jahren mit; Minderjährige brauchen die Zustimmung eines Elternteils oder Erziehungsberechtigten."
        },
        {
          "q": "Brauche ich Erfahrung?",
          "a": "Nein. Vor dem Start bekommst du eine Sicherheitseinweisung, und während der ganzen Route folgst du dem Guide, der Tempo und Strecke vorgibt."
        },
        {
          "q": "Was soll ich mitbringen?",
          "a": "Badekleidung, Handtuch, Sonnenschutz und deinen Personalausweis oder Reisepass. In den kühleren Monaten ein Thermoshirt oder einen Neoprenanzug."
        },
        {
          "q": "Was passiert bei schlechtem Wetter?",
          "a": "Wenn das Meer keine Ausfahrt zulässt, suchen wir kostenlos einen neuen Termin."
        },
        {
          "q": "Kann ich Fotos oder Videos bekommen?",
          "a": "Ja, es gibt ein Foto- und Videopaket, das im Voraus gebucht wird. Gib es einfach bei deiner Anfrage an."
        }
      ],
      "howTitle": "So läuft die Tour ab",
      "how": [
        "Ihr startet als Gruppe in Blanes mit einem ausgebildeten Guide, der vorausfährt. Die Jetskis fahren mit Sicherheitsabstand in einer Reihe hinter ihm, und du steuerst deinen eigenen Jetski die ganze Zeit selbst.",
        "Die Route folgt der Küste nach Norden: Sa Palomera, die Buchten von Blanes, die Küste von Lloret de Mar und die Klippen in Richtung Tossa de Mar. Wie weit ihr kommt, hängt von der gewählten Dauer und vom Seegang ab: Der Guide passt die Strecke an.",
        "So siehst du die Costa Brava vom Wasser aus, ohne Führerschein und ohne Erfahrung: Die Einweisung vorab erklärt dir alles, was du zum sicheren Fahren brauchst."
      ],
      "requirements": [
        "18 Jahre zum Fahren des Jetskis",
        "Mitfahrer ab 14 Jahren, Minderjährige mit Zustimmung eines Elternteils oder Erziehungsberechtigten",
        "Personalausweis oder Reisepass am Tag der Aktivität Pflicht",
        "Ohne Führerschein und ohne Vorkenntnisse"
      ],
      "included": [
        "Ausgebildeter Guide, der die Route führt",
        "Kraftstoff",
        "Haftpflichtversicherung",
        "Zugelassene Schwimmweste",
        "Sicherheitseinweisung"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: 10 % auf deine Bootsmiete in Blanes 2027",
    seoDescription: "Hol dir deinen persönlichen ADIOSPEDRO-Code: 10 % auf den Mietpreis deines Boots in Blanes für 2027.",
    hero: { title: "Tschüss, Pedro. 10 % auf dein Boot 2027.", subtitle: "Hol dir deinen persönlichen ADIOSPEDRO-Code und frage dein Boot in Blanes mit 10 % Rabatt auf die Miete an.", cta: "Ich will meinen Code" },
    facts: ["10 % auf die Bootsmiete", "Für Mieten im Jahr 2027", "Anfragen bis 31. März"],
    form: {
      title: "Willst du deinen Code?",
      subtitle: "Gib deine Daten ein und wir erstellen deinen persönlichen Code.",
      name: "Dein Name",
      email: "Deine E-Mail",
      phone: "Handy (WhatsApp)",
      instagram: "Dein Instagram-Name (@name)",
      marketing: "Ich möchte Neuigkeiten und Angebote von Costa Brava Rent a Boat per E-Mail erhalten. Optional: Der Code gehört dir trotzdem.",
      privacy: "Die Angaben müssen echt sein: Wir prüfen sie, wenn du den Rabatt einlöst. Wir verwenden deine Daten, um den Code zu erstellen und diese Aktion abzuwickeln. Verantwortlicher: DAMAR COSTA BRAVA S.L. Mehr Informationen in der",
      privacyLink: "Datenschutzerklärung",
      submit: "Meinen Code holen",
      submitting: "Wird erstellt...",
      errName: "Gib deinen Namen ein",
      errEmail: "Prüfe die E-Mail",
      errPhone: "Gib eine gültige spanische Handynummer ein: 9 Ziffern, beginnend mit 6 oder 7.",
      errInstagram: "Gib deinen Instagram-Namen ein (Buchstaben, Ziffern, Punkte und Unterstriche).",
      errGeneric: "Wir konnten deinen Code nicht erstellen. Versuche es gleich noch einmal.",
    },
    success: {
      title: "Dein Code ist bereit",
      text: "Kopiere ihn und schick uns eine WhatsApp-Nachricht, damit er registriert ist. Er wird automatisch angewendet, wenn du ein Datum in 2027 wählst.",
      whatsapp: "Costa Brava benachrichtigen",
      waMessage: "Hallo, ich bin {name}. Ich habe gerade meinen Code {code} (10 % für 2027) bekommen und möchte ihn registrieren lassen. Wenn ich kommen möchte, schreibe ich euch hier.",
      codeLabel: "Dein Code",
      copy: "Kopieren",
      copied: "Kopiert",
      book: "Mein Boot mit dem Code anfragen",
    },
    stepsTitle: "Danke Pedro, ich will meinen Code",
    steps: [
      { t: "Anmelden", d: "Gib uns deinen Namen, deine E-Mail, Handynummer und deinen Instagram-Namen, und wir erstellen deinen persönlichen Code." },
      { t: "Teilen und folgen", d: "Teile den Beitrag in deiner Instagram-Story und folge @costabravarentaboat." },
      { t: "Boot anfragen", d: "Nutze deinen Code mit derselben Handynummer: Er zieht 10 % vom Mietpreis ab. Wähle ein Datum in 2027." },
    ],
    follow: "Auf Instagram folgen",
    termsTitle: "Bedingungen der Aktion",
    terms: [
      { q: "Welchen Rabatt gibt es?", a: "10 % auf den Bootsmietpreis. Nicht gültig für Extras, Zusatzleistungen, Kaution, Shop und Jetski." },
      { q: "Für welche Daten gilt er?", a: "Für Mieten mit Datum im Jahr 2027, angefragt bis zum 31. März 2027. Jeder Code ist nur einmal nutzbar." },
      { q: "Wozu muss ich mich anmelden?", a: "Der Code ist persönlich: Er enthält deine Handynummer (zum Beispiel ADIOSPEDRO-611500372) und funktioniert nur mit dieser Nummer. Deshalb müssen die Angaben echt sein: Wir prüfen sie beim Einlösen." },
      { q: "Lässt er sich mit anderen Angeboten kombinieren?", a: "Ein Code pro Miete. Nicht kombinierbar mit Geschenkkarten oder anderen Angeboten. Je nach Verfügbarkeit." },
      { q: "Ist das eine bestätigte Buchung?", a: "Nein, es ist eine Anfrage. Wir bestätigen Verfügbarkeit und Endpreis per WhatsApp oder E-Mail." },
      { q: "Wer verarbeitet meine Daten?", a: "DAMAR COSTA BRAVA S.L. Wir verwenden deinen Namen, deine E-Mail, Handynummer und deinen Instagram-Namen, um den Code zu erstellen, die Aktion abzuwickeln und deine Angaben beim Einlösen zu prüfen. Neuigkeiten senden wir nur, wenn du das Kästchen anklickst, und du kannst dich jederzeit abmelden. Um Zugriff auf deine Daten zu erhalten oder sie löschen zu lassen, schreib an info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Feuerwerk von Blanes vom Boot aus · 25. und 26. Juli | Costa Brava Rent a Boat",
    seoDescription:
      "Erleben Sie den 54. Feuerwerkswettbewerb von Blanes vom Meer aus: 5-stündiger Bootsausflug am Samstag, 25. und Sonntag, 26. Juli für 60€ pro Person, mit 3 Gläsern Cava oder Softdrinks, Coca-Brot und Tapas. Begrenzte Plätze.",
    navLabel: "Feuerwerk Blanes",
    hero: {
      eyebrow: "Hafen von Blanes · 25. und 26. Juli",
      title: "Das Feuerwerk von Blanes, vom Meer aus",
      subtitle:
        "Der 54. Internationale Feuerwerkswettbewerb der Costa Brava, vom Boot aus gesehen: das gesamte Spektakel über Sa Palomera, gespiegelt im Wasser und fern der Menschenmassen.",
    },
    chips: ["Samstag, 25. Juli", "Sonntag, 26. Juli", "60€ pro Person", "Begrenzte Plätze"],
    intro:
      "Jedes Jahr Ende Juli zündet Blanes seine Feuerwerke um 22:30 Uhr von Sa Palomera, und jeden Abend füllen 120.000 bis 150.000 Menschen den Strand. Vom Boot aus erleben Sie alles vor Anker direkt gegenüber dem Felsen, mit Musik, Feststimmung und dem ganzen Spektakel vor sich.",
    detailsTitle: "So funktioniert es",
    details: [
      {
        name: "Abfahrt vom Hafen von Blanes",
        description:
          "5-stündiger Ausflug: Wir legen am Nachmittag ab und kehren nach dem Feuerwerk zurück. Die genaue Einschiffungszeit wird bei der Buchung bestätigt.",
      },
      {
        name: "Erste Reihe vom Wasser aus",
        description:
          "Wir ankern gegenüber von Sa Palomera, wo die Feuerwerke um 22:30 Uhr gezündet werden. Ohne Schlangen und ohne Platzsuche am Strand.",
      },
      {
        name: "Buchung per WhatsApp",
        description:
          "Schreiben Sie uns, welcher Abend und wie viele Plätze, und wir bestätigen sofort. Die Zahlung wird bei Bestätigung der Buchung geregelt.",
      },
    ],
    includesTitle: "Was das Ticket beinhaltet",
    includes: [
      "3 Gläser Cava oder Softdrinks",
      "Coca-Brot an Bord",
      "Tapas aus der Region: Schinken, Fuet und Käse",
      "Musik und Stimmung an Bord",
    ],
    capacityNote:
      "Boot mit einer maximalen Kapazität von 100 bis 120 Personen, für mehr Komfort bei diesen besonderen Events.",
    programTitle: "Die zwei Abende",
    program: [
      { day: "Samstag, 25. Juli", pyro: "Show von Pirotecnia Xaraiva (Ourense)" },
      { day: "Sonntag, 26. Juli", pyro: "Show von Pirotecnia Valenciana (Valencia)" },
    ],
    priceLabel: "60€",
    priceMeta: "pro Person · 5-stündiger Ausflug",
    cta: "Per WhatsApp reservieren",
    ctaNote: "Wir antworten sofort. Begrenzte Plätze in Buchungsreihenfolge.",
    whatsappMessage:
      "Hallo, ich möchte Plätze für den Bootsausflug zum Feuerwerk von Blanes reservieren (25. oder 26. Juli).",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Um wie viel Uhr beginnt das Feuerwerk?",
        a: "Die Feuerwerke werden an jedem Abend des Wettbewerbs um 22:30 Uhr von Sa Palomera gezündet. Das Boot ankert schon vorher gegenüber dem Felsen.",
      },
      {
        q: "Von wo legt das Boot ab?",
        a: "Vom Hafen von Blanes. Bei der Buchung bestätigen wir die genaue Einschiffungszeit und den Treffpunkt im Hafen.",
      },
      {
        q: "Was passiert bei schlechtem Wetter?",
        a: "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du: neuer Termin ohne Kosten, Gutschein mit 12 Monaten Gültigkeit oder Geld zurück. Mit der Schlechtwetter-Garantie kannst du außerdem selbst stornieren, wenn die Vorhersage vom Vortag 15 Knoten oder eine Warnung meldet.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Garantien",
    heroTitle: "Wenn das Meer nicht mitspielt, steht die Antwort schon fest",
    heroSubtitle:
      "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du: neuer Termin, Gutschein über 12 Monate oder Geld zurück. Mit der Schlechtwetter-Garantie entscheidest du auch selbst: Meldet die Vorhersage vom Vortag 15 Knoten oder eine Warnung, stornierst du und wir erstatten alles. Ohne Kleingedrucktes.",
    weatherTitle: "Wenn die Vorhersage nicht mitspielt",
    withoutLabel: "Ohne Garantie",
    withoutBody: "Sagen wir ab, wählst du: neuer Termin ohne Kosten, Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder volle Erstattung. Ist die Ausfahrt möglich und du möchtest nicht fahren, gibt es keine Erstattung (Terminänderung kostenlos bis 7 Tage vorher).",
    withLabel: "Mit der Schlechtwetter-Garantie",
    withBody: "Zusätzlich entscheidest du: Meldet die am Vortag veröffentlichte AEMET-Vorhersage für dein Zeitfenster eine Küstenwarnung oder Wind ab 15 Knoten, kannst du bis zur Abfahrtszeit stornieren und bekommst alles zurück, was du für die Miete gezahlt hast, ohne den Preis der Garantie selbst.",
    criteriaTitle: "Wann wir die Ausfahrt absagen",
    criteriaMarks: ["AEMET", "20 kn", "Das Unternehmen"],
    criteria: [
      "Offizielle AEMET-Küstenwarnung für unser Fahrtgebiet im Zeitfenster deiner Miete.",
      "Anhaltender Wind oder Böen über 20 Knoten.",
      "Die Entscheidung unseres Personals aus Sicherheitsgründen, auch wenn die beiden Fälle oben nicht zutreffen.",
    ],
    depositTitle: "Reduzierte Kaution",
    depositBody: "Die Kaution wird vor dem Ablegen hinterlegt und bei der Rückkehr vollständig erstattet, wenn das Boot so zurückkommt, wie es losgefahren ist. Mit dieser Leistung ist weniger Geld gebunden.",
    colStandard: "Standardkaution",
    colReduced: "Mit der Zusatzleistung",
    notInsurance: "Die Schlechtwetter-Garantie und die Reduzierte Kaution sind eigene kommerzielle Garantien von Costa Brava Rent a Boat und stellen keinen Versicherungsvertrag dar.",
    ctaTitle: "Wähle deine Zusatzleistungen bei der Buchung",
    ctaLabel: "Buchen und Zusatzleistungen wählen",
    conditionsLink: "Allgemeine Mietbedingungen lesen",
  },
  navigationLicensePage: {
    seoTitle: "Spanischer Bootsführerschein (Titulín) in Blanes | Was er erlaubt",
    seoDescription:
      "Was die Licencia de Navegación (Titulín) ist, was sie erlaubt und welche Boote Sie damit fahren. Ohne Prüfung. Ab Oktober 2026 fürs Mieten Pflicht.",
    navLabel: "Bootsführerschein",
    hero: {
      title: "Die Licencia de Navegación (Titulín)",
      subtitle: "Holen Sie sich Ihren Schein an einem Tag, ohne Prüfung und ohne dass er jemals abläuft.",
    },
    heroBadges: {
      hours: ["Stunden", "an einem Tag"],
      exams: ["Prüfungen", "läuft nie ab"],
    },
    paths: {
      title: "Der Kurs in drei Schritten",
      tiles: [
        { imageAlt: "Boot im Hafen von Blanes, mit einer roten Boje und der Küste im Hintergrund" },
        { imageAlt: "Steuerrad und Fahrersitz eines Mietboots, im Hintergrund der Hafen von Blanes" },
        { imageAlt: "Familie an Bord eines Mietboots vor Anker in einer Bucht der Costa Brava" },
      ],
    },
    chips: ["An 1 Tag (6 Stunden)", "Keine Prüfung", "Läuft nie ab", "Gültig in ganz Spanien"],
    newRule: {
      title: "Gesetzesänderung: was am 1. Oktober 2026 passiert",
      body:
        "Das Königliche Dekret 1188/2025 ändert die spanischen Regeln für Sportbootführerscheine (RD 875/2014): Seit dem 1. Oktober 2026 ist zum Mieten jedes Motorboots ein Bootsführerschein erforderlich, auch bei den kleinen Booten, die bis dahin führerscheinfrei vermietet wurden. Die Ausnahme für Boote bis 5 Meter und 15 PS gilt nur noch für privat genutzte Boote.",
      note:
        "Bis zum 30. September 2026 haben wir führerscheinfreie Boote vermietet; seit dem 1. Oktober nicht mehr. Mit der Licencia de Navegación, an 1 Tag ohne Prüfung erhältlich, steuern Sie unsere drei führerscheinpflichtigen Motorboote; ohne Schein fahren Sie mit Skipper auf der privaten Tour.",
    },
    whatIs: {
      title: "Was ist die Licencia de Navegación (der Titulín)?",
      body:
        "Es ist Spaniens Einsteiger-Bootsführerschein, geregelt im RD 875/2014. Es gibt keine Prüfung: Zugelassene Wassersportschulen und die Segel- und Motorbootverbände stellen ihn nach einem eintägigen Kurs mit 2 Stunden Theorie und 4 Stunden Praxis an Bord aus. Erhältlich ab 18 Jahren, oder mit 16 oder 17 mit Einverständnis der Eltern.",
    },
    allows: {
      title: "Was erlaubt Ihnen die Basislizenz noch?",
      daylightLabel: "Wann dürfen Sie mit der Basislizenz fahren?",
      items: [
        "Sportmotorboote bis 6 Meter Länge führen",
        "Bis zu 2 Seemeilen von einem Hafen, einer Marina oder einem Schutzort entfernt fahren",
        "Fahrten bei Tag, wenn die Costa Brava am schönsten ist",
        "Du darfst außerdem Jetskis fahren.",
      ],
      limits: {
        label: "Welche Grenzen hat der Titulín?",
        title: "Eine der Grenzen: Nachts darf man nicht fahren.",
        body: "Dafür gibt es die höheren Scheine (PNB und PER), die eine Prüfung verlangen.",
      },
      note:
        "Für größere Boote, Nachtfahrten oder größere Entfernungen von der Küste gibt es die höheren spanischen Scheine (PNB und PER), die eine Prüfung erfordern.",
    },
    bento: {
      durationLabel: "Kursdauer",
      durationFigure: "6",
      durationUnit: "Stunden",
      durationNote: "2 Theorie und 4 Praxis, an einem einzigen Tag",
      durationCellsAria: "2 Stunden Theorie und 4 Stunden Praxis",
      validLabel: "Gültigkeit",
      validStatement: "Gilt in ganz Spanien",
      examLabel: "Prüfung",
      examFigure: "0",
      examUnit: "Prüfungen",
      examNote: "Ohne Prüfung. Der physische Schein kommt in etwa 2 Wochen",
      expiryLabel: "Ablauf",
      expiryStatement: "Läuft nie ab",
      rangeLabel: "Wie weit kommst du?",
      rangeFigure: "2",
      rangeUnit: "Seemeilen",
      rangeNote: "Von einem Hafen oder Schutzort.",
      rangeAria: "Strecke von 2 Seemeilen ab einem Hafen",
      lengthLabel: "Welche Länge darf dein Boot haben?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Motorboote für die Freizeit.",
      fleetLabel: "Mit dem Titulín fährst du",
      fleetCta: "Boote ansehen",
      photoAlt: "Boot vor Anker in einer klaren Bucht der Costa Brava",
    },
    course: {
      title: "So bekommen Sie ihn: ein 6-Stunden-Kurs ohne Prüfung",
      steps: [
        {
          title: "2 Stunden Theorie",
          description:
            "Grundregeln, Fahrgrenzen, Sicherheit und Betonnung. In einer zugelassenen Wassersportschule oder einem Verband.",
        },
        {
          title: "4 Stunden Praxis an Bord",
          description:
            "Manöver, Anlegen und echtes Fahren auf einem Schulungsboot mit Ausbilder.",
        },
        {
          title: "Sie haben Ihren Schein",
          description:
            "Nach dem Kurs wird Ihr Schein ausgestellt und der physische Schein erreicht Sie in etwa zwei Wochen. Ohne Prüfung und ohne Ablaufdatum.",
        },
      ],
      note:
        "Der Kurs findet an zugelassenen Wassersportschulen und Verbänden statt, nicht bei uns: Sie wählen, wo und wann Sie ihn machen. Mit dem Titulín in der Hand buchen Sie jedes Boot unserer Flotte mit Lizenz.",
    },
    fleet: {
      title: "Mit der Basislizenz gehört diese Flotte Ihnen!",
      body:
        "Die Licencia de Navegación genügt, um unsere Motorboote Mingolla Brava 19, Trimarchi 57S und Pacific Craft 625 zu mieten, mit 80, 110 und 115 PS und freier Fahrt bis Tossa de Mar. Seit Oktober 2026 ist sie außerdem der Mindestschein, den das Gesetz für die Miete jedes Motorboots verlangt. Ein Kurstag, viele Sommer am eigenen Steuer.",
      cta: "Boote ansehen, die Sie führen dürfen",
    },
    faqTitle: "Häufige Fragen zum Titulín",
    faq: [
      {
        q: "Brauche ich jetzt schon einen Führerschein, um ein Boot zu mieten?",
        a: "Ja. Seit dem 1. Oktober 2026 verlangt das RD 1188/2025 von jedem Mieter eines Motorboots einen Bootsführerschein, auch für Boote bis 5 Meter und 15 PS, die früher ohne Schein gemietet wurden. Die Licencia de Navegación ist am schnellsten zu bekommen: an 1 Tag erhältlich, ohne Prüfung.",
      },
      {
        q: "Wie lange dauert der Kurs und gibt es eine Prüfung?",
        a: "Ein einziger Tag: 2 Stunden Theorie und 4 Stunden Praxis an Bord. Es gibt keine Prüfung; nach dem Kurs wird der Schein ausgestellt und der physische Schein kommt in etwa zwei Wochen bei Ihnen an.",
      },
      {
        q: "Was darf ich mit der Licencia de Navegación führen?",
        a: "Motorboote bis 6 Meter Länge, bei Tag und bis zu 2 Seemeilen von einem Hafen oder Schutzort entfernt, außerdem Jetskis der Klasse C. In unserer Flotte deckt sie die Mingolla Brava 19, die Trimarchi 57S und die Pacific Craft 625 ab.",
      },
      {
        q: "Läuft er ab? Ab welchem Alter kann ich ihn machen?",
        a: "Er läuft nie ab und gilt in ganz Spanien. Sie können ihn ab 18 Jahren machen, oder mit 16 oder 17 mit unterschriebenem Einverständnis der Eltern.",
      },
      {
        q: "Ich habe einen Bootsführerschein aus einem anderen Land, gilt er?",
        a: "Wenn er gleichwertig ist (ICC, der deutsche SBF See, der französische Permis Côtier und andere europäische Scheine), ja. Auf unserer Seite der führerscheinpflichtigen Boote gibt es einen kostenlosen Online-Check: Prüfen Sie ihn vor der Buchung und bringen Sie das Originaldokument mit.",
      },
      {
        q: "Und wenn ich gar keinen Führerschein machen möchte?",
        a: "Sie können die private Tour mit Skipper buchen: Ein Profi fährt das Boot und niemand an Bord braucht einen Schein, an jedem Termin der Saison. Seit dem 1. Oktober 2026 vermieten wir keine führerscheinfreien Boote mehr.",
      },
    ],
    alternative: {
      title: "Lieber nicht selbst ans Steuer?",
      body:
        "Beim privaten Ausflug mit Skipper brauchen Sie keinerlei Schein, weder jetzt noch mit dem neuen Gesetz: Ein professioneller Skipper bringt Sie zu Buchten und Meereshöhlen zwischen Blanes und Tossa de Mar, während Sie einfach nur genießen.",
      cta: "Ausflug mit Skipper ansehen",
      imageAlt: "Bug des privaten Ausflugsboots vor Anker in einer Bucht zwischen Blanes und Tossa de Mar",
    },
    boatClub: {
      text:
        "Mit dem Titulín können Sie auch mit einem Monatsbeitrag im Boat Club in Blanes fahren, dessen Warteliste offen ist.",
      cta: "Boat Club in Blanes ansehen",
    },
    ctaTitle: "Mit dem Titulín in der Hand wartet das Boot",
    ctaText:
      "Schreiben Sie uns per WhatsApp, um freie Termine und verfügbare Boote zu sehen. Wenn Sie noch keinen Schein haben, braucht die private Tour mit Skipper keinen.",
    ctaButton: "Schreiben Sie uns per WhatsApp",
    whatsappMessage:
      "Hallo, ich habe (oder mache demnächst) die Licencia de Navegación (Titulín) und möchte Informationen zum Mieten eines Boots.",
  },
  activitiesPage: {
    seoTitle: "Was man in Blanes und Lloret de Mar außer Boot fahren machen kann | Aktivitäten",
    seoDescription: "Parasailing, Buggys, Wakeboard, Paddle-Surf, Wasserspielgeräte und Escape Room in Blanes, Lloret de Mar und Fenals, ab 15 EUR. Gebucht über Activitatum; die Boote und Jetskis sind unsere.",
    navLabel: "Aktivitäten",
    hero: {
      title: "Was man in Blanes und Lloret außer Boot fahren machen kann",
      subtitle: "Eine Bootstour dauert einen halben Tag. Blanes und Lloret liegen zehn Minuten auseinander, der Rest des Tages passt also komplett hinein: Das hier ist in Reichweite.",
    },
    chips: [
      "Ab 15 EUR",
      "Blanes und Lloret",
      "Sofortige Buchung",
    ],
    intro: "Nichts davon vermieten wir selbst: Es wird von Betrieben aus der Gegend durchgeführt und über Activitatum gebucht, die Agentur, mit der wir arbeiten. Es steht hier, weil es die Frage ist, die man uns bei der Rückgabe des Bootes am häufigsten stellt.",
    teaserTitle: "Und der Rest des Tages?",
    teaserText: "Parasailing, Buggys, Wakeboard oder Paddle-Surf, zehn Minuten vom Hafen entfernt. Wir vermieten sie nicht: Das macht Activitatum, die Aktivitätenagentur, mit der wir arbeiten.",
    afterBoatTitle: "Der Nachmittag nach dem Boot",
    afterBoatIntro: "All das startet am Strand von Blanes, einen kurzen Spaziergang vom Hafen entfernt, in dem wir festmachen. Die Einheiten dauern zehn bis zwanzig Minuten: Sie passen zwischen Bootsrückgabe und Abendessen.",
    landDayTitle: "Der Tag ohne Meer",
    landDayIntro: "Halbtagespläne in Lloret, für den Fall, dass der Wind die Ausfahrt verhindert oder einfach keine Lust auf Wiederholung besteht.",
    rainyDayTitle: "Und wenn es regnet",
    priceFrom: "ab",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "Das aufblasbare Gerät, das durch den Zug des Bootes abhebt. Fünf Minuten, ohne Vorkenntnisse.",
      },
      bananaBoat: {
        name: "Banana Boat",
        note: "Der Klassiker im Schlepptau, vier bis acht Personen pro Fahrt. In der Gruppe das Günstigste am Strand.",
      },
      paddle: {
        name: "Paddle-Surf",
        note: "Eine Stunde auf dem Board durch die Bucht. Bis man steht, dauert es etwa zehn Minuten.",
      },
      wakeboard: {
        name: "Wakeboard und Wasserski",
        note: "Mit Betreuer im Boot. Fünfzehn Minuten reichen für mehrere Versuche und zum Aufstehen.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Eine aufblasbare Scheibe im Schlepptau, die sich dreht, bis jemand herunterfällt. Es fallen alle herunter.",
      },
      parasailing: {
        name: "Parasailing über der Bucht von Lloret",
        note: "Zweihundert Meter Leine, Start und Landung von der Plattform des Bootes. Man geht trocken hoch und kommt trocken zurück.",
      },
      buggy: {
        name: "Buggy entlang der Küste",
        note: "Zwei Stunden auf Pisten im Hinterland von Lloret mit Halt an einem Aussichtspunkt. Der Führerschein Klasse B genügt.",
      },
      holidayPack: {
        name: "Holiday Pack",
        note: "Drei Wasseraktivitäten am selben Nachmittag, günstiger als einzeln gebucht.",
      },
      escapeRoom: {
        name: "Escape Room in Malgrat de Mar",
        note: "Neunzig Minuten unter Dach, zehn Minuten von Blanes. Der Plan für Tramuntana-Tage.",
      },
    },
    operatedByTitle: "Gebucht über Activitatum",
    operatedByText: "Activitatum ist die Aktivitätenagentur, mit der wir arbeiten, mit denselben Eigentümern wie wir. Sie bündelt Kalender und Zahlung der Anbieter aus Blanes, Lloret und Fenals. Was mit Motor über das Wasser fährt, bleibt bei uns: Boote und Jetskis werden auf dieser Website gebucht.",
    cta: "Aktivitäten in Blanes ansehen",
    ctaSecondary: "Aktivitäten in Lloret de Mar ansehen",
    ctaNote: "Activitatum öffnet sich in einem neuen Tab.",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Starten die Aktivitäten am selben Ort wie die Boote?",
        a: "Die in Blanes ja: Der Strand liegt direkt neben dem Hafen, in dem wir festmachen. Die in Lloret de Mar sind etwa zehn Autominuten entfernt.",
      },
      {
        q: "Kann ich eine Aktivität am selben Tag machen, an dem ich das Boot miete?",
        a: "Das ist der Normalfall. Eine halbtägige Ausfahrt lässt den Nachmittag frei, und die Wasseraktivitäten dauern zwischen zehn Minuten und einer Stunde.",
      },
      {
        q: "Warum wird auf einer anderen Website gebucht?",
        a: "Weil andere Unternehmen sie durchführen. Activitatum bündelt die Anbieter der Gegend in einem Kalender, mit sofortiger Bestätigung und dem Ticket auf dem Handy.",
      },
      {
        q: "Vermietet ihr dort auch Jetskis?",
        a: "Nein. Jetskis und Boote gehören uns und werden hier auf dieser Website gebucht, ohne Zwischenhändler.",
      },
    ],
  },
  coastrentOffice: {
    title: "Buchungsbüro in Lloret de Mar",
    opensOn: "öffnet am 1. Februar 2027",
    open: "geöffnet",
    departures: "Die Boote starten im Hafen von Blanes, 10 Minuten entfernt.",
    catalogCta: "Alle Fahrzeuge von Coast Rent",
    paddlePick: "Stand-up-Paddling in Lloret de Mar (Coast Rent)",
    postBooking: "Und an Land? Roller, Fahrrad oder SUP in Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Roller- und Motorradverleih in Lloret de Mar | Coast Rent",
    seoDescription:
      "Mieten Sie Roller, Motorräder und Fahrräder in Lloret de Mar bei Coast Rent: Roller ab 45€/Tag, Versicherung inklusive, Buchung ohne Kreditkarte und kostenlose Stornierung. Kombinieren Sie es mit Ihrem Bootstag an der Costa Brava.",
    navLabel: "Roller",
    hero: {
      title: "Roller- und Motorradverleih in Lloret de Mar",
      subtitle:
        "Erkunden Sie die Costa Brava auf der Straße mit Coast Rent: Roller ab 45€/Tag, Motorräder ab 75€/Tag und Fahrräder ab 15€/Tag in Lloret de Mar, mit Versicherung, Helm und unbegrenzten Kilometern inklusive.",
    },
    chips: ["Roller ab 45€/Tag", "Versicherung inklusive", "Buchung ohne Karte", "Kostenlose Stornierung"],
    intro:
      "Das Meer ist nicht der einzige Weg, die Costa Brava zu entdecken. Mit einem Motorrad oder Roller verbinden Sie Lloret de Mar, Tossa de Mar und die Kurvenstraßen entlang der Steilküste in Ihrem eigenen Tempo. Coast Rent in Lloret de Mar vermietet Roller, Motorräder und Fahrräder mit Übergabe in wenigen Minuten und kostenloser Stornierung.",
    vehiclesTitle: "Verfügbare Fahrzeuge",
    vehicles: [
      {
        name: "Roller 50ccm",
        description: "Piaggio Liberty 50, ideal für Lloret und die nahe Küste. Ab 45€/Tag; Führerschein AM oder Pkw-Führerschein (B) genügt.",
      },
      {
        name: "Roller 125ccm",
        description: "Kymco Sky Town 125 oder MITT Urban 125: die ideale Wahl für Ausflüge an der Costa Brava. Ab 45€/Tag; Führerschein B seit mindestens 3 Jahren oder A1.",
      },
      {
        name: "Motorräder 125ccm und 650ccm",
        description: "Motron X-Nord 125 ab 75€/Tag oder CF Moto 650 MT ab 105€/Tag für längere Touren an der Costa Brava und ins Hinterland von Girona (Klasse A2 oder A).",
      },
      {
        name: "Fahrrad",
        description: "Ein Rockrider ohne Führerschein für Fahrten entlang der Strandpromenade von Lloret. Ab 15€/Tag.",
      },
    ],
    operatedByTitle: "Ein Service von Coast Rent",
    operatedByText:
      "Der Roller- und Motorradverleih wird von Coast Rent betrieben, einem lokalen Unternehmen in Lloret de Mar, das wir empfehlen. Buchung, Übergabe und Kundenservice laufen direkt über deren Website, die in Ihrer Sprache verfügbar ist.",
    combineTitle: "Meer und Straße kombinieren",
    combineText:
      "Morgens mit dem Boot ab dem Hafen von Blanes, mit dem Titulín oder mit Skipper; nachmittags mit dem Roller nach Tossa de Mar über eine der schönsten Küstenstraßen Kataloniens. Blanes und Lloret liegen 10 Minuten auseinander: Beides ist an einem Tag möglich.",
    cta: "Verfügbarkeit auf coastrent.es prüfen",
    ctaNote: "Öffnet die Website von Coast Rent in einem neuen Tab.",
    faqTitle: "Häufige Fragen",
    faq: [
      {
        q: "Welchen Führerschein brauche ich, um in Lloret de Mar einen Roller zu mieten?",
        a: "Für den 50ccm-Roller genügt der Führerschein AM oder ein Pkw-Führerschein (B). Für den 125ccm brauchen Sie die Klasse B seit mindestens 3 Jahren oder A1. Die CF Moto 650 MT erfordert die Klasse A2 oder A. Für das Fahrrad ist kein Führerschein nötig.",
      },
      {
        q: "Muss ich eine Kaution hinterlegen?",
        a: "Ja. Bei der Abholung hinterlegen Sie je nach Fahrzeug eine Kaution von 50 bis 300€, die Sie bei unbeschädigter Rückgabe vollständig zurückerhalten. Für die Buchung sind weder Kreditkarte noch Vorauszahlung nötig, und die Haftpflichtversicherung ist im Preis enthalten.",
      },
      {
        q: "Kann ich meine Buchung stornieren?",
        a: "Ja, die Stornierung ist bis 24 Stunden vor der Abholung kostenlos.",
      },
      {
        q: "Kann ich den Roller mit einem Bootstag kombinieren?",
        a: "Ja. Unsere Boote starten im Hafen von Blanes, etwa 10 Minuten von Lloret de Mar entfernt. Sie können also morgens aufs Meer und nachmittags mit dem Roller die Küste erkunden – oder umgekehrt.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club in Blanes (Costa Brava): Boot mit Monatsbeitrag",
    seoDescription:
      "Bootsclub im Hafen von Blanes mit Monatsbeitrag. Fahren Sie die Costa Brava entlang, Liegeplatz und Wartung inklusive. Kostenlose Warteliste.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Hafen von Blanes · Costa Brava",
        title: "Boat Club in Blanes. Boot fahren ohne Bootskauf!",
        subtitle:
          "Bootsclub mit Monatsabo in Blanes. Zahlen Sie einen festen Beitrag, buchen Sie Ihre Ausfahrten und vergessen Sie Liegeplatz und Wartung.",
      subtitleShort: "Ein fester Monatsbeitrag, und Liegeplatz und Wartung sind kein Thema mehr.",
      feeBadge: ["pro Monat", "Mindestbeitrag"],
      askShort: "Fragen Sie uns",
    },
    cta: "Auf die Warteliste",
    ctaWhatsapp: "Per WhatsApp nachfragen",
    ctaNote: "Vorstart: Die Eintragung ist kostenlos und unverbindlich.",
    closeTitle: "Tragen Sie sich in die Warteliste des Boat Club in Blanes ein",
    howTitle: "Wie funktioniert der Boat Club?",
    howImageAlt: "Paar an Bord der Trimarchi 57S, einem der Boote der Flotte, bei der Fahrt im Hafen",
    steps: [
      {
        title: "Sie wählen Ihren Tarif",
        text: "Sie wählen den Tarif, der am besten zu Ihnen passt, wir erklären Ihnen, wie es funktioniert, und Sie unterschreiben schriftlich, bevor Sie etwas zahlen.",
      },
      {
        title: "Sie buchen Ihr Zeitfenster",
        text: "Sie wählen Tag und Zeitfenster im Kalender: 3 pro Tag von Mai bis August und 2 in der übrigen Saison, je 4 Stunden. Sie können zwei am selben Tag nehmen und verbrauchen dafür zwei Buchungen. Die Rückkehr erfolgt immer vor Einbruch der Dunkelheit.",
      },
      {
        title: "Sie kommen, und ab aufs Wasser!",
        text: "Sie legen im Hafen von Blanes ab, ohne Skipper und mit Ihrem Bootsführerschein. Meer, Sonne und die Costa Brava in Ihrem Tempo. Zurück an Land: Check-out des Bootes, und bis zum nächsten Törn ist alles erledigt.",
      },
    ],
    includesTitle: "Was der Monatsbeitrag enthält",
    includes: [
      "Liegeplatz im Hafen von Blanes, Wartung und Inspektionen des Boots",
      "Reservierungskalender des Clubs, mit denselben Regeln für alle Mitglieder",
      "Last Call: freie Zeitfenster in den letzten 48 Stunden vorher, ohne eine Ihrer Buchungen zu verbrauchen",
      "2 Stunden praktische Einweisung auf dem Boot mit unserem Team beim Eintritt, bevor Sie allein ablegen",
      "Rabatt auf die Miete der übrigen Boote von Costa Brava Rent a Boat: 50 % im April, Mai, September und Oktober, 30 % im Juni, Juli und August",
      "Bis zu 7 Personen an Bord, Sie eingeschlossen",
    ],
    plansTitle: "Tarife und Preise des Boat Club",
    plansIntro: "Aufs Meer, ohne Boot zu kaufen",
    plans: [
      {
        name: "Wochentags",
        price: "220 €",
        per: "pro Monat",
        summary: "Zum Fahren von Montag bis Freitag.",
        features: ["2 Buchungen gleichzeitig, von Montag bis Freitag"],
        note: "Wochenenden nicht enthalten.",
      },
      {
        name: "Ganze Woche",
        price: "350 €",
        per: "pro Monat",
        summary: "Unter der Woche und am Wochenende.",
        features: [
          "3 Buchungen gleichzeitig, von Montag bis Freitag",
          "Jedes Wochenende 1 garantiertes Zeitfenster",
        ],
        note: "Nur 4 Plätze mit Wochenende im ganzen Club, verteilt auf Ganze Woche und Duo.",
      },
      {
        name: "Duo",
        price: "490 €",
        per: "pro Monat",
        summary: "Für zwei Mitglieder, die sich den Tarif teilen.",
        features: [
          "3 Buchungen gleichzeitig, von Montag bis Freitag",
          "Jedes Wochenende 1 garantiertes Zeitfenster für beide",
          "Zweites Mitglied inklusive",
        ],
        note: "Nur 4 Plätze mit Wochenende im ganzen Club, verteilt auf Ganze Woche und Duo.",
      },
    ],
    plansFootnote:
      "Für den Start geplante Preise, inklusive MwSt., zuzüglich einer einmaligen Aufnahmegebühr von 500 €, auf die der Rabatt nicht gilt. Der Vertrag gilt für eine Saison von April bis Oktober (7 Monatsbeiträge). Wir bestätigen Ihnen alles schriftlich, bevor Sie etwas zahlen.",
    offSeason: {
      name: "Frühling und Herbst",
      price: "190 €",
      per: "pro Monat",
      summary: "Zum Fahren, wenn weniger los ist, ohne Sommer.",
      totalLine: "4 Monatsbeiträge: April, Mai, September und Oktober. {total} pro Saison",
      features: [
        "Buchungen unter der Woche",
        "Wochenenden nur, wenn Plätze frei sind",
      ],
      note: "Bis zu 4 Plätze, zusätzlich zu den 12 Sommermitgliedern. Juni, Juli und August sind nicht enthalten.",
    },
    weekend: {
      title: "Wochenenden: nur 4 Plätze",
      all: "Höchstens 12 Mitglieder im Sommer",
      some: "4 mit Wochenende (Ganze Woche und Duo)",
      rows: [
        { label: "Garantiert", text: "1 Zeitfenster jedes Wochenende, auch im Juni, Juli und August" },
        { label: "Falls frei", text: "Das andere Zeitfenster des Tages gehört auch Ihnen" },
        { label: "Zum Buchen", text: "Mindestens 24 Stunden vorher. Danach wird ein noch freies Zeitfenster für die Vermietung geöffnet" },
      ],
      note: "Außer bei schlechtem Wetter oder Panne. Fällt das Clubboot aus, fahren Sie mit einem anderen unserer führerscheinpflichtigen Boote, falls eines frei ist; andernfalls holen Sie die Ausfahrt nach.",
    },
    signup: {
      title: "Aufnahmegebühr von 500 €: wann Sie weniger zahlen",
      rows: [
        { label: "Sie haben schon bei uns gemietet", text: "Halbe Aufnahmegebühr: 250 €" },
        { label: "Sie haben 2025 oder 2026 gemietet", text: "Halbe Aufnahmegebühr (250 €) und der erste Beitrag zum halben Preis" },
        { label: "Sie sind Gründungsmitglied: Sie sichern Ihren Platz verbindlich vor dem 1. April 2027", text: "Halbe Aufnahmegebühr (250 €) und derselbe Beitrag in der zweiten Saison" },
        { label: "Sie testen das Clubboot vorher mit einer Miete von 2 Stunden", text: "Wenn Sie innerhalb von 30 Tagen Mitglied werden, ziehen wir den gezahlten Betrag von der Aufnahmegebühr ab" },
      ],
      note: "Der halbe erste Beitrag ist nicht mit dem Rabatt bei Einmalzahlung kombinierbar. Die Vorteile bei der Aufnahmegebühr lassen sich nicht kombinieren: Es gilt der für Sie günstigste, und die Testfahrt zählt nicht als frühere Miete.",
    },
    outing: {
      title: "Was kostet jede Ausfahrt?",
      intro:
        "Je öfter Sie rausfahren, desto weniger zahlen Sie pro Ausfahrt. Gerechnet wird mit einer Ausfahrt von einem Zeitfenster von 4 Stunden zu den Beiträgen der Saison, ohne Aufnahmegebühr.",
      question: "Wie oft würden Sie in der Saison rausfahren?",
      rentalRow: "Dasselbe Boot 4 Stunden mieten, ab",
      trips: "{n} Ausfahrten",
      perPartner: "pro Mitglied",
      rentalRef:
        "Dasselbe Boot 4 Stunden zu mieten kostet ab {price}, ohne Treibstoff: Bei wenigen Ausfahrten ist Mieten weiterhin günstiger.",
      fuelNote: "Der Treibstoff kommt bei beiden Optionen dazu.",
    },
    proof: {
      title: "Betrieben von dem Team, das bereits die Boote im Hafen betreibt",
      text: "Costa Brava Rent a Boat vermietet Boote im Hafen von Blanes und hat {rating} von 5 Sternen bei {count} Google-Bewertungen. Den Club führt dasselbe Team.",
      link: "Bewertungen bei Google ansehen",
    },
    pricing: {
      payLabel: "Zahlungsweise",
      payMonthly: "Monatlich zahlen",
      payUpfront: "Einmalzahlung",
      paySaving: "Spare {amount}",
      monthlyLine: "{months} Monatsbeiträge von April bis Oktober: {total} pro Saison",
      upfrontLine: "Pro Saison, in einer Zahlung. Monat für Monat wären es {total}",
      perPartner: "{amount} pro Mitglied und Monat",
      signupLine: "+ {amount} Aufnahmegebühr, einmalig, mit 2 Stunden Einweisung",
      allPlans: "In allen Tarifen: Nach einer Ausfahrt können Sie die nächste buchen, bis zu 30 Tage im Voraus.",
      planCta: "Interessiert mich",
    },
    compareTitle: "Boat Club, Mieten oder eigenes Boot in Blanes?",
    compareIntro: "Es gibt keine einheitliche Antwort: Es hängt davon ab, wie oft Sie rausfahren.",
    compare: [
      {
        title: "Stundenweise mieten",
        lead: "Wenige Ausfahrten im Jahr?",
        text: "Sie zahlen nur, wenn Sie fahren, und binden sich an nichts. Das ist das Beste, wenn Sie nur wenige Male im Jahr fahren, und wir vermieten weiterhin wie gewohnt.",
      },
      {
        title: "Clubmitglied werden",
        lead: "Regelmäßige Ausfahrten?",
        text: "Fester Beitrag und ein Kontingent an Ausfahrten auf einem Boot am Liegeplatz in Blanes, ohne Liegeplatz und Wartung auf eigene Kosten. Es lohnt sich, wenn Sie während der Saison regelmäßig fahren möchten.",
      },
      {
        title: "Ein Boot kaufen",
        lead: "Sehr viel fahren?",
        text: "Es gehört Ihnen, wann immer Sie wollen, aber Sie tragen Liegeplatz, Versicherung, Wartung und den Wertverlust jedes Jahr. Es lohnt sich, wenn Sie sehr viel fahren.",
      },
    ],
    requirementsTitle: "Voraussetzungen für die Mitgliedschaft im Boat Club",
    requirements: [
      "Einen gültigen spanischen Basis-Bootsführerschein (Licencia de Navegación Básica, LNB): Man fährt ohne Skipper, und wir prüfen den Nachweis vor jeder Ausfahrt.",
      "Sorgfalt mit dem Boot: Der Treibstoff Ihrer Ausfahrten geht auf Ihre Rechnung, Sie machen bei der Rückkehr den Check-out, geben die Schlüssel zurück und hinterlassen das Boot sauber.",
      "Wenn Sie den Titel noch nicht haben, lesen Sie, [[wie Sie den Bootsführerschein erwerben]], oder schreiben Sie uns, wir beraten Sie gern.",
    ],
    faqTitle: "Häufige Fragen zum Boat Club in Blanes",
    faq: [
      {
        q: "Was ist ein Boat Club?",
        a: "Ein Mitgliederclub, dessen Mitglieder sich die Nutzung eines Boots teilen. Sie zahlen einen Monatsbeitrag, buchen Ihre Ausfahrten, und der Club kümmert sich um Liegeplatz, Wartung und Verwaltung des Boots.",
      },
      {
        q: "Ist das wie der Kauf eines Bootsanteils?",
        a: "Nein. Sie kaufen Zugang, kein Eigentum. Sie sind Mitglied des Clubs, nicht Miteigentümer des Boots, und was Sie abschließen, ist ein Kontingent an Ausfahrten.",
      },
      {
        q: "Kann ich mich schon eintragen und bezahlen?",
        a: "Derzeit gibt es nur eine Warteliste. Die Eintragung kostet nichts und verpflichtet Sie zu nichts. Sobald wir Plätze öffnen, schreiben wir Ihnen mit den Bedingungen in schriftlicher Form.",
      },
      {
        q: "Brauche ich einen Bootsführerschein?",
        a: "Ja. Man fährt ohne Skipper, und es braucht eine gültige [[Licencia de Navegación Básica (LNB)]]. Wir prüfen sie vor jeder Ausfahrt.",
      },
      {
        q: "Wie viele Mitglieder gibt es pro Boot?",
        a: "Höchstens 12 im Sommer, und nur 4 davon mit Wochenendtarif, damit das Buchen einfach bleibt. Dazu kommen bis zu 4 Plätze im Tarif Frühling und Herbst, ohne Juni, Juli und August.",
      },
      {
        q: "Was kostet der Boat Club in Blanes?",
        a: "Die geplanten Tarife reichen von 220 bis 490 Euro pro Monat über die Saison von April bis Oktober (7 Monatsbeiträge), inklusive MwSt., zuzüglich einer einmaligen Aufnahmegebühr von 500 Euro. Sie können Monat für Monat zahlen oder einmalig mit 10 % Rabatt auf die Beiträge. Für Frühling und Herbst gibt es einen eigenen Tarif für 190 Euro pro Monat (4 Monatsbeiträge). Alles wird schriftlich bestätigt, bevor Sie zahlen.",
      },
      {
        q: "Was muss ich selbst beisteuern?",
        a: "Den Treibstoff Ihrer Ausfahrten, den Check-out bei der Rückkehr, die Schlüsselrückgabe und ein sauberes Boot. Liegeplatz und Wartung übernimmt der Club.",
      },
      {
        q: "Ist das besser als Mieten?",
        a: "Das hängt davon ab, wie oft Sie rausfahren. Wenn Sie nur wenige Male im Jahr fahren, ist stundenweises Mieten meist günstiger, und das bieten wir weiterhin an. Der Club ist für alle, die regelmäßig rausfahren möchten.",
      },
      {
        q: "Wie viele Personen können mitkommen?",
        a: "Das Boot nimmt bis zu 7 Personen an Bord auf, Sie eingeschlossen. Das ist die Höchstzahl an Plätzen des Boots und sie darf nicht überschritten werden.",
      },
      {
        q: "Wie funktionieren die Wochenendbuchungen?",
        a: "Nur 4 Plätze haben einen Wochenendtarif (Ganze Woche und Duo), bei höchstens 12 Mitgliedern im Sommer. Jeder hat jedes Wochenende 1 garantiertes Zeitfenster, auch im Juni, Juli und August. Gebucht wird mit mindestens 24 Stunden Vorlauf: Danach wird das Zeitfenster, das noch frei ist, für die Vermietung geöffnet. Außer bei schlechtem Wetter oder Panne.",
      },
      {
        q: "Welche Einweisung ist in der Aufnahmegebühr enthalten und was ist Last Call?",
        a: "Bevor Sie allein ablegen, erhalten Sie 2 Stunden praktische Einweisung auf dem Boot mit unserem Team, auch wenn Sie die halbe Aufnahmegebühr zahlen. Es ist nicht der Kurs für die Lizenz: Diese müssen Sie bereits haben. Mit Last Call können Sie die Zeitfenster buchen, die in den letzten 48 Stunden vorher noch frei sind, ohne eine Ihrer Buchungen zu verbrauchen.",
      },
      {
        q: "Und wenn mein Bootsführerschein nicht spanisch ist?",
        a: "Schreiben Sie uns mit den Daten Ihres Führerscheins, und wir prüfen ihn, bevor wir Sie eintragen. Führerscheine aus anderen Ländern werden einzeln geprüft.",
      },
      {
        q: "Gibt es einen Tarif nur für Frühling und Herbst?",
        a: "Ja: Frühling und Herbst, 190 Euro pro Monat in 4 Monatsbeiträgen (April, Mai, September und Oktober), mit Buchungen unter der Woche und an Wochenenden nur, wenn Plätze frei sind. Es gibt bis zu 4 Plätze, zusätzlich zu den 12 Sommermitgliedern, und Juni, Juli und August sind nicht enthalten.",
      },
    ],
    waitlist: {
      title: "Warteliste des Boat Club",
      intro:
        "Hinterlassen Sie uns Ihre Daten, und wir schreiben Ihnen, sobald wir Plätze öffnen. Sie zahlen jetzt nichts.",
      firstName: "Vorname",
      lastName: "Nachname",
      phone: "Telefon",
      email: "E-Mail (optional)",
      license: "Haben Sie die Licencia de Navegación Básica (LNB)?",
      licenseYes: "Ja, habe ich",
      licenseNo: "Noch nicht",
      planLabel: "Tarif, der Sie interessiert",
      planAny: "Weiß ich noch nicht",
      submit: "Eintragen",
      submitting: "Wird gesendet…",
      successTitle: "Sie stehen auf der Liste",
      successText:
        "Wir haben Sie eingetragen. Wir schreiben Ihnen per WhatsApp, sobald wir Plätze öffnen.",
      error:
        "Wir konnten es nicht senden. Prüfen Sie Name und Telefonnummer oder schreiben Sie uns per WhatsApp.",
      privacy: "Wir verwenden Ihre Daten nur, um Sie über den Boat Club zu informieren.",
      privacyLink: "Datenschutzerklärung",
      close: "Schließen",
    },
  },
  captainedPage: {
    seoTitle: "Bootsverleih mit Skipper Costa Brava | Ab Blanes",
    seoDescription:
      "Private Bootstour mit Skipper ab Blanes: Buchten und Meereshöhlen bis Tossa de Mar, Badestopp inklusive. Bis zu 6 Personen, ab 265€/2 Std. {rating}★ bei Google.",
    heroTitle: "Bootsverleih mit Skipper an der Costa Brava",
    heroSubtitle: "Ihre private Bootstour von Blanes bis Tossa de Mar, ohne Bootsführerschein und Erfahrung, ab {price} EUR für 2 Stunden.",
    heroSecondaryCta: "Mit Schein? Boote ohne Skipper",
    heroImageAlt: "Boot in einer türkisfarbenen Bucht der Costa Brava, Badende in der Nähe",
    heroDescription:
      "Sie genießen einfach nur: Unser professioneller Skipper bringt Sie zu Buchten mit klarem Wasser und zu Meereshöhlen zwischen Blanes und Tossa de Mar und ankert an der schönsten Stelle des Tages, damit Sie baden können. Ohne Bootsführerschein, ohne Erfahrung und ohne sich um irgendetwas kümmern zu müssen.",
    badgeSkipper: "Professioneller Skipper inklusive",
    badgeCapacity: "Bis zu 6 Personen",
    badgeNoLicense: "Ohne Bootsführerschein und ohne Erfahrung",
    whatIsTitle: "Was die private Bootstour mit Skipper ist",
    whatIsIntro:
      "Es ist eine Bootsvermietung, bei der der Skipper inklusive ist: Sie buchen das gesamte Boot für Ihre Gruppe und ein Profi übernimmt das Steuern, die Route und das Ankern. Niemand an Bord braucht einen Bootsführerschein, und der Plan richtet sich nach Ihnen, nicht nach dem Fahrplan einer Gruppentour.",
    cardSkipperTitle: "Der Skipper kennt jede Bucht",
    cardSkipperDesc:
      "Er wählt Strecke und Ankerplatz des Tages je nach Wind und Seegang und erzählt Ihnen unterwegs, was Sie gerade sehen.",
    cardCovesTitle: "Buchten und Höhlen, die zu Fuß unerreichbar sind",
    cardCovesDesc:
      "Küstenwinkel zwischen Blanes und Tossa de Mar, die nur vom Meer aus zugänglich sind, weit weg von den vollen Stränden.",
    cardSwimTitle: "Badestopp",
    cardSwimDesc:
      "Ankern in einer Bucht mit klarem Wasser und genug Zeit zum Baden. Schnorchelausrüstung oder ein Stand-up-Paddle-Board können Sie als Extra dazubuchen.",
    cardComfortTitle: "Ein Boot, das zum Plan passt",
    cardComfortDesc:
      "Sonnendeck am Bug und am Heck, Bimini-Sonnendach, Süßwasserdusche, Tisch und Bluetooth-Lautsprecher für Ihre Musik.",
    synonymsTitle: "Boot mit Skipper, private Bootstour oder Bootsausflug: alles dasselbe",
    synonymsBody:
      "Bootsverleih mit Skipper, privater Bootsausflug, private Bootstour oder Boat Tour sind verschiedene Namen für denselben Plan: ein Boot nur für Ihre Gruppe, mit einem Profi am Steuer. Das Gegenteil ist die Miete ohne Skipper (Sie steuern selbst).",
    routeTitle: "Die Route: von Blanes nach Tossa de Mar entlang der Buchten",
    routeIntro:
      "Es gibt keine feste Strecke: Der Skipper entscheidet über Route und Ankerplatz je nach Seegang des Tages. Das ist der übliche Verlauf, wenn das Wetter mitspielt.",
    routeStops: [
      "Hafen von Blanes: Einschiffen und Ablegen mit Ihrem Skipper. Ein Parkplatz direkt am Boot ist als Extra buchbar.",
      "Cala Sant Francesc und Santa Cristina: die ersten Buchten mit klarem Wasser, nur wenige Minuten vom Hafen entfernt.",
      "Lloret de Mar und Fenals: Strände und Steilküste vom Meer aus gesehen, ein beliebtes Gebiet zum Ankern und Baden.",
      "Tossa de Mar und seine Meereshöhlen: der wildeste Abschnitt, mit Blick vom Wasser auf die mittelalterliche Stadtmauer (30-45 Min Fahrt ab Blanes).",
    ],
    routeNote:
      "Wenn es eine Bucht gibt, auf die Sie Lust haben, sagen Sie es dem Skipper beim Einschiffen: Wenn das Meer es zulässt, nimmt er sie in die Route auf.",
    includedTitle: "Was im Preis enthalten ist",
    includedItems: [
      "Professioneller Skipper",
      "Liegeplatz im Hafen von Blanes",
      "Reinigung des Bootes",
      "Haftpflichtversicherung mit Unfallschutz für die Insassen",
      "Mehrwertsteuer",
    ],
    notIncludedTitle: "Was nicht enthalten ist",
    notIncludedItems: [
      "Kraftstoff: wird am Ende nach dem tatsächlichen Verbrauch der Ausfahrt abgerechnet",
      "Optionale Extras: Kühlbox, Schnorchelausrüstung, Stand-up-Paddle-Board oder Parkplatz direkt am Boot",
    ],
    fuelNote:
      "Der Kraftstoff ist nicht im Preis enthalten. Bei der Rückkehr in den Hafen wird das Verbrauchte aufgefüllt und nach dem tatsächlichen Verbrauch Ihrer Ausfahrt bezahlt.",
    boatTitle: "Das Boot: Pacific Craft 625 Open",
    boatIntro:
      "Die Tour findet an Bord unseres größten Bootes statt, einer Pacific Craft 625 Open mit einem Yamaha-Motor mit 115 PS: stabil, schnell und gemacht für einen Tag in der Sonne zwischen den Buchten.",
    boatCta: "Zum Datenblatt der privaten Bootstour",
    specCapacityLabel: "Plätze",
    specEngineLabel: "Motor",
    specLengthLabel: "Länge",
    specDepositLabel: "Kaution",
    pricingTitle: "Preise der privaten Bootstour mit Skipper",
    pricingIntro:
      "Der Preis gilt pro Boot, nicht pro Person: zu sechst sind das ab 45€ pro Kopf für die 2 Stunden. Saison von April bis Oktober, Ausfahrten zwischen 9:00 und 20:00 Uhr.",
    pricingColDuration: "Dauer",
    pricingDurations: ["2 Stunden", "3 Stunden", "4 Stunden"],
    seasonLow: "April bis Juni und September",
    seasonMid: "Juli",
    seasonHigh: "August",
    pricingNote:
      "Kaution von 200€, die nach der Ausfahrt zurückerstattet wird. Der Kraftstoff wird separat nach Verbrauch bezahlt.",
    forWhomTitle: "Für wen diese Bootstour ist",
    forWhomItems: [
      {
        title: "Feiern und Jahrestage",
        text: "Ein Geburtstag, ein Heiratsantrag oder ein Jahrestag mit dem ganzen Boot nur für Sie. Sagen Sie uns bei der Buchung, was Sie feiern, und buchen Sie die Kühlbox als Extra dazu, um alles gekühlt mitzunehmen, worauf Sie Lust haben.",
      },
      {
        title: "Familien mit Kindern",
        text: "Der Skipper kümmert sich um das Boot und Sie sich um Ihre Familie. Rettungswesten und Sicherheitsausrüstung sind an Bord, gebadet wird in ruhigen, flachen Buchten.",
      },
      {
        title: "Freundesgruppen",
        text: "Bis zu 6 Personen mit Musik über Bluetooth, zwei Sonnendecks und Stopps zum Sprung ins Wasser. Der perfekte Tag auf dem Wasser, ohne dass jemand am Steuer nüchtern bleiben muss.",
      },
      {
        title: "Paare",
        text: "Zwei Stunden bei Sonnenuntergang vor der Küste vor Anker, ohne weitere Gäste an Bord. Die private Version einer Bootsfahrt an der Costa Brava.",
      },
    ],
    howToTitle: "So buchen Sie Ihre Bootstour mit Skipper",
    howToIntro: "Von der Anfrage bis zum Bad in der ersten Bucht in fünf Schritten.",
    howToSteps: [
      {
        title: "Tag und Dauer wählen",
        text: "Ausfahrten von 2, 3 oder 4 Stunden, von April bis Oktober, zwischen 9:00 und 20:00 Uhr. Wenn Sie unschlüssig sind: Mit 3 Stunden erreichen Sie in Ruhe die Gegend von Tossa, Badestopp inklusive.",
      },
      {
        title: "Anfrage senden",
        text: "Buchen Sie über die Website oder per WhatsApp. Wir bestätigen Ihnen Verfügbarkeit und Treffpunkt, und bezahlt wird persönlich am Tag der Ausfahrt.",
      },
      {
        title: "Am Hafen von Blanes ankommen",
        text: "Seien Sie etwa 15 Minuten vorher da, mit Personalausweis oder Reisepass. Die Kaution von 200€ wird im Hafen hinterlegt und am Ende zurückerstattet.",
      },
      {
        title: "Fahren, ankern und baden",
        text: "Der Skipper passt die Route dem Meer des Tages an: Buchten, Höhlen und ein Stopp vor Anker zum Schwimmen dort, wo das Wasser am schönsten ist.",
      },
      {
        title: "Zurück in den Hafen",
        text: "Bei der Rückkehr wird der Kraftstoff nach dem tatsächlichen Verbrauch bezahlt und Sie bekommen die Kaution zurück. Bleibt nur noch, das Datum für das nächste Mal auszusuchen.",
      },
    ],
    vsTitle: "Mit Skipper oder selbst steuern?",
    vsIntro:
      "Beide Möglichkeiten gibt es in unserer Flotte. Der Unterschied liegt darin, wer das Boot führt: Bei der privaten Bootstour fährt unser Skipper und niemand braucht einen Bootsführerschein, bei der Miete ohne Skipper sind Sie der Skipper.",
    vsCaptainedTitle: "Mit Skipper: diese Bootstour",
    vsCaptainedText:
      "Für alle, die komplett abschalten wollen, etwas zu feiern haben oder keinen Bootsführerschein besitzen und trotzdem ohne Leistungsgrenze bis zu den Höhlen von Tossa fahren möchten.",
    vsSelfDriveTitle: "Ohne Skipper: Sie steuern selbst",
    vsSelfDriveText:
      "Mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder einem höheren Schein können Sie unsere Motorboote mit 80-115 PS mieten und Ihre eigene Route festlegen.",
    vsLinkLicensed: "Boote ohne Skipper (mit Bootsführerschein)",
    vsLinkFree: "Was der Titulín ist",
    faq: [
      {
        q: "Brauche ich einen Bootsführerschein oder Erfahrung für diese Bootstour?",
        a: "Nein. Der professionelle Skipper ist inklusive und übernimmt das Steuern des Bootes, die Route und das Ankern. Sie müssen nur an Bord kommen und genießen.",
      },
      {
        q: "Wie viele Personen dürfen mitfahren?",
        a: "Bis zu 6 Personen, und der Skipper belegt keinen Ihrer Plätze. Die Grenze ist verbindlich: Die Versicherungspolice führt die Insassen des Bootes namentlich auf und wir dürfen niemanden zusätzlich mitnehmen.",
      },
      {
        q: "Was ist im Preis enthalten?",
        a: "Professioneller Skipper, Liegeplatz, Reinigung, Mehrwertsteuer und Haftpflichtversicherung mit Unfallschutz für die Insassen. Der Kraftstoff ist nicht enthalten: Er wird am Ende nach dem tatsächlichen Verbrauch der Ausfahrt abgerechnet.",
      },
      {
        q: "Was kostet die private Bootstour?",
        a: "Ab 265€ für 2 Stunden von April bis Juni und im September, 285€ im Juli und 310€ im August. Es gibt auch Ausfahrten von 3 Stunden (ab 350€) und 4 Stunden (ab 420€). Der Preis gilt pro Boot, für bis zu 6 Personen.",
      },
      {
        q: "Welche Route fahren wir und wer entscheidet sie?",
        a: "Die übliche Route führt an den Buchten zwischen Blanes und Tossa de Mar entlang: Cala Sant Francesc, Santa Cristina, Fenals, Lloret und die Höhlen in der Gegend von Tossa. Der Skipper wählt Strecke und Ankerplatz je nach Wind und Seegang und kann die Bucht einbauen, um die Sie ihn bitten, wenn die Bedingungen es zulassen.",
      },
      {
        q: "Können wir baden und schnorcheln?",
        a: "Ja. Die Tour beinhaltet einen Stopp vor Anker in einer Bucht zum Schwimmen. Wenn Sie schnorcheln oder Stand-up-Paddle fahren möchten, buchen Sie das bei der Reservierung als Extra dazu.",
      },
      {
        q: "Was passiert bei schlechtem Wetter?",
        a: "Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählen Sie zwischen einem neuen Termin ohne Kosten, einem Gutschein über den gezahlten Betrag mit 12 Monaten Gültigkeit oder der vollständigen Rückerstattung in Geld. Mit der gebuchten Schlechtwetter-Garantie können Sie außerdem selbst stornieren und erhalten alles zurück, wenn die AEMET-Vorhersage vom Vortag eine Küstenwarnung oder Wind ab 15 Knoten meldet.",
      },
      {
        q: "Worin unterscheidet sie sich von einer Bootsmiete ohne Skipper?",
        a: "Bei der Miete ohne Skipper steuern Sie selbst, und dafür brauchen Sie mindestens die Licencia de Navegación. Bei der privaten Tour führt unser Skipper das Boot: Niemand in der Gruppe braucht einen Schein und alle fahren als Passagiere mit. Das ist die Option, um komplett abzuschalten, oder für Gruppen ohne Bootsführerschein.",
      },
    ],
    linksTitle: "Weiter entdecken",
    linksBlanes: "Bootsverleih in Blanes",
    linksTossa: "Bootsverleih in Tossa de Mar",
    linksPricing: "Alle Preise der Flotte",
    linksGarantias: "Schlechtwetter-Garantie und reduzierte Kaution",
    linksBlogTossa: "Die Route Blanes-Tossa mit dem Boot, Schritt für Schritt",
    crossLinkLabel: "Private Bootstour mit Skipper",
    ctaTitle: "Buchen Sie Ihre private Bootstour mit Skipper",
    ctaDescription:
      "Sagen Sie uns, an welchem Tag Sie rausfahren möchten und wie viele Sie sind. Wir bestätigen die Verfügbarkeit sofort und bezahlt wird persönlich, ohne Online-Zahlung.",
    ctaButton: "Per WhatsApp buchen",
  },
  shopPage: {
    gate: {
      title: 'Shop im Vorabzugang',
      subtitle: 'Wir bereiten den Launch vor. Gib das Passwort ein, um einen Blick zu werfen.',
      placeholder: 'Passwort',
      button: 'Eintreten',
      error: 'Falsches Passwort',
    },
    seoTitle: "Shop: Costa Brava Culture T-Shirts und Tote Bags | Costa Brava Rent a Boat",
    seoDescription:
      "T-Shirts und Tote Bags der Costa Brava Culture Kollektion, entworfen mit Laura Cabanas (Lloret de Mar). Limitierte Auflage, sichere Zahlung und kostenlose Abholung im Hafen von Blanes oder Versand auf das spanische Festland.",
    navLabel: "Shop",
    hero: {
      collabBadge: "Kollaboration mit Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Eine Capsule Collection, entworfen mit Laura Cabanas, Modedesignerin aus Lloret de Mar: Oversize-Shirt in zwei Farben und Tote Bag, mit der Illustration unseres Bootes vor der Küste.",
      limitedNote: "Limitierte Auflage: weg ist weg.",
      credit: "Illustration von Laura Cabanas. Fotografiert im Hafen von Blanes.",
      meta: "3 Teile",
      cta: "Zu den Teilen",
    },
    products: {
      tee: {
        name: "Costa Brava Culture T-Shirt",
        description:
          "Oversize-Shirt aus Baumwolle mit den Logos von Costa Brava Rent a Boat und Laura Cabanas auf der Brust und der grossen Illustration auf dem Ruecken.",
      },
      tote: {
        name: "Costa Brava Culture Tote Bag",
        description:
          "Stofftasche in Royalblau mit der Costa Brava Culture Illustration in Weiss. Fuer den Strand, den Einkauf oder den Bootstag.",
      },
    },
    colors: {
      butter: "Buttergelb",
      navy: "Marineblau",
      royal: "Royalblau",
    },
    colorLabel: "Farbe",
    sizeLabel: "Groesse",
    viewBack: "Rueckseite ansehen",
    viewFront: "Vorderseite ansehen",
    viewEditorial: "Auf der Straße",
    addToCart: "In den Warenkorb",
    outOfStock: "Ausverkauft",
    lowStock: "Letzte Stuecke",
    unitsLeft: "Nur noch {n}",
    alsoIn: "Auch in {color}",
    selectSizeFirst: "Wähle deine Größe, um fortzufahren",
    fitNote: "Unisex Oversize-Schnitt. Wer es enger mag, bestellt eine Größe kleiner.",
    trust: {
      pickup: "Kostenlose Abholung im Hafen von Blanes",
      shipping: "Lieferung aufs spanische Festland in 3 bis 7 Tagen",
      payment: "Sichere Zahlung per Karte, Apple Pay oder Google Pay",
    },
    pack: {
      title: "Nimm beide",
      text: "T-Shirt und Tote Bag in einer Bestellung: Das Set ziehen wir beim Bezahlen ab und die Lieferung nach Hause geht auf uns.",
      saving: "Du sparst",
      instead: "statt",
      cta: "T-Shirt wählen",
    },
    boatCta: {
      title: "Das Boot passt nicht in die Tasche",
      text: "Die Illustration stammt von einem unserer Boote im Hafen von Blanes, wo wir Motorboote stundenweise vermieten und mit Skipper hinausfahren.",
      cta: "Boote und Preise ansehen",
    },
    cart: {
      title: "Dein Warenkorb",
      empty: "Dein Warenkorb ist leer. Lege ein Shirt oder eine Tote Bag hinein, um zu starten.",
      quantity: "Menge",
      remove: "Entfernen",
      subtotal: "Zwischensumme",
      added: "In den Warenkorb gelegt",
      discount: "Set T-Shirt + Tote",
      freeShippingReached: "Kostenlose Lieferung nach Hause inklusive",
      toFreeShipping: "Dir fehlen noch {importe} bis zur kostenlosen Lieferung",
      shippingNote: "Kostenlose Abholung im Hafen von Blanes oder Versand auf das spanische Festland (4,95 EUR). Du waehlst beim Bezahlen.",
      checkout: "Zur Kasse",
      checkoutLoading: "Zahlung wird vorbereitet...",
      securePayment: "Sichere Zahlung mit Karte, Apple Pay oder Google Pay",
      itemUnavailable: "Einige Artikel in deinem Warenkorb sind ausverkauft und markiert. Entferne sie, um fortzufahren.",
      genericError: "Die Zahlung konnte nicht gestartet werden. Versuche es in ein paar Sekunden erneut.",
      legalNote: "Mit der Zahlung akzeptierst du die {enlace}.",
      legalNoteLink: "Verkaufsbedingungen des Shops",
    },
    delivery: {
      title: "Lieferung",
      pickupTitle: "Abholung im Hafen von Blanes",
      pickupText:
        "Kostenlos. Wir melden uns, um die Abholung zu vereinbaren; wenn du eine Bootstour gebucht hast, uebergeben wir dir die Bestellung am selben Tag im Hafen.",
      pickupLauraTitle: 'Abholung bei Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Kostenlos. Hol deine Bestellung im Laura-Cabanas-Store in Carrer del Carme 5, Lloret de Mar ab. Oeffnungszeiten und Adresse bestaetigen wir bei der Bestellung.',
      shippingTitle: "Lieferung nach Hause",
      shippingText: "Versand auf das spanische Festland fuer 4,95 EUR. Lieferung in 3 bis 7 Werktagen.",
    },
    designer: {
      title: "Ueber Laura Cabanas",
      text:
        "Laura Cabanas ist Modedesignerin aus Lloret de Mar. Diese Capsule entstand aus einem gemeinsamen Sommer an der Costa Brava: ihr Strich und unsere Boote, in Stuecken, die das Mittelmeer tragbar machen.",
      cta: "lauracabanas.com besuchen",
    },
    success: {
      title: "Bestellung bestaetigt",
      text: "Danke fuer deinen Einkauf. Wir haben dir den Zahlungsbeleg per E-Mail geschickt und melden uns wegen der Lieferung.",
      pending: "Deine Zahlung wird bestaetigt...",
      cta: "Weiter einkaufen",
      orderLabel: "Bestellung",
      total: "Bezahlt insgesamt",
      discount: "Set-Rabatt",
    },
    cancelled: {
      title: "Zahlung abgebrochen",
      text: "Es wurde nichts abgebucht. Dein Warenkorb bleibt gespeichert, falls du die Bestellung abschliessen moechtest.",
    },
    faqTitle: "Haeufige Fragen",
    faq: [
      {
        q: "Wie funktioniert die Abholung im Hafen von Blanes?",
        a: "Waehle beim Bezahlen die Abholoption (kostenlos). Wir melden uns, um einen Zeitpunkt zu vereinbaren; wenn du eine Bootsbuchung hast, uebergeben wir dir die Bestellung am Tag deiner Tour direkt im Hafen.",
      },
      {
        q: "Versendet ihr auch ausserhalb Spaniens?",
        a: "Derzeit versenden wir nur auf das spanische Festland (4,95 EUR, Lieferung in 3 bis 7 Werktagen). Wenn du in der Gegend Urlaub machst, ist die Abholung im Hafen von Blanes kostenlos.",
      },
      {
        q: "Wie faellt das T-Shirt aus?",
        a: "Es ist ein Unisex-Oversize-Schnitt. Wenn du es lieber enger magst, empfehlen wir eine Groesse kleiner als gewohnt.",
      },
      {
        q: "Wer steckt hinter dem Design?",
        a: "Die Costa Brava Culture Kollektion wurde mit Laura Cabanas entworfen, Modedesignerin aus Lloret de Mar, in Kollaboration mit Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'Mit Skipper',
      licensed: 'Mit Führerschein',
      noLicense: 'Ohne Führerschein',
    },
    pages: {
      barcelona: {
        title: 'Boote für Ihren Ausflug ab Barcelona',
        description: '1 Stunde mit dem Auto oder der R1: Der Hafen Blanes ist die nächste Option für eine Bootsmiete an der Costa Brava, mit Booten für die Licencia de Navegación oder einer privaten Tour mit Skipper.',
      },
      lloret: {
        title: 'Beliebte Boote für Ihre Route nach Lloret de Mar',
        description: 'Die meistgemieteten Boote für die Route nach Lloret: Mit der Licencia de Navegación erreichen Sie den Strand von Lloret und mehr, mit Skipper brauchen Sie keinen Schein. Bis zu 7 Personen je nach Boot.',
      },
      blanes: {
        title: 'Beliebte Boote im Hafen von Blanes',
        description: 'Die gesamte Flotte startet im selben Hafen Blanes: Boote für 6-7 Personen mit der Licencia de Navegación und die private Tour mit Skipper. Das sind die meistgebuchten.',
      },
      malgrat: {
        title: 'Beliebte Boote zur Miete ab Hafen von Blanes',
        description: "10 Minuten von Malgrat de Mar. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      santaSusanna: {
        title: 'Beliebte Boote zur Miete ab Hafen von Blanes',
        description: "15 Minuten von Santa Susanna. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      calella: {
        title: 'Beliebte Boote zur Miete ab Hafen von Blanes',
        description: "20 Minuten von Calella. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      pineda: {
        title: 'Beliebte Boote zum Mieten ab dem Hafen von Blanes',
        description: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      palafolls: {
        title: 'Beliebte Boote zum Mieten ab dem Hafen von Blanes',
        description: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      tordera: {
        title: 'Beliebte Boote zum Mieten ab dem Hafen von Blanes',
        description: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit diesen Booten kommen Sie nach Lloret und Tossa de Mar.",
      },
      tossa: {
        title: 'Boote für Ihre Route nach Tossa de Mar',
        description: "Diese Boote erreichen Tossa de Mar: mit der Licencia de Navegación, die Sie an 1 Tag ohne Prüfung erwerben, oder mit unserer privaten Tour mit Skipper, für die Sie keinen Schein brauchen.",
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Costa Brava',
    destLloret: 'Lloret de Mar - 25 Min.',
    destTossa: 'Tossa de Mar - 45 Min.',
    destBlanesCoves: 'Buchten von Blanes',
    whyRentImgAlt: 'Freunde genießen einen Tag auf dem Boot mit Schnorcheln an der Costa Brava',
    coastBreakImgAlt: 'Boot vor Anker in einer Bucht mit kristallklarem Wasser an der Costa Brava',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Brauche ich einen Führerschein, um in Blanes ein Boot zu mieten?',
          answer: "Ja. Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für jedes gemietete Motorboot einen Schein. Die Licencia de Navegación, das Titulín, genügt: an 1 Tag erhältlich, ohne Prüfung. Ohne Schein buchen Sie die private Tour mit Skipper: Er fährt, Sie genießen.",
        },
        {
          question: 'Wie viel kostet es, im Hafen von Blanes ein Boot zu mieten?',
          answer: 'Die Boote für die Licencia de Navegación gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} € in der Nebensaison (April-Juni, September-Oktober), die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). MwSt., Liegeplatz, Reinigung und Versicherung inklusive; Treibstoff wird separat bezahlt.',
        },
        {
          question: 'Wohin kann ich mit dem Boot von Blanes aus fahren?',
          answer: 'Vom Hafen Blanes aus können Sie Cala Brava (15 Min.), Cala Sant Francesc (20 Min.), Lloret de Mar (30 Min.) und Tossa de Mar (45 Min.) besuchen. Boote mit Führerschein haben eine größere Reichweite für entferntere Ziele.',
        },
        {
          question: 'Gibt es Parkplätze in der Nähe des Hafens von Blanes?',
          answer: 'Ja. Es gibt kostenlose Parkplätze direkt am Hafen von Blanes. Im Hafengebiet finden Sie auch Restaurants, Schiffsausrüster und eine Tankstelle.',
        },
        {
          question: 'Wann ist die beste Zeit, um in Blanes ein Boot zu mieten?',
          answer: 'Die Saison läuft von April bis Oktober. Juni und September bieten die besten Preise und weniger Andrang. August ist Hochsaison mit den besten Meeresbedingungen, aber höheren Preisen.',
        },
        {
          question: 'Kann man in Blanes am selben Tag ein Boot mieten?',
          answer: 'Ja, wir nehmen kurzfristige Buchungen an, sofern verfügbar. Kontaktieren Sie uns per WhatsApp unter +34 611 500 372, um die Verfügbarkeit am selben Tag zu prüfen.',
        },
        {
          question: 'Ist es sicher, ab Blanes zu fahren, wenn es mein erstes Mal ist?',
          answer: 'Ja. Bei der privaten Tour mit Skipper ist ein Profi an Bord. Wenn Sie selbst fahren, dann mit der Licencia de Navegación, und vor dem Ablegen erklären wir Ihnen Boot, Ankern und Sicherheitsausrüstung. Alle Boote haben Rettungswesten und Notfallausrüstung an Bord.',
        },
        {
          question: 'Wie komme ich zum Hafen Blanes?',
          answer: 'Der Hafen Blanes liegt 60 km von Barcelona (1h mit dem Auto über A-2/C-32/AP-7, Ausfahrt 9 Richtung Blanes), 35 km von Girona (40 Min über AP-7 Ausfahrt 9) und 100 km von der französischen Grenze entfernt. Mit dem Zug R1-Linie der Rodalies ab Barcelona-Sants (1h 30 Min bis Bahnhof Blanes, dann 10 Min mit Bus L2 oder Taxi zum Hafen). Nächster Flughafen: Girona-Costa Brava (35 km, 30 Min).',
        },
        {
          question: 'Gibt es Geschäfte oder Restaurants am Hafen Blanes?',
          answer: 'Ja. Das Hafenareal von Blanes hat mehrere Restaurants mit Terrasse zum Meer (Spezialität Reisgerichte und frischer Fisch), einen kleinen Supermarkt, ein Bootszubehör-Geschäft, eine Tankstelle, öffentliche Toiletten und Duschen. Der Strand von Blanes-Stadt liegt direkt neben dem Hafen. Nach dem Bootsausflug können Sie im Hafen essen oder in die Altstadt von Blanes hochlaufen (10 Min zu Fuß).',
        },
      ],
      hero: {
        title: 'Bootsverleih in Blanes',
        subtitle: "Bootsverleih direkt im Hafen Blanes. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper: Boote für 6-7 Personen und private Tour für bis zu 6. Kostenloses Parken 100 m vom Liegeplatz. Von hier fahren Sie nach Sa Palomera (5 Min.), Cala Sant Francesc (8 Min.), Cala Treumal (15 Min.), Lloret de Mar (15-25 Min.) und Tossa de Mar (30-45 Min.).",
        badgePort: 'Hafen Blanes',
        badgeCapacity: 'Bis zu 7 Personen',
        badgeDuration: '2-8 Std. Dauer',
        imageAlt: 'Türkisfarbene Bucht in der Nähe des Hafens von Blanes, Ausgangspunkt unserer Flotte',
      },
      sections: {
        whyBlanesTitle: 'Warum Blanes für Ihren Bootsverleih wählen?',
        strategicLocation: 'Strategische Lage',
        strategicLocationDesc: 'Blanes ist das südliche Tor zur Costa Brava mit direktem Zugang zu den spektakulärsten Buchten. Vom Hafen von Blanes aus können Sie nördlich nach Lloret de Mar oder südlich entlang der Küste bis Malgrat de Mar fahren.',
        safePorts: 'Sicherer und Vollständiger Hafen',
        safePortsDesc: 'Der Hafen von Blanes bietet alle Annehmlichkeiten: Parkplätze, Restaurants, Nautik-Geschäfte, Treibstoff und Dienstleistungen. Ein perfekter Ausgangspunkt für Ihr maritimes Abenteuer.',
        accessibleCoves: 'Erreichbare Buchten',
        accessibleCovesDesc: 'Von Blanes aus haben Sie einfachen Zugang zu Cala Brava, Cala Sant Francesc, den Stränden von Lloret und vielen unberührten Buchten. Kurze Entfernungen, mehr Zeit zum Genießen.',
        allLevels: 'Für Alle Erfahrungsstufen',
        allLevelsDesc: 'Ob es Ihr erstes Mal ist oder Sie ein erfahrener Segler sind, Blanes bietet ruhiges Wasser für Anfänger und aufregende Routen für Abenteurer.',
        destinationsTitle: 'Hauptziele ab Blanes',
        calaBrava: 'Cala Brava',
        calaBravaTime: '15 Minuten Fahrt',
        calaBravaDesc: 'Unberührte Bucht mit kristallklarem Wasser. Perfekt zum Schnorcheln und Entspannen.',
        lloretDeMar: 'Lloret de Mar',
        lloretTime: '25 Minuten Fahrt',
        lloretDesc: 'Lebhafte Strände mit Strandbars und Wassersportaktivitäten.',
        calaSantFrancesc: 'Cala Sant Francesc',
        calaSantFrancescTime: '10 Minuten Fahrt',
        calaSantFrancescDesc: 'Geschützte Bucht, ideal für Familien mit kleinen Kindern.',
        servicesTitle: 'Services im Hafen von Blanes',
        portAmenities: 'Hafen-Annehmlichkeiten',
        freeParking: 'Kostenlose Parkplätze verfügbar',
        fuelStation: 'Marine-Tankstelle',
        restaurants: 'Restaurants und Cafés',
        nauticalShops: 'Nautik-Geschäfte',
        howToGet: 'Anreise',
        fromBarcelona: 'Von Barcelona: AP-7 Richtung Girona, Ausfahrt Blanes (60 Min.)',
        fromGirona: 'Von Girona: N-II Richtung Blanes (45 Min.)',
        fromFrance: 'Von Frankreich: AP-7 Richtung Barcelona, Ausfahrt Blanes',
        publicTransport: 'Öffentliche Verkehrsmittel: RENFE-Zug Linie R1 bis Blanes',
        ctaTitle: 'Bereit, von Blanes aus zu erkunden?',
        ctaDescription: 'Buchen Sie Ihr Boot und entdecken Sie die schönsten Buchten der Costa Brava',
        ctaButton: 'Ab Blanes buchen',
        mapTitle: 'Standort - Hafen von Blanes',
        fleetTitle: 'Unsere Flotte im Hafen von Blanes',
        fleetIntro: 'Unsere Flotte liegt im Hafen Blanes, bereit von April bis Oktober. Seit dem 1. Oktober 2026 wird nur mit Schein vermietet: 3 Boote mit Führerscheinpflicht (Mingolla Brava 19, Trimarchi 57S und Pacific Craft 625, für 6-7 Personen), die Sie mit der Licencia de Navegación fahren, und eine private Tour mit Skipper für alle, die nicht selbst steuern möchten. Alle Boote werden täglich geprüft und sind haftpflichtversichert.',
        fleetNoLicense: 'Ohne Führerschein',
        fleetLicense: 'Mit Führerschein',
        fleetFrom: 'Ab',
        fleetViewDetails: 'Details ansehen',
        guideTitle: 'Kompletter Leitfaden: Boot Mieten in Blanes',
        guideRequirementsTitle: 'Voraussetzungen für die Bootsmiete',
        guideRequirementsText: "Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für ein gemietetes Motorboot einen Bootsführerschein. Die Licencia de Navegación genügt (das Titulín: an 1 Tag erhältlich, ohne Prüfung); PNB, PER oder europäische Äquivalente gelten ebenfalls. Außerdem müssen Sie über 18 sein und einen Ausweis oder Reisepass vorlegen. Vor dem Ablegen erklären wir Ihnen Boot, Ankern und Sicherheitsausrüstung. Ohne Schein ist die private Tour mit Skipper die Lösung, dafür brauchen Sie keinen.",
        guideSeasonTitle: 'Saison und Oeffnungszeiten',
        guideSeasonText: 'Die Bootssaison in Blanes laeuft von April bis Oktober. Wir bieten drei Zeitfenster an: Vormittag (9:00-13:00), Nachmittag (14:00-18:00) und ganzer Tag (9:00-18:00). Juni und September sind ideal zum Segeln: angenehme Temperaturen, ruhige See und weniger Andrang.',
        guideIncludedTitle: 'Was ist inbegriffen',
        guideIncludedText: 'Die Miete umfasst MwSt., Liegeplatz, Reinigung, Haftpflichtversicherung, zugelassene Sicherheitsausrüstung (Rettungswesten, Feuerlöscher, Signalfackeln) und eine Badeleiter. Treibstoff ist bei keinem Boot inklusive: Er wird separat nach tatsächlichem Verbrauch bezahlt.',
        guideBookingTitle: 'So buchen Sie',
        guideBookingText: 'Du kannst über unsere Website buchen (wir bestätigen per WhatsApp innerhalb von 2 Stunden), per WhatsApp unter +34 611 500 372 oder direkt im Hafen von Blanes bei Verfügbarkeit.',
        pricingTitle: 'Preise fuer Bootsverleih in Blanes 2026',
        pricingIntro: 'Unsere Preise variieren je nach Saison und Mietdauer. Alle Preise verstehen sich inklusive MwSt., Liegeplatz und Reinigung.',
        pricingSeasons: 'Nebensaison: April-Juni und September-Oktober. Zwischensaison: Juli. Hochsaison: August. Am Wochenende gilt ein Zuschlag von 15%.',
        pricingBoatCol: 'Boot',
        pricingCapacityCol: 'Kapazitaet',
        pricingLowCol: 'Nebensaison (2h)',
        pricingHighCol: 'Hochsaison (2h)',
        pricingFuelNote: '* Treibstoff ist bei keinem Boot inklusive und wird separat bezahlt.',
        pricingFullDetails: 'Alle Tarife und Zeiten anzeigen',
        experiencesTitle: 'Beliebte Erlebnisse ab Blanes',
        expSnorkelTitle: 'Schnorcheln in Cala Brava',
        expSnorkelDesc: 'Fahren Sie 15 Minuten zur Cala Brava und entdecken Sie ihre Unterwasserwelt. Kristallklares Wasser mit bis zu 15 Metern Sicht. Schnorchelausruestung fuer nur 7,50 €.',
        expSunsetTitle: 'Sonnenuntergangsfahrt',
        expSunsetDesc: 'Buchen Sie den letzten Nachmittagsslot und geniessen Sie den Sonnenuntergang ueber dem Meer. Das goldene Licht auf den Klippen der Costa Brava ist unvergesslich.',
        expTossaTitle: 'Tagesausflug nach Tossa de Mar',
        expTossaDesc: 'Mit dem Titulín oder mit Skipper fahren Sie 30-45 Min. nach Norden zur Vila Vella von Tossa de Mar, vorbei an versteckten Buchten und spektakulären Klippen. Ankern Sie vor den mittelalterlichen Mauern und baden Sie im türkisfarbenen Wasser.',
        expFishingTitle: 'Sportfischen',
        expFishingDesc: 'Die Gewaesser vor Blanes sind reich an Goldbrassen, Wolfsbarsch und Geissbrassen. Ankern Sie ueber den Felsgruenden zwischen Blanes und Lloret fuer einen Tag Angeln.',
        nearbyTownsTitle: 'Orte in der Nähe des Hafens von Blanes',
        nearbyTownsIntro: 'Touristen, die an der Küste des Maresme untergebracht sind, erreichen den Hafen von Blanes bequem:',
        nearbyTownsMalgratTime: '10 Min.',
        nearbyTownsSantaSusannaTime: '15 Min.',
        nearbyTownsCalellaTime: '20 Min. mit dem Auto',
        nearbyTownsConjunction: 'und',
        nearbyTownsTransport: 'Auch mit dem Zug RENFE Linie R1 erreichbar.',
        crossLinksTitle: 'Entdecken Sie unsere Dienstleistungen ab Blanes',
        crossLinkCostaBrava: 'Die gesamte Costa Brava mit dem Boot erkunden',
        crossLinkLicenseFree: 'Ohne Führerschein: was sich ab 1. Oktober ändert',
        crossLinkLicensed: 'Boote mit Führerschein in Blanes',
        crossLinkPricing: 'Preise und Tarife nach Saison',
        crossLinkLloret: 'Bootsausflug nach Lloret de Mar',
        crossLinkTossa: 'Fahrt nach Tossa de Mar',
        mapIframeTitle: 'Standortkarte - Hafen von Blanes',
      },
      schema: {
        name: 'Bootsverleih in Blanes, Costa Brava',
        description: 'Bootsverleih in Blanes mit Licencia de Navegación oder mit Skipper. Hafen Blanes, Costa Brava. Boote für bis zu 7 Personen.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Brauche ich einen Führerschein oder Erfahrung, um mit dem Boot nach Lloret zu fahren?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Mit dem Titulín fahren Sie selbst in etwa 15-25 Minuten zum Strand von Lloret; bei der privaten Tour mit Skipper brauchen Sie weder Schein noch Erfahrung.",
        },
        {
          question: 'Wie weit komme ich mit dem Boot von Blanes Richtung Lloret?',
          answer: 'Mit der Licencia de Navegación erreichen Sie die ganze Küste von Lloret: die 7 Buchten zwischen Blanes und dem Strand von Fenals, den Stadtstrand von Lloret, Cala Banys und Cala Canyelles, und Sie können bis Tossa de Mar weiterfahren. Bis zum 30. September 2026 mussten führerscheinfreie Boote in Fenals umkehren; diese Option gibt es nicht mehr.',
        },
        {
          question: 'Was kostet ein Mietboot für die Fahrt nach Lloret?',
          answer: 'Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} € (Nebensaison), die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.',
        },
        {
          question: 'Kann ich über Lloret bis nach Tossa de Mar fahren?',
          answer: 'Ja. Tossa liegt etwa 4-5 Meilen nördlich von Fenals. Von Blanes sind Sie in 30-45 Minuten dort, mit einem Boot für die Licencia de Navegación (LN) oder, ohne Schein, mit der privaten Tour mit Skipper.',
        },
        {
          question: 'Was passiert bei schlechtem Wetter?',
          answer: 'Wenn die Vorhersage >20 Knoten anhaltenden Wind oder eine Warnung wegen Wellen >1,5 m anzeigt, fahren wir nicht raus und Sie wählen: neuer Termin ohne Kosten, ein 12 Monate gültiger Gutschein oder die volle Erstattung. Die Strecke Blanes–Fenals ist durch die Küste selbst vor der Tramuntana geschützt und damit auch bei Nordwind eine der sichersten für Einsteiger.',
        },
        {
          question: 'Wie komme ich von Lloret de Mar zum Hafen von Blanes?',
          answer: 'Mit dem Auto sind es 10 Minuten über die GI-682 (kostenloser Parkplatz 100 m vom Hafen). Mit dem Bus dauert die Linie Lloret-Blanes etwa 20 Minuten. Ein Taxi kostet etwa 15-18 €. In Lloret selbst gibt es keine Vermietstation: Alle Abfahrten erfolgen vom Hafen von Blanes.',
        },
        {
          question: 'Welche Buchten sehe ich auf der Bootsroute nach Lloret?',
          answer: 'Ab dem Hafen Blanes kommen Sie an Cala Sant Francesc, Sa Forcanera, dem Strand Santa Cristina, Cala Treumal und Cala Sa Boadella vorbei, bevor Sie den Strand von Fenals erreichen. Es sind die meistfotografierten Buchten der südlichen Costa Brava, und hinter Fenals geht die Route weiter bis zum Stadtstrand von Lloret.',
        },
      ],
      hero: {
        title: 'Bootsverleih Lloret de Mar: Route ab Blanes mit Schein oder Skipper',
        subtitle: "Vom Hafen Blanes bis zum Strand von Lloret, mit sieben unberührten Buchten der Costa Brava unterwegs. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
        badgeFrom: 'Ab Hafen Blanes',
        badgeTime: '15-25 Min. Fahrt',
        badgeCapacity: 'Bis zu 7 Personen pro Boot',
      },
      sections: {
        whyLloretTitle: 'Warum Lloret de Mar mit dem Boot besuchen?',
        uniquePerspective: 'Einzigartige Perspektive',
        uniquePerspectiveDesc: 'Lloret de Mar vom Meer aus zu sehen, bietet Ihnen eine völlig neue Perspektive. Bewundern Sie die markanten Klippen, versteckten Buchten und die berühmte Skulptur "La Mujer Marinera" vom Wasser aus.',
        spectacularBeaches: 'Spektakuläre Strände',
        spectacularBeachesDesc: 'Lloret besitzt einige der besten Strände der Costa Brava: Playa de Lloret, Cala Boadella, Santa Cristina und Cala Treumal. Jeder mit seinem besonderen Charme.',
        vibrantAtmosphere: 'Lebhafte Atmosphäre',
        vibrantAtmosphereDesc: 'Lloret de Mar ist berühmt für seine lebhafte Atmosphäre, Strandbars, Restaurants mit Meerblick und ein breites Unterhaltungsangebot. Perfekt für verschiedene Besuchertypen.',
        easyAccess: 'Einfache Erreichbarkeit per Boot',
        easyAccessDesc: 'Nur 25 Minuten Fahrt von Blanes nach Lloret. Sie können in der Nähe der Hauptstrände ankern oder die abgelegeneren Buchten erkunden, bevor Sie das Zentrum erreichen.',
        beachesTitle: 'Wichtigste Strände und Buchten von Lloret de Mar',
        playaLloret: 'Playa de Lloret',
        playaLloretSub: 'Hauptstrand - 1,5 km',
        playaLloretDesc: 'Der Hauptstrand von Lloret mit allen Services, Restaurants und lebhafter Atmosphäre.',
        calaBoadella: 'Cala Boadella',
        calaBoadellaSub: 'FKK-Bucht',
        calaBoadellaDesc: 'Ruhige FKK-Bucht südlich von Lloret, ideal für alle, die Ruhe suchen.',
        santaCristina: 'Santa Cristina',
        santaCristinaSub: 'Familienstrand',
        santaCristinaDesc: 'Schöner Familienstrand mit Kapellen und herrlicher Aussicht. Weniger überlaufen als der Hauptstrand.',
        whatToDoTitle: 'Aktivitäten in Lloret de Mar',
        entertainment: 'Unterhaltung und Freizeit',
        nightlife: 'Diskotheken und Nachtleben',
        restaurantsSea: 'Restaurants am Meer',
        waterSports: 'Wassersport',
        santaClotildeMirador: 'Aussichtspunkt Santa Clotilde',
        pointsOfInterest: 'Sehenswürdigkeiten',
        mujerMarinera: 'Skulptur "La Mujer Marinera"',
        castilloSantJoan: 'Burg Sant Joan',
        jardinesSantaClotilde: 'Gärten von Santa Clotilde',
        sportsMarina: 'Sporthafen',
        navigationTipsTitle: 'Navigations-Tipps für Lloret',
        recommendedRoute: 'Empfohlene Route',
        recommendedRouteDesc: 'Vom Hafen von Blanes steuern Sie nordwärts entlang der Küste. Sie passieren Cala Sant Francesc und S\'Abanell, bevor Sie Lloret erreichen. Behalten Sie stets die Küste im Blick.',
        bestTimes: 'Beste Zeiten',
        bestTimesDesc: 'Morgens (9:00-12:00 Uhr), um Menschenmassen zu vermeiden. Nachmittags (16:00-19:00 Uhr), um die lebhaftere Atmosphäre zu genießen. Meiden Sie Wochenenden in der Hochsaison, wenn Sie Ruhe suchen.',
        whereToAnchor: 'Wo Ankern',
        whereToAnchorDesc: 'Playa de Lloret: ausgewiesene Zone für Freizeitboote (markiert). Cala Boadella: freies Ankern unter Rücksichtnahme auf Badegäste. Santa Cristina: Ankern im südlichen Strandbereich.',
        safety: 'Sicherheit',
        safetyDesc: 'In Lloret kann es mehr Schiffsverkehr geben. Halten Sie Sicherheitsabstand zu anderen Booten. Respektieren Sie die Badezonen und Markierungsbojen.',
        ctaTitle: 'Bereit für Ihren Ausflug nach Lloret de Mar?',
        ctaDescription: 'Buchen Sie Ihr Boot ab dem Hafen von Blanes und entdecken Sie die besten Strände von Lloret de Mar in völliger Freiheit und Komfort.',
        ctaButton: 'Ausflug nach Lloret buchen',
        crossLinkingText: 'Wir bieten auch Service für Touristen, die in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> und <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a> untergebracht sind. Von diesen Küstenorten am Maresme erreicht man den Hafen von Blanes in 10-20 Minuten mit dem Auto.',
        relatedTitle: 'Verwandte Dienstleistungen und Reiseziele',
        relatedLicenseFree: 'Ohne Führerschein: was sich ab 1. Oktober ändert',
        relatedPricing: 'Preise nach Saison ansehen',
        relatedTossa: 'Route fortsetzen bis Tossa de Mar',
        relatedCostaBrava: 'Bootsvermietung an der Costa Brava',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Kann ich mit dem Boot von Blanes nach Tossa de Mar fahren?',
          answer: "Ja. Mit der Licencia de Navegación (LN), dem an 1 Tag ohne Prüfung erhältlichen Titulín, fahren Sie eines unserer Boote in 30-45 Minuten nach Tossa. Ohne Schein buchen Sie die private Tour mit Skipper. Seit dem 1. Oktober 2026 werden keine führerscheinfreien Boote mehr vermietet.",
        },
        {
          question: 'Wie lange dauert die Fahrt mit dem Boot von Blanes nach Tossa?',
          answer: 'Zwischen 30 und 45 Minuten vom Hafen Blanes aus. 7 Meilen spektakuläre Küste mit Klippen und unberührten Buchten.',
        },
        {
          question: 'Wie viel kostet die private Exkursion mit Kapitän nach Tossa?',
          answer: 'Pacific Craft 625 mit professionellem Skipper, max. 4 Std., bis zu 6 Personen (plus Skipper). Ab {excursionBaja4h} € für 4 Stunden in der Nebensaison (April–Juni, September–Saisonende). Inklusive MwSt., Skipper, Liegeplatz, Reinigung und Versicherung. Kraftstoff separat.',
        },
        {
          question: 'Wie viel kostet die Miete nach Tossa mit Licencia de Navegación (LN)?',
          answer: 'Feste Pakete 2 Std. / 4 Std. / 8 Std., ohne Skipper. Ab {licBaja2h} € (2 Std. Nebensaison) für Boote mit Führerschein. 3 saisonale Preisstufen. Kaution 500 €. MwSt., Liegeplatz, Reinigung und Versicherung inklusive; Kraftstoff separat.',
        },
        {
          question: 'Kann ich vom Boot aus im Ort Tossa anlegen?',
          answer: 'Es gibt keinen öffentlichen Touristenliegeplatz in Tossa. Sie können in nahegelegenen Buchten wie Cala Llevadó, Mar d\'en Roig oder Cala Pola ankern.',
        },
        {
          question: 'Lohnt es sich, ohne Führerschein mit dem Boot nach Tossa zu fahren?',
          answer: 'Ja, mit der privaten Exkursion mit Kapitän (Pacific Craft 625, 4 Std., ab {excursionBaja4h} €). Die einzige Option ohne Führerschein.',
        },
      ],
      hero: {
        title: 'Bootsausflüge nach Tossa de Mar',
        subtitle: 'Entdecken Sie das schönste Mittelalter-Dorf der Costa Brava vom Hafen Blanes aus. 30-45 Min. Fahrt bis zur berühmten Vila Vella von Tossa de Mar.',
        badgeFrom: 'Ab Hafen Blanes',
        badgeTime: '30-45 Min. Fahrt',
        badgeCapacity: '4-7 Personen',
      },
      sections: {
        whyTossaTitle: 'Warum Tossa de Mar mit dem Boot besuchen?',
        jewelCostaBrava: 'Das Juwel der Costa Brava',
        jewelCostaBravaDesc: 'Tossa de Mar gilt als eines der schönsten Dörfer Spaniens. Die berühmte Vila Vella (Altstadt), eine befestigte Anlage aus dem 12. Jahrhundert, ist einzigartig an der gesamten Costa Brava und bietet vom Meer aus spektakuläre Ausblicke.',
        historicHeritage: 'Historisches Erbe',
        historicHeritageDesc: 'Die mittelalterlichen Mauern rund um die Vila Vella sind als Nationales Historisch-Künstlerisches Denkmal geschützt. Vom Meer aus haben Sie die beste Perspektive auf diese Festung aus dem 13. Jahrhundert, die die Küste vor Piraten und Eindringlingen schützte.',
        paradisiacalCoves: 'Paradiesische Buchten',
        paradisiacalCovesDesc: 'Tossa besitzt einige der unberührtesten und kristallklarsten Buchten der Costa Brava: Cala Pola, Cala Bona, Cala d\'es Codolar. Viele sind nur vom Meer aus erreichbar, perfekt zum Ankern und privaten Genießen.',
        panoramicNavigation: 'Panorama-Navigation',
        panoramicNavigationDesc: '30-45 Min. Fahrt entlang der Küste ermöglicht Ihnen den Blick auf Klippen, geheime Buchten und die Silhouette von Tossa, die am Horizont wächst, bis sie ihre ganze Majestät offenbart. Ein unvergessliches Erlebnis.',
        attractionsTitle: 'Hauptattraktionen von Tossa de Mar',
        vilaVella: 'Vila Vella',
        vilaVellaSub: '12. Jahrhundert - Nationales Kulturerbe',
        vilaVellaDesc: 'Befestigte mittelalterliche Stadt mit Mauern, Türmen und Kopfsteinpflasterstraßen. Spektakuläre Aussicht vom Meer.',
        playaGrande: 'Playa Grande',
        playaGrandeSub: 'Hauptstrand',
        playaGrandeDesc: 'Großer Goldstrand, geschützt durch die mittelalterlichen Mauern. Perfekt zum Ankern in der Nähe.',
        virginCoves: 'Unberührte Buchten',
        virginCovesSub: 'Nur vom Meer aus erreichbar',
        virginCovesDesc: 'Cala Pola, Cala Bona, Es Codolar. Kristallklares Wasser und absolute Ruhe.',
        whatToDoTitle: 'Aktivitäten in Tossa de Mar',
        cultureHistory: 'Kultur und Geschichte',
        exploreVilaVella: 'Die mittelalterliche Vila Vella erkunden',
        climbWalls: 'Auf die Mauern und Türme steigen',
        municipalMuseum: 'Stadtmuseum',
        tossaLighthouse: 'Leuchtturm von Tossa',
        natureRelax: 'Natur und Entspannung',
        diveCrystalWaters: 'In kristallklarem Wasser tauchen',
        anchorSecretCoves: 'In geheimen Buchten ankern',
        coastalPaths: 'Küstenwanderwege',
        sunsetFromSea: 'Sonnenuntergänge vom Meer aus',
        navigationTipsTitle: 'Navigations-Tipps für Tossa',
        recommendedRoute: 'Empfohlene Route',
        recommendedRouteDesc: 'Vom Hafen von Blanes navigieren Sie nordwärts vorbei an Lloret de Mar. Fahren Sie weiter entlang der Küste, bis Sie die mittelalterlichen Türme von Tossa erblicken. Die Silhouette der Vila Vella ist schon von Weitem unverwechselbar.',
        bestSeason: 'Beste Reisezeit',
        bestSeasonDesc: 'Mai bis Oktober. Die Monate Juni und September bieten das beste Gleichgewicht: schönes Wetter, ruhige See und weniger Gedränge. Meiden Sie August, wenn Sie Ruhe suchen.',
        anchoringZones: 'Ankerzonen',
        anchoringZonesDesc: 'Playa Grande: ausgewiesene Zone für Freizeitboote. Cala Pola: freies Ankern in kristallklarem Wasser. Es Codolar: unberührte Bucht, ideal für einen Tagesaufenthalt. Halten Sie Abstand zu markierten Badezonen.',
        safeNavigation: 'Sichere Navigation',
        safeNavigationDesc: 'Die Fahrt nach Tossa erfordert gute Planung. Prüfen Sie das Wetter, nehmen Sie ausreichend Treibstoff und Wasser mit. Halten Sie sich an die Geschwindigkeitsbegrenzungen in Küstennähe und behalten Sie die Küste stets im Blick.',
        ctaTitle: 'Bereit, Tossa de Mar zu entdecken?',
        ctaDescription: 'Buchen Sie Ihr Boot ab dem Hafen von Blanes und erleben Sie das einzigartige Erlebnis, auf dem Seeweg das schönste mittelalterliche Dorf der Costa Brava zu erreichen.',
        ctaButton: 'Ausflug nach Tossa buchen',
        warningTitle: 'Zwei Wege von Blanes nach Tossa',
        warningBody: "Seit dem 1. Oktober 2026 werden keine führerscheinfreien Boote mehr vermietet. Um von Blanes nach Tossa zu kommen, haben Sie zwei Möglichkeiten: (1) Selbstfahrer-Miete mit der Licencia de Navegación (feste Pakete 2 h / 4 h / 8 h ab {licBaja2h} € mit Mingolla Brava 19, Trimarchi 57S oder Pacific Craft 625, MwSt., Liegeplatz, Reinigung und Versicherung inklusive; Treibstoff und 500 € Kaution extra), oder (2) die <a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Private Bootsfahrt mit Kapitän</a> (Pacific Craft 625 + Skipper, max. 4 h, bis zu 6 Pers., ab {excursionBaja4h} € für 4 Stunden inkl. MwSt., Skipper, Liegeplatz, Reinigung und Versicherung; Treibstoff extra). Wenn Sie den Schein noch nicht haben: Die Licencia de Navegación erwerben Sie an 1 Tag ohne Prüfung.",
        crossLinkingText: 'Wir bieten auch Service für Touristen, die in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> und <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a> untergebracht sind. Von diesen Küstenorten des Maresme erreicht man den Hafen von Blanes in 10-20 Minuten mit dem Auto.',
        relatedTitle: 'Verwandte Dienstleistungen und Ziele',
        relatedCostaBrava: 'Weitere Ziele an der Costa Brava',
        relatedLicensed: 'Boote mit Führerschein, um Tossa zu erreichen',
        relatedPricing: 'Preise und Saisonen einsehen',
        relatedLloret: 'Zwischenziel: Lloret de Mar mit dem Boot',
        relatedBlanes: 'Abfahrtshafen: Blanes',
      },
    },
    malgrat: {
      hero: {
        title: 'Bootsverleih in der Nähe von Malgrat de Mar',
        subtitle: 'Urlaub in Malgrat de Mar? Der Hafen von Blanes ist nur 10 Minuten mit dem Auto entfernt. Mieten Sie ein Boot und entdecken Sie die schönsten Buchten der Costa Brava.',
        badgeDistance: '8 km von Blanes',
        badgeTime: '10 min mit dem Auto',
        badgeBeach: 'Familienstrand',
        imageAlt: 'Bucht an der Costa Brava mit Klippen und Pinien, 25 Minuten mit dem Boot vom Hafen Blanes entfernt',
      },
      sections: {
        whyRentTitle: 'Warum ein Boot ab Blanes mieten?',
        closestPort: 'Der Nächste Hafen',
        closestPortDesc: 'Blanes ist der nächste Sporthafen zu Malgrat de Mar, nur 10 Minuten über die N-II. Boote mit Führerscheinpflicht und Tour mit Skipper, startklar mit allem Komfort.',
        varietyBoats: 'Mit Schein oder Skipper',
        varietyBoatsDesc: "Boote für 6-7 Personen, die Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) fahren, oder private Tour mit Skipper für bis zu 6 Personen.",
        fuelIncluded: 'Klare Preise',
        fuelIncludedDesc: 'Feste Pakete für 2, 4 oder 8 Stunden inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird separat nach tatsächlichem Verbrauch bezahlt.',
        noExperience: 'Kein Schein? Mit Skipper',
        noExperienceDesc: 'Wenn Sie noch nie gefahren sind, ist die private Tour mit Skipper Ihre Option: Sie genießen die Buchten, er fährt. Und wer selbst steuern will, macht das Titulín an 1 Tag, ohne Prüfung.',
        townAttractionsTitle: 'Sehenswürdigkeiten in Malgrat de Mar',
        attraction1: 'Strand von Malgrat',
        attraction1Desc: 'Großer Sandstrand mit goldfeinem Sand und allen Einrichtungen. Ideal für Familien.',
        attraction2: 'Parc Francesc Macià',
        attraction2Desc: 'Großer Stadtpark mit Gärten und Spielplätzen. Perfekt für einen Spaziergang.',
        attraction3: 'Strandpromenade',
        attraction3Desc: 'Promenade am Meer mit Restaurants und Blick auf das Mittelmeer.',
        howToGetTitle: 'Anfahrt zum Hafen von Blanes',
        byCar: 'Mit dem Auto',
        byCarDesc: 'Von Malgrat nehmen Sie die N-II Richtung Blanes. 8 km, etwa 10 Minuten.',
        byTaxi: 'Mit dem Taxi',
        byTaxiDesc: 'Taxi von Malgrat zum Hafen von Blanes: ca. 12-15 €, 10 Minuten.',
        byPublicTransport: 'Öffentliche Verkehrsmittel',
        byPublicTransportDesc: 'RENFE-Zug Linie R1 von Malgrat nach Blanes (5 Min., alle 30 Min.). Vom Bahnhof 15 Min. zu Fuß.',
        parkingAtBlanes: 'Parken in Blanes',
        parkingAtBlanesDesc: 'Kostenlose Parkplätze in der Nähe des Hafens von Blanes verfügbar. Im Sommer früh anreisen.',
        boatDestinationsTitle: 'Mit dem Boot ab Blanes erkunden',
        boatDestinationsDesc: 'Fahren Sie nach Lloret de Mar (25 Min.) und Tossa de Mar (30-45 Min.) und entdecken Sie Buchten wie Cala Sant Francesc und Cala Brava.',
        ctaTitle: 'Aus Malgrat? Ihr Boot wartet in Blanes',
        ctaDescription: 'Nur 10 Minuten mit dem Auto. Buchen Sie und entdecken Sie die Costa Brava.',
        ctaButton: 'Boot ab Blanes buchen',
      },
      faqItems: [
        {
          question: 'Wie weit ist Malgrat de Mar vom Hafen Blanes entfernt?',
          answer: 'Malgrat de Mar liegt nur 8 km vom Hafen Blanes entfernt, etwa 10 Minuten mit dem Auto über die N-II. Sie können auch mit dem RENFE-Zug Linie R1 in nur 5 Minuten anreisen.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Brauche ich einen Bootsführerschein?',
          answer: "Ja. Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für jedes gemietete Motorboot einen Schein. Die Licencia de Navegación, das Titulín, genügt: an 1 Tag erhältlich, ohne Prüfung. Ohne Schein buchen Sie die private Tour mit Skipper: Er fährt, Sie genießen.",
        },
        {
          question: 'Gibt es Parkplätze am Hafen von Blanes?',
          answer: 'Ja, in der Nähe des Hafens von Blanes stehen kostenlose Parkplätze zur Verfügung. In der Hochsaison empfehlen wir, früh anzureisen, um einen Platz zu sichern, oder Zug/Taxi in Betracht zu ziehen.',
        },
        {
          question: 'Kann ich das Boot direkt von Malgrat de Mar aus mieten?',
          answer: 'Nein. Malgrat de Mar hat weder einen Yachthafen noch eine Vermietstation für Motorboote. Der nächstgelegene Yachthafen zu Malgrat ist der Hafen von Blanes (8 km, 10 Min. mit dem Auto oder 5 Min. mit dem Zug R1). Alle unsere Boote legen im Hafen von Blanes ab und kehren dorthin zurück.',
        },
        {
          question: 'Welche Buchten kann ich mit dem Boot von Blanes aus erreichen, wenn ich in Malgrat wohne?',
          answer: 'Von Blanes passieren Sie in etwa 25 Minuten entlang der Küste 7 Buchten: Sa Forcanera, Cala Sant Francesc, Cala de s\'Agulla, Cala Treumal, Strand Santa Cristina, Cala Sa Boadella und Strand von Fenals (südlich von Lloret). Mit einem Boot für die Licencia de Navegación (LN) oder mit der privaten Tour mit Skipper geht es weiter bis Lloret Zentrum und Tossa de Mar (30-45 Min.).',
        },
        {
          question: 'Gibt es einen Transfer-Service von Hotels in Malgrat zum Hafen von Blanes?',
          answer: 'Wir bieten keinen direkten Transfer an, aber die Strecke ist sehr kurz: 5 Minuten mit dem Zug R1 (Malgrat → Blanes) oder 10 Minuten mit dem Auto/Taxi (ca. 12–15 €). Der Bahnhof Blanes liegt 10 Gehminuten vom Hafen entfernt. Es gibt auch den lokalen Bus L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'Wie weit ist Santa Susanna vom Hafen Blanes entfernt?',
          answer: 'Santa Susanna liegt 12 km vom Hafen Blanes entfernt, etwa 15 Minuten mit dem Auto über die N-II. Sie können auch mit dem RENFE-Zug Linie R1 in nur 10 Minuten anreisen.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten, wenn ich in Santa Susanna bin?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Brauche ich einen Bootsführerschein, um ein Boot zu mieten?',
          answer: "Ja. Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für jedes gemietete Motorboot einen Schein. Die Licencia de Navegación, das Titulín, genügt: an 1 Tag erhältlich, ohne Prüfung. Ohne Schein buchen Sie die private Tour mit Skipper: Er fährt, Sie genießen.",
        },
        {
          question: 'Ist es einfach, mit öffentlichen Verkehrsmitteln von Santa Susanna anzureisen?',
          answer: 'Ja, die RENFE-Linie R1 verbindet Santa Susanna mit Blanes in nur 10 Minuten. Die Züge fahren in der Hochsaison alle 30 Minuten. Der Bahnhof Blanes liegt 10 Gehminuten vom Hafen entfernt.',
        },
        {
          question: 'Gibt es Bootsvermietung in Santa Susanna selbst?',
          answer: 'Nein. Santa Susanna hat einen breiten Strand, verfügt aber über keinen Yachthafen und keinen Motorbootverleih. Der nächstgelegene Yachthafen ist der Hafen von Blanes (12 km, 15 Min. mit dem Auto oder 10 Min. mit dem Zug R1). Es ist die praktischste Verleihstation, wenn Sie in Santa Susanna wohnen.',
        },
        {
          question: 'Was ist die beste Bootsexkursion, wenn ich in Santa Susanna wohne?',
          answer: "Ab Blanes empfehlen wir: (a) private 4-Stunden-Tour mit Skipper nach Tossa und Cala Bona (ab {excursionBaja4h} €, ideal ohne Schein und ohne Bootserfahrung); (b) Boot mit Licencia de Navegación (LN) für 4 Std., um in 2-3 Buchten zwischen Blanes und Lloret zu ankern oder bis Tossa zu fahren (ab 255 € / 4 Std.). Hat niemand in der Gruppe einen Schein: Das Titulín gibt es an 1 Tag ohne Prüfung.",
        },
        {
          question: 'Kann ich von Santa Susanna aus eine Bootsfahrt bei Sonnenuntergang machen?',
          answer: 'Ja, das ist sehr beliebt. Ab Blanes können Sie zum Sonnenuntergang (18:30-21:00 je nach Monat) mit einem Boot für die Licencia de Navegación im 2-Stunden-Paket ab {licBaja2h} € oder mit der privaten Tour mit Skipper hinausfahren. Sie fahren im goldenen Licht an den 7 Buchten entlang. Von Santa Susanna sind es 15 Min. mit dem Auto oder 10 Min. mit dem Zug. Im Sommer rechtzeitig buchen.',
        },
        {
          question: 'Kann ich von Santa Susanna aus eine Bootstour machen, ohne selbst zu fahren?',
          answer: 'Ja. Buchen Sie die private Tour mit Skipper: eine Bootsfahrt ab dem Hafen Blanes von 2 bis 4 Stunden für bis zu 6 Personen, mit Stopps zum Schwimmen und Schnorcheln. Kein Schein nötig. Ideal, wenn Sie mit der Familie reisen und einfach genießen möchten.',
        },
      ],
      hero: {
        title: 'Bootsverleih in der Nähe von Santa Susanna',
        subtitle: 'Urlaub in Santa Susanna? Der Hafen Blanes ist nur 15 Minuten entfernt. Mieten Sie ein Boot mit dem Titulín oder fahren Sie mit Skipper und entdecken Sie die Costa Brava.',
        badgeDistance: '12 km von Blanes',
        badgeTime: '15 min mit dem Auto',
        badgeBeach: 'Resortzone',
        imageAlt: 'Küste mit Klippen und türkisfarbenem Wasser der Costa Brava, mit dem Boot von Blanes aus erreichbar',
      },
      sections: {
        whyRentTitle: 'Warum ein Boot ab Blanes mieten?',
        closestPort: 'Der Nächste Hafen',
        closestPortDesc: 'Der Hafen Blanes ist der nächste Bootsverleih für Santa Susanna. Nur 15 Minuten entfernt, mit Booten für Führerscheininhaber und Touren mit Skipper für Ihr Abenteuer.',
        varietyBoats: 'Boote für Alle',
        varietyBoatsDesc: 'Mit der Licencia de Navegación fahren Sie Boote für 6-7 Personen; ohne Schein fahren Sie mit Skipper auf der privaten Tour (bis zu 6 Personen).',
        fuelIncluded: 'Keine Versteckten Kosten',
        fuelIncludedDesc: 'MwSt., Liegeplatz, Reinigung, Versicherung, Rettungswesten und Sicherheitsausrüstung inklusive. Treibstoff wird separat nach Verbrauch bezahlt.',
        noExperience: 'Zum Ersten Mal? Kein Problem',
        noExperienceDesc: 'Wenn Sie noch nie gefahren sind, ist die private Tour mit Skipper Ihre Option: Sie genießen die Buchten, er fährt. Und wer selbst steuern will, macht das Titulín an 1 Tag, ohne Prüfung.',
        townAttractionsTitle: 'Sehenswürdigkeiten in Santa Susanna',
        attraction1: 'Strand von Santa Susanna',
        attraction1Desc: 'Langer Sandstrand mit ruhigem, flachem Wasser. Perfekt für Familien mit Kindern.',
        attraction2: 'Castell de Can Rates',
        attraction2Desc: 'Historischer Wehrturm aus dem 16. Jahrhundert, heute Kulturzentrum mit Ausstellungen und Veranstaltungen.',
        attraction3: 'Resort- und Spa-Zone',
        attraction3Desc: 'Santa Susanna ist bekannt für seine Hotelanlagen mit Spa, Pools und Unterhaltung für die ganze Familie.',
        howToGetTitle: 'Anfahrt zum Hafen von Blanes',
        byCar: 'Mit dem Auto',
        byCarDesc: 'Von Santa Susanna nehmen Sie die N-II Richtung Norden nach Blanes. 12 km, etwa 15 Minuten.',
        byTaxi: 'Mit dem Taxi',
        byTaxiDesc: 'Taxi von Santa Susanna zum Hafen von Blanes: ca. 18-22 €, 15 Minuten.',
        byPublicTransport: 'Öffentliche Verkehrsmittel',
        byPublicTransportDesc: 'RENFE-Zug Linie R1 von Santa Susanna nach Blanes (10 Min., alle 30 Min.). Vom Bahnhof 15 Min. zu Fuß.',
        parkingAtBlanes: 'Parken in Blanes',
        parkingAtBlanesDesc: 'Kostenlose Parkplätze in der Nähe des Hafens von Blanes verfügbar. Im Sommer früh anreisen.',
        boatDestinationsTitle: 'Mit dem Boot ab Blanes erkunden',
        boatDestinationsDesc: 'Fahren Sie nach Lloret de Mar (25 Min.) und Tossa de Mar (30-45 Min.) und entdecken Sie Buchten wie Cala Sant Francesc und Cala Brava.',
        ctaTitle: 'Aus Santa Susanna? Nur 15 Minuten bis zu Ihrem Abenteuer',
        ctaDescription: 'Der Hafen Blanes wartet auf Sie. Buchen Sie mit dem Titulín oder mit Skipper und entdecken Sie die Costa Brava vom Meer aus.',
        ctaButton: 'Boot ab Blanes buchen',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'Wie weit ist Calella vom Hafen Blanes entfernt?',
          answer: 'Calella liegt 17 km vom Hafen Blanes entfernt, etwa 20 Minuten mit dem Auto über die N-II. Sie können auch mit dem RENFE-Zug Linie R1 in nur 15 Minuten anreisen.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten, wenn ich in Calella bin?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Brauche ich Vorkenntnisse, um ein Boot zu mieten?',
          answer: "Vorerfahrung ist nicht nötig. Bei der privaten Tour mit Skipper fahren Sie nicht selbst. Wenn Sie selbst ans Steuer möchten, brauchen Sie die Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung), und vor dem Ablegen erklären wir Ihnen Boot, Ankern und Sicherheitsregeln.",
        },
        {
          question: 'Kann ich mit öffentlichen Verkehrsmitteln von Calella hin und zurück fahren?',
          answer: 'Ja, die RENFE-Linie R1 verbindet Calella mit Blanes in 15 Minuten. Die Züge fahren in der Saison alle 30 Minuten. Der Bahnhof Blanes liegt etwa 10 Gehminuten vom Hafen entfernt.',
        },
        {
          question: 'Gibt es Bootsvermietung in Calella selbst?',
          answer: 'Calella ist der größte Ort in diesem Abschnitt, verfügt aber über keinen Yachthafen mit Motorbootverleih. Die nächstgelegenen Yachthäfen sind Blanes (17 km nördlich, beste Flotte im Abschnitt) und Arenys de Mar (15 km südlich, höhere Preise). Wir empfehlen Blanes für das beste Preis-Leistungs-Verhältnis und direkte R1-Verbindung in 15 Minuten.',
        },
        {
          question: 'Kann ich von Calella aus eine Bootsexkursion nach Tossa de Mar machen?',
          answer: 'Nicht direkt ab Calella (dort gibt es keinen Verleih). Ab Blanes schon: Mit einem Boot für die Licencia de Navegación (LN) erreichen Sie Tossa in 30-45 Min. (ab {licBaja2h} €/2 Std.), oder mit unserer 4-stündigen privaten Tour mit Skipper nach Tossa inklusive Cala Bona und Vila Vella (ab {excursionBaja4h} € für bis zu 6 Personen, plus Skipper), ganz ohne Schein.',
        },
        {
          question: 'Wie viel kostet der Zug R1 von Calella nach Blanes?',
          answer: 'Das Einzelticket R1 Calella → Blanes kostet etwa 3 € (ATM-Tarif Zone 4–5). Mit der T-Casual-Karte für 10 Fahrten ist es günstiger. Dauer: 15 Minuten. Frequenz: alle 30 Minuten in der Saison. Vom Bahnhof Blanes zum Hafen sind es 10 Gehminuten oder 3 Min. mit dem Taxi.',
        },
      ],
      hero: {
        title: 'Bootsverleih in der Nähe von Calella',
        subtitle: 'Aufenthalt in Calella? Nur 20 Minuten mit dem Auto zum Hafen von Blanes. Mieten Sie ein Boot für ein einzigartiges Erlebnis.',
        badgeDistance: '17 km von Blanes',
        badgeTime: '20 min mit dem Auto',
        badgeBeach: 'Playa Gran',
        imageAlt: 'Versteckte Bucht an der Costa Brava mit kristallklarem Wasser, auf der Bootsroute von Blanes aus',
      },
      sections: {
        whyRentTitle: 'Warum ein Boot ab Blanes mieten?',
        closestPort: 'Der Nächste Hafen',
        closestPortDesc: 'Blanes ist der am besten erreichbare Sporthafen ab Calella. 20 Minuten über die C-32 oder N-II, mit Booten für Führerscheininhaber, Touren mit Skipper und professionellem Service.',
        varietyBoats: 'Komplette Flotte',
        varietyBoatsDesc: "Boote für Inhaber der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) und private Tour mit Skipper für alle, die nicht selbst fahren möchten.",
        fuelIncluded: 'Klarer Preis',
        fuelIncludedDesc: 'MwSt., Liegeplatz, Reinigung, Rettungswesten und Sicherheitsausrüstung inklusive. Treibstoff wird separat bezahlt.',
        noExperience: 'Für Alle Niveaus',
        noExperienceDesc: 'Wenn Sie noch nie gefahren sind, ist die private Tour mit Skipper Ihre Option: Sie genießen die Buchten, er fährt. Und wer selbst steuern will, macht das Titulín an 1 Tag, ohne Prüfung.',
        townAttractionsTitle: 'Sehenswürdigkeiten in Calella',
        attraction1: 'Playa Gran de Calella',
        attraction1Desc: 'Der Hauptstrand von Calella: langer goldener Sandstrand mit Restaurants, Bars und allen Einrichtungen.',
        attraction2: 'Leuchtturm von Calella',
        attraction2Desc: 'Historischer Leuchtturm auf einem Hügel mit spektakulärem Panoramablick auf das Mittelmeer.',
        attraction3: 'Parc Dalmau und Altstadt',
        attraction3Desc: 'Wunderschöner bewaldeter Park mit schattigen Wegen und das charmante historische Zentrum von Calella mit mittelalterlichen Gassen.',
        howToGetTitle: 'Anfahrt zum Hafen von Blanes',
        byCar: 'Mit dem Auto',
        byCarDesc: 'Von Calella nehmen Sie die N-II Richtung Norden nach Blanes. 17 km, etwa 20 Minuten.',
        byTaxi: 'Mit dem Taxi',
        byTaxiDesc: 'Taxi von Calella zum Hafen von Blanes: ca. 25-30 €, 20 Minuten.',
        byPublicTransport: 'Öffentliche Verkehrsmittel',
        byPublicTransportDesc: 'RENFE-Zug Linie R1 von Calella nach Blanes (15 Min., alle 30 Min.). Vom Bahnhof 15 Min. zu Fuß.',
        parkingAtBlanes: 'Parken in Blanes',
        parkingAtBlanesDesc: 'Kostenlose Parkplätze in der Nähe des Hafens von Blanes verfügbar. Im Sommer früh anreisen.',
        boatDestinationsTitle: 'Mit dem Boot ab Blanes erkunden',
        boatDestinationsDesc: 'Fahren Sie nach Lloret de Mar (25 Min.) und Tossa de Mar (30-45 Min.) und entdecken Sie Buchten wie Cala Sant Francesc und Cala Brava.',
        ctaTitle: 'Aus Calella? Ihr Abenteuer beginnt in Blanes',
        ctaDescription: '20 Minuten vom Hafen Blanes. Mit dem Titulín oder mit Skipper entdecken Sie die Costa Brava.',
        ctaButton: 'Boot ab Blanes buchen',
      },
    },
    costaBrava: {
      hero: {
        title: 'Bootsverleih an der Costa Brava',
        subtitle: "Entdecken Sie die schönsten Buchten und Strände der Costa Brava an Bord unserer Boote. Abfahrt im Hafen Blanes, im Herzen der katalanischen Küste. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
        badgePort: 'Hafen von Blanes',
        badgeCapacity: 'Bis zu 7 Personen',
        badgeLicense: 'Mit Titulín oder Skipper',
      },
      sections: {
        introP1: 'Die Costa Brava ist eines der spektakulaersten nautischen Reiseziele im Mittelmeer. Mit ueber 200 Kilometern Kueste zwischen Blanes und der franzoesischen Grenze bietet sie eine einzigartige Kombination aus Klippen, Buchten mit kristallklarem Wasser, mittelalterlichen Doerfern und Natur, die nur vom Meer aus zu schaetzen ist.',
        introP2: "Bei Costa Brava Rent a Boat bieten wir die einfachste Bootsmiete an der Costa Brava: Wählen Sie Ihr Boot im Hafen Blanes und fahren Sie in Ihrem Tempo. Zum Selbstfahren genügt die Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung); ohne Schein fahren Sie mit unserem Skipper. Vor dem Ablegen erklären wir Ihnen das Boot und geben Ihnen alles für einen perfekten Tag auf dem Meer.",
        introP3: 'Der Preis umfasst MwSt., Liegeplatz, Reinigung, Haftpflichtversicherung und Sicherheitsausrüstung; Treibstoff wird separat nach Verbrauch bezahlt. Keine versteckten Kosten. Buchen Sie heute und entdecken Sie, warum Tausende Familien jeden Sommer die Costa Brava für ihre Bootsabenteuer wählen.',
        whyChooseTitle: 'Warum die Costa Brava fuer Bootsverleih waehlen',
        covesTitle: 'Buchten und Straende, die zu Fuss nicht erreichbar sind',
        covesDesc: 'Die Costa Brava verbirgt Dutzende von Buchten, die nur per Boot erreichbar sind. Von Blanes aus erreichen Sie in nur 15-45 Minuten unberuehrte Straende mit tuerkisfarbenem Wasser.',
        calmWatersTitle: 'Ruhiges, geschuetztes Wasser',
        calmWatersDesc: 'Die Ausrichtung der Kueste und ihre zahlreichen Buchten schaffen ideale Bedingungen zum Segeln, auch fuer Anfaenger.',
        accessibleTitle: 'Erreichbar von Barcelona und Girona',
        accessibleDesc: 'Unser Heimathafen in Blanes liegt nur 70 Minuten von Barcelona und 35 Minuten von Girona ueber die Autobahn entfernt. Kostenlose Parkplaetze neben dem Hafen.',
        allLevelsTitle: 'Fuer alle Erfahrungsstufen',
        allLevelsDesc: 'Ob Sie noch nie gefahren sind oder erfahrener Skipper sind, wir haben die passende Option: die private Tour mit Skipper, wenn Sie nicht selbst fahren möchten, und Boote mit 80 bis 115 PS, die Sie mit der Licencia de Navegación steuern, um weiter hinauszufahren.',
        navigationGuideTitle: 'Navigationsguide Costa Brava',
        routeBlanesLloret: 'Blanes - Lloret de Mar: 15-30 Min., leicht',
        routeBlanesLloretDesc: 'Eine der beliebtesten Routen an der Costa Brava. Perfekt fuer einen Halbtagesausflug mit Halt an der Cala Treumal.',
        routeBlanesTossa: 'Blanes - Tossa de Mar: 30-45 Min., mittel, mit Schein oder Skipper',
        routeBlanesTossaDesc: 'Die spektakulärste Route der ganzen Küste. Vorbei an Lloret de Mar und seinen Buchten erreichen Sie die berühmte Vila Vella von Tossa de Mar, die mittelalterliche Festung über dem Mittelmeer. Sie fahren sie mit einem Boot für die Licencia de Navegación oder mit der privaten Tour mit Skipper.',
        routeBlaneSantFeliu: 'Blanes - Sant Feliu de Guixols: 1,5 Std., fortgeschritten, Führerschein erforderlich',
        routeBlaneSantFeliuDesc: 'Navigation auf offener See, die Planung und Aufmerksamkeit auf Wetterbedingungen erfordert.',
        routeBlaneCalaBrava: 'Blanes - Cala Brava: 15 Min., leicht',
        routeBlaneCalaBravaDesc: 'Der perfekte Kurzausflug fuer Familien und Anfaenger. Nur 15 Minuten vom Hafen von Blanes zu dieser unberuehrten Bucht.',
        boatTypesTitle: 'Bootstypen fuer die Costa Brava',
        noLicenseTitle: 'Tour mit Skipper',
        noLicensePower: 'Professioneller Skipper an Bord',
        noLicenseCapacity: 'Bis zu 6 Personen an Bord',
        noLicenseNavigation: 'Kein Schein nötig',
        noLicenseFuel: 'Treibstoff bei keinem Boot inklusive',
        noLicensePrice: 'Ausfahrten von 2 bis 4 Stunden',
        noLicenseDesc: 'Die private Tour mit Skipper ist die Option für Familien und Gruppen, die die Buchten entdecken möchten, ohne selbst zu fahren: Der Skipper wählt die Bucht des Tages nach dem Wind, Sie genießen einfach. Abfahrt im Hafen Blanes mit der Pacific Craft 625, für bis zu 6 Personen plus Skipper. MwSt., Skipper, Liegeplatz, Reinigung und Versicherung inklusive; Treibstoff wird separat bezahlt.',
        licensedTitle: 'Boote mit Führerschein',
        licensedPower: '80 PS bis 115 PS',
        licensedCapacity: 'Bis zu 7 Personen an Bord',
        licensedNavigation: 'Hochseenavigation ohne Einschraenkungen',
        licensedFuel: 'Treibstoff NICHT inbegriffen (separate Kaution)',
        licensedPrice: 'Pakete für 2, 4 und 8 Stunden',
        licensedDesc: 'Für qualifizierte Skipper, die über die unmittelbare Küste hinaus erkunden möchten. Mehr Leistung, Reichweite und Kapazität. Der Treibstoff wird separat nach tatsächlichem Verbrauch berechnet. Die Licencia de Navegación (LN) genügt; auch PNB, PER oder europäische Äquivalente sind gültig.',
        bestCovesTitle: 'Die besten Buchten der Costa Brava per Boot',
        calaBravaName: 'Cala Brava',
        calaBravaDesc: 'Ein verstecktes Juwel nur 15 Minuten mit dem Boot von Blanes. Tuerkisfarbenes Wasser und spektakulaerer Meeresboden zum Schnorcheln.',
        calaSantFrancescName: 'Cala Sant Francesc',
        calaSantFrancescDesc: 'Zwischen Blanes und Lloret de Mar gelegen, perfekt fuer Familien mit feinem Sand und transparentem Wasser.',
        calaTreumalName: 'Cala Treumal',
        calaTreumalDesc: 'An der Grenze zwischen Blanes und Lloret, mit subtropischer Vegetation und kristallklarem Mittelmerwasser.',
        calaBBoadellaName: 'Cala Boadella',
        calaBBoadellaDesc: 'Gilt als die schoenste Bucht von Lloret de Mar. Goldener Sandstrand, geschuetzt von bewaldeten Klippen.',
        platjaPalomeraName: 'Platja de Sa Palomera',
        platjaPalomeraDesc: 'Der ikonischste Strand von Blanes, der den offiziellen Beginn der Costa Brava markiert.',
        pricingTitle: 'Bootsverleih Preise Costa Brava 2026',
        ctaTitle: 'Buchen Sie Ihr Boot an der Costa Brava',
        ctaDescription: 'Wählen Sie Boot, Datum und Uhrzeit: mit dem Titulín oder mit Skipper. Versicherung und Sicherheitsausrüstung inklusive. Buchen Sie per WhatsApp: Wir bestätigen in weniger als 2 Stunden.',
        ctaButton: 'Per WhatsApp buchen',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Brauche ich Vorerfahrung, um ein Boot an der Costa Brava zu mieten?',
        experienceA: "Nein, Vorerfahrung ist nicht nötig. Bei der privaten Tour mit Skipper fahren Sie nicht selbst. Zum Selbstfahren genügt die Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) und ein Mindestalter von 18 Jahren; vor dem Ablegen zeigen wir Ihnen Manövrieren, Ankern und die Sicherheitsausrüstung. Unser Team ist während der gesamten Fahrt telefonisch erreichbar.",
        distanceQ: 'Wie weit kann ich ab Blanes fahren?',
        distanceA: 'Mit der Licencia de Navegación, tagsüber und in Küstennähe, erreichen Sie ab Blanes Cala Brava (15 Min.), Cala Sant Francesc (20 Min.), Lloret de Mar (30 Min.), Cala Treumal und Tossa de Mar (30-45 Min.) und als Tagestour Sant Feliu de Guíxols. Mit der privaten Tour mit Skipper fahren Sie die Route ohne Schein.',
        weatherQ: 'Was passiert bei schlechtem Wetter am Tag meiner Buchung?',
        weatherA: 'Sicherheit hat bei uns oberste Priorität. Sagen wir die Ausfahrt wegen schlechten Wetters ab, wählst du zwischen einem neuen Termin ohne Kosten, einem 12 Monate gültigen Gutschein über den gezahlten Betrag oder der vollständigen Rückerstattung in Geld. Mit der Schlechtwetter-Garantie kannst du außerdem selbst stornieren und erhältst alles zurück (ausgenommen der Preis der Garantie selbst), wenn die AEMET-Vorhersage vom Vortag eine Küstenwarnung oder Wind ab 15 Knoten meldet.',
        petsQ: 'Kann ich Haustiere mit auf das Boot nehmen?',
        petsA: 'Ja, Haustiere sind auf allen unseren Booten willkommen. Wir empfehlen, frisches Wasser, ein Handtuch und geeigneten Sonnenschutz fuer Ihr Tier mitzubringen.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'Wie weit ist Tordera vom Hafen Blanes entfernt?',
          answer: 'Tordera liegt nur 10 km vom Hafen Blanes entfernt, etwa 15 Minuten mit dem Auto über die C-32 oder die Landstraße. Sie können auch mit dem RENFE-Zug Linie R1 in nur 8 Minuten vom Bahnhof Blanes anreisen.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten, wenn ich in Tordera wohne?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Brauche ich einen Bootsführerschein?',
          answer: "Ja. Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für jedes gemietete Motorboot einen Schein. Die Licencia de Navegación, das Titulín, genügt: an 1 Tag erhältlich, ohne Prüfung. Ohne Schein buchen Sie die private Tour mit Skipper: Er fährt, Sie genießen.",
        },
        {
          question: 'Gibt es Parkplätze am Hafen von Blanes?',
          answer: 'Ja, in der Nähe des Hafens von Blanes stehen kostenlose Parkplätze zur Verfügung. Von Tordera aus können Sie bequem parken, da es in dieser weniger touristischen Zone als in anderen Küstenorten normalerweise auch in der Hochsaison verfügbar ist.',
        },
      ],
      seo: {
        title: "Bootsverleih Tordera | Hafen Blanes 15 Min | Schein oder Skipper",
        description: "Urlaub in Tordera? Der Hafen Blanes ist 15 Min entfernt. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
        ogTitle: 'Bootsvermietung Tordera | Delta del Tordera mit dem Boot',
        ogDescription: 'Von Tordera zum Hafen Blanes in 15 Min. Mit Titulín oder mit Skipper.',
      },
      schema: {
        name: 'Bootsvermietung in der Nähe von Tordera',
        description: 'Mieten Sie Boote im Hafen Blanes, nur 15 Minuten von Tordera entfernt. Mit der Licencia de Navegación oder mit Skipper.',
      },
      breadcrumbName: 'Bootsvermietung Tordera',
      sections: {
        heroTitle: 'Bootsvermietung in der Nähe von Tordera',
        heroSubtitle: 'Tordera ist eine Wohngemeinde im Landesinneren, die als Tor zur Costa Brava dient. Nur 15 Autominuten oder 8 Zugminuten vom Hafen Blanes entfernt, ist sie ein idealer Ausgangspunkt, um das Meer zu genießen. Mit einfachen Parkmöglichkeiten am Hafen und ohne die Menschenmassen der Küste ist das Bootfahren ab Blanes die beste Option für Bewohner und Besucher von Tordera.',
        heroBadgeCar: '10 km / 15 Min mit dem Auto',
        heroBadgeTransport: 'RENFE R1: 8 Min',
        heroBadgeExtra: 'Einfaches Parken',
        whyTitle: 'Warum ein Boot ab Blanes mieten, wenn Sie in Tordera sind?',
        whyCard1Title: 'Ihr nächstgelegener Hafen',
        whyCard1Desc: 'Der Hafen von Blanes ist nur 10 km von Tordera entfernt und damit der nächstgelegene und zugänglichste Bootsvermietungspunkt. Ob Sie Anwohner sind oder auf der Durchreise – in 15 Minuten können Sie bereits durch das kristallklare Wasser der Costa Brava fahren. Die Straßenverbindung ist direkt und unkompliziert.',
        whyCard2Title: 'Mit Schein oder Skipper',
        whyCard2Desc: "Mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) fahren Sie unsere Boote für 6-7 Personen. Hat niemand in der Gruppe einen Schein, nimmt die private Tour mit Skipper bis zu 6 Personen mit.",
        whyCard3Title: 'Klare Preise, keine Überraschungen',
        whyCard3Desc: 'Pakete für 2, 4 oder 8 Stunden inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat nach tatsächlichem Verbrauch bezahlt.',
        whyCard4Title: 'Keine Vorkenntnisse erforderlich',
        whyCard4Desc: 'Bei der privaten Tour mit Skipper brauchen Sie weder Erfahrung noch Schein. Wenn Sie selbst fahren, erklären wir Ihnen vor dem Ablegen das Boot, die Grundregeln der Navigation und die schönsten Ecken.',
        townTitle: 'Tordera: Tor zur Costa Brava',
        townIntro: 'Tordera ist eine ruhige und gut angebundene Gemeinde im Tal des Flusses Tordera. Ihre strategische Lage zwischen Binnenland und Küste macht sie zu einem ausgezeichneten Ausgangspunkt für die Erkundung der Costa Brava. Viele Bewohner von Tordera nutzen die Nähe zum Hafen Blanes, um das Bootfahren ohne die Menschenmassen großer Küstenorte zu genießen.',
        townCard1Title: 'Binnenland und Natur',
        townCard1Desc: 'Wohngemeinde umgeben von Natur, mit dem Montnegre und dem Corredor als nahegelegene Naturparks. Kombinieren Sie Wandern im Binnenland mit einem Tag Bootsfahrt an der Küste.',
        townCard2Title: 'Wenige Minuten von der Küste entfernt',
        townCard2Desc: 'Obwohl Tordera im Binnenland liegt, hat es schnellen Zugang sowohl zum Maresme als auch zur Costa Brava. Der Hafen von Blanes ist Ihre direkte Verbindung zum Mittelmeer.',
        townCard3Title: 'Gut angebunden',
        townCard3Desc: 'Mit RENFE-Bahnhof (Linie R1), Autobahn C-32 und guten Landstraßen ist die Fahrt vom Hafen Blanes nach Tordera schnell und bequem mit jedem Verkehrsmittel.',
        howTitle: 'Wie Sie von Tordera zum Hafen Blanes gelangen',
        howCarTitle: 'Mit dem Auto (15 Minuten)',
        howCarDesc: 'Nehmen Sie von Tordera aus die Straße Richtung Blanes (GI-600 oder C-32). Es sind 10 km direkte Fahrt zum Hafen von Blanes. Das Parken im Hafenbereich ist kostenlos und in der Regel gut verfügbar, besonders wenn Sie morgens ankommen.',
        howTaxiTitle: 'Mit dem Taxi',
        howTaxiDesc: 'Ein Taxi von Tordera zum Hafen Blanes kostet ca. 15-20 €. Es ist eine schnelle und bequeme Option für Hin- und Rückfahrt.',
        howTransportTitle: 'Mit dem RENFE-Zug (8 Minuten)',
        howTransportDesc: 'Die R1-Linie der RENFE Rodalies verbindet Tordera mit Blanes in nur 8 Minuten. Es ist die schnellste und günstigste Option. Die Züge fahren in der Saison alle 30 Minuten. Vom Bahnhof Blanes aus ist der Hafen 10-15 Gehminuten über die Strandpromenade entfernt.',
        howParkingTitle: 'Parken in Blanes',
        howParkingDesc: 'In der Nähe des Hafens von Blanes gibt es kostenlose Parkplätze. Bewohner von Tordera haben den Vorteil, früh aus dem Binnenland anzureisen, sodass es in der Regel einfacher ist, einen Parkplatz zu finden als für Besucher aus weiter entfernten Küstenorten.',
        destsTitle: 'Was können Sie mit dem Boot ab Blanes sehen?',
        destsIntro: 'Vom Hafen Blanes aus können Sie nach Norden entlang der spektakulären Küste der Costa Brava fahren. Entdecken Sie türkisfarbene Buchten, die zwischen Klippen versteckt sind, Strände, die nur vom Meer aus zugänglich sind, und charmante Orte wie Lloret de Mar und das historische Tossa de Mar mit seiner ummauerten mittelalterlichen Altstadt.',
        destLloret: 'Lloret de Mar - 25 Min',
        destTossa: 'Tossa de Mar - 30-45 Min',
        destBlanes: 'Buchten von Blanes',
        pricingTitle: 'Preise für Bootsvermietung',
        pricingIntro: 'Transparente Preise inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat bezahlt.',
        pricingNoLicTitle: 'Private Tour mit Skipper',
        pricingNoLicFrom: 'Ab {excursionBaja2h} € / 2 Stunden',
        pricingNoLicCapacity: 'Kapazität: bis zu 6 Personen, ohne Schein',
        pricingLicTitle: 'Boote mit Führerschein',
        pricingLicFrom: 'Ab {licBaja2h} € / 2 Stunden',
        pricingLicEngines: 'Motoren von 80 bis 115 PS',
        pricingLicCapacity: 'Kapazität: bis zu 7 Personen',
        pricingButton: 'Alle Preise und Boote ansehen',
        ctaTitle: 'Buchen Sie Ihr Boot ab Tordera',
        ctaDesc: 'In 15 Minuten mit dem Auto oder 8 Minuten mit dem Zug sind Sie im Hafen Blanes und bereit zum Ablegen. Kontaktieren Sie uns per WhatsApp, um Ihr Boot zu buchen und die Costa Brava vom Wasser aus zu entdecken.',
        ctaButton: 'Per WhatsApp buchen',
        faqTitle: 'Häufig gestellte Fragen zur Bootsvermietung ab Tordera',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'Wie weit ist Palafolls vom Hafen Blanes entfernt?',
          answer: 'Palafolls liegt nur 8 km vom Hafen Blanes entfernt, etwa 12 Minuten mit dem Auto. Es ist eine der nächstgelegenen Gemeinden zum Hafen und daher ein idealer Ausgangspunkt für eine Bootsfahrt an der Costa Brava.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten, wenn ich in Palafolls bin?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Kann ich vom Campingplatz in Palafolls zum Hafen von Blanes gelangen?',
          answer: 'Ja, von den Campingplätzen im Gebiet Palafolls (wie La Masía oder Neptuno) erreichen Sie den Hafen von Blanes in etwa 10–15 Minuten mit dem Auto. Es gibt Busverbindungen zwischen beiden Orten, obwohl das Auto die bequemste Option ist.',
        },
        {
          question: 'Brauche ich Erfahrung, um ein Boot zu mieten?',
          answer: "Vorerfahrung ist nicht nötig. Bei der privaten Tour mit Skipper fahren Sie nicht selbst. Wenn Sie selbst ans Steuer möchten, brauchen Sie die Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung), und vor dem Ablegen erklären wir Ihnen Boot, Ankern und Sicherheitsregeln.",
        },
      ],
      seo: {
        title: "Bootsverleih Palafolls | Hafen Blanes 12 Min | Schein oder Skipper",
        description: "Urlaub in Palafolls? Der Hafen Blanes ist 12 Min entfernt. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
        ogTitle: 'Bootsvermietung Palafolls | 12 Min zum Hafen Blanes',
        ogDescription: 'Von Palafolls zum Hafen Blanes in 12 Min. Mit Titulín oder mit Skipper.',
      },
      schema: {
        name: 'Bootsvermietung in der Nähe von Palafolls',
        description: 'Mieten Sie Boote im Hafen Blanes, nur 12 Minuten von Palafolls entfernt. Mit der Licencia de Navegación oder mit Skipper.',
      },
      breadcrumbName: 'Bootsvermietung Palafolls',
      sections: {
        heroTitle: 'Bootsvermietung in der Nähe von Palafolls',
        heroSubtitle: 'Palafolls ist eine Gemeinde im Hinterland des Maresme, bekannt für ihre vielen Campingplätze und Naturresorts. Nur 12 Minuten vom Hafen Blanes entfernt, ist sie der perfekte Ausgangspunkt für eine Bootstour an der Costa Brava. Mit dem Titulín oder mit Skipper ist das die ideale Aktivität für Camping-Familien, die etwas anderes suchen.',
        heroBadgeCar: '8 km / 12 Min mit dem Auto',
        heroBadgeTransport: 'Ganz in der Nähe von Blanes',
        heroBadgeExtra: 'Campingplatzgebiet',
        whyTitle: 'Warum ein Boot ab Blanes mieten, wenn Sie in Palafolls sind?',
        whyCard1Title: '12 Minuten vom Hafen entfernt',
        whyCard1Desc: 'Palafolls ist eine der Gemeinden, die dem Hafen von Blanes am nächsten liegt. Mit nur 8 km Entfernung können Sie morgens vom Campingplatz aufbrechen, ein paar Stunden an der Costa Brava fahren und rechtzeitig zum Mittagessen zurück sein. Es ist der perfekte Ausflug für einen anderen Urlaubstag.',
        whyCard2Title: 'Ideal für Camper',
        whyCard2Desc: 'Wenn Sie auf einem der Campingplätze in Palafolls wie La Masía, Neptuno oder den Bungalowanlagen der Gegend übernachten, ist das Mieten eines Bootes die Hauptattraktion, die Ihren Urlaub unvergesslich macht. Viele Familien von nahegelegenen Campingplätzen besuchen uns jede Saison.',
        whyCard3Title: 'Klare Preise, keine Überraschungen',
        whyCard3Desc: 'Pakete für 2, 4 oder 8 Stunden inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat nach tatsächlichem Verbrauch bezahlt.',
        whyCard4Title: 'Keine Vorkenntnisse erforderlich',
        whyCard4Desc: 'Bei der privaten Tour mit Skipper brauchen Sie weder Erfahrung noch Schein. Wenn Sie selbst fahren, erklären wir Ihnen vor dem Ablegen das Boot, die Grundregeln der Navigation und die schönsten Ecken.',
        townTitle: 'Palafolls: Campingplätze, Natur und Meer',
        townIntro: 'Palafolls verbindet die Ruhe eines Binnenlanddorfs mit der Nähe zum Meer. Sein breites Angebot an Campingplätzen und ländlichen Unterkünften zieht jeden Sommer Tausende europäischer Familien an. Ergänzen Sie Ihren Aufenthalt mit einem Tag auf dem Wasser in den schönsten Buchten der Costa Brava.',
        townCard1Title: 'Campingplatzgebiet',
        townCard1Desc: 'Camping La Masía, Neptuno und andere touristische Anlagen der Gegend ziehen Familien aus ganz Europa an. Ein Bootsausflug ist die perfekte Aktivität, um den Urlaub abzurunden.',
        townCard2Title: 'Wenige Minuten vom Meer entfernt',
        townCard2Desc: 'Obwohl Palafolls eine Binnengemeinde ist, sind die Strände von Blanes und Malgrat weniger als 10 Minuten entfernt. Der Hafen von Blanes ist Ihr Tor zur Costa Brava auf dem Seeweg.',
        townCard3Title: 'Natur und Schloss',
        townCard3Desc: 'Das Schloss von Palafolls und die Wanderwege der Gegend bieten ruhige Spaziergänge. Kombinieren Sie Natur im Binnenland mit der Aufregung, durch kristallklares Wasser zu fahren.',
        howTitle: 'Wie Sie von Palafolls zum Hafen Blanes gelangen',
        howCarTitle: 'Mit dem Auto (12 Minuten)',
        howCarDesc: 'Nehmen Sie von Palafolls aus die BV-6001 Richtung Blanes. Es sind nur 8 km zum Hafen von Blanes. Die Fahrt ist schnell und einfach, mit guter Beschilderung. Von den Campingplätzen der Gegend aus ist die Route noch direkter.',
        howTaxiTitle: 'Mit dem Taxi',
        howTaxiDesc: 'Ein Taxi von Palafolls zum Hafen Blanes kostet ca. 12-18 €. Es ist eine bequeme Option, wenn Sie kein eigenes Auto haben.',
        howTransportTitle: 'Mit dem Bus',
        howTransportDesc: 'Palafolls hat keinen Bahnhof, aber es gibt Buslinien, die mit Blanes verbinden. Die Fahrt dauert ca. 20 Minuten. Informieren Sie sich in der Hochsaison über die Fahrpläne der lokalen Linien, da die Frequenz im Sommer zunimmt.',
        howParkingTitle: 'Parken in Blanes',
        howParkingDesc: 'In der Nähe des Hafens von Blanes gibt es kostenlose Parkplätze. In der Hochsaison (Juli-August) empfehlen wir, früh anzureisen, um einen Parkplatz zu sichern.',
        destsTitle: 'Was können Sie mit dem Boot ab Blanes sehen?',
        destsIntro: 'Vom Hafen Blanes aus können Sie nach Norden fahren und die spektakuläre Küste der Costa Brava erkunden. Versteckte Buchten mit türkisfarbenem Wasser, mit Pinien bewachsene Klippen und die beeindruckende Silhouette von Tossa de Mar am Horizont. All das ist vom Boot aus für Sie erreichbar.',
        destLloret: 'Lloret de Mar - 25 Min',
        destTossa: 'Tossa de Mar - 30-45 Min',
        destBlanes: 'Buchten von Blanes',
        pricingTitle: 'Preise für Bootsvermietung',
        pricingIntro: 'Transparente Preise inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat bezahlt.',
        pricingNoLicTitle: 'Private Tour mit Skipper',
        pricingNoLicFrom: 'Ab {excursionBaja2h} € / 2 Stunden',
        pricingNoLicCapacity: 'Kapazität: bis zu 6 Personen, ohne Schein',
        pricingLicTitle: 'Boote mit Führerschein',
        pricingLicFrom: 'Ab {licBaja2h} € / 2 Stunden',
        pricingLicEngines: 'Motoren von 80 bis 115 PS',
        pricingLicCapacity: 'Kapazität: bis zu 7 Personen',
        pricingButton: 'Alle Preise und Boote ansehen',
        ctaTitle: 'Buchen Sie Ihr Boot ab Palafolls',
        ctaDesc: 'In 12 Minuten sind Sie im Hafen Blanes und bereit zum Ablegen. Der perfekte Ausflug von Ihrem Campingplatz aus. Kontaktieren Sie uns per WhatsApp, um zu buchen.',
        ctaButton: 'Per WhatsApp buchen',
        faqTitle: 'Häufig gestellte Fragen zur Bootsvermietung ab Palafolls',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'Wie weit ist Pineda de Mar vom Hafen Blanes entfernt?',
          answer: 'Pineda de Mar liegt 15 km vom Hafen Blanes entfernt, etwa 18 Minuten mit dem Auto über die N-II. Sie können auch mit dem RENFE-Zug Linie R1 in nur 12 Minuten vom Bahnhof Blanes anreisen.',
        },
        {
          question: 'Wie viel kostet es, ein Boot von Blanes aus zu mieten, wenn ich in Pineda de Mar bin?',
          answer: "Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper. Die Boote mit Schein gibt es als Pakete für 2, 4 oder 8 Stunden ab {licBaja2h} €, die private Tour mit Skipper ab {excursionBaja2h} € (2 Stunden). Treibstoff wird separat bezahlt.",
        },
        {
          question: 'Brauche ich einen Bootsführerschein, um ein Boot zu mieten?',
          answer: "Ja. Seit dem 1. Oktober 2026 (RD 1188/2025) brauchen Sie für jedes gemietete Motorboot einen Schein. Die Licencia de Navegación, das Titulín, genügt: an 1 Tag erhältlich, ohne Prüfung. Ohne Schein buchen Sie die private Tour mit Skipper: Er fährt, Sie genießen.",
        },
        {
          question: 'Kann ich mit öffentlichen Verkehrsmitteln von Pineda de Mar nach Blanes fahren?',
          answer: 'Ja, die RENFE-Linie R1 verbindet Pineda de Mar mit Blanes in 12 Minuten. Die Züge fahren in der Saison alle 30 Minuten. Der Bahnhof Blanes liegt etwa 10 Gehminuten vom Hafen entfernt.',
        },
        {
          question: 'Gibt es Bootsverleih direkt in Pineda de Mar?',
          answer: 'Nein, Pineda de Mar hat keinen Sporthafen mit Bootsverleih. Der nächstgelegene Hafen für das gesamte Alt Maresme (Malgrat, Santa Susanna, Pineda und Calella) ist der Hafen von Blanes, 18 Minuten mit dem Auto oder 12 Minuten mit dem R1-Zug.',
        },
        {
          question: 'Welche Buchten kann ich ab Blanes besuchen?',
          answer: 'Mit einem Boot für die Licencia de Navegación oder mit der privaten Tour mit Skipper besuchen Sie Cala Sant Francesc, Sa Forcanera, den Strand Santa Cristina, Cala Sa Boadella und den Strand von Fenals (südlich von Lloret) und können bis Tossa de Mar weiterfahren.',
        },
        {
          question: 'Kann ich eine Bootstour machen, ohne selbst zu fahren?',
          answer: 'Ja. Wenn Sie lieber nicht selbst fahren, buchen Sie die private Tour mit Skipper: Abfahrten vom Hafen von Blanes von 2 bis 8 Stunden, bis zu 6 Personen, mit Stopps zum Schwimmen und Schnorcheln in den Buchten. Kein Bootsführerschein nötig.',
        },
      ],
      seo: {
        title: "Bootsverleih Pineda de Mar | Hafen Blanes 18 Min | Schein oder Skipper",
        description: "Urlaub in Pineda de Mar? Der Hafen Blanes ist 18 Min entfernt. Seit dem 1. Oktober 2026 mieten Sie mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder fahren mit Skipper.",
        ogTitle: 'Bootsvermietung Pineda de Mar | 18 Min zum Hafen Blanes',
        ogDescription: 'Von Pineda de Mar zum Hafen Blanes in 18 Min. Mit Titulín oder mit Skipper.',
      },
      schema: {
        name: 'Bootsvermietung in der Nähe von Pineda de Mar',
        description: 'Mieten Sie Boote im Hafen Blanes, nur 18 Minuten von Pineda de Mar entfernt. Mit der Licencia de Navegación oder mit Skipper.',
      },
      breadcrumbName: 'Bootsvermietung Pineda de Mar',
      sections: {
        heroTitle: 'Bootsvermietung in der Nähe von Pineda de Mar',
        heroSubtitle: "Pineda de Mar ist eines der wichtigsten Urlaubsziele an der Küste des Maresme, mit Dutzenden Hotels und All-inclusive-Resorts. Der Hafen Blanes, nur 18 Minuten mit dem Auto oder 12 Minuten mit dem Zug entfernt, ist der nächste Bootsverleih. Genießen Sie die Costa Brava mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) oder mit Skipper.",
        heroBadgeCar: '15 km / 18 Min mit dem Auto',
        heroBadgeTransport: 'RENFE R1: 12 Min',
        heroBadgeExtra: 'Küste des Maresme',
        heroImageAlt: 'Türkisfarbenes Wasser der Costa Brava, 18 Minuten von Pineda de Mar entfernt, ab Hafen von Blanes',
        whyTitle: 'Warum ein Boot ab Blanes mieten, wenn Sie in Pineda de Mar sind?',
        whyCard1Title: 'Der nächstgelegene Hafen mit Bootsvermietung',
        whyCard1Desc: 'Pineda de Mar hat keinen Yachthafen oder Bootsvermietungsservice. Der Hafen von Blanes ist der nächstgelegene Punkt, wo Sie ein Boot mieten können, nur 15 km über die N-II entfernt. Wenn Sie in einem der vielen Hotels von Pineda übernachten, fahren Sie in weniger als 20 Minuten bereits durch das kristallklare Wasser der Costa Brava.',
        whyCard2Title: 'Mit Schein oder Skipper',
        whyCard2Desc: "Mit der Licencia de Navegación (an 1 Tag erhältlich, ohne Prüfung) fahren Sie unsere Boote für 6-7 Personen. Hat niemand in der Gruppe einen Schein, nimmt die private Tour mit Skipper bis zu 6 Personen mit.",
        whyCard3Title: 'Klare Preise, keine Überraschungen',
        whyCard3Desc: 'Pakete für 2, 4 oder 8 Stunden inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat nach tatsächlichem Verbrauch bezahlt.',
        whyCard4Title: 'Keine Vorkenntnisse erforderlich',
        whyCard4Desc: 'Bei der privaten Tour mit Skipper brauchen Sie weder Erfahrung noch Schein. Wenn Sie selbst fahren, erklären wir Ihnen vor dem Ablegen das Boot, die Grundregeln der Navigation und die schönsten Ecken.',
        townTitle: 'Pineda de Mar: Aktivitäten für Hotelgäste',
        townIntro: 'Pineda de Mar ist bekannt für sein breites Hotelangebot, mit zahlreichen Hotels und Resorts, die Familien aus ganz Europa anziehen. Wenn Sie während Ihres Urlaubs nach einer anderen Aktivität suchen, ist das Mieten eines Bootes und die Erkundung der Costa Brava vom Wasser aus ein unvergessliches Erlebnis, das Ihren Strandaufenthalt perfekt ergänzt.',
        townCard1Title: 'Hotelzone auf erstklassigem Niveau',
        townCard1Desc: 'Dutzende Hotels und All-Inclusive-Resorts in erster Strandlinie. Entfliehen Sie für ein paar Stunden, um das nautische Erlebnis zu genießen, das Ihren Urlaub einzigartig macht.',
        townCard2Title: 'Strand von Pineda',
        townCard2Desc: 'Über 1 km goldener Sandstrand mit allen Annehmlichkeiten. Kehren Sie nach dem Bootfahren zu Ihrem Hotel zurück und entspannen Sie am Meer.',
        townCard3Title: 'Perfekt für Familien',
        townCard3Desc: 'Pineda ist ein Familienziel schlechthin. Die private Tour mit Skipper ist ideal für einen Familienausflug an der Küste: Der Skipper fährt, Sie genießen.',
        howTitle: 'Wie Sie von Pineda de Mar zum Hafen Blanes gelangen',
        howCarTitle: 'Mit dem Auto (18 Minuten)',
        howCarDesc: 'Nehmen Sie die N-II in nördlicher Richtung nach Blanes. Es sind 15 km bequeme und direkte Fahrt. Von den meisten Hotels in Pineda de Mar erreichen Sie den Hafen von Blanes in ca. 18 Minuten. Die Fahrt führt entlang der Küste und ist sehr angenehm.',
        howTaxiTitle: 'Mit dem Taxi',
        howTaxiDesc: 'Ein Taxi von Pineda de Mar zum Hafen Blanes kostet ca. 20-25 €. Es ist eine gute Option, wenn Sie kein Auto haben oder sich nicht um das Parken kümmern möchten.',
        howTransportTitle: 'Mit dem RENFE-Zug (12 Minuten)',
        howTransportDesc: 'Die R1-Linie der RENFE Rodalies verbindet Pineda de Mar mit Blanes in nur 12 Minuten. Die Züge fahren in der Hochsaison alle 30 Minuten. Vom Bahnhof Blanes aus ist der Hafen ca. 10-15 Gehminuten über die Strandpromenade entfernt.',
        howParkingTitle: 'Parken in Blanes',
        howParkingDesc: 'In der Nähe des Hafens von Blanes gibt es kostenlose Parkplätze. In der Hochsaison (Juli-August) empfehlen wir, früh anzureisen oder den Zug als bequeme und schnelle Alternative in Betracht zu ziehen.',
        destsTitle: 'Was können Sie mit dem Boot ab Blanes sehen?',
        destsIntro: 'Vom Hafen Blanes fahren Sie nach Norden entlang der spektakulären Costa Brava. Entdecken Sie versteckte Buchten, beeindruckende Klippen und mittelalterliche Orte wie Tossa de Mar. Mit der Licencia de Navegación oder mit Skipper erreichen Sie die schönsten Buchten der Gegend und sogar Tossa.',
        destLloret: 'Lloret de Mar - 25 Min',
        destTossa: 'Tossa de Mar - 30-45 Min',
        destBlanes: 'Buchten von Blanes',
        pricingTitle: 'Preise für Bootsvermietung',
        pricingIntro: 'Transparente Preise inkl. MwSt., Liegeplatz, Reinigung und Versicherung. Treibstoff wird bei allen Booten separat bezahlt.',
        pricingNoLicTitle: 'Private Tour mit Skipper',
        pricingNoLicFrom: 'Ab {excursionBaja2h} € / 2 Stunden',
        pricingNoLicCapacity: 'Kapazität: bis zu 6 Personen, ohne Schein',
        pricingLicTitle: 'Boote mit Führerschein',
        pricingLicFrom: 'Ab {licBaja2h} € / 2 Stunden',
        pricingLicEngines: 'Motoren von 80 bis 115 PS',
        pricingLicCapacity: 'Kapazität: bis zu 7 Personen',
        pricingButton: 'Alle Preise und Boote ansehen',
        ctaTitle: 'Buchen Sie Ihr Boot ab Pineda de Mar',
        ctaDesc: 'In 18 Minuten sind Sie im Hafen Blanes und bereit zum Ablegen. Kontaktieren Sie uns per WhatsApp, um Ihr Boot zu buchen und ein einzigartiges Erlebnis an der Costa Brava zu erleben.',
        ctaButton: 'Per WhatsApp buchen',
        faqTitle: 'Häufig gestellte Fragen zur Bootsvermietung ab Pineda de Mar',
      },
    },
    newsletter: {
      title: 'Kostenloser Führer zu geheimen Buchten',
      subtitle: 'Erhalten Sie unseren Führer mit den 10 besten Buchten der Costa Brava, die nur per Boot erreichbar sind',
      placeholder: 'Ihre E-Mail',
      button: 'Kostenlosen Führer senden',
      success: 'Führer gesendet! Prüfen Sie Ihre E-Mail.',
      error: 'Fehler beim Senden. Bitte erneut versuchen.',
    },
  },
  activitiesSection: {
    title: "Mehr als Boot: Jetski und eFoil",
    subtitle: "Steuern Sie einen Jetski in Blanes oder schweben Sie mit dem eFoil über das Wasser. Ohne Führerschein und ohne Vorkenntnisse: Wir erklären Ihnen vor dem Start alles.",
    subtitleShort: "Jetski oder eFoil in Blanes.\nOhne Führerschein, ohne Erfahrung:\nwir erklären alles vor dem Start.",
  },
  titulinSection: {
    title: "Was der Titulín ist und welche Boote Sie fahren dürfen",
    subtitle: "Einsteiger-Bootsschein: 6 Stunden an einer zugelassenen Schule, ohne Prüfung und lebenslang gültig. Damit steuern Sie unsere drei Boote mit Lizenz.",
    ctaPrimary: "Was ist der Titulín?",
    captainedLine: "Lieber nicht selbst steuern?",
    captainedCta: "Mit professionellem Skipper hinausfahren",
  },
  businessLinesSection: {
    title: "Such dir aus, wie du fahren willst",
    subtitle:
      "Stundenweise, mit Monatsbeitrag als Mitglied oder lernend für den Bootsführerschein.",
    tiles: [
      {
        name: "Bootsverleih",
        status: "Mit Führerschein oder Skipper\nStundenweise ab dem Hafen von Blanes",
        statusShort: "Mit Führerschein oder Skipper\nStundenweise ab Blanes",
        cta: "Flotte ansehen",
        imageAlt: "Mietboot vor Anker in einer Bucht der Costa Brava",
      },
      {
        name: "Boat Club",
        status: "Geteiltes Boot ab 220 € im Monat\nWarteliste offen!",
        statusShort: "Geteiltes Boot ab 220 €/Monat\nWarteliste offen!",
        cta: "Boat Club ansehen",
        imageAlt: "Steuerstand eines Boots im Hafen von Blanes",
      },
      {
        name: "Nautikschule",
        status: "Demnächst im Hafen von Blanes\nNoch keine Anmeldung und keine offenen Plätze",
        statusShort: "Demnächst in Blanes\nNoch keine Anmeldung",
        cta: "Schule ansehen",
        imageAlt: "Hände am Steuer eines fahrenden Boots",
      },
    ],
  },
  extrasSection: {
    title: "Extras für Ihren Tag auf dem Meer",
    subtitle: "Buchen Sie sie zu jedem Boot der Flotte dazu, bei der Reservierung oder im Hafen. Gleicher Preis auf allen Booten.",
    packsTitle: "Sparpakete",
    packSaving: "Statt {price} einzeln",
  },
};
