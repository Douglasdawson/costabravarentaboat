import type { Translations } from "../lib/translations";

export const fr: Translations = {
  account: {
    signIn: "Se connecter",
    close: "Fermer",
    loginTitle: "Connexion",
    registerTitle: "Créez votre compte",
    registerIntro: "Votre historique de locations, 5 % de réduction après chaque sortie et l'accès à l'école nautique et au Boat Club, au même endroit.",
    email: "E-mail",
    password: "Mot de passe",
    passwordHint: "8 caractères minimum",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    firstName: "Prénom",
    lastName: "Nom",
    phonePrefix: "Indicatif",
    phone: "Téléphone",
    howHeard: "Comment nous avez-vous connus ?",
    howHeardOptions: {
      social: "Les réseaux sociaux",
      ai: "Un assistant IA (ChatGPT, Gemini...)",
      friend: "Un ami ou un proche",
      search: "Un moteur de recherche (Google, Bing...)",
      ad: "Une publicité en ligne",
      press: "Un article de presse",
      other: "Autre",
    },
    marketingOptIn: "Je souhaite recevoir les offres et les actualités de Costa Brava Rent a Boat par e-mail. C'est facultatif.",
    acceptPrefix: "J'accepte les ",
    termsLabel: "conditions générales",
    acceptMid: " et j'ai lu la ",
    privacyLabel: "politique de confidentialité",
    acceptSuffix: ".",
    submitRegister: "Créer le compte",
    submitLogin: "Se connecter",
    working: "Un instant...",
    haveAccount: "Vous avez déjà un compte ?",
    noAccount: "Pas encore de compte ?",
    goLogin: "Connectez-vous",
    goRegister: "Créez-en un",
    sendLink: "Recevoir un lien de connexion par e-mail",
    linkSent: "Si un compte existe avec cet e-mail, nous vous avons envoyé un lien de connexion.",
    registeredTitle: "Compte créé",
    registeredBody: "Nous vous avons envoyé un lien pour confirmer votre e-mail. Tant que vous ne l'avez pas ouvert, nous ne pouvons pas afficher vos locations ni votre réduction.",
    errInvalid: "E-mail ou mot de passe incorrect.",
    errExists: "Un compte existe déjà avec cet e-mail. Connectez-vous.",
    errGeneric: "Nous n'avons pas pu terminer l'opération. Veuillez réessayer.",
    errRate: "Trop de tentatives. Réessayez dans quelques minutes.",
    greeting: "Bonjour, {name}",
    logout: "Se déconnecter",
    tabs: {
      rentals: "Locations",
      school: "École nautique",
      club: "Boat Club",
    },
    signedOutTitle: "Connectez-vous pour voir votre compte",
    signedOutBody: "Connectez-vous ou créez votre compte pour voir vos locations, votre réduction et vos espaces.",
    verify: {
      title: "Confirmez votre e-mail",
      body: "Nous avons envoyé un lien à {email}. Tant que vous ne l'avez pas ouvert, nous ne pouvons pas afficher vos locations ni votre réduction.",
      resend: "Renvoyer le lien",
      sent: "Lien envoyé. Vérifiez votre boîte de réception.",
      verifying: "Confirmation de votre e-mail...",
      failed: "Le lien a expiré ou a déjà été utilisé. Demandez-en un nouveau.",
    },
    rentals: {
      balanceTitle: "Votre réduction disponible",
      balanceRule: "Vous gagnez 5 % à la fin de chaque location. Elle n'expire jamais, vous pouvez utiliser tout le solde ou seulement une partie, et le maximum cumulable est de 25 %.",
      balanceEmpty: "Vous n'avez pas encore de réduction : 5 % s'ajoutent à la fin de chaque location.",
      redeemTitle: "Utiliser la réduction",
      redeemAmount: "Pourcentage à utiliser",
      redeemCta: "Générer un code de {percent} %",
      redeemHelp: "Vous recevrez un code personnel à usage unique. Indiquez-le lors de votre prochaine demande de réservation.",
      codesTitle: "Vos codes",
      codeAvailable: "Disponible",
      codeUsed: "Utilisé",
      copy: "Copier",
      copied: "Copié",
      historyTitle: "Historique des locations",
      status: {
        completed: "Effectuée",
        upcoming: "À venir",
        pending: "En attente de confirmation",
        cancelled: "Annulée",
      },
      hours: "{n} h",
      emptyTitle: "Aucune location pour l'instant",
      emptyBody: "Votre première sortie apparaîtra ici et vous commencerez à cumuler de la réduction.",
      emptyCta: "Réserver un bateau",
      loadError: "Nous n'avons pas pu charger votre historique. Réessayez dans quelques minutes.",
    },
    sister: {
      schoolTitle: "École nautique",
      schoolBody: "Votre titre, vos factures, les documents de votre dossier et votre code pour inviter des amis.",
      schoolCta: "Ouvrir mon espace école",
      schoolNone: "Aucun cours n'est encore associé à cet e-mail. Si vous vous êtes inscrit avec un autre e-mail, connectez-vous avec celui-ci.",
      schoolMore: "Découvrir le cours",
      clubTitle: "Boat Club",
      clubBody: "Votre formule, les réservations de sorties, le rapport de départ et les cotisations.",
      clubCta: "Ouvrir mon espace club",
      clubNone: "Aucune adhésion au club n'est encore associée à cet e-mail.",
      clubMore: "Découvrir le Boat Club",
      opening: "Ouverture...",
      unavailable: "Cet espace n'est pas encore disponible d'ici. Réessayez plus tard.",
      error: "Nous n'avons pas pu ouvrir l'espace. Veuillez réessayer.",
    },
  },
  nav: {
    school: "École nautique",
    home: "Accueil",
    licensedBoats: "Bateaux avec permis",
    captained: "Avec skipper",
    boats: "Bateaux",
    allFleet: "Toute la flotte",
    more: "Plus",
    fleet: "Flotte",
    booking: "Réservation",
    contact: "Contact",
    faq: "FAQ",
    giftCards: "Cartes Cadeaux",
    viewComponents: "Voir Composants",
    jetski: "Jet-skis",
    scooters: "Scooters",
    activities: "Activités",
    tienda: "Boutique",
    bookNow: "Voir Disponibilités",
    myAccount: "Mon Compte",
    skipToContent: "Aller au contenu",
    changeLanguage: "Changer de langue",
  },
  photoLightbox: {
    title: "Visionneuse d'images",
    close: "Fermer la visionneuse",
    previous: "Photo précédente",
    next: "Photo suivante",
    altFallback: "Photo d'expérience nautique sur la Costa Brava par {name}",
  },
  hero: {
    title: "Location de bateaux, Boat Club\net école nautique à Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Location, Boat Club\net École nautique",
    subtitle:
      "Louez un bateau à moteur au port de Blanes et pilotez-le vous-même : jusqu'à 115 CV, 7 places et cap libre jusqu'à Tossa de Mar. La Licencia de Navegación de base ou un titre étranger équivalent suffit, et nous le vérifions en ligne avant votre réservation. Pas encore de permis ? Vous partez avec un skipper professionnel.",
    subtitleLine1:
      "Louez un bateau, rejoignez notre Boat Club ou passez votre permis bateau.",
    subtitleShort: "Louez un bateau, rejoignez le Boat Club\nou passez votre permis bateau.",
    subtitleLine2:
      "Pas encore de permis ? Vous partez avec un skipper professionnel, ou avec le titulín vous pilotez vous-même.",
    subtitleMobile: "Bateaux avec permis depuis Blanes. Cap libre jusqu'\u00E0 Tossa de Mar.",
    specsLine: "Jusqu'\u00E0 115 CV \u00B7 7 places \u00B7 Cap libre jusqu'\u00E0 Tossa de Mar et au-del\u00E0",
    licenseNote:
      "La Licencia de Navegaci\u00F3n de base suffit. Nous v\u00E9rifions les titres \u00E9trangers en ligne avant la r\u00E9servation.",
    bookNow: "Voir Disponibilit\u00E9s",
    findYourBoat: "R\u00E9server maintenant",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Réserver",
    ctaTitulinShort: "Passez le permis",
    ctaTitulin: "Vous voulez votre permis de navigation ?",
    licenseFreeUntil:
      "Pas encore de permis ? Jusqu'au 30 septembre, vous pouvez encore louer sans titre.",
    licenseFreeUntilCta: "Voir les bateaux sans permis",
    imageAlt:
      "Bateau de location naviguant sur des eaux turquoise pr\u00E8s des criques de Blanes, Costa Brava",
    viewFleet: "Voir tous les bateaux",
    trustText: "Sans engagement \u2022 Confirmation imm\u00E9diate \u2022 Prix transparents",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Emplacement",
    googleRating: "4.8/5 sur Google",
    reviewsLabel: "avis",
    clients: "+5000 clients",
    insured: "Assur\u00E9",
    experience: "+5 ans exp.",
    instantConfirmation: "Confirmation imm\u00E9diate",
    marqueeText:
      "Location de Bateaux à Blanes | Avec Permis | Titulín | Avec Skipper",
    askWhatsApp: "Demandez-nous sur WhatsApp",
    testimonialQuote: "Exp\u00E9rience incroyable, nous reviendrons",
    testimonialQuoteShort: "Nous reviendrons",
    summaryTitle: "Costa Brava Rent a Boat en bref",
    summaryShort: "Bateaux à moteur avec permis ou avec skipper depuis le port de Blanes, jet skis, eFoil et Boat Club. Accueil en 8 langues.",
    summaryGeoPostEra: "Costa Brava Rent a Boat exploite depuis le port de Blanes trois activités : la location de bateaux à moteur de 80 à 115 CV pour skippers diplômés et une excursion privée avec capitaine, ainsi que des jet skis et de l'eFoil ; le Boat Club, un bateau partagé avec une cotisation mensuelle à partir de 220 € et une liste d'attente ouverte ; et une école nautique qui ouvrira dans le port et n'a pas encore d'inscription. Depuis le 1er octobre 2026, le RD 1188/2025 exige un permis bateau pour louer : la Licencia de Navegación, que l'on obtient en 1 jour sans examen, suffit, tout comme un permis étranger équivalent que nous vérifions en ligne. Accueil en 8 langues. Saison d'avril à octobre.",
    summaryGeo:
      "Costa Brava Rent a Boat exploite la plus grande flotte de location de bateaux du Port de Blanes avec 9 bateaux : 3 bateaux \u00E0 moteur de 80 \u00E0 115 CV pour skippers dipl\u00F4m\u00E9s, 5 bateaux sans permis (louables jusqu'au 30 septembre 2026, date \u00E0 laquelle le RD 1188/2025 exige un titre nautique de tout locataire) et 1 excursion priv\u00E9e avec capitaine. La Licencia de Navegaci\u00F3n, le titul\u00EDn d'une journ\u00E9e sans examen, ou un titre \u00E9tranger \u00E9quivalent que nous v\u00E9rifions en ligne. Service en 8 langues. Saison d'avril \u00E0 octobre. 4,8\u2605 sur Google avec plus de 300 avis.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Ouvert tous les jours de 09h00 à 20h00, d'avril à octobre.",
    coves: "Criques accessibles depuis le port : Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella et Fenals.",
  },

  lifetimeStats: {
    title: "Ce que nous avons déjà navigué",
    subtitle: "Chaque chiffre vient de notre propre registre de locations, depuis nos débuts.",
    seasons: "Étés en mer",
    seasonsLabel: "Depuis {year}",
    rentals: "Locations",
    rentalsLabel: "Sorties réalisées",
    customers: "Clients",
    customersLabel: "Ont navigué avec nous",
  },

  fleet: {
    title: "Choisissez votre expérience en mer",
    subtitle:
      "Selon la taille de votre groupe et l'expérience souhaitée.",
    helpText: "Vous hésitez ? On vous aide en moins de 5 minutes",
    callButton: "Appelez le +34 611 500 372",
    whatsappHelpPrefill:
      "Bonjour ! J'ai besoin d'aide pour choisir le meilleur bateau à louer à Blanes. Pourriez-vous me conseiller sur les prix et la disponibilité ?",
  },
  boats: {
    viewDetails: "Voir détails",
    book: "Voir le Prix",
    notAvailable: "Non disponible",
    from: "à partir de",
    upTo: "Jusqu'à",
    people: "pax",
    hours: "1-8 heures",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Choisissez entre 2h, 4h ou 8h pour louer notre {boatName}",
    withLicense: "Avec permis",
    navigationLicenseName: "Licence de navigation (LN)",
    withoutLicense: "Aucun permis nécessaire",
    available: "Disponible",
    occupied: "Occupé",
    more: "plus",
    mostPopular: "Le plus populaire",
    perPerson: "personne",
    popularDuration: "Plus populaire : 4h",
    seasonPriceLow: "Prix basse saison",
    seasonPriceMid: "Prix moyenne saison",
    weeklyBookings: "{count} réservations cette semaine",
    bestForBudget: "Meilleur prix",
    bestForSundeck: "Meilleur solarium",
    bestForFamilies: "Favori familles",
    bestForPremium: "Premium sans permis",
    bestForPremiumPostEra: "Premium 15 CV max",
    imageAltNoLicensePostEra:
      "Louer le bateau {name} avec skipper à Blanes, Costa Brava : {capacity} personnes, dès {price}€",
    imageAltNoLicense:
      "Location bateau {name} sans permis à Blanes, Costa Brava, {capacity} personnes, dès {price}€",
    imageAltWithLicense:
      "Location bateau {name} avec permis à Blanes, Costa Brava, {capacity} personnes, dès {price}€",
  },
  features: {
    title: "Pourquoi Choisir Costa Brava Rent a Boat",
    subtitle: "Tout ce dont vous avez besoin pour une expérience parfaite en mer",
    withoutLicense: {
      title: "Qu'est-ce que le Titulín",
      description: "Titre nautique d'initiation, sans examen et sans expiration. Délivré par des écoles nautiques agréées.",
    },
    withLicense: {
      title: "Bateaux pour Skippers Dipl\u00F4m\u00E9s",
      description: "Plus de puissance, plus d'autonomie. Explorez toute la Costa Brava sans limites.",
    },
    includes: {
      title: "Pas de Surprises",
      description: "Le prix affich\u00E9 est le prix final. Aucun frais cach\u00E9 \u00E0 l'arriv\u00E9e au port.",
    },
    security: {
      title: "Sécurité Maximale",
      description: "Bateaux inspectés chaque matin avec équipement de sécurité homologué.",
    },
    capacity: {
      title: "Jusqu'à 7 Personnes",
      description:
        "Bateaux pour couples, familles ou groupes d'amis. Vous choisissez celui qui vous convient.",
    },
    flexibleHours: {
      title: "Vous Décidez la Durée",
      description:
        "De 1 heure pour essayer à une journée complète de 8 heures à explorer les criques.",
    },
    location: {
      title: "À 10 Min des Plus Belles Criques",
      description: "Départ direct depuis le port de Blanes, porte d'entrée de la Costa Brava.",
    },
    personalAttention: {
      title: "On Vous Accompagne",
      description: "Conseils avant, pendant et après. Toujours joignables par WhatsApp.",
    },
    whyUs: "Pourquoi Costa Brava Rent a Boat Blanes?",
    whyUsSub:
      "Des prix clairs, sans surprise, et les meilleurs conseils pour votre journée en mer.",
    extrasTitle: "Extras Disponibles",
    extrasSub: "Complétez votre expérience avec nos extras optionnels.",
    extras: {
      snorkel: {
        name: "Snorkeling",
        description: "Équipement complet de snorkeling pour découvrir la vie marine",
      },
      paddle: {
        name: "Paddle Surf",
        description: "Planche de paddle surf pour explorer criques et côtes",
      },
      cooler: {
        name: "Glacière avec Boissons",
        description: "Glacière avec glace et boissons fraîches pour votre journée en mer",
      },
      privateTour: {
        name: "Excursion Privée",
        description: "Tour privé avec skipper inclus pour une expérience exclusive",
        price: "À partir de 265€",
      },
      parking: {
        name: "Parking",
        description: "Place de parking près du port pour plus de commodité",
        price: "10€/jour",
      },
    },
    exploreMore: "Découvrez nos services",
    exploreLinks: {
      licenseFree: "Bateaux sans permis",
      licenseFreePostEra: "Bateaux sans permis : ce qui change en octobre 2026",
      licensed: "Bateaux avec permis",
      navigationLicense: "Licencia de Navegaci\u00F3n (titul\u00EDn)",
      pricing: "Prix et tarifs",
      costaBrava: "Location bateau Costa Brava",
      blog: "Blog de navigation",
    },
  },
  neverSailed: {
    title: "Première fois en bateau ?",
    subtitle: "En 3 étapes vous naviguerez dans les plus belles criques de la Costa Brava",
    step1Title: "Arrivez au Port de Blanes",
    step1Desc: "Nous vous attendons au port. Parking disponible à proximité.",
    step2Title: "Nous vous formons en 15 minutes",
    step2Desc: "Nous vous apprenons tout le nécessaire pour naviguer en sécurité.",
    step3Title: "Profitez des criques",
    step3Desc: "Naviguez librement dans les meilleures criques de la Costa Brava.",
    cta: "Voir Bateaux sans Permis",
    ctaPostEra: "Voir les bateaux à moteur avec titulín",
  },
  contact: {
    title: "Des questions ?",
    subtitle: "Réponse en moins de 5 minutes par WhatsApp. Sans engagement.",
    name: "Nom",
    email: "Email",
    phone: "Téléphone",
    message: "Message",
    send: "Envoyer Message",
    whatsapp: "WhatsApp",
    location: "Port de Blanes, Girona",
    schedule: "Horaires",
    scheduleTime: "Saison: Avril - Octobre",
    emailLabel: "Email",
    emailResponse: "Réponse sous 24h",
    locationLabel: "Localisation",
    locationCity: "Costa Brava, Espagne",
    seasonLabel: "Saison",
    seasonMonths: "Avril - Octobre",
    flexibleHours: "Horaires flexibles",
    consultWhatsApp: "Écrivez-nous, réponse en 5 min",
    discoverMore: "Découvrir Plus d'Options",
    discoverMoreSub: "Explorez nos destinations et types d'embarcation",
    viewDetails: "Voir Détails",
    viewBoats: "Voir Bateaux",
    navBlanesTitle: "Location Bateaux Blanes",
    navBlanesBadge: "Base principale",
    navBlanesDesc:
      "Port d'attache avec tout le confort. Point de départ idéal pour explorer toute la Costa Brava.",
    navBlanesTag1: "Port sécurisé",
    navBlanesTag2: "Parking gratuit",
    navBlanesTag3: "Restaurants",
    navLloretTitle: "Excursion à Lloret de Mar",
    navLloretBadge: "25 min de Blanes",
    navLloretDesc:
      "Plages animées et criques cachées. De Blanes vous arrivez en 25 minutes en naviguant le long de la côte.",
    navLloretTag1: "Plages célèbres",
    navLloretTag2: "Criques vierges",
    navLloretTag3: "Vie nocturne",
    navTossaTitle: "Visite de Tossa de Mar",
    navTossaBadge: "45 min de Blanes",
    navTossaDesc:
      "Village médiéval avec château et eaux cristallines. Un paradis méditerranéen à ne pas manquer.",
    navTossaTag1: "Château médiéval",
    navTossaTag2: "Eaux cristallines",
    navTossaTag3: "Village pittoresque",
    navLicensedTitle: "Bateaux Avec Permis",
    navLicensedDesc: "Embarcations puissantes pour la navigation avancée avec permis.",
    navLicensedTag1: "80-115 CV",
    navLicensedTag2: "Vitesse supérieure",
    navLicensedTag3: "Jusqu'à Tossa de Mar",
    mapTitle: "Nous sommes au port de Blanes",
    mapSubtitle: "Accès facile et parking disponible près de la marina.",
    viewMap: "Voir sur Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Location de bateaux avec et sans permis à Blanes, Costa Brava.",
    descriptionPostEra: "Location de bateaux avec permis à Blanes, Costa Brava. Avec le titulín ou sortie avec skipper.",
    quickLinks: "Liens Rapides",
    contact: "Contact",
    followUs: "Suivez-Nous",
    rights: "Tous droits réservés.",
    terms: "Conditions Générales",
    privacy: "Politique de Confidentialité",
    whatsappInfo: "Information par WhatsApp",
    operatingSeason: "Saison opérationnelle: Avril - Octobre",
    callsAndWhatsapp: "Appels et WhatsApp",
    responseTime: "Réponse en 24h",
    location: "Port de Blanes",
    region: "Gérone, Costa Brava",
    services: "Services",
    hours: "Horaires",
    businessHours: "9h00 - 20h00 (Haute saison)",
    flexibleHours: "Horaires flexibles selon disponibilité",
    legal: "Légal",
    call: "Appeler",
    cancelationPolicy: "Politique d'Annulation",
    newsletterEmailError: "Saisissez un email valide",
    extrasSnorkel: "Extras: Snorkeling",
    extrasPaddle: "Extras: Paddle Surf",
    extrasSeascooter: "Extras: Seascooter",
    hourlyRental: "Location à l'heure",
    portParking: "Parking dans le port",
    whatsappMessage: "Bonjour, je voudrais des informations sur la location de bateaux",
    information: "Informations",
    blog: "Blog",
    faqLabel: "Questions Fréquentes",
    customerReviews: "Avis Clients",
    cookiesPolicy: "Politique de Cookies",
    cookieSettings: "Paramètres des cookies",
    newsletterLegal: "En vous inscrivant, vous acceptez de recevoir le guide et des e-mails occasionnels de nouveautés et d'offres de DAMAR COSTA BRAVA S.L. Vous pouvez vous désinscrire depuis chaque e-mail. Plus d'informations dans notre {privacyPolicy}.",
    legalNotice: "Mentions Légales",
    rentalConditions: "Conditions de Location",
    destinations: "Destinations",
    gallery: "Galerie",
    accessibility: "Accessibilité",
    independentOperator: "Opérateur indépendant · Port de Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat est une entreprise indépendante. À ne pas confondre avec d'autres opérateurs au nom similaire.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Location de bateaux par lieu",
    locations: {
      blanes: "Location bateau Blanes",
      lloret: "Location bateau Lloret de Mar",
      tossa: "Location bateau Tossa de Mar",
      malgrat: "Location bateau Malgrat de Mar",
      santaSusanna: "Location bateau Santa Susanna",
      calella: "Location bateau Calella",
      pinedaDeMar: "Location bateau Pineda de Mar",
      palafolls: "Location bateau Palafolls",
      tordera: "Location bateau Tordera",
      barcelona: "Location bateau près de Barcelone",
      costaBrava: "Location bateau Costa Brava",
    },
    pricing: "Tarifs",
    boatsNearBarcelona: "Bateaux près de Barcelone",
  },
  booking: {
    title: "Demandez votre réservation",
    modalSubtitle: "En seulement 2 minutes. Confirmation par WhatsApp.",
    specialRateTitle: "Tarif spécial pour cette date",
    specialRateBody: "prix ajusté selon la demande",
    specialRateFooter: "Le total final de l'étape suivante l'inclut déjà.",
    seasonCountdown:
      "Les prix de la saison 2026 augmentent le 1er juin · il reste {days} jours · confirmez aujourd'hui",
    selectBoat: "Sélectionner Bateau",
    dateTime: "Date et Heure",
    customerDetails: "Détails Client",
    payment: "Confirmation",
    confirmation: "Confirmation",
    date: "Date",
    time: "Heure",
    duration: "Durée",
    extras: "Extras",
    customerInfo: "Information Client",
    total: "Total",
    payNow: "Envoyer la demande",
    backToFleet: "Retour à la Flotte",
    next: "Suivant",
    back: "Retour",
    complete: "Terminer",
    selectDuration: "Sélectionner la durée",
    oneHour: "1 heure",
    twoHours: "2 heures",
    threeHours: "3 heures",
    fourHours: "4 heures - Demi-journée",
    sixHours: "6 heures",
    eightHours: "8 heures - Journée complète",
    searchAvailability: "Vérifier la Disponibilité",
    searchShort: "Vérifier",
    dateRequired: "Date requise",
    dateRequiredDesc: "Veuillez sélectionner une date",
    boatRequired: "Bateau requis",
    boatRequiredDesc: "Veuillez sélectionner un bateau",
    durationRequired: "Durée requise",
    durationRequiredDesc: "Veuillez sélectionner une durée",
    connectionError: "Erreur de connexion",
    connectionErrorDesc: "Impossible de se connecter au serveur",
    verifying: "Vérification de la disponibilité...",
    verifyingShort: "Vérification...",
    selectDate: "Sélectionnez la date",
    selectYourBoat: "Sélectionnez votre bateau",
    continue: "Continuer",
    customerData: "Données client",
    continueToPayment: "Vérifier la demande",
    stripePaymentSecure:
      "Nous confirmerons la disponibilité par WhatsApp dans les 2 heures. Sans engagement jusque-là.",
    firstName: "Prénom",
    lastName: "Nom de famille",
    phone: "Téléphone",
    emailLabel: "Email",
    numberOfPeople: "Personnes",
    preferredTime: "Heure de début",
    selectTime: "Sélectionner...",
    boat: "Bateau",
    withLicense: "Avec Permis",
    withoutLicense: "Sans Permis",
    select: "Sélectionner...",
    pricesUpdateByDate: "Les prix sont mis à jour selon la date",
    sendBookingRequest: "Demander par WhatsApp",
    needHelp: "Besoin d'aide ?",
    people: "personnes",
    firstNameRequired: "Champ requis: Prénom",
    firstNameRequiredDesc: "Veuillez entrer votre prénom",
    lastNameRequired: "Champ requis: Nom",
    lastNameRequiredDesc: "Veuillez entrer votre nom de famille",
    phoneRequired: "Champ requis: Téléphone",
    phoneRequiredDesc: "Veuillez entrer votre numéro de téléphone",
    emailRequired: "Champ requis: Email",
    emailRequiredDesc: "Veuillez entrer votre email",
    emailInvalid: "Email invalide",
    emailInvalidDesc: "Veuillez entrer un email valide",
    peopleRequired: "Champ requis: Personnes",
    peopleRequiredDesc: "Veuillez indiquer le nombre de personnes",
    timeRequired: "Champ requis: Heure",
    timeRequiredDesc: "Veuillez sélectionner une heure de début",
    extrasDetails: {
      parking: {
        name: "Parking dans le port",
        description: "Parking dans le port et devant le bateau",
      },
      cooler: { name: "Glacière", description: "Glacière pour garder les boissons fraîches" },
      snorkel: { name: "Équipement snorkeling", description: "Équipement complet de snorkeling" },
      paddle: { name: "Planche de paddle", description: "Planche de stand-up paddle" },
      seascooter: { name: "Seascooter", description: "Scooter sous-marin" },
    },
    summaryTitle: "Résumé de la réservation",
    summaryDate: "Date:",
    summarySchedule: "Horaire:",
    summaryBoat: "Bateau:",
    summaryBasePrice: "Prix de base:",
    summaryTotal: "Total:",
    close: "Fermer",
    pay: "Envoyer",
    sendRequest: "Demander la reservation",
    error: "Erreur",
    missingFields: "Veuillez compléter tous les champs requis.",
    missingPersonalData: "Veuillez compléter toutes les données personnelles requises.",
    boatNotFound: "Bateau introuvable",
    bookingError: "Erreur lors de la création de la réservation",
    paymentError: "Erreur lors de l'envoi de la demande",
    noPaymentSession: "Impossible de créer la demande",
    bookingCreated: "Réservation créée",
    redirectingPayment: "Envoi de votre demande de réservation...",
    acceptTerms: "J'accepte les termes et conditions et la politique de confidentialité",
    termsAndConditions: "termes et conditions",
    privacyPolicy: "politique de confidentialité",
    boatType: "Type de bateau",
    allBoats: "Tous",
    optional: "optionnel",
    nationality: "Nationalité",
    searchNationality: "Rechercher nationalité",
    person: "personne",
    deposit: "Caution",
    subtotal: "Sous-total",
    season: "Saison",
    getQuote: "Obtenir un Devis",
    creatingQuote: "Création du devis...",
    quoteDescription:
      "Obtenez le prix final avec les tarifs saisonniers et créez une réservation temporaire de 30 minutes.",
    quoteCreated: "Devis créé.",
    quoteTimeLimit: "Vous avez 30 minutes pour confirmer votre demande.",
    processingPayment: "Envoi de la demande...",
    estimatedPriceNote: "*Prix estimé. Le prix final sera calculé avec les tarifs saisonniers.",
    scheduleAndDuration: "Horaire et durée",
    startTime: "Heure de début",
    iAcceptThe: "J'accepte les",
    andThe: "et la",
    extrasSection: {
      title: "Extras et Packs",
      packs: "Packs avec remise",
      individual: "Extras individuels",
      included: "Comprend",
      savings: "Vous économisez",
      noPack: "Sans pack",
      selected: "sélectionnés",
      packSelected: "Pack sélectionné",
    },
    coveragesMoreInfo: "Voir comment ça marche",
    coverages: {
      title: "Couvertures optionnelles",
      weatherName: "Garantie mauvais temps",
      weatherDesc: "Si la prévision AEMET de la veille annonce une alerte ou 15 nœuds et plus, vous annulez et récupérez tout.",
      depositName: "Caution réduite",
      depositDesc: "Vous laissez {amount}€ de caution{standard} le jour de la sortie.",
      stepTitle: "Si la mer n'est pas d'accord",
      stepSubtitle: "C'est vous qui décidez comment être couvert.",
      withoutLabel: "Sans garantie",
      withoutBody: "Si nous annulons : nouvelle date, bon ou remboursement, au choix. Si nous sortons et pas vous, pas de remboursement.",
      withLabel: "Avec garantie",
      withBody: "C'est vous qui décidez : 15 nœuds ou une alerte dans la prévision de la veille ? Vous annulez, on rembourse tout.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Avis côtier officiel pour la zone pendant votre créneau.",
      triggerWindMark: "20 nœuds",
      triggerWind: "Vent soutenu ou rafales au-dessus, ou décision de l'entreprise pour la sécurité.",
      standardSuffix: " au lieu de {std}",
      noneCta: "Continuer sans couvertures",
      criteriaShort: "Nous annulons en cas d'avis AEMET ou de vent au-dessus de 20 nœuds. Avec la garantie, 15 nœuds dans la prévision de la veille vous permettent d'annuler.",
      warnTitle: "Continuer sans la garantie mauvais temps ?",
      warnBody:
        "Si nous annulons la sortie pour mauvais temps, vous choisissez toujours entre nouvelle date, bon ou remboursement. Mais si la sortie est possible et que vous renoncez à cause de la prévision, il n'y a pas de remboursement.",
      warnAdd: "Ajouter pour {price}€",
      warnContinue: "Continuer sans garantie",
    },
    confirmTitle: "Confirmer la réservation",
    confirmSubtitle: "Vérifiez les détails. Confirmation par WhatsApp en moins de 2 heures.",
    summaryClient: "Client",
    estimatedTotal: "Total estimé",
    basePrice: "Prix de base",
    discountApplied: "Réduction appliquée",
    priceConfirmedWhatsApp: "Le prix final est confirmé par WhatsApp",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Réservé",
    timeSlotMaxDurationSuffix: " · seulement {n}h disponibles",
    errors: {
      codeValidation: {
        title: "Code non validé",
        description: "Impossible de vérifier le code de réduction. Réessaye.",
      },
      inquirySave: {
        title: "Erreur d'enregistrement",
        description: "Ton message WhatsApp est parti, mais on n'a pas pu l'enregistrer en interne.",
      },
    },
    requestSent: {
      title: "Demande envoyée par WhatsApp",
      description: "Vérifie WhatsApp pour confirmer ta réservation avec nous.",
    },
    gdprConsent:
      "J'ai lu et j'accepte la {privacyPolicy} et les {termsAndConditions}. Mes données seront traitées pour gérer ma réservation (RGPD Art. 6.1.b).",
    gdprPassive:
      "En envoyant cette demande, vous acceptez notre {privacyPolicy}, les {termsAndConditions} et les {siteTerms}.",
    errorGeneric: "Une erreur inattendue s'est produite",
    errorPayment: "Erreur lors de l'envoi de la demande",
    backToHome: "Retour à l'accueil",
    gdprPrivacyLink: "Politique de Confidentialité",
    gdprTermsLink: "Conditions Générales de Location",
    gdprSiteTermsLink: "Conditions Générales du site",
    stepExperience: "Experience",
    stepPersonalize: "Personnaliser",
    stepPay: "Confirmation",
    stepCounter: "Étape {current} sur {total}",
    chooseBoatFirst: "Selectionnez un bateau pour choisir un horaire",
    chooseTimeFirst: "Selectionnez d'abord la date et le bateau",
    quoteConfirmedTitle: "Presque prêt. Un message et on largue les amarres.",
    quoteConfirmedNote: "On vous réserve le bateau dès que nous lirons votre message.",
    whatsappFlowTitle: "On vous emmène sur WhatsApp avec tout prêt",
    whatsappFlowBody:
      "Appuyez sur Envoyer et nous répondons dès que nous lisons le message. Nous confirmons la disponibilité et le paiement se règle le jour de la location.",
    openingWhatsapp: "Ouverture de WhatsApp…",
    requestViaWhatsapp: "Demander par WhatsApp",
    whatsappFooterNote: "Il suffit d'appuyer sur Envoyer. Sans engagement jusqu'à notre confirmation.",
  },
  faq: {
    title: "Questions Fréquentes",
    subtitle:
      "Trouvez des réponses à toutes vos questions sur la location de bateaux à Blanes, Costa Brava.",
    askQuestion: "Poser une Question",
    bookNow: "Réserver Maintenant",
    moreQuestions: "Plus de Questions?",
    pricing: {
      title: "Réservations et Prix",
      questions: {
        prices: "Quels sont les prix de location?",
        howToBook: "Comment puis-je faire une réservation?",
        payment: "Quels moyens de paiement acceptez-vous?",
        cancellation: "Quelle est la politique d'annulation?",
      },
    },
    licenses: {
      title: "Permis et Exigences",
      questions: {
        withoutLicense: "Puis-je louer sans permis bateau?",
        withLicense: "Quels permis acceptez-vous pour les grands bateaux?",
        minAge: "Quel est l'âge minimum pour louer?",
        experience: "Ai-je besoin d'expérience de navigation préalable?",
      },
    },
    includes: {
      title: "Ce qui est Inclus dans la Location",
      questions: {
        included: "Qu'est-ce qui est inclus dans le prix?",
        fuel: "Dois-je payer du carburant supplémentaire?",
        extras: "Quels extras puis-je ajouter?",
        bring: "Que dois-je apporter?",
      },
    },
    navigation: {
      title: "Navigation et Sécurité",
      questions: {
        zone: "Où puis-je naviguer?",
        safety: "Quelles mesures de sécurité avez-vous?",
        weather: "Que se passe-t-il s'il fait mauvais temps?",
        emergency: "Que faire en cas d'urgence?",
      },
    },
    practical: {
      title: "Information Pratique",
      questions: {
        schedule: "Quels sont les horaires disponibles?",
        arrival: "Quand dois-je arriver au port?",
        parking: "Y a-t-il un parking disponible?",
        luggage: "Puis-je laisser des bagages au port?",
      },
    },
    season: {
      title: "Saison et Disponibilité",
      questions: {
        when: "Quand la saison est-elle ouverte?",
        availability: "Comment puis-je vérifier la disponibilité?",
        advance: "Combien de temps à l'avance dois-je réserver?",
      },
    },
  },
  common: {
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès",
    yes: "Oui",
    no: "Non",
    close: "Fermer",
    cancel: "Annuler",
    confirm: "Confirmer",
    save: "Sauvegarder",
    edit: "Modifier",
    delete: "Supprimer",
    search: "Rechercher",
    filter: "Filtrer",
    sort: "Trier",
    showMore: "Voir plus",
    showLess: "Voir moins",
  },
  breadcrumbs: {
    home: "Accueil",
    boats: "Bateaux",
    fleet: "Flotte",
    locations: "Emplacements",
    categories: "Catégories",
    legal: "Légal",
    faq: "FAQ",
    categoryLicenseFree: "Bateaux Sans Permis",
    categoryLicensed: "Bateaux Avec Permis",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Location Bateaux Malgrat de Mar",
    locationSantaSusanna: "Location Bateaux Santa Susanna",
    locationCalella: "Location Bateaux Calella",
    privacyPolicy: "Politique de Confidentialité",
    termsConditions: "Conditions Générales",
    cookiesPolicy: "Politique de Cookies",
    gallery: "Galerie",
    blog: "Blog",
    about: "À Propos",
    giftCards: "Cartes Cadeaux",
    routes: "Itinéraires",
    testimonios: "Avis",
  },
  relatedBoats: {
    title: "Vous pourriez aussi aimer",
    viewDetails: "Voir détails",
    from: "à partir de",
  },
  availability: {
    title: "Disponibilité",
    available: "Disponible",
    partial: "Partiel",
    booked: "Réservé",
    offSeason: "Hors saison",
    slotsFor: "Horaires pour le",
    noSlots: "Aucun créneau disponible pour cette date",
    selectDay: "Sélectionnez un jour pour voir les créneaux disponibles",
    book: "Réserver",
  },
  gallery: {
    title: "Galerie Photos",
    subtitle: "Photos de nos clients profitant de la Costa Brava",
    sharePhoto: "Partagez votre photo",
    noPhotos: "Pas encore de photos.",
    submitTitle: "Partagez votre photo",
    photo: "Photo",
    yourName: "Votre nom",
    caption: "Description (optionnel)",
    boat: "Bateau",
    tripDate: "Date",
    submit: "Envoyer la photo",
    choosePhoto: "Choisissez une photo",
    changePhoto: "Changer la photo",
    uploading: "Envoi de l'image...",
    onlyImages: "Seules les images sont acceptées",
    tooBig: "L'image ne peut pas dépasser 10 Mo",
    uploadError: "Nous n'avons pas pu charger la photo. Réessayez.",
    photoRequired: "Choisissez d'abord une photo",
    chooseBoat: "Choisissez un bateau",
    sending: "Envoi en cours...",
    sent: "Photo envoyée",
    sentText: "Nous la vérifions avant de la publier.",
    sendError: "Nous n'avons pas pu envoyer la photo. Réessayez.",
  },
  giftCardBanner: {
    title: "Offrez une expérience unique en mer",
    subtitle: "Cartes cadeaux à partir de 50 €. Le cadeau parfait pour toute occasion.",
    cta: "Acheter une carte cadeau",
  },
  boatClubPromo: {
    eyebrow: "Une autre façon de prendre la mer",
    title: "Costa Brava Boat Club",
    subtitle: "Votre bateau toute l'année sans l'acheter. Abonnement mensuel, places limitées par bateau et réservation en ligne quand l'envie de naviguer vous prend.",
    perk1: "Naviguez toute l'année",
    perk2: "Places limitées par bateau",
    perk3: "Réservez en ligne depuis votre espace",
    priceFrom: "À partir de",
    priceAmount: "200 €",
    pricePer: "par mois",
    cta: "Découvrir le club",
    dismiss: "Pas maintenant",
  },
  codeValidation: {
    haveCode: "Vous avez un code cadeau, de réduction, ami ou élève ?",
    phoneMismatch: "Ce code est lié à un autre téléphone : utilisez celui de votre inscription",
    notApplicable: "Ce code n'est valable que sur les bateaux avec permis",
    dateNotApplicable: "Ce code n'est pas valable pour la date choisie : il s'applique aux locations en 2027",
    enterCode: "Entrez votre code",
    validate: "Valider",
    validGiftCard: "Carte cadeau valide",
    validDiscount: "Code de réduction valide",
    invalidCode: "Code invalide ou expiré",
    value: "Valeur",
    discount: "Réduction",
    applied: "Appliqué",
    apply: "Appliquer",
    notFound: "Ce code n'existe pas, vérifie l'orthographe",
    expired: "Ce code a expiré",
    consumed: "Ce code a déjà été utilisé",
    cancelled: "Ce code a été annulé",
    inactive: "Ce code n'est pas encore actif",
    serverError: "Nous n'avons pas pu vérifier le code pour le moment : réessaye",
    validReferral: "Code ami valide",
    referralPerk: "Tu reçois le Pack Premium gratuit (30€). On te le confirme par WhatsApp.",
  },
  giftCards: {
    title: "Cartes Cadeaux",
    subtitle: "Offrez une expérience nautique inoubliable sur la Costa Brava",
    selectAmount: "Sélectionner le montant",
    customAmount: "Montant personnalisé",
    details: "Vos coordonnées",
    yourName: "Votre nom",
    yourEmail: "Votre email",
    yourNameRequired: "Votre nom est obligatoire",
    yourEmailRequired: "Votre email est obligatoire",
    recipientInfo: "Coordonnées du destinataire",
    recipientName: "Nom du destinataire",
    recipientEmail: "Email du destinataire",
    recipientNameRequired: "Le nom du destinataire est obligatoire",
    recipientEmailRequired: "L'email du destinataire est obligatoire",
    message: "Message personnel (facultatif)",
    messagePlaceholder: "Écrivez un message pour le destinataire...",
    total: "Total",
    validOneYear: "Valable pendant 1 an",
    allBoats: "Échangeable sur tous les bateaux",
    buy: "Demander la carte cadeau",
    processing: "Envoi de la demande...",
    purchaseSuccess: "Demande reçue",
    purchaseSuccessDesc:
      "Nous vous écrivons par email avec les étapes pour finaliser le paiement. Dès qu'il est confirmé, nous envoyons la carte au destinataire. Sans paiement en ligne.",
    code: "Code de la carte",
    forRecipient: "Pour",
    backHome: "Retour à l'accueil",
    buyAnother: "Demander une autre",
    whyTitle: "Pourquoi offrir une expérience en bateau ?",
    whyP1:
      "Un cadeau original qui ne s'oublie pas. Naviguer dans les criques de la Costa Brava, découvrir des plages cachées et profiter de la Méditerranée est une expérience unique qui surpasse n'importe quel cadeau matériel.",
    whyP2:
      "Nos cartes cadeaux sont valables sur n'importe lequel de nos {count} bateaux : les bateaux à moteur avec permis et l'excursion privée avec skipper. Le destinataire choisit le bateau, la date et la durée qu'il préfère pendant toute la saison (avril à octobre).",
    whyP3:
      "Parfaite pour un anniversaire, un enterrement de vie de célibataire ou simplement pour surprendre quelqu'un de spécial. La mer est toujours le plus beau cadeau.",
    viewFleet: "Voir la flotte",
    ctaTitle: "La mer est toujours le plus beau cadeau",
    faqTitle: "Questions fréquentes sur les cartes cadeaux",
    faqItems: [
      {
        question: "Combien de temps la carte cadeau est-elle valable ?",
        answer:
          "La carte cadeau est valable 1 an à compter de la date d'achat. Elle peut être utilisée à tout moment pendant la saison de navigation (d'avril à octobre).",
      },
      {
        question: "Le destinataire peut-il choisir le bateau ?",
        answer:
          "Oui, le destinataire peut choisir n'importe quel bateau de notre flotte, sous réserve de disponibilité. Si la valeur de la carte ne couvre pas le total, il peut payer la différence.",
      },
      {
        question: "Comment utiliser la carte cadeau ?",
        answer:
          "Le destinataire recevra un code unique par e-mail. Pour l'utiliser, il lui suffit de nous contacter par WhatsApp au +34 611 500 372 ou par e-mail en indiquant le code et la date souhaitée.",
      },
    ],
    ctaSubtitle:
      "Surprenez quelqu'un de spécial avec une expérience inoubliable en naviguant dans les criques de la Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "Ce bateau n'est plus proposé à la location",
    retiredBody: "Depuis le 1er octobre 2026, la loi exige un permis bateau pour louer tout bateau à moteur, et celui-ci faisait partie de notre flotte sans permis. Avec le permis de base, vous pilotez nos bateaux à moteur, et si vous préférez ne pas prendre la barre, vous sortez avec un skipper.",
    retiredCta: "Voir la flotte disponible",
    notFound: "Bateau introuvable",
    loadError: "Impossible de charger ce bateau. Patiente un instant et réessaie.",
    backToFleet: "Retour à la flotte",
    description: "Description",
    fuelIncluded: "Carburant inclus !",
    whatsappPrefill:
      "Bonjour, je suis intéressé par le {boatName}. Pourriez-vous me donner plus d'informations ?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Basse",
    seasonMid: "Moyenne",
    seasonHigh: "Haute",
    priceIncludes: "Le prix comprend :",
    pricesForDay: "Prix pour {day}",
    backToSeasonPrices: "Voir les prix par saison",
    specialRateIncrease: "Tarif spécial",
    specialRateDiscount: "Remise appliquée",
    loadingPrices: "Chargement des prix…",
    noPricesForDate: "Aucun tarif configuré pour cette date",
    occupiedHoursForDay: "Déjà réservé de {ranges}",
    checkAvailability: "Choisissez une date et vous verrez les prix",
    selectDateTitle: "Votre jour, votre prix",
    selectDateBody: "Choisissez le jour et on vous montre les créneaux libres et le vrai prix.",
    heroChipsLabel: "Confiance et garanties",
    heroChipReviews: "{rating} · {count} avis sur Google",
    heroChipFuelInsurance: "Carburant et assurance inclus",
    heroChipInsurance: "Assurance incluse",
    heroChipWeather: "Si nous annulons, nouvelle date ou remboursement",
    recommendedBadge: "Recommandé",
    viewsToday: "visites de ce bateau aujourd'hui",
    viewCustomerGallery: "Voir la galerie photos clients",
    fuelIncludedShort: "Carburant inclus",
    fuelNotIncludedNote: "Carburant non inclus (selon consommation)",
    mainFeatures: "Caractéristiques Principales",
    noFeatures: "Aucune caractéristique disponible",
    technicalSpecs: "Spécifications Techniques",
    specModel: "Modèle :",
    specLength: "Longueur :",
    specBeam: "Largeur :",
    specEngine: "Moteur :",
    specFuel: "Carburant :",
    specCapacity: "Capacité :",
    specDeposit: "Caution :",
    equipmentIncluded: "Équipement Inclus",
    noEquipment: "Aucun équipement disponible",
    licenseFreeAdvantages: "Avantages des Bateaux Sans Permis",
    totalAccessibility: "Accessibilité Totale",
    noLicenseNeeded: "Pas besoin de permis ni de qualification",
    quickLearning: "Apprentissage rapide (15 minutes)",
    lowerCost: "Coût de location réduit",
    perfectBeginners: "Parfait pour les débutants",
    guaranteedFun: "Plaisir Garanti",
    accessCoves: "Accès aux criques et plages depuis la mer",
    idealFamilies: "Idéal pour les familles avec enfants",
    safeCoastalNavigation: "Navigation en zone côtière sécurisée",
    immediateAvailability: "Disponibilité immédiate",
    availableExtras: "Extras Disponibles",
    extrasNote:
      "Vous pouvez ajouter ces extras lors de votre réservation en ligne ou directement au port avant le départ.",
    importantInfo: "Informations Importantes",
    essentialDoc:
      "Indispensable : Se présenter avec une pièce d'identité ou un passeport en cours de validité",
    essentialDocLicense: " et le permis de navigation original",
    licenseRequired: "Permis nautique requis",
    noLicenseRequired: "Pas besoin de permis nautique",
    idealForGroups: "Idéal pour les familles et groupes jusqu'à {capacity} personnes",
    perfectExplore: "Parfait pour explorer les criques de la Costa Brava",
    fuelInsuranceIncluded: "Carburant, assurance et équipement de sécurité inclus",
    fuelNotIncluded: "Carburant NON inclus, assurance et équipement de sécurité inclus",
    conditions: "Conditions :",
    rentalConditions: "les conditions générales de location",
    beforeBooking: "avant de faire votre réservation.",
    whatToBringTitle: "Que prendre pour votre location de bateau sur la Costa Brava",
    whatToBringItems: [
      "Crème solaire waterproof (SPF 50+ recommandé)",
      "Lunettes de soleil avec cordon de maintien",
      "Vêtements confortables et chaussures antidérapantes (semelle blanche)",
      "Serviette et maillot de bain",
      "Eau et collations légères pour la traversée",
      "Casquette ou chapeau pour la protection solaire",
    ],
    whatToBringTip:
      "Arrivez au Port de Blanes 15 minutes avant le départ pour le briefing de sécurité.",
    imageAria: "Image",
    ssrPricesTitle: "Prix par saison",
    ssrPricesIntro: "Tarifs en euros selon la durée de la location, TVA incluse.",
    ssrMaxDuration: "Durée maximale de location : {hours} heures.",
    ssrInsurance: "Assurance : chaque bateau est couvert par l'assurance de responsabilité civile obligatoire (RD 607/1999), complétée par une responsabilité civile volontaire pour les dommages causés à des tiers, et par une couverture accidents pour les occupants selon la police de chaque bateau. La couverture accidents s'applique au nombre de places homologué : le dépasser laisse toute la sortie sans couverture.",
    ssrBookingNote: "Réservation sur demande : nous confirmons la disponibilité par WhatsApp et le paiement se fait en personne au Port de Blanes, sans paiement en ligne.",
  },
  wizard: {
    stepBoat: "Bateau",
    stepTrip: "Excursion",
    stepExtras: "Extras",
    stepYourData: "Vos données",
    stepConfirm: "Confirmer",
    estimatedTime: "~2 min",
    chooseYourBoat: "Quel bateau pour vous ?",
    haveNauticalLicense: "Avez-vous un permis nautique ?",
    withoutLicense: "Je n'en ai pas",
    withLicense: "Oui, j'en ai un",
    selectABoat: "Sélectionnez un bateau",
    selectDate: "Sélectionner une date",
    yourTrip: "Votre excursion",
    howLongHowMany: "Combien de temps voulez-vous profiter ?",
    duration: "Durée",
    departureTime: "Heure de départ",
    selectTime: "Sélectionner l'heure",
    numberOfPeople: "Nombre de personnes",
    maxCapacityError: "Ce bateau a une capacité maximale de {max} personnes",
    yourData: "Vos données",
    confirmViaWhatsApp: "Confirmation par WhatsApp en moins de 2 heures",
    firstName: "Prénom",
    lastName: "Nom de famille",
    fullName: "Nom complet",
    phone: "Téléphone",
    searchCountry: "Rechercher un pays...",
    email: "Email",
    emailHelper: "On t'envoie le résumé ici si tu le laisses",
    date: "Date",
    durationMinPeakSeason: "Min. {duration} en aout (haute saison)",
    durationMinWeekend: "Min. {duration} le week-end",
    mostPopular: "Le plus populaire",
    suggestedDate: "Prochain samedi disponible",
    missingFieldsTitle: "Vérifie les champs marqués",
    missingFieldsDesc: "Il manque des informations. Regarde les champs en rouge.",
  },
  bookingWizard: {
    steps: {
      whenWho: "Quand pars-tu?",
      whenWhoShort: "Quand ?",
      yourBoat: "Ton bateau",
      departureDuration: "Heure et durée",
      upgradeYourDay: "Améliore ta journée",
      coverages: "Garanties",
      yourDetails: "Confirmer",
    },
    hints: {
      pricesNextStep: "À l'étape suivante vous verrez les vrais prix pour votre date.",
      boatNotAvailableForDate: "Pas de disponibilité pour le {date}. Essayez un autre jour ou changez de bateau.",
      capacityExceeded: "Ce bateau accueille jusqu'à {max} personnes. Changez de bateau ou réduisez le groupe.",
      noOnlinePayment: "Pas de paiement en ligne, on confirme par WhatsApp",
      submitReassurance: "On répond en moins de 2 heures. Pas de paiement en ligne, sans engagement.",
    },
    boatStatus: {
      partial: "Peu d'heures disponibles",
      booked: "Complet ce jour-là",
      changeDate: "Changer de date",
      seeOtherBoat: "Voir un autre bateau",
    },
    multiBoat: {
      title: "Vos bateaux",
      subtitle: "Pour {n} personnes nous avons besoin de 2 bateaux",
      recommended: "Recommandé",
      combinedCapacity: "{n}p au total",
      noCombinations: "Aucune combinaison disponible pour ce groupe.",
      chooseManually: "Choisir les bateaux manuellement",
    },
    fuel: {
      included: "Carburant inclus",
      notIncluded: "Carburant non inclus",
    },
    restoreBanner: {
      message: "On reprend là où tu t'es arrêté",
      startOver: "Recommencer",
    },
    exitIntent: {
      title: "Ta réservation est toujours là",
      description: "On la confirme par WhatsApp ?",
      cta: "Chatter sur WhatsApp",
      whatsappMessage: "Bonjour, j'étais sur le point de réserver un bateau à Blanes. Pouvez-vous m'aider à confirmer la disponibilité ?",
    },
    boatReq: {
      captained: "Avec skipper, sans titre",
      licensed: "Avec Licence de Navigation",
    },
    licenseVerifier: {
      title: "Vérifie ton permis bateau",
      subtitle: "30 secondes pour savoir si ton permis te permet de louer un bateau en Espagne.",
      panelEyebrow: "Vérifie ton permis · 30 s",
      compactCta: "Vérifie ton titre en 30 s",
      panelHelper: "Vérifie si ton permis te permet de louer en Espagne.",
      discoverCta: "Ton permis est-il valable ? Vérifie-le en 1 minute",
      countryLabel: "Pays qui a délivré ton permis",
      countryPlaceholder: "Sélectionne un pays",
      countrySearchPlaceholder: "Rechercher un pays...",
      countryNotFound: "Aucun pays trouvé.",
      licenseTypeLabel: "Type de permis",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Permis nautique de mon pays",
        icc_only: "J'ai seulement l'ICC (International Certificate of Competence)",
        other: "Autre",
      },
      hasIccLabel: "As-tu un ICC (International Certificate of Competence) ?",
      hasIccYes: "Oui",
      hasIccNo: "Non",
      verify: "Vérifier",
      skip: "Je vérifie plus tard",
      change: "Modifier",
      result: {
        valid: "Ton permis est valide en Espagne",
        probablyValid: "Probablement valide",
        needsIcc: "Tu as besoin d'un ICC",
        notRecognized: "Ton permis n'est pas reconnu directement",
        insufficient: "Ton permis n'atteint pas le niveau minimum",
        inlandOnly: "Ton permis ne couvre que les eaux intérieures",
      },
      resultDesc: {
        valid: "Ton permis national est valide en Espagne avec les attributions qu'il te confère dans ton pays d'origine.",
        probablyValid: "Apporte l'ICC original le jour de la location. Nous te le demanderons avant d'embarquer.",
        needsIcc: "Ton pays délivre l'ICC. Demande-le à ta fédération nautique avant de partir.",
        notRecognized: "Ton permis national n'est pas reconnu directement en Espagne. Écris-nous sur WhatsApp et on regarde les options ensemble.",
        insufficient: "Ton permis se situe en dessous de la Licencia de Navegación espagnole (LN), le minimum pour notre flotte avec permis. Pense à obtenir la LN ou un titre supérieur.",
        inlandOnly: "Ton permis autorise rivières et lacs, pas la navigation maritime, il ne sert donc pas pour nos bateaux. Avec la Licencia de Navegación (s'obtient en 1 jour, sans examen), tu pourras les piloter, ou tu peux partir avec skipper lors de l'excursion privée.",
      },
      pill: {
        valid: "Valide",
        probablyValid: "Probablement valide",
        needsIcc: "Besoin d'un ICC",
        notRecognized: "Non reconnu",
        insufficient: "Insuffisant",
        inlandOnly: "Eaux intérieures uniquement",
        unknown: "Non vérifié",
      },
      equivalentTo: "Équivaut à {level} dans le système espagnol",
      meetsFleet: "Valide pour notre flotte avec permis.",
      insufficientForFleet: "Insuffisant pour notre flotte. Il te faut la Licencia de Navegación (LN) ou plus.",
      ctaContinue: "Continuer",
      ctaContinueAnyway: "Continuer quand même",
      ctaSwitchToUnlicensed: "Voir les bateaux sans permis",
      ctaWhatsApp: "Nous contacter sur WhatsApp",
      whatsappTemplate: "Bonjour, j'ai un permis bateau de {country} et j'aimerais confirmer s'il me permet de louer.",
      offlineHint: "Vous êtes hors ligne. WhatsApp s'ouvrira quand même et enverra le message dès votre retour en ligne.",
      disclaimer: "Information indicative basée sur le Décret royal 875/2014. L'autorisation finale dépend de la Capitainerie maritime.",
      disclaimerLink: "Voir la réglementation",
    },
    slotConflict: {
      title: "{time} n'est plus disponible",
      subtitle: "On te propose ces horaires proches :",
      noAlternatives: "Plus d'horaires disponibles ce jour-là. Change la date ou écris-nous sur WhatsApp.",
      changeDate: "Changer de date",
      checking: "Vérification de la disponibilité…",
      toastTitle: "Choisis une alternative",
      toastDesc: "Ton horaire préféré n'est plus disponible.",
    },
  },
  validation: {
    required: "Donnée manquante",
    invalidEmail: "Vérifie l'email, il manque @ ou .com",
    invalidPhone: "Chiffres uniquement, sans espaces ni tirets",
    futureDate: "Sélectionnez une date future",
    minPeople: "Minimum 1 personne",
    addName: "Ajoute ton nom",
    addPhone: "Ajoute ton téléphone",
    pickDate: "Choisis une date",
    pickTime: "Choisis une heure",
    pickDuration: "Choisis la durée",
    pickBoat: "Choisis un bateau",
    addPeople: "Vous êtes combien ?",
  },
  reviews: {
    googleReviews: "sur Google",
    opinions: "avis",
    title: "Des milliers de familles l'ont déjà vécu",
    subtitle: "Expériences réelles de clients qui reviennent chaque été",
    viewAll: "Voir tous les avis",
    boatReviewsTitle: "Avis des clients",
    reviewCount: "avis",
  },
  destinations: {
    fromBlanes: "Destinations depuis Blanes",
    fromBlanesSub:
      "Explorez les endroits les plus spectaculaires de la Costa Brava depuis notre port de départ à Blanes",
    boatTypes: "Types d'Embarcation",
    boatTypesSub:
      "Choisissez le type de bateau qui correspond le mieux à votre expérience et vos besoins",
    viewDetails: "Voir Détails",
    viewBoats: "Voir Bateaux",
    tossaName: "Visite Tossa de Mar",
    tossaDesc:
      "Village médiéval protégé par des remparts. Le joyau historique le plus beau de la Costa Brava.",
    tossaDuration: "1h de navigation",
    tossaH1: "Vila Vella",
    tossaH2: "Histoire médiévale",
    tossaH3: "Eaux cristallines",
    licenseFree: "Bateaux Sans Permis",
    licenseFreeDesc:
      "Embarcations jusqu'à 15 CV ne nécessitant pas de permis nautique. Parfaites pour les débutants et les familles.",
    licenseFreeFeat1: "Jusqu'à 15 CV",
    licenseFreeFeat2: "4-5 personnes",
    licenseFreeFeat3: "Maniement facile",
  },
  homepageLocations: {
    sectionTitle: "Location de bateaux sur la Costa Brava",
    sectionSubtitle:
      "Naviguez depuis le port de Blanes vers les meilleures destinations de la côte",
    sailTo: "Destinations en bateau",
    nearbyTowns: "Villes proches",
    blanes: "Location bateau Blanes",
    blanesDesc: "Port d'attache, tous les bateaux partent d'ici",
    costaBrava: "Location bateau Costa Brava",
    costaBravaDesc: "Explorez les plus belles criques de la Costa Brava",
    lloret: "Location bateau Lloret de Mar",
    lloretDesc: "25 min de navigation, plages et criques cachées",
    tossa: "Location bateau Tossa de Mar",
    tossaDesc: "30-45 min de navigation avec permis, village médiéval fortifié",
    malgrat: "Bateaux près de Malgrat de Mar",
    malgratDesc: "10 min en voiture jusqu'au port de Blanes",
    santaSusanna: "Bateaux près de Santa Susanna",
    santaSusannaDesc: "15 min en voiture jusqu'au port de Blanes",
    calella: "Bateaux près de Calella",
    calellaDesc: "20 min en voiture jusqu'au port de Blanes",
    pineda: "Bateaux près de Pineda de Mar",
    pinedaDesc: "18 min en voiture, connexion directe par train",
    palafolls: "Bateaux près de Palafolls",
    palafollsDesc: "12 min en voiture, idéal depuis les campings",
    tordera: "Bateaux près de Tordera",
    torderaDesc: "15 min en voiture, porte de la Costa Brava",
    barcelona: "Location bateau près de Barcelone",
    barcelonaDesc: "1h en voiture, la Costa Brava la plus proche",
  },
  categoryLicenseFree: {
    synonymsTitle: "Vedette, barque ou embarcation ? C'est pareil",
    synonymsBody: "Peu importe comment vous le cherchez : location de vedettes sur la Costa Brava, location d'embarcations sans diplôme ou louer une barque à Blanes. Nos 4 bateaux sans permis sont des vedettes de plaisance jusqu'à 5 mètres et 15 CV que tout adulte peut piloter sans permis nautique. Même bateau, même prix dès 85€/h carburant inclus, quel que soit le nom que vous lui donnez.",
    heroTitle: "Bateaux Sans Permis à Blanes",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Bateaux sans permis à Blanes : depuis le 1er octobre 2026, nous ne les louons plus",
    postEraHeroDescription: "Depuis le 1er octobre 2026, la loi exige un permis bateau pour louer tout bateau à moteur, et nous avons retiré nos petits bateaux sans permis. Avec le titulín, que l'on obtient en 1 jour sans examen, vous pilotez nos bateaux à moteur ; et si vous préférez ne pas prendre la barre, vous partez avec un skipper.",
    postEraBadge: "Titulín ou skipper",
    postEraCtaButton: "Voir les bateaux à moteur avec titulín",
    postEraNoticeTitle: "Ce qui change le 1er octobre 2026",
    postEraNoticeBody: "Jusqu'au 30 septembre 2026, nous louions des petits bateaux sans aucun titre. Depuis le 1er octobre, la loi exige que le locataire possède au moins la Licencia de Navegación, et ces bateaux ne se louent plus. Avec elle, vous pilotez tout bateau jusqu'à 6 mètres à 2 milles de la côte, y compris nos trois bateaux à moteur avec permis. Sans titre, l'alternative est l'excursion privée avec skipper.",
    postEraNoticeLink: "Qu'est-ce que le titulín et quels bateaux il permet",
    postEraFaqCarnetAnswer: "Oui. Depuis le 1er octobre 2026 (décret royal 1188/2025), louer un bateau à moteur exige un titre nautique, c'est pourquoi nous ne louons plus de bateaux sans permis. Le minimum est la Licencia de Navegación (titulín) : un cours d'une journée, 2 heures de théorie et 4 de pratique, sans examen ni expiration, délivré par les écoles nautiques agréées. Elle couvre nos trois bateaux à moteur avec permis. Sans permis, vous pouvez partir avec un skipper lors de l'excursion privée.",
    heroDescription:
      "4 bateaux sans permis dès 85€/h au Port de Blanes, carburant inclus. Jusqu'à 5 personnes, sans permis ni titulation, sans expérience préalable. Briefing de sécurité de 15 min et c'est parti pour naviguer dans les criques de la Costa Brava : Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina et Sa Boadella jusqu'à la plage de Fenals (Lloret de Mar).",
    badgeNoLicense: "Aucun Permis Requis",
    badgePower: "Jusqu'à 15 CV",
    badgeCapacity: "4-7 personnes",
    whatAreTitle: "Que sont les Bateaux Sans Permis ?",
    freeNavigation: "Navigation Libre",
    freeNavigationDesc:
      "Les bateaux sans permis sont des embarcations d'une puissance maximale de 15 CV (11 kW) qui peuvent être pilotées sans permis nautique officiel. Parfaits pour ceux qui veulent profiter de la mer sans complications.",
    easyToHandle: "Facile à Manoeuvrer",
    easyToHandleDesc:
      "Ces embarcations sont conçues pour être intuitives et sûres. Avec des commandes simples et une stabilité garantie, n'importe qui peut apprendre à les piloter en quelques minutes.",
    safeLimits: "Limites de Sécurité",
    safeLimitsDesc:
      "Par la loi, la navigation est limitée à 2 milles nautiques de la côte et dans des eaux protégées. Cela garantit que vous serez toujours en zone sûre et pourrez revenir facilement au port.",
    completeEquipment: "Équipement Complet",
    completeEquipmentDesc:
      "Tous nos bateaux incluent l'équipement de sécurité réglementaire, gilets de sauvetage, extincteur, et des extras comme une glacière, un auvent solaire, un kit de plongée libre et une radio.",
    fleetTitle: "Notre Flotte Sans Permis",
    advantagesTitle: "Avantages des Bateaux Sans Permis",
    totalAccessibility: "Accessibilité Totale",
    noLicenseNeeded: "Aucun permis ni qualification requis",
    quickLearning: "Apprentissage rapide (15 minutes)",
    lowerCost: "Coût de location réduit",
    perfectBeginners: "Parfait pour les débutants",
    guaranteedFun: "Plaisir Garanti",
    accessCoves: "Accès aux criques et plages depuis la mer",
    idealFamilies: "Idéal pour les familles avec enfants",
    safeCoastalNavigation: "Navigation en zone côtière sécurisée",
    immediateAvailability: "Disponibilité immédiate",
    safetyTitle: "Sécurité et Conditions",
    minRequirements: "Conditions Minimales",
    minAge: "Âge minimum : 18 ans (conducteur)",
    validId: "Pièce d'identité valide",
    deposit: "Caution : 200 € (remboursable)",
    safetyBriefing: "Briefing de sécurité (15 min)",
    safetyIncluded: "Sécurité Incluse",
    lifeJackets: "Gilets de sauvetage pour tous",
    fireExtinguisher: "Extincteur et équipement d'urgence",
    vhfRadio: "Radio VHF pour la communication",
    civilLiability: "Assurance responsabilité civile",
    ctaTitle: "Prêt pour votre Première Aventure Sans Permis ?",
    ctaDescription:
      "Louez un bateau sans permis et découvrez la liberté de naviguer sur la Costa Brava sans complications. Idéal pour les débutants et les familles !",
    ctaButton: "Réserver un Bateau Sans Permis",
    regulationTitle: "Reglementation de la Navigation sans Permis en Espagne",
    regulationIntro:
      "En Espagne, le Decret Royal 875/2014 regit les qualifications nautiques et etablit que les embarcations equipees de moteurs jusqu'a 11,26 kW (15 CV) peuvent etre conduites sans aucun permis ni qualification nautique. Cette reglementation permet a toute personne agee de 18 ans ou plus de louer et piloter un bateau sans permis en toute legalite.",
    regulationRequirements:
      "Les exigences sont simples : avoir au moins 18 ans, recevoir un briefing de securite avant le depart (toujours inclus chez nous), porter des gilets de sauvetage pour tous les passagers et respecter les limites de navigation etablies. Aucune experience prealable ni formation specifique n'est necessaire.",
    regulationAllowed:
      "Avec un bateau sans permis, vous pouvez naviguer librement le long de la cote de Blanes, mouiller dans des criques et plages, faire du snorkeling, bronzer en mer et explorer les falaises de la Costa Brava. Le tout dans un rayon de 2 milles nautiques du rivage et par conditions meteorologiques favorables.",
    regulationNotAllowed:
      "Les bateaux sans permis ne peuvent pas naviguer de nuit, s'aventurer au-dela de 2 milles nautiques du rivage, ni transporter plus de passagers que ce qui est indique dans les specifications techniques du bateau. Ces limites existent pour garantir la securite de tous les navigateurs.",
    regulationFuelIncluded:
      "Sur nos bateaux sans permis, le carburant est inclus dans le prix de location. Vous n'aurez pas a vous soucier du ravitaillement ni de frais supplementaires de carburant. Le prix affiche est le prix final.",
    comparisonTitle: "Comparatif Detaille de Nos Bateaux sans Permis",
    comparisonIntro:
      "Nous disposons de 4 bateaux sans permis au Port de Blanes, chacun avec sa propre personnalite. Consultez le tableau pour trouver celui qui correspond le mieux a vos projets.",
    comparisonBoatName: "Bateau",
    comparisonCapacity: "Capacite",
    comparisonEngine: "Moteur",
    comparisonBestFor: "Ideal pour",
    comparisonPriceLow: "Prix 2h (basse)",
    comparisonPriceHigh: "Prix 2h (haute)",
    comparisonSolar450: "Bronzer avec un grand bain de soleil",
    comparisonRemus450: "Familles et couples (le plus populaire)",
    comparisonAstec400: "Couples, meilleur prix par personne",
    comparisonAstec480: "Experience premium avec bluetooth",
    testimonialsTitle: "Ce que Disent Nos Clients",
    testimonial1Name: "Famille Garcia, Madrid",
    testimonial1Text:
      "Nous avons loue le Remus 450 pour une journee avec les enfants. Ils nous ont appris a le manoeuvrer en 10 minutes et nous avons mouille dans une crique magnifique pour faire du snorkeling. Les petits n'ont pas arrete de sauter dans l'eau. On reviendra, c'est sur.",
    testimonial1Context: "Famille avec 2 enfants, location de 4 heures en juillet",
    testimonial2Name: "Laura et Marc, Barcelone",
    testimonial2Text:
      "Nous sommes sortis au coucher du soleil avec le Solar 450 et ce fut une experience inoubliable. Voir la Costa Brava baignee de tons dores depuis la mer, sans bruit de moteur, au mouillage devant les falaises... Romantique et tres facile a manoeuvrer.",
    testimonial2Context: "Couple, location de 2 heures au coucher du soleil en septembre",
    testimonial3Name: "Groupe de Javier, Saragosse",
    testimonial3Text:
      "Nous etions 4 amis et nous avons pris l'Astec 480 avec bluetooth. Nous avons explore plusieurs criques depuis Blanes vers le sud, mis de la musique et fait des pauses baignade dans des eaux cristallines. Meilleur plan de l'ete, sans aucun doute.",
    testimonial3Context: "Groupe de 4 amis, location de 6 heures en aout",
    testimonial4Name: "Sarah, Londres",
    testimonial4Text:
      "J'etais nerveuse car je n'avais jamais conduit de bateau, mais l'equipe de Costa Brava Rent a Boat m'a tout explique avec patience. En 15 minutes, je naviguais seule. La sensation de liberte en Mediterranee est incomparable.",
    testimonial4Context: "Touriste, premiere fois en bateau, location de 3 heures en juin",
    faqSpeedQuestion: "Quelle vitesse atteignent les bateaux sans permis ?",
    faqSpeedAnswer:
      "Les bateaux sans permis equipes d'un moteur de 15 CV atteignent une vitesse maximale d'environ 12-15 noeuds (environ 22-28 km/h). C'est une vitesse confortable et sure pour la navigation cotiere, le mouillage dans les criques et la contemplation du paysage sans se presser.",
    faqChildrenQuestion: "Puis-je emmener des enfants sur un bateau sans permis ?",
    faqChildrenAnswer:
      "Oui, les enfants de tout age sont les bienvenus a bord. Le conducteur doit avoir au moins 18 ans, mais les passagers peuvent etre de tout age. Tous nos bateaux comprennent des gilets de sauvetage de toutes tailles, y compris pour enfants. De nombreuses familles choisissent nos bateaux sans permis precisement pour leur stabilite et leur securite.",
    faqDistanceQuestion: "Quelle distance puis-je parcourir sans permis depuis Blanes ?",
    faqDistanceAnswer:
      "La reglementation permet de naviguer jusqu'a 2 milles nautiques (3,7 km) de la cote. Depuis le Port de Blanes, cela vous permet d'explorer de nombreuses criques vers le nord (direction Lloret de Mar) et vers le sud (direction Malgrat de Mar). En 2-3 heures, vous pouvez visiter plusieurs criques, mouiller pour faire du snorkeling et revenir au port sans vous presser.",
    faqCarnetQuestion: "Ai-je besoin d'un permis bateau pour louer ?",
    faqCarnetAnswer:
      "Non, vous n'avez besoin d'aucun permis ni titulation nautique pour nos bateaux sans permis jusqu'à 15 CV. Vous devez seulement avoir 18 ans, présenter une pièce d'identité valide et suivre notre briefing de sécurité de 15 minutes avant de partir. Aucun cours, examen ni démarche préalable. Beaucoup de clients nous cherchent comme \"location bateau sans permis\" ou \"sans titulation\", c'est le même produit.",
    faqExperienceQuestion: "Et si je n'ai jamais conduit de bateau ?",
    faqExperienceAnswer:
      "C'est le cas le plus fréquent parmi nos clients. Les bateaux sans permis sont conçus précisément pour les personnes sans expérience préalable : commandes intuitives, moteur de faible puissance (15 CV), navigation à 5 nœuds (vitesse de croisière) et zone côtière protégée. Dans le briefing de 15 minutes nous vous apprenons à manœuvrer dans le port, à mouiller, à utiliser la VHF et à rentrer à l'amarrage. À ce jour, aucun client n'a eu de difficulté à manier le bateau après le briefing.",
    faqGroupSizeQuestion: "Combien de personnes tiennent dans un bateau sans permis ?",
    faqGroupSizeAnswer:
      "Nos 4 bateaux sans permis ont une capacité de 4 à 5 personnes (adultes et enfants comptent de la même façon). Le Remus 450 est idéal pour les couples ou petites familles, et le Solar 450, le Remus 450 II et l'Astec 480 accueillent jusqu'à 5 personnes. Si vous avez besoin de 6 ou 7 places, consultez les bateaux avec permis (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) ou notre Excursion Privée avec skipper. Le prix est par bateau, pas par personne, plus vous êtes, moins cela coûte par tête.",
    faqWhichBoatQuestion: "Quel bateau puis-je conduire sans permis ?",
    faqWhichBoatAnswer:
      "En Espagne, vous pouvez piloter sans aucun titre un bateau de jusqu'à 5 mètres de long avec un moteur de jusqu'à 15 CV (11 kW), selon le Décret Royal 875/2014. Nos 4 bateaux sans permis (Solar 450, Remus 450, Remus 450 II et Astec 480) respectent cette limite : jusqu'à 5 personnes, carburant inclus et sans permis. Il suffit d'avoir plus de 18 ans et de suivre le briefing de 15 minutes avant le départ.",
    faqPriceQuestion: "Combien coûte la location d'un bateau sans permis à l'heure ?",
    faqPriceAnswer:
      "Les prix commencent à 85€/h avec le carburant inclus. Nous travaillons par créneaux : 1 heure à partir de 85€, 2 heures à partir de 135€ et une demi-journée (4 heures) à partir de 180€ en basse saison. Les tarifs augmentent en haute saison et le week-end. Pas de commission de plateforme ni de supplément carburant : le prix que vous réservez est le prix final.",
    faqWeatherQuestion: "Que se passe-t-il en cas de mauvais temps ?",
    faqWeatherAnswer:
      "Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Le critère est objectif : avis côtier officiel de l'AEMET pour la zone pendant votre créneau de location, vent soutenu ou rafales au-dessus de 20 nœuds, ou décision de notre personnel pour des raisons de sécurité. Avec la Garantie mauvais temps, vous pouvez en plus annuler vous-même, jusqu'à l'heure de départ, avec remboursement intégral (hors prix de la garantie elle-même) si la prévision AEMET publiée la veille annonce un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau. Sans la garantie, si la sortie est possible et que vous préférez ne pas venir, il n'y a pas de remboursement.",
    howToTitle: "Comment louer un bateau sans permis à Blanes (5 étapes)",
    howToIntro:
      "Louer un bateau sans permis au Port de Blanes est plus simple qu'il n'y paraît. Voici les 5 étapes du processus, de la réservation au retour, pour savoir exactement à quoi s'attendre le jour de votre sortie.",
    howToStep1Title: "1. Choisissez votre bateau et votre horaire",
    howToStep1Text:
      "Consultez notre flotte sans permis (Solar 450, Remus 450, Remus 450 II et Astec 480) et choisissez le bateau qui convient le mieux à votre groupe. Réservez par WhatsApp (+34 611 500 372) ou depuis le site en indiquant la date, l'heure et le nombre de personnes. Nous confirmons la disponibilité en moins de 2 heures.",
    howToStep2Title: "2. Arrivez au Port de Blanes 30 min à l'avance",
    howToStep2Text:
      "Notre base se trouve au Port de Blanes (Gérone), accessible en voiture depuis Barcelone (1h), Lloret de Mar (15 min) ou Tossa de Mar (30 min). Parking gratuit dans la zone portuaire. Apportez la pièce d'identité ou le passeport du conducteur (plus de 18 ans) et la caution de 200 € (carte ou espèces, intégralement restituée).",
    howToStep3Title: "3. Formation à la sécurité (15 minutes)",
    howToStep3Text:
      "Avant d'appareiller, notre équipe local vous apprend à manœuvrer le bateau dans le port : démarrer et arrêter le moteur, manœuvrer à basse vitesse, mouiller dans une crique, utiliser la radio VHF et revenir à l'amarrage. Nous répondons à toutes vos questions. Aucune expérience préalable n'est nécessaire : la formation est conçue pour les débutants.",
    howToStep4Title: "4. Naviguez dans les criques de la Costa Brava",
    howToStep4Text:
      "Vous quittez le Port de Blanes avec le carburant inclus et cap libre dans la limite de 2 milles nautiques. Les criques les plus populaires : Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina et Sa Boadella, jusqu'à Playa de Fenals (Lloret de Mar). Mouilllez où vous voulez, baignez-vous, faites du snorkeling et revenez à votre rythme.",
    howToStep5Title: "5. Retournez le bateau et récupérez votre caution",
    howToStep5Text:
      "Rentrez au Port de Blanes à l'heure convenue. Notre équipe inspecte le bateau (5 min) et, si tout est en ordre, vous restituons la caution de 200 € immédiatement. Sans démarches, sans frais supplémentaires. Le prix que vous avez réservé est le prix final.",
    howToDurationLabel: "Durée du processus",
    howToDurationValue: "Réservation 5 min · formation 15 min · navigation libre",
    howToCostLabel: "Tarif à partir de",
    howToCostValue: "85 €/h carburant inclus",
    vsMarketplacesTitle: "Pourquoi réserver directement à Blanes plutôt que via un marketplace",
    vsMarketplacesIntro:
      "Certains marketplaces annoncent des bateaux sans permis sur la Costa Brava à partir de 55 €/jour. Cela semble bon marché, mais le prix affiché n'est pas le prix que vous payez. Voici ce qui change lorsque vous réservez directement avec nous plutôt que via une plateforme intermédiaire.",
    vsMarketplacesCol1: "En réservant ici (direct)",
    vsMarketplacesCol2: "Marketplaces intermédiaires",
    vsMarketplacesRow1Label: "Carburant",
    vsMarketplacesRow1Direct: "Inclus dans le prix",
    vsMarketplacesRow1Market: "En supplément (ajoute généralement 25-50 €)",
    vsMarketplacesRow2Label: "Commission de plateforme",
    vsMarketplacesRow2Direct: "0 € : vous payez l'armateur directement",
    vsMarketplacesRow2Market: "5-15 % sur le total",
    vsMarketplacesRow3Label: "Formation à la sécurité",
    vsMarketplacesRow3Direct: "Équipe locale en 8 langues (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Variable selon l'armateur, généralement en espagnol uniquement",
    vsMarketplacesRow4Label: "Assistance le jour du départ",
    vsMarketplacesRow4Direct: "WhatsApp direct avec l'équipe au port",
    vsMarketplacesRow4Market: "Support e-mail du marketplace, pas de l'armateur",
    vsMarketplacesRow5Label: "Annulation",
    vsMarketplacesRow5Direct: "Changement de date gratuit jusqu'à 7 jours avant",
    vsMarketplacesRow5Market: "Politique du marketplace + frais de l'armateur",
    vsMarketplacesConclusion:
      "Le prix final via marketplace est généralement 20-35 % supérieur au prix annoncé une fois ajoutés le carburant, la commission et les extras. Nos 85 €/h incluent tout : carburant, équipement, formation, assurance responsabilité civile et assistance au port.",
  },
  categoryLicensed: {
    heroTitle: "Location de bateaux sans skipper à Blanes",
    heroSubtitle: "Pilotez jusqu'à Tossa de Mar avec votre Licencia de Navegación, dès {price} € les 2 heures.",
    heroSecondaryCta: "Pas de permis ? Excursion avec skipper",
    heroImageAlt: "Bateau à moteur dans une eau turquoise au pied des remparts de Tossa de Mar",
    heroDescription:
      "Trois bateaux à moteur avec permis, de 80 à 115 CV, au Port de Blanes. Vous êtes à la barre avec le permis espagnol Licencia de Navegación ou un titre étranger équivalent, que nous vérifions en ligne avant votre sortie. Dès 175 € les 2 heures.",
    badgeLicense: "La Licencia de Navegación suffit",
    badgePower: "80-115 CV",
    badgeCapacity: "6-7 personnes",
    whatAreTitle: "Qu'est-ce qu'un bateau à moteur avec permis ?",
    advancedNavigation: "Plus de puissance, plus de rayon d'action",
    advancedNavigationDesc:
      "Nos bateaux à moteur embarquent des moteurs de 80 à 115 CV, contre 15 CV pour un bateau d'initiation. Cela se traduit par une vraie vitesse de croisière et par l'accès à des criques hors de portée d'un petit bateau.",
    greaterFreedom: "Vous décidez du cap",
    greaterFreedomDesc:
      "Sans skipper à bord, c'est vous qui fixez le programme, dans la zone autorisée par votre titre : partir tôt pour mouiller presque seul à Santa Cristina, déjeuner face à Fenals ou arriver à Tossa en milieu de matinée.",
    professionalEquipment: "Équipement complet",
    professionalEquipmentDesc:
      "Équipement de sécurité homologué, auvent pour l'ombre, douche et échelle de bain. Chaque bateau est vérifié entre deux sorties et, avant d'appareiller, nous revoyons ensemble la conduite lors du briefing technique.",
    superiorPerformance: "Pensés pour la journée entière",
    superiorPerformanceDesc:
      "Avec 6 et 7 places et l'autonomie nécessaire pour la journée complète, ils sont le choix des groupes et des familles qui veulent une vraie navigation : à l'heure, en demi-journée ou en journée complète.",
    synonymsTitle: "Hors-bord, bateau à moteur ou bateau avec permis ? C'est la même chose",
    synonymsBody:
      "Sur la Costa Brava, on les appelle des trois façons : hors-bord, bateau à moteur ou bateau avec permis. Ce sont des embarcations à moteur de plus de 15 CV qui exigent un titre nautique. Et louer sans skipper veut dire exactement cela : vous n'embarquez pas de skipper professionnel, parce que le skipper, c'est vous.",
    routeTitle: "De Blanes à Tossa en pilotant vous-même : l'itinéraire",
    routeIntro:
      "Vous quittez le Port de Blanes et, en un quart d'heure, vous êtes face à Lloret de Mar. À partir de là, la côte s'ouvre en criques jusqu'à la baie de Tossa de Mar et son château au-dessus de la mer : 30-45 minutes de trajet avec n'importe lequel de nos bateaux.",
    routeStopLloret: "Lloret de Mar et la plage de Fenals : à 15 minutes du port",
    routeStopSantaCristina: "Cala Santa Cristina et Cala Treumal : mouillage tranquille entre Blanes et Lloret",
    routeStopCanyelles: "Cala Canyelles : la dernière halte avant la section de falaises vers Tossa",
    routeStopTossa: "Tossa de Mar : baie avec château médiéval, à 30-45 minutes à la barre",
    requirementsTitle: "Conditions et Permis",
    acceptedLicenses: "Permis Acceptés",
    licenciaNavegacion: "Licencia de Navegación (LN) : le permis espagnol minimum, il suffit pour toute notre flotte",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Capitaine de Yacht (Capitán de Yate)",
    icc: "ICC (certificat international)",
    euEquivalent: "Permis équivalents UE",
    verifierLead: "Un titre d'un autre pays ? Vérifiez-le ici en 30 secondes :",
    additionalRequirements: "Conditions Supplémentaires",
    minAge: "Âge minimum : 18 ans",
    validId: "Pièce d'identité valide",
    validLicense: "Titre nautique en cours de validité (apportez l'original)",
    deposit: "Caution : 500 € (remboursable)",
    technicalBriefing: "Briefing technique inclus",
    fleetTitle: "Notre Flotte Avec Permis",
    comparisonTitle: "Quel bateau choisir ? Comparatif rapide",
    comparisonIntro:
      "Les trois partent du Port de Blanes et se pilotent avec la Licencia de Navegación. Ce qui change, c'est la puissance, le nombre de places et le caractère : ce tableau le résume avec le prix de 2 heures par saison.",
    comparisonBoatName: "Bateau",
    comparisonCapacity: "Places",
    comparisonEngine: "Moteur",
    comparisonBestFor: "Idéal pour",
    comparisonPriceLow: "2h basse saison",
    comparisonPriceHigh: "2h août",
    comparisonMingolla: "Débuter au moteur : agile, facile et le plus économique",
    comparisonTrimarchi: "Caractère sportif italien pour des sorties rythmées",
    comparisonPacific: "Groupes de 7 : le plus grand et le plus stable des trois",
    regulationTitle: "Ce que dit la réglementation",
    regulationIntro:
      "Depuis le RD 875/2014, piloter une embarcation de plaisance de plus de 15 CV exige un titre nautique officiel. Nos trois bateaux dépassent ce seuil : pour les louer sans skipper, vous devez donc présenter votre titre en cours de validité. Avec la Licencia de Navegación, vous pouvez déjà mener toute notre flotte.",
    regulationForeign:
      "Si votre titre vient d'un autre pays de l'EEE, la réciprocité européenne s'applique : le Permis Côtier français est accepté, comme l'ICC international. Apportez-le en original le jour du départ, avec votre pièce d'identité.",
    regulationFuelDeposit:
      "Le carburant n'est pas inclus : il se paie à part, selon la consommation réelle. La caution est de 500 € et vous est restituée à la fin si le bateau revient dans l'état où il est parti.",
    howToTitle: "Comment louer un bateau à moteur sans skipper à Blanes",
    howToIntro:
      "Du premier message à la navigation, il y a cinq étapes et aucune n'exige de paiement en ligne : vous réservez, vous faites vérifier votre titre et vous payez au port le jour du départ.",
    howToStep1Title: "Choisissez le bateau et le créneau",
    howToStep1Text:
      "Comparez les trois bateaux du tableau et décidez du nombre d'heures : 2 heures, une demi-journée ou la journée complète. Écrivez-nous par WhatsApp ou réservez depuis le site.",
    howToStep2Title: "Faites vérifier votre titre",
    howToStep2Text:
      "Utilisez le vérificateur en ligne de cette page : vous sélectionnez votre pays et votre titre, et vous savez tout de suite s'il est valable. La Licencia de Navegación espagnole couvre déjà toute la flotte.",
    howToStep3Title: "Venez au Port de Blanes",
    howToStep3Text:
      "Le jour du départ, apportez le titre original, votre pièce d'identité et la caution de 500 €. Le paiement de la location se fait au port, sans passerelle en ligne.",
    howToStep4Title: "Briefing et cap sur Tossa",
    howToStep4Text:
      "Nous passons en revue avec vous le bateau et la zone de navigation en quelques minutes, et vous partez à la barre : Lloret est à 15 minutes et Tossa de Mar à 30-45.",
    howToStep5Title: "Rendez le bateau et récupérez la caution",
    howToStep5Text:
      "Rentrez à l'heure convenue, nous ajustons le carburant selon la consommation réelle et nous vous rendons la caution sur le moment si tout est en ordre.",
    vsMarketplacesTitle: "Réserver en direct ou via une plateforme",
    vsMarketplacesIntro:
      "Nos bateaux figurent aussi sur des portails de location. Le bateau et le port sont les mêmes ; ce qui change, c'est votre interlocuteur avant et pendant votre sortie.",
    vsMarketplacesCol1: "En direct avec nous",
    vsMarketplacesCol2: "Via une plateforme",
    vsMarketplacesRow1Label: "Votre interlocuteur",
    vsMarketplacesRow1Direct: "Les armateurs par WhatsApp, du premier message à la remise du bateau",
    vsMarketplacesRow1Market: "La messagerie du portail et ses délais de réponse",
    vsMarketplacesRow2Label: "Votre titre étranger",
    vsMarketplacesRow2Direct: "Nous le vérifions en ligne avant la réservation",
    vsMarketplacesRow2Market: "Il est contrôlé le jour du départ, au port",
    vsMarketplacesRow3Label: "Garantie mauvais temps",
    vsMarketplacesRow3Direct: "En option : annulation remboursée si la prévision de la veille atteint 15 nœuds",
    vsMarketplacesRow3Market: "Selon les conditions de chaque portail",
    vsMarketplacesRow4Label: "Changements de date",
    vsMarketplacesRow4Direct: "Gratuits jusqu'à 7 jours avant, en nous parlant directement",
    vsMarketplacesRow4Market: "Gérés par l'intermédiaire",
    vsMarketplacesConclusion:
      "Même bateau et même port : en réservant en direct, vous parlez à celui qui vous remet le bateau, votre titre est vérifié avant votre venue et vous pouvez ajouter la Garantie mauvais temps.",
    faqSinPatronQuestion: "Puis-je louer un bateau sans skipper sur la Costa Brava ?",
    faqSinPatronAnswer:
      "Oui. Nos trois bateaux à moteur se louent sans skipper : le skipper, c'est vous, avec votre Licencia de Navegación ou tout titre supérieur en cours de validité. Et si vous préférez ne pas piloter, nous proposons une excursion privée avec skipper professionnel.",
    faqTossaQuestion: "Puis-je rejoindre Tossa de Mar depuis Blanes en pilotant moi-même ?",
    faqTossaAnswer:
      "Oui. Depuis le Port de Blanes, on rejoint la baie de Tossa de Mar en 30-45 minutes avec n'importe lequel de nos bateaux avec permis.",
    faqLanchaQuestion: "Quels bateaux à moteur puis-je louer à Blanes et pour combien de personnes ?",
    faqLanchaAnswer:
      "Trois bateaux de 80 à 115 CV : le Mingolla Brava 19 pour 6 personnes, le Trimarchi 57S pour 7 et le Pacific Craft 625 pour 7. Tous partent du Port de Blanes à l'heure, en demi-journée ou en journée complète.",
    faqTitulacionQuestion: "Quel titre minimum faut-il ? La Licencia de Navegación suffit-elle ?",
    faqTitulacionAnswer:
      "Oui, la Licencia de Navegación (le permis espagnol de base) suffit pour toute notre flotte avec permis. Le PNB, le PER et tout titre supérieur conviennent également, ainsi que les équivalents de l'UE.",
    faqForeignLicenseQuestion: "Mon permis étranger est-il valable (Permis Côtier, SBF See, ICC) ?",
    faqForeignLicenseAnswer:
      "Oui, nous acceptons les titres étrangers équivalents : le Permis Côtier français, le SBF See allemand, l'ICC international et les équivalents des pays de l'EEE. Vérifiez-le avec le vérificateur en ligne de cette page et apportez le titre original le jour du départ.",
    faqPriceQuestion: "Combien coûte la location d'un bateau à moteur à l'heure à Blanes ?",
    faqPriceAnswer:
      "Dès 175 € les 2 heures en basse saison, et dès 210 € en août selon le bateau. La demi-journée et la journée complète ont leurs propres tarifs par saison : le tableau comparatif de cette page et la page des prix en donnent le détail. Le carburant se paie à part.",
    faqFuelQuestion: "Le carburant est-il inclus sur les bateaux avec permis ?",
    faqFuelAnswer:
      "Non. Sur les bateaux avec permis, le carburant se paie à part, selon la consommation réelle de la sortie. L'assurance et l'équipement de sécurité, eux, sont toujours inclus.",
    faqDepositQuestion: "Comment fonctionne la caution de 500 euros ?",
    faqDepositAnswer:
      "Elle est déposée le jour du départ et restituée intégralement lorsque le bateau est rendu dans l'état où il est parti. Il existe aussi une option de caution réduite si vous préférez bloquer un montant plus faible.",
    faqWeatherQuestion: "Que se passe-t-il en cas de mauvais temps le jour de la location ?",
    faqWeatherAnswer:
      "Vous pouvez changer la date gratuitement jusqu'à 7 jours avant le départ. Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps, vous pouvez en plus annuler vous-même avec remboursement intégral si la prévision AEMET de la veille annonce un avis côtier ou un vent de 15 nœuds ou plus.",
    faqCrossLinkLabel: "Voir les bateaux avec permis",
    crossLinkFromFree: "Vous avez un titre ? Des bateaux de 80 à 115 CV jusqu'à Tossa",
    linksTitle: "Continuez à explorer",
    linksBlanes: "Port de Blanes : le point de départ",
    linksTossa: "Location de bateau à Tossa de Mar",
    linksBlogTossa: "L'itinéraire de Blanes à Tossa pas à pas",
    linksPricing: "Prix par saison et par durée",
    linksNoLicense: "Sans titre ? Partez avec skipper",
    linksSkipper: "Vous préférez un skipper ? Excursion privée avec capitaine",
    ctaTitle: "Vous avez le permis ? Le bateau vous attend à Blanes",
    ctaDescription:
      "Dites-nous le jour, les heures et combien vous êtes, et nous vous confirmons la disponibilité tout de suite. Sans paiement en ligne : vous réservez par WhatsApp et vous payez au port.",
    ctaButton: "Réserver mon bateau",
  },
  blogPage: {
    title: "Blog de Navigation",
    subtitle:
      "Guides, conseils et destinations pour profiter au maximum de votre expérience en bateau sur la Costa Brava",
    breadcrumbHome: "Accueil",
    breadcrumbBlog: "Blog",
    article: "article",
    articles: "articles",
    inCategory: "dans",
    filterPlaceholder: "Filtrer par catégorie",
    allCategories: "Toutes les catégories",
    searchPlaceholder: "Rechercher un article",
    noArticles: "Aucun article dans cette catégorie",
    errorTitle: "Erreur lors du chargement des articles",
    errorDescription:
      "Nous n'avons pas pu charger les articles du blog pour le moment. Veuillez réessayer plus tard.",
    retry: "Réessayer",
    prevPage: "Page précédente",
    nextPage: "Page suivante",
    goToPage: "Aller à la page",
    featuredArticle: "À la une",
    readMore: "Lire l'article",
    minRead: "min de lecture",
    ctaBanner: "Vous savez quel bateau vous voulez ? R\u00E9servez d\u00E8s 75\u20AC/h",
    ctaBannerButton: "R\u00E9server maintenant",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Trouver mon bateau",
  },
  socialProof: {
    googleReviews: "sur Google",
    happyCustomers: "clients satisfaits",
    since2020: "Depuis 2020 à Blanes",
  },

  comparison: {
    title: "Avez-vous un permis bateau ?",
    subtitle: "Trois fa\u00E7ons de prendre la mer depuis le port de Blanes, avec ou sans permis.",
    withLicense: "Oui, j'ai un permis",
    withLicenseDesc: "Vous pilotez. Plus de puissance, plus de rayon d'action et cap libre jusqu'\u00E0 Tossa de Mar.",
    licenseRequired: "La Licencia de Navegaci\u00F3n de base suffit",
    licenseFeature1: "Bateaux puissants jusqu'\u00E0 {maxHP} CV",
    licenseFeature2: "Jusqu'\u00E0 7 places et plus d'autonomie",
    licenseFeature3: "Tossa de Mar en 30-45 minutes",
    licenseFeature4: "Nous v\u00E9rifions les titres \u00E9trangers en ligne",
    titulin: "Pas encore, je veux le passer",
    titulinDesc:
      "Le titulín est le titre nautique d'initiation. Il permet de piloter nos bateaux avec permis, et il est délivré par des écoles nautiques agréées.",
    titulinBadge: "S'obtient en 1 jour, sans examen",
    titulinFeature1: "2 heures de th\u00E9orie et 4 de pratique \u00E0 bord",
    titulinFeature2: "Sans examen, permis physique sous environ 2 semaines",
    titulinFeature3: "N'expire jamais, valable dans toute l'Espagne",
    titulinFeature4: "Il couvre nos trois bateaux avec permis",
    titulinCta: "Comment \u00E7a marche",
    captained: "Non, et je pr\u00E9f\u00E8re ne pas barrer",
    captainedDesc:
      "Un skipper professionnel vous emm\u00E8ne dans les criques et grottes marines entre Blanes et Tossa pendant que vous profitez.",
    captainedBadge: "Sans permis ni exp\u00E9rience",
    captainedFeature1: "Skipper professionnel \u00E0 bord",
    captainedFeature2: "Personne \u00E0 bord n'a besoin de permis",
    captainedFeature3: "Jusqu'\u00E0 6 personnes, avec arr\u00EAt baignade",
    captainedFeature4: "Non concern\u00E9e par la nouvelle loi",
    captainedCta: "Voir l'excursion",
    licenseFreeBannerTitle: "Pas encore de permis ? Jusqu'au 30 septembre 2026",
    licenseFreeBannerBody:
      "Le RD 1188/2025 exige un titre nautique de tout locataire \u00E0 partir du 1er octobre 2026. D'ici l\u00E0, nos bateaux sans permis se louent comme toujours, carburant inclus.",
    licenseFreeBannerCta: "Voir les bateaux sans permis",
    fromPrice: "À partir de",
    compare: "Comparer les bateaux",
    tableCapacity: "Capacité",
    tableLicense: "Permis",
    tableEngine: "Moteur",
    tableDuration: "Durée",
    tablePriceFrom: "Prix depuis",
    tablePricePerPerson: "Prix/personne dès",
    tableRating: "Évaluation",
    tableFuelIncluded: "Carburant inclus",
    tableYes: "Oui",
    tableNo: "Non",
    viewBoats: "Voir les bateaux",
    viewAll: "Voir tous",
  },

  socialProofToast: {
    booked: "A réservé",
    forPeople: "pour {n} personnes",
    from: "de",
    minutesAgo: "Il y a {n} min",
    hoursAgo: "Il y a {n}h",
    daysAgo: "Il y a {n} jours",
    recently: "Récemment",
  },

  pricing: {
    save: "Économisez",
    highSeason: "Haute saison",
    depositLabel: "Caution",
    depositRefundable: "remboursable",
    payAtPort: "Payée et rendue au port",
  },

  priceSummary: {
    base: "Base",
    extras: "Extras",
    discount: "Remise",
    total: "Total",
    seeDetails: "Voir détail",
  },

  recommendation: {
    howManyPeople: "Combien de personnes êtes-vous?",
    people: "personnes",
    recommendedForYou: "Recommandé pour vous",
    bestFor: "Idéal pour {n} personnes",
    all: "Tous",
    licenseFilter: "Permis",
    withoutLicense: "Pas de permis requis",
    withLicense: "Permis requis",
  },

  boatQuiz: {
    dialogTitle: "Quiz : trouvez votre bateau",
    title: "Trouvez votre bateau idéal",
    subtitle: "Répondez à 3 questions et nous vous recommandons le bateau parfait",
    q1: "Combien de personnes êtes-vous?",
    q1options: ["2 personnes", "3-4 personnes", "5 personnes", "6+ personnes"],
    q2: "Combien de temps voulez-vous naviguer?",
    q2options: ["1-2 heures", "3-4 heures (demi-journée)", "6-8 heures (journée complète)"],
    q3: "Quel est votre budget?",
    q3options: ["Économique", "Moyen (100-200€)", "Sans limite"],
    result: "Votre bateau idéal est...",
    bestMatch: "Meilleur choix",
    alsoConsider: "Vous pouvez aussi considérer",
    bookNow: "Réserver maintenant",
    viewDetails: "Voir les détails",
    back: "Retour",
    restart: "Recommencer",
    people: "personnes",
    noMatchTitle: "Aucune correspondance exacte",
    noMatchCta: "Écrivez-nous sur WhatsApp",
    reasons: {
      "astec-400": "Parfait pour les couples. Le meilleur prix par personne de toute la flotte.",
      "solar-450": "Grand bain de soleil pour bronzer. Idéal pour profiter des criques.",
      "remus-450": "Stable et facile à manœuvrer. Excellent pour les familles.",
      "remus-450-ii":
        "Sœur du Remus 450, prête quand le premier est réservé. Même stabilité, même plan.",
      "astec-480": "L'option premium sans permis. Bluetooth et plus d'espace.",
      "mingolla-brava-19": "Spacieux pour les groupes. Douche et table à manger à bord.",
      "trimarchi-57s": "Puissant et rapide. Atteint Tossa de Mar en 30 minutes.",
      "pacific-craft-625":
        "Le plus grand, le plus luxueux et le plus complet. Pour un plaisir inégalé.",
      "excursion-privada":
        "Journée entière sans soucis. Skipper professionnel, criques secrètes et confort maximal.",
    },
  },

  reviewSummary: {
    title: "Résumé de votre réservation",
    modify: "Modifier",
    modifyShort: "Modifier",
    schedule: "Horaire",
  },

  endowment: {
    yourTripIn: "Votre voyage en {boat}",
    customizeExperience: "Personnalisez votre expérience",
    confirmYourBooking: "Confirmez votre réservation",
    yourPrice: "Votre prix",
    yourTrip: "Votre voyage",
    yourExperience: "Votre expérience",
    confirmStep: "Confirmer",
    yourBoat: "Votre {boat}",
  },

  homeHowTo: {
    name: "Comment louer un bateau à Blanes, Costa Brava",
    description: "Guide pas à pas pour louer un bateau à Blanes : vérifiez votre titre, choisissez le bateau et réservez.",
    steps: [
      { name: "Vérifiez votre titre", text: "La Licencia de Navegación suffit pour toute la flotte à permis, et les titres étrangers équivalents (ICC, Permis Côtier, SBF See) sont vérifiés gratuitement en ligne avant la réservation. Sans titre, réservez l'excursion privée avec skipper, qui n'en exige pas." },
      { name: "Choisissez votre bateau", text: "Bateaux à moteur de 80 à 115 CV que vous pilotez vous-même, ou excursion privée avec skipper professionnel. Le carburant est facturé à part." },
      { name: "Choisissez la date et l'horaire", text: "Choisissez la date, l'heure de départ et la durée. Disponible d'avril à octobre, 09h00-20h00." },
      { name: "Confirmez votre réservation", text: "Réservez par WhatsApp (+34 611 500 372) ou sur le site. Si vous pilotez vous-même, apportez le titre original le jour du départ." },
      { name: "Briefing et en route", text: "Briefing de sécurité au port de Blanes, puis cap libre vers les criques et jusqu'à Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Questions fréquentes",
    subtitle: "Les réponses que vous cherchez, sans petits caractères",
    viewAll: "Voir toutes les questions fréquentes",
    items: [
      {
        id: "normativa2026",
        question: "Est-il vrai qu'en 2026 la location de bateaux sans permis prend fin ?",
        answer:
          "Oui, la loi a changé : le RD 1188/2025 exige un titre nautique pour louer tout bateau à moteur depuis le 1er octobre 2026, et depuis cette date nous ne louons plus de bateaux sans permis. La Licencia de Navegación (titulín) suffit (on l'obtient en 1 jour, sans examen), ou tout titre supérieur ou étranger équivalent. L'excursion avec skipper n'est pas concernée : là, un professionnel barre le bateau.",
      },
      {
        id: "titulin",
        question: "Qu'est-ce que le titul\u00EDn et comment l'obtenir ?",
        answer:
          "Le titulín est la Licencia de Navegación : le titre nautique le plus rapide d'Espagne. On l'obtient en un jour avec 2 heures de théorie et 4 de pratique à bord, sans examen, et il n'expire jamais. Il permet de mener des bateaux jusqu'à 6 mètres, de jour et jusqu'à 2 milles d'un abri : dans notre flotte, le Mingolla Brava 19, le Trimarchi 57S et le Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "Quels sont les tarifs de location ?",
        answer:
          "Bateaux avec permis à partir de {licBaja2h}€ les 2 heures en basse saison, sans carburant (2h, 4h, 8h). Excursion privée avec skipper à partir de {excursionBaja2h}€ les 2 heures. Les prix varient selon la saison (juillet/août) et le bateau.",
      },
      {
        id: "sin-licencia",
        question: "Puis-je louer un bateau sans permis nautique ?",
        answer:
          "Depuis le 1er octobre 2026, non : le RD 1188/2025 exige un titre de tout locataire d'un bateau à moteur. La Licencia de Navegación (titulín) s'obtient en une journée, sans examen, dans une école nautique agréée. Si vous préférez ne pas passer de titre, l'excursion avec skipper n'en exige aucun.",
      },
      {
        id: "incluye",
        question: "Qu'est-ce qui est inclus dans le prix ?",
        answer:
          "Toutes les locations incluent : bateau équipé, gilets de sauvetage, kit de sécurité, ancre, échelle de bain, instructions et assurance de base. Le carburant se paie à part, selon la consommation.",
      },
      {
        id: "cancelacion",
        question: "Quelle est la politique d'annulation ?",
        answer:
          "Changement de date gratuit jusqu'à 7 jours avant le départ (sous réserve de disponibilité). Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps souscrite, vous pouvez en plus annuler vous-même avec remboursement intégral (hors prix de la garantie elle-même) si, la veille, l'AEMET prévoit un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau, même si la sortie restait possible. En dehors de ces cas, les réservations confirmées avec acompte ne sont pas remboursées en espèces.",
      },
      {
        id: "mal-tiempo",
        question: "Que se passe-t-il en cas de mauvais temps ?",
        answer:
          "Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Le critère est objectif : avis côtier officiel de l'AEMET pour la zone pendant votre créneau de location, vent soutenu ou rafales au-dessus de 20 nœuds, ou décision de notre personnel pour des raisons de sécurité. Avec la Garantie mauvais temps, vous pouvez en plus annuler vous-même, jusqu'à l'heure de départ, avec remboursement intégral (hors prix de la garantie elle-même) si la prévision AEMET publiée la veille annonce un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau. Sans la garantie, si la sortie est possible et que vous préférez ne pas venir, il n'y a pas de remboursement.",
      },
      {
        id: "experiencia",
        question: "Ai-je besoin d'expérience préalable ?",
        answer:
          "Aucune autre expérience que celle du titulín, qui inclut de la pratique. Avant de partir, nous vous donnons une explication complète du bateau (10-15 min), et si vous préférez ne pas tenir la barre, vous partez avec skipper.",
      },
      {
        id: "comida-bebida",
        question: "Puis-je apporter de la nourriture et des boissons ?",
        answer:
          "Bien sûr ! Vous pouvez apporter votre propre nourriture, boissons et en-cas. Nous avons une glacière à bord. Nous demandons simplement de ne pas utiliser de verre pour des raisons de sécurité.",
      },
      {
        id: "fianza",
        question: "Qu'est-ce que la caution et quand est-elle rendue ?",
        answer:
          "La caution est un dépôt de garantie (200-500€ selon le bateau) payé au port avant le départ et intégralement restitué au retour si le bateau est en bon état.",
      },
      {
        id: "equipamiento-seguridad",
        question: "Quel équipement de sécurité est inclus ?",
        answer:
          "Tous nos bateaux comprennent des gilets de sauvetage pour tous les passagers, une trousse de premiers secours, un extincteur, une ancre et un kit de signalisation conforme à la réglementation.",
      },
      {
        id: "descuentos",
        question: "Y a-t-il des réductions pour les groupes ou les réservations anticipées ?",
        answer:
          "Le prix affiché est le prix final : nous n'utilisons pas de codes de réduction. Les sorties à la journée reviennent moins cher à l'heure que les demi-journées, et pour les grands groupes nous préparons un devis par WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "Jusqu'où puis-je naviguer ?",
        answer:
          "Au nord, jusqu'à Sant Feliu de Guíxols ; au sud, sans limite. Nous vous recommandons les criques de Sa Forcanera, Cala Bona et Cala Sant Francesc.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Votre bateau est réservé pendant",
    expired: "Votre réservation a expiré",
    selectAnother: "Veuillez sélectionner un autre horaire",
    hurry: "Dépêchez-vous",
    expiredSoft:
      "Votre sélection a peut-être changé. Vous pouvez continuer, mais nous vous recommandons de vérifier la disponibilité.",
    verifyButton: "Vérifier",
  },

  scarcity: {
    soldOutToday: "Complet aujourd'hui",
    onlyXSlots: "Seulement {count} créneaux aujourd'hui",
    availableToday: "Disponible aujourd'hui",
  },


  confirmation: {
    title: "Demande de réservation envoyée avec succès",
    responseTime: "Nous répondons en moins de 2 h sur WhatsApp",
    summary: "Résumé de votre demande",
    labels: {
      boat: "Bateau",
      date: "Date",
      time: "Heure",
      duration: "Durée",
      people: "Personnes",
      price: "Prix",
    },
    copyError: "Erreur de copie",
    copyErrorDescription: "Impossible de copier dans le presse-papiers.",
    copyCode: "Copier le code",
    checklist: "Quoi apporter",
    checklistItems: [
      "Crème solaire et casquette",
      "Serviette",
      "Eau et en-cas",
      "Caméra étanche ou pochette téléphone",
      "Vêtements chauds (il peut faire frais en mer)",
    ],
    whatsNext: "Prochaines étapes",
    whatsNextSteps: [
      "Vous recevrez une confirmation par WhatsApp en moins de 2 heures",
      "24h avant : rappel avec instructions",
      "Jour de la location : présentez-vous au Puerto de Blanes",
    ],
    shareTitle: "Partagez votre aventure",
    shareWhatsApp: "Partager sur WhatsApp",
    copyLink: "Copier le lien",
    shareWhatsAppMessage: "Je vais louer un bateau à Blanes avec Costa Brava Rent a Boat",
    repeatBooking: "Envie de revenir ?",
    saveDiscount: "Économisez 10% sur votre prochaine réservation",
    discountCode: "Utilisez le code",
    linkCopied: "Lien copié",
    close: "Fermer",
  },
  authority: {
    foreignLicenseVerified: "Nous v\u00E9rifions votre titre \u00E9tranger",
    yearsExperience: "+7 étés d'expérience",
    fullInsurance: "Assurance incluse",
    happyCustomers: "5000+ clients satisfaits",
    fleetInsured: "Assurance RC et accidents incluse",
    zeroIncidents: "0 incidents de sécurité",
    certifiedCaptains: "Capitaines certifiés",
    officialPort: "Port officiel de Blanes",
    registeredBusiness: "Entreprise enregistrée en Espagne",
    maritimeInsurance: "Assurance RC et accidents des occupants",
    gdprCompliant: "Conforme au RGPD",
  },
  reciprocity: {
    captainTip: "Conseil du capitaine",
    captainTipText:
      "Si c'est votre première fois, choisissez un bateau sans permis pour 4h le matin. La mer est plus calme et vous aurez largement le temps d'explorer 2-3 criques.",
    whatToBring: "Quoi apporter à bord",
    sunscreen: "Crème solaire biodégradable (protégez la mer)",
    towels: "Serviettes et maillot de bain",
    waterSnacks: "Eau et en-cas",
    sunglasses: "Lunettes de soleil avec cordon",
    camera: "Caméra étanche (GoPro)",
    freeGuideTitle: "Guide gratuit des criques secrètes",
    freeGuideSubtitle:
      "Recevez notre guide des 10 meilleures criques de la Costa Brava accessibles uniquement en bateau",
    sendFreeGuide: "Envoyer le guide gratuit",
    freeGuideSent: "Guide envoyé ! Vérifiez votre email.",
  },
  notFound: {
    title: "Page non trouvée",
    description: "La page que vous cherchez n'existe pas ou a été déplacée",
    backHome: "Retour à l'accueil",
  },
  cancelBooking: {
    tokenNotFound: "Token d'annulation introuvable",
  },

  a11y: {
    goToHomePage: "Aller a la page d'accueil de Costa Brava Rent a Boat",
    bookBoatNow: "Reserver un bateau maintenant",
    accessMyAccount: "Acceder a mon compte",
    openNavMenu: "Ouvrir le menu de navigation",
    closeNavMenu: "Fermer le menu de navigation",
    mobileNavMenu: "Menu de navigation mobile",
    switchToLightMode: "Passer en mode clair",
    switchToDarkMode: "Passer en mode sombre",
    decreasePeople: "Reduire le nombre de personnes",
    increasePeople: "Augmenter le nombre de personnes",
    remove: "Supprimer",
    bookingForm: "Formulaire de reservation",
    goBackToStep: "Revenir a l'etape precedente",
    continueToStep: "Continuer a l'etape suivante",
    submitBookingWhatsApp: "Envoyer la demande de reservation par WhatsApp",
    sendingBooking: "Envoi de la demande de réservation…",
    openingWhatsApp: "Ouverture de WhatsApp",
    retry: "Réessayer",
    sending: "Envoi…",
    maxPeople: "{max} personnes maximum par réservation.",
    minPeople: "Il faut au moins une personne.",
    filterByLicense: "Filtrer par permis bateau",
    phonePrefix: "Indicatif telephonique",
    scrollToTop: "Retour en haut",
    close: "Fermer",
    callPhone: "Appeler le telephone",
    sendEmail: "Envoyer un email a",
    viewOnMap: "Voir l'emplacement sur Google Maps",
    checkWhatsApp: "Verifier la disponibilite par WhatsApp",
    viewBoatDetails: "Voir les details du bateau",
    gridView: "Vue en grille",
    reviewPrev: "Avis précédent",
    reviewNext: "Avis suivant",
    stepOf: "de",
    adminAccess: "Accès administration",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Prenez les commandes d'un jet ski sur un circuit balisé face à Blanes. Idéal pour goûter à l'adrénaline du jet ski sans permis : briefing de sécurité et gilet de sauvetage inclus.",
    "jetski-excursion-monitor":
      "Parcourez la Costa Brava en jet ski accompagné d'un moniteur diplômé, sur un itinéraire guidé de Blanes vers Tossa de Mar à travers les criques de Blanes et de Lloret. Sans permis, avec briefing, gilet et carburant du parcours inclus.",
    "solar-450":
      "Conçu pour les amoureux du soleil. Son solarium rembourrré est le plus grand de toute la flotte sans permis : mouillez dans une crique aux eaux turquoise près de Blanes et détendez-vous comme nulle part ailleurs. Aucun permis nécessaire, nous vous apprenons à le piloter en 15 minutes. Carburant, assurance et équipement de sécurité inclus.",
    "remus-450":
      "Le bateau le plus loué de Blanes et le premier choix des couples et familles avec enfants. Son auvent Bi Mini couvre tout le bateau pour protéger les petits du soleil, et sa stabilité le rend idéal pour une première sortie en mer. Parfait pour 2 à 5 personnes à la recherche d'une journée tranquille dans des criques aux eaux cristallines. Nous vous apprenons à le manoeuvrer en 15 minutes. Carburant, assurance et équipement de sécurité inclus.",
    "remus-450-ii":
      "Même modèle que notre bateau le plus populaire, avec disponibilité garantie même en plein mois d'août. Idéal quand le Remus 450 est déjà réservé : profitez du même confort, de la même stabilité et de l'auvent Bi Mini tant apprécié des familles sur la Costa Brava. Carburant, assurance et équipement de sécurité inclus.",
    "astec-400":
      "L'option la plus économique pour les couples et familles qui veulent profiter de la mer sans trop dépenser. À 2-4 passagers, le prix par personne est le plus bas de toute la flotte. Stable, facile à manoeuvrer et avec un auvent Bi Mini pour protéger les petits. Mouillez dans des criques calmes près de Blanes, aucun permis bateau nécessaire. Carburant, assurance et équipement de sécurité inclus.",
    "astec-480":
      "L'expérience premium sans permis. Avec 4,80 m, haut-parleurs Bluetooth, solarium rembourré et double réservoir, c'est le bateau sans permis le plus complet de Blanes. Naviguez vers les plus belles criques de la Costa Brava avec votre musique préférée. Carburant, assurance et équipement de sécurité inclus.",
    "trimarchi-57s":
      "110 cv de design italien pour des groupes jusqu'à 7 personnes qui veulent adrénaline et confort à parts égales. Double solarium à la proue et à la poupe, table centrale pour déjeuner au mouillage dans une crique et la puissance pour atteindre n'importe quel recoin entre Blanes et Tossa de Mar en minutes. Le bateau de ceux qui veulent de la vitesse sans rien sacrifier. Licencia de Navegación (LN) ou titre supérieur requis.",
    "mingolla-brava-19":
      "Le hors-bord idéal pour explorer toute la côte : Lloret de Mar en 15 minutes, Tossa de Mar en une demi-heure. Avec 80 cv, GPS et sondeur, vous atteindrez des criques inaccessibles aux autres bateaux. Douche d'eau douce, Bluetooth et arceau inox pour les sports nautiques. Tout l'équipement pour parcourir la Costa Brava en toute liberté. Licencia de Navegación (LN) ou titre supérieur requis.",
    "pacific-craft-625":
      "Le meilleur bateau à louer à Blanes. 5,90 m de longueur d'immatriculation (le « 625 » est le nom commercial, pas la mesure), moteur Yamaha 115 cv et espace de luxe pour 7 personnes. Double solarium, table pour déjeuner au mouillage, douche d'eau douce et commandes électroniques. Pour ceux qui ne veulent aucun compromis et recherchent l'expérience nautique la plus complète de la Costa Brava. Licencia de Navegación (LN) ou titre supérieur requis.",
    "excursion-privada":
      "Vous n'avez qu'à profiter : notre skipper professionnel vous emmène vers des criques secrètes, des grottes marines et des recoins inaccessibles à pied entre Blanes et Tossa de Mar. Vous mouillerez dans la crique parfaite du jour, choisie selon le vent et les courants. Idéal pour les célébrations, anniversaires ou familles qui souhaitent une excursion privée exclusive sur la Costa Brava sans aucun souci.",
  },
  boatTeasers: {
    "jetski-circuito": "Circuit balisé devant Blanes, avec briefing de sécurité et gilet inclus.",
    "jetski-excursion-monitor": "Parcours guidé en jet ski avec moniteur, de Blanes à Tossa de Mar. Carburant inclus.",
    "solar-450": "Le solarium matelassé le plus large de la flotte, pour mouiller dans une crique et bronzer.",
    "remus-450": "Un taud couvre tout le bateau, avec une grande stabilité : idéal pour les familles avec enfants.",
    "remus-450-ii": "Même modèle que le Remus 450, avec taud et stabilité, si le premier est déjà réservé.",
    "astec-400": "Bateau simple et stable pour 2 à 4 personnes, avec taud et le prix par personne le plus bas.",
    "astec-480": "La plus complète de sa gamme : musique bluetooth, solarium matelassé et double réservoir.",
    "trimarchi-57s": "110 ch et double solarium pour jusqu'à 7 personnes, avec table pour déjeuner au mouillage.",
    "mingolla-brava-19": "80 ch avec GPS et sondeur : Lloret en 15 minutes, Tossa de Mar en une demi-heure.",
    "pacific-craft-625": "Yamaha 115 ch, double solarium et place pour 7 personnes. La plus complète avec permis.",
    "excursion-privada": "Vous profitez, c'est tout : skipper professionnel, criques et grottes entre Blanes et Tossa de Mar.",
  },

  // TODO: pro-translate — traduction fonctionnelle, à faire relire avant usage marketing FR
  rangeFromBlanes: {
    eyebrowHome: "PORTÉE DE NAVIGATION RÉELLE",
    headlineHome:
      "Jusqu'o\u00F9 vous allez depuis Blanes avec votre permis",
    introHome:
      "Avec la Licencia de Navegación (LN) ou un titre supérieur, vous pilotez nos bateaux de 80 à 115 CV et la côte s'ouvre : Lloret en 15 minutes, Cala Canyelles, Tossa de Mar en 30-45 minutes et, à la journée, Sant Feliu et Platja d'Aro. Sans permis, vous faites le même trajet avec un skipper.",
    eyebrowLloret: "PREMIER TRONÇON · 25 MIN DE NAVIGATION",
    headlineLloret: "Les 7 criques entre Blanes et Playa de Fenals",
    introLloret:
      "Dans l'ordre depuis le port de Blanes. Distances cumulées à 5 nœuds de croisière.",
    sinLicenciaTitle:
      "Les criques entre Blanes et Fenals (7 arrêts)",
    limitLabel: "FIN DU TRONÇON",
    limitBoxTitle: "Pourquoi ce tronçon s'arrête-t-il à Fenals ?",
    limitBoxBody:
      "Jusqu'au 30 septembre 2026, la plage de Fenals était la limite des bateaux sans permis (2 milles de la côte, 5 nœuds, 15 CV). Depuis le 1er octobre, plus aucun bateau ne se loue sans permis : avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou avec un skipper, la route continue vers le nord.",
    noteNorthOfFenals:
      "Note : la plage de Lloret (centre), Cala Banys et Cala Canyelles sont au nord de Fenals ; avec le titulín ou avec un skipper, vous y arrivez aussi.",
    conLicenciaTitle:
      "Avec la Licencia de Navegaci\u00F3n (LN) : toute la c\u00F4te",
    conLicenciaIntro:
      "Avec une Licencia de Navegaci\u00F3n (LN) ou un skipper \u00E0 bord, la route continue vers le nord :",
    ext: {
      lloretCenter: "Lloret centre et Cala Banys (après Fenals)",
      canyelles: "Cala Canyelles, petit port de plaisance",
      morisca: "Cala Morisca : sans accès par la route, facile à rejoindre en bateau",
      tossa: "Tossa de Mar, Vila Vella médiévale depuis la mer (~30-45 min)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (demi-journée / journée complète)",
    },
    ctaFleet:
      "Qu'est-ce que le titulín",
    ctaLicensed: "Bateaux avec Licencia de Navegación",
    internalLinks:
      'Vous voulez voir toutes les routes ? Consultez la <a href="/fr/location-bateau-blanes" class="underline text-primary hover:text-primary/80">location de bateaux à Blanes</a>, la <a href="/fr/location-bateau-lloret-de-mar" class="underline text-primary hover:text-primary/80">location de bateau à Lloret de Mar</a>, l\'extension avec permis <a href="/fr/location-bateau-tossa-de-mar" class="underline text-primary hover:text-primary/80">jusqu\'à Tossa de Mar</a>, toutes les <a href="/fr/location-bateau-costa-brava" class="underline text-primary hover:text-primary/80">routes sur la Costa Brava</a> et la <a href="/fr/location-bateau-pres-barcelone" class="underline text-primary hover:text-primary/80">location de bateau près de Barcelone</a>. Tarifs complets dans <a href="/fr/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Combien coûte la location d\'un bateau à Blanes</a>.',
  },

  editorialMoment: {
    copy: "Des criques qui n'existent que si vous arrivez en bateau.",
    alt: "Vue aérienne d'une crique cachée de la Costa Brava aux eaux turquoise, un bateau à l'ancre près d'une falaise couverte de pins et deux baigneurs dans l'eau",
  },

  emotionTags: {
    sunLovers: "Pour les amateurs de soleil",
    familyFavorite: "Favori des familles",
    alwaysAvailable: "Toujours disponible",
    bestPrice: "Meilleur prix par personne",
    premiumNoLicense: "Premium sans permis",
    explorer: "L'explorateur",
    adrenaline: "Pure adrénaline",
    luxury: "L'expérience de luxe",
    vip: "VIP : profitez simplement",
  },
  bookingTrust: {
    customers: "Plus de 5000 clients",
    rating: "4.8 Google",
    confirmation: "Réponse en moins de 2 heures",
    securePayment: "Réservation sécurisée",
    insuranceIncluded: "Assurance incluse",
    replyTime: "Réponse en moins de 2 h sur WhatsApp",
  },
  returnVisitor: {
    welcomeBack: "Bon retour parmi nous",
    stillThinking: "Vous hésitez encore pour le {boat} ?",
    continueBooking: "Reprendre où vous en étiez",
    checkAvailability: "Voir les disponibilités",
  },
  neuro: {
    mostPopular: "Le plus populaire",
    bestValue: "Meilleur rapport qualité-prix",
    perHour: "/heure",
  },
  valueStack: {
    title: "Inclus dans le prix :",
    fuelIncluded: "Carburant inclus",
    insurance: "Assurance responsabilité civile avec couverture accidents pour les occupants",
    safetyEquipment: "Équipement de sécurité complet",
    briefing: "Formation de 15 min incluse",
    securePayment: "Réservation sécurisée",
    gpsAndSonar: "GPS et sondeur inclus",
    professionalSkipper: "Skipper professionnel inclus",
  },
  liveInterest: {
    viewing: "{count} personnes regardent ce bateau en ce moment",
  },
  adaptiveUrgency: {
    highDemandWeekend: "Forte demande ce week-end",
    bookingsToday: "{count} réservations aujourd'hui",
    mostBookedWeek: "Le plus réservé cette semaine",
    onlyXSlots: "Plus que {count} créneaux pour le {date}",
    limitedAvailability: "Disponibilité limitée",
  },
  trustEscalation: {
    familiesThisSeason: "100+ familles cette saison",
    bookingsThisWeek: "{count}+ réservations cette semaine",
    officialPort: "Port officiel de Blanes",
    googleRating: "4.8 sur Google",
    fullInsurance: "Assurance incluse",
    yearsExperience: "5 ans d'expérience",
  },
  sensoryHero: {
    morningLine: "Sentez la brise méditerranéenne sur votre peau",
    afternoonLine: "Demain, ce pourrait être votre coucher de soleil",
    eveningLine: "Réveillez-vous demain sur l'eau",
    nightLine: "Demain, la mer vous attend",
    seasonLow: "Saison tranquille, des criques rien que pour vous",
    seasonMid: "Le meilleur moment de l'été commence maintenant",
    seasonHigh: "Dernières places d'août, ne tardez plus",
    seasonOff: "La saison ouvre en avril",
  },
  pricingPage: {
    heroTitle: "Tarifs Location de Bateaux à Blanes",
    heroSubtitle:
      "Consultez et comparez les tarifs de nos bateaux à moteur avec permis et de l'excursion privée avec skipper. Basse, moyenne et haute saison.",
    fuelBadge: "Carburant en sus, selon la consommation",
    fleetCountSuffix: "embarcations disponibles",
    portAccessible: "Port de Blanes : accessible depuis",
    seasonLabels: {
      BAJA: "Avr-Juin, Sep-Oct",
      MEDIA: "Juillet",
      ALTA: "Août",
    },
    seasonNames: {
      BAJA: "Basse Saison",
      MEDIA: "Moyenne Saison",
      ALTA: "Haute Saison",
    },
    seasonShort: {
      BAJA: "Basse",
      MEDIA: "Moyenne",
      ALTA: "Haute",
    },
    licenseTypes: {
      none: "Sans permis",
      navegacion: "Permis Côtier",
      pnb: "PNB requis",
      per: "PER requis",
      patron_yate: "Capitaine de Yacht",
      capitan_yate: "Capitaine de Yacht",
      captained: "Avec skipper",
    },
    licenseFallback: "Avec permis",
    table: {
      boat: "Bateau",
      capacity: "Capacité",
      license: "Permis",
    },
    fuelIncludedTag: "Carburant incl.",
    fuelIncludedFull: "Carburant inclus",
    perHour: "/h",
    perHourLong: "/heure",
    from: "À partir de",
    reserveButton: "Réserver",
    reserveSpecificButton: "Réserver {name}",
    peopleSuffix: "personnes",
    info: {
      whatIncludesTitle: "Qu'est-ce qui est inclus dans le tarif ?",
      fuelIncludedItem: "<strong>Carburant en sus</strong>, selon la consommation réelle de la sortie",
      insurance: "Assurance responsabilité civile avec couverture accidents pour les occupants",
      briefing: "Formation de 15 minutes avant le départ",
      equipment: "Équipement de snorkeling et paddle (selon disponibilité)",
      importantTitle: "Informations importantes",
      minPerHour:
        "Les tarifs affichés sont le <strong>minimum par heure</strong>. Selon la durée choisie, le prix horaire peut varier.",
      deposit:
        "Une <strong>caution</strong> est demandée et restituée à la fin de la location sans incident.",
      freeCancellation:
        "<strong>Changement de date gratuit</strong> avec un minimum de 7 jours d'anticipation.",
      licenseRequired:
        "Les bateaux avec permis nécessitent une <strong>Licencia de Navegación espagnole ou un titre supérieur</strong> (PNB/PER) en cours de validité. La Licencia de Navegación suffit pour toute notre flotte avec permis.",
    },
    faqTitle: "Questions fréquentes sur les tarifs",
    faq: {
      q1: "Combien coûte la location d'un bateau sans permis à Blanes ?",
      a1Template:
        "Depuis le 1er octobre 2026, nous ne louons plus de bateaux sans permis : le RD 1188/2025 exige un titre nautique pour louer tout bateau à moteur. Avec la Licencia de Navegación (titulín, s'obtient en 1 jour sans examen), vous louez nos bateaux à moteur à partir de {licBaja2h} € les 2 heures en basse saison ; sans titre, l'excursion privée avec skipper est à partir de {excursionBaja2h} € les 2 heures.",
      q2: "Le carburant est-il inclus dans le tarif ?",
      a2: "Non. Aucun de nos bateaux n'inclut le carburant : il se paie à part, selon la consommation réelle de la sortie.",
      q3: "Y a-t-il une différence de tarif entre basse et haute saison ?",
      a3: "Oui. La basse saison (avril-juin et septembre-octobre) offre les meilleurs tarifs. La moyenne saison correspond à juillet avec des tarifs intermédiaires, et la haute saison est en août avec les tarifs les plus élevés. Nous recommandons de réserver en basse saison pour le meilleur rapport qualité-prix.",
      q4: "Combien coûte la location d'un bateau avec permis ?",
      a4Template:
        "Les bateaux avec permis à Blanes coûtent à partir de {licBaja2h} €/2h en basse saison. La Licencia de Navegación (LN) suffit, comme tout titre supérieur. Ce sont des bateaux plus puissants avec une plus grande autonomie pour explorer la Costa Brava.",
    },
    cta: {
      title: "Réservez votre bateau au meilleur tarif",
      subtitle: "Choisissez votre bateau, date et horaire. Nous confirmons en moins de 2 heures.",
      button: "Réserver maintenant",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Location de Bateaux près de Barcelone",
      description:
        "À seulement 70 minutes de Barcelone, le port de Blanes vous offre la meilleure expérience nautique de la Costa Brava. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
      badgeDistance: "70 min depuis Barcelone",
      badgeLicense: "Avec titulín ou skipper",
      badgeWaters: "Eaux cristallines",
    },
    whyBlanes: {
      title: "Pourquoi louer à Blanes plutôt qu'à Barcelone",
      betterPricesTitle: "Meilleurs prix",
      betterPricesBody:
        "À Blanes, les bateaux avec permis se louent en forfaits dès {licBaja2h} € pour 2 heures et l'excursion privée avec skipper dès {excursionBaja2h} €, TVA, amarrage et assurance inclus. Les criques sont à quelques minutes du port : chaque heure de location compte.",
      crystalWatersTitle: "Eaux cristallines",
      crystalWatersBody:
        "La Costa Brava offre des eaux transparentes et turquoise que vous ne trouverez pas sur le littoral de Barcelone. Criques cachées, fonds rocheux pour le snorkeling et paysages naturels spectaculaires.",
      lessTrafficTitle: "Moins de trafic maritime",
      lessTrafficBody:
        "Le port de Barcelone connaît un trafic intense de ferries, de bateaux de croisière et d'embarcations commerciales. À Blanes, vous naviguez tranquillement dans des eaux propres et sans foule.",
      realCostaBravaTitle: "La véritable Costa Brava",
      realCostaBravaBody:
        "Depuis Blanes, vous pouvez explorer des criques secrètes comme Cala Sant Francesc, rejoindre Lloret de Mar ou même Tossa de Mar. C'est la porte d'entrée de la vraie Costa Brava, avec ses falaises, ses pins et ses eaux couleur émeraude.",
    },
    howToGet: {
      title: "Comment aller de Barcelone à Blanes",
      carTitle: "En voiture",
      carDuration: "<strong>70 minutes</strong> par l'AP-7",
      carBody:
        "Prenez l'autoroute AP-7 direction Girona/France. Sortie 9 (Blanes). Parking gratuit près du port.",
      trainTitle: "En train",
      trainDuration: "<strong>90 minutes</strong> RENFE Rodalies",
      trainBody:
        "Ligne R1 depuis Barcelona Sants ou Passeig de Gràcia jusqu'à Blanes. Trains toutes les 30 minutes. Gare à 10 min du port.",
      busTitle: "En bus",
      busDuration: "<strong>80 minutes</strong> depuis Estación del Nord",
      busBody:
        "Bus directs depuis l'Estación del Nord de Barcelone. Plusieurs fréquences quotidiennes en période estivale.",
    },
    boats: {
      title: "Nos bateaux",
      noLicenseTitle: "Excursion avec skipper",
      noLicenseBody:
        "Jusqu'à 6 personnes, sans permis : notre skipper pilote et vous emmène dans les plus belles criques entre Blanes et Tossa. Le carburant se paie à part.",
      noLicenseBullet1: "Jusqu'à 6 personnes",
      noLicenseBullet2: "Sorties de 2 à 4 heures",
      licensedTitle: "Bateaux avec permis",
      licensedBody:
        "3 embarcations puissantes pour jusqu'à 7 personnes. La Licencia de Navegación (LN) suffit, comme tout titre supérieur. Plus d'autonomie et de vitesse pour explorer toute la Costa Brava.",
      licensedBullet1: "Jusqu'à 7 personnes par bateau",
      licensedBullet2: "Journée complète disponible",
      viewAllCta: "Voir tous les bateaux",
    },
    faqTitle: "Questions fréquentes",
    faqItems: [
      {
        question: "Puis-je louer un bateau sans permis près de Barcelone ?",
        answer: "Plus depuis le 1er octobre 2026 (RD 1188/2025) : il faut un permis pour piloter un bateau à moteur de location. À Blanes, à 70 minutes de Barcelone par l'AP-7, vous avez deux options : louer avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou sortir avec un skipper lors de notre excursion privée, qui ne demande aucun permis.",
      },
      {
        question: "Combien de temps faut-il de Barcelone à Blanes ?",
        answer: "En voiture par l'AP-7, environ 70 minutes. En train RENFE (ligne R1 Rodalies), environ 90 minutes depuis Barcelona Sants ou Passeig de Gràcia. Il y a aussi des bus directs depuis l'Estació del Nord.",
      },
      {
        question: "Combien coûte la location d'un bateau à Blanes si je viens de Barcelone ?",
        answer: "Les bateaux avec permis se louent en forfaits dès {licBaja2h} € pour 2 heures et l'excursion privée avec skipper dès {excursionBaja2h} €, TVA, amarrage et assurance inclus ; le carburant se paie à part. Et les criques de la Costa Brava sont à quelques minutes du port, avec une eau plus claire et moins de trafic qu'à Barcelone.",
      },
    ],
    cta: {
      title: "Échappez-vous de Barcelone et naviguez sur la Costa Brava",
      subtitle:
        "À seulement 70 minutes de Barcelone. Avec le titulín ou avec un skipper, eaux cristallines et criques secrètes vous attendent.",
      reserveButton: "Réserver un bateau",
      viewPricesButton: "Voir les tarifs",
    },
    blog: {
      title: "Articles du blog",
      description:
        'Découvrez-en plus sur la navigation en Costa Brava dans notre <a href="{blogPath}" class="text-primary hover:underline font-medium">blog nautique</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Bonjour ! Je souhaiterais réserver le {boatName} (à partir de {price}€). Pourriez-vous m'aider concernant les disponibilités et les tarifs ? Merci !",
    bookingWithBoat:
      "Bonjour ! Je souhaiterais réserver le {boatName}. Pourriez-vous m'aider concernant les disponibilités et les tarifs ? Merci !",
    bookingGeneric:
      "Bonjour ! J'aimerais faire une réservation pour louer un bateau. Pourriez-vous m'aider concernant les disponibilités et les tarifs ?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "Saison {year}, Location de Bateaux sur la Costa Brava",
      description: "Louez des bateaux à Blanes, Costa Brava : bateaux à moteur avec la Licencia de Navegación ou excursion privée avec skipper. Saison d'avril à octobre.",
    },
    coves: {
      listName: "Criques accessibles en bateau depuis le Port de Blanes",
      listDescription:
        "Liste ordonnée des 8 principales criques entre Blanes et Playa de Fenals, à moins de 25 minutes de navigation depuis le Port de Blanes.",
      propTimeFromPort: "Temps de navigation depuis le Port de Blanes",
      propDistance: "Distance nautique depuis le Port de Blanes",
      propDistanceUnit: "milles nautiques",
      propLicenseRequired: "Permis nautique requis",
      propEndpoint: "Dernière crique de l'itinéraire vers le nord",
      descriptions: {
        saPalomera:
          "Rocher emblématique du Port de Blanes, point de repère côtier. Premier arrêt naturel. Eaux cristallines.",
        saForcanera:
          "Crique sauvage rocheuse avec fond de gravier. Biodiversité marine riche, idéale pour le snorkeling.",
        calaSantFrancescBlanes:
          "Crique avec pins jusqu'au sable et eaux turquoise. Protégée du vent du nord. Idéale pour un premier snorkeling.",
        calaDeSAgulla:
          "Petite crique semi-sauvage, accès difficile par la terre. Eau transparente.",
        calaTreumal:
          "Crique rocheuse avec pins, eaux cristallines. Mouillage tranquille. Accès à pied par le chemin de ronde.",
        playaDeSantaCristina:
          "Plage familiale tranquille avec pinède. Services de plage en saison. Fond sablonneux.",
        calaSaBoadella:
          "Crique semi-sauvage avec section naturiste. Rochers et pins. Accès à pied difficile, le bateau est la meilleure option.",
        playaDeFenals:
          "Plage urbaine au sud de Lloret de Mar, à quelques minutes en bateau depuis Blanes.",
      },
    },
  },
  licenseTypes: {
    none: "Aucun permis requis",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Patron pour Navigation Basique (PNB)",
    per: "Patron d'Embarcations de Plaisance (PER)",
    patron_yate: "Patron de Yacht",
    capitan_yate: "Capitaine de Yacht",
  },
  boatFaq: {
    title: "Questions fréquentes sur le {name}",
    q1: "Combien coûte la location du {name} ?",
    a1Intro: "Formules en basse saison (avril-juin et septembre-octobre) :",
    a1PackItem: "{hours}h à partir de {price}€",
    a1Empty: "Consultez les tarifs actualisés lors de votre réservation par WhatsApp.",
    q2: "Combien de personnes peuvent monter à bord du {name} ?",
    a2: "Le {name} peut accueillir {capacity} personnes. Idéal pour {audience}.",
    audienceSmall: "les couples et petites familles",
    audienceMedium: "les familles et groupes d'amis",
    audienceLarge: "les grands groupes et célébrations",
    q3: "Ai-je besoin d'un permis pour le {name} ?",
    a3None:
      "Non, le {name} ne nécessite pas de permis bateau. Vous devez simplement avoir plus de 18 ans. Avant de prendre le large, vous recevrez une formation de 15 minutes sur le maniement du bateau.",
    a3Captained:
      "Vous n'avez besoin ni de permis ni d'expérience : le {name} navigue toujours avec notre capitaine professionnel. Vous montez à bord et profitez du voyage.",
    a3Licensed:
      "Oui, le {name} nécessite un {license}. Vous devrez présenter votre titre en cours de validité avant de prendre le large.",
    a3Fallback: "permis bateau en cours de validité",
    q4: "Qu'est-ce qui est inclus dans la location du {name} ?",
    a4Base: "La location comprend : {items}.",
    a4Empty: "La location comprend les services de base du bateau.",
    a4FuelIncluded: "Le carburant est inclus.",
    a4FuelNotIncluded: "Le carburant n'est pas inclus (à régler séparément selon la consommation).",
    qFuel: "Le carburant peut-il être inclus dans la location du {name} ?",
    aFuel:
      "Oui, mais uniquement si cela est convenu avant de formaliser la location : comme c'est notre skipper qui effectue l'itinéraire préétabli, nous pouvons fixer la consommation à l'avance et vous proposer un prix carburant inclus. Dans ce cas, le prix de la location est supérieur à celui des packs standard. Sans accord préalable, le carburant se règle séparément selon la consommation.",
    q5: "Quelle est la politique d'annulation ?",
    a5: "Changement de date gratuit jusqu'à 7 jours avant le départ (sous réserve de disponibilité). Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps souscrite, vous pouvez en plus annuler vous-même avec remboursement intégral (hors prix de la garantie elle-même) si, la veille, l'AEMET prévoit un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau, même si la sortie restait possible. En dehors de ces cas, les réservations confirmées avec acompte ne sont pas remboursées en espèces.",
  },
  activitySunset: {
    faqItems: [
      {
        question:
          "À quelle heure dois-je partir pour une excursion en bateau au coucher du soleil ?",
        answer:
          "Nous recommandons de partir 2 heures avant le coucher du soleil. Vous aurez ainsi le temps de naviguer le long de la côte, de trouver une jolie crique et de vous installer avant l'heure dorée. En été (juin-juillet), partez vers 19h00-19h30. Au printemps et en automne, vers 17h30-18h30. Notre équipe au port vous indiquera l'heure exacte du coucher du soleil le jour de votre départ.",
      },
      {
        question: "Ai-je besoin d'un permis bateau pour une excursion au coucher du soleil ?",
        answer:
          "Oui : depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín) pour piloter (on l'obtient en 1 jour, sans examen) ; avec elle, vous pilotez n'importe lequel de nos bateaux à moteur. Si personne du groupe n'a de titre, partez avec skipper lors de l'excursion privée : un professionnel mène le bateau et vous n'avez qu'à admirer le coucher de soleil.",
      },
      {
        question:
          "Est-il sûr d'être en bateau au coucher du soleil et de rentrer avec peu de lumière ?",
        answer:
          "Oui. Tous nos bateaux sont équipés de feux de navigation pour usage nocturne. Le port de Blanes est bien éclairé et facile d'accès à la tombée de la nuit. Nous recommandons de rentrer au plus tard 30 minutes après le coucher du soleil, lorsqu'il fait encore clair. Notre équipe vous informera sur l'itinéraire de retour.",
      },
      {
        question: "Combien coûte une excursion en bateau au coucher du soleil ?",
        answer:
          "Le prix est par bateau, pas par personne : une sortie de 2 heures sur l'un de nos bateaux à moteur avec permis ou lors de l'excursion privée avec skipper se partage entre tout le groupe. Sur la page des tarifs, vous trouverez le prix de chaque bateau selon la saison. Le carburant se paie à part, selon la consommation.",
      },
    ],
    sunsetTimes: [
      {
        month: "Avril",
        time: "20:15 - 20:30",
        suggestion: "Partez à 18h30 pour profiter pleinement de l'heure dorée.",
      },
      {
        month: "Mai",
        time: "20:45 - 21:00",
        suggestion: "Partez à 19h00 et admirez le coucher de soleil complet sur la mer.",
      },
      {
        month: "Juin",
        time: "21:15 - 21:30",
        suggestion: "Partez à 19h30, ce sont les couchers de soleil les plus longs de l'année.",
      },
      {
        month: "Juillet",
        time: "21:15 - 21:30",
        suggestion: "Partez à 19h30 pour profiter des douces soirées d'été.",
      },
      {
        month: "Août",
        time: "20:45 - 21:00",
        suggestion: "Partez à 19h00 ; les jours commencent déjà à raccourcir.",
      },
      {
        month: "Septembre",
        time: "20:00 - 20:15",
        suggestion: "Partez à 18h15 pour la lumière chaude du début d'automne.",
      },
      {
        month: "Octobre",
        time: "19:00 - 19:15",
        suggestion: "Partez à 17h15 pour les premiers couchers de soleil d'automne.",
      },
    ],
    viewpoints: [
      {
        name: "Mirador de Cala Sant Francesc",
        description:
          "Jetez l'ancre face à Cala Sant Francesc et regardez le soleil disparaître derrière les collines de Blanes. Les falaises reçoivent la lumière dorée de façon spectaculaire et l'eau passe de l'ambre au rose.",
        distance: "20 minutes depuis le port",
      },
      {
        name: "Large face à Sa Palomera",
        description:
          "Positionnez le bateau face au rocher emblématique de Sa Palomera à Blanes. Tandis que le soleil se couche derrière le village, le rocher crée une silhouette spectaculaire sur le ciel orangé.",
        distance: "10 minutes depuis le port",
      },
      {
        name: "Tronçon entre Blanes et Lloret",
        description:
          "Le littoral entre Blanes et Lloret de Mar offre une vue dégagée vers l'ouest. Pas de bâtiments, pas de foule, juste vous, la mer et un coucher de soleil inoubliable.",
        distance: "25 minutes depuis le port",
      },
    ],
    romanticIdeas: [
      {
        title: "Apportez un pique-nique",
        description:
          "Préparez du fromage, de la charcuterie, des olives, du pain et une bouteille de cava ou de vin. Savourez l'apéritif en flottant dans une crique pendant que le ciel change de couleur.",
      },
      {
        title: "Musique à bord",
        description:
          "Emportez une petite enceinte Bluetooth avec une playlist soigneusement choisie. Du jazz doux, de la guitare acoustique ou de la musique électronique relaxante s'accordent parfaitement avec l'heure dorée.",
      },
      {
        title: "Capturez l'instant",
        description:
          "La lumière de l'heure dorée (30-60 minutes avant le coucher de soleil) est la plus flatteuse pour les photos. Utilisez le mode portrait de votre téléphone pour des résultats spectaculaires.",
      },
      {
        title: "Baignez-vous à l'heure dorée",
        description:
          "Piquez une tête juste avant le coucher de soleil. L'eau est plus chaude en fin d'après-midi et nager dans la lumière dorée est une expérience inoubliable.",
      },
    ],
    heroTitle: "Balade en Bateau au Coucher du Soleil depuis Blanes",
    heroDescription:
      "Contemplez le coucher de soleil sur la Costa Brava depuis le pont de votre propre bateau. Partez du port de Blanes, naviguez entre criques cachées et profitez de la lumière la plus magique de la journée sur la Méditerranée. Avec le titulín sur l'un de nos bateaux à moteur ou avec skipper lors de l'excursion privée.",
    badgeGoldenHour: "Vues à l'heure dorée",
    badgeDuration: "2 heures recommandées",
    badgeCouples: "Parfait pour les couples",
    whyTitle: "Pourquoi une balade en bateau au coucher du soleil depuis Blanes",
    whyGoldenHourTitle: "L'heure dorée de la Méditerranée",
    whyGoldenHourDesc:
      "Il y a quelque chose d'extraordinaire à voir le coucher de soleil depuis la mer. La lumière devient dorée, puis ambrée, puis rosée. Les falaises de la Costa Brava brillent comme embrasées. L'eau se transforme en miroir reflétant toutes les couleurs du ciel. C'est le type d'expérience qui rend des vacances inoubliables.",
    whyPrivateTitle: "Votre expérience privée",
    whyPrivateDesc:
      "Contrairement aux croisières coucher de soleil en groupe, le bateau est rien que pour vous. Vous choisissez où mouiller, combien de temps rester et ce que vous apportez à bord. Pas de guide qui vous presse, pas d'autres touristes. Juste vous et la Méditerranée dans son plus beau moment.",
    whyAffordableTitle: "Avec titulín ou avec skipper",
    whyAffordableDesc:
      "Avec la Licencia de Navegación, que l'on obtient en 1 jour sans examen, vous pilotez n'importe lequel de nos bateaux à moteur, jusqu'à 7 places. Le prix est par bateau, pas par personne : partagé entre le groupe, il revient à un bon prix. Si vous préférez ne pas tenir la barre, l'excursion privée avec skipper vous emmène vers les plus belles vues.",
    whyTemperatureTitle: "Température parfaite au coucher du soleil",
    whyTemperatureDesc:
      "En fin d'après-midi, la chaleur du jour s'est atténuée. La brise marine vous garde à l'aise. L'eau est à son point le plus chaud après avoir absorbé le soleil toute la journée. C'est le moment idéal pour être dans l'eau, que ce soit pour nager, flotter ou simplement contempler le ciel qui change de couleur.",
    viewpointsTitle: "Les meilleures vues au coucher du soleil depuis la mer",
    sunsetTimesTitle: "Horaires de coucher de soleil et suggestions de départ",
    sunsetTimesTableMonth: "Mois",
    sunsetTimesTableTime: "Heure du coucher de soleil",
    sunsetTimesTableDeparture: "Départ recommandé",
    sunsetTimesNote:
      "Les horaires sont approximatifs et varient de quelques minutes chaque semaine. Notre équipe au port vous confirmera l'heure exacte du coucher de soleil et vous recommandera le meilleur moment de départ.",
    romanticIdeasTitle: "Idées pour le rendre spécial",
    whatToBringTitle: "Que prendre pour votre balade au coucher du soleil",
    whatToBringEssentials: "Indispensable",
    whatToBringEssentialItems: [
      "Veste légère ou sweat-shirt (il fait plus frais après le coucher du soleil)",
      "Lunettes de soleil (le soleil bas peut éblouir)",
      "Téléphone ou appareil photo pour les photos",
      "Maillot de bain si vous voulez nager à l'heure dorée",
    ],
    whatToBringNice: "Recommandé",
    whatToBringNiceItems: [
      "Pique-nique ou apéritif : fromage, charcuterie, olives",
      "Vin, cava ou boissons dans un sac isotherme",
      "Enceinte Bluetooth pour la musique",
      "Serviettes si vous allez nager",
    ],
    exploreMore: "Explorez plus d'expériences",
    linkNoLicense: "Bateaux avec permis",
    linkSnorkel: "Excursion snorkeling",
    linkPrices: "Prix et tarifs",
    linkBlanes: "Infos sur le port de Blanes",
    linkRoutes: "Routes maritimes",
    faqTitle: "Questions fréquentes",
    ctaTitle: "Réservez votre balade en bateau au coucher du soleil depuis Blanes",
    ctaDescription:
      "La façon la plus magique de terminer une journée sur la Costa Brava. Départs depuis le port de Blanes, d'avril à octobre, avec le titulín ou avec skipper.",
    ctaWhatsApp: "Réserver par WhatsApp",
    ctaViewBoats: "Voir les bateaux disponibles",
    breadcrumbHome: "Accueil",
    breadcrumbSunset: "Balade en bateau au coucher du soleil",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Puis-je louer du matériel de snorkeling avec le bateau ?",
        answer:
          "Oui. Nous proposons des kits de snorkeling (masque, tuba et palmes) pour 7,50 € par personne. Le matériel est récupéré à l'embarquement et rendu à la fin de la location. Vous pouvez également apporter votre propre équipement sans frais supplémentaires.",
      },
      {
        question: "Quelle est la meilleure période pour faire du snorkeling à Blanes ?",
        answer:
          "De juin à septembre, la température de l'eau oscille entre 22 et 26 degrés, idéale pour le snorkeling sans combinaison. La meilleure visibilité se situe en juin et septembre, lorsqu'il y a moins de fréquentation et que l'eau est plus calme. En juillet et août, l'eau est plus chaude mais il peut y avoir plus de houle les jours de vent.",
      },
      {
        question: "Est-il sûr de faire du snorkeling depuis le bateau sans expérience ?",
        answer:
          "Tout à fait. Avant de partir, nous vous donnons une formation à la sécurité de 15 minutes où nous expliquons comment mouiller le bateau correctement. Tous les bateaux sont équipés de gilets de sauvetage. Nous recommandons le snorkeling dans des criques protégées comme Cala Sant Francesc pour les débutants.",
      },
      {
        question: "Combien de criques puis-je visiter lors d'une sortie snorkeling ?",
        answer:
          "En 2 heures, vous pouvez visiter 1 à 2 criques avec suffisamment de temps pour le snorkeling. En 4 heures, vous pouvez faire un circuit complet de 3 à 4 criques. Nous recommandons un minimum de 3 heures pour profiter du snorkeling et de la navigation sans être pressé.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 minutes depuis le port",
        depth: "2-8 mètres",
        highlights:
          "Posidonie océanique, sars, oblades, étoiles de mer. Fond mixte de sable et roche avec une excellente visibilité.",
        ideal:
          "Idéale pour les débutants et les familles grâce à son eau cristalline et son faible courant.",
      },
      {
        name: "Cala Bona",
        distance: "15 minutes depuis le port",
        depth: "3-10 mètres",
        highlights:
          "Formations rocheuses, mérous juvéniles, poulpes, nudibranches. Parois immergées avec une vie marine abondante.",
        ideal:
          "Parfaite pour le snorkeling intermédiaire. Mouiller le bateau et explorer la côte rocheuse.",
      },
      {
        name: "Cala Treumal",
        distance: "25 minutes depuis le port",
        depth: "2-6 mètres",
        highlights:
          "Herbiers de posidonie, hippocampes (espèce protégée), bancs de castagnoles et demoiselles.",
        ideal:
          "La crique la plus tranquille pour un snorkeling relaxant. Eau turquoise et peu de fréquentation.",
      },
    ],
    recommendedBoats: [
      {
        name: "Excursion privée avec skipper (jusqu'à 6 personnes)",
        duration: "2-4 heures recommandées",
        price: "Skipper inclus",
        description:
          "Notre skipper vous emmène dans les criques offrant la meilleure visibilité du jour et mouille pour que vous puissiez vous mettre à l'eau directement. Personne du groupe n'a besoin de titre nautique.",
      },
      {
        name: "Bateaux avec permis (6-7 personnes)",
        duration: "4-6 heures recommandées",
        price: "À partir de 90 €/heure",
        description:
          "Plus grande autonomie pour visiter plusieurs criques en une seule sortie. Idéaux pour les groupes qui souhaitent combiner snorkeling et navigation vers Lloret ou Tossa.",
      },
    ],
    depthLabel: "Profondeur :",
    heroTitle: "Excursion Snorkeling en Bateau depuis Blanes",
    heroDescription:
      "Découvrez les fonds marins de la Costa Brava depuis nos bateaux au Port de Blanes. Naviguez jusqu'aux plus belles criques, jetez l'ancre et plongez dans des eaux cristallines avec une visibilité jusqu'à 15 mètres. Équipement de snorkeling disponible pour 7,50 €/personne.",
    badgeSpots: "3 criques de snorkeling",
    badgeVisibility: "Visibilité 10-15m",
    badgeDuration: "2-4 heures recommandées",
    whyTitle: "Pourquoi faire du snorkeling depuis un bateau",
    whyAccessTitle: "Accès à des criques inaccessibles",
    whyAccessDesc:
      "Les meilleures criques de snorkeling de la Costa Brava n'ont pas d'accès routier ou nécessitent de longues marches. Depuis le bateau, vous arrivez directement, jetez l'ancre à quelques mètres du rivage et plongez dans l'eau. Sans foule, sans marcher avec l'équipement sous le soleil.",
    whyBaseTitle: "Votre propre base flottante",
    whyBaseDesc:
      "Le bateau est votre point de référence dans l'eau. Vous pouvez laisser serviettes, nourriture et boissons à bord. Reposez-vous entre les plongées, séchez-vous au soleil sur le pont et, quand vous voulez, changez de crique en quelques minutes.",
    whyMultiTitle: "Plusieurs spots en une sortie",
    whyMultiDesc:
      "Lors d'une sortie de 3-4 heures, vous pouvez visiter 2-3 criques différentes. Chacune a un écosystème distinct : prairies de posidonie, fonds rocheux, parois verticales. C'est comme faire trois excursions de snorkeling en une seule.",
    whyNoExpTitle: "Avec titulín ou avec skipper",
    whyNoExpDesc:
      "Avec le titulín, que l'on obtient en 1 jour sans examen, vous pilotez l'un de nos bateaux à moteur, et avant le départ nous vous expliquons le bateau en 15 minutes. Si personne du groupe n'a de titre, l'excursion avec skipper vous emmène dans les criques. Le snorkeling est l'activité aquatique la plus accessible : il vous suffit d'un masque, d'un tuba et de l'envie de découvrir.",
    spotsTitle: "Meilleures criques de snorkeling près de Blanes",
    equipmentTitle: "Équipement de snorkeling inclus et disponible",
    includedTitle: "Inclus avec tous les bateaux",
    includedItems: [
      "Gilets de sauvetage pour tous les passagers",
      "Échelle de bain pour entrer et sortir de l'eau",
      "Taud / bimini pour l'ombre sur le pont",
      "Ancre pour mouiller dans les criques",
    ],
    rentalTitle: "Location supplémentaire : 7,50 €/personne",
    rentalItems: [
      "Masque de snorkeling de qualité",
      "Tuba avec valve anti-remontée d'eau",
      "Palmes ajustables (plusieurs tailles disponibles)",
      "Vous pouvez aussi apporter votre propre équipement",
    ],
    boatsTitle: "Bateaux recommandés pour le snorkeling",
    routeTitle: "Itinéraire de snorkeling recommandé (3 heures)",
    routeSteps: [
      {
        title: "Port de Blanes - Départ",
        desc: "Formation de 15 minutes, récupération de l'équipement de snorkeling. Départ vers le nord le long de la côte.",
      },
      {
        title: "Cala Bona - Premier arrêt (45 min)",
        desc: "Jeter l'ancre et faire du snorkeling parmi les formations rocheuses. Cherchez les poulpes dans les fissures et observez les bancs de castagnoles.",
      },
      {
        title: "Cala Sant Francesc - Deuxième arrêt (45 min)",
        desc: "Le joyau de la couronne. Prairie de posidonie avec sars, oblades et étoiles de mer. Eau cristalline et fond de sable blanc.",
      },
      {
        title: "Retour au Port de Blanes",
        desc: "Navigation de retour en profitant des vues sur la côte. Restitution de l'équipement de snorkeling au port.",
      },
    ],
    exploreTitle: "Explorez plus d'activités et de services",
    linkNoLicense: "Excursion privée avec skipper",
    linkLicensed: "Bateaux avec permis",
    linkFamilies: "Bateaux pour familles",
    linkPrices: "Prix et tarifs",
    linkRoutes: "Routes maritimes",
    ctaTitle: "Réservez votre excursion de snorkeling depuis Blanes",
    ctaDescription:
      "Choisissez votre bateau, ajoutez l'équipement de snorkeling et découvrez les fonds marins de la Costa Brava. Départs du Port de Blanes d'avril à octobre.",
    ctaWhatsApp: "Réserver par WhatsApp",
    ctaViewBoats: "Voir les bateaux disponibles",
    faqTitle: "Questions fréquentes sur le snorkeling en bateau",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "À partir de quel âge les enfants peuvent-ils monter à bord ?",
        answer:
          "Il n'y a pas d'âge minimum. Les bébés et les enfants de tout âge sont les bienvenus. Tous les mineurs doivent porter un gilet de sauvetage homologué pendant la navigation. Pour les bébés, nous recommandons des sorties courtes de 1 à 2 heures et de choisir des jours de mer calme.",
      },
      {
        question: "Ai-je besoin d'un permis bateau pour louer un bateau familial ?",
        answer:
          "Oui : depuis le 1er octobre 2026, la loi exige au moins la Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen, pour louer tout bateau à moteur. Si personne dans la famille n'a de titre, l'excursion privée avec skipper est la solution : un professionnel mène le bateau.",
      },
      {
        question: "Qu'est-ce qui est inclus dans le prix de la location ?",
        answer:
          "Le prix comprend l'assurance, les gilets de sauvetage pour tous (y compris enfants) et l'explication du bateau avant le départ. Le carburant se paie à part, selon la consommation, et l'équipement de snorkeling est en supplément (7,50 €/personne).",
      },
      {
        question: "Que devons-nous emporter pour une sortie en bateau avec des enfants ?",
        answer:
          "Nous recommandons d'apporter : crème solaire haute protection (waterproof), casquettes ou chapeaux, eau en abondance, collations ou pique-nique, serviettes, maillots de bain et des vêtements de rechange secs. Optionnel : appareil photo étanche, jouets de plage et équipement de snorkeling personnel.",
      },
    ],
    safetyFeatures: [
      {
        title: "Gilets de sauvetage pour enfants",
        description:
          "Tous les bateaux sont équipés de gilets homologués pour enfants de tous âges et toutes tailles. Le port est obligatoire pour les mineurs pendant la navigation.",
      },
      {
        title: "Formation complète à la sécurité",
        description:
          "Avant le départ, nous consacrons 15 minutes à enseigner le pilotage du bateau, les zones de navigation sûres et les règles de base. Nous répondons à toutes vos questions avant d'appareiller.",
      },
      {
        title: "Bateaux stables et spacieux",
        description:
          "Nos bateaux à moteur ont une coque en fibre de verre et sont stables et spacieux, de 6 ou 7 places. Si vous préférez ne pas tenir la barre, lors de l'excursion privée c'est notre skipper qui la tient.",
      },
      {
        title: "Zone de navigation protégée",
        description:
          "La côte entre Blanes et Lloret offre des criques protégées de la houle. Nous recommandons des criques tranquilles où les enfants peuvent se baigner en toute sécurité.",
      },
    ],
    familyRoutes: [
      {
        name: "Circuit familial court (2 heures)",
        stops: ["Port de Blanes", "Cala Sant Francesc", "Retour"],
        description:
          "Idéal pour les familles avec jeunes enfants. Navigation courte jusqu'à une crique protégée avec eau peu profonde et cristalline. Temps pour se baigner, faire du snorkeling léger et pique-niquer à bord.",
        price: "2 h, avec titulín ou avec skipper",
        tip: "Parfait pour une première expérience en bateau avec des enfants. La crique dispose d'une zone de sable et d'une eau calme.",
      },
      {
        name: "Circuit familial complet (4 heures)",
        stops: ["Port de Blanes", "Cala Bona", "Cala Sant Francesc", "Plage de Fenals", "Retour"],
        description:
          "L'expérience complète pour les familles. Trois arrêts avec suffisamment de temps pour explorer chaque crique. Combine baignade, snorkeling, pique-nique et vues spectaculaires sur la côte.",
        price: "4 h, avec titulín ou avec skipper",
        tip: "Recommandé pour les enfants à partir de 4 ans. Prévoir nourriture, eau, crème solaire et casquettes.",
      },
    ],
    heroTitle: "Location de Bateau en Famille sur la Costa Brava",
    heroDescription:
      "Une aventure sûre et amusante pour toute la famille. Bateaux à moteur avec permis depuis le Port de Blanes, que vous pilotez avec le titulín, ou excursion privée avec skipper, avec gilets de sauvetage pour enfants et criques protégées parfaites pour les petits.",
    badgeNoLicense: "Titulín ou skipper",
    badgeKidsVests: "Gilets enfants inclus",
    badgeFuel: "Criques calmes pour les enfants",
    whyTitle: "Pourquoi c'est parfait pour les familles",
    whyMemoriesTitle: "Une expérience dont ils se souviendront toujours",
    whyMemoriesDesc:
      "Louer un bateau en famille, c'est bien plus qu'une promenade sur la mer. C'est découvrir des criques cachées ensemble, observer les poissons sous l'eau, pique-niquer en flottant dans des eaux turquoise et créer des souvenirs que les enfants raconteront pendant des années. Sur la Costa Brava, la côte entre Blanes et Lloret offre le décor parfait.",
    whyNoStressTitle: "Sans stress, sans complications",
    whyNoStressDesc:
      "Avec le titulín, que l'on obtient en 1 jour sans examen, c'est vous qui tenez la barre, et avant le départ nous vous expliquons le bateau en 15 minutes. Si vous préférez déconnecter complètement, lors de l'excursion privée c'est notre skipper qui pilote. Il vous suffit de venir avec l'envie de passer du bon temps.",
    whyCalmCovesTitle: "Criques tranquilles pour les enfants",
    whyCalmCovesDesc:
      "Nous recommandons des criques protégées avec eau peu profonde et sans houle. Cala Sant Francesc a un fond de sable idéal pour que les enfants se baignent en toute sécurité. Cala Bona offre des eaux cristallines parfaites pour les premières expériences de snorkeling.",
    whyFlexTitle: "Flexibilité totale",
    whyFlexDesc:
      "Vous décidez du rythme. Si les enfants veulent rester plus longtemps dans une crique, pas de problème. Si quelqu'un est fatigué, on rentre. Pas d'horaires fixes ni de routes imposées. C'est votre bateau, votre plan, votre journée en mer.",
    safetyTitle: "Sécurité pour toute la famille",
    routesTitle: "Itinéraires recommandés pour les familles",
    stopsLabel: "Arrêts :",
    tipLabel: "Conseil :",
    whatToBringTitle: "Que prendre pour une journée en bateau avec des enfants",
    essentialTitle: "Indispensable",
    essentialItems: [
      "Crème solaire SPF 50+ waterproof",
      "Eau en abondance (minimum 1 L par personne)",
      "Casquettes ou chapeaux pour le soleil",
      "Serviettes",
    ],
    recommendedTitle: "Recommandé",
    recommendedItems: [
      "Collations ou pique-nique préparé",
      "T-shirts anti-UV pour les enfants",
      "Lunettes de soleil avec cordon",
      "Vêtements secs pour le retour",
    ],
    optionalTitle: "Optionnel",
    optionalItems: [
      "Appareil photo étanche ou housse pour téléphone",
      "Équipement de snorkeling personnel",
      "Petite glacière avec glace",
      "Jouets de plage gonflables",
    ],
    exploreTitle: "Découvrez plus sur nos services",
    linkNoLicense: "Bateaux avec permis",
    linkSnorkel: "Excursion snorkeling",
    linkPrices: "Prix et tarifs",
    linkBlanes: "Port de Blanes",
    linkRoutes: "Routes maritimes",
    ctaTitle: "Réservez un bateau pour toute la famille",
    ctaDescription:
      "Bateaux stables et spacieux, avec le titulín ou avec skipper. Le plan parfait pour une journée en famille sur la Costa Brava. Départs depuis le Port de Blanes d'avril à octobre.",
    ctaWhatsApp: "Réserver par WhatsApp",
    ctaViewBoats: "Voir les bateaux avec permis",
    faqTitle: "Questions fréquentes sur les bateaux pour familles",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Les bateaux incluent-ils du matériel de pêche ?",
        answer:
          "Non. Vous devez apporter votre propre équipement de pêche (cannes, moulinets, leurres, appâts). Nos bateaux fournissent la plateforme de navigation, mais n'incluent pas de matériel de pêche. À Blanes, il y a des magasins nautiques près du port où vous pouvez acheter des appâts frais et du matériel de base.",
      },
      {
        question: "Ai-je besoin d'un permis de pêche pour pêcher depuis le bateau ?",
        answer:
          "Oui. Pour la pêche récréative en mer, vous avez besoin du permis de pêche récréative maritime de la Generalitat de Catalunya. Vous pouvez l'obtenir en ligne sur gencat.cat pour environ 14 € (validité 2 ans). Il est différent du permis de navigation : le permis de pêche est pour pêcher, celui de navigation pour piloter le bateau.",
      },
      {
        question: "Quel bateau me faut-il pour pêcher en mer ?",
        answer:
          "Pour pêcher, nous utilisons nos bateaux avec permis, que vous pilotez avec la Licencia de Navegación (titulín) ou un titre supérieur. Ils conviennent à la pêche au fond dans les criques proches (bars, dorades) et, dans les limites de votre titre, à la sortie en eaux plus ouvertes (sérioles, traîne). Contactez-nous par WhatsApp et nous vous conseillerons selon votre expérience.",
      },
      {
        question: "Quelles sont les réglementations de pêche sur la Costa Brava ?",
        answer:
          "La pêche récréative en Catalogne a des limites de capture : maximum 5 kg par personne et par jour (sauf si une prise dépasse ce poids). Il y a des tailles minimales par espèce (bar 36 cm, dorade 20 cm). Il est interdit de pêcher dans les réserves marines et les zones de baignade. Certaines techniques comme la pêche au harpon nécessitent un permis spécifique.",
      },
    ],
    fishSpecies: [
      {
        name: "Bar (Dicentrarchus labrax)",
        season: "Toute l'année, meilleur en automne et hiver",
        where: "Zones rocheuses près de la côte, embouchures",
        technique: "Spinning aux leurres, traîne",
      },
      {
        name: "Daurade royale (Sparus aurata)",
        season: "Printemps et été",
        where: "Fonds de sable et herbiers de posidonie, près de la côte",
        technique: "Pêche au fond avec appât naturel (ver, crevette)",
      },
      {
        name: "Sériole (Seriola dumerili)",
        season: "Juin à octobre",
        where: "Eaux du large, 2-5 milles de la côte",
        technique: "Jigging, traîne avec gros leurres",
      },
      {
        name: "Denté (Dentex dentex)",
        season: "Printemps et automne",
        where: "Fonds rocheux entre 20-60 m de profondeur",
        technique: "Pêche au fond, jigging léger",
      },
      {
        name: "Calmars (Loligo vulgaris)",
        season: "Automne et hiver (septembre-février)",
        where: "Fonds de sable, près des herbiers de posidonie",
        technique: "Pêche aux turluttes",
      },
    ],
    recommendedBoats: [
      {
        type: "Bateaux avec permis",
        capacity: "6-7 personnes",
        autonomy: "Plus grande autonomie et rayon d'action",
        price: "À partir de 90 €/heure (essence non incluse)",
        advantages: [
          "Accès aux zones de pêche plus éloignées (5+ milles)",
          "Plus de puissance pour la traîne et le jigging",
          "Espace généreux pour le matériel de pêche",
          "Possibilité de sortir par mer plus agitée",
        ],
        recommendation:
          "Recommandé pour les pêcheurs expérimentés souhaitant pêcher en eaux du large.",
      },
    ],
    fishingSpots: [
      {
        name: "Rochers de Sa Palomera",
        distance: "10 minutes du port",
        target: "Bars, sars, bogues",
        description:
          "Les formations rocheuses face à Sa Palomera sont un classique pour le spinning côtier. Fonds de 5-15 mètres très poissonneux.",
      },
      {
        name: "Zone de Cala Bona - Cala Sant Francesc",
        distance: "15-20 minutes du port",
        target: "Daurades royales, dentés, poulpes",
        description:
          "Fonds mixtes de roche et sable entre 10-25 mètres. Excellent pour la pêche au fond avec appât naturel.",
      },
      {
        name: "Eaux du large face à Blanes",
        distance: "30-45 minutes du port",
        target: "Sérioles, bonites, coryphènes",
        description:
          "À 3-5 milles de la côte, profondeurs de 40-80 mètres. Accessible uniquement avec bateaux avec permis. Jigging et traîne.",
      },
    ],
    heroTitle: "Pêche en Bateau à Blanes - Costa Brava",
    heroDescription:
      "Louez un bateau au Port de Blanes et partez pêcher dans les eaux de la Costa Brava. Bars, daurades, sérioles et plus encore. Bateaux avec permis que vous pilotez avec le titulín ou un titre supérieur. Apportez votre matériel, nous fournissons le bateau.",
    badgeSpecies: "5+ espèces cibles",
    badgeLicense: "Avec titulín ou supérieur",
    badgeDuration: "4-6 heures recommandées",
    whyTitle: "Pourquoi pêcher depuis Blanes",
    whyLocationTitle: "Emplacement stratégique",
    whyLocationDesc:
      "Blanes se trouve au point où le littoral change de caractère : au sud les plages de sable du Maresme, au nord la côte rocheuse de la Costa Brava. Cette transition crée une diversité d'habitats marins exceptionnelle pour la pêche : fonds de sable, herbiers de posidonie, formations rocheuses et eaux du large, tous accessibles en moins de 30 minutes de navigation.",
    whyPortTitle: "Port pratique et bien équipé",
    whyPortDesc:
      "Le Port de Blanes dispose d'un parking gratuit, d'une station-service nautique et de boutiques où acheter des appâts frais. Vous quittez le port et en 10 minutes vous êtes déjà dans des zones de pêche productives. Au retour, vous pouvez nettoyer les prises et manger dans les restaurants du port.",
    whyVarietyTitle: "Variété d'espèces",
    whyVarietyDesc:
      "Les eaux face à Blanes abritent une grande diversité d'espèces. Près de la côte, vous trouverez des bars, des daurades, des sars et des bogues. Un peu plus loin, en eaux du large, des sérioles, des bonites et des dentés. En automne et hiver, la pêche aux calmars à la turlutte est excellente.",
    whySeasonTitle: "Saison étendue",
    whySeasonDesc:
      "Bien que la saison de location de bateaux aille d'avril à octobre, chaque mois a ses propres opportunités de pêche. Le printemps pour les daurades, l'été pour les sérioles, l'automne pour les calmars et les dentés. Il y a toujours quelque chose à pêcher à Blanes.",
    speciesTitle: "Espèces que vous pouvez pêcher à Blanes",
    seasonLabel: "Saison :",
    whereLabel: "Où :",
    techniqueLabel: "Technique :",
    boatsTitle: "Bateaux recommandés pour la pêche",
    spotsTitle: "Zones de pêche depuis Blanes",
    targetLabel: "Cible :",
    regulationsTitle: "Réglementations et normes de pêche",
    licenseTitle: "Permis de pêche obligatoire",
    licenseDesc:
      "Pour pêcher en mer depuis un bateau, vous avez besoin du permis de pêche récréative maritime de la Generalitat de Catalunya. Vous pouvez l'obtenir en ligne sur gencat.cat pour environ 14 € avec une validité de 2 ans.",
    catchLimitsTitle: "Limites de capture",
    catchLimitsItems: [
      "Maximum 5 kg par personne et par jour",
      "Si une prise dépasse 5 kg, elle compte comme quota",
      "Maximum 2 cannes par personne",
    ],
    minSizesTitle: "Tailles minimales principales",
    minSizesItems: [
      "Bar : 36 cm",
      "Daurade : 20 cm",
      "Denté : 35 cm",
      "Sériole : 40 cm",
    ],
    prohibitedTitle: "Zones interdites",
    prohibitedDesc:
      "Il est interdit de pêcher dans les zones de baignade balisées, les réserves marines et à l'intérieur des ports. Respectez toujours les bouées de balisage et les zones protégées.",
    equipmentTitle: "Matériel de pêche : apportez le vôtre",
    whatToBringTitle: "Que prendre",
    whatToBringItems: [
      "Cannes et moulinets (spinning, jigging ou fond)",
      "Leurres, plombs et hameçons",
      "Appâts frais (disponibles dans les boutiques du port)",
      "Glacière avec glace pour les prises",
      "Pinces de pêche et couteau",
    ],
    whereBaitTitle: "Où acheter des appâts à Blanes",
    whereBaitDesc:
      "À proximité du Port de Blanes, plusieurs boutiques nautiques proposent des appâts frais (ver américain, ver coréen, crevette) et du matériel de pêche de base. Nous recommandons d'acheter les appâts le jour même de la sortie pour une fraîcheur maximale.",
    recommendationsTitle: "Recommandations",
    recommendationsDesc:
      "Emportez de la crème solaire, de l'eau en abondance, une casquette et des lunettes de soleil polarisées (elles aident à voir les poissons dans l'eau). Un t-shirt à manches longues vous protège du soleil pendant les heures de pêche. N'oubliez pas le permis de pêche imprimé ou sur votre téléphone.",
    exploreTitle: "Explorez plus d'activités et de services",
    linkLicensed: "Bateaux avec permis",
    linkNoLicense: "Qu'est-ce que le titulín",
    linkSnorkel: "Excursion snorkeling",
    linkPrices: "Prix et tarifs",
    linkBlanes: "Port de Blanes",
    ctaTitle: "Réservez votre bateau pour pêcher à Blanes",
    ctaDescription:
      "Apportez votre matériel, nous fournissons le bateau. Bars, daurades, sérioles et plus vous attendent dans les eaux de la Costa Brava. Départs depuis le Port de Blanes.",
    ctaWhatsApp: "Réserver par WhatsApp",
    ctaViewBoats: "Voir les bateaux avec permis",
    faqTitle: "Questions fréquentes sur la pêche en bateau",
  },
  faqPage: {
    schemaName: "Questions Fréquentes - Location de Bateaux à Blanes",
    schemaDescription:
      "Répondez à toutes vos questions sur la location de bateaux à Blanes, Costa Brava",
    whatsappGenericMessage:
      "Bonjour, j'ai une question concernant la location de bateaux. Pourriez-vous m'aider ?",
    contactTitle: "D'autres questions ?",
    contactDesc:
      "Si vous n'avez pas trouvé la réponse que vous cherchiez, nous sommes là pour vous aider. Notre équipe répond rapidement et se fera un plaisir de répondre à toutes vos questions.",
    contactWhatsApp: "Demander par WhatsApp",
    contactBooking: "Réserver directement",
    searchPlaceholder: "Ex. : caution, animaux…",
    searchCount: "{n} réponses",
    searchCountOne: "1 réponse",
    searchEmpty: "Nous n'avons pas trouvé « {q} ». Posez-nous la question et nous vous répondons sur WhatsApp.",
    searchClear: "Effacer la recherche",
    categories: {
      all: "Toutes",
      reservas: "Réservations et Tarifs",
      comparativas: "Comparatifs et Recommandations",
      licencias: "Permis et Conditions",
      incluye: "Ce qui est Inclus",
      navegacion: "Navigation et Sécurité",
      practica: "Informations Pratiques",
      temporada: "Saison",
    },
    items: {
      precios: {
        question: "Quels sont les tarifs de location ?",
        answer:
          "Nos tarifs varient selon le bateau et la durée. Bateaux avec permis à partir de {licBaja2h}€ sans carburant inclus (2h, 4h, 8h). Excursion privée avec skipper à partir de {excursionBaja2h}€ les 2 heures.",
      },
      reserva: {
        question: "Comment puis-je effectuer une réservation ?",
        answer:
          "Réserver est très simple : 1) Sélectionnez votre bateau préféré, 2) Choisissez la date, l'heure et la durée, 3) Complétez vos informations et les extras, 4) Envoyez votre demande, 5) Nous confirmons la disponibilité par WhatsApp et le paiement se gère directement avec nous (pas de paiement en ligne).",
      },
      pago: {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer:
          "Nous acceptons les cartes de crédit/débit (Visa, Mastercard), le virement bancaire, les espèces (uniquement au port, avant le départ) et Bizum (pour les clients espagnols). Un acompte de 50€ est requis pour confirmer la réservation.",
      },
      cancelacion: {
        question: "Quelle est la politique d'annulation ?",
        answer:
          "Changement de date gratuit jusqu'à 7 jours avant le départ (sous réserve de disponibilité). Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps souscrite, vous pouvez en plus annuler vous-même avec remboursement intégral (hors prix de la garantie elle-même) si, la veille, l'AEMET prévoit un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau, même si la sortie restait possible. En dehors de ces cas, les réservations confirmées avec acompte ne sont pas remboursées en espèces.",
      },
      sinLicencia: {
        question: "Puis-je louer un bateau sans permis nautique ?",
        answer:
          "Depuis le 1er octobre 2026, non : le RD 1188/2025 exige un titre nautique pour louer tout bateau à moteur, et nous avons retiré nos bateaux sans permis. La Licencia de Navegación (titulín) suffit (on l'obtient en 1 jour, sans examen). Sans titre, vous pouvez partir avec skipper lors de l'excursion privée.",
      },
      normativa2026: {
        question: "Est-il vrai que la location de bateaux sans permis se termine en 2026 ?",
        answer:
          "Oui, la loi a changé : le décret royal 1188/2025 exige un titre nautique pour louer tout bateau à moteur depuis le 1er octobre 2026, et depuis cette date nous ne louons plus de bateaux sans permis. La Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen, suffit, tout comme un titre supérieur ou étranger équivalent. L'excursion avec skipper n'est pas concernée : là, c'est un professionnel qui pilote.",
      },
      titulin: {
        question: "Qu'est-ce que le titulín et comment l'obtenir ?",
        answer:
          "Le titulín est la Licencia de Navegación : le permis bateau le plus rapide d'Espagne. Il s'obtient en une journée avec 2 heures de théorie et 4 heures de pratique dans une école nautique agréée, sans examen, et il n'expire jamais. Il permet de piloter des bateaux jusqu'à 6 mètres, de jour et jusqu'à 2 milles d'un abri : dans notre flotte, il couvre la Mingolla Brava 19, la Trimarchi 57S et la Pacific Craft 625.",
      },
      licenciasAceptadas: {
        question: "Quels permis acceptez-vous pour les grands bateaux ?",
        answer:
          "Pour les bateaux avec permis, la Licencia de Navegación (LN), le permis espagnol minimum, suffit : elle couvre toute notre flotte. Nous acceptons aussi le PNB (Patrón de Navegación Básica), le PER (Patrón de Embarcaciones de Recreo), le Capitaine de Yacht, les permis européens équivalents (le Permis Côtier français est accepté) et les permis internationaux homologués comme l'ICC. Vous devez présenter le permis original le jour de la location.",
      },
      edadMinima: {
        question: "Quel est l'âge minimum pour louer ?",
        answer:
          "Le pilote doit avoir au minimum 18 ans. Les passagers n'ont pas de limite d'âge (avec un adulte responsable). Les moins de 12 ans doivent porter un gilet de sauvetage obligatoire. Le pilote doit présenter une carte d'identité ou un passeport valide.",
      },
      experiencia: {
        question: "Ai-je besoin d'une expérience préalable de navigation ?",
        answer:
          "Aucune expérience préalable n'est nécessaire. Nous fournissons une explication complète du fonctionnement, une carte de la zone autorisée, des conseils de sécurité, un contact direct pour les urgences et des embarcations faciles à manœuvrer.",
      },
      queIncluye: {
        question: "Qu'est-ce qui est inclus dans le prix ?",
        answer:
          "Inclus : embarcation équipée, gilets de sauvetage, kit de sécurité, ancre et cordage, échelle de bain, instructions et carte, assurance de base et assistance téléphonique. Le carburant se paie à part, selon la consommation.",
      },
      combustible: {
        question: "Dois-je payer le carburant ?",
        answer:
          "Aucun de nos bateaux n'inclut le carburant. Les embarcations avec permis sont fournies avec le réservoir plein et, à la fin de la location, notre équipe vous accompagne à la station-service pour refaire le plein. Lors de l'excursion privée avec skipper, le carburant se paie à part, sauf si un prix fermé est convenu avant la réservation.",
      },
      extras: {
        question: "Quels extras puis-je ajouter ?",
        answer:
          "Extras disponibles : Paddle Surf (+30€), Masque de snorkeling (+5€), Caméra aquatique GoPro (+30€) et Skipper professionnel (+100€).",
      },
      queLlevar: {
        question: "Que dois-je apporter ?",
        answer:
          "Indispensable : carte d'identité ou passeport, permis bateau (si applicable), crème solaire, casquette/chapeau et serviettes. Recommandé : nourriture et boissons, lunettes de soleil, chaussures antidérapantes, vêtements de rechange et appareil photo/téléphone dans un sac étanche.",
      },
      porDondeNavegar: {
        question: "Où puis-je naviguer ?",
        answer:
          "Zone autorisée : au nord jusqu'à Sant Feliu de Guíxols ; au sud, sans limite. Avec la Licencia de Navegación, on navigue jusqu'à 2 milles de la côte. Criques recommandées : Cala Brava, Cala Sant Francesc, Playa de Lloret.",
      },
      seguridad: {
        question: "Quelles mesures de sécurité avez-vous ?",
        answer:
          "Gilets de sauvetage homologués pour tous, kit de sécurité réglementaire, GPS et traceur sur les grands bateaux, signalisation maritime complète, contact 24h pour les urgences et révisions quotidiennes des embarcations.",
      },
      malTiempo: {
        question: "Que se passe-t-il s'il fait mauvais temps ?",
        answer:
          "Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Le critère est objectif : avis côtier officiel de l'AEMET pour la zone pendant votre créneau de location, vent soutenu ou rafales au-dessus de 20 nœuds, ou décision de notre personnel pour des raisons de sécurité. Avec la Garantie mauvais temps, vous pouvez en plus annuler vous-même, jusqu'à l'heure de départ, avec remboursement intégral (hors prix de la garantie elle-même) si la prévision AEMET publiée la veille annonce un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau. Sans la garantie, si la sortie est possible et que vous préférez ne pas venir, il n'y a pas de remboursement.",
      },
      emergencia: {
        question: "Que faire en cas d'urgence ?",
        answer:
          "Procédure d'urgence : 1) Gardez votre calme, 2) Appelez-nous immédiatement au +34 611 500 372, 3) Nous localiserons votre position grâce aux GPS installés sur nos bateaux. Numéros d'urgence inclus dans le briefing.",
      },
      horarios: {
        question: "Quels sont les horaires disponibles ?",
        answer:
          "Horaires de location : Matinée (09:00 - 13:00), Après-midi (14:00 - 18:00), Journée complète (09:00 - 17:00), Coucher de soleil (18:00 - 21:00). Les horaires peuvent varier selon la saison et la disponibilité.",
      },
      llegadaPuerto: {
        question: "Quand dois-je arriver au port ?",
        answer:
          "Nous recommandons d'arriver 30 minutes avant l'heure de départ pour l'enregistrement et la vérification des documents, le briefing de sécurité complet, l'explication du fonctionnement, la remise du matériel et de la carte, et répondre aux dernières questions.",
      },
      parking: {
        question: "Y a-t-il un parking disponible ?",
        answer:
          "Options de stationnement : Parking du Port 10€/location (dans le port et devant le bateau), Zone bleue 1,5€/heure (10 min à pied), Parking gratuit (20/30 min à pied). En haute saison nous recommandons de réserver une place.",
      },
      equipaje: {
        question: "Puis-je laisser des bagages au port ?",
        answer:
          "Options pour les bagages : dans l'embarcation (espace limité mais sécurisé), consignes du port (5€/jour par valise), hôtel/appartement (nous recommandons de laisser les gros bagages). Évitez d'emporter des objets de valeur.",
      },
      temporada: {
        question: "Quand est ouverte la saison ?",
        answer:
          "Haute saison : Juin - Septembre. Moyenne saison : Avril-Mai et Octobre. Fermé : Novembre - Mars. La meilleure période est mai-juin et septembre (moins de monde, beau temps).",
      },
      disponibilidad: {
        question: "Comment puis-je consulter les disponibilités ?",
        answer:
          "Vous pouvez consulter les disponibilités via notre site web (calendrier en temps réel), WhatsApp (réponse immédiate), téléphone (appel direct) ou email (demandes détaillées).",
      },
      antelacion: {
        question: "Avec quelle anticipation dois-je réserver ?",
        answer:
          "Recommandations : Haute saison 1-2 semaines minimum, week-ends 3-5 jours, en semaine réservation du jour possible, grands groupes anticipation maximale. En juillet-août réserver au moins 2 semaines à l'avance.",
      },
      comidaBebida: {
        question: "Puis-je apporter de la nourriture et des boissons à bord ?",
        answer:
          "Bien sûr ! Vous pouvez apporter votre propre nourriture, boissons et snacks. Nous avons une glacière à bord. Nous demandons simplement de ne pas utiliser de verre pour des raisons de sécurité.",
      },
      fianza: {
        question: "Qu'est-ce que la caution et quand est-elle remboursée ?",
        answer:
          "La caution est un dépôt de garantie (200-500€ selon le bateau) qui est payé au port avant le départ et remboursé intégralement au retour si le bateau est en bon état.",
      },
      equipoSeguridad: {
        question: "Quel équipement de sécurité est inclus dans le bateau ?",
        answer:
          "Tous nos bateaux incluent des gilets de sauvetage pour tous les passagers, une trousse de premiers secours, un extincteur, une ancre et un kit de signalisation conforme à la réglementation.",
      },
      descuentos: {
        question: "Y a-t-il des réductions pour les groupes ou les réservations anticipées ?",
        answer:
          "Le prix affiché est le prix final : nous n'utilisons pas de codes de réduction. Les sorties à la journée reviennent moins cher à l'heure que les demi-journées, et pour les grands groupes nous préparons un devis par WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "Jusqu'où puis-je naviguer depuis Blanes ?",
        answer:
          "Au nord, jusqu'à Sant Feliu de Guíxols ; au sud, sans limite. Nous vous recommandons les criques de Sa Forcanera, Cala Bona et Cala Sant Francesc.",
      },
      mascotas: {
        question: "Puis-je emmener des animaux à bord ?",
        answer:
          "Oui, les animaux sont les bienvenus sur nos bateaux. Nous recommandons d'apporter de l'eau fraîche et une serviette pour votre animal. L'animal doit porter un gilet de sauvetage si disponible.",
      },
      pesca: {
        question: "Peut-on pêcher depuis le bateau ?",
        answer:
          "Oui, vous pouvez pêcher depuis nos bateaux. Vous aurez besoin de votre propre permis de pêche récréative. Nous ne fournissons pas d'équipement de pêche, mais vous pouvez apporter le vôtre.",
      },
      diferenciaLicencia: {
        question: "Quelle est la différence entre les bateaux sans permis et avec permis ?",
        answer:
          "Jusqu'au 30 septembre 2026, nous louions des bateaux sans permis jusqu'à 15 CV et 4-5 places. Depuis le 1er octobre 2026, la loi exige un titre pour louer, nous louons donc nos bateaux à moteur avec permis : moteurs de 80-115 CV, jusqu'à 7 personnes et l'autonomie pour rejoindre Tossa de Mar, à partir de {licBaja2h}€ (carburant non inclus). La Licencia de Navegación suffit (on l'obtient en 1 jour, sans examen).",
      },
      precioBlanesVsLloret: {
        question: "Est-il moins cher de louer un bateau à Blanes ou à Lloret de Mar ?",
        answer:
          "Nous opérons depuis le Port de Blanes avec notre propre flotte : bateaux à moteur avec permis à partir de {licBaja2h}€ les 2 heures en basse saison et excursion privée avec skipper. Sans intermédiaires, nous offrons des prix plus compétitifs que d'autres localités comme Lloret de Mar ou Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "Quel bateau recommandez-vous pour un grand groupe ?",
        answer:
          "Pour les grands groupes nous recommandons le Pacific Craft 625 (jusqu'à 7 personnes, avec permis) ou notre Excursion Privée avec skipper (jusqu'à 6 personnes, sans permis requis). L'excursion avec skipper est idéale si personne dans le groupe n'a de permis bateau, car elle inclut un capitaine professionnel qui vous emmène aux meilleures criques.",
      },
      precioCostaBrava: {
        question: "Combien coûte la location d'un bateau sur la Costa Brava ?",
        answer:
          "Sur la Costa Brava, vous pouvez louer un bateau à moteur avec permis à partir de {licBaja2h}€ les 2 heures à Blanes (carburant en sus), avec la Licencia de Navegación ou un titre supérieur. Sans titre, l'excursion privée avec skipper est à partir de {excursionBaja2h}€. Les prix varient selon la durée, le type de bateau et la saison. Juillet et août sont la haute saison avec des prix plus élevés ; juin et septembre offrent le meilleur rapport qualité-prix.",
      },
      tossaBarco: {
        question: "Peut-on aller à Tossa de Mar en bateau depuis Blanes ?",
        answer:
          "Oui, Tossa de Mar est à 30-45 minutes en bateau depuis Blanes avec l'un de nos bateaux à moteur avec permis, ou avec notre excursion privée avec skipper. La route côtière de Blanes à Tossa est spectaculaire, avec des criques vierges et des falaises.",
      },
      excursionPatron: {
        question: "Combien coûte une excursion en bateau avec skipper ?",
        answer:
          "Nos excursions privées avec skipper professionnel démarrent à partir de {excursionBaja2h}€ pour 2 heures pour jusqu'à 6 personnes. Le skipper vous emmène aux meilleures criques, s'occupe de toute la navigation et vous n'avez pas besoin de permis. C'est l'option parfaite pour les familles ou groupes qui veulent profiter sans se soucier de rien.",
      },
      seguroSinExperiencia: {
        question: "Est-il sûr de louer un bateau sans expérience ?",
        answer:
          "Totalement sûr. Avant de sortir naviguer, notre équipe vous donne un briefing de 15 minutes où elle vous explique le fonctionnement du bateau, les règles de navigation et la zone autorisée. La personne qui pilote a au moins la Licencia de Navegación, pratique incluse, et la zone de Blanes a des eaux calmes et protégées. Si vous préférez ne pas tenir la barre, vous partez avec skipper.",
      },
      barcoVsExcursion: {
        question: "Qu'est-ce qui est mieux, louer un bateau ou une excursion avec skipper ?",
        answer:
          "Cela dépend de ce que vous recherchez. Louer un bateau à moteur avec permis (à partir de {licBaja2h}€ les 2 heures, avec le titulín) vous donne une liberté totale pour aller à votre rythme et explorer par vous-même. L'excursion avec skipper (à partir de {excursionBaja2h}€/2h) est idéale si vous voulez vous détendre complètement, n'avez pas de titre ou voulez rejoindre des criques plus éloignées comme Tossa de Mar.",
      },
      mejorEpoca: {
        question: "Quelle est la meilleure période pour louer un bateau à Blanes ?",
        answer:
          "Septembre est le mois idéal : l'eau de mer est à sa température la plus chaude (24-25°C), les prix sont en moyenne saison, il y a moins de touristes et les conditions météorologiques sont excellentes. Juin et la première quinzaine de juillet sont également de très bonnes options.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Accueil",
    breadcrumbBlog: "Blog",
    backToBlog: "Retour au Blog",
    relatedArticles: "Articles Associés",
    readMore: "Lire la suite",
    notFoundTitle: "Article non trouvé",
    notFoundDescription: "L'article que vous recherchez n'existe pas ou a été supprimé.",
    shareArticle: "Partager cet article",
    copyLink: "Copier le lien",
    linkCopied: "Copié !",
    share: "Partager",
    minRead: "min de lecture",
    previousArticle: "Article précédent",
    nextArticle: "Article suivant",
    newsletterTitle: "Guide gratuit des criques secrètes",
    newsletterSubtitle:
      "Recevez notre guide des meilleures criques accessibles uniquement en bateau",
    newsletterPlaceholder: "Votre email",
    newsletterButton: "Envoyer",
    newsletterSuccess: "Guide envoyé ! Vérifiez votre email.",
    newsletterError: "Erreur d'envoi. Veuillez réessayer.",
    tableOfContents: "Sommaire",
    ctaTitle: "Prêt pour votre aventure ?",
    ctaSubtitle: "Louez un bateau à moteur avec le titulín ou partez avec skipper depuis le Port de Blanes",
    ctaBookNow: "Réserver maintenant",
    ctaWhatsApp: "Demander sur WhatsApp",
    relatedDestinationsTitle: "Destinations associées",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Port d'attache. Bateaux à moteur avec permis et excursion avec skipper.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Criques et plages à 25 min en bateau depuis Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Vila Vella médiévale et les plus belles criques de la Costa Brava.",
  },
  legalPages: {
    legalDisclaimer:
      "Ce texte est disponible en plusieurs langues. En cas de divergence ou d'ambiguïté dans la traduction, la version en castillan (espagnol) prévaut à toutes fins juridiques.",
    privacy: {
      heroTitle: "Politique de Confidentialité",
      lastUpdated: "Dernière mise à jour : décembre 2026",
      sections: [
        {
          title: "1. Responsable du traitement",
          body: "Identité : DAMAR COSTA BRAVA S.L. (marque commerciale Costa Brava Rent a Boat)\nNuméro fiscal (CIF) : B22566327\nAdresse : Carrer Delícia, 1, 17310 Lloret de Mar, Gérone, Espagne\nTéléphone : +34 611 500 372\nCourriel de contact : info@costabravarentaboat.com",
        },
        {
          title: "2. Données personnelles que nous collectons",
          body: "Données que vous nous fournissez :\n- Réservation ou demande : nom et prénoms, téléphone, adresse e-mail, langue, date et heure, embarcation, nombre de personnes et options.\n- Si vous demandez un bateau depuis votre compte Escola Nàutica Blanes, qui appartient à la même société, ces mêmes données, le permis bateau que vous indiquez et votre code de réduction nous parviennent de là.\n- Boutique et cartes cadeaux : nom, adresse e-mail, téléphone et, si vous choisissez la livraison à domicile, l'adresse de livraison. Les données de la carte bancaire sont traitées directement par Stripe ; nous ne les voyons pas et ne les conservons pas.\n- Guide gratuit et newsletter : votre adresse e-mail et votre langue.\n- Avec votre demande de réservation, nous enregistrons l'origine de la visite (la campagne ou le site qui vous a amené chez nous).\n- Au port, pour signer le contrat : pièce d'identité et permis nautique du capitaine.\n\nDonnées collectées lors de la navigation :\n- Cookies techniques et de préférence (langue, votre choix en matière de cookies).\n- Uniquement si vous acceptez les cookies : données de navigation (adresse IP, navigateur, pages visitées) et identifiants de cookies de Google Analytics, Google Ads et Meta.\n\nNous ne collectons pas de données de catégories particulières (santé, origine raciale, opinions politiques, etc.) ni de données de mineurs de moins de 14 ans.",
        },
        {
          title: "3. Finalité du traitement et base juridique",
          body: "Nous traitons vos données pour les finalités et bases juridiques suivantes (RGPD) :\n\n- Gestion et confirmation des réservations d'embarcations, Art. 6.1.b, exécution d'un contrat ou mesures précontractuelles prises à votre demande\n- Envoi de rappels et communications relatives à la réservation, Art. 6.1.b, exécution d'un contrat\n- Vente et livraison des produits de la boutique et des cartes cadeaux, Art. 6.1.b, exécution d'un contrat\n- Service client et résolution d'incidents, Art. 6.1.b et 6.1.f, exécution de contrat / intérêt légitime\n- Envoi du guide gratuit et d'e-mails occasionnels avec nouveautés et offres, Art. 6.1.a, consentement lors de votre inscription (vous pouvez vous désinscrire depuis n'importe quel e-mail)\n- Analyse statistique du trafic web (Google Analytics), Art. 6.1.a, consentement (bannière de cookies)\n- Mesure de l'efficacité de nos annonces (Google Ads et Meta), Art. 6.1.a, consentement (bannière de cookies). Uniquement si vous l'avez donné, lorsque vous envoyez une demande de réservation, nous communiquons à Meta votre e-mail et votre téléphone chiffrés par hachage (SHA-256), votre adresse IP et votre navigateur afin de savoir quelle annonce l'a générée\n- Respect des obligations légales et fiscales, Art. 6.1.c, obligation légale\n\nNous ne prenons pas de décisions automatisées produisant des effets juridiques à votre égard et n'établissons pas de profils à partir de vos données de réservation.\n\nPromotion ADIOSPEDRO : si vous vous inscrivez sur la page de la promotion, nous traitons votre nom, e-mail, mobile et pseudo Instagram pour générer votre code, gérer la promotion et vérifier que les informations sont réelles lorsque vous utiliserez la remise (art. 6.1.b). Si vous cochez la case correspondante, également pour vous envoyer nos nouveautés et offres (art. 6.1.a). Si vous acceptez les nouveautés, les e-mails sont envoyés via Resend (États-Unis), sous-traitant. Conservation : jusqu'à 12 mois après la fin de la promotion ; les nouveautés, jusqu'à votre désinscription.",
        },
        {
          title: "4. Durées de conservation",
          body: "- Données de réservation, commandes de la boutique et cartes cadeaux : 5 ans à compter de la date du service ou de l'achat (RD 1619/2012, Loi 58/2003 Générale des Impôts).\n- Communications par WhatsApp/e-mail : 1 an à compter de la dernière communication, sauf réclamation en cours.\n- Newsletter : jusqu'à votre désinscription.\n- Données d'analyse web (Google Analytics) : 14 mois.\n- Cookies : la durée de chacun figure dans la Politique de Cookies.",
        },
        {
          title: "5. Destinataires et transferts internationaux",
          body: "Pour fournir le service, vos données sont traitées pour notre compte par les prestataires suivants (sous-traitants) :\n\n- Neon Inc. (États-Unis) : base de données où sont enregistrées les réservations, les commandes et les inscriptions. Transfert couvert par les Clauses Contractuelles Types de la Commission Européenne.\n- Hetzner Online GmbH (Allemagne) : hébergement du serveur web, dans des centres de données de l'UE.\n- Resend (Resend, Inc., États-Unis) : envoi des e-mails de confirmation, de rappel et de la newsletter. Transfert couvert par les Clauses Contractuelles Types de la Commission européenne.\n- Twilio Inc. (États-Unis) : alertes internes par WhatsApp à l'équipe lorsqu'une réservation arrive. Transfert couvert par le Cadre de Confidentialité des Données UE-États-Unis et par les Clauses Contractuelles Types.\n- Stripe Payments Europe Ltd. (Irlande) : paiement par carte des commandes de la boutique et des cartes cadeaux. Stripe agit en tant que sous-traitant pour traiter le paiement et en tant que responsable de traitement indépendant pour ses propres obligations légales (prévention de la fraude et réglementation financière).\n\nUniquement si vous acceptez les cookies :\n- Google LLC (États-Unis) : Google Analytics, Google Tag Manager et Google Ads. Transfert couvert par le Cadre de Confidentialité des Données UE-États-Unis.\n- Meta Platforms Ireland Ltd. (Irlande) : Pixel Meta et API Conversions, pour mesurer nos annonces sur Facebook et Instagram. Meta peut transférer des données aux États-Unis dans le cadre du Cadre de Confidentialité des Données UE-États-Unis.\n\nAutres destinataires :\n- WhatsApp (Meta Platforms Ireland Ltd.) : canal de communication pour la gestion des réservations, uniquement si vous nous écrivez sur WhatsApp. Ces communications sont également soumises à la politique de confidentialité de WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar) : si vous choisissez de retirer une commande de la boutique dans son établissement, nous lui communiquons votre nom et le numéro de commande pour vous la remettre.\n- Transporteur : si vous choisissez la livraison à domicile, votre nom, votre adresse et votre téléphone pour la livraison.\n- Administrations publiques et tribunaux, lorsque la loi l'exige.\n\nNous ne vendons ni ne cédons vos données à des tiers à des fins commerciales.",
        },
        {
          title: "6. Vos droits (ARCO+)",
          body: "En vertu des articles 15 à 22 du RGPD et de la LOPD-GDD, vous avez le droit de :\n\n- Accès : obtenir la confirmation que nous traitons vos données et, le cas échéant, une copie.\n- Rectification : demander la correction de données inexactes.\n- Suppression (« droit à l'oubli ») : demander l'effacement de vos données lorsqu'elles ne sont plus nécessaires aux finalités pour lesquelles elles ont été collectées, sauf obligation légale de conservation.\n- Opposition : vous opposer au traitement fondé sur l'intérêt légitime.\n- Limitation du traitement : demander que nous suspendions le traitement pendant la résolution d'une réclamation.\n- Portabilité : recevoir vos données dans un format structuré et lisible par machine.\n- Retrait du consentement : vous pouvez retirer à tout moment le consentement donné sans que cela n'affecte la licéité du traitement antérieur. Pour les cookies, via « Paramètres des cookies » en pied de page ; pour la newsletter, via le lien de désinscription de n'importe quel e-mail.\n\nComment exercer vos droits : envoyez un e-mail à info@costabravarentaboat.com en indiquant le droit que vous souhaitez exercer, depuis l'adresse e-mail utilisée pour la réservation ou l'inscription. Nous ne vous demanderons une pièce d'identité qu'en cas de doutes raisonnables sur votre identité (art. 12.6 RGPD). Nous vous répondrons dans un délai maximum d'1 mois.\n\nSi vous estimez que le traitement n'est pas conforme au RGPD, vous avez le droit de déposer une réclamation auprès de l'Agence Espagnole de Protection des Données (AEPD) : www.aepd.es",
        },
        {
          title: "7. Mesures de sécurité",
          body: "Nous appliquons des mesures techniques et organisationnelles appropriées pour protéger vos données contre les accès non autorisés, la perte ou la destruction accidentelle, conformément à l'art. 32 du RGPD :\n- Transmission chiffrée via HTTPS (TLS 1.2+)\n- Accès restreint aux données par authentification\n- En-têtes de sécurité HTTP (Content-Security-Policy, X-Frame-Options, etc.)\n- Limitation du débit de requêtes (rate limiting) pour prévenir les attaques",
        },
        {
          title: "8. Cookies",
          body: "Pour des informations détaillées sur les cookies que nous utilisons, consultez notre Politique relative aux Cookies.",
        },
        {
          title: "9. Liste d'attente d'Escola Nàutica Blanes",
          body: "Si vous vous inscrivez sur la liste d'attente d'Escola Nàutica Blanes, cette section explique ce que nous faisons de vos données. C'est le même texte que celui affiché à côté du formulaire.\n\n- Données : nom et prénom, adresse e-mail, téléphone (facultatif), langue, code de la personne qui vous invite (facultatif) et origine de la visite (la campagne ou le site qui vous a amené chez nous).\n- Responsable du traitement : DAMAR COSTA BRAVA S.L., titulaire de Costa Brava Rent a Boat et d'Escola Nàutica Blanes.\n- Finalité : Vous prévenir par e-mail lorsque l'école aura sa première session et vous donner votre code d'invitation ; si vous nous donnez votre téléphone, vérifier aussi votre remise client. Aucune publicité de tiers ni vente de données.\n- Base juridique : Votre consentement (art. 6.1.a du RGPD), que vous donnez en cochant la case. Nous conservons la date et l'heure auxquelles vous l'avez donné. Vous pouvez le retirer à tout moment, sans effet sur le traitement antérieur.\n- Conservation : Jusqu'à ce que nous vous informions de l'ouverture et que vous décidiez si cela vous intéresse, ou jusqu'à ce que vous demandiez leur suppression. Si le projet d'école n'aboutit pas, elles sont supprimées de toute façon.\n- Destinataires : Personne d'autre, sauf les prestataires techniques nécessaires au fonctionnement du site (hébergement du serveur et de la base de données), qui agissent en tant que sous-traitants. La liste d'attente est conservée dans le système propre de l'école. Google Analytics reçoit seulement qu'une personne s'est inscrite, sans nom, e-mail ni téléphone.\n- Vos droits : Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement, leur portabilité, et vous opposer au traitement. Écrivez à {schoolEmail} et nous nous en occupons. Si vous avez un compte, vous consultez et supprimez vos données vous-même. Si vous estimez que nous n'avons pas bien traité votre demande, vous pouvez déposer une réclamation auprès de l'Agence espagnole de protection des données (aepd.es).",
        },
        {
          title: "10. Liste d'attente du Boat Club",
          body: "Si vous vous inscrivez sur la liste d'attente du Boat Club, cette section explique ce que nous faisons de vos données.\n\n- Données : nom et prénom, téléphone, adresse e-mail (facultative), langue, si vous détenez la licence de navigation de base, le forfait qui vous intéresse et origine de la visite (la campagne ou le site qui vous a amené chez nous).\n- Responsable du traitement : DAMAR COSTA BRAVA S.L., titulaire de Costa Brava Rent a Boat et du Boat Club.\n- Finalité : Vous prévenir lorsque nous ouvrirons des places et vous présenter les formules. Aucune publicité de tiers ni vente de données.\n- Base juridique : Votre consentement (art. 6.1.a du RGPD), que vous donnez en envoyant le formulaire. Vous pouvez le retirer à tout moment, sans effet sur le traitement antérieur.\n- Conservation : Jusqu'à ce que nous ouvrions des places et que vous décidiez si cela vous intéresse, ou jusqu'à ce que vous demandiez leur suppression.\n- Destinataires : Personne d'autre, sauf les prestataires techniques nécessaires au fonctionnement du site (hébergement du serveur et de la base de données), qui agissent en tant que sous-traitants.\n- Mesure : Nous comptabilisons dans Google Analytics qu'une personne s'est inscrite, sans nom, e-mail ni téléphone. Si vous acceptez les cookies de marketing, nous le communiquons aussi à Meta avec votre e-mail et votre téléphone chiffrés, afin de mesurer nos publicités.\n- Vos droits : Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement, leur portabilité, et vous opposer au traitement. Écrivez à costabravarentaboat@gmail.com et nous nous en occupons. Si vous estimez que nous n'avons pas bien traité votre demande, vous pouvez déposer une réclamation auprès de l'Agence espagnole de protection des données (aepd.es).",
        },
        {
          title: "11. Requêtes depuis des assistants IA",
          body: "Nous proposons un connecteur en lecture seule pour que des assistants IA comme Claude ou ChatGPT puissent consulter nos bateaux, nos prix et nos disponibilités, si vous choisissez de l'utiliser.\n\n- Ce que nous recevons : les données de chaque requête (par exemple le bateau, la date ou les mots recherchés), l'adresse IP et l'identifiant du service de l'assistant. Nous ne recevons pas votre conversation, et le connecteur ne demande jamais votre nom, votre e-mail ni votre téléphone.\n- Finalité et base légale : Répondre à la requête et protéger le service contre les abus. Intérêt légitime (art. 6.1.f du RGPD).\n- Conservation : Nous ne conservons pas les requêtes. L'adresse IP n'est utilisée qu'un instant, pour limiter le nombre de demandes. Si une requête échoue, une trace technique de l'erreur peut être conservée afin de la corriger.\n- Destinataires : Personne d'autre, hormis les prestataires techniques qui hébergent le service.\n- Réservations : Le connecteur ne réserve pas. Si vous ouvrez le lien et envoyez le formulaire de demande, les sections 2 à 5 s'appliquent, et nous enregistrons l'assistant depuis lequel vous êtes arrivé.\n- L'assistant : Votre conversation est traitée par le fournisseur de l'assistant selon sa propre politique de confidentialité.",
        },
        {
          title: "12. Modifications de cette politique",
          body: "Nous pouvons mettre à jour cette politique de confidentialité pour refléter des changements légaux ou dans nos services. Nous vous informerons des changements importants par un avis sur le site web. La date de dernière mise à jour apparaîtra toujours au début de ce document.",
        },
      ],
    },
    cookies: {
      heroTitle: "Politique relative aux Cookies",
      lastUpdated: "Dernière mise à jour : novembre 2026",
      sections: [
        {
          title: "1. Qu'est-ce qu'un cookie",
          body: "Un cookie est un petit fichier qu'un site web enregistre dans votre navigateur pour mémoriser des informations sur votre visite. Conformément à l'article 22.2 de la Loi 34/2002 (LSSI-CE), cette politique explique quels cookies et technologies similaires (comme le stockage local du navigateur) costabravarentaboat.com utilise, dans quel but et pour combien de temps.",
        },
        {
          title: "2. Cookies techniques et de préférence (toujours actifs)",
          body: "Ils sont nécessaires au fonctionnement du site ou pour mémoriser vos choix. Ils ne nécessitent pas de consentement.\n\n- cookieConsent (interne, cookie et stockage local) : enregistre votre choix dans la bannière de cookies. Durée : 1 an.\n- costa-brava-language (interne, cookie et stockage local) : langue choisie. Durée : 1 an.\n- theme (interne, stockage local) : mode clair ou sombre. Persistant jusqu'à ce que vous effaciez les données du navigateur.\n- cbrb_lastVisit (interne, stockage local) : date de votre dernière visite, pour afficher le message de bienvenue à votre retour. Persistant jusqu'à ce que vous effaciez les données du navigateur.\n- Cookies de session du processus de réservation et du panier de la boutique (internes) : supprimés à la fermeture du navigateur.\n- Cookies de Stripe (tiers, uniquement sur la page de paiement) : prévention de la fraude lors du paiement.",
        },
        {
          title: "3. Stockage de session interne pour mesurer les campagnes",
          body: "Données enregistrées uniquement dans votre navigateur pendant la visite et supprimées à sa fermeture. Elles ne sont pas partagées avec des tiers.\n\n- cb_attribution et cbrab_utm (internes, stockage de session) : origine de la visite (paramètres utm de la campagne qui vous a amené). Si vous envoyez une demande de réservation, elle est enregistrée avec celle-ci pour savoir quelle campagne fonctionne.\n- ab_session_id (interne, stockage de session) : identifiant aléatoire permettant d'afficher de façon cohérente une même version de la page lors des tests A/B.",
        },
        {
          title: "4. Cookies d'analyse (uniquement avec votre consentement)",
          body: "Ils nous permettent de compter les visites et de savoir quelles pages fonctionnent le mieux. Ils ne sont installés que si vous cliquez sur « Tout accepter » ; jusque-là, aucun script de Google n'est chargé.\n\n- _ga (Google Analytics, Google LLC) : distingue les utilisateurs uniques. Durée : 2 ans.\n- _ga_<ID> (Google Analytics, Google LLC) : conserve l'état de la session. Durée : 2 ans.",
        },
        {
          title: "5. Cookies publicitaires (uniquement avec votre consentement)",
          body: "Ils servent à mesurer quelles annonces Google, Facebook et Instagram génèrent des réservations. Ils ne sont installés que si vous cliquez sur « Tout accepter ».\n\n- _gcl_au et _gcl_aw (Google Ads, Google LLC) : attribuent les visites et les réservations à une annonce Google. Durée : 90 jours.\n- _fbp (Meta Platforms Ireland Ltd.) : identifie le navigateur pour mesurer les annonces Meta. Durée : 90 jours.\n- _fbc (Meta Platforms Ireland Ltd.) : enregistre le clic sur une annonce Meta. Durée : 90 jours.\n- _msclkid (Microsoft Advertising, interne) : enregistre le clic sur une annonce Bing. Durée : 90 jours.\n\nAvec votre consentement, nous utilisons également l'API Conversions de Meta, expliquée dans la Politique de Confidentialité.",
        },
        {
          title: "6. Comment accepter, refuser ou retirer votre consentement",
          body: "Lors de votre première visite, vous verrez une bannière avec deux options de même importance : « Tout accepter » et « Essentiels uniquement ». Si vous choisissez « Essentiels uniquement », seuls les cookies techniques de la section 2 et le stockage de session de la section 3 sont utilisés.\n\nVous pouvez changer d'avis à tout moment via le lien « Paramètres des cookies » en pied de page : la bannière réapparaît et, si vous retirez votre consentement, nous supprimons les cookies d'analyse et publicitaires et rechargeons la page.\n\nVous pouvez également bloquer ou supprimer les cookies dans les paramètres de votre navigateur (Chrome, Firefox, Safari ou Edge). Si vous bloquez les cookies techniques, une partie du site peut cesser de fonctionner.",
        },
        {
          title: "7. Transferts internationaux",
          body: "Google et Meta peuvent traiter des données aux États-Unis. Ces transferts sont couverts par le Cadre de Confidentialité des Données UE-États-Unis. Plus d'informations dans la Politique de Confidentialité.",
        },
        {
          title: "8. Contact",
          body: "Pour toute question sur cette politique, écrivez-nous à info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "Le contrat de location est rédigé en espagnol, qui est la version qui prévaut. Vous pouvez lire les clauses équivalentes traduites dans votre langue dans les {termsLink}.",
      langNoticeLink: "Conditions Générales du site",
    },

    terms: {
      heroTitle: "Conditions Générales",
      lastUpdated: "Dernière mise à jour : novembre 2026",
      sections: [
        {
          title: "1. Identification du titulaire",
          body: "Raison sociale : DAMAR COSTA BRAVA S.L. (exploitant sous la marque commerciale Costa Brava Rent a Boat)\nNuméro fiscal (CIF) : B22566327\nSiège social : Carrer Delícia, 1, 17310 Lloret de Mar, Gérone, Espagne\nTéléphone de contact : +34 611 500 372\nCourrier électronique : info@costabravarentaboat.com\nActivité : location de bateaux de plaisance (avec permis nautique ou avec skipper) et de jet-skis au Port de Blanes, Costa Brava.",
        },
        {
          title: "2. Objet",
          body: "Les présentes Conditions Générales régissent la relation contractuelle entre Costa Brava Rent a Boat (ci-après, « le prestataire ») et toute personne utilisant le site web costabravarentaboat.com ou contractant les services de location d'embarcations (ci-après, « le client »).\n\nL'utilisation du site web et la formalisation d'une réservation impliquent l'acceptation pleine et entière des présentes conditions.",
        },
        {
          title: "3. Processus de réservation",
          body: "Le site recueille des demandes de réservation. Le client remplit un formulaire avec la date, le bateau, la durée et ses coordonnées. Le prestataire confirme manuellement la disponibilité et envoie un message de confirmation par WhatsApp ou par courrier électronique.\n\nPour la location de bateaux, le paiement se fait sur place au Port de Blanes, au moment de l'embarquement : le site ne prélève pas automatiquement le montant de la location. Les produits de la boutique et les cartes cadeaux se paient en revanche en ligne par carte au moment de l'achat, conformément aux sections 13 à 17.\n\nLa réservation n'est ferme qu'après confirmation explicite du prestataire.\n\nDroit de rétractation : la location d'un bateau ou d'un jet-ski pour une date déterminée est un service de loisirs et, conformément à l'article 103.l du décret royal législatif espagnol 1/2007, n'est pas soumise au droit de rétractation de 14 jours. Les modifications et annulations sont régies par la section 7.",
        },
        {
          title: "4. Conditions requises pour le locataire",
          body: "- Le capitaine doit être âgé de plus de 18 ans et présenter une carte d'identité ou un passeport en cours de validité.\n- Le capitaine doit présenter le permis nautique original (Licencia de Navegación, PER, PNB, Capitaine de Yacht ou équivalent européen). Depuis le 1er octobre 2026 (RD 1188/2025), aucune embarcation n'est louée sans permis ; pour l'excursion avec skipper professionnel, le client n'a besoin d'aucun permis.\n- Les mineurs doivent être accompagnés d'un adulte responsable et porter un gilet de sauvetage obligatoire pendant la navigation.",
        },
        {
          title: "5. Caution et conditions de paiement",
          body: "Avant l'appareillage, une caution est versée (500 € pour les bateaux avec permis), restituée intégralement au retour si le bateau est rendu dans l'état où il a été reçu. Le montant applicable est toujours celui indiqué au moment de la réservation et dans le contrat signé au port.\n\nLe client peut souscrire volontairement la Caution réduite, qui abaisse le montant retenu contre un prix forfaitaire. Il s'agit d'une garantie commerciale propre et non d'un contrat d'assurance ; son prix n'est pas remboursable.\n\nEn cas de dommages, de perte de matériel ou de non-respect de la zone de navigation autorisée, le prestataire pourra retenir tout ou partie de la caution pour couvrir les frais.",
        },
        {
          title: "6. Zone de navigation et durée",
          body: "Zone autorisée : au nord jusqu'au port de Sant Feliu de Guíxols et, en tout état de cause, à moins de deux milles de la côte et dans les limites du permis du capitaine. Naviguer en dehors de cette zone prive la sortie de la couverture de l'assurance.\n\nLa vitesse maximale dans les ports et dans les chenaux balisés des plages est de 3 nœuds. Il faut respecter la zone de baignade, mouiller en dehors des bouées jaunes, naviguer à plus de 200 m des plages et des falaises et garder 100 m de distance avec les bouées de plongeurs.\n\nLes bateaux devront regagner le Port de Blanes avant la fin du créneau horaire réservé. Si le check-out a lieu après l'heure convenue sans préavis, le tarif horaire en vigueur du bateau majoré de 50 % sera facturé par tranche de 30 minutes de retard entamée (pour les bateaux sans prix à l'heure, le tarif horaire correspond à la moitié du prix de 2 heures de la saison).",
        },
        {
          title: "7. Politique d'annulation",
          body: "- Changement de date gratuit jusqu'à 7 jours avant le départ, sous réserve de disponibilité du bateau.\n- Suspension pour mauvais temps décidée par l'entreprise : le client choisit entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces des sommes versées.\n- Critère objectif de suspension : avis côtier officiel de l'AEMET pour la zone de navigation pendant le créneau horaire de la location, vent soutenu ou rafales supérieures à vingt nœuds, ou décision du personnel de l'entreprise pour des raisons de sécurité.\n- Garantie mauvais temps souscrite : le client peut annuler de sa propre initiative, jusqu'à l'heure de départ, avec remboursement intégral des sommes versées pour la location (hors montant de la garantie elle-même, non remboursable) lorsque la prévision de l'AEMET publiée la veille pour la zone et le créneau de la location annonce un avis côtier ou un vent soutenu ou des rafales de quinze nœuds ou plus, même si l'entreprise estime la sortie possible.\n- Si la sortie ne peut avoir lieu pour une cause imputable à l'entreprise (panne ou autre), les sommes versées sont remboursées.\n- En dehors des cas ci-dessus, l'annulation par le client ou la non-présentation ne donne pas droit au remboursement des réservations confirmées avec acompte.\n\nLa Garantie mauvais temps et la Caution réduite sont des garanties commerciales propres à Costa Brava Rent a Boat et ne constituent pas un contrat d'assurance. La décision de suspension pour conditions météorologiques appartient au prestataire et est prise pour des raisons de sécurité. Communication par écrit à info@costabravarentaboat.com ou WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Obligations du client",
          body: "Le client s'engage à :\n- Utiliser l'embarcation conformément aux instructions reçues lors du briefing de sécurité.\n- Ne pas dépasser la capacité maximale autorisée pour chaque embarcation.\n- Ne pas pratiquer d'activités interdites (pêche illégale, accès aux réserves marines protégées, consommation de substances pendant la navigation, etc.).\n- Signaler immédiatement au prestataire tout incident, panne ou accident.\n- Respecter la réglementation de la Capitainerie Maritime de Gérone et les signalisations maritimes.",
        },
        {
          title: "9. Responsabilité et assurance",
          body: "Tous les bateaux disposent de l'assurance de Responsabilité Civile obligatoire pour les navires de plaisance (décret royal 607/1999), complétée par une Responsabilité Civile volontaire, qui couvre les dommages causés à des tiers. Ils disposent en outre d'une couverture accidents pour les occupants, avec assistance médicale et indemnisation en cas de décès ou d'invalidité selon les capitaux de la police de chaque bateau. La couverture s'applique pendant la navigation dans la zone autorisée et dans la limite du nombre de places homologué de chaque bateau : le dépasser laisse toute la sortie sans couverture.\n\nSont exclues les activités impliquant le remorquage d'engins (bouées banane, bouées gonflables, skis et similaires), dont répond le locataire. Ne sont pas non plus couverts les dommages résultant d'un usage négligent, de l'état d'ébriété, d'une navigation hors de la zone autorisée, de conditions météorologiques défavorables ignorées après avertissement, ou du non-respect des consignes de sécurité.\n\nAvant l'appareillage, le client est informé de la portée exacte de la police ; tout dommage excédant la couverture ou la caution reste à la charge du locataire.",
        },
        {
          title: "10. Propriété intellectuelle",
          body: "Tous les contenus du site web (textes, images, logos, marques, design) sont la propriété de Costa Brava Rent a Boat ou de tiers titulaires de licences. Leur reproduction, distribution ou modification est interdite sans autorisation écrite expresse.",
        },
        {
          title: "11. Législation applicable et juridiction",
          body: "Les présentes conditions sont régies par la loi espagnole. Les Tribunaux de Blanes sont compétents pour tout litige, sans préjudice du for légalement ouvert au client consommateur, qui ne renonce en aucun cas à celui de son domicile.\n\nDes feuilles officielles de réclamation sont à la disposition du client consommateur, qui peut également s'adresser aux services publics de la consommation (Agència Catalana del Consum).",
        },
        {
          title: "12. Modifications",
          body: "Costa Brava Rent a Boat se réserve le droit de modifier ces conditions à tout moment, en publiant la nouvelle version sur le site web. La version applicable est celle en vigueur au moment de la réservation.",
        },
        {
          title: "13. Boutique en ligne : identification du vendeur",
          body: "Les sections 13 à 16 régissent exclusivement l'achat des produits physiques de la section Boutique de ce site web (les cartes cadeaux et les activités de jet-ski relèvent des sections 17 et 18) (collection Costa Brava Culture, en collaboration avec Laura Cabanas). Le vendeur de ces produits est DAMAR COSTA BRAVA S.L., CIF B22566327, domiciliée aux fins de notifications au Carrer Esplanada del Port, 17300 Blanes, Gérone, Espagne, téléphone +34 611 500 372 et adresse électronique info@costabravarentaboat.com (ci-après, le vendeur). Les sections 1 à 12 concernent le service de location de bateaux et ne s'appliquent pas aux achats de la boutique.",
        },
        {
          title: "14. Boutique en ligne : prix, paiement et livraison",
          body: "Tous les prix de la boutique sont affichés en euros, TVA incluse. Le paiement s'effectue à l'avance via la passerelle de paiement sécurisée Stripe ; le vendeur n'accède pas aux données de la carte et ne les conserve pas.\n\nOptions de livraison :\n- Retrait gratuit au Port de Blanes, en convenant de l'horaire par WhatsApp.\n- Retrait gratuit à la boutique de Laura Cabanas, Carrer del Carme 5, Lloret de Mar.\n- Livraison à domicile en Espagne péninsulaire pour 4,95 EUR, avec un délai estimé de 3 à 7 jours ouvrables à compter de la confirmation du paiement.\n\nSi un produit n'est plus disponible après le paiement, le vendeur en informera le client dès que possible et remboursera le montant correspondant.",
        },
        {
          title: "15. Boutique en ligne : droit de rétractation",
          body: "Le client a le droit de se rétracter de l'achat, sans donner de motif, dans un délai de 14 jours calendaires à compter de la réception ou du retrait du produit. Pour l'exercer, il suffit d'une déclaration dénuée d'ambiguïté dans ce délai, par courriel à info@costabravarentaboat.com ou par WhatsApp au +34 611 500 372, en indiquant le numéro de commande. Ce modèle peut être utilisé, bien qu'il ne soit pas obligatoire : je notifie par la présente ma rétractation du contrat de vente du produit suivant [produit], commandé le [date] et reçu le [date] ; nom, adresse et date.\n\nLe produit doit être retourné non utilisé et dans son état d'origine dans un délai maximal de 14 jours calendaires à compter de la notification, en le remettant à l'un des deux points de retrait ou en l'envoyant à l'adresse indiquée par le vendeur ; les frais directs de renvoi sont à la charge du client. Le vendeur remboursera tous les paiements reçus, y compris les frais de livraison initiaux le cas échéant, dans un délai de 14 jours calendaires à compter de la notification de la rétractation et par le même moyen de paiement que l'achat ; le remboursement peut être différé jusqu'à la réception du produit ou d'une preuve de son renvoi.",
        },
        {
          title: "16. Boutique en ligne : garantie légale et réclamations",
          body: "Tous les produits de la boutique bénéficient de la garantie légale de conformité de 3 ans à compter de la livraison, conformément au décret royal législatif espagnol 1/2007. Si le produit présente un défaut de conformité (défaut de fabrication, dommage pendant le transport ou toute autre différence avec ce qui a été acheté), le client peut exiger sa réparation ou son remplacement sans frais et, si cela est impossible ou disproportionné, une réduction du prix ou la résolution de l'achat ; dans ces cas, les frais de retour sont à la charge du vendeur.\n\nPour toute réclamation liée à la boutique, le client peut s'adresser au vendeur par les canaux indiqués à la section 13. Des feuilles de réclamation sont à la disposition des consommateurs.",
        },
        {
          title: "17. Cartes cadeaux",
          body: "Les cartes cadeaux s'achètent en ligne par carte bancaire et sont remises par courrier électronique avec un code unique. Elles sont valables 12 mois à compter de leur émission, utilisables pour tout service de location sous réserve de disponibilité, et ne sont ni fractionnables sur plusieurs réservations ni échangeables contre de l'argent.\n\nVous pouvez vous rétracter de l'achat d'une carte cadeau dans un délai de 14 jours calendaires à compter de l'achat, sans avoir à donner de motif, à condition que le code n'ait pas été utilisé : il suffit d'écrire à info@costabravarentaboat.com ou par WhatsApp au +34 611 500 372, et nous vous rembourserons le montant par le même moyen de paiement dans un délai maximum de 14 jours. Si la carte n'est pas utilisée dans son délai de validité, le montant n'est pas remboursé.",
        },
        {
          title: "18. Jet-skis et autres activités nautiques",
          body: "Les jet-skis et l'eFoil proposés sur ce site fonctionnent sur demande : le site recueille la demande et le service est confirmé, contracté et réglé directement au point de départ. Ils n'exigent aucun permis nautique et se déroulent toujours en circuit délimité ou en excursion accompagnée par un guide.\n\nLe participant doit être majeur (ou mineur accompagné d'un adulte responsable dans les formules qui le permettent), suivre à tout moment les consignes du guide et porter le gilet de sauvetage pendant toute l'activité. Les conditions financières précises, la caution le cas échéant et la politique d'annulation applicables à ces activités sont celles communiquées au client au moment de la confirmation de la demande.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Mentions Légales",
      lastUpdated: "Dernière mise à jour : novembre 2026",
      identificationTitle: "1. Données d'identification de l'éditeur",
      labels: {
        legalName: "Raison sociale",
        taxId: "Numéro fiscal (CIF)",
        registry: "Immatriculation",
        address: "Siège social",
        phone: "Téléphone",
        email: "Courrier électronique",
        activity: "Activité",
      },
      activityValue: "Location de bateaux de plaisance (avec permis nautique ou avec skipper) et de jet-skis au Port de Blanes (Gérone), et vente de produits de la collection maison et de cartes cadeaux via la boutique en ligne.",
      sections: [
        {
          title: "2. Objet et champ d'application",
          body: "Les présentes mentions légales rassemblent les informations que l'article 10 de la loi espagnole 34/2002 relative aux services de la société de l'information et au commerce électronique (LSSI-CE) impose de mettre à la disposition des utilisateurs du site costabravarentaboat.com.\n\nL'accès au site confère la qualité d'utilisateur et implique l'acceptation des conditions énoncées ici. Les conditions contractuelles de la location et de la boutique figurent dans les Conditions Générales et dans les Conditions Générales de Location, qui prévalent sur le présent avis pour tout ce qui touche à la contractualisation.",
        },
        {
          title: "3. Propriété intellectuelle et industrielle",
          body: "Les contenus de ce site (textes, photographies, illustrations, logotypes, marques, design et code) appartiennent au prestataire ou à des tiers qui en ont autorisé l'usage. Leur reproduction, distribution, communication publique ou transformation sans autorisation expresse et écrite est interdite.\n\nLes marques et noms commerciaux de tiers susceptibles d'apparaître sur le site appartiennent à leurs titulaires respectifs et leur mention n'implique ni parrainage ni recommandation.",
        },
        {
          title: "4. Responsabilité et liens vers des tiers",
          body: "Le prestataire n'est pas responsable de l'usage que les utilisateurs font des contenus du site ni des dommages découlant d'interruptions de service échappant à son contrôle.\n\nLe site peut contenir des liens vers des sites tiers (par exemple des entreprises partenaires ou des plateformes de paiement). Le prestataire n'en contrôle pas les contenus et n'assume aucune responsabilité à leur égard ; le lien n'implique ni relation, ni approbation, ni supervision.",
        },
        {
          title: "5. Loi applicable et résolution des litiges",
          body: "Les présentes mentions légales sont régies par la loi espagnole. Les Tribunaux de Blanes sont compétents pour tout litige, sans préjudice du for légalement ouvert au client consommateur.\n\nDes feuilles officielles de réclamation sont à la disposition du client, qui peut également s'adresser aux services publics de la consommation (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Déclaration d'Accessibilité",
      lastUpdated: "Conformément au Décret Royal 1112/2018, du 7 septembre",
      sections: [
        {
          title: "Engagement en matière d'accessibilité",
          body: "Costa Brava Rent a Boat s'engage à rendre son site web costabravarentaboat.com accessible conformément au Décret Royal 1112/2018, du 7 septembre, sur l'accessibilité des sites web et des applications mobiles du secteur public, et en tenant compte des Règles pour l'accessibilité des contenus Web (WCAG) 2.1, niveau AA.\n\nBien que ce site soit de nature privée et ne soit pas strictement soumis au RD 1112/2018 (qui s'applique principalement au secteur public), nous nous engageons volontairement à atteindre et à maintenir le niveau de conformité WCAG 2.1 AA au bénéfice de tous nos utilisateurs.",
        },
        {
          title: "État de conformité",
          body: 'Ce site web est partiellement conforme aux WCAG 2.1, niveau AA. Les non-conformités connues sont détaillées ci-dessous.\n\nAspects conformes :\n- Attributs aria-label sur tous les éléments interactifs\n- Attributs alt sur les images\n- Navigation complète au clavier dans les formulaires et les menus déroulants personnalisés\n- Taille minimale des zones tactiles (44×44 px)\n- Rapport de contraste de couleur WCAG AA pour le texte principal\n- Formulaires avec aria-describedby, aria-invalid et aria-required\n- Structure sémantique avec en-têtes hiérarchisés\n- Menu de navigation avec aria-expanded, aria-hidden et aria-current\n- Régions repères (nav, main, footer) sur toutes les pages\n- Boîtes de dialogue modales avec role="dialog", aria-modal et gestion du focus\n- Menus déroulants avec rôles ARIA (combobox, listbox, option) et navigation avec les flèches\n- Carrousels avec aria-live="polite" et aria-roledescription\n- Icônes décoratives marquées avec aria-hidden="true"\n- Tableaux avec scope="col" dans les en-têtes\n- Galerie avec boutons sémantiques accessibles au clavier',
        },
        {
          title: "Non-conformités connues",
          body: "- Contraste des espaces réservés : certains champs de formulaire présentent un texte d'espace réservé avec un contraste inférieur à 4.5:1 (limitation du navigateur).\n- En-tête CSP avec scripts inline : la politique de sécurité du contenu inclut unsafe-inline requis par Google Tag Manager. Nous évaluons des alternatives basées sur nonce.\n\nDernière audit réalisé : mars 2026. Prochaine révision prévue : septembre 2026.",
        },
        {
          title: "Contact et réclamations",
          body: "Si vous détectez une barrière d'accessibilité sur notre site web ou si vous avez besoin d'accéder à du contenu dans un format alternatif, vous pouvez nous contacter :\n- E-mail : info@costabravarentaboat.com\n- Téléphone : +34 611 500 372\n\nNous nous engageons à répondre dans un délai maximum de 5 jours ouvrables.\n\nSi vous ne recevez pas de réponse satisfaisante, vous pouvez déposer une réclamation via le Portail de l'Administration Générale de l'État (https://administracion.gob.es).",
        },
        {
          title: "Date de mise à jour",
          body: "Cette déclaration a été mise à jour le 17 mars 2026 par auto-évaluation.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "Par",
    publishedOn: "Publié le",
    updatedOn: "Mis à jour le",
    readMore: "En savoir plus sur l'auteur",
    verifiedProfilesLabel: "Profils vérifiés",
  },

  homeReviewsBlock: {
    title: "Ce que disent nos clients",
    subtitle: "Avis vérifiés sur Google Maps",
    viewAll: "Voir tous les avis",
    fallbackAuthor: "Client vérifié",
  },

  contentSummary: {
    keyTakeawaysTitle: "Points clés",
    quickFactsTitle: "Données rapides",
  },

  cookieBanner: {
    ariaLabel: "Information sur les cookies",
    wink: "Cookies salés, comme la mer.",
    message:
      "Nos propres cookies sont de série. Les cookies tiers d'analyse et de publicité ne montent à bord que si vous les acceptez.",
    cookiesPolicy: "Politique de Cookies",
    privacyPolicy: "Politique de Confidentialité",
    essentialOnly: "Essentiels uniquement",
    acceptAll: "Tout accepter",
  },

  relatedLocations: {
    boatTitle: "Destinations en bateau",
    boatIntro: "Naviguez depuis le port de Blanes vers le nord de la Costa Brava",
    carTitle: "Vous logez à proximité ?",
    carIntro: "Si vous séjournez sur la côte du Maresme, le port de Blanes est à quelques minutes en voiture.",
    categoriesTitle: "Types d'embarcation",
    categoriesIntro: "Trouvez le bateau parfait selon votre expérience",
    viewDetails: "Voir détails",
    viewBoats: "Voir bateaux",
    locations: {
      costaBrava: {
        name: "Location de bateaux sur la Costa Brava",
        description: "Découvrez toute la côte en bateau : itinéraires, criques et destinations depuis le port de Blanes.",
        duration: "Toute la région",
      },
      blanes: {
        name: "Location de bateaux à Blanes",
        description: "Port d'attache avec parking gratuit près de l'amarrage. Point de départ de toutes les sorties.",
        duration: "Port d'attache",
      },
      lloret: {
        name: "Excursion à Lloret de Mar",
        description: "Plages animées et criques cachées. Depuis Blanes, vous atteignez Lloret en 15-25 minutes en longeant la côte.",
        duration: "15-25 min en bateau",
      },
      tossa: {
        name: "Visite de Tossa de Mar",
        description: "Village médiéval protégé par des remparts, le joyau historique de la Costa Brava. Accessible avec un bateau avec permis ou une excursion avec capitaine.",
        duration: "30-45 min avec permis",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "Le point de location nautique le plus proche pour qui séjourne à Malgrat.",
        duration: "10 min en voiture",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Zone resort à un quart d'heure du port de Blanes.",
        duration: "15 min en voiture",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, la vieille ville et le port de Blanes à 20 minutes.",
        duration: "20 min en voiture",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Zone hôtelière avec accès direct en train R1 ou en voiture.",
        duration: "18 min en voiture",
      },
      palafolls: {
        name: "Palafolls",
        description: "L'excursion parfaite depuis les campings de Palafolls.",
        duration: "12 min en voiture",
      },
      tordera: {
        name: "Tordera",
        description: "Porte d'entrée de la Costa Brava, avec parking facile au port.",
        duration: "15 min en voiture",
      },
    },
    categories: {
      licenseFree: {
        name: "Sans permis : règles 2026",
        description: "Depuis le 1er octobre 2026, plus aucun bateau ne se loue sans permis. Vos options : piloter vous-même avec le titulín, ou sortir avec skipper.",
        features: ["Avec le titulín", "Sans examen", "Ou sortez avec skipper"],
      },
      licensed: {
        name: "Bateaux avec permis",
        description: "Embarcations puissantes pour une navigation avancée avec permis.",
        features: ["80-115 CV", "Plus de vitesse", "Plus d'autonomie"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Ce que disent ceux qui ont déjà navigué",
      subtitle:
        "Avis réels de familles, couples et groupes ayant pris la mer avec nous depuis Blanes. Sans filtre, sans retouche.",
      ratingLabel: "Basé sur {count} avis recueillis",
    },
    intro: {
      title: "Expériences réelles en mer",
      paragraph1:
        "Chaque saison, des centaines de familles, couples et groupes d'amis quittent le port de Blanes pour découvrir les plus belles criques de la Costa Brava. Voici leurs mots, sans filtre.",
      paragraph2:
        "Nous parlons 8 langues, louons des bateaux à moteur avec la Licencia de Navegación et proposons l'excursion privée avec skipper si vous préférez vous laisser porter. Ce n'est pas nous qui le disons : ce sont ceux qui sont déjà montés à bord.",
      imageAlt: "Couple naviguant à bord d'un Trimarchi 57S le long de la Costa Brava",
    },
    filter: { title: "Filtrer par bateau", all: "Tous" },
    card: { viewBoat: "Voir le {boat}" },
    pagination: { showMore: "Voir plus d'avis", showing: "Affichage de {shown} sur {total}" },
    photoBreakAlt: "Coucher de soleil en mer le long de la Costa Brava",
    cta: {
      title: "Prêt à vivre votre propre histoire en mer ?",
      paragraph:
        "Réservez sans paiement en ligne : vous nous écrivez, nous confirmons par WhatsApp, et le jour venu il ne reste qu'à monter à bord.",
      primary: "Voir notre flotte",
      secondary: "Questions fréquentes",
    },
    countries: {
      ar: "Argentine",
      at: "Autriche",
      be: "Belgique",
      ca: "Canada",
      ch: "Suisse",
      cl: "Chili",
      co: "Colombie",
      cz: "République tchèque",
      de: "Allemagne",
      dk: "Danemark",
      es: "Espagne",
      fr: "France",
      gb: "Royaume-Uni",
      ie: "Irlande",
      it: "Italie",
      mx: "Mexique",
      nl: "Pays-Bas",
      no: "Norvège",
      pl: "Pologne",
      pt: "Portugal",
      ru: "Russie",
      se: "Suède",
      us: "États-Unis",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · Nouveau concept !",
      title: "Partagez un bateau. Rencontrez du monde. Vivez la Costa Brava.",
      subtitle:
        "Embarquez pour une sortie partagée depuis Blanes et passez une demi-journée dans les criques avec de nouvelles personnes.",
      priceHook: "4 heures · 40€/personne",
      priceNote: "Seulement 10€ par personne et par heure",
      scarcity: "Places limitées par bateau · liste d'attente ouverte",
      socialProof: "{rating}★ sur Google · {count} avis",
      cta: "Inscription gratuite",
    },
    chips: [
      "Pilote qui a le titulín",
      "L'un du groupe pilote",
      "Depuis le Port de Blanes",
      "Avril–Octobre",
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Ai-je besoin d'un permis ?",
        a: "Oui : depuis le 1er octobre 2026, la loi exige que la personne qui pilote ait au moins la Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen. Le reste du groupe est passager. Nous adaptons les sorties partagées à cette règle : inscrivez-vous et nous vous préviendrons.",
      },
      {
        q: "Combien ça coûte ?",
        a: "10€ par personne et par heure. Une demi-journée de 4 heures revient à 40€ par personne en partageant le bateau. Le paiement se gère à part, sans paiement en ligne.",
      },
      {
        q: "Serai-je avec des gens que je ne connais pas ?",
        a: "Oui, c'est le but : nous réunissons plusieurs personnes ou petits groupes sur le même bateau pour rencontrer du monde. Petits groupes de 4 à 5 personnes.",
      },
      {
        q: "Quand et d'où partons-nous ?",
        a: "Depuis le Port de Blanes, d'avril à octobre (09h00–20h00). Nous préparons les premières sorties : inscrivez-vous et nous vous préviendrons.",
      },
    ],
    form: {
      title: "Réservez votre place sur la liste",
      subtitle: "Nous vous informerons des premières sorties. Sans engagement.",
      name: "Nom",
      namePlaceholder: "Votre nom et prénom",
      phone: "Téléphone / WhatsApp",
      email: "E-mail",
      emailHint: "Facultatif",
      people: "Combien êtes-vous ?",
      when: "Quand aimeriez-vous partir ?",
      whenFlexible: "Flexible / quand vous voulez",
      whenOptions: ["Flexible / quand vous voulez", "Juin", "Juillet", "Août", "Septembre"],
      pilot: "Seriez-vous prêt à piloter ?",
      pilotHint: "Pour piloter, il faut la Licencia de Navegación (titulín). Cela nous aide à organiser le groupe.",
      pilotYes: "Oui, sans problème",
      pilotMaybe: "Peut-être",
      pilotNo: "Je préfère que quelqu'un d'autre pilote",
      message: "Autre chose à nous dire ?",
      messagePlaceholder: "Dites-nous ce que vous recherchez (facultatif)",
      submit: "Inscription gratuite",
      submitting: "Envoi...",
      reassurance: "Sans engagement · places limitées",
      successTitle: "Vous êtes sur la liste !",
      successText: "Merci. Vous serez parmi les premiers informés dès l'ouverture des sorties partagées.",
      errorText: "Nous n'avons pas pu envoyer vos coordonnées. Réessayez ou écrivez-nous sur WhatsApp.",
      requiredError: "Veuillez compléter votre nom et téléphone.",
    },
  },
  routes: {
    title: 'Itinéraires Suggérés',
    subtitle: 'Découvrez les meilleures routes en bateau depuis le port de Blanes',
    bookBoat: 'Réserver un bateau',
    introText: 'Depuis le port de Blanes, porte d\'entree de la Costa Brava, vous avez un acces direct a certains des itineraires cotiers les plus spectaculaires de la Mediterranee. Chaque itineraire est concu pour differents niveaux d\'experience et durees, des escapades d\'1 heure aux excursions a la journee. Explorez nos',
    introFleetLink: 'bateaux disponibles',
    introSuffix: 'pour trouver le bateau parfait pour votre itineraire.',
    lloretTitle: 'Lloret de Mar en bateau',
    lloretDesc: 'Plages dorees, criques cachees et vie nocturne. A seulement 25 min en bateau depuis Blanes.',
    tossaTitle: 'Tossa de Mar en bateau',
    tossaDesc: 'La Vila Vella medievale, des falaises impressionnantes et les criques les plus sauvages de la Costa Brava.',
    pricesTitle: 'Prix et tarifs',
    pricesDesc: "Consultez les prix par saison de nos bateaux à moteur avec permis et de l'excursion privée avec skipper.",
    guide: {
      heading: 'Guide pour naviguer sur la Costa Brava depuis Blanes',
      geographyTitle: 'Le littoral : de Blanes à Tossa de Mar',
      geographyBody: 'Le port de Blanes marque le début de la Costa Brava. En naviguant vers le nord, le rocher de Sa Palomera laisse place à une succession de criques aux eaux turquoise : Cala Sant Francesc, Santa Cristina et Cala Treumal avant d\'atteindre Lloret de Mar (à environ 25 minutes en bateau), et plus loin Cala Boadella et les criques vierges de Tossa de Mar, avec sa Vila Vella médiévale dominant la mer. Avec un bateau avec permis, le trajet Blanes–Tossa représente environ 30-45 minutes de navigation tranquille le long de la côte.',
      seaTitle: 'Conditions de mer et vents',
      seaBody: "La partie sud de la Costa Brava offre généralement une navigation confortable en été. Le matin, la mer est habituellement calme ; l'après-midi, le garbí peut se lever, cette brise du sud-ouest qui ride légèrement la surface. Le vent à surveiller est la tramontane, forte et venant du nord, qui peut se lever rapidement : consultez toujours les prévisions météo maritimes avant de sortir. Avec nos bateaux à moteur avec permis, que vous pilotez avec la Licencia de Navegación, vous parcourez toutes ces criques en toute sécurité.",
      calasTitle: 'Criques et snorkeling',
      calasBody: 'Les criques entre Blanes et Tossa ont des fonds rocheux et des eaux cristallines, idéales pour mouiller et faire du snorkeling. Cala Bona, Cala Treumal et Santa Cristina offrent des eaux abritées ; à Lloret, Cala Boadella ; et vers Tossa, Cala Llevadó, Cala Giverola et Cala Pola, dont beaucoup ne sont accessibles que par la mer. Pensez à mouiller sur fond sableux (jamais sur les herbiers de posidonie, qui sont protégés) et à filer suffisamment de chaîne pour que l\'ancre accroche.',
      seasonTitle: 'Meilleure période pour naviguer',
      seasonBody: 'La saison de navigation s\'étend d\'avril à octobre, avec des horaires de départ de 09:00 à 20:00. Juillet et août offrent la mer la plus chaude et la plus stable, idéale pour la baignade et le snorkeling ; juin et septembre sont parfaits pour ceux qui recherchent des criques moins fréquentées et une lumière dorée. Hors saison, nous n\'opérons pas. Pendant les mois d\'été, il est conseillé de réserver à l\'avance : la disponibilité des bateaux et des créneaux horaires est limitée.',
    },
  },
  lastUpdated: {
    label: 'Dernière mise à jour',
  },
  relatedContent: {
    sectionTitle: "Cela peut aussi vous intéresser",
    learnMore: "En savoir plus",
    types: {
      blog: "Blog",
      actividad: "Activité",
      ubicacion: "Lieu",
      guia: "Guide",
    },
    items: {
      locationBlanes: [
        { title: "Explorer toute la Costa Brava en bateau", description: "Itinéraires, criques et destinations depuis le port de Blanes" },
        { title: "Les 10 plus belles criques de Blanes en bateau", description: "Découvrez les plus belles criques accessibles uniquement par la mer" },
        { title: "Excursion snorkeling en bateau", description: "Les meilleures criques de snorkeling près de Blanes" },
        { title: "Location de jet ski sans permis", description: "Circuit et excursion guidée en jet ski depuis Blanes" },
        { title: "Itinéraires en bateau depuis Blanes", description: "5 itinéraires avec cartes interactives" },
      ],
      locationLloret: [
        { title: "Meilleures criques de la Costa Brava en bateau", description: "Les 10 criques les plus spectaculaires entre Blanes et Tossa" },
        { title: "Sortie en bateau au coucher du soleil", description: "Une expérience au coucher du soleil en bateau" },
        { title: "Bateaux avec permis", description: "Rejoignez Lloret et Tossa en pilotant avec le titulín" },
        { title: "Location de scooters à Lloret de Mar", description: "Parcourez la Costa Brava par la route, scooters dès 45€/jour avec assurance incluse" },
        { title: "Jet ski près de Lloret", description: "Circuit et excursion guidée en jet ski depuis Blanes, sans permis" },
      ],
      locationTossa: [
        { title: "Plus de destinations sur la Costa Brava", description: "Découvrez tous les itinéraires et criques de la Costa Brava en bateau" },
        { title: "Meilleures criques de la Costa Brava en bateau", description: "Les 10 criques les plus spectaculaires entre Blanes et Tossa" },
        { title: "Bateaux avec permis", description: "Rejoignez Tossa en 30 min avec nos bateaux puissants" },
        { title: "Pêche en bateau", description: "Pêche sportive dans les eaux de la Costa Brava" },
        { title: "Excursion en jet ski à Tossa", description: "Itinéraire guidé en jet ski de Blanes à Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Location de bateaux à Blanes", description: "Port d'attache avec parking gratuit et tous les services" },
        { title: "Excursion à Lloret de Mar", description: "Plages et criques spectaculaires à 25 min en bateau" },
        { title: "Naviguez jusqu'à Tossa de Mar", description: "Vila Vella médiévale et criques cristallines à 30-45 min avec permis" },
        { title: "Meilleures criques de la Costa Brava en bateau", description: "Les 10 criques les plus spectaculaires entre Blanes et Tossa" },
      ],
      activitySnorkel: [
        { title: "Meilleures criques de Blanes en bateau", description: "Criques aux eaux cristallines parfaites pour le snorkeling" },
        { title: "Bateaux avec permis", description: "Criques de snorkeling de Blanes à Tossa, avec le titulín" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
        { title: "Circuit en jet ski", description: "Adrénaline en jet ski sans permis face à Blanes" },
      ],
      activityFamilies: [
        { title: "Quoi emporter sur un bateau", description: "Checklist complète pour votre journée en mer" },
        { title: "Sortie snorkeling", description: "Une activité parfaite pour les enfants" },
        { title: "Tarifs de location de bateaux", description: "Consultez les tarifs par saison" },
      ],
      activitySunset: [
        { title: "Itinéraires en bateau depuis Blanes", description: "5 itinéraires avec cartes interactives" },
        { title: "Meilleures criques de la Costa Brava en bateau", description: "Les 10 criques les plus spectaculaires entre Blanes et Tossa" },
        { title: "Bateaux avec permis", description: "L'heure dorée depuis votre propre bateau, avec le titulín" },
      ],
      activityFishing: [
        { title: "Bateaux avec permis", description: "Bateaux puissants pour les zones de pêche" },
        { title: "Itinéraires en bateau depuis Blanes", description: "Découvrez les meilleures zones" },
        { title: "Location de bateaux Costa Brava", description: "8 bateaux disponibles à Blanes" },
        { title: "Excursion en jet ski", description: "Itinéraire guidé en jet ski de Blanes à Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "Bateau sans permis vs avec permis", description: "Guide comparatif complet" },
        { title: "Bateaux pour familles", description: "Une journée en famille avec le titulín ou avec skipper" },
        { title: "Quoi emporter sur le bateau", description: "Checklist pour votre journée en mer" },
        { title: "Location de jet ski sans permis", description: "Circuit et excursion guidée en jet ski depuis Blanes" },
      ],
      categoryLicensed: [
        { title: "Bateau sans permis vs avec permis", description: "Guide comparatif complet" },
        { title: "Pêche en bateau", description: "Bateaux avec permis pour les zones de pêche" },
        { title: "Excursion à Tossa de Mar", description: "Rejoignez-la en 30 min avec un bateau avec permis" },
        { title: "La route de Blanes à Tossa en bateau", description: "Durées, criques et conseils pour la faire en pilotant vous-même" },
        { title: "Excursion privée avec skipper", description: "Sans permis et sans piloter : le skipper vous emmène à Tossa" },
        { title: "Boat Club à Blanes", description: "Naviguez avec une cotisation mensuelle. Liste d'attente ouverte" },
      ],
      jetskiHub: [
        { title: "Circuit en jet ski", description: "Pilotez un jet ski sans permis sur un circuit surveillé face à Blanes" },
        { title: "Excursion guidée à Tossa en jet ski", description: "Itinéraire guidé de Blanes à Tossa de Mar avec moniteur" },
        { title: "eFoil à Blanes", description: "Volez au-dessus de l'eau sur une planche électrique, avec moniteur et sans permis" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
      ],
      jetskiCircuito: [
        { title: "Location de jet ski à Blanes", description: "Toutes les expériences en jet ski sans permis" },
        { title: "Excursion guidée à Tossa en jet ski", description: "Itinéraire guidé de Blanes à Tossa de Mar avec moniteur" },
        { title: "eFoil à Blanes", description: "Volez au-dessus de l'eau sur une planche électrique, avec moniteur et sans permis" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
      ],
      jetskiExcursion: [
        { title: "Location de jet ski à Blanes", description: "Toutes les expériences en jet ski sans permis" },
        { title: "Circuit en jet ski sans permis", description: "Première prise en main sur un circuit surveillé face à Blanes" },
        { title: "Excursion à Tossa de Mar", description: "Découvrez la Vila Vella et ses criques cristallines" },
        { title: "eFoil à Blanes", description: "Volez au-dessus de l'eau sur une planche électrique, avec moniteur et sans permis" },
      ],
      efoilBlanes: [
        { title: "Location de jet ski à Blanes", description: "Toutes les expériences en jet ski sans permis" },
        { title: "Circuit en jet ski", description: "Pilotez un jet ski sans permis sur un circuit surveillé face à Blanes" },
        { title: "Excursion guidée à Tossa en jet ski", description: "Itinéraire guidé de Blanes à Tossa de Mar avec moniteur" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
      ],
      locationMalgrat: [
        { title: "Location de jet ski à Blanes", description: "Circuit et excursion guidée en jet ski, à quelques minutes de Malgrat" },
        { title: "Circuit en jet ski", description: "Pilotez un jet ski sans permis sur un circuit surveillé face à Blanes" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
      ],
      locationSantaSusanna: [
        { title: "Location de jet ski à Blanes", description: "Circuit et excursion guidée en jet ski, à quelques minutes de Santa Susanna" },
        { title: "Circuit en jet ski", description: "Pilotez un jet ski sans permis sur un circuit surveillé face à Blanes" },
        { title: "Location de bateaux Blanes", description: "Tout sur la location de bateau au port de Blanes" },
      ],
      scooters: [
        { title: "Location de bateaux à Lloret de Mar", description: "Plages et criques spectaculaires depuis le port de Blanes" },
        { title: "Bateaux avec permis", description: "Pilotez avec le titulín, que l'on obtient en 1 jour sans examen" },
        { title: "Location de jet ski sans permis", description: "Circuit et excursion guidée en jet ski depuis Blanes" },
        { title: "Excursion à Tossa de Mar", description: "Découvrez la Vila Vella et ses criques cristallines" },
      ],
      boatClub: [
        { title: "Location de bateaux à Blanes", description: "Tout savoir sur la location de bateau au port de Blanes" },
        { title: "Bateaux avec permis", description: "Pilotez votre propre bateau avec le permis" },
        { title: "Location de bateau avec skipper", description: "Excursion privée avec skipper depuis le port de Blanes" },
        { title: "Permis bateau (Titulín)", description: "Ce que c'est et ce qu'il permet de piloter" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Snorkeling en bateau depuis Blanes : les meilleures criques | Costa Brava Rent a Boat',
        seoDescription: "Snorkeling en bateau depuis Blanes à Cala Sant Francesc, Sa Forcanera ou Cala Treumal. Depuis le 1er octobre 2026, avec le titulín sur nos bateaux à moteur ou avec skipper lors de l'excursion privée.",
        h1: 'Snorkeling en bateau depuis Blanes',
        intro: "Depuis le port de Blanes, en quelques minutes de navigation vous atteignez des criques aux eaux cristallines et aux fonds rocheux parfaits pour le snorkeling. Avec le titulín, vous prenez l'un de nos bateaux à moteur, choisissez votre crique, mouillez et plongez à votre rythme ; sans titre, vous partez avec skipper lors de l'excursion privée.",
        spotsTitle: 'Meilleures criques pour le snorkeling près de Blanes',
        spots: [
          {
            name: 'Cala Sant Francesc (Cala Bona)',
            description: 'Anse protégée de pins à la sortie de Blanes, d\'eau calme et de rochers latéraux pleins de vie : le meilleur premier mouillage pour le snorkeling en famille.',
          },
          {
            name: 'Sa Forcanera',
            description: 'Petite crique sous les falaises du Jardin Botanique Marimurtra, aux eaux profondes et transparentes, idéale pour nager au-dessus de fonds rocheux.',
          },
          {
            name: 'Cala Treumal',
            description: 'À la limite entre Blanes et Lloret, fond de roche et de sable qui attire les poissons ; bon mouillage abrité du garbí.',
          },
          {
            name: 'Punta de Santa Anna',
            description: 'Près du château de Sant Joan, parois rocheuses plongeant dans la mer avec une excellente visibilité pour observer la faune méditerranéenne.',
          },
        ],
        boatsTitle: 'Quel bateau choisir pour faire du snorkeling',
        boatsIntro: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou vous partez avec skipper. Avec le titulín, vous pilotez l'un de nos trois bateaux à moteur avec permis, de 6 ou 7 places ; lors de l'excursion privée avec skipper, jusqu'à 6 personnes, personne du groupe n'a besoin de titre.",
        practicalTitle: 'Informations pratiques',
        practicalBody: "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Toutes ces criques sont à quelques minutes du port. Apportez vos lunettes et tuba, protection solaire et eau. Pensez à mouiller sur le sable, jamais sur les herbiers de posidonie.",
        faqTitle: 'Questions fréquentes',
        faq: [
          {
            q: 'Ai-je besoin d\'un permis pour faire du snorkeling en bateau depuis Blanes ?',
            a: "Oui : depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín) pour piloter (on l'obtient en 1 jour, sans examen). Si personne du groupe n'a de titre, l'excursion privée avec skipper vous emmène dans les criques.",
          },
          {
            q: 'L\'équipement de snorkeling est-il inclus ?',
            a: "Nous vous recommandons d'apporter vos propres lunettes et tuba, ainsi vous êtes sûr d'avoir une taille confortable. Notez que le carburant n'est pas inclus : il se paie à part, selon la consommation.",
          },
        ],
        ctaTitle: 'Réservez votre sortie snorkeling à Blanes',
        ctaText: "Choisissez votre date et votre bateau, avec le titulín ou avec skipper, et préparez la meilleure journée de snorkeling dans les criques de Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Snorkeling en bateau à Lloret de Mar : calas Boadella et Banys | Costa Brava Rent a Boat',
        seoDescription: 'Découvrez les meilleures criques de snorkeling de Lloret de Mar en bateau depuis Blanes : Cala Boadella, Cala Banys, Cala dels Frares. Bateau avec permis, environ 25 minutes de navigation.',
        h1: 'Snorkeling en bateau à Lloret de Mar',
        intro: 'Lloret de Mar cache quelques-unes des criques aux plus belles eaux de la Costa Brava sud, beaucoup accessibles uniquement par la mer. En partant de Blanes, en environ 25 minutes de navigation vous atteignez ses recoins rocheux et les parcourez en snorkeling sans les foules de la plage.',
        spotsTitle: 'Meilleures criques pour le snorkeling à Lloret de Mar',
        spots: [
          {
            name: 'Cala Boadella',
            description: 'L\'une des plus jolies criques de Lloret ; son extrémité sud, rocheuse et d\'eau limpide, laisse voir des poissons dès que l\'on met la tête sous l\'eau.',
          },
          {
            name: 'Cala Banys',
            description: 'Renfoncement rocheux de falaises sombres et d\'eau profonde, un classique pour le snorkeling de roche avec une bonne visibilité.',
          },
          {
            name: 'Cala dels Frares',
            description: 'Petite crique de galets entourée de parois verticales, refuge de faune méditerranéenne idéal pour nager tranquillement.',
          },
          {
            name: 'Santa Cristina',
            description: 'Large crique de sable avec des extrémités rocheuses ; les côtés offrent un snorkeling facile et sûr, parfait pour les débutants.',
          },
        ],
        boatsTitle: 'Quel bateau choisir pour rejoindre Lloret',
        boatsIntro: "Pour rejoindre les criques de Lloret, il vous faut l'un de nos bateaux avec permis, que vous pilotez avec le titulín, ou l'excursion privée avec skipper. Ils couvrent le trajet depuis Blanes en environ 25 minutes et vous donnent l'autonomie pour enchaîner plusieurs criques lors de la même sortie.",
        practicalTitle: 'Informations pratiques',
        practicalBody: 'Saison d\'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Le trajet jusqu\'aux criques de Lloret est d\'environ 25 minutes de navigation tranquille le long de la côte. Apportez vos lunettes et tuba, protection solaire et eau. Mouillez sur le sable, jamais sur les herbiers de posidonie.',
        faqTitle: 'Questions fréquentes',
        faq: [
          {
            q: 'Combien de temps faut-il de Blanes aux criques de Lloret en bateau ?',
            a: 'Environ 25 minutes de navigation tranquille en longeant la côte, selon la crique et l\'état de la mer.',
          },
          {
            q: 'Quelles criques de Lloret sont les meilleures pour le snorkeling ?',
            a: 'Cala Boadella, Cala Banys et Cala dels Frares se distinguent par leur fond rocheux et la transparence de l\'eau.',
          },
        ],
        ctaTitle: 'Réservez votre sortie snorkeling à Lloret de Mar',
        ctaText: 'Choisissez votre date et votre bateau avec permis, et découvrez les criques de snorkeling de Lloret en partant de Blanes.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Snorkeling en bateau à Tossa de Mar : criques vierges et eaux protégées | Costa Brava Rent a Boat',
        seoDescription: 'Faites du snorkeling dans les eaux limpides de Tossa de Mar : La Mar Menuda, Cala Giverola, Cala Pola. Sortie en bateau avec permis depuis Blanes, 30-45 minutes de navigation.',
        h1: 'Snorkeling en bateau à Tossa de Mar',
        intro: 'Tossa de Mar est l\'une des meilleures destinations de snorkeling de la Costa Brava : une partie de son littoral est protégée, avec des fonds rocheux et des herbiers regorgeant de vie. Depuis Blanes comptez environ 30-45 minutes de navigation avec un bateau avec permis jusqu\'à ses criques les plus sauvages.',
        spotsTitle: 'Meilleures criques pour le snorkeling à Tossa de Mar',
        spots: [
          {
            name: 'La Mar Menuda',
            description: 'Près de la vieille ville, une baie aux eaux abritées et au fond rocheux très appréciée des plongeurs et amateurs de snorkeling pour sa richesse faunistique.',
          },
          {
            name: 'Cala Giverola',
            description: 'Crique profonde encaissée entre les montagnes, d\'eau particulièrement claire et de parois rocheuses parfaites pour nager en observant les poissons.',
          },
          {
            name: 'Cala Pola',
            description: 'Environnement naturel protégé au nord de Tossa, avec un fond de roche et de sable et une transparence excellente.',
          },
          {
            name: 'Cala Futadera',
            description: 'Crique vierge sans accès routier, uniquement par mer ou sentier ; eaux limpides et tranquilles, un mouillage snorkeling exclusif.',
          },
        ],
        boatsTitle: 'Quel bateau choisir pour rejoindre Tossa',
        boatsIntro: "Tossa se trouve à 30-45 minutes de Blanes avec l'un de nos bateaux avec permis, que vous pilotez avec le titulín, ou avec l'excursion privée avec skipper. Ils vous permettent de passer la journée à explorer plusieurs criques.",
        practicalTitle: 'Informations pratiques',
        practicalBody: 'Saison d\'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. La navigation jusqu\'à Tossa est de 30-45 minutes ; c\'est pourquoi il convient de réserver des durées de 4 heures ou plus pour profiter de la destination sans se presser. Apportez vos lunettes et tuba, protection solaire et eau. Respectez les zones protégées et mouillez uniquement sur le sable.',
        faqTitle: 'Questions fréquentes',
        faq: [
          {
            q: 'Peut-on aller de Blanes à Tossa en bateau sans permis ?',
            a: "Non. Depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín) pour louer ; avec elle, vous rejoignez Tossa en 30-45 minutes depuis Blanes. Sans titre, vous pouvez y aller avec skipper lors de l'excursion privée.",
          },
          {
            q: 'Pourquoi Tossa est-elle bonne pour le snorkeling ?',
            a: 'Une partie de son littoral est protégée, avec des fonds rocheux et des herbiers très bien conservés ; des criques comme La Mar Menuda ou Giverola offrent une visibilité excellente.',
          },
        ],
        ctaTitle: 'Réservez votre sortie snorkeling à Tossa de Mar',
        ctaText: 'Choisissez votre date et votre bateau avec permis, et consacrez la journée aux criques protégées de Tossa en partant de Blanes.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Snorkeling en bateau sur la Costa Brava : les meilleures criques depuis Blanes | Costa Brava Rent a Boat',
        seoDescription: "Parcourez en bateau les meilleures criques de snorkeling de la Costa Brava sud, de Blanes à Tossa de Mar, avec le titulín sur nos bateaux à moteur ou avec skipper lors de l'excursion privée.",
        h1: 'Snorkeling en bateau sur la Costa Brava',
        intro: 'Le tronçon sud de la Costa Brava, de Blanes à Tossa de Mar, concentre des dizaines de criques à fond rocheux et eau transparente idéales pour le snorkeling. Depuis le port de Blanes vous pouvez choisir entre une sortie courte vers les criques les plus proches ou une journée complète à parcourir la côte.',
        spotsTitle: 'Criques de snorkeling incontournables sur la Costa Brava sud',
        spots: [
          {
            name: 'Cala Sant Francesc (Blanes)',
            description: "La crique la plus accessible, abritée et familiale : le point de départ parfait, à quelques minutes du port.",
          },
          {
            name: 'Cala Boadella (Lloret)',
            description: 'Recoin rocheux d\'eau limpide, l\'un des meilleurs mouillages de snorkeling du tronçon moyen de la côte.',
          },
          {
            name: 'Cala Giverola (Tossa)',
            description: 'Crique profonde aux eaux cristallines entre les montagnes, déjà à l\'extrémité nord du parcours.',
          },
          {
            name: 'Cala Pola (Tossa)',
            description: 'Environnement naturel protégé avec fond de roche et de sable, récompense pour qui fait la traversée complète.',
          },
        ],
        boatsTitle: 'Quel bateau choisir selon jusqu\'où vous voulez aller',
        boatsIntro: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou vous partez avec skipper. Nos bateaux à moteur avec permis vous donnent l'autonomie pour enchaîner les criques de Blanes, Lloret et Tossa dans la journée ; lors de l'excursion privée, c'est notre skipper qui mène la route.",
        practicalTitle: 'Informations pratiques',
        practicalBody: "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Avec un bateau avec permis, vous rejoignez Lloret en environ 25 minutes et Tossa en 30-45 minutes. Apportez vos lunettes et tuba, protection solaire et eau. Mouillez toujours sur le sable, jamais sur la posidonie.",
        faqTitle: 'Questions fréquentes',
        faq: [
          {
            q: 'Quel tronçon de la Costa Brava puis-je parcourir en une sortie ?',
            a: "Avec un bateau avec permis ou avec l'excursion privée avec skipper, vous pouvez enchaîner les criques de Blanes, Lloret et Tossa en une journée.",
          },
          {
            q: 'Quelle est la meilleure période pour le snorkeling ?',
            a: 'De juin à septembre la mer est plus chaude et claire ; juillet et août offrent les meilleures conditions, et juin ou septembre, des criques plus tranquilles.',
          },
        ],
        ctaTitle: 'Réservez votre itinéraire snorkeling sur la Costa Brava',
        ctaText: 'Choisissez votre bateau selon jusqu\'où vous voulez aller et découvrez les meilleures criques de la côte en partant de Blanes.',
      },
      families__locationBlanes: {
        seoTitle: "Location de bateau en famille à Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Une journée en bateau en famille depuis Blanes : criques tranquilles, eau peu profonde et bateaux spacieux et stables jusqu'à 7 places. Avec le titulín ou avec skipper lors de l'excursion privée.",
        h1: "Location de bateau en famille à Blanes",
        intro:
          "Une journée en bateau en famille depuis le port de Blanes est l'un des meilleurs plans de la Costa Brava : des criques abritées à quelques minutes, une eau calme où les enfants se baignent en toute tranquillité et des bateaux spacieux et stables. Avec le titulín, vous tenez la barre ; avec un skipper, vous n'avez qu'à profiter.",
        spotsTitle: "Meilleures criques en famille près de Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Crique de sable abritée par les pins, à l'eau calme et peu profonde au bord : la préférée des familles avec de jeunes enfants." },
          { name: "Cala Treumal", description: "Petite crique de sable et de roche entre Blanes et Lloret, protégée du vent, idéale pour mouiller et se baigner sans houle." },
          { name: "Baie de Blanes et Sa Palomera", description: "La grande plage de Blanes près du rocher de Sa Palomera, avec des services à proximité et des eaux ouvertes mais calmes pour une première baignade sans s'éloigner du port." },
        ],
        boatsTitle: "Quel bateau choisir pour partir en famille",
        boatsIntro:
          "Pour les familles, nous recommandons des bateaux spacieux et stables, de 6 ou 7 places. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou vous partez avec skipper lors de l'excursion privée, où personne du groupe n'a besoin de titre.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Nous fournissons des gilets de sauvetage de toutes les tailles, y compris pour enfants. Apportez protection solaire, casquette, eau et de quoi grignoter. Les criques proches de Blanes sont à quelques minutes du port.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Est-il sûr de partir en bateau avec des enfants ?", a: "Oui. Nous fournissons des gilets de sauvetage pour enfants, les criques proches sont calmes et peu profondes, et nous vous expliquons la conduite et la sécurité avant le départ." },
          { q: "Faut-il un permis pour partir en famille depuis Blanes ?", a: "Oui : depuis le 1er octobre 2026, la personne qui pilote doit avoir au moins la Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen. Si personne dans la famille n'a de titre, l'excursion privée avec skipper est la solution : c'est notre skipper qui mène le bateau." },
        ],
        ctaTitle: "Réservez votre journée en bateau en famille à Blanes",
        ctaText: "Choisissez date et bateau, et profitez d'une journée en mer avec les vôtres au départ du port de Blanes.",
      },
      families__locationLloret: {
        seoTitle: "Location de bateau en famille à Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Journée en bateau en famille à Lloret de Mar au départ de Blanes (~25 min avec un bateau avec permis) : plages de sable, criques tranquilles et bateaux spacieux jusqu'à 7 places.",
        h1: "Location de bateau en famille à Lloret de Mar",
        intro:
          "Lloret de Mar associe de vastes plages de sable et des criques abritées, parfaites pour une journée en famille. Au départ de Blanes vous y arrivez en environ 25 minutes de navigation tranquille et parcourez ses plages avec la liberté de mouiller où vous voulez.",
        spotsTitle: "Meilleures plages et criques en famille à Lloret",
        spots: [
          { name: "Santa Cristina", description: "Vaste plage de sable fin aux eaux calmes et avec des services à proximité, l'une des plus confortables de la zone pour venir avec des enfants." },
          { name: "Cala Boadella", description: "Crique de sable et de roche entourée de pins, à l'eau limpide et aux zones abritées idéales pour la baignade en famille." },
          { name: "Platja de Fenals", description: "Plage vaste et protégée, à la pente douce, parfaite pour mouiller à proximité et passer la journée avec les plus petits." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Lloret en famille",
        boatsIntro:
          "Lloret se trouve au-delà des 2 milles, on y accède donc avec l'un de nos bateaux avec permis. Ils sont spacieux et stables (le Pacific Craft 625 admet jusqu'à 7 personnes) et couvrent le trajet depuis Blanes en environ 25 minutes.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Le trajet jusqu'à Lloret prend environ 25 minutes. Nous fournissons des gilets de toutes les tailles ; apportez protection solaire, casquette, eau et de quoi grignoter.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Combien de temps faut-il de Blanes à Lloret en bateau ?", a: "Environ 25 minutes de navigation tranquille en longeant la côte avec un bateau avec permis." },
          { q: "Quelle plage de Lloret est la meilleure avec des enfants ?", a: "Santa Cristina et Fenals, pour leur sable, leurs eaux calmes et leurs services à proximité." },
        ],
        ctaTitle: "Réservez votre journée en bateau en famille à Lloret",
        ctaText: "Choisissez date et bateau avec permis, et profitez des plages de Lloret en famille au départ de Blanes.",
      },
      families__locationTossa: {
        seoTitle: "Location de bateau en famille à Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Journée en bateau en famille à Tossa de Mar depuis Blanes (30-45 min avec un bateau avec permis) : la Platja Gran, des criques abritées et des bateaux spacieux jusqu'à 7 places.",
        h1: "Location de bateau en famille à Tossa de Mar",
        intro:
          "Tossa de Mar offre aux familles une carte postale inoubliable : la Vila Vella médiévale au-dessus de la mer et des criques aux eaux limpides. Depuis Blanes, comptez 30-45 minutes de navigation avec un bateau avec permis, idéal pour une excursion à la journée.",
        spotsTitle: "Meilleures plages et criques en famille à Tossa",
        spots: [
          { name: "Platja Gran de Tossa", description: "La plage principale, de sable et au pied du château ; des eaux calmes et tous les services pour une journée confortable avec les enfants." },
          { name: "La Mar Menuda", description: "Baie abritée à côté de la vieille ville, aux eaux calmes, parfaite pour mouiller et se baigner en famille." },
          { name: "Cala Llevadó", description: "Cadre naturel de pins et d'eau cristalline ; une crique plus tranquille pour qui cherche à s'éloigner de l'agitation." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Tossa en famille",
        boatsIntro:
          "Tossa se trouve à 30-45 minutes de Blanes avec l'un de nos bateaux avec permis, spacieux et jusqu'à 7 places, que vous pilotez avec le titulín ; vous pouvez aussi y aller avec skipper lors de l'excursion privée. Il convient de réserver des durées d'une demi-journée ou plus.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. La navigation jusqu'à Tossa dure 30-45 minutes. Nous fournissons des gilets de toutes les tailles ; apportez protection solaire, casquette, eau et de quoi manger pour la journée.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Peut-on aller à Tossa en famille avec un bateau sans permis ?", a: "Non. Depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín) pour louer ; avec elle, vous rejoignez Tossa en 30-45 minutes depuis Blanes. Sans titre, vous pouvez y aller avec skipper lors de l'excursion privée." },
          { q: "Est-ce un bon plan pour une journée complète ?", a: "Oui : compte tenu de la distance, l'idéal est de réserver une demi-journée ou une journée entière et de combiner la Platja Gran avec une crique voisine." },
        ],
        ctaTitle: "Réservez votre journée en bateau en famille à Tossa",
        ctaText: "Choisissez date et bateau avec permis, et vivez une journée en famille à Tossa de Mar au départ de Blanes.",
      },
      families__locationCostaBrava: {
        seoTitle: "Location de bateau en famille sur la Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Journée en bateau en famille sur la Costa Brava sud depuis Blanes : criques tranquilles et plages de sable de Blanes à Tossa, avec le titulín sur nos bateaux à moteur ou avec skipper lors de l'excursion privée.",
        h1: "Location de bateau en famille sur la Costa Brava",
        intro:
          "La Costa Brava sud, de Blanes à Tossa de Mar, est faite pour en profiter en famille : criques abritées, plages de sable et eau calme. Depuis le port de Blanes vous choisissez entre une sortie courte vers les criques proches ou une journée à explorer la côte.",
        spotsTitle: "Criques et plages familiales incontournables",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "La plus accessible et la plus abritée, à quelques minutes du port : le plan parfait pour débuter avec des enfants." },
          { name: "Santa Cristina (Lloret)", description: "Grande plage de sable avec services et eaux calmes, sur le tronçon central de la côte." },
          { name: "Platja Gran de Tossa", description: "Du sable au pied de la Vila Vella médiévale, la récompense de qui fait la traversée complète avec un bateau avec permis." },
        ],
        boatsTitle: "Quel bateau choisir selon jusqu'où vous voulez aller",
        boatsIntro:
          "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou vous partez avec skipper. Nos bateaux à moteur avec permis, spacieux et jusqu'à 7 places, rejoignent Lloret et Tossa ; l'excursion privée avec skipper accueille jusqu'à 6 personnes.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Avec un bateau avec permis, vous rejoignez Lloret en environ 25 minutes et Tossa en 30-45 minutes. Nous fournissons des gilets de toutes les tailles.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Quel tronçon pouvons-nous parcourir en famille en une journée ?", a: "Avec un bateau avec permis ou avec l'excursion privée avec skipper, les criques de Blanes, Lloret et Tossa en une journée." },
          { q: "Quelle est la meilleure période pour venir avec des enfants ?", a: "De juin à septembre, avec une mer plus chaude et plus calme ; juillet et août offrent les meilleures conditions de baignade." },
        ],
        ctaTitle: "Réservez votre journée en bateau en famille sur la Costa Brava",
        ctaText: "Choisissez votre bateau selon jusqu'où vous voulez aller et profitez de la côte en famille au départ de Blanes.",
      },
      sunset__locationBlanes: {
        seoTitle: "Balade en bateau au coucher du soleil à Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Naviguez en fin d'après-midi depuis Blanes et profitez de la lumière dorée sur la côte, le rocher de Sa Palomera et la baie. Balade tranquille en bateau, avec le titulín ou avec skipper.",
        h1: "Balade en bateau au coucher du soleil à Blanes",
        intro:
          "En fin d'après-midi, quand la lumière devient dorée, la côte de Blanes offre son plus beau visage depuis la mer. Une balade tranquille en bateau au départ du port de Blanes pour voir le rocher de Sa Palomera et les falaises s'embraser sous les derniers rayons.",
        spotsTitle: "Meilleurs coins pour le coucher du soleil près de Blanes",
        spots: [
          { name: "Sa Palomera", description: "Le rocher qui marque le début de la Costa Brava ; avec la lumière basse, sa silhouette et la baie de Blanes se teintent de tons chauds." },
          { name: "Falaises de Marimurtra", description: "Les parois rocheuses sous le Jardin Botanique, particulièrement photogéniques quand le soleil effleure la côte." },
          { name: "Baie de Blanes", description: "Eaux calmes face au village, parfaites pour mouiller, trinquer et voir s'allumer les lumières du port." },
        ],
        boatsTitle: "Quel bateau choisir pour le coucher du soleil",
        boatsIntro:
          "Pour le coucher du soleil, nous recommandons une sortie courte et détendue près de Blanes. Depuis le 1er octobre 2026, vous louez l'un de nos bateaux à moteur avec la Licencia de Navegación (s'obtient en 1 jour, sans examen), ou vous partez avec skipper lors de l'excursion privée.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, avec des départs jusqu'à 20h00 depuis le port de Blanes ; la fin d'après-midi est le créneau qui offre la plus belle lumière. Sur la Costa Brava le soleil se couche derrière la côte, vous profiterez donc de la lumière dorée et des falaises illuminées plus que du coucher sur l'eau. Apportez une veste légère : il rafraîchit en soirée.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "À quelle heure a lieu le départ au coucher du soleil ?", a: "Nous opérons jusqu'à 20h00 ; la fin d'après-midi est le créneau qui offre la lumière dorée. Nous vous recommandons de réserver 1 ou 2 heures en fin de journée." },
          { q: "Ai-je besoin d'un permis ?", a: "Oui : depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen. Sans titre, vous pouvez partir avec skipper lors de l'excursion privée." },
        ],
        ctaTitle: "Réservez votre balade au coucher du soleil à Blanes",
        ctaText: "Choisissez date et bateau, et profitez de l'heure dorée en mer au départ du port de Blanes.",
      },
      sunset__locationLloret: {
        seoTitle: "Balade en bateau au coucher du soleil à Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Coucher de soleil en bateau à Lloret de Mar au départ de Blanes (~25 min avec un bateau avec permis) : lumière dorée sur les falaises de Cala Banys et le château de Lloret.",
        h1: "Balade en bateau au coucher du soleil à Lloret de Mar",
        intro:
          "La côte de Lloret de Mar, avec ses falaises et son château au-dessus de la mer, devient spectaculaire en fin d'après-midi. Au départ de Blanes en environ 25 minutes avec un bateau avec permis vous arrivez à temps pour la plus belle lumière du jour.",
        spotsTitle: "Meilleurs coins pour le coucher du soleil à Lloret",
        spots: [
          { name: "Cala Banys", description: "Falaises sombres et recoins rocheux qui, avec la lumière basse, offrent l'une des images les plus saisissantes de la zone." },
          { name: "Castell d'en Plaja", description: "Le château emblématique au-dessus de la plage de Lloret, magnifique vu depuis la mer lorsqu'il s'illumine en fin d'après-midi." },
          { name: "Santa Cristina", description: "Crique vaste et abritée, idéale pour mouiller en toute tranquillité et voir la lumière dorée baigner les pins." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Lloret au coucher du soleil",
        boatsIntro:
          "Lloret se trouve au-delà des 2 milles, la balade se fait donc avec l'un de nos bateaux avec permis, confortables et dotés d'un bon solarium. Ils couvrent le trajet depuis Blanes en environ 25 minutes.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, avec des départs jusqu'à 20h00 depuis le port de Blanes. Sur la Costa Brava le soleil se couche derrière la côte : vous profiterez de la lumière dorée sur les falaises et le château plus que du coucher sur la mer. Apportez une veste légère pour le retour.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Combien de temps faut-il de Blanes à Lloret au coucher du soleil ?", a: "Environ 25 minutes avec un bateau avec permis ; mieux vaut partir avec de la marge pour profiter de la plus belle lumière." },
          { q: "Voit-on le coucher de soleil sur la mer ?", a: "Sur cette côte le soleil se couche derrière la terre, pas sur l'eau ; ce qui est beau c'est la lumière dorée et les falaises et le château illuminés." },
        ],
        ctaTitle: "Réservez votre balade au coucher du soleil à Lloret",
        ctaText: "Choisissez date et bateau avec permis, et vivez l'heure dorée sur la côte de Lloret au départ de Blanes.",
      },
      sunset__locationTossa: {
        seoTitle: "Balade en bateau au coucher du soleil à Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Coucher de soleil en bateau à Tossa de Mar depuis Blanes (30-45 min avec un bateau avec permis) : la Vila Vella médiévale illuminée et la lumière dorée sur les criques.",
        h1: "Balade en bateau au coucher du soleil à Tossa de Mar",
        intro:
          "Peu d'images de la Costa Brava égalent la Vila Vella de Tossa de Mar illuminée en fin d'après-midi, vue depuis la mer. Depuis Blanes, comptez 30-45 minutes de navigation avec un bateau avec permis jusqu'à ce décor unique.",
        spotsTitle: "Meilleurs coins pour le coucher du soleil à Tossa",
        spots: [
          { name: "Vila Vella", description: "Les remparts médiévaux au-dessus de la mer, qui s'embrasent de tons chauds en fin d'après-midi : l'image la plus emblématique de Tossa." },
          { name: "La Mar Menuda", description: "Baie abritée à côté de la vieille ville, parfaite pour mouiller et contempler la côte avec la lumière basse." },
          { name: "Cala Giverola", description: "Crique profonde entre les montagnes, aux eaux calmes, idéale pour un mouillage serein avant le retour." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Tossa au coucher du soleil",
        boatsIntro:
          "Pour la balade jusqu'à Tossa, nous utilisons nos bateaux avec permis, confortables et dotés d'un bon solarium, que vous pilotez avec le titulín ; vous pouvez aussi y aller avec skipper lors de l'excursion privée. Le trajet depuis Blanes est de 30-45 minutes.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, avec des départs jusqu'à 20h00 depuis le port de Blanes. Compte tenu de la distance (30-45 min), planifiez le départ pour profiter de la dernière lumière et rentrer tranquillement. Sur cette côte le soleil se couche derrière la terre : le spectaculaire, c'est la Vila Vella illuminée. Apportez une veste légère.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "A-t-on le temps d'aller à Tossa et d'en revenir au coucher du soleil ?", a: "Oui, en le planifiant : il faut 30-45 minutes par trajet, mieux vaut donc réserver plusieurs heures et partir avec de la marge." },
          { q: "Qu'est-ce qui rend le coucher du soleil spécial à Tossa ?", a: "La Vila Vella médiévale au-dessus de la mer, qui s'illumine en fin d'après-midi et se voit de façon unique depuis le bateau." },
        ],
        ctaTitle: "Réservez votre balade au coucher du soleil à Tossa",
        ctaText: "Choisissez date et bateau avec permis, et contemplez la Vila Vella illuminée depuis la mer au départ de Blanes.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Balade en bateau au coucher du soleil sur la Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Coucher de soleil en bateau sur la Costa Brava sud depuis Blanes : lumière dorée sur les falaises, les criques et la Vila Vella de Tossa. Avec le titulín sur nos bateaux à moteur ou avec skipper lors de l'excursion privée.",
        h1: "Balade en bateau au coucher du soleil sur la Costa Brava",
        intro:
          "La Costa Brava sud, de Blanes à Tossa, offre en fin d'après-midi une succession de falaises, de criques et de villages qui s'embrasent de lumière dorée. Depuis le port de Blanes vous choisissez entre une balade courte à proximité ou une sortie plus longue le long de la côte.",
        spotsTitle: "Meilleurs coins de la côte au coucher du soleil",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "Le rocher qui ouvre la Costa Brava, à quelques minutes du port : le plan le plus simple pour l'heure dorée." },
          { name: "Cala Banys (Lloret)", description: "Falaises spectaculaires qui ressortent avec la lumière basse, sur le tronçon central de la côte." },
          { name: "Vila Vella (Tossa)", description: "Les remparts médiévaux illuminés au-dessus de la mer, la récompense de la traversée complète avec un bateau avec permis." },
        ],
        boatsTitle: "Quel bateau choisir selon jusqu'où vous voulez aller",
        boatsIntro:
          "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou vous partez avec skipper. Avec nos bateaux à moteur avec permis, vous parcourez le tronçon jusqu'à Lloret et Tossa ; lors de l'excursion privée, c'est notre skipper qui mène la balade.",
        practicalTitle: "Informations pratiques",
        practicalBody:
          "Saison d'avril à octobre, avec des départs jusqu'à 20h00 depuis le port de Blanes. Sur cette côte le soleil se couche derrière la terre : vous profiterez de la lumière dorée et des villages et falaises illuminés. Avec un bateau avec permis, vous rejoignez Lloret ou Tossa. Apportez une veste légère.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Où voit-on le plus beau coucher de soleil depuis le bateau ?", a: "Près de Blanes, Sa Palomera ; sur le tronçon complet, la Vila Vella de Tossa illuminée est le plus spectaculaire." },
          { q: "Ai-je besoin d'un bateau avec permis ?", a: "Oui : depuis le 1er octobre 2026, tous nos bateaux de location se pilotent avec au moins la Licencia de Navegación (titulín). Si vous n'avez pas de titre, partez avec skipper lors de l'excursion privée." },
        ],
        ctaTitle: "Réservez votre balade au coucher du soleil sur la Costa Brava",
        ctaText: "Choisissez votre bateau selon jusqu'où vous voulez aller et poursuivez l'heure dorée au départ de Blanes.",
      },
      fishing__locationBlanes: {
        seoTitle: "Location de bateau pour pêcher à Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Partez pêcher en bateau depuis Blanes avec nos embarcations avec permis. Eaux et fonds rocheux face à la côte. Il vous faut une licence de pêche récréative ; nous vous informons.",
        h1: "Location de bateau pour pêcher à Blanes",
        intro:
          "Partir pêcher en bateau depuis le port de Blanes est une excellente façon de profiter de la mer de la Costa Brava. Nous vous louons une embarcation avec permis pour vous approcher des eaux et des fonds proches de la côte pour une journée de pêche récréative.",
        spotsTitle: "Zones de pêche près de Blanes",
        spots: [
          { name: "Eaux face à Sa Palomera", description: "Les alentours du rocher, aux fonds rocheux où la pêche de roche est courante, à courte distance du port." },
          { name: "Fonds rocheux de la côte de Blanes", description: "Tronçons de roche et de sable face au littoral, accessibles pour une sortie tranquille d'une demi-journée." },
          { name: "Zone extérieure de la baie", description: "Eaux un peu plus profondes pour qui cherche à tenter sa chance hors de l'abri de la baie, toujours dans le respect de la réglementation." },
        ],
        boatsTitle: "Quel bateau choisir pour pêcher",
        boatsIntro:
          "Pour pêcher, nous utilisons nos bateaux avec permis, que vous pilotez avec le titulín : ils ont l'autonomie et la portée pour vous déplacer entre les zones de pêche et passer la journée confortablement.",
        practicalTitle: "Informations pratiques et réglementation",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Pour pêcher il vous faut la licence de pêche récréative de Catalogne, qui relève de la responsabilité du client. Respectez les tailles minimales, les espèces protégées et les zones réglementées. Le matériel de pêche n'est pas inclus.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Ai-je besoin d'une licence pour pêcher depuis le bateau ?", a: "Oui. La pêche récréative en Catalogne requiert une licence, que le client se procure et fournit. La location du bateau ne l'inclut pas." },
          { q: "Le bateau est-il équipé de matériel de pêche ?", a: "Non, le matériel de pêche n'est pas inclus ; nous vous louons l'embarcation avec permis pour votre sortie." },
        ],
        ctaTitle: "Réservez votre sortie de pêche à Blanes",
        ctaText: "Choisissez date et bateau avec permis, et préparez votre journée de pêche récréative au départ du port de Blanes.",
      },
      fishing__locationLloret: {
        seoTitle: "Location de bateau pour pêcher à Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Pêche récréative en bateau à Lloret de Mar depuis Blanes (~25 min avec un bateau avec permis). Fonds rocheux face à la côte. Licence de pêche à la charge du client.",
        h1: "Location de bateau pour pêcher à Lloret de Mar",
        intro:
          "La côte de Lloret de Mar, faite de falaises et de fonds rocheux, offre de bonnes zones pour la pêche récréative. Au départ de Blanes avec un bateau avec permis vous arrivez en environ 25 minutes et disposez de l'autonomie pour vous déplacer entre les points.",
        spotsTitle: "Zones de pêche près de Lloret",
        spots: [
          { name: "Fonds de Cala Banys", description: "Tronçon de falaises et de roche où la pêche de roche est courante, face à la côte de Lloret." },
          { name: "Eaux de Fenals", description: "Zone un peu plus ouverte près de la pointe de Fenals, pour essayer différentes techniques en une journée." },
          { name: "Littoral entre Lloret et Tossa", description: "Côte rocheuse et peu urbanisée aux fonds intéressants, toujours dans le respect des zones réglementées." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Lloret pour pêcher",
        boatsIntro:
          "Lloret se trouve au-delà des 2 milles, on y accède donc avec l'un de nos bateaux avec permis, dotés de l'autonomie pour vous déplacer entre les zones de pêche. Le trajet depuis Blanes est d'environ 25 minutes.",
        practicalTitle: "Informations pratiques et réglementation",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Il vous faut la licence de pêche récréative de Catalogne (à la charge du client). Respectez tailles minimales, espèces protégées et zones réglementées. Le matériel de pêche n'est pas inclus.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Combien de temps faut-il de Blanes à Lloret en bateau ?", a: "Environ 25 minutes avec un bateau avec permis, ceux que nous utilisons pour les sorties de pêche." },
          { q: "Faut-il une licence de pêche ?", a: "Oui, la licence de pêche récréative de Catalogne est fournie par le client ; la location du bateau ne l'inclut pas." },
        ],
        ctaTitle: "Réservez votre sortie de pêche à Lloret",
        ctaText: "Choisissez date et bateau avec permis, et préparez votre journée de pêche face à Lloret au départ de Blanes.",
      },
      fishing__locationTossa: {
        seoTitle: "Location de bateau pour pêcher à Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Pêche récréative en bateau près de Tossa de Mar depuis Blanes (30-45 min avec un bateau avec permis). Attention : une partie du littoral est une réserve protégée où la pêche est restreinte.",
        h1: "Location de bateau pour pêcher à Tossa de Mar",
        intro:
          "Les eaux de Tossa de Mar sont célèbres pour leur richesse, en grande partie grâce à leur protection. Depuis Blanes, comptez 30-45 minutes avec un bateau avec permis, mais il faut bien garder à l'esprit qu'une partie de ce littoral est une zone protégée où la pêche est restreinte.",
        spotsTitle: "Zones de pêche et aires protégées à Tossa",
        spots: [
          { name: "Eaux extérieures à la réserve", description: "La pêche récréative n'est possible qu'en dehors des zones protégées ; renseignez-vous sur les limites en vigueur avant de mouiller vos lignes." },
          { name: "Littoral entre Lloret et Tossa", description: "Tronçons de roche hors de l'aire protégée où la pêche de roche est autorisée avec licence." },
          { name: "Réserve marine de Tossa (protégée)", description: "Une frange de son littoral est protégée et la pêche y est restreinte ou interdite : respectez-la toujours." },
        ],
        boatsTitle: "Quel bateau choisir pour rejoindre Tossa",
        boatsIntro:
          "Le voyage jusqu'à Tossa se fait avec l'un de nos bateaux avec permis, dotés de l'autonomie pour la journée. Le trajet depuis Blanes est de 30-45 minutes.",
        practicalTitle: "Informations pratiques et réglementation",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Une partie du littoral de Tossa est une zone protégée où la pêche est restreinte : respectez ses limites. Il vous faut la licence de pêche récréative de Catalogne (à la charge du client) et vous devez respecter tailles et espèces. Le matériel de pêche n'est pas inclus.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Peut-on pêcher à Tossa de Mar ?", a: "Uniquement en dehors des zones protégées et avec une licence de pêche récréative. Une partie du littoral est une réserve où la pêche est restreinte ou interdite." },
          { q: "Y accède-t-on avec un bateau sans permis ?", a: "Non. Depuis le 1er octobre 2026, il faut au moins la Licencia de Navegación (titulín) pour louer ; avec elle, vous y arrivez en 30-45 minutes depuis Blanes." },
        ],
        ctaTitle: "Réservez votre sortie de pêche près de Tossa",
        ctaText: "Choisissez date et bateau avec permis, respectez les zones protégées et préparez votre journée de pêche au départ de Blanes.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Location de bateau pour pêcher sur la Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Pêche récréative en bateau sur la Costa Brava sud depuis Blanes. Bateaux avec permis pour vous déplacer entre les zones. Licence de pêche à la charge du client ; respectez les aires protégées.",
        h1: "Location de bateau pour pêcher sur la Costa Brava",
        intro:
          "La Costa Brava sud, de Blanes à Tossa, alterne fonds rocheux, pointes et eaux ouvertes qui en font une bonne destination de pêche récréative. Depuis le port de Blanes nous vous louons un bateau avec permis pour vous déplacer entre les différentes zones.",
        spotsTitle: "Zones de pêche sur la Costa Brava sud",
        spots: [
          { name: "Eaux face à Blanes", description: "Fonds rocheux près du port, le point de départ le plus simple pour une sortie d'une demi-journée." },
          { name: "Littoral de Lloret", description: "Falaises et roche autour de Cala Banys et de Fenals, avec de bonnes zones de pêche de roche." },
          { name: "Côte de Tossa (avec réserve protégée)", description: "Eaux riches, mais avec une frange protégée où la pêche est restreinte : ne pêchez qu'en dehors de celle-ci." },
        ],
        boatsTitle: "Quel bateau choisir pour pêcher le long de la côte",
        boatsIntro:
          "Pour la pêche, nous utilisons des bateaux avec permis, dotés de l'autonomie nécessaire pour parcourir la côte entre les zones. La Licencia de Navegación (titulín), que l'on obtient en 1 jour sans examen, suffit.",
        practicalTitle: "Informations pratiques et réglementation",
        practicalBody:
          "Saison d'avril à octobre, départs de 09h00 à 20h00 depuis le port de Blanes. Il vous faut la licence de pêche récréative de Catalogne (à la charge du client). Respectez les tailles minimales, les espèces protégées et, tout particulièrement, les zones réglementées comme la réserve de Tossa. Le matériel de pêche n'est pas inclus.",
        faqTitle: "Questions fréquentes",
        faq: [
          { q: "Que me faut-il pour pêcher depuis le bateau ?", a: "La licence de pêche récréative de Catalogne, fournie par le client, et le respect de la réglementation sur les tailles, les espèces et les zones protégées." },
          { q: "Où peut-on pêcher sur la Costa Brava sud ?", a: "Sur les fonds rocheux face à Blanes et Lloret, toujours en dehors des aires protégées comme une partie du littoral de Tossa." },
        ],
        ctaTitle: "Réservez votre sortie de pêche sur la Costa Brava",
        ctaText: "Choisissez votre bateau avec permis, respectez la réglementation et les zones protégées, et préparez votre journée de pêche au départ de Blanes.",
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Glossaire Nautique, Location Bateaux Costa Brava | Costa Brava Rent a Boat',
      description: 'Glossaire des termes nautiques essentiels : LNB, PER, PNB, nœuds, milles nautiques, longueur, mouiller, criques et parties du bateau. Dictionnaire pratique pour louer un bateau à Blanes.',
      keywords: 'glossaire nautique, qu\'est-ce que LNB, qu\'est-ce que PER, qu\'est-ce que PNB, milles nautiques, nœuds, longueur, mouiller, glossaire bateaux',
    },
    breadcrumbName: 'Glossaire Nautique',
    h1: 'Glossaire Nautique',
    intro: '{count} termes essentiels pour louer un bateau sur la Costa Brava. Permis, unités de mesure, parties du bateau et vocabulaire marin.',
    filterAll: 'Tous',
    ctaTitle: 'Prêt à louer votre bateau ?',
    ctaDesc: "Maintenant que vous maîtrisez la terminologie, choisissez votre bateau pour explorer la Costa Brava : avec le titulín ou avec skipper.",
    ctaFleet: 'Voir la flotte',
    ctaFaq: 'Questions fréquentes',
    schemaName: 'Glossaire nautique, Location de bateaux Costa Brava',
    schemaDescription: 'Définitions des termes nautiques essentiels pour louer un bateau sur la Costa Brava : permis, unités de mesure, parties du bateau et terminologie marine.',
    categories: {
      titulacion: 'Permis',
      unidad: 'Unités de mesure',
      accion: 'Actions',
      parte: 'Parties du bateau et côte',
      equipamiento: 'Équipement',
      seguridad: 'Sécurité à bord',
      meteo: 'Météorologie et mer',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Permis nautique espagnol minimum reconnu par le RD 875/2014. Permet de piloter des embarcations jusqu\'à 6 mètres de longueur, avec un moteur adapté à la coque et jusqu\'à 2 milles nautiques de la côte, en journée. C\'est le permis minimum requis pour les bateaux avec licence de notre flotte (Mingolla Brava 19, Trimarchi 57S et Pacific Craft 625). Sans examen : l’école nautique agréée certifie la formation et délivre le titre sous sa propre responsabilité.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Permis nautique espagnol supérieur au LN. Permet de piloter des embarcations jusqu\'à 8 mètres de longueur et jusqu\'à 5 milles de la côte. Recommandé pour ceux qui souhaitent plus de flexibilité de zone. Valable à vie après avoir réussi l\'examen théorique + formation pratique.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Permis nautique espagnol supérieur au LNB. Permet de piloter des embarcations jusqu\'à 15 mètres de longueur et jusqu\'à 12 milles de la côte. Nécessite un examen théorique + pratique de navigation + radiocommunications.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Ancien permis nautique remplacé en 2014 par le LNB. Permet de piloter des embarcations jusqu\'à 8 mètres jusqu\'à 5 milles. Ceux qui le possèdent restent valides sans nécessité de passer au LNB.',
        category: 'titulacion',
      },
      {
        term: 'Milla náutica',
        definition: 'Unité de distance maritime internationale équivalente à 1 852 mètres (1,852 km). Les embarcations sans licence en Espagne peuvent naviguer jusqu\'à un maximum de 2 milles nautiques de la côte (3,7 km).',
        category: 'unidad',
      },
      {
        term: 'Nudo',
        definition: 'Unité de vitesse maritime équivalente à 1 mille nautique par heure (1,852 km/h). Les embarcations sans licence sont limitées à 5 nœuds (9,3 km/h). Les bateaux avec licence peuvent atteindre une vitesse bien plus élevée.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Longueur totale du bateau, mesurée de la proue à la poupe. Unité : mètres. En Espagne, la longueur détermine le permis nautique minimum : jusqu\'à 5 m peut ne pas nécessiter de permis, jusqu\'à 8 m nécessite le LNB, jusqu\'à 15 m nécessite le PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Largeur maximale du bateau, mesurée d\'un bord à l\'autre à son point le plus large. Unité : mètres. Avec la longueur, elle définit la stabilité et l\'espace disponible à bord.',
        category: 'unidad',
      },
      {
        term: 'CV (caballos de vapor)',
        definition: 'Unité de puissance du moteur marin. Les bateaux sans licence en Espagne sont limités à 15 CV. Les bateaux avec licence ont généralement 40-150 CV, permettant une navigation plus rapide et une plus grande portée.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'Action d\'arrêter le bateau en jetant l\'ancre sur le fond marin pour le maintenir immobile dans une crique ou zone sans amarrage. Il faut choisir un fond sablonneux (non rocheux), laisser filer suffisamment de ligne (3-4 fois la profondeur) et vérifier que l\'ancre accroche.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Petite anse abritée sur la côte, généralement entourée de falaises ou de végétation. Sur la Costa Brava, il existe des dizaines de criques accessibles uniquement par mer, avec des eaux cristallines et des fonds rocheux idéaux pour le snorkeling.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Installation portuaire destinée aux embarcations de plaisance avec postes d\'amarrage, services de carburant, eau, électricité et cale de mise à sec. Le port de Blanes (Gérone) est le port de plaisance de référence sur la Costa Brava Sud.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Partie avant du bateau, opposée à la poupe. Sur les bateaux de plaisance, elle accueille généralement le bain de soleil principal et le feu de navigation blanc.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Partie arrière du bateau, opposée à la proue. Elle abrite le moteur hors-bord, l\'échelle de bain et généralement la zone avec table centrale.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Côté droit du bateau en regardant de la poupe vers la proue. Identifié par le feu de navigation vert. Règle d\'or : « Estribor = derecho » (tous deux commencent par E).',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Côté gauche du bateau en regardant de la poupe vers la proue. Identifié par le feu de navigation rouge.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Taud déployable qui couvre le cockpit du bateau en fournissant de l'ombre. Essentiel pour naviguer avec des enfants ou en été.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Zone rembourrée du bateau destinée à s\'allonger au soleil, généralement à la proue ou à la poupe. Les bateaux premium ont un double bain de soleil (proue et poupe).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Zone centrale du bateau où se trouvent les sièges, le poste de pilotage et la table. C\'est l\'espace opérationnel du bateau pendant la navigation.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Permis nautique espagnol supérieur au PER. Permet de piloter des embarcations jusqu\'à 24 mètres de longueur et jusqu\'à 150 milles de la côte. Complète le PER avec navigation, météorologie et anglais technique. Pas nécessaire pour les bateaux de notre flotte, mais c\'est la référence pour la navigation hauturière.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Profondeur nécessaire à un bateau pour flotter sans toucher le fond, mesurée de la ligne de flottaison au point le plus bas de la quille ou de l\'hélice. Unité : mètres. Les embarcations de plaisance légères ont un faible tirant d\'eau, ce qui permet de s\'approcher des criques peu profondes.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Direction vers laquelle navigue le bateau, mesurée en degrés (0° à 360°) par rapport au nord : 0°/360° nord, 90° est, 180° sud, 270° ouest. Maintenir un cap constant est la base de la navigation entre Blanes et les criques de la Costa Brava.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'Distance parcourue ou navigation effectuée en une journée. En navigation de plaisance côtière, utilisé familièrement pour désigner la sortie ou la journée en mer complète.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Ancienne unité de profondeur équivalente à 1,8288 mètres (6 pieds). Apparaît encore sur certaines cartes marines et parmi les marins pour parler du fond ou de la longueur de ligne filée au mouillage.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Manœuvre consistant à approcher et amarrer le bateau à un quai, ponton ou embarcadère. Nécessite de contrôler la vitesse, anticiper le vent et le courant et protéger la coque avec des pare-battages.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'Larguer les amarres qui maintiennent le bateau au poste d\'amarrage pour commencer la navigation ; le contraire d\'amarrer. Familièrement, « larguer les amarres » équivaut à appareiller.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'Changer le cap du bateau en tournant la proue vers un côté. Décrit également le virage complet pour inverser le sens de la marche.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Affronter le mauvais temps ou la mer grosse en maintenant le bateau avec la proue ou la hanche au vent et à faible vitesse, pour minimiser le roulis et les coups de mer.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Ordres de machine. « Dar avante » est propulser le bateau vers l\'avant ; « dar atrás » (ou culer) est le propulser vers l\'arrière. Essentiels dans les manœuvres de port et au mouillage.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'Orienter la proue du bateau vers un point précis : la houle, le vent ou le cap désiré. Mettre la proue à la mer est la technique de base pour naviguer en sécurité quand il y a des vagues.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Pièce longitudinale à la base de la coque qui donne stabilité et rigidité au bateau et réduit la dérive latérale. Sur les embarcations légères à moteur, elle est peu prononcée.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Corps ou structure flottante du bateau, qui le maintient à flot et supporte les autres éléments. Le plus courant en plaisance est la fibre de verre ; il y en a aussi en aluminium ou en bois.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Pièce mobile située sous la poupe qui, en tournant, dévie le flux d\'eau et fait changer le bateau de cap. Il est gouverné avec la roue ou la barre du poste de pilotage.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Pièce rotative à pales qui, actionnée par le moteur, propulse le bateau en déplaçant l\'eau. Sur les moteurs hors-bord, elle est intégrée dans l\'embase du moteur.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Zone du flanc du bateau proche de la proue, entre celle-ci et le travers. On parle d\'amure bâbord ou tribord ; « mer d\'amure » est la houle qui arrive par cette zone.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Zone du flanc du bateau proche de la poupe, entre le travers et la poupe. On parle de hanche bâbord ou tribord.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Ligne où la surface de l\'eau touche la coque avec le bateau à flot et à sa charge normale. Sépare les œuvres vives (immergées) des œuvres mortes (émergées).',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Pièce métallique jetée sur le fond marin, reliée au bateau par chaîne ou amarre, pour mouiller et maintenir la position. Le grappin est un type d\'ancre légère à plusieurs becs courant sur les petites embarcations.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Nom marin de toute corde à bord : on ne dit jamais « corde ». Les amarres servent à amarrer, mouiller, remorquer ou fixer des éléments du bateau.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Éléments cylindriques ou sphériques, normalement gonflables, suspendus au flanc pour protéger la coque des chocs contre le quai ou d\'autres embarcations lors de l\'accostage.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'Pièce métallique en forme de T fixée sur le pont où l\'on amarre les cordages. Permet de sécuriser et larguer l\'amarre rapidement.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Instrument qui mesure la profondeur de l\'eau sous la coque en émettant des ultrasons et en mesurant l\'écho du fond. Indispensable pour mouiller en sécurité et éviter l\'échouage.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'Le GPS donne la position du bateau par satellite ; le traceur la représente sur une carte marine électronique avec profondeurs, balises et dangers. La carte marine est la carte officielle de la mer.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Équipement individuel de flottabilité obligatoire à bord, un par personne. Maintient à flot quiconque tombe à l\'eau. Son port est obligatoire en situation de risque et fortement recommandé pour les mineurs et les non-nageurs.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Bouée circulaire lancée à une personne tombée à l\'eau pour qu\'elle s\'y accroche pendant qu\'on la récupère. Elle porte généralement une ligne de vie (cordage) et, dans certains cas, une lumière de localisation.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Urgence dans laquelle une personne tombe à la mer. La manœuvre consiste à signaler l\'accidenté, ne pas le perdre de vue, lancer une bouée et revenir proue au vent avec précaution pour le récupérer sous le vent.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Matériel de sécurité pyrotechnique (fusées à main, fusées à parachute, signaux fumigènes) pour demander de l\'aide et être localisé en cas d\'urgence en mer.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'Radio très haute fréquence pour les communications maritimes. Le canal 16 est la fréquence internationale de détresse, d\'urgence et d\'appel, surveillée par les Secours maritimes.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Ensemble de matériel sanitaire, obligatoire selon la zone de navigation, pour traiter les mal de mer, coupures, coups de soleil et petites urgences pendant la sortie.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Vent fort, froid et sec du nord caractéristique du golfe du Lion et du nord de la Costa Brava. Peut se lever rapidement et compliquer la navigation ; il convient de consulter les prévisions avant de partir de Blanes.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Vent de sud-ouest typique des après-midi d\'été sur la Costa Brava, associé à la brise marine. Généralement modéré et rafraîchissant, bien qu\'il puisse rider la mer l\'après-midi.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'Vent du sud (midi) sur la côte catalane. Chaud et humide, il annonce généralement un changement de temps et une augmentation de la houle.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Houle formée par un vent lointain ou déjà passé qui arrive sur la côte sous forme de vagues longues et régulières, même sans vent local. Peut rendre le mouillage inconfortable dans les criques exposées.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'États de la mer selon la hauteur des vagues : « mer ridée » ce sont de très petites vagues (jusqu\'à 0,5 m) et « mer agitée » des vagues de 0,5 à 1,25 m. Ce sont des termes du bulletin météorologique maritime.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Signalisation de plage : drapeau vert (baignade autorisée), jaune (prudence, baignade avec restrictions) et rouge (baignade interdite). Renseignent aussi sur l\'état de la mer pour sortir en bateau.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Prévision spécifique pour la mer (vent, état de la mer, visibilité et phénomènes) émise par l\'AEMET par zones. La consulter avant chaque sortie est la première règle de sécurité.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Jet ski',
    requestCta: 'Réserver',
    fromLabel: 'à partir de',
    modal: {
      title: 'Demandez votre jet ski',
      subtitle: 'Choisissez le créneau et nous vous confirmons la disponibilité.',
      slot: 'Créneau',
      date: 'Date souhaitée',
      datePlaceholder: 'Quel jour souhaitez-vous ?',
      people: 'Personnes',
      name: 'Nom',
      namePlaceholder: 'Votre nom et prénom',
      firstName: 'Prénom',
      firstNamePlaceholder: 'Prénom',
      lastName: 'Nom',
      lastNamePlaceholder: 'Nom',
      phone: 'Téléphone / WhatsApp',
      email: 'Email',
      emailHint: 'Facultatif',
      submit: 'Envoyer la demande',
      submitting: 'Envoi en cours...',
      reassurance: 'Sans engagement · nous vous confirmons par WhatsApp ou email',
      whatsappDirect: 'Je préfère écrire sur WhatsApp',
      successTitle: 'Appuyez sur envoyer dans WhatsApp !',
      successText: 'Nous avons ouvert WhatsApp avec votre demande. Appuyez sur Envoyer et nous confirmons la disponibilité rapidement.',
      errorText: 'Nous n\'avons pas pu envoyer votre demande. Réessayez ou écrivez-nous par WhatsApp.',
      requiredError: 'Veuillez remplir votre nom et téléphone.',
    },
  },
  jetskiHub: {
    "seoTitle": "Location de jet-skis à Blanes (Costa Brava) | Sans permis",
    "navLabel": "Jet-skis",
    "hero": {
      "title": "Location de jet-skis à Blanes",
      "subtitle": "Pilotez un jet-ski sans permis sur la Costa Brava : circuit balisé au large de Blanes ou excursion guidée à Tossa de Mar. Gilet et carburant inclus.",
      "cta": "Voir les expériences",
    },
    "intro": "Deux façons de profiter du jet-ski sans permis depuis le port de Blanes. Choisissez le circuit pour un premier contact ou l'excursion guidée, avec un moniteur, pour parcourir la côte jusqu'à Tossa de Mar.",
    "productsTitle": "Nos expériences en jet-ski",
    "faqTitle": "Questions fréquentes",
    "pricesTitle": "Prix de location de jet-ski à Blanes",
    "guide": [
      {
        "title": "Circuit ou excursion ? Comment choisir",
        "text": "Si vous n'avez jamais piloté de jet-ski ou si vous avez peu de temps, commencez par le circuit : dès 15 minutes, dans une zone balisée face à Blanes et à votre rythme. Si vous vous sentez à l'aise et voulez découvrir la côte, l'excursion avec moniteur vous emmène le long des criques de Blanes et de Lloret de Mar en direction de Tossa de Mar, en 1 ou 2 heures."
      },
      {
        "title": "Jet-ski sans permis sur la Costa Brava",
        "text": "Pour piloter un jet-ski seul en Espagne, il faut un titre nautique. Sans permis, il existe deux façons d'en faire, et ce sont les deux que nous proposons : sur un circuit balisé ou lors d'une excursion guidée par un moniteur diplômé. Il suffit d'avoir 18 ans pour piloter et d'apporter votre carte d'identité ou votre passeport."
      },
      {
        "title": "Si vous logez à Lloret, Malgrat, Santa Susanna ou Tossa",
        "text": "Blanes se trouve à quelques minutes en voiture de Lloret de Mar, Malgrat de Mar et Santa Susanna, et dispose d'une gare sur la ligne R1 de Rodalies. Réservez ici et nous vous envoyons par WhatsApp le point de rendez-vous exact."
      },
      {
        "title": "Et l'eFoil ?",
        "text": "Envie de quelque chose de différent ? Essayez l'eFoil : une planche électrique qui s'élève au-dessus de l'eau grâce à une aile immergée. Cours avec moniteur dès 30 minutes, sans permis et sans expérience préalable."
      },
      {
        "title": "Saison et réservations",
        "text": "Les jet-skis sortent du printemps à l'automne, lorsque l'état de la mer le permet. En juillet et en août, les créneaux se remplissent vite : envoyez votre demande quelques jours à l'avance et nous vous confirmons la disponibilité par WhatsApp, sans engagement."
      }
    ],
    "faq": [
      {
        "q": "Ai-je besoin d'un permis pour le jet-ski ?",
        "a": "Non. Aucune de nos expériences ne nécessite de permis : sur le circuit, vous pilotez dans une zone balisée et, lors de l'excursion, un moniteur diplômé vous accompagne."
      },
      {
        "q": "Combien de personnes par jet-ski ?",
        "a": "Entre 1 et 2 personnes par jet-ski, selon l'expérience que vous choisissez."
      },
      {
        "q": "D'où partent-ils ?",
        "a": "Du port de Blanes (Gérone), au même ponton que nos bateaux."
      },
      {
        "q": "Quel âge faut-il avoir ?",
        "a": "18 ans pour piloter. Les passagers peuvent monter dès 14 ans ; s'ils sont mineurs, avec l'autorisation de leur père, de leur mère ou de leur tuteur légal."
      },
      {
        "q": "Quels documents dois-je apporter ?",
        "a": "La carte d'identité ou le passeport est obligatoire le jour de l'activité. Aucun permis ni expérience préalable n'est nécessaire."
      },
      {
        "q": "Que dois-je apporter ?",
        "a": "Maillot de bain, serviette et crème solaire. Aux mois plus frais, un haut thermique ou une combinaison. Le gilet de sauvetage est fourni."
      },
      {
        "q": "Et s'il fait mauvais temps ?",
        "a": "Si l'état de la mer ne permet pas de sortir, nous cherchons une autre date sans aucun frais."
      },
      {
        "q": "Comment réserver ?",
        "a": "Choisissez l'expérience et le créneau, indiquez la date et envoyez la demande. Nous vous confirmons la disponibilité par WhatsApp ; d'ici là, aucun engagement."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil à Blanes",
      "seoTitle": "eFoil à Blanes : cours avec moniteur, sans permis",
      "hero": {
        "title": "E-Foil à Blanes",
        "subtitle": "Volez au-dessus de l'eau sur une planche à hydrofoil électrique. Avec moniteur, sans permis et sans expérience."
      },
      "chips": [
        "Sans permis",
        "Moniteur inclus",
        "Dès 30 minutes",
        "1 personne"
      ],
      "intro": "L'e-foil est une planche avec une aile immergée et un moteur électrique : dès qu'elle prend de la vitesse, elle se soulève et vous naviguez au-dessus de l'eau, en silence. Le moniteur part avec vous depuis la plage et vous apprend de zéro, aucun cours préalable n'est nécessaire. Il existe aussi des packs de 5 et 10 heures pour progresser ; demandez-nous par WhatsApp.",
      "faq": [
        {
          "q": "Faut-il un permis ou de l'expérience ?",
          "a": "Non. Aucun titre ni séance préalable n'est requis : le moniteur vous apprend de zéro pendant la séance."
        },
        {
          "q": "Y a-t-il un âge minimum ?",
          "a": "Il n'y a pas de limite d'âge. Les mineurs ont besoin du consentement d'un parent ou tuteur légal."
        },
        {
          "q": "Que dois-je apporter ?",
          "a": "Un maillot de bain. En saison froide, un haut thermique ou une combinaison. Le gilet et le matériel de sécurité sont fournis."
        },
        {
          "q": "Y a-t-il une caution ?",
          "a": "Oui, 20€ par e-foil le jour de l'activité, restitués à la fin par le même moyen de paiement."
        },
        {
          "q": "Et si le temps se gâte ?",
          "a": "L'activité peut être reportée pour raisons météo et nous fixons une autre date sans frais."
        },
        {
          "q": "Est-ce difficile à apprendre ?",
          "a": "Moins qu'il n'y paraît. Le moteur électrique fait l'effort et le moniteur vous guide pas à pas : la plupart des gens parviennent à décoller dès leur première séance."
        },
        {
          "q": "Peut-on venir à deux ?",
          "a": "Oui. En plus des séances individuelles de 30 et 60 minutes, il existe une formule tandem de 60 minutes pour deux personnes."
        },
        {
          "q": "Et si j'arrive en retard ?",
          "a": "Mieux vaut arriver à l'heure : chaque séance a un horaire fixe et un retard peut faire perdre la réservation."
        }
      ],
      "howTitle": "Comment se déroule le cours d'eFoil",
      "how": [
        "L'eFoil est une planche équipée d'un mât et d'une aile immergée sous l'eau, propulsée par un moteur électrique que vous contrôlez avec une télécommande sans fil. En prenant de la vitesse, l'aile soulève la planche et vous glissez au-dessus de l'eau, presque en silence.",
        "Le cours commence sur la plage de Blanes. Le moniteur vous explique la télécommande et la posture, puis vous entrez dans l'eau allongé ou à genoux sur la planche. Quand vous vous sentez à l'aise, vous vous levez et vous décollez.",
        "Vous pouvez choisir 30 ou 60 minutes, ou la formule tandem de 60 minutes pour deux personnes. Pour continuer à progresser, il existe des packs de 5 et 10 heures : demandez-nous par WhatsApp."
      ],
      "requirements": [
        "Pas d'âge minimum : les mineurs ont besoin de l'autorisation de leur père, de leur mère ou de leur tuteur légal",
        "Carte d'identité ou passeport obligatoire le jour de l'activité",
        "Caution de 20€ par eFoil, restituée à la fin",
        "Sans permis ni expérience préalable"
      ],
      "included": [
        "Moniteur pendant toute la séance",
        "Planche eFoil et batterie",
        "Gilet et matériel de sécurité",
        "Assurance responsabilité civile"
      ]
    },
    pricePerTwo: "1 personne · {price}€ pour 2",
    requirementsTitle: "Conditions requises",
    priceColDuration: "Durée",
    priceColOne: "1 personne",
    priceColTwo: "2 personnes",
    moreTitle: "Plus d'expériences sur l'eau",
    specCapacity: "1-2 personnes",
    "fromLabel": "dès",
    "ctaRequest": "Réserver",
    "slotsTitle": "Créneaux et tarifs",
    "includedTitle": "Ce qui est inclus",
    "faqTitle": "Questions fréquentes",
    "reassurance": "Sans engagement · confirmation par WhatsApp",
    "circuito": {
      "navLabel": "Circuit en Jet Ski",
      "seoTitle": "Circuit en jet ski à Blanes sans permis | 15 à 60 min",
      "hero": {
        "title": "Circuit en Jet Ski à Blanes",
        "subtitle": "Prenez les commandes d'un jet ski sur un circuit balisé au large de Blanes. Sans permis, à partir de 15 minutes."
      },
      "chips": [
        "Aucun permis nécessaire",
        "1-2 personnes",
        "Dès 15 min"
      ],
      "intro": "Votre première fois en jet ski, sans souci : on vous explique tout et vous pilotez dans une zone sûre au large du port de Blanes.",
      "faq": [
        {
          "q": "Ai-je besoin d'un permis ?",
          "a": "Non. Le circuit se déroule dans une zone balisée et signalée au large du port de Blanes."
        },
        {
          "q": "Combien de personnes par jet ski ?",
          "a": "Jusqu'à 2 personnes par jet ski."
        },
        {
          "q": "Âge minimum ?",
          "a": "18 ans pour piloter. Les passagers peuvent monter dès 14 ans ; s'ils sont mineurs, avec l'autorisation de leur père, de leur mère ou de leur tuteur légal."
        },
        {
          "q": "Que dois-je apporter ?",
          "a": "Maillot de bain, serviette, crème solaire et votre carte d'identité ou passeport. Aux mois plus frais, un haut thermique ou une combinaison. Le gilet est fourni."
        },
        {
          "q": "Et s'il fait mauvais temps ?",
          "a": "Si l'état de la mer ne permet pas de sortir, nous cherchons une autre date sans aucun frais."
        },
        {
          "q": "Puis-je avoir des photos ou une vidéo ?",
          "a": "Oui, il existe un pack photo et vidéo à réserver à l'avance. Demandez-le en envoyant votre demande."
        },
        {
          "q": "Quelle différence avec l'excursion ?",
          "a": "Sur le circuit, vous pilotez librement dans une zone balisée face à Blanes. Lors de l'excursion, vous partez en pleine mer en file derrière un moniteur, le long de la côte en direction de Tossa de Mar."
        }
      ],
      "howTitle": "Comment se déroule le circuit",
      "how": [
        "Avant de partir, le moniteur vous donne un briefing de sécurité à terre : comment accélérer et freiner, comment tourner et quels signaux vous verrez sur l'eau. Vous enfilez le gilet homologué et nous vous accompagnons jusqu'au jet ski.",
        "Le circuit est une zone balisée et signalée face à Blanes, conçue pour apprendre à piloter sans trafic de bateaux autour. Vous pilotez dès la première minute, à votre rythme, sous la surveillance du moniteur depuis l'eau.",
        "Si c'est votre première fois, 15 ou 30 minutes suffisent pour prendre confiance. Avec 45 ou 60 minutes, vous avez le temps de vous lâcher et de profiter de la vitesse. Si vous êtes deux, vous pouvez monter ensemble sur le même jet ski."
      ],
      "requirements": [
        "18 ans pour piloter le jet ski",
        "Passagers dès 14 ans, avec l'autorisation du père, de la mère ou du tuteur s'ils sont mineurs",
        "Carte d'identité ou passeport obligatoire le jour de l'activité",
        "Sans permis ni expérience préalable"
      ],
      "included": [
        "Gilet de sauvetage homologué",
        "Briefing de sécurité",
        "Circuit balisé surveillé par un moniteur",
        "Carburant",
        "Assurance responsabilité civile"
      ]
    },
    "excursion": {
      "navLabel": "Excursion en Jet Ski avec Moniteur",
      "seoTitle": "Excursion en jet ski de Blanes à Tossa de Mar avec moniteur",
      "hero": {
        "title": "Excursion en Jet Ski de Blanes à Tossa",
        "subtitle": "Parcourez la Costa Brava en jet ski accompagné d'un moniteur diplômé, sur un itinéraire guidé de Blanes à Tossa de Mar. Sans permis."
      },
      "chips": [
        "Aucun permis nécessaire",
        "Guide jusqu'à Tossa",
        "Carburant inclus",
        "1-2 personnes"
      ],
      "intro": "Un itinéraire guidé le long des criques et falaises de la Costa Brava, avec un moniteur à vos côtés tout le temps. Carburant et assurance inclus.",
      "faq": [
        {
          "q": "Ai-je besoin d'un permis ?",
          "a": "Non. Vous êtes accompagné par un moniteur diplômé pendant toute l'excursion."
        },
        {
          "q": "Qu'est-ce qui est inclus ?",
          "a": "Carburant, assurance responsabilité civile, moniteur/guide, gilet et briefing de sécurité."
        },
        {
          "q": "Quelle durée ?",
          "a": "Option de 1 heure ou 2 heures vers Tossa de Mar."
        },
        {
          "q": "Âge minimum ?",
          "a": "18 ans pour piloter. Les passagers peuvent monter dès 14 ans ; s'ils sont mineurs, avec l'autorisation de leur père, de leur mère ou de leur tuteur légal."
        },
        {
          "q": "Faut-il de l'expérience ?",
          "a": "Non. Avant de partir, vous recevez un briefing de sécurité et, pendant tout l'itinéraire, vous suivez le moniteur, qui fixe le rythme et le parcours."
        },
        {
          "q": "Que dois-je apporter ?",
          "a": "Maillot de bain, serviette, crème solaire et votre carte d'identité ou passeport. Aux mois plus frais, un haut thermique ou une combinaison."
        },
        {
          "q": "Et s'il fait mauvais temps ?",
          "a": "Si l'état de la mer ne permet pas de sortir, nous cherchons une autre date sans aucun frais."
        },
        {
          "q": "Puis-je avoir des photos ou une vidéo ?",
          "a": "Oui, il existe un pack photo et vidéo à réserver à l'avance. Demandez-le en envoyant votre demande."
        }
      ],
      "howTitle": "Comment se déroule l'excursion",
      "how": [
        "Vous partez en groupe de Blanes avec un moniteur diplômé qui ouvre la route. Les jet skis naviguent en file derrière lui, en gardant la distance de sécurité, et vous pilotez le vôtre à tout moment.",
        "L'itinéraire longe la côte vers le nord : Sa Palomera, les criques de Blanes, la côte de Lloret de Mar et les falaises en direction de Tossa de Mar. La distance parcourue dépend de la durée choisie et de l'état de la mer : le moniteur adapte le parcours.",
        "C'est la façon de découvrir la Costa Brava depuis l'eau sans permis ni expérience : le briefing préalable vous explique tout ce qu'il faut pour piloter en toute sécurité."
      ],
      "requirements": [
        "18 ans pour piloter le jet ski",
        "Passagers dès 14 ans, avec l'autorisation du père, de la mère ou du tuteur s'ils sont mineurs",
        "Carte d'identité ou passeport obligatoire le jour de l'activité",
        "Sans permis ni expérience préalable"
      ],
      "included": [
        "Moniteur diplômé qui guide l'itinéraire",
        "Carburant",
        "Assurance responsabilité civile",
        "Gilet de sauvetage homologué",
        "Briefing de sécurité"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO : 10 % sur votre location de bateau à Blanes en 2027",
    seoDescription: "Obtenez votre code personnel ADIOSPEDRO : 10 % sur le prix de location de votre bateau à Blanes pour 2027.",
    hero: { title: "Adieu, Pedro. 10 % sur votre bateau 2027.", subtitle: "Obtenez votre code personnel ADIOSPEDRO et demandez votre bateau à Blanes avec 10 % de réduction sur la location.", cta: "Je veux mon code" },
    facts: ["10 % sur la location du bateau", "Pour les locations en 2027", "Demandes jusqu'au 31 mars"],
    form: {
      title: "Vous voulez votre code ?",
      subtitle: "Renseignez vos informations et nous générons votre code personnel.",
      name: "Votre prénom",
      email: "Votre e-mail",
      phone: "Mobile (WhatsApp)",
      instagram: "Votre pseudo Instagram (@pseudo)",
      marketing: "Je souhaite recevoir les nouveautés et offres de Costa Brava Rent a Boat par e-mail. C'est facultatif : le code est à vous quoi qu'il arrive.",
      privacy: "Les informations doivent être réelles : nous les vérifierons lors de l'utilisation de la remise. Nous utilisons vos données pour générer le code et gérer cette promotion. Responsable : DAMAR COSTA BRAVA S.L. Plus d'informations dans la",
      privacyLink: "politique de confidentialité",
      submit: "Obtenir mon code",
      submitting: "Génération...",
      errName: "Indiquez votre prénom",
      errEmail: "Vérifiez l'e-mail",
      errPhone: "Saisissez un mobile espagnol valide : 9 chiffres commençant par 6 ou 7.",
      errInstagram: "Saisissez votre pseudo Instagram (lettres, chiffres, points et tirets bas).",
      errGeneric: "Nous n'avons pas pu générer votre code. Réessayez dans un instant.",
    },
    success: {
      title: "Votre code est prêt",
      text: "Copiez-le et envoyez-nous un message WhatsApp pour qu'il soit enregistré. Il s'appliquera tout seul en choisissant une date de 2027.",
      whatsapp: "Prévenir Costa Brava",
      waMessage: "Bonjour, je suis {name}. Je viens d'obtenir mon code {code} (10 % pour 2027) et je veux le faire enregistrer. Quand je voudrai venir, je vous écrirai ici.",
      codeLabel: "Votre code",
      copy: "Copier",
      copied: "Copié",
      book: "Demander mon bateau avec le code",
    },
    stepsTitle: "Merci Pedro, je veux mon code",
    steps: [
      { t: "Inscrivez-vous", d: "Laissez-nous votre prénom, e-mail, mobile et Instagram et nous générons votre code personnel." },
      { t: "Partagez et suivez-nous", d: "Partagez la publication dans votre story Instagram et suivez @costabravarentaboat." },
      { t: "Demandez votre bateau", d: "Utilisez votre code avec le même mobile : il retire 10 % du prix de la location. Choisissez une date de 2027." },
    ],
    follow: "Suivre sur Instagram",
    termsTitle: "Conditions de la promotion",
    terms: [
      { q: "Quelle réduction est incluse ?", a: "10 % sur le prix de location du bateau. Elle ne s'applique pas aux extras, couvertures, caution, boutique ni jet ski." },
      { q: "Pour quelles dates ?", a: "Pour les locations datées de 2027, demandées avant le 31 mars 2027. Chaque code s'utilise une seule fois." },
      { q: "Pourquoi dois-je m'inscrire ?", a: "Le code est personnel : il contient votre mobile (par exemple, ADIOSPEDRO-611500372) et ne fonctionne qu'avec ce numéro. C'est pourquoi les informations doivent être réelles : nous les vérifierons à l'utilisation." },
      { q: "Peut-on le cumuler avec d'autres offres ?", a: "Un code par location. Non cumulable avec les cartes cadeaux ni d'autres offres. Sous réserve de disponibilité." },
      { q: "Est-ce une réservation confirmée ?", a: "Non, c'est une demande. Nous confirmons la disponibilité et le prix final par WhatsApp ou par e-mail." },
      { q: "Qui traite mes données ?", a: "DAMAR COSTA BRAVA S.L. Nous utilisons votre prénom, e-mail, mobile et pseudo Instagram pour générer le code, gérer la promotion et vérifier vos informations à l'utilisation. Nous ne vous écrivons avec des nouveautés que si vous cochez la case, et vous pouvez vous désinscrire à tout moment. Pour accéder à vos données ou les supprimer, écrivez à info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Feux d'artifice de Blanes en bateau · 25 et 26 juillet | Costa Brava Rent a Boat",
    seoDescription:
      "Vivez le 54e Concours de feux d'artifice de Blanes depuis la mer : sortie en bateau de 5 heures le samedi 25 et le dimanche 26 juillet pour 60€ par personne, avec 3 coupes de cava ou sodas, pain de coca et tapas. Places limitées.",
    navLabel: "Feux de Blanes",
    hero: {
      eyebrow: "Port de Blanes · 25 et 26 juillet",
      title: "Les feux de Blanes, depuis la mer",
      subtitle:
        "Le 54e Concours International de Feux d'Artifice de la Costa Brava, vu depuis le bateau : le spectacle entier au-dessus de Sa Palomera, reflété sur l'eau et loin de la foule.",
    },
    chips: ["Samedi 25 juillet", "Dimanche 26 juillet", "60€ par personne", "Places limitées"],
    intro:
      "Chaque fin juillet, Blanes tire ses feux d'artifice depuis Sa Palomera à 22h30, et entre 120 000 et 150 000 personnes remplissent la plage chaque soir. Depuis le bateau, vous vivez tout cela ancré face au rocher, avec musique, ambiance de fête et le spectacle entier devant vous.",
    detailsTitle: "Comment ça marche",
    details: [
      {
        name: "Départ du port de Blanes",
        description:
          "Sortie de 5 heures : nous partons en fin d'après-midi et rentrons après les feux. L'heure exacte d'embarquement est confirmée à la réservation.",
      },
      {
        name: "Premier rang depuis l'eau",
        description:
          "Nous mouillons face à Sa Palomera, d'où les feux sont tirés à 22h30. Sans files d'attente ni recherche de place sur la plage.",
      },
      {
        name: "Réservation par WhatsApp",
        description:
          "Écrivez-nous, indiquez la soirée et le nombre de places, et nous confirmons immédiatement. Le paiement est organisé à la confirmation de la réservation.",
      },
    ],
    includesTitle: "Ce que comprend le billet",
    includes: [
      "3 coupes de cava ou sodas",
      "Pain de coca à bord",
      "Tapas du terroir : jambon, fuet et fromages",
      "Musique et ambiance à bord",
    ],
    capacityNote:
      "Bateau d'une capacité maximale de 100 à 120 personnes, pour garantir plus de confort lors de ces événements spéciaux.",
    programTitle: "Les deux soirées",
    program: [
      { day: "Samedi 25 juillet", pyro: "Spectacle de Pirotecnia Xaraiva (Ourense)" },
      { day: "Dimanche 26 juillet", pyro: "Spectacle de Pirotecnia Valenciana (Valence)" },
    ],
    priceLabel: "60€",
    priceMeta: "par personne · sortie de 5 heures",
    cta: "Réserver par WhatsApp",
    ctaNote: "Nous répondons immédiatement. Places limitées, par ordre de réservation.",
    whatsappMessage:
      "Bonjour, je souhaite réserver des places pour la sortie en bateau des feux de Blanes (25 ou 26 juillet).",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "À quelle heure commencent les feux ?",
        a: "Les feux sont tirés à 22h30 depuis Sa Palomera chaque soir du concours. Le bateau est ancré face au rocher bien à l'avance.",
      },
      {
        q: "D'où part le bateau ?",
        a: "Du port de Blanes. À la réservation, nous confirmons l'heure exacte d'embarquement et le point de rendez-vous au port.",
      },
      {
        q: "Que se passe-t-il en cas de mauvais temps ?",
        a: "Si nous annulons la sortie pour mauvais temps, vous choisissez : nouvelle date sans frais, bon valable 12 mois ou remboursement. Avec la Garantie mauvais temps, vous pouvez en plus annuler vous-même si la prévision de la veille annonce 15 nœuds ou une alerte.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Garanties",
    heroTitle: "Si la mer dit non, la réponse est déjà écrite",
    heroSubtitle:
      "Si nous annulons la sortie pour mauvais temps, vous choisissez : nouvelle date, bon valable 12 mois ou remboursement. Avec la Garantie mauvais temps, la décision vous revient aussi : si la prévision de la veille annonce 15 nœuds ou une alerte, vous annulez et nous remboursons tout. Sans petits caractères.",
    weatherTitle: "Si la météo ne suit pas",
    withoutLabel: "Sans la garantie",
    withoutBody: "Si nous annulons la sortie, vous choisissez : nouvelle date sans frais, bon du montant versé valable 12 mois ou remboursement intégral. Si la sortie est possible et que vous préférez ne pas partir, pas de remboursement (changement de date gratuit jusqu'à 7 jours avant).",
    withLabel: "Avec la Garantie mauvais temps",
    withBody: "En plus, c'est vous qui décidez : si la prévision AEMET publiée la veille annonce un avis côtier ou un vent de 15 nœuds ou plus pour votre créneau, vous pouvez annuler jusqu'à l'heure de départ et récupérer tout ce que vous avez payé pour la location, hors prix de la garantie elle-même.",
    criteriaTitle: "Quand nous annulons la sortie",
    criteriaMarks: ["AEMET", "20 kn", "L'entreprise"],
    criteria: [
      "Avis côtier officiel de l'AEMET pour notre zone de navigation pendant le créneau de votre location.",
      "Vent soutenu ou rafales supérieures à 20 nœuds.",
      "La décision de notre personnel pour des raisons de sécurité, même si les deux cas ci-dessus ne s'appliquent pas.",
    ],
    depositTitle: "Caution réduite",
    depositBody: "La caution est remise avant le départ et rendue intégralement au retour si le bateau revient comme il est parti. Avec cette couverture, vous immobilisez moins d'argent.",
    colStandard: "Caution standard",
    colReduced: "Avec la couverture",
    notInsurance: "La Garantie mauvais temps et la Caution réduite sont des garanties commerciales propres à Costa Brava Rent a Boat et ne constituent pas un contrat d'assurance.",
    ctaTitle: "Choisissez vos couvertures au moment de réserver",
    ctaLabel: "Réserver et ajouter les couvertures",
    conditionsLink: "Lire les conditions générales de location",
  },
  navigationLicensePage: {
    seoTitle: "Permis bateau espagnol (Titulín) à Blanes | Ce qu'il permet",
    seoDescription:
      "La Licencia de Navegación (titulín) : ce qu'elle permet et quels bateaux vous pouvez piloter. Sans examen. Dès octobre 2026, la loi l'exige pour louer.",
    navLabel: "Permis bateau",
    hero: {
      title: "La Licencia de Navegación (titulín)",
      subtitle: "Obtenez votre permis en un jour, sans examen et sans qu'il expire jamais.",
    },
    heroBadges: {
      hours: ["heures", "en un jour"],
      exams: ["examen", "n'expire jamais"],
    },
    paths: {
      title: "Le cours en trois étapes",
      tiles: [
        { imageAlt: "Bateau dans le port de Blanes, avec une bouée rouge et la côte en arrière-plan" },
        { imageAlt: "Barre et siège du pilote d'un bateau de location, avec le port de Blanes en arrière-plan" },
        { imageAlt: "Famille à bord d'un bateau de location au mouillage dans une crique de la Costa Brava" },
      ],
    },
    chips: ["S'obtient en 1 jour (6 heures)", "Sans examen", "N'expire jamais", "Valable dans toute l'Espagne"],
    newRule: {
      title: "Changement de loi : ce qui se passe le 1er octobre 2026",
      body:
        "Le décret royal 1188/2025 modifie la réglementation espagnole des titres nautiques (RD 875/2014) : depuis le 1er octobre 2026, il faut un titre nautique pour louer tout bateau à moteur, y compris les petits bateaux qui se louaient jusqu'alors sans permis. L'exemption des bateaux jusqu'à 5 mètres et 15 CV ne vaut plus que pour les bateaux à usage privé.",
      note:
        "Jusqu'au 30 septembre 2026, nous louions des bateaux sans permis ; depuis le 1er octobre, ce n'est plus le cas. Avec la Licencia de Navegación, que l'on obtient en 1 jour sans examen, vous pilotez nos trois bateaux à moteur avec permis ; sans titre, vous partez avec skipper lors de l'excursion privée.",
    },
    whatIs: {
      title: "Qu'est-ce que la Licencia de Navegación (le titulín) ?",
      body:
        "C'est le titre nautique d'initiation espagnol, régi par le RD 875/2014. Il n'y a pas d'examen : les écoles nautiques de plaisance agréées et les fédérations de voile et de motonautisme le délivrent après un cours d'une journée avec 2 heures de théorie et 4 heures de pratique à bord. Accessible dès 18 ans, ou à 16-17 ans avec le consentement des parents ou tuteurs.",
    },
    allows: {
      title: "Que vous permettra aussi la Licence de base ?",
      daylightLabel: "Quand la Licence de base vous permet-elle de naviguer ?",
      items: [
        "Piloter des bateaux de plaisance à moteur jusqu'à 6 mètres de longueur",
        "Naviguer jusqu'à 2 milles nautiques d'un port, d'une marina ou d'un abri",
        "Navigation de jour, le meilleur moment pour profiter de la Costa Brava",
        "Il vous permettra aussi de conduire des motos aquatiques.",
      ],
      limits: {
        label: "Quelles sont les limites du titulín ?",
        title: "L'une des limites est qu'il n'est pas possible de naviguer de nuit.",
        body: "Pour cela, il existe des titres supérieurs (PNB et PER), qui exigent un examen.",
      },
      note:
        "Pour des bateaux plus grands, la navigation de nuit ou s'éloigner davantage de la côte, il existe les titres supérieurs (PNB et PER), qui exigent un examen.",
    },
    bento: {
      durationLabel: "Durée du cours",
      durationFigure: "6",
      durationUnit: "heures",
      durationNote: "2 de théorie et 4 de pratique, en une seule journée",
      durationCellsAria: "2 heures de théorie et 4 heures de pratique",
      validLabel: "Validité",
      validStatement: "Valable dans toute l'Espagne",
      examLabel: "Examen",
      examFigure: "0",
      examUnit: "examen",
      examNote: "Sans examen. Le permis physique arrive sous environ 2 semaines",
      expiryLabel: "Expiration",
      expiryStatement: "N'expire jamais",
      rangeLabel: "Jusqu'où pouvez-vous aller ?",
      rangeFigure: "2",
      rangeUnit: "milles nautiques",
      rangeNote: "D'un port ou d'un abri.",
      rangeAria: "Parcours de 2 milles nautiques depuis un port",
      lengthLabel: "Quelle longueur de bateau pouvez-vous piloter ?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Bateaux de plaisance à moteur.",
      fleetLabel: "Avec le titulín, vous pilotez",
      fleetCta: "Voir les bateaux",
      photoAlt: "Bateau ancré dans une crique aux eaux cristallines de la Costa Brava",
    },
    course: {
      title: "Comment l'obtenir : un cours de 6 heures, sans examen",
      steps: [
        {
          title: "2 heures de théorie",
          description:
            "Réglementation de base, limites de navigation, sécurité et balisage. Dans une école nautique agréée ou une fédération.",
        },
        {
          title: "4 heures de pratique à bord",
          description:
            "Manœuvres, accostages et navigation réelle sur un bateau-école avec instructeur.",
        },
        {
          title: "Vous avez votre permis",
          description:
            "À la fin du cours, votre permis est établi et le permis physique vous parvient en deux semaines environ. Sans examen et sans date d'expiration.",
        },
      ],
      note:
        "Le cours est assuré par des écoles nautiques de plaisance agréées et des fédérations, pas par nous : vous choisissez où et quand le passer. Avec le titulín en main, vous réservez le bateau de votre choix dans notre flotte avec permis.",
    },
    fleet: {
      title: "Avec la Licence de base, cette flotte est à vous !",
      body:
        "La Licencia de Navegación suffit pour louer nos vedettes Mingolla Brava 19, Trimarchi 57S et Pacific Craft 625, avec des moteurs de 80, 110 et 115 CV et Tossa de Mar à portée. Depuis octobre 2026, c'est aussi le titre minimum exigé par la loi pour louer tout bateau à moteur. Un jour de cours, et vous naviguez par vous-même pendant de nombreux étés.",
      cta: "Voir les bateaux que vous pouvez piloter",
    },
    faqTitle: "Questions fréquentes sur le titulín",
    faq: [
      {
        q: "Ai-je déjà besoin d'un permis pour louer un bateau ?",
        a: "Oui. Depuis le 1er octobre 2026, le RD 1188/2025 exige un titre nautique de toute personne qui loue un bateau à moteur, y compris les bateaux jusqu'à 5 mètres et 15 CV qui se louaient auparavant sans titre. La Licencia de Navegación est le plus rapide à obtenir : on l'obtient en 1 jour, sans examen.",
      },
      {
        q: "Combien dure le cours et y a-t-il un examen ?",
        a: "Une seule journée : 2 heures de théorie et 4 heures de pratique à bord. Il n'y a pas d'examen ; à la fin, le permis est établi et le permis physique vous parvient en deux semaines environ.",
      },
      {
        q: "Que puis-je piloter avec la Licencia de Navegación ?",
        a: "Des bateaux à moteur jusqu'à 6 mètres de longueur, de jour et jusqu'à 2 milles nautiques d'un port ou d'un abri, ainsi que des motos aquatiques de classe C. Dans notre flotte, elle couvre la Mingolla Brava 19, la Trimarchi 57S et la Pacific Craft 625.",
      },
      {
        q: "Expire-t-il ? À partir de quel âge puis-je l'obtenir ?",
        a: "Il n'expire jamais et il est valable dans toute l'Espagne. Vous pouvez l'obtenir dès 18 ans, ou à 16-17 ans si vos parents ou tuteurs signent le consentement.",
      },
      {
        q: "J'ai un permis bateau d'un autre pays, est-il valable ?",
        a: "S'il est équivalent (ICC, Permis Côtier français, SBF See allemand et autres titres européens), oui. Nous avons un vérificateur en ligne gratuit sur la page des bateaux avec permis : vérifiez avant de réserver et apportez le document original le jour de la sortie.",
      },
      {
        q: "Et si je ne veux passer aucun permis ?",
        a: "Vous pouvez réserver l'excursion privée avec skipper : un professionnel pilote le bateau et personne à bord n'a besoin de titre, à n'importe quelle date de la saison. Depuis le 1er octobre 2026, nous ne louons plus de bateaux sans permis.",
      },
    ],
    alternative: {
      title: "Vous préférez ne pas prendre la barre ?",
      body:
        "Avec l'excursion privée avec skipper, aucun titre n'est nécessaire, ni maintenant ni avec la nouvelle loi : un skipper professionnel vous emmène dans les criques et grottes marines entre Blanes et Tossa de Mar pendant que vous profitez simplement.",
      cta: "Voir l'excursion avec skipper",
      imageAlt: "Proue du bateau de l'excursion privée au mouillage dans une crique entre Blanes et Tossa de Mar",
    },
    boatClub: {
      text:
        "Avec le titulín, vous pourrez aussi naviguer avec une cotisation mensuelle au Boat Club de Blanes, dont la liste d'attente est ouverte.",
      cta: "Découvrir le Boat Club de Blanes",
    },
    ctaTitle: "Avec le titulín en main, le bateau vous attend",
    ctaText:
      "Écrivez-nous sur WhatsApp pour voir les dates et les bateaux disponibles. Si vous n'avez pas encore de permis, l'excursion privée avec skipper n'en exige aucun.",
    ctaButton: "Écrivez-nous sur WhatsApp",
    whatsappMessage:
      "Bonjour, j'ai (ou je vais passer) la Licencia de Navegación (titulín) et je voudrais des informations pour louer un bateau.",
  },
  activitiesPage: {
    seoTitle: "Que faire à Blanes et Lloret de Mar en plus du bateau | Activités",
    seoDescription: "Parachute ascensionnel, buggies, wakeboard, paddle, jeux gonflables et escape game à Blanes, Lloret de Mar et Fenals, dès 15 EUR. Réservation via Activitatum ; les bateaux et les jet-skis, chez nous.",
    navLabel: "Activités",
    hero: {
      title: "Que faire à Blanes et Lloret en plus de naviguer",
      subtitle: "Une sortie en bateau occupe une demi-journée. Blanes et Lloret sont à dix minutes, donc le reste de la journée tient entier : voici ce qui est à portée de main.",
    },
    chips: [
      "Dès 15 EUR",
      "Blanes et Lloret",
      "Réservation immédiate",
    ],
    intro: "Nous ne louons rien de tout cela : ce sont des entreprises locales qui l'exploitent et la réservation se fait sur Activitatum, l'agence avec laquelle nous travaillons. C'est ici parce que c'est la question qu'on nous pose le plus au retour du bateau.",
    teaserTitle: "Et le reste de la journée ?",
    teaserText: "Parachute ascensionnel, buggies, wakeboard ou paddle, à dix minutes du port. Ce n'est pas nous qui les louons : c'est Activitatum, l'agence d'activités avec laquelle nous travaillons.",
    afterBoatTitle: "L'après-midi après le bateau",
    afterBoatIntro: "Tout cela part de la plage de Blanes, à deux pas du port où nous amarrons. Ce sont des séances de dix à vingt minutes : elles tiennent entre le retour du bateau et le dîner.",
    landDayTitle: "Le jour sans mer",
    landDayIntro: "Des plans d'une demi-journée à Lloret, pour quand le vent emporte la sortie ou simplement quand on n'a pas envie de recommencer.",
    rainyDayTitle: "Et s'il pleut",
    priceFrom: "dès",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "Le gonflable qui décolle sous la traction du bateau. Cinq minutes, aucune expérience requise.",
      },
      bananaBoat: {
        name: "Banana boat",
        note: "Le classique de la traction, de quatre à huit personnes par tour. En groupe, c'est le moins cher de la plage.",
      },
      paddle: {
        name: "Paddle",
        note: "Une heure de planche dans la baie. Tenir debout prend une dizaine de minutes.",
      },
      wakeboard: {
        name: "Wakeboard et ski nautique",
        note: "Avec un moniteur dans le bateau. Quinze minutes suffisent pour plusieurs essais et pour se lever.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Un disque gonflable tracté qui tourne jusqu'à ce que quelqu'un tombe. Tout le monde tombe.",
      },
      parasailing: {
        name: "Parachute ascensionnel au-dessus de la baie de Lloret",
        note: "Deux cents mètres de câble, décollage et atterrissage depuis la plateforme du bateau. On monte et on redescend au sec.",
      },
      buggy: {
        name: "Buggy le long de la côte",
        note: "Deux heures de pistes dans l'arrière-pays de Lloret avec arrêt au belvédère. Le permis B suffit.",
      },
      holidayPack: {
        name: "Pack Holiday",
        note: "Trois activités nautiques le même après-midi, moins cher qu'en les réservant séparément.",
      },
      escapeRoom: {
        name: "Escape game à Malgrat de Mar",
        note: "Quatre-vingt-dix minutes à couvert, à dix minutes de Blanes. Le plan des jours de tramontane.",
      },
    },
    operatedByTitle: "Réservation via Activitatum",
    operatedByText: "Activitatum est l'agence d'activités avec laquelle nous travaillons, appartenant aux mêmes propriétaires que nous. Elle centralise le calendrier et le paiement des prestataires de Blanes, Lloret et Fenals. Ce qui avance au moteur sur l'eau reste chez nous : les bateaux et les jet-skis se réservent sur ce site.",
    cta: "Voir les activités à Blanes",
    ctaSecondary: "Voir les activités à Lloret de Mar",
    ctaNote: "Activitatum s'ouvre dans un nouvel onglet.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Les activités partent-elles du même endroit que les bateaux ?",
        a: "Celles de Blanes oui : la plage est juste à côté du port où nous amarrons. Celles de Lloret de Mar sont à une dizaine de minutes en voiture.",
      },
      {
        q: "Puis-je faire une activité le jour même de la location du bateau ?",
        a: "C'est le cas le plus courant. Une sortie d'une demi-journée laisse l'après-midi libre, et les activités nautiques durent entre dix minutes et une heure.",
      },
      {
        q: "Pourquoi la réservation se fait-elle sur un autre site ?",
        a: "Parce que ce sont d'autres entreprises qui les exploitent. Activitatum réunit les prestataires de la zone dans un seul calendrier, avec confirmation immédiate et le billet sur le téléphone.",
      },
      {
        q: "Louez-vous aussi des jet-skis là-bas ?",
        a: "Non. Les jet-skis et les bateaux sont à nous et se réservent ici, sur ce site, sans intermédiaire.",
      },
    ],
  },
  coastrentOffice: {
    title: "Bureau de réservation à Lloret de Mar",
    opensOn: "ouverture le 1er février 2027",
    open: "ouvert",
    departures: "Les bateaux partent du port de Blanes, à 10 minutes.",
    catalogCta: "Tous les véhicules de Coast Rent",
    paddlePick: "Paddle à Lloret de Mar (Coast Rent)",
    postBooking: "Et sur terre ? Scooter, vélo ou paddle à Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Location de motos et scooters à Lloret de Mar | Coast Rent",
    seoDescription:
      "Louez scooters, motos et vélos à Lloret de Mar avec Coast Rent : scooters dès 45€/jour, assurance incluse, réservation sans carte bancaire et annulation gratuite. Combinez avec votre journée en bateau sur la Costa Brava.",
    navLabel: "Scooters",
    hero: {
      title: "Location de scooters et motos à Lloret de Mar",
      subtitle:
        "Parcourez la Costa Brava par la route avec Coast Rent : scooters dès 45€/jour, motos dès 75€/jour et vélos dès 15€/jour à Lloret de Mar, avec assurance, casque et kilométrage illimité inclus.",
    },
    chips: ["Scooters dès 45€/jour", "Assurance incluse", "Réservation sans carte", "Annulation gratuite"],
    intro:
      "La mer n'est pas la seule façon de découvrir la Costa Brava. Avec une moto ou un scooter, vous pouvez relier Lloret de Mar, Tossa de Mar et les routes en lacets le long des falaises à votre rythme. Coast Rent, à Lloret de Mar, loue scooters, motos et vélos avec prise en main en quelques minutes et annulation gratuite.",
    vehiclesTitle: "Véhicules disponibles",
    vehicles: [
      {
        name: "Scooter 50cc",
        description: "Piaggio Liberty 50, idéal pour circuler dans Lloret et sur la côte proche. Dès 45€/jour ; permis AM ou permis B voiture.",
      },
      {
        name: "Scooter 125cc",
        description: "Kymco Sky Town 125 ou MITT Urban 125 : l'équilibre parfait pour des excursions sur la Costa Brava. Dès 45€/jour ; permis B depuis 3 ans ou A1.",
      },
      {
        name: "Motos 125cc et 650cc",
        description: "Motron X-Nord 125 dès 75€/jour, ou CF Moto 650 MT dès 105€/jour pour les longues balades sur la Costa Brava et l'arrière-pays de Gérone (permis A2 ou A).",
      },
      {
        name: "Vélo",
        description: "Un Rockrider, sans permis, pour se balader le long du front de mer de Lloret. Dès 15€/jour.",
      },
    ],
    operatedByTitle: "Un service Coast Rent",
    operatedByText:
      "La location de scooters et motos est opérée par Coast Rent, entreprise locale de Lloret de Mar que nous recommandons. La réservation, la remise du véhicule et le service client se gèrent directement sur leur site, disponible dans votre langue.",
    combineTitle: "Combinez mer et route",
    combineText:
      "Le matin, bateau depuis le port de Blanes, avec le titulín ou avec skipper ; l'après-midi, scooter jusqu'à Tossa de Mar par l'une des plus belles routes côtières de Catalogne. Blanes et Lloret sont à 10 minutes : vous pouvez faire les deux le même jour.",
    cta: "Voir les disponibilités sur coastrent.es",
    ctaNote: "Ouvre le site de Coast Rent dans un nouvel onglet.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Quel permis faut-il pour louer un scooter à Lloret de Mar ?",
        a: "Pour le scooter 50cc, le permis AM ou le permis B voiture suffit. Pour le 125cc, il faut le permis B depuis au moins 3 ans ou l'A1. La CF Moto 650 MT nécessite un permis A2 ou A. Le vélo ne demande aucun permis.",
      },
      {
        q: "Faut-il laisser une caution ?",
        a: "Oui. Au retrait du véhicule, vous laissez une caution de 50 à 300€ selon le véhicule, restituée intégralement au retour s'il n'y a pas de dommages. Aucune carte ni paiement anticipé n'est demandé pour réserver, et l'assurance responsabilité civile est incluse dans le prix.",
      },
      {
        q: "Puis-je annuler ma réservation ?",
        a: "Oui, l'annulation est gratuite jusqu'à 24 heures avant la prise en main.",
      },
      {
        q: "Puis-je combiner le scooter avec une journée en bateau ?",
        a: "Oui. Nos bateaux partent du port de Blanes, à environ 10 minutes de Lloret de Mar : vous pouvez naviguer le matin et parcourir la côte en scooter l'après-midi, ou l'inverse.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club à Blanes (Costa Brava) : cotisation mensuelle",
    seoDescription:
      "Club nautique dans le port de Blanes avec cotisation mensuelle. Naviguez sur la Costa Brava, amarrage et entretien inclus. Liste d'attente gratuite.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Port de Blanes · Costa Brava",
        title: "Boat Club à Blanes. Naviguez sans acheter de bateau !",
        subtitle:
          "Club nautique par abonnement mensuel à Blanes. Payez une cotisation fixe, réservez vos sorties et oubliez l'amarrage et l'entretien.",
      subtitleShort: "Une cotisation fixe par mois, sans vous soucier du port ni de l'entretien.",
      feeBadge: ["par mois", "prix minimum"],
      askShort: "Une question ?",
    },
    cta: "Rejoindre la liste d'attente",
    ctaWhatsapp: "Poser une question sur WhatsApp",
    ctaNote: "Pré-lancement : vous inscrire est gratuit et sans engagement.",
    closeTitle: "Inscrivez-vous sur la liste d'attente du Boat Club à Blanes",
    howTitle: "Comment fonctionne le Boat Club ?",
    howImageAlt: "Couple à bord du Trimarchi 57S, l'un des bateaux de la flotte, naviguant dans le port",
    steps: [
      {
        title: "Vous choisissez votre formule",
        text: "Vous choisissez la formule qui vous convient le mieux, nous vous expliquons le fonctionnement et vous signez par écrit avant de payer quoi que ce soit.",
      },
      {
        title: "Vous réservez votre créneau",
        text: "Vous choisissez le jour et le créneau dans le calendrier : 3 par jour de mai à août et 2 le reste de la saison, de 4 heures chacun. Vous pouvez en prendre deux le même jour en utilisant deux réservations. Le retour se fait toujours avant la nuit.",
      },
      {
        title: "Vous venez, et on navigue !",
        text: "Vous larguez les amarres au port de Blanes, sans skipper et avec votre titre de navigation. La mer, le soleil et la Costa Brava à votre rythme. Au retour, check-out du bateau et c'est tout, jusqu'à votre prochaine sortie.",
      },
    ],
    includesTitle: "Ce que comprend la cotisation mensuelle",
    includes: [
      "Amarrage au port de Blanes, entretien et révisions du bateau",
      "Calendrier de réservations du club, avec les mêmes règles pour tous les membres",
      "Last Call : créneaux libres dans les 48 heures qui précèdent, sans utiliser aucune de vos réservations",
      "2 heures de formation pratique sur le bateau avec notre équipe à l'inscription, avant de sortir seul",
      "Remise sur la location des autres bateaux de Costa Brava Rent a Boat : 50 % en avril, mai, septembre et octobre, et 30 % en juin, juillet et août",
      "Jusqu'à 7 personnes à bord, vous compris",
    ],
    plansTitle: "Formules et prix du Boat Club",
    plansIntro: "Naviguez sans acheter de bateau",
    plans: [
      {
        name: "En semaine",
        price: "220 €",
        per: "par mois",
        summary: "Pour naviguer du lundi au vendredi.",
        features: [
          "2 réservations à la fois, du lundi au vendredi",
        ],
        note: "Week-ends non inclus.",
      },
      {
        name: "Semaine complète",
        price: "350 €",
        per: "par mois",
        summary: "En semaine et le week-end.",
        features: [
          "3 réservations à la fois, du lundi au vendredi",
          "1 créneau chaque week-end, garanti",
        ],
        note: "Seulement 4 places avec week-end dans tout le club, entre Semaine complète et Duo.",
      },
      {
        name: "Duo",
        price: "490 €",
        per: "par mois",
        summary: "Pour deux membres qui partagent la formule.",
        features: [
          "3 réservations à la fois, du lundi au vendredi",
          "1 créneau chaque week-end pour les deux, garanti",
          "Second membre inclus",
        ],
        note: "Seulement 4 places avec week-end dans tout le club, entre Semaine complète et Duo.",
      },
    ],
    plansFootnote:
      "Tarifs prévus pour le lancement, TVA incluse, plus des frais d'inscription uniques de 500 € qui ne bénéficient pas de la remise. Le contrat porte sur une saison, d'avril à octobre (7 mensualités). Nous vous confirmons tout par écrit avant que vous ne payiez quoi que ce soit.",
    offSeason: {
      name: "Printemps et Automne",
      price: "190 €",
      per: "par mois",
      summary: "Pour naviguer quand il y a moins de monde, sans l'été.",
      totalLine: "4 mensualités : avril, mai, septembre et octobre. {total} la saison",
      features: [
        "Réservations en semaine",
        "Week-ends, seulement s'il reste de la place",
      ],
      note: "Jusqu'à 4 places, en plus des 12 membres d'été. Ne comprend ni juin, ni juillet, ni août.",
    },
    weekend: {
      title: "Week-ends : seulement 4 places",
      all: "12 membres au maximum en été",
      some: "4 avec week-end (Semaine complète et Duo)",
      rows: [
        { label: "Garanti", text: "1 créneau chaque week-end, y compris en juin, juillet et août" },
        { label: "S'il est libre", text: "L'autre créneau de la journée est aussi pour vous" },
        { label: "Pour réserver", text: "Au moins 24 heures avant. Ensuite, le créneau resté libre est ouvert à la location" },
      ],
      note: "Sauf mauvais temps ou panne. Si le bateau du club tombe en panne, vous sortez avec un autre de nos bateaux avec permis s'il y en a un de libre ; sinon, vous récupérez la sortie.",
    },
    signup: {
      title: "Inscription à 500 € : quand vous payez moins",
      rows: [
        { label: "Vous avez déjà loué chez nous", text: "Inscription à moitié prix : 250 €" },
        { label: "Vous avez loué en 2025 ou 2026", text: "Inscription à moitié prix (250 €) et première mensualité à moitié prix" },
        { label: "Vous êtes membre fondateur : vous formalisez votre place avant le 1er avril 2027", text: "Inscription à moitié prix (250 €) et la même cotisation la deuxième saison" },
        { label: "Vous essayez d'abord le bateau du club avec une location de 2 heures", text: "Si vous devenez membre dans les 30 jours, nous déduisons de l'inscription ce que vous avez payé" },
      ],
      note: "La première mensualité à moitié prix ne se cumule pas avec la remise du paiement unique. Les avantages sur l'inscription ne se cumulent pas : le plus intéressant pour vous s'applique, et la sortie d'essai ne compte pas comme une location antérieure.",
    },
    outing: {
      title: "Combien coûte chaque sortie ?",
      intro:
        "Plus vous sortez, moins vous payez par sortie. Les calculs portent sur une sortie d'un créneau de 4 heures avec les cotisations de la saison, hors frais d'inscription.",
      question: "Combien de fois sortiriez-vous dans la saison ?",
      rentalRow: "Louer le même bateau 4 heures, à partir de",
      trips: "{n} sorties",
      perPartner: "par membre",
      rentalRef:
        "Louer ce même bateau 4 heures coûte à partir de {price}, carburant non compris : avec peu de sorties, louer reste plus avantageux.",
      fuelNote: "Le carburant est en sus dans les deux cas.",
    },
    proof: {
      title: "C'est l'équipe qui s'occupe déjà des bateaux du port qui le gère",
      text: "Costa Brava Rent a Boat loue des bateaux dans le port de Blanes et affiche {rating} sur 5 avec {count} avis sur Google. Le club est géré par la même équipe.",
      link: "Voir les avis sur Google",
    },
    pricing: {
      payLabel: "Mode de paiement",
      payMonthly: "Paiement mensuel",
      payUpfront: "Paiement unique",
      paySaving: "Économisez {amount}",
      monthlyLine: "{months} mensualités d'avril à octobre : {total} la saison",
      upfrontLine: "Par saison, en un seul paiement. Mois par mois, ce serait {total}",
      perPartner: "{amount} par membre et par mois",
      signupLine: "+ {amount} d'inscription, une seule fois, avec 2 heures de formation",
      allPlans: "Dans toutes les formules : après une sortie, vous pouvez réserver la suivante, jusqu'à 30 jours à l'avance.",
      planCta: "Ça m'intéresse",
    },
    compareTitle: "Boat Club, location ou bateau personnel à Blanes ?",
    compareIntro: "Il n'y a pas de réponse unique : cela dépend du nombre de fois où vous sortez.",
    compare: [
      {
        title: "Louer à l'heure",
        lead: "Peu de sorties par an ?",
        text: "Vous ne payez que lorsque vous sortez et ne vous engagez à rien. C'est idéal si vous naviguez peu dans l'année, et nous continuons à louer comme toujours.",
      },
      {
        title: "Devenir membre du club",
        lead: "Des sorties régulières ?",
        text: "Cotisation fixe et quota de sorties sur un bateau amarré à Blanes, sans amarrage ni entretien à votre charge. C'est pertinent si vous voulez sortir régulièrement pendant la saison.",
      },
      {
        title: "Acheter un bateau",
        lead: "Naviguer énormément ?",
        text: "Il est à vous quand vous voulez, mais vous assumez l'amarrage, l'assurance, l'entretien et la valeur qu'il perd chaque année. Cela vaut le coup si vous naviguez énormément.",
      },
    ],
    requirementsTitle: "Conditions pour devenir membre du Boat Club",
    requirements: [
      "Une Licencia de Navegación Básica (LNB, permis de navigation espagnol de base) en cours de validité : on navigue sans skipper et nous vérifions le titre avant chaque sortie.",
      "Prendre soin du bateau : le carburant de vos sorties est à votre charge, vous faites le check-out au retour, vous rendez les clés et vous le laissez propre.",
      "Si vous n'avez pas encore le titre, consultez [[comment passer votre permis de navigation]] ou écrivez-nous et nous vous orienterons.",
    ],
    faqTitle: "Questions fréquentes sur le Boat Club à Blanes",
    faq: [
      {
        q: "Qu'est-ce qu'un boat club ?",
        a: "Un club de membres qui partagent l'usage d'un bateau. Vous payez une cotisation mensuelle, vous réservez vos sorties et le club s'occupe de l'amarrage, de l'entretien et de la gestion de l'embarcation.",
      },
      {
        q: "Est-ce comme acheter une part de bateau ?",
        a: "Non. Vous achetez un accès, pas une propriété. Vous êtes membre du club, pas copropriétaire du bateau, et ce que vous souscrivez, c'est un quota de sorties.",
      },
      {
        q: "Puis-je m'inscrire et payer dès maintenant ?",
        a: "Pour l'instant, il n'y a qu'une liste d'attente. Nous ne facturons rien pour vous inscrire et vous ne vous engagez à rien. À l'ouverture des places, nous vous écrivons avec les conditions par écrit.",
      },
      {
        q: "Ai-je besoin d'un titre de navigation ?",
        a: "Oui. On navigue sans skipper et il faut une [[Licencia de Navegación Básica (LNB)]] en cours de validité. Nous la vérifions avant chaque sortie.",
      },
      {
        q: "Combien de membres y aura-t-il par bateau ?",
        a: "Au maximum 12 en été, et seulement 4 d'entre eux avec une formule week-end, pour que réserver reste facile. En plus, il y a jusqu'à 4 places de la formule Printemps et Automne, sans juin, juillet ni août.",
      },
      {
        q: "Combien coûte le Boat Club à Blanes ?",
        a: "Les formules prévues vont de 220 à 490 euros par mois sur la saison d'avril à octobre (7 mensualités), TVA incluse, plus des frais d'inscription uniques de 500 euros. Vous pouvez payer mois par mois ou en un seul paiement avec 10 % de remise sur les mensualités. Pour le printemps et l'automne, il existe une formule à part de 190 euros par mois (4 mensualités). Tout est confirmé par écrit avant de payer.",
      },
      {
        q: "Qu'est-ce que je dois fournir ?",
        a: "Le carburant de vos sorties, le check-out au retour, rendre les clés et laisser le bateau propre. L'amarrage et l'entretien sont pris en charge par le club.",
      },
      {
        q: "Est-ce mieux que louer ?",
        a: "Cela dépend du nombre de sorties. Si vous naviguez peu dans l'année, louer à l'heure est généralement plus avantageux et nous continuons à le proposer. Le club s'adresse à ceux qui veulent sortir régulièrement.",
      },
      {
        q: "Combien de personnes peuvent venir avec moi ?",
        a: "Le bateau accueille jusqu'à 7 personnes à bord, vous compris. C'est la limite de places du bateau et elle ne peut pas être dépassée.",
      },
      {
        q: "Comment fonctionnent les réservations de week-end ?",
        a: "Seulement 4 places ont une formule week-end (Semaine complète et Duo), sur un maximum de 12 membres en été. Chacune a 1 créneau garanti chaque week-end, y compris en juin, juillet et août. On réserve au moins 24 heures à l'avance : passé ce délai, le créneau resté libre est ouvert à la location. Sauf mauvais temps ou panne.",
      },
      {
        q: "Quelle formation comprend l'inscription et qu'est-ce que le Last Call ?",
        a: "Avant de sortir seul, vous suivez 2 heures de formation pratique sur le bateau avec notre équipe, même si vous payez l'inscription à moitié prix. Ce n'est pas le cours de la licence : vous devez déjà l'avoir. Le Last Call vous permet de réserver les créneaux restés libres dans les 48 heures qui précèdent, sans utiliser aucune de vos réservations.",
      },
      {
        q: "Et si mon titre de navigation n'est pas espagnol ?",
        a: "Écrivez-nous avec les informations de votre titre et nous le vérifions avant de vous inscrire. Les titres d'autres pays sont examinés un par un.",
      },
      {
        q: "Existe-t-il une formule uniquement pour le printemps et l'automne ?",
        a: "Oui : Printemps et Automne, 190 euros par mois en 4 mensualités (avril, mai, septembre et octobre), avec des réservations en semaine et les week-ends seulement s'il reste de la place. Il y a jusqu'à 4 places, en plus des 12 membres d'été, et la formule ne comprend ni juin, ni juillet, ni août.",
      },
    ],
    waitlist: {
      title: "Liste d'attente du Boat Club",
      intro:
        "Laissez-nous vos coordonnées et nous vous écrivons à l'ouverture des places. Vous ne payez rien maintenant.",
      firstName: "Prénom",
      lastName: "Nom",
      phone: "Téléphone",
      email: "E-mail (facultatif)",
      license: "Avez-vous la Licencia de Navegación Básica (LNB) ?",
      licenseYes: "Oui, je l'ai",
      licenseNo: "Pas encore",
      planLabel: "Formule qui vous intéresse",
      planAny: "Je ne sais pas encore",
      submit: "M'inscrire",
      submitting: "Envoi en cours…",
      successTitle: "Vous êtes sur la liste",
      successText:
        "Nous vous avons inscrit sur la liste. Nous vous écrirons sur WhatsApp à l'ouverture des places.",
      error:
        "Nous n'avons pas pu l'envoyer. Vérifiez votre nom et votre téléphone, ou écrivez-nous sur WhatsApp.",
      privacy: "Nous utilisons vos données uniquement pour vous informer du Boat Club.",
      privacyLink: "Politique de confidentialité",
      close: "Fermer",
    },
  },
  captainedPage: {
    seoTitle: "Location Bateau avec Skipper Costa Brava | Blanes",
    seoDescription:
      "Excursion privée en bateau avec skipper depuis Blanes : criques, grottes et arrêt baignade vers Tossa de Mar. Jusqu'à 6 personnes, dès 265€/2h. {rating}★ sur Google.",
    heroTitle: "Location de bateau avec skipper sur la Costa Brava",
    heroSubtitle: "Votre excursion privée de Blanes à Tossa de Mar, sans permis ni expérience, dès {price} € les 2 heures.",
    heroSecondaryCta: "Un permis ? Bateaux sans skipper",
    heroImageAlt: "Bateau ancré dans une crique turquoise de la Costa Brava, baigneurs à proximité",
    heroDescription:
      "Vous n'avez qu'à profiter : notre skipper professionnel vous emmène vers des criques aux eaux claires et des grottes marines entre Blanes et Tossa de Mar, et mouille dans le meilleur recoin du jour pour que vous puissiez vous baigner. Sans permis, sans expérience et sans vous soucier de rien.",
    badgeSkipper: "Skipper professionnel inclus",
    badgeCapacity: "Jusqu'à 6 personnes",
    badgeNoLicense: "Sans permis ni expérience",
    whatIsTitle: "Qu'est-ce que l'excursion privée en bateau avec skipper",
    whatIsIntro:
      "C'est une location de bateau avec le skipper inclus : vous réservez le bateau entier pour votre groupe et un professionnel se charge de la conduite, de l'itinéraire et du mouillage. Personne à bord n'a besoin de permis bateau et le programme s'adapte à vous, pas à l'horaire d'une sortie collective.",
    cardSkipperTitle: "Le skipper connaît chaque crique",
    cardSkipperDesc:
      "Il choisit le parcours et le mouillage du jour selon le vent et l'état de la mer, et vous raconte ce que vous voyez en chemin.",
    cardCovesTitle: "Criques et grottes inaccessibles à pied",
    cardCovesDesc:
      "Des recoins de la côte entre Blanes et Tossa de Mar où l'on n'arrive que par la mer, loin des plages bondées.",
    cardSwimTitle: "Arrêt baignade",
    cardSwimDesc:
      "Mouillage dans une crique aux eaux claires avec le temps de vous baigner. Vous pouvez ajouter l'équipement de snorkeling ou une planche de paddle surf en option.",
    cardComfortTitle: "Un bateau équipé pour la sortie",
    cardComfortDesc:
      "Solarium à l'avant et à l'arrière, bimini pour l'ombre, douche d'eau douce, table et enceintes Bluetooth pour votre musique.",
    synonymsTitle: "Bateau avec skipper, excursion privée ou balade en bateau : c'est la même chose",
    synonymsBody:
      "Location de bateau avec skipper, excursion privée en bateau, balade privée en bateau ou boat tour privé sont autant de noms pour le même programme : un bateau rien que pour votre groupe avec un professionnel à la barre. Le contraire, c'est la location sans skipper, où c'est vous qui pilotez.",
    routeTitle: "L'itinéraire : de Blanes à Tossa de Mar par les criques",
    routeIntro:
      "Il n'y a pas de parcours figé : le skipper décide de la route et du mouillage selon la mer du jour. Voici l'itinéraire habituel quand le temps le permet.",
    routeStops: [
      "Port de Blanes : embarquement et départ avec votre skipper. Un parking à côté du bateau est disponible en option.",
      "Cala Sant Francesc et Santa Cristina : les premières criques aux eaux claires, à quelques minutes du port.",
      "Lloret de Mar et Fenals : plages et falaises vues depuis la mer, zone habituelle de mouillage et de baignade.",
      "Tossa de Mar et ses grottes marines : la partie la plus sauvage, avec les remparts médiévaux vus depuis l'eau (30-45 min de navigation depuis Blanes).",
    ],
    routeNote:
      "Si une crique vous fait envie, dites-le au skipper à l'embarquement : si la mer le permet, elle est intégrée à l'itinéraire.",
    includedTitle: "Ce que le prix comprend",
    includedItems: [
      "Skipper professionnel",
      "Amarrage au port de Blanes",
      "Nettoyage du bateau",
      "Assurance responsabilité civile avec couverture accidents pour les occupants",
      "TVA",
    ],
    notIncludedTitle: "Ce qui n'est pas compris",
    notIncludedItems: [
      "Le carburant : il se règle à la fin, selon la consommation réelle de la sortie",
      "Les options : glacière, équipement de snorkeling, paddle surf ou parking à côté du bateau",
    ],
    fuelNote:
      "Le carburant n'est pas compris dans le prix. Au retour au port, on refait le plein de ce qui a été consommé et vous le réglez selon la consommation réelle de votre sortie.",
    boatTitle: "Le bateau : Pacific Craft 625 Open",
    boatIntro:
      "L'excursion se fait à bord de notre plus grand bateau, un Pacific Craft 625 Open avec moteur Yamaha de 115 CV : stable, rapide et pensé pour passer la journée au soleil entre les criques.",
    boatCta: "Voir la fiche de l'excursion privée",
    specCapacityLabel: "Places",
    specEngineLabel: "Moteur",
    specLengthLabel: "Longueur",
    specDepositLabel: "Caution",
    pricingTitle: "Prix de l'excursion privée avec skipper",
    pricingIntro:
      "Le prix est par bateau, pas par personne : à 6, cela revient à environ 45€ par tête pour les 2 heures. Saison d'avril à octobre, départs entre 9h00 et 20h00.",
    pricingColDuration: "Durée",
    pricingDurations: ["2 heures", "3 heures", "4 heures"],
    seasonLow: "Avril-juin et septembre",
    seasonMid: "Juillet",
    seasonHigh: "Août",
    pricingNote:
      "Caution de 200€ restituée à la fin de la sortie. Le carburant se règle à part, selon la consommation.",
    forWhomTitle: "À qui s'adresse cette excursion",
    forWhomItems: [
      {
        title: "Célébrations et anniversaires",
        text: "Un anniversaire, une demande en mariage ou un anniversaire de mariage avec le bateau entier rien que pour vous. Dites-nous ce que vous célébrez en réservant et ajoutez la glacière en option pour emporter au frais ce qui vous fait plaisir.",
      },
      {
        title: "Familles avec enfants",
        text: "Le skipper s'occupe du bateau et vous des vôtres. Gilets et équipement de sécurité à bord, et baignade dans des criques calmes et peu profondes.",
      },
      {
        title: "Groupes d'amis",
        text: "Jusqu'à 6 personnes avec la musique en Bluetooth, double solarium et arrêts pour sauter à l'eau. La journée parfaite sans que personne ait à rester sobre à la barre.",
      },
      {
        title: "Couples",
        text: "Deux heures au coucher du soleil, mouillés face à la côte, sans personne d'autre à bord. La version privée d'une balade en bateau sur la Costa Brava.",
      },
    ],
    howToTitle: "Comment réserver votre excursion avec skipper",
    howToIntro: "De la demande à la baignade dans la première crique en cinq étapes.",
    howToSteps: [
      {
        title: "Choisissez le jour et la durée",
        text: "Sorties de 2, 3 ou 4 heures, d'avril à octobre, entre 9h00 et 20h00. En cas de doute, les 3 heures laissent le temps d'arriver tranquillement vers Tossa, baignade comprise.",
      },
      {
        title: "Envoyez votre demande",
        text: "Réservez depuis le site ou par WhatsApp. Nous vous confirmons la disponibilité et le point de rendez-vous, et le paiement se fait en personne le jour du départ.",
      },
      {
        title: "Venez au port de Blanes",
        text: "Présentez-vous une quinzaine de minutes avant avec votre pièce d'identité ou votre passeport. La caution de 200€ se dépose au port et vous est restituée à la fin.",
      },
      {
        title: "Naviguez, mouillez et baignez-vous",
        text: "Le skipper adapte l'itinéraire à la mer du jour : criques, grottes et un arrêt au mouillage pour nager là où l'eau est la meilleure.",
      },
      {
        title: "Retour au port",
        text: "Au retour, vous réglez le carburant selon la consommation réelle et nous vous rendons la caution. Il ne reste plus qu'à choisir la date de la prochaine sortie.",
      },
    ],
    vsTitle: "Avec skipper ou à la barre vous-même ?",
    vsIntro:
      "Les deux options existent dans notre flotte. La différence, c'est qui mène le bateau : dans l'excursion privée, c'est notre skipper et personne n'a besoin de titre nautique ; en louant sans skipper, le skipper, c'est vous.",
    vsCaptainedTitle: "Avec skipper : cette excursion",
    vsCaptainedText:
      "Pour qui veut déconnecter complètement, fête quelque chose ou n'a pas de titre nautique et veut arriver jusqu'aux grottes de Tossa sans limite de puissance.",
    vsSelfDriveTitle: "Sans skipper : vous pilotez",
    vsSelfDriveText:
      "Avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou un titre supérieur, vous pouvez louer nos bateaux à moteur de 80-115 CV et tracer votre propre route.",
    vsLinkLicensed: "Bateaux à moteur sans skipper (avec titre nautique)",
    vsLinkFree: "Qu'est-ce que le titulín",
    faq: [
      {
        q: "Faut-il un permis ou de l'expérience pour cette excursion ?",
        a: "Non. Le skipper professionnel est inclus et se charge de la conduite du bateau, de l'itinéraire et du mouillage. Vous n'avez qu'à monter à bord et profiter.",
      },
      {
        q: "Combien de personnes peuvent embarquer ?",
        a: "Jusqu'à 6 personnes, et le skipper ne prend aucune de vos places. La limite est stricte : la police d'assurance déclare les occupants du bateau et nous ne pouvons embarquer personne de plus.",
      },
      {
        q: "Qu'est-ce que le prix comprend ?",
        a: "Skipper professionnel, amarrage, nettoyage, TVA et assurance responsabilité civile avec couverture accidents pour les occupants. Le carburant n'est pas compris : il se règle à la fin, selon la consommation réelle de la sortie.",
      },
      {
        q: "Combien coûte l'excursion privée en bateau ?",
        a: "Dès 265€ les 2 heures d'avril à juin et en septembre, 285€ en juillet et 310€ en août. Il existe aussi des sorties de 3 heures (dès 350€) et de 4 heures (dès 420€). Le prix est par bateau, pour 6 personnes maximum.",
      },
      {
        q: "Quel itinéraire fait-on et qui le décide ?",
        a: "L'itinéraire habituel parcourt les criques entre Blanes et Tossa de Mar : Cala Sant Francesc, Santa Cristina, Fenals, Lloret et les grottes de la zone de Tossa. Le skipper choisit le parcours et le mouillage selon le vent et l'état de la mer, et il peut inclure la crique que vous lui demandez si les conditions le permettent.",
      },
      {
        q: "Peut-on se baigner et faire du snorkeling ?",
        a: "Oui. L'excursion comprend un arrêt au mouillage dans une crique pour nager. Si vous voulez du snorkeling ou du paddle surf, cela s'ajoute en option au moment de réserver.",
      },
      {
        q: "Que se passe-t-il en cas de mauvais temps ?",
        a: "Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps souscrite, vous pouvez en plus annuler vous-même avec remboursement intégral si la prévision AEMET de la veille annonce un avis côtier ou un vent de 15 nœuds ou plus.",
      },
      {
        q: "Quelle est la différence avec une location de bateau sans skipper ?",
        a: "En louant sans skipper, c'est vous qui pilotez, et pour cela il vous faut au moins la Licencia de Navegación. Dans l'excursion privée, le bateau est mené par notre skipper : personne du groupe n'a besoin de permis et vous êtes tous passagers. C'est l'option pour déconnecter complètement ou pour les groupes sans titre nautique.",
      },
    ],
    linksTitle: "Continuez à explorer",
    linksBlanes: "Location de bateaux à Blanes",
    linksTossa: "Location de bateaux à Tossa de Mar",
    linksPricing: "Tous les prix de la flotte",
    linksGarantias: "Garantie mauvais temps et caution réduite",
    linksBlogTossa: "L'itinéraire Blanes-Tossa en bateau, pas à pas",
    crossLinkLabel: "Excursion privée en bateau avec skipper",
    ctaTitle: "Réservez votre excursion privée avec skipper",
    ctaDescription:
      "Dites-nous quel jour vous voulez partir et combien vous êtes. Nous vous confirmons la disponibilité tout de suite et le paiement se fait en personne, sans encaissement en ligne.",
    ctaButton: "Réserver par WhatsApp",
  },
  shopPage: {
    gate: {
      title: 'Boutique en accès anticipé',
      subtitle: 'Nous préparons le lancement. Saisissez le mot de passe pour jeter un œil.',
      placeholder: 'Mot de passe',
      button: 'Entrer',
      error: 'Mot de passe incorrect',
    },
    seoTitle: "Boutique : t-shirts et tote bags Costa Brava Culture | Costa Brava Rent a Boat",
    seoDescription:
      "T-shirts et tote bags de la collection Costa Brava Culture, dessinés avec Laura Cabanas (Lloret de Mar). Édition limitée, paiement sécurisé et retrait gratuit au port de Blanes ou livraison en Espagne péninsulaire.",
    navLabel: "Boutique",
    hero: {
      collabBadge: "Collaboration avec Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Une collection capsule dessinée avec Laura Cabanas, créatrice de mode de Lloret de Mar : t-shirt oversize en deux couleurs et tote bag, avec l'illustration de notre bateau naviguant le long de la côte.",
      limitedNote: "Édition limitée : quand il n'y en a plus, il n'y en a plus.",
      credit: "Illustration de Laura Cabanas. Photographié dans le port de Blanes.",
      meta: "3 pièces",
      cta: "Voir les pièces",
    },
    products: {
      tee: {
        name: "T-shirt Costa Brava Culture",
        description:
          "T-shirt oversize en coton avec les logos de Costa Brava Rent a Boat et Laura Cabanas sur la poitrine et la grande illustration dans le dos.",
      },
      tote: {
        name: "Tote bag Costa Brava Culture",
        description:
          "Sac en toile bleu royal avec l'illustration Costa Brava Culture en blanc. Pour la plage, les courses ou la journée en bateau.",
      },
    },
    colors: {
      butter: "Jaune beurre",
      navy: "Bleu marine",
      royal: "Bleu royal",
    },
    colorLabel: "Couleur",
    sizeLabel: "Taille",
    viewBack: "Voir le dos",
    viewFront: "Voir le devant",
    viewEditorial: "Dans la rue",
    addToCart: "Ajouter au panier",
    outOfStock: "Épuisé",
    lowStock: "Dernières unités",
    unitsLeft: "Il en reste {n}",
    alsoIn: "Aussi en {color}",
    selectSizeFirst: "Choisissez votre taille pour continuer",
    fitNote: "Coupe oversize unisexe. Pour un rendu plus ajusté, prenez une taille en dessous.",
    trust: {
      pickup: "Retrait gratuit au port de Blanes",
      shipping: "Livraison en Espagne péninsulaire sous 3 à 7 jours",
      payment: "Paiement sécurisé par carte, Apple Pay ou Google Pay",
    },
    pack: {
      title: "Prenez les deux",
      text: "T-shirt et tote bag dans la même commande : nous déduisons le pack au paiement et la livraison à domicile est offerte.",
      saving: "Vous économisez",
      instead: "au lieu de",
      cta: "Choisir un t-shirt",
    },
    boatCta: {
      title: "Le bateau ne rentre pas dans le sac",
      text: "L'illustration vient de l'un de nos bateaux du port de Blanes, où nous louons des bateaux à moteur à l'heure et sortons avec skipper.",
      cta: "Voir les bateaux et les tarifs",
    },
    cart: {
      title: "Votre panier",
      empty: "Votre panier est vide. Ajoutez un t-shirt ou un tote bag pour commencer.",
      quantity: "Quantité",
      remove: "Retirer",
      subtotal: "Sous-total",
      added: "Ajouté au panier",
      discount: "Pack t-shirt + tote",
      freeShippingReached: "Livraison à domicile offerte",
      toFreeShipping: "Il vous manque {importe} pour la livraison offerte",
      shippingNote: "Retrait gratuit au port de Blanes ou livraison en Espagne péninsulaire (4,95 EUR). Vous choisissez au paiement.",
      checkout: "Passer la commande",
      checkoutLoading: "Préparation du paiement...",
      securePayment: "Paiement sécurisé par carte, Apple Pay ou Google Pay",
      itemUnavailable: "Certains articles de votre panier sont épuisés et ont été marqués. Retirez-les pour continuer.",
      genericError: "Impossible de lancer le paiement. Réessayez dans quelques secondes.",
      legalNote: "En payant, vous acceptez les {enlace}.",
      legalNoteLink: "conditions de vente de la boutique",
    },
    delivery: {
      title: "Livraison",
      pickupTitle: "Retrait au port de Blanes",
      pickupText:
        "Gratuit. Nous vous écrivons pour convenir du retrait ; si vous avez une sortie en bateau réservée, nous vous le remettons le jour même au port.",
      pickupLauraTitle: 'Retrait chez Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Gratuit. Recuperez votre commande a la boutique Laura Cabanas, a Carrer del Carme 5, Lloret de Mar. Nous confirmons les horaires et l\'adresse a la commande.',
      shippingTitle: "Livraison à domicile",
      shippingText: "Livraison en Espagne péninsulaire pour 4,95 EUR. Réception sous 3 à 7 jours ouvrables.",
    },
    designer: {
      title: "À propos de Laura Cabanas",
      text:
        "Laura Cabanas est créatrice de mode à Lloret de Mar. Cette capsule est née d'un été partagé sur la Costa Brava : son trait et nos bateaux, dans des pièces pensées pour porter la Méditerranée sur soi.",
      cta: "Visiter lauracabanas.com",
    },
    success: {
      title: "Commande confirmée",
      text: "Merci pour votre achat. Nous vous avons envoyé le reçu de paiement par email et nous vous écrirons pour organiser la livraison.",
      pending: "Confirmation de votre paiement...",
      cta: "Continuer les achats",
      orderLabel: "Commande",
      total: "Total payé",
      discount: "Remise pack",
    },
    cancelled: {
      title: "Paiement annulé",
      text: "Aucun débit n'a été effectué. Votre panier reste enregistré si vous souhaitez terminer votre commande.",
    },
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Comment fonctionne le retrait au port de Blanes ?",
        a: "Au paiement, choisissez l'option retrait (gratuit). Nous vous écrirons pour convenir d'un moment ; si vous avez une réservation de bateau, nous vous remettons la commande le jour de votre sortie au même port.",
      },
      {
        q: "Livrez-vous en dehors de l'Espagne ?",
        a: "Pour l'instant nous livrons uniquement en Espagne péninsulaire (4,95 EUR, livraison sous 3 à 7 jours ouvrables). Si vous êtes en vacances dans la région, le retrait au port de Blanes est gratuit.",
      },
      {
        q: "Quelle est la coupe du t-shirt ?",
        a: "C'est une coupe oversize unisexe. Si vous le préférez plus ajusté, nous vous conseillons de prendre une taille en dessous de votre taille habituelle.",
      },
      {
        q: "Qui est derrière le design ?",
        a: "La collection Costa Brava Culture est dessinée avec Laura Cabanas, créatrice de mode de Lloret de Mar, en collaboration avec Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'Avec capitaine',
      licensed: 'Avec permis',
      noLicense: 'Sans permis',
    },
    pages: {
      barcelona: {
        title: 'Bateaux pour votre escapade depuis Barcelone',
        description: 'À 1 h en voiture ou en train R1, le port de Blanes est l\'option la plus proche pour louer un bateau sur la Costa Brava : bateaux avec la Licencia de Navegación ou excursion privée avec skipper.',
      },
      lloret: {
        title: 'Bateaux populaires pour votre itinéraire vers Lloret de Mar',
        description: 'Les bateaux que nous louons le plus pour la route vers Lloret : avec la Licencia de Navegación vous atteignez la plage de Lloret et au-delà, et avec un skipper aucun permis n\'est nécessaire. Jusqu\'à 7 personnes selon le bateau.',
      },
      blanes: {
        title: 'Bateaux populaires au Port de Blanes',
        description: 'Toute la flotte part du même port de Blanes : bateaux pour 6-7 personnes avec la Licencia de Navegación et l\'excursion privée avec skipper. Voici les plus réservés.',
      },
      malgrat: {
        title: 'Bateaux populaires à louer depuis le Port de Blanes',
        description: "À 10 minutes de Malgrat de Mar. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      santaSusanna: {
        title: 'Bateaux populaires à louer depuis le Port de Blanes',
        description: "À 15 minutes de Santa Susanna. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      calella: {
        title: 'Bateaux populaires à louer depuis le Port de Blanes',
        description: "À 20 minutes de Calella. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      pineda: {
        title: 'Bateaux populaires à louer depuis le port de Blanes',
        description: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      palafolls: {
        title: 'Bateaux populaires à louer depuis le port de Blanes',
        description: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      tordera: {
        title: 'Bateaux populaires à louer depuis le port de Blanes',
        description: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Voici les bateaux qui vous emmènent à Lloret et à Tossa de Mar.",
      },
      tossa: {
        title: 'Bateaux pour votre itinéraire vers Tossa de Mar',
        description: "Voici les bateaux qui vont jusqu'à Tossa de Mar : avec la Licencia de Navegación, qui s'obtient en 1 jour, sans examen, ou avec notre excursion privée avec capitaine, sans aucun permis.",
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Costa Brava',
    destLloret: 'Lloret de Mar - 25 min',
    destTossa: 'Tossa de Mar - 45 min',
    destBlanesCoves: 'Criques de Blanes',
    whyRentImgAlt: 'Amis profitant d\'une journée en bateau avec snorkeling sur la Costa Brava',
    coastBreakImgAlt: 'Bateau ancré dans une crique aux eaux cristallines de la Costa Brava',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Ai-je besoin d\'un permis pour louer un bateau à Blanes ?',
          answer: "Oui. Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis pour piloter tout bateau à moteur de location. La Licencia de Navegación, le titulín, suffit : on l'obtient en 1 jour, sans examen. Si vous ne l'avez pas, réservez l'excursion privée avec skipper : il pilote, vous profitez.",
        },
        {
          question: 'Combien coûte la location d\'un bateau au Port de Blanes ?',
          answer: 'Les bateaux avec Licencia de Navegación se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € en basse saison (avril-juin, septembre-octobre), et l\'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). TVA, amarrage, nettoyage et assurance inclus ; le carburant se paie à part.',
        },
        {
          question: 'Où puis-je aller en bateau depuis Blanes ?',
          answer: 'Depuis le Port de Blanes, vous pouvez visiter Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min) et Tossa de Mar (45 min). Les bateaux avec permis ont une plus grande autonomie pour des destinations plus éloignées.',
        },
        {
          question: 'Y a-t-il un parking près du Port de Blanes ?',
          answer: 'Oui. Il y a un parking gratuit à côté du Port de Blanes. Vous trouverez également des restaurants, des boutiques nautiques et une station-service dans la zone portuaire.',
        },
        {
          question: 'Quelle est la meilleure période pour louer un bateau à Blanes ?',
          answer: 'La saison s\'étend d\'avril à octobre. Juin et septembre offrent les meilleurs prix et moins d\'affluence. Août est la haute saison avec les meilleures conditions en mer mais des prix plus élevés.',
        },
        {
          question: 'Peut-on louer un bateau à Blanes le jour même ?',
          answer: 'Oui, nous acceptons les réservations de dernière minute s\'il y a de la disponibilité. Contactez-nous par WhatsApp au +34 611 500 372 pour vérifier la disponibilité le jour même.',
        },
        {
          question: 'Est-ce sûr de naviguer depuis Blanes si c\'est ma première fois ?',
          answer: 'Oui. Avec l\'excursion privée avec skipper, vous naviguez avec un professionnel à bord. Si vous pilotez, c\'est avec la Licencia de Navegación et, avant le départ, nous vous expliquons le bateau, le mouillage et l\'équipement de sécurité. Tous les bateaux ont des gilets de sauvetage et du matériel d\'urgence.',
        },
        {
          question: 'Comment me rendre au Port de Blanes ?',
          answer: 'Le Port de Blanes se trouve à 60 km de Barcelone (1h en voiture par la A-2/C-32/AP-7, sortie 9 direction Blanes), 35 km de Gérone (40 min par l\'AP-7 sortie 9) et à 100 km de la frontière française. En train, ligne R1 de Rodalies depuis Barcelone-Sants (1h 30 min jusqu\'à la gare de Blanes, puis 10 min en bus L2 ou taxi jusqu\'au port). Aéroport le plus proche : Girona-Costa Brava (35 km, 30 min).',
        },
        {
          question: 'Y a-t-il des commerces ou restaurants au Port de Blanes ?',
          answer: 'Oui. La zone portuaire de Blanes compte plusieurs restaurants avec terrasse face à la mer (spécialité riz et poisson frais), une petite supérette pour les provisions, un magasin nautique, une station-service, toilettes publiques et douches. La plage du centre de Blanes est juste à côté du port. Après la sortie en bateau vous pouvez manger au port ou monter au vieux centre de Blanes (10 min à pied).',
        },
      ],
      hero: {
        title: 'Location de Bateaux à Blanes',
        subtitle: "Location de bateaux directement au port de Blanes. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper : bateaux pour 6-7 personnes et excursion privée jusqu'à 6. Parking gratuit à 100 m de l'amarrage. D'ici vous naviguez vers Sa Palomera (5 min), Cala Sant Francesc (8 min), Cala Treumal (15 min), Lloret de Mar (15-25 min) et Tossa de Mar (30-45 min).",
        badgePort: 'Port de Blanes',
        badgeCapacity: 'Jusqu\'à 7 personnes',
        badgeDuration: 'Durée 2h-8h',
        imageAlt: 'Crique aux eaux turquoise près du Port de Blanes, point de départ de la flotte',
      },
      sections: {
        whyBlanesTitle: 'Pourquoi choisir Blanes pour votre location de bateau ?',
        strategicLocation: 'Emplacement Stratégique',
        strategicLocationDesc: 'Blanes est la porte sud de la Costa Brava, avec un accès direct aux criques les plus spectaculaires. Depuis le Port de Blanes, vous pouvez naviguer vers le nord jusqu\'à Lloret de Mar ou vers le sud en explorant la côte jusqu\'à Malgrat de Mar.',
        safePorts: 'Port Sûr et Complet',
        safePortsDesc: 'Le Port de Blanes offre toutes les commodités : parking, restaurants, magasins nautiques, carburant et services. Un point de départ parfait pour votre aventure maritime.',
        accessibleCoves: 'Criques Accessibles',
        accessibleCovesDesc: 'Depuis Blanes, vous avez un accès facile à Cala Brava, Cala Sant Francesc, les plages de Lloret et de nombreuses criques vierges. Distances courtes, plus de temps pour profiter.',
        allLevels: 'Pour Tous les Niveaux',
        allLevelsDesc: 'Que ce soit votre première fois ou que vous soyez un navigateur expérimenté, Blanes offre des eaux calmes pour les débutants et des itinéraires passionnants pour les aventuriers.',
        destinationsTitle: 'Destinations Principales depuis Blanes',
        calaBrava: 'Cala Brava',
        calaBravaTime: '15 minutes de navigation',
        calaBravaDesc: 'Crique vierge aux eaux cristallines. Parfaite pour la plongée libre et la détente.',
        lloretDeMar: 'Lloret de Mar',
        lloretTime: '25 minutes de navigation',
        lloretDesc: 'Plages animées avec bars de plage et activités nautiques.',
        calaSantFrancesc: 'Cala Sant Francesc',
        calaSantFrancescTime: '10 minutes de navigation',
        calaSantFrancescDesc: 'Crique protégée idéale pour les familles avec de jeunes enfants.',
        servicesTitle: 'Services au Port de Blanes',
        portAmenities: 'Commodités du Port',
        freeParking: 'Parking gratuit disponible',
        fuelStation: 'Station de carburant maritime',
        restaurants: 'Restaurants et cafés',
        nauticalShops: 'Magasins nautiques',
        howToGet: 'Comment y Accéder',
        fromBarcelona: 'Depuis Barcelone : AP-7 direction Gérone, sortie Blanes (60 min)',
        fromGirona: 'Depuis Gérone : N-II direction Blanes (45 min)',
        fromFrance: 'Depuis la France : AP-7 direction Barcelone, sortie Blanes',
        publicTransport: 'Transports en commun : Train RENFE ligne R1 jusqu\'à Blanes',
        ctaTitle: 'Prêt à explorer depuis Blanes ?',
        ctaDescription: 'Réservez votre bateau et découvrez les plus belles criques de la Costa Brava',
        ctaButton: 'Réserver depuis Blanes',
        mapTitle: 'Emplacement - Port de Blanes',
        fleetTitle: 'Notre Flotte au Port de Blanes',
        fleetIntro: 'Notre flotte est amarrée au port de Blanes, prête à naviguer d\'avril à octobre. Depuis le 1er octobre 2026, on loue avec un permis : 3 bateaux avec permis (Mingolla Brava 19, Trimarchi 57S et Pacific Craft 625, pour 6-7 personnes) que vous pilotez avec la Licencia de Navegación, et une excursion privée avec skipper pour ceux qui préfèrent ne pas tenir la barre. Tous les bateaux sont contrôlés chaque jour et assurés en responsabilité civile.',
        fleetNoLicense: 'Sans permis',
        fleetLicense: 'Avec permis',
        fleetFrom: 'A partir de',
        fleetViewDetails: 'Voir détails',
        guideTitle: 'Guide Complet : Louer un Bateau à Blanes',
        guideRequirementsTitle: 'Conditions pour louer un bateau',
        guideRequirementsText: "Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis nautique pour piloter un bateau à moteur de location. La Licencia de Navegación suffit (le titulín : on l'obtient en 1 jour, sans examen) ; PNB, PER ou équivalents européens sont aussi valables. Vous devez aussi avoir plus de 18 ans et présenter une pièce d'identité ou un passeport. Avant le départ, nous vous expliquons le bateau, le mouillage et l'équipement de sécurité. Sans permis, l'excursion privée avec skipper ne l'exige pas.",
        guideSeasonTitle: 'Saison et horaires',
        guideSeasonText: 'La saison de navigation à Blanes s\'étend d\'avril à octobre. Nous proposons trois créneaux : matin (9h-13h), après-midi (14h-18h) et journée complète (9h-18h). Juin et septembre sont idéaux : températures agréables, mer calme et moins de monde. Juillet et août sont en haute saison avec les meilleures conditions de baignade mais une demande plus forte.',
        guideIncludedTitle: 'Ce qui est inclus',
        guideIncludedText: 'La location comprend la TVA, l\'amarrage, le nettoyage, l\'assurance responsabilité civile, l\'équipement de sécurité homologué (gilets de sauvetage, extincteur, fusées) et une échelle de bain. Le carburant n\'est inclus sur aucun bateau : il se paie à part selon la consommation réelle.',
        guideBookingTitle: 'Comment réserver',
        guideBookingText: 'Vous pouvez réserver de trois manières : sur notre site (nous confirmons par WhatsApp en moins de 2 heures), par WhatsApp au +34 611 500 372 en espagnol, anglais et catalan, ou directement au Port de Blanes sous réserve de disponibilité.',
        pricingTitle: 'Prix de Location de Bateaux à Blanes 2026',
        pricingIntro: 'Nos tarifs varient selon la saison et la durée de location. Tous les prix incluent la TVA, l\'amarrage et le nettoyage.',
        pricingSeasons: 'Basse saison : avril-juin et septembre-octobre. Moyenne saison : juillet. Haute saison : août. Un supplément de 15% s\'applique les week-ends.',
        pricingBoatCol: 'Bateau',
        pricingCapacityCol: 'Capacité',
        pricingLowCol: 'Basse Saison (2h)',
        pricingHighCol: 'Haute Saison (2h)',
        pricingFuelNote: '* Le carburant n\'est inclus sur aucun bateau et se paie à part.',
        pricingFullDetails: 'Voir tous les tarifs et durées',
        experiencesTitle: 'Expériences Populaires depuis Blanes',
        expSnorkelTitle: 'Snorkeling à Cala Brava',
        expSnorkelDesc: 'Naviguez 15 minutes jusqu\'à Cala Brava et découvrez ses fonds marins. Eaux cristallines avec une visibilité jusqu\'à 15 mètres, idéales pour observer les poissons de roche et les poulpes. Location de masque et tuba pour seulement 7,50 €.',
        expSunsetTitle: 'Sortie au coucher de soleil',
        expSunsetDesc: 'Réservez le dernier créneau de l\'après-midi et profitez du coucher de soleil en mer. La lumière dorée sur les falaises de la Costa Brava est un spectacle inoubliable. Idéal pour les couples.',
        expTossaTitle: 'Excursion à Tossa de Mar',
        expTossaDesc: 'Avec le titulín ou avec un skipper, naviguez 30-45 min vers le nord jusqu\'à la Vila Vella de Tossa de Mar, en longeant criques cachées et falaises spectaculaires. Mouillez face aux remparts médiévaux et baignez-vous dans une eau turquoise.',
        expFishingTitle: 'Pêche sportive',
        expFishingDesc: 'Les eaux au large de Blanes sont riches en daurades, bars et sars. Partez tôt, ancrez sur les fonds rocheux entre Blanes et Lloret et profitez d\'une journée de pêche sur la Costa Brava.',
        nearbyTownsTitle: 'Villes proches du Port de Blanes',
        nearbyTownsIntro: 'Les touristes séjournant sur la côte du Maresme peuvent facilement rejoindre le Port de Blanes :',
        nearbyTownsMalgratTime: '10 min',
        nearbyTownsSantaSusannaTime: '15 min',
        nearbyTownsCalellaTime: '20 min en voiture',
        nearbyTownsConjunction: 'et',
        nearbyTownsTransport: 'Également accessible en train RENFE ligne R1.',
        crossLinksTitle: 'Découvrez nos services au départ de Blanes',
        crossLinkCostaBrava: 'Explorer toute la Costa Brava en bateau',
        crossLinkLicenseFree: 'Sans permis : ce qui change au 1er octobre',
        crossLinkLicensed: 'Bateaux avec permis à Blanes',
        crossLinkPricing: 'Prix et tarifs par saison',
        crossLinkLloret: 'Excursion en bateau à Lloret de Mar',
        crossLinkTossa: 'Naviguez jusqu\'à Tossa de Mar',
        mapIframeTitle: 'Carte de localisation - Port de Blanes',
      },
      schema: {
        name: 'Location de Bateaux à Blanes, Costa Brava',
        description: 'Location de bateaux à Blanes avec la Licencia de Navegación ou avec skipper. Port de Blanes, Costa Brava. Bateaux jusqu\'à 7 personnes.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Ai-je besoin d\'un permis ou d\'expérience pour aller à Lloret en bateau ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Avec le titulín, vous pilotez jusqu'à la plage de Lloret en 15-25 minutes environ ; avec l'excursion privée avec skipper, ni permis ni expérience ne sont nécessaires.",
        },
        {
          question: 'Jusqu\'où puis-je aller en bateau de Blanes vers Lloret ?',
          answer: 'Avec la Licencia de Navegación, vous accédez à toute la côte de Lloret : les 7 criques entre Blanes et la plage de Fenals, la plage de Lloret centre, Cala Banys et Cala Canyelles, et vous pouvez continuer jusqu\'à Tossa de Mar. Jusqu\'au 30 septembre 2026, les bateaux sans permis devaient s\'arrêter à Fenals ; cette formule n\'existe plus.',
        },
        {
          question: 'Combien coûte la location d\'un bateau pour aller à Lloret ?',
          answer: 'Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € (basse saison), et l\'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.',
        },
        {
          question: 'Puis-je aller jusqu\'à Tossa de Mar en passant par Lloret ?',
          answer: 'Oui. Tossa se trouve à environ 4-5 milles au nord de Fenals. Depuis Blanes, vous y êtes en 30-45 minutes avec un bateau pour la Licencia de Navegación (LN) ou, sans permis, avec l\'excursion privée avec capitaine.',
        },
        {
          question: 'Que se passe-t-il si la mer est mauvaise ?',
          answer: 'Si les prévisions indiquent >20 nœuds soutenus ou une alerte pour vagues >1,5 m, nous ne sortons pas et vous choisissez : nouvelle date sans frais, bon valable 12 mois ou remboursement intégral. Le tronçon Blanes-Fenals est protégé de la Tramontane par la côte elle-même, ce qui en fait l\'un des plus sûrs pour les débutants, même par vent du nord.',
        },
        {
          question: 'Comment aller de Lloret de Mar au Port de Blanes ?',
          answer: 'En voiture, 10 minutes par la GI-682 (parking gratuit à 100 m du port). En bus, la ligne Lloret-Blanes prend environ 20 minutes. En taxi, le trajet coûte environ 15-18 €. Il n\'y a pas de base de location dans Lloret : tous les départs se font depuis le Port de Blanes.',
        },
        {
          question: 'Quelles criques verrai-je sur la route en bateau vers Lloret ?',
          answer: 'En quittant le port de Blanes, vous passerez par Cala Sant Francesc, Sa Forcanera, la plage de Santa Cristina, Cala Treumal et Cala Sa Boadella avant d\'arriver à la plage de Fenals. Ce sont les criques les plus photographiées du sud de la Costa Brava et, après Fenals, la route continue jusqu\'à la plage de Lloret centre.',
        },
      ],
      hero: {
        title: 'Location de Bateaux à Lloret de Mar : Route depuis Blanes avec Permis ou Skipper',
        subtitle: "Du port de Blanes à la plage de Lloret, avec sept criques sauvages de la Costa Brava en chemin. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
        badgeFrom: 'Depuis le Port de Blanes',
        badgeTime: '15-25 min de navigation',
        badgeCapacity: 'Jusqu\'à 7 personnes par bateau',
      },
      sections: {
        whyLloretTitle: 'Pourquoi visiter Lloret de Mar en bateau ?',
        uniquePerspective: 'Perspective Unique',
        uniquePerspectiveDesc: 'Voir Lloret de Mar depuis la mer vous offre une perspective complètement différente. Contemplez ses falaises emblématiques, ses criques cachées et la célèbre sculpture de "La Femme du Marin" depuis l\'eau.',
        spectacularBeaches: 'Plages Spectaculaires',
        spectacularBeachesDesc: 'Lloret possède certaines des meilleures plages de la Costa Brava : Playa de Lloret, Cala Boadella, Santa Cristina et Cala Treumal. Chacune avec son charme particulier.',
        vibrantAtmosphere: 'Ambiance Vibrante',
        vibrantAtmosphereDesc: 'Lloret de Mar est célèbre pour son ambiance animée, ses bars de plage, ses restaurants avec vue sur la mer et une large offre de divertissements. Parfait pour différents types de visiteurs.',
        easyAccess: 'Accès Facile en Bateau',
        easyAccessDesc: 'Seulement 25 minutes de navigation depuis Blanes jusqu\'à Lloret. Vous pouvez mouiller près des plages principales ou explorer les criques les plus isolées avant d\'arriver au centre.',
        beachesTitle: 'Principales Plages et Criques de Lloret de Mar',
        playaLloret: 'Playa de Lloret',
        playaLloretSub: 'Plage principale - 1,5 km',
        playaLloretDesc: 'La plage principale de Lloret avec tous les services, restaurants et ambiance animée.',
        calaBoadella: 'Cala Boadella',
        calaBoadellaSub: 'Crique naturiste',
        calaBoadellaDesc: 'Crique tranquille et naturiste au sud de Lloret, idéale pour ceux qui recherchent la tranquillité.',
        santaCristina: 'Santa Cristina',
        santaCristinaSub: 'Plage familiale',
        santaCristinaDesc: 'Belle plage familiale avec des ermitages et d\'excellentes vues. Moins fréquentée que la principale.',
        whatToDoTitle: 'Que Faire à Lloret de Mar',
        entertainment: 'Divertissements et Loisirs',
        nightlife: 'Discothèques et vie nocturne',
        restaurantsSea: 'Restaurants en bord de mer',
        waterSports: 'Sports nautiques',
        santaClotildeMirador: 'Belvédère de Santa Clotilde',
        pointsOfInterest: 'Points d\'Intérêt',
        mujerMarinera: 'Sculpture "La Femme du Marin"',
        castilloSantJoan: 'Château de Sant Joan',
        jardinesSantaClotilde: 'Jardins de Santa Clotilde',
        sportsMarina: 'Port de plaisance',
        navigationTipsTitle: 'Conseils de Navigation vers Lloret',
        recommendedRoute: 'Itinéraire Recommandé',
        recommendedRouteDesc: 'Depuis le Port de Blanes, dirigez-vous vers le nord en longeant la côte. Vous passerez par Cala Sant Francesc et S\'Abanell avant d\'arriver à Lloret. Restez toujours en vue de la côte.',
        bestTimes: 'Meilleurs Horaires',
        bestTimesDesc: 'Le matin (9h00-12h00) pour éviter la foule. L\'après-midi (16h00-19h00) pour profiter de l\'ambiance plus animée. Évitez les week-ends en haute saison si vous recherchez la tranquillité.',
        whereToAnchor: 'Où Mouiller',
        whereToAnchorDesc: 'Playa de Lloret : zone autorisée pour les embarcations de plaisance (balisée). Cala Boadella : mouillage libre en respectant les baigneurs. Santa Cristina : mouillage dans la zone sud de la plage.',
        safety: 'Sécurité',
        safetyDesc: 'Lloret peut avoir plus de trafic maritime. Maintenez une distance de sécurité avec les autres embarcations. Respectez les zones de baignade et les bouées de signalisation.',
        ctaTitle: 'Prêt pour votre Excursion à Lloret de Mar ?',
        ctaDescription: 'Réservez votre bateau depuis le Port de Blanes et découvrez les meilleures plages de Lloret de Mar en toute liberté et confort.',
        ctaButton: 'Réserver une Excursion à Lloret',
        crossLinkingText: 'Nous proposons également nos services aux touristes séjournant à <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> et <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Depuis ces villages de la côte du Maresme, le Port de Blanes est accessible en 10-20 minutes en voiture.',
        relatedTitle: 'Services et destinations associés',
        relatedLicenseFree: 'Sans permis : ce qui change au 1er octobre',
        relatedPricing: 'Voir les tarifs par saison',
        relatedTossa: 'Poursuivez la route jusqu\'à Tossa de Mar',
        relatedCostaBrava: 'Location de bateaux sur la Costa Brava',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Puis-je aller à Tossa de Mar en bateau depuis Blanes ?',
          answer: 'Oui. Avec la Licencia de Navegación (LN), le titulín d\'1 jour sans examen, vous pilotez l\'un de nos bateaux avec permis jusqu\'à Tossa en 30-45 minutes. Sans permis, réservez l\'excursion privée avec capitaine. Depuis le 1er octobre 2026, les bateaux sans permis ne se louent plus.',
        },
        {
          question: 'Combien de temps faut-il en bateau de Blanes à Tossa ?',
          answer: 'Entre 30 et 45 minutes depuis le Port de Blanes. 7 milles de côte spectaculaire avec des falaises et des criques sauvages.',
        },
        {
          question: 'Combien coûte l\'Excursion Privée avec Capitaine à Tossa ?',
          answer: 'Pacific Craft 625 avec skipper professionnel, 4 h maximum, jusqu\'à 6 personnes (plus le skipper). À partir de {excursionBaja4h} € les 4 heures en basse saison (avril-juin, septembre-clôture). TVA, skipper, amarrage, nettoyage et assurance inclus. Carburant en sus.',
        },
        {
          question: 'Combien coûte la location pour Tossa avec la Licencia de Navegación (LN) ?',
          answer: 'Formules fixes 2 h / 4 h / 8 h, sans skipper. À partir de {licBaja2h} € (2 h basse saison) avec les bateaux avec permis. 3 paliers saisonniers. Caution 500 €. TVA, amarrage, nettoyage et assurance inclus ; carburant en sus.',
        },
        {
          question: 'Puis-je débarquer dans le village de Tossa depuis le bateau ?',
          answer: 'Il n\'y a pas d\'amarrage touristique public à Tossa. Il est possible de mouiller dans les criques proches comme Cala Llevadó, Mar d\'en Roig ou Cala Pola.',
        },
        {
          question: 'Vaut-il la peine d\'aller à Tossa en bateau si je n\'ai pas de permis ?',
          answer: 'Oui, grâce à l\'Excursion Privée avec Capitaine (Pacific Craft 625, 4 h, à partir de {excursionBaja4h} €). C\'est la seule option sans besoin de permis.',
        },
      ],
      hero: {
        title: 'Excursions en Bateau à Tossa de Mar',
        subtitle: 'Découvrez le plus beau village médiéval de la Costa Brava depuis le Port de Blanes. 30-45 min de navigation jusqu\'à la célèbre Vila Vella de Tossa de Mar.',
        badgeFrom: 'Depuis le Port de Blanes',
        badgeTime: '30-45 min de navigation',
        badgeCapacity: '4-7 personnes',
      },
      sections: {
        whyTossaTitle: 'Pourquoi visiter Tossa de Mar en bateau ?',
        jewelCostaBrava: 'Le Joyau de la Costa Brava',
        jewelCostaBravaDesc: 'Tossa de Mar est considéré comme l\'un des plus beaux villages d\'Espagne. Sa célèbre Vila Vella (vieille ville) fortifiée du XIIe siècle est unique sur toute la Costa Brava et offre des vues spectaculaires depuis la mer.',
        historicHeritage: 'Patrimoine Historique',
        historicHeritageDesc: 'Les murailles médiévales qui entourent la Vila Vella sont classées Monument Historique-Artistique National. Depuis la mer, vous aurez la meilleure perspective de cette forteresse du XIIIe siècle qui protégeait la côte des pirates et des envahisseurs.',
        paradisiacalCoves: 'Criques Paradisiaques',
        paradisiacalCovesDesc: 'Tossa possède certaines des criques les plus vierges et cristallines de la Costa Brava : Cala Pola, Cala Bona, Cala d\'es Codolar. Beaucoup ne sont accessibles que par la mer, parfaites pour mouiller et profiter en toute intimité.',
        panoramicNavigation: 'Navigation Panoramique',
        panoramicNavigationDesc: '30-45 min de navigation le long de la côte vous permettra de voir des falaises, des criques secrètes, et la silhouette de Tossa grandissant à l\'horizon jusqu\'à révéler toute sa majesté. Une expérience inoubliable.',
        attractionsTitle: 'Principales Attractions de Tossa de Mar',
        vilaVella: 'Vila Vella',
        vilaVellaSub: 'XIIe siècle - Patrimoine National',
        vilaVellaDesc: 'Cité médiévale fortifiée avec murailles, tours et ruelles pavées. Vue spectaculaire depuis la mer.',
        playaGrande: 'Playa Grande',
        playaGrandeSub: 'Plage principale',
        playaGrandeDesc: 'Grande plage de sable doré protégée par les murailles médiévales. Parfaite pour mouiller à proximité.',
        virginCoves: 'Criques Vierges',
        virginCovesSub: 'Accessibles uniquement par la mer',
        virginCovesDesc: 'Cala Pola, Cala Bona, Es Codolar. Eaux cristallines et tranquillité absolue.',
        whatToDoTitle: 'Que Faire à Tossa de Mar',
        cultureHistory: 'Culture et Histoire',
        exploreVilaVella: 'Parcourir la Vila Vella médiévale',
        climbWalls: 'Monter sur les murailles et les tours',
        municipalMuseum: 'Musée Municipal',
        tossaLighthouse: 'Phare de Tossa',
        natureRelax: 'Nature et Détente',
        diveCrystalWaters: 'Plonger dans des eaux cristallines',
        anchorSecretCoves: 'Mouiller dans des criques secrètes',
        coastalPaths: 'Sentiers côtiers',
        sunsetFromSea: 'Couchers de soleil depuis la mer',
        navigationTipsTitle: 'Conseils de Navigation vers Tossa',
        recommendedRoute: 'Itinéraire Recommandé',
        recommendedRouteDesc: 'Depuis le Port de Blanes, naviguez vers le nord en passant par Lloret de Mar. Continuez en longeant la côte jusqu\'à apercevoir les tours médiévales de Tossa. La silhouette de la Vila Vella est reconnaissable de loin.',
        bestSeason: 'Meilleure Période',
        bestSeasonDesc: 'Mai à octobre. Les mois de juin et septembre offrent le meilleur équilibre : beau temps, mer calme et moins de monde. Évitez août si vous recherchez la tranquillité.',
        anchoringZones: 'Zones de Mouillage',
        anchoringZonesDesc: 'Playa Grande : zone autorisée pour les embarcations de plaisance. Cala Pola : mouillage libre dans des eaux cristallines. Es Codolar : crique vierge idéale pour passer la journée. Maintenez une distance avec les zones de baignade balisées.',
        safeNavigation: 'Navigation en Sécurité',
        safeNavigationDesc: 'Rejoindre Tossa nécessite une bonne planification. Consultez la météo, emportez suffisamment de carburant et d\'eau. Respectez les vitesses en zones côtières et gardez la côte toujours en vue.',
        ctaTitle: 'Prêt à Découvrir Tossa de Mar ?',
        ctaDescription: 'Réservez votre bateau depuis le Port de Blanes et vivez l\'expérience unique d\'arriver par la mer au plus beau village médiéval de la Costa Brava.',
        ctaButton: 'Réserver une Excursion à Tossa',
        warningTitle: 'Deux façons d\'aller à Tossa depuis Blanes',
        warningBody: "Depuis le 1er octobre 2026, les bateaux sans permis ne se louent plus. Pour aller à Tossa depuis Blanes, vous avez deux options : (1) location sans skipper avec la Licencia de Navegación (forfaits 2 h / 4 h / 8 h dès {licBaja2h} € avec Mingolla Brava 19, Trimarchi 57S ou Pacific Craft 625, TVA, amarrage, nettoyage et assurance inclus ; carburant et caution de 500 € en sus), ou (2) l'<a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Excursion Privée avec Capitaine</a> (Pacific Craft 625 + skipper, 4 h maximum, jusqu'à 6 pers., dès {excursionBaja4h} € les 4 heures avec TVA, skipper, amarrage, nettoyage et assurance inclus ; carburant en sus). Si vous n'avez pas encore le permis, la Licencia de Navegación s'obtient en 1 jour, sans examen.",
        crossLinkingText: 'Nous offrons également nos services aux touristes séjournant à <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> et <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Depuis ces villes de la côte du Maresme, le Port de Blanes est accessible en 10-20 minutes en voiture.',
        relatedTitle: 'Services et destinations associés',
        relatedCostaBrava: 'Plus de destinations en Costa Brava',
        relatedLicensed: 'Bateaux avec permis pour rejoindre Tossa',
        relatedPricing: 'Consultez les tarifs et saisons',
        relatedLloret: 'Itinéraire intermédiaire : Lloret de Mar en bateau',
        relatedBlanes: 'Port de départ : Blanes',
      },
    },
    malgrat: {
      hero: {
        title: 'Location de Bateaux près de Malgrat de Mar',
        subtitle: 'En vacances à Malgrat de Mar ? Le Port de Blanes est à seulement 10 minutes en voiture. Louez un bateau et découvrez les plus belles criques de la Costa Brava.',
        badgeDistance: '8 km de Blanes',
        badgeTime: '10 min en voiture',
        badgeBeach: 'Plage familiale',
        imageAlt: 'Crique de la Costa Brava avec falaises et pins, à 25 minutes en bateau du Port de Blanes',
      },
      sections: {
        whyRentTitle: 'Pourquoi louer un bateau depuis Blanes ?',
        closestPort: 'Le Port le Plus Proche',
        closestPortDesc: 'Blanes est le port de plaisance le plus proche de Malgrat de Mar, à seulement 10 minutes par la N-II. Bateaux avec permis et excursion avec skipper, prêts à appareiller avec tout le confort.',
        varietyBoats: 'Avec Permis ou Skipper',
        varietyBoatsDesc: "Bateaux pour 6-7 personnes que vous pilotez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen), ou excursion privée avec skipper jusqu'à 6 personnes.",
        fuelIncluded: 'Prix Clairs',
        fuelIncludedDesc: 'Forfaits de 2, 4 ou 8 heures, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part selon la consommation réelle.',
        noExperience: 'Sans Permis ? Partez avec un Skipper',
        noExperienceDesc: 'Si vous n\'avez jamais navigué, l\'excursion privée avec skipper est faite pour vous : vous profitez des criques et il pilote. Et pour prendre la barre, le titulín s\'obtient en 1 jour, sans examen.',
        townAttractionsTitle: 'Que Voir à Malgrat de Mar',
        attraction1: 'Plage de Malgrat',
        attraction1Desc: 'Grande plage de sable doré avec tous les services. Idéale pour les familles.',
        attraction2: 'Parc Francesc Macià',
        attraction2Desc: 'Grand parc urbain avec jardins et aires de jeux. Parfait pour se promener.',
        attraction3: 'Promenade Maritime',
        attraction3Desc: 'Promenade en bord de mer avec restaurants et vues sur la Méditerranée.',
        howToGetTitle: 'Comment Arriver au Port de Blanes',
        byCar: 'En Voiture',
        byCarDesc: 'Depuis Malgrat, prenez la N-II direction Blanes. 8 km, environ 10 minutes.',
        byTaxi: 'En Taxi',
        byTaxiDesc: 'Taxi depuis Malgrat au Port de Blanes : environ 12-15 €, 10 minutes.',
        byPublicTransport: 'En Transport Public',
        byPublicTransportDesc: 'Train RENFE ligne R1 depuis Malgrat à Blanes (5 min, toutes les 30 min). De la gare, 15 min à pied.',
        parkingAtBlanes: 'Parking à Blanes',
        parkingAtBlanesDesc: 'Parking gratuit disponible près du Port de Blanes. En été, arrivez tôt.',
        boatDestinationsTitle: 'Explorer en Bateau depuis Blanes',
        boatDestinationsDesc: 'Naviguez vers Lloret de Mar (25 min) et Tossa de Mar (30-45 min), en découvrant des criques comme Cala Sant Francesc et Cala Brava.',
        ctaTitle: 'Depuis Malgrat ? Votre Bateau Vous Attend à Blanes',
        ctaDescription: 'À seulement 10 minutes en voiture. Réservez et découvrez la Costa Brava.',
        ctaButton: 'Réserver un Bateau depuis Blanes',
      },
      faqItems: [
        {
          question: 'À quelle distance se trouve Malgrat de Mar du Port de Blanes ?',
          answer: 'Malgrat de Mar se trouve à seulement 8 km du Port de Blanes, environ 10 minutes en voiture par la N-II. Vous pouvez également y accéder en train RENFE ligne R1 en seulement 5 minutes.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Ai-je besoin d\'un permis de navigation ?',
          answer: "Oui. Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis pour piloter tout bateau à moteur de location. La Licencia de Navegación, le titulín, suffit : on l'obtient en 1 jour, sans examen. Si vous ne l'avez pas, réservez l'excursion privée avec skipper : il pilote, vous profitez.",
        },
        {
          question: 'Y a-t-il un parking au Port de Blanes ?',
          answer: 'Oui, il y a un parking gratuit disponible près du Port de Blanes. En haute saison, nous recommandons d\'arriver tôt pour assurer une place, ou d\'envisager le train/taxi.',
        },
        {
          question: 'Puis-je louer le bateau directement depuis Malgrat de Mar ?',
          answer: 'Non. Malgrat de Mar ne dispose pas de port de plaisance ni de point de location de bateaux à moteur. Le port nautique le plus proche de Malgrat est le Port de Blanes (8 km, 10 min en voiture ou 5 min en train R1). Tous nos bateaux partent et reviennent au Port de Blanes.',
        },
        {
          question: 'Quelles criques peut-on atteindre en bateau depuis Blanes si je séjourne à Malgrat ?',
          answer: 'Depuis Blanes, en 25 minutes environ le long de la côte, vous passez 7 criques : Sa Forcanera, Cala Sant Francesc, Cala de s\'Agulla, Cala Treumal, plage de Santa Cristina, Cala Sa Boadella et plage de Fenals (sud de Lloret). Avec un bateau pour la Licencia de Navegación (LN) ou avec l\'excursion privée avec skipper, vous pouvez continuer jusqu\'à Lloret centre et Tossa de Mar (30-45 min).',
        },
        {
          question: 'Y a-t-il un service de transfert depuis les hôtels de Malgrat vers le Port de Blanes ?',
          answer: 'Nous n\'offrons pas de transfert direct, mais le trajet est très court : 5 minutes en train R1 (Malgrat → Blanes) ou 10 minutes en voiture/taxi (coût approximatif 12-15 €). La gare de Blanes se trouve à 10 minutes à pied du port. Il y a aussi le bus local L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'À quelle distance se trouve Santa Susanna du Port de Blanes ?',
          answer: 'Santa Susanna se trouve à 12 km du Port de Blanes, environ 15 minutes en voiture par la N-II. Vous pouvez également y accéder en train RENFE ligne R1 en seulement 10 minutes.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes si je suis à Santa Susanna ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Ai-je besoin d\'un permis de navigation pour louer un bateau ?',
          answer: "Oui. Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis pour piloter tout bateau à moteur de location. La Licencia de Navegación, le titulín, suffit : on l'obtient en 1 jour, sans examen. Si vous ne l'avez pas, réservez l'excursion privée avec skipper : il pilote, vous profitez.",
        },
        {
          question: 'Est-il facile d\'accéder en transports en commun depuis Santa Susanna ?',
          answer: 'Oui, la ligne R1 de RENFE relie Santa Susanna à Blanes en seulement 10 minutes. Les trains partent toutes les 30 minutes en haute saison. La gare de Blanes se trouve à 10 minutes à pied du port.',
        },
        {
          question: 'Y a-t-il une location de bateaux à Santa Susanna même ?',
          answer: 'Non. Santa Susanna dispose d\'une grande plage mais n\'a pas de port de plaisance ni de service de location de bateaux à moteur. Le port nautique le plus proche est le Port de Blanes (12 km, 15 min en voiture ou 10 min en train R1). C\'est le point de location le plus pratique si vous séjournez à Santa Susanna.',
        },
        {
          question: 'Quelle est la meilleure excursion en bateau si je séjourne à Santa Susanna ?',
          answer: "Depuis Blanes, nous recommandons : (a) excursion privée avec skipper 4h jusqu'à Tossa et Cala Bona (dès {excursionBaja4h} €, idéale sans permis ni expérience nautique) ; (b) bateau avec Licencia de Navegación (LN) 4h pour mouiller dans 2-3 criques entre Blanes et Lloret ou monter jusqu'à Tossa (dès 255 € / 4h). Si personne du groupe n'a de permis, le titulín s'obtient en 1 jour, sans examen.",
        },
        {
          question: 'Puis-je faire une excursion en bateau au coucher du soleil depuis Santa Susanna ?',
          answer: 'Oui, c\'est très demandé. Depuis Blanes, vous pouvez sortir au coucher du soleil (18h30-21h00 selon le mois) avec un bateau pour la Licencia de Navegación en forfait de 2 heures, dès {licBaja2h} €, ou avec l\'excursion privée avec skipper. Vous longerez les 7 criques sous une lumière dorée. Depuis Santa Susanna : 15 min par la route ou 10 min en train. Réservez à l\'avance en été.',
        },
        {
          question: 'Puis-je faire une balade en bateau depuis Santa Susanna sans piloter moi-même ?',
          answer: 'Oui. Réservez l\'excursion privée avec skipper : une sortie en bateau depuis le port de Blanes de 2 à 4 heures pour jusqu\'à 6 personnes, avec arrêts baignade et snorkeling. Aucun permis nécessaire. Idéal si vous voyagez en famille et préférez simplement profiter.',
        },
      ],
      hero: {
        title: 'Location de Bateaux près de Santa Susanna',
        subtitle: 'En vacances à Santa Susanna ? Le port de Blanes est à seulement 15 minutes par la route. Louez un bateau avec le titulín ou partez avec un skipper et explorez la Costa Brava.',
        badgeDistance: '12 km de Blanes',
        badgeTime: '15 min en voiture',
        badgeBeach: 'Zone resort',
        imageAlt: 'Côte aux falaises et eaux turquoise de la Costa Brava, accessible en bateau depuis Blanes',
      },
      sections: {
        whyRentTitle: 'Pourquoi louer un bateau depuis Blanes ?',
        closestPort: 'Le Port le Plus Proche',
        closestPortDesc: 'Le port de Blanes est le point de location nautique le plus proche de Santa Susanna. À seulement 15 minutes par la route, avec des bateaux avec permis et une excursion avec skipper prêts pour votre aventure.',
        varietyBoats: 'Des Bateaux pour Tous',
        varietyBoatsDesc: 'Avec la Licencia de Navegación, vous pilotez des bateaux pour 6-7 personnes ; sans permis, vous partez avec un skipper en excursion privée (jusqu\'à 6 personnes).',
        fuelIncluded: 'Sans Frais Cachés',
        fuelIncludedDesc: 'TVA, amarrage, nettoyage, assurance, gilets de sauvetage et équipement de sécurité inclus. Le carburant se paie à part selon la consommation.',
        noExperience: 'Première Fois ? Aucun Problème',
        noExperienceDesc: 'Si vous n\'avez jamais navigué, l\'excursion privée avec skipper est faite pour vous : vous profitez des criques et il pilote. Et pour prendre la barre, le titulín s\'obtient en 1 jour, sans examen.',
        townAttractionsTitle: 'Que Voir à Santa Susanna',
        attraction1: 'Plage de Santa Susanna',
        attraction1Desc: 'Longue plage de sable fin avec eaux calmes et peu profondes. Parfaite pour les familles avec enfants.',
        attraction2: 'Castell de Can Rates',
        attraction2Desc: 'Tour de défense historique du XVIe siècle, aujourd\'hui centre culturel avec expositions et événements.',
        attraction3: 'Zone Resort et Spa',
        attraction3Desc: 'Santa Susanna est réputée pour ses complexes hôteliers avec spa, piscines et animations pour toute la famille.',
        howToGetTitle: 'Comment Arriver au Port de Blanes',
        byCar: 'En Voiture',
        byCarDesc: 'Depuis Santa Susanna, prenez la N-II direction nord vers Blanes. 12 km, environ 15 minutes.',
        byTaxi: 'En Taxi',
        byTaxiDesc: 'Taxi depuis Santa Susanna au Port de Blanes : environ 18-22 €, 15 minutes.',
        byPublicTransport: 'En Transport Public',
        byPublicTransportDesc: 'Train RENFE ligne R1 depuis Santa Susanna à Blanes (10 min, toutes les 30 min). De la gare, 15 min à pied.',
        parkingAtBlanes: 'Parking à Blanes',
        parkingAtBlanesDesc: 'Parking gratuit disponible près du Port de Blanes. En été, arrivez tôt.',
        boatDestinationsTitle: 'Explorer en Bateau depuis Blanes',
        boatDestinationsDesc: 'Naviguez vers Lloret de Mar (25 min) et Tossa de Mar (30-45 min), en découvrant des criques comme Cala Sant Francesc et Cala Brava.',
        ctaTitle: 'Depuis Santa Susanna ? À 15 Minutes de Votre Aventure',
        ctaDescription: 'Le port de Blanes vous attend. Réservez avec le titulín ou avec un skipper et découvrez la Costa Brava depuis la mer.',
        ctaButton: 'Réserver un Bateau depuis Blanes',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'À quelle distance se trouve Calella du Port de Blanes ?',
          answer: 'Calella se trouve à 17 km du Port de Blanes, environ 20 minutes en voiture par la N-II. Vous pouvez également y accéder en train RENFE ligne R1 en seulement 15 minutes.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes si je suis à Calella ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Ai-je besoin d\'expérience préalable pour louer un bateau ?',
          answer: "Aucune expérience préalable n'est nécessaire. Avec l'excursion privée avec skipper, vous ne pilotez pas. Pour prendre la barre, il faut la Licencia de Navegación (s'obtient en 1 jour, sans examen) et, avant le départ, nous vous expliquons le bateau, le mouillage et les règles de sécurité.",
        },
        {
          question: 'Puis-je faire l\'aller-retour depuis Calella en transports en commun ?',
          answer: 'Oui, la ligne R1 de RENFE relie Calella à Blanes en 15 minutes. Les trains partent toutes les 30 minutes en saison. La gare de Blanes se trouve à environ 10 minutes à pied du port.',
        },
        {
          question: 'Y a-t-il une location de bateaux à Calella même ?',
          answer: 'Calella est la plus grande localité du tronçon mais ne dispose pas de port de plaisance avec service de location à moteur. Les ports nautiques les plus proches sont Blanes (17 km au nord, meilleure flotte du tronçon) et Arenys de Mar (15 km au sud, prix plus élevés). Nous recommandons Blanes pour un meilleur rapport qualité-prix et une connexion directe par R1 en 15 minutes.',
        },
        {
          question: 'Puis-je faire une excursion en bateau depuis Calella jusqu\'à Tossa de Mar ?',
          answer: 'Pas directement depuis Calella (pas de location sur place). Depuis Blanes, oui : avec un bateau pour la Licencia de Navegación (LN), vous atteignez Tossa en 30-45 min (dès {licBaja2h} €/2h), ou avec notre excursion privée avec capitaine de 4h jusqu\'à Tossa, Cala Bona et la Vila Vella comprises (dès {excursionBaja4h} € jusqu\'à 6 personnes, plus le skipper), sans permis requis.',
        },
        {
          question: 'Combien coûte le train R1 de Calella à Blanes ?',
          answer: 'Le billet simple R1 Calella → Blanes coûte environ 3 € (tarif ATM zone 4-5). Avec la carte T-Casual 10 voyages, c\'est plus économique. Durée : 15 minutes. Fréquence : toutes les 30 minutes en saison. De la gare de Blanes au Port, comptez 10 minutes à pied ou 3 min en taxi.',
        },
      ],
      hero: {
        title: 'Location de Bateaux près de Calella',
        subtitle: 'En séjour à Calella ? À seulement 20 minutes en voiture du Port de Blanes. Louez un bateau pour une expérience unique.',
        badgeDistance: '17 km de Blanes',
        badgeTime: '20 min en voiture',
        badgeBeach: 'Playa Gran',
        imageAlt: 'Crique cachée de la Costa Brava aux eaux transparentes, sur l\'itinéraire en bateau depuis Blanes',
      },
      sections: {
        whyRentTitle: 'Pourquoi louer un bateau depuis Blanes ?',
        closestPort: 'Le Port le Plus Proche',
        closestPortDesc: 'Blanes est le port de plaisance le plus accessible depuis Calella. À 20 minutes par la C-32 ou la N-II, avec bateaux avec permis, excursion avec skipper et service professionnel.',
        varietyBoats: 'Flotte Complète',
        varietyBoatsDesc: "Bateaux avec permis pour les titulaires de la Licencia de Navegación (s'obtient en 1 jour, sans examen) et excursion privée avec skipper pour ceux qui préfèrent ne pas piloter.",
        fuelIncluded: 'Prix Clair',
        fuelIncludedDesc: 'TVA, amarrage, nettoyage, gilets de sauvetage et équipement de sécurité inclus. Le carburant se paie à part.',
        noExperience: 'Pour Tous les Niveaux',
        noExperienceDesc: 'Si vous n\'avez jamais navigué, l\'excursion privée avec skipper est faite pour vous : vous profitez des criques et il pilote. Et pour prendre la barre, le titulín s\'obtient en 1 jour, sans examen.',
        townAttractionsTitle: 'Que Voir à Calella',
        attraction1: 'Playa Gran de Calella',
        attraction1Desc: 'La plage principale de Calella : longue étendue de sable doré avec restaurants, bars et tous les services.',
        attraction2: 'Phare de Calella',
        attraction2Desc: 'Phare historique perché sur une colline offrant des vues panoramiques spectaculaires sur la Méditerranée.',
        attraction3: 'Parc Dalmau et Vieille Ville',
        attraction3Desc: 'Magnifique parc boisé avec sentiers ombragés et le charmant centre historique de Calella avec ses ruelles médiévales.',
        howToGetTitle: 'Comment Arriver au Port de Blanes',
        byCar: 'En Voiture',
        byCarDesc: 'Depuis Calella, prenez la N-II direction nord vers Blanes. 17 km, environ 20 minutes.',
        byTaxi: 'En Taxi',
        byTaxiDesc: 'Taxi depuis Calella au Port de Blanes : environ 25-30 €, 20 minutes.',
        byPublicTransport: 'En Transport Public',
        byPublicTransportDesc: 'Train RENFE ligne R1 depuis Calella à Blanes (15 min, toutes les 30 min). De la gare, 15 min à pied.',
        parkingAtBlanes: 'Parking à Blanes',
        parkingAtBlanesDesc: 'Parking gratuit disponible près du Port de Blanes. En été, arrivez tôt.',
        boatDestinationsTitle: 'Explorer en Bateau depuis Blanes',
        boatDestinationsDesc: 'Naviguez vers Lloret de Mar (25 min) et Tossa de Mar (30-45 min), en découvrant des criques comme Cala Sant Francesc et Cala Brava.',
        ctaTitle: 'Depuis Calella ? Votre Aventure Commence à Blanes',
        ctaDescription: 'À 20 minutes par la route du port de Blanes. Avec le titulín ou avec un skipper, explorez la Costa Brava.',
        ctaButton: 'Réserver un Bateau depuis Blanes',
      },
    },
    costaBrava: {
      hero: {
        title: 'Location de Bateaux sur la Costa Brava',
        subtitle: "Découvrez les plus belles criques et plages de la Costa Brava à bord de nos bateaux. Départs du port de Blanes, au cœur de la côte catalane. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
        badgePort: 'Port de Blanes',
        badgeCapacity: 'Jusqu\'à 7 personnes',
        badgeLicense: 'Avec titulín ou skipper',
      },
      sections: {
        introP1: 'La Costa Brava est l\'une des destinations nautiques les plus spectaculaires de la Méditerranée. Avec plus de 200 kilomètres de littoral entre Blanes et la frontière française, elle offre une combinaison unique de falaises, criques aux eaux cristallines, villages médiévaux et une nature que l\'on ne peut apprécier que depuis la mer.',
        introP2: "Chez Costa Brava Rent a Boat, nous vous proposons la location de bateau la plus simple de la Costa Brava : choisissez votre bateau au port de Blanes et naviguez à votre rythme. Pour piloter, la Licencia de Navegación suffit (s'obtient en 1 jour, sans examen) ; sinon, partez avec notre skipper. Avant le départ, nous vous expliquons le bateau et vous donnons tout le nécessaire pour une journée parfaite en mer.",
        introP3: 'Le prix comprend la TVA, l\'amarrage, le nettoyage, l\'assurance responsabilité civile et l\'équipement de sécurité ; le carburant se paie à part selon la consommation. Sans frais cachés. Réservez dès aujourd\'hui et découvrez pourquoi des milliers de familles choisissent la Costa Brava chaque été pour leurs aventures nautiques.',
        whyChooseTitle: 'Pourquoi choisir la Costa Brava pour louer un bateau',
        covesTitle: 'Criques et plages inaccessibles par voie terrestre',
        covesDesc: 'La Costa Brava cache des dizaines de criques accessibles uniquement en bateau. Depuis Blanes, en seulement 15 à 45 minutes, vous atteindrez des plages vierges aux eaux turquoise loin de la foule.',
        calmWatersTitle: 'Eaux calmes et protégées',
        calmWatersDesc: 'L\'orientation de la côte et ses nombreuses baies créent des conditions idéales pour la navigation, même pour les débutants.',
        accessibleTitle: 'Accessible depuis Barcelone et Gérone',
        accessibleDesc: 'Notre port d\'attache à Blanes est à 70 minutes de Barcelone et 35 minutes de Gérone par autoroute. Parking gratuit à côté du port.',
        allLevelsTitle: 'Pour tous les niveaux',
        allLevelsDesc: 'Que vous n\'ayez jamais navigué ou que vous soyez un skipper expérimenté, nous avons une option pour vous : l\'excursion privée avec skipper si vous préférez ne pas piloter, et des bateaux de 80 à 115 CV à piloter avec la Licencia de Navegación pour aller plus loin.',
        navigationGuideTitle: 'Guide de Navigation sur la Costa Brava',
        routeBlanesLloret: 'Blanes - Lloret de Mar : 15-30 min, facile',
        routeBlanesLloretDesc: 'L\'une des routes les plus populaires de la Costa Brava. En longeant la côte vers le nord depuis le Port de Blanes, vous découvrirez des criques cachées avant d\'atteindre les plages animées de Lloret.',
        routeBlanesTossa: 'Blanes - Tossa de Mar : 30-45 min, moyenne, avec permis ou skipper',
        routeBlanesTossaDesc: 'La route la plus spectaculaire de toute la côte. En passant par Lloret de Mar et ses criques, vous atteindrez l\'emblématique Vila Vella de Tossa de Mar, la forteresse médiévale dressée au-dessus de la Méditerranée. Elle se fait avec un bateau pour la Licencia de Navegación ou avec l\'excursion privée avec skipper.',
        routeBlaneSantFeliu: 'Blanes - Sant Feliu de Guíxols : 1h30, avancé, permis requis',
        routeBlaneSantFeliuDesc: 'Cette route traverse les criques les plus sauvages entre Tossa de Mar et Sant Feliu de Guíxols. Navigation en haute mer nécessitant planification et attention aux conditions météorologiques.',
        routeBlaneCalaBrava: 'Blanes - Cala Brava : 15 min, facile',
        routeBlaneCalaBravaDesc: 'L\'escapade rapide parfaite pour les familles et les débutants. Seulement 15 minutes du Port de Blanes à cette crique vierge aux eaux cristallines.',
        boatTypesTitle: 'Types de Bateaux pour la Costa Brava',
        noLicenseTitle: 'Excursion avec Skipper',
        noLicensePower: 'Skipper professionnel à bord',
        noLicenseCapacity: 'Jusqu\'à 6 personnes à bord',
        noLicenseNavigation: 'Aucun permis nécessaire',
        noLicenseFuel: 'Carburant non inclus sur aucun bateau',
        noLicensePrice: 'Sorties de 2 à 4 heures',
        noLicenseDesc: 'L\'excursion privée avec skipper est l\'option pour les familles et les groupes qui veulent découvrir les criques sans piloter : le skipper choisit la crique du jour selon le vent et vous n\'avez qu\'à profiter. Départ du port de Blanes sur le Pacific Craft 625, jusqu\'à 6 personnes plus le skipper. TVA, skipper, amarrage, nettoyage et assurance inclus ; le carburant se paie à part.',
        licensedTitle: 'Bateaux Avec Permis',
        licensedPower: 'De 80 CV à 115 CV',
        licensedCapacity: 'Jusqu\'à 7 personnes à bord',
        licensedNavigation: 'Navigation en haute mer sans limites',
        licensedFuel: 'Carburant NON inclus (dépôt séparé)',
        licensedPrice: 'Forfaits de 2, 4 et 8 heures',
        licensedDesc: 'Pour les navigateurs qualifiés souhaitant explorer au-delà de la côte immédiate. Plus de puissance, d\'autonomie et de capacité. Le carburant est facturé séparément. La Licencia de Navegación (LN) suffit ; PNB, PER ou équivalents européens acceptés.',
        bestCovesTitle: 'Les Meilleures Criques de la Costa Brava en Bateau',
        calaBravaName: 'Cala Brava',
        calaBravaDesc: 'Un joyau caché à 15 minutes en bateau de Blanes. Eaux turquoise intenses et fonds marins spectaculaires pour le snorkeling.',
        calaSantFrancescName: 'Cala Sant Francesc',
        calaSantFrancescDesc: 'Entre Blanes et Lloret de Mar, cette crique de sable fin aux eaux transparentes est parfaite pour les familles.',
        calaTreumalName: 'Cala Treumal',
        calaTreumalDesc: 'À la frontière entre Blanes et Lloret, Cala Treumal combine végétation subtropicale et eaux méditerranéennes cristallines.',
        calaBBoadellaName: 'Cala Boadella',
        calaBBoadellaDesc: 'Considérée comme la plus belle crique de Lloret de Mar. Plage de sable doré protégée par des falaises boisées.',
        platjaPalomeraName: 'Platja de Sa Palomera',
        platjaPalomeraDesc: 'La plage la plus emblématique de Blanes, marquant le début officiel de la Costa Brava.',
        pricingTitle: 'Tarifs Location Bateau Costa Brava 2026',
        ctaTitle: 'Réservez Votre Bateau sur la Costa Brava',
        ctaDescription: 'Choisissez votre bateau, la date et l\'horaire : avec le titulín ou avec un skipper. Assurance et équipement de sécurité inclus. Réservez par WhatsApp : nous confirmons en moins de 2 heures.',
        ctaButton: 'Réserver par WhatsApp',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Ai-je besoin d\'expérience pour louer un bateau sur la Costa Brava ?',
        experienceA: "Non, aucune expérience préalable n'est nécessaire. Avec l'excursion privée avec skipper, vous ne pilotez pas. Pour prendre la barre, la Licencia de Navegación suffit (s'obtient en 1 jour, sans examen) et il faut avoir plus de 18 ans ; avant le départ, nous vous montrons comment manœuvrer, mouiller et utiliser l'équipement de sécurité. Notre équipe reste joignable par téléphone pendant toute la sortie.",
        distanceQ: 'Jusqu\'où puis-je naviguer depuis Blanes ?',
        distanceA: 'Avec la Licencia de Navegación, de jour et près de la côte, vous atteignez depuis Blanes Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min), Cala Treumal et Tossa de Mar (30-45 min) et, à la journée, Sant Feliu de Guíxols. Avec l\'excursion privée avec skipper, vous faites la route sans permis.',
        weatherQ: 'Que se passe-t-il en cas de mauvais temps le jour de ma réservation ?',
        weatherA: 'La sécurité est notre priorité. Si nous annulons la sortie pour mauvais temps, vous choisissez entre une nouvelle date sans frais, un bon du montant versé valable 12 mois ou le remboursement intégral en espèces. Avec la Garantie mauvais temps souscrite, vous pouvez en plus annuler vous-même avec remboursement intégral (hors prix de la garantie elle-même) si la prévision AEMET de la veille annonce un avis côtier ou un vent de 15 nœuds ou plus.',
        petsQ: 'Puis-je amener mon animal de compagnie sur le bateau ?',
        petsA: 'Oui, les animaux sont les bienvenus sur tous nos bateaux. Nous recommandons d\'apporter de l\'eau fraîche, une serviette et une protection solaire pour votre animal.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'À quelle distance se trouve Tordera du Port de Blanes ?',
          answer: 'Tordera se trouve à seulement 10 km du Port de Blanes, environ 15 minutes en voiture par la C-32 ou la route locale. Vous pouvez également y accéder en train RENFE ligne R1 en seulement 8 minutes depuis la gare de Blanes.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes si j\'habite à Tordera ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Ai-je besoin d\'un permis de navigation ?',
          answer: "Oui. Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis pour piloter tout bateau à moteur de location. La Licencia de Navegación, le titulín, suffit : on l'obtient en 1 jour, sans examen. Si vous ne l'avez pas, réservez l'excursion privée avec skipper : il pilote, vous profitez.",
        },
        {
          question: 'Y a-t-il un parking au Port de Blanes ?',
          answer: 'Oui, il y a un parking gratuit disponible près du Port de Blanes. Depuis Tordera, vous pouvez vous garer confortablement car, étant une zone moins touristique que d\'autres points de la côte, il y a généralement de la disponibilité même en haute saison.',
        },
      ],
      seo: {
        title: "Location Bateau Tordera | Port Blanes à 15 min | Permis ou Skipper",
        description: "En séjour à Tordera ? Le port de Blanes est à 15 min. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
        ogTitle: 'Location Bateau Tordera | Delta du Tordera en Bateau',
        ogDescription: 'De Tordera au port de Blanes en 15 min. Avec le titulín ou avec un skipper.',
      },
      schema: {
        name: 'Location de Bateaux près de Tordera',
        description: 'Louez des bateaux au port de Blanes, à seulement 15 minutes par la route de Tordera. Avec la Licencia de Navegación ou avec un skipper.',
      },
      breadcrumbName: 'Location Bateaux Tordera',
      sections: {
        heroTitle: 'Location de Bateaux près de Tordera',
        heroSubtitle: 'Tordera est une commune résidentielle de l\'intérieur qui sert de porte d\'entrée vers la Costa Brava. À seulement 15 minutes en voiture du Port de Blanes, ou 8 minutes en train, c\'est un point de départ idéal pour profiter de la mer. Avec un parking facile au port et sans la foule du littoral, naviguer depuis Blanes est la meilleure option pour les résidents et visiteurs de Tordera.',
        heroBadgeCar: '10 km / 15 min en voiture',
        heroBadgeTransport: 'RENFE R1 : 8 min',
        heroBadgeExtra: 'Parking facile',
        whyTitle: 'Pourquoi louer un bateau depuis Blanes si vous êtes à Tordera ?',
        whyCard1Title: 'Votre port le plus proche',
        whyCard1Desc: 'Le Port de Blanes se trouve à seulement 10 km de Tordera, ce qui en fait le point de location de bateaux le plus proche et accessible. Que vous soyez résident ou de passage, en 15 minutes vous pouvez naviguer sur les eaux cristallines de la Costa Brava. La liaison routière est directe et sans complications.',
        whyCard2Title: 'Avec Permis ou Skipper',
        whyCard2Desc: "Avec la Licencia de Navegación (s'obtient en 1 jour, sans examen), vous pilotez nos bateaux pour 6-7 personnes. Si personne du groupe n'a de permis, l'excursion privée avec skipper accueille jusqu'à 6 personnes.",
        whyCard3Title: 'Prix clairs, sans surprises',
        whyCard3Desc: 'Forfaits de 2, 4 ou 8 heures, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part selon la consommation réelle, sur tous les bateaux.',
        whyCard4Title: 'Aucune expérience préalable nécessaire',
        whyCard4Desc: 'Avec l\'excursion privée avec skipper, ni expérience ni permis ne sont nécessaires. Si vous pilotez, avant le départ nous vous expliquons le bateau, les règles de navigation de base et les meilleurs coins à explorer.',
        townTitle: 'Tordera : porte d\'entrée vers la Costa Brava',
        townIntro: 'Tordera est une commune tranquille et bien desservie, située dans la vallée du fleuve Tordera. Sa position stratégique entre l\'intérieur et la côte en fait une excellente base pour explorer la Costa Brava. Beaucoup de résidents de Tordera profitent de la proximité du Port de Blanes pour profiter de la navigation sans la foule des grandes localités côtières.',
        townCard1Title: 'Intérieur et nature',
        townCard1Desc: 'Commune résidentielle entourée de nature, avec le Montnegre et le Corredor comme parcs naturels proches. Combinez randonnée de l\'intérieur avec une journée de navigation côtière.',
        townCard2Title: 'À quelques minutes de la côte',
        townCard2Desc: 'Bien qu\'elle soit à l\'intérieur, Tordera bénéficie d\'un accès rapide tant au Maresme qu\'à la Costa Brava. Le Port de Blanes est votre lien direct avec la Méditerranée.',
        townCard3Title: 'Bien desservie',
        townCard3Desc: 'Avec une gare RENFE (ligne R1), l\'autoroute C-32 et de bonnes routes locales, rejoindre le Port de Blanes depuis Tordera est rapide et confortable par n\'importe quel moyen de transport.',
        howTitle: 'Comment aller de Tordera au Port de Blanes',
        howCarTitle: 'En voiture (15 minutes)',
        howCarDesc: 'Depuis Tordera, prenez la route direction Blanes (GI-600 ou C-32). Ce sont 10 km de trajet direct jusqu\'au Port de Blanes. Le stationnement dans la zone du port est gratuit et dispose généralement d\'une bonne disponibilité, surtout si vous arrivez le matin.',
        howTaxiTitle: 'En taxi',
        howTaxiDesc: 'Un taxi depuis Tordera jusqu\'au Port de Blanes coûte environ 15-20 €. C\'est une option rapide et confortable pour l\'aller-retour.',
        howTransportTitle: 'En train RENFE (8 minutes)',
        howTransportDesc: 'La ligne R1 de Rodalies de RENFE relie Tordera à Blanes en seulement 8 minutes. C\'est l\'option la plus rapide et économique. Les trains partent toutes les 30 minutes en saison. Depuis la gare de Blanes, le port se trouve à 10-15 minutes à pied par la promenade maritime.',
        howParkingTitle: 'Stationnement à Blanes',
        howParkingDesc: 'Il y a un parking gratuit près du Port de Blanes. Les résidents de Tordera ont l\'avantage d\'arriver tôt depuis l\'intérieur, ce qui fait que trouver une place de stationnement est généralement plus facile que pour ceux qui viennent de localités côtières plus éloignées.',
        destsTitle: 'Que pouvez-vous voir en bateau depuis Blanes ?',
        destsIntro: 'Depuis le Port de Blanes, vous pouvez naviguer vers le nord le long de la spectaculaire côte de la Costa Brava. Découvrez des criques aux eaux turquoise cachées entre les falaises, des plages accessibles uniquement par la mer, et des villages de charme comme Lloret de Mar et l\'historique Tossa de Mar avec sa villa médiévale fortifiée.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Criques de Blanes',
        pricingTitle: 'Tarifs de location de bateaux',
        pricingIntro: 'Prix transparents, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part sur tous les bateaux.',
        pricingNoLicTitle: 'Excursion privée avec skipper',
        pricingNoLicFrom: 'Dès {excursionBaja2h} € / 2 heures',
        pricingNoLicCapacity: 'Capacité : jusqu\'à 6 personnes, sans permis',
        pricingLicTitle: 'Bateaux avec permis',
        pricingLicFrom: 'Dès {licBaja2h} € / 2 heures',
        pricingLicEngines: 'Moteurs de 80 à 115 CV',
        pricingLicCapacity: 'Capacité : jusqu\'à 7 personnes',
        pricingButton: 'Voir tous les tarifs et bateaux',
        ctaTitle: 'Réservez votre bateau depuis Tordera',
        ctaDesc: 'En 15 minutes en voiture ou 8 minutes en train vous serez au Port de Blanes prêt à appareiller. Contactez-nous par WhatsApp pour réserver votre bateau et découvrir la Costa Brava depuis l\'eau.',
        ctaButton: 'Réserver par WhatsApp',
        faqTitle: 'Questions fréquentes sur la location de bateau depuis Tordera',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'À quelle distance se trouve Palafolls du Port de Blanes ?',
          answer: 'Palafolls se trouve à seulement 8 km du Port de Blanes, environ 12 minutes en voiture. C\'est l\'une des communes les plus proches du port, ce qui en fait un point idéal pour faire une excursion en bateau sur la Costa Brava.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes si je suis à Palafolls ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Puis-je aller depuis le camping de Palafolls au Port de Blanes facilement ?',
          answer: 'Oui, depuis les campings de la zone de Palafolls (comme La Masía ou Neptuno), vous atteignez le Port de Blanes en environ 10-15 minutes en voiture. Il existe des lignes de bus qui relient les deux localités, bien que la voiture soit l\'option la plus confortable.',
        },
        {
          question: 'Ai-je besoin d\'expérience pour louer un bateau ?',
          answer: "Aucune expérience préalable n'est nécessaire. Avec l'excursion privée avec skipper, vous ne pilotez pas. Pour prendre la barre, il faut la Licencia de Navegación (s'obtient en 1 jour, sans examen) et, avant le départ, nous vous expliquons le bateau, le mouillage et les règles de sécurité.",
        },
      ],
      seo: {
        title: "Location Bateau Palafolls | Port Blanes à 12 min | Permis ou Skipper",
        description: "En séjour à Palafolls ? Le port de Blanes est à 12 min. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
        ogTitle: 'Location Bateau Palafolls | 12 min du Port de Blanes',
        ogDescription: 'De Palafolls au port de Blanes en 12 min. Avec le titulín ou avec un skipper.',
      },
      schema: {
        name: 'Location de Bateaux près de Palafolls',
        description: 'Louez des bateaux au port de Blanes, à seulement 12 minutes par la route de Palafolls. Avec la Licencia de Navegación ou avec un skipper.',
      },
      breadcrumbName: 'Location Bateaux Palafolls',
      sections: {
        heroTitle: 'Location de Bateaux près de Palafolls',
        heroSubtitle: 'Palafolls est une commune de l\'intérieur du Maresme connue pour ses nombreux campings et resorts nature. À seulement 12 minutes par la route du port de Blanes, c\'est le point de départ idéal pour une sortie en bateau sur la Costa Brava. Avec le titulín ou avec un skipper, c\'est l\'activité parfaite pour les familles en camping qui cherchent autre chose.',
        heroBadgeCar: '8 km / 12 min en voiture',
        heroBadgeTransport: 'Très proche de Blanes',
        heroBadgeExtra: 'Zone de campings',
        whyTitle: 'Pourquoi louer un bateau depuis Blanes si vous êtes à Palafolls ?',
        whyCard1Title: 'À 12 minutes du port',
        whyCard1Desc: 'Palafolls est l\'une des communes les plus proches du Port de Blanes. Avec seulement 8 km de distance, vous pouvez quitter le camping le matin, naviguer quelques heures sur la Costa Brava et revenir à temps pour le déjeuner. C\'est l\'excursion parfaite pour une journée de vacances différente.',
        whyCard2Title: 'Idéal pour les campeurs',
        whyCard2Desc: 'Si vous séjournez dans l\'un des campings de Palafolls comme La Masía, Neptuno, ou les complexes de bungalows de la zone, louer un bateau est l\'activité phare qui rendra vos vacances uniques. De nombreuses familles de campings voisins nous rendent visite chaque saison.',
        whyCard3Title: 'Prix clairs, sans surprises',
        whyCard3Desc: 'Forfaits de 2, 4 ou 8 heures, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part selon la consommation réelle, sur tous les bateaux.',
        whyCard4Title: 'Aucune expérience préalable nécessaire',
        whyCard4Desc: 'Avec l\'excursion privée avec skipper, ni expérience ni permis ne sont nécessaires. Si vous pilotez, avant le départ nous vous expliquons le bateau, les règles de navigation de base et les meilleurs coins à explorer.',
        townTitle: 'Palafolls : campings, nature et mer',
        townIntro: 'Palafolls allie la tranquillité d\'un village de l\'intérieur à la proximité de la mer. Sa large offre de campings et d\'hébergements ruraux attire des milliers de familles européennes chaque été. Complétez votre séjour par une journée de navigation dans les plus belles criques de la Costa Brava.',
        townCard1Title: 'Zone de campings',
        townCard1Desc: 'Camping La Masía, Neptuno et autres complexes touristiques de la zone attirent des familles de toute l\'Europe. Une excursion en bateau est l\'activité parfaite pour compléter les vacances.',
        townCard2Title: 'À quelques minutes de la mer',
        townCard2Desc: 'Bien que Palafolls soit une commune de l\'intérieur, les plages de Blanes et Malgrat sont à moins de 10 minutes. Le Port de Blanes est votre porte d\'entrée vers la Costa Brava par la mer.',
        townCard3Title: 'Nature et château',
        townCard3Desc: 'Le Château de Palafolls et les sentiers de la zone offrent des promenades tranquilles. Combinez nature de l\'intérieur avec l\'émotion de naviguer sur des eaux cristallines.',
        howTitle: 'Comment aller de Palafolls au Port de Blanes',
        howCarTitle: 'En voiture (12 minutes)',
        howCarDesc: 'Depuis Palafolls, prenez la BV-6001 direction Blanes. Ce ne sont que 8 km jusqu\'au Port de Blanes. Le trajet est rapide et simple, avec une bonne signalisation. Depuis les campings de la zone, le parcours est encore plus direct.',
        howTaxiTitle: 'En taxi',
        howTaxiDesc: 'Un taxi depuis Palafolls jusqu\'au Port de Blanes coûte environ 12-18 €. C\'est une option confortable si vous ne disposez pas de voiture.',
        howTransportTitle: 'En bus',
        howTransportDesc: 'Palafolls n\'a pas de gare, mais il y a des lignes de bus qui relient Blanes. Le trajet dure environ 20 minutes. Consultez les horaires des lignes locales en haute saison, car la fréquence augmente pendant l\'été.',
        howParkingTitle: 'Stationnement à Blanes',
        howParkingDesc: 'Il y a un parking gratuit disponible près du Port de Blanes. En haute saison (juillet-août), nous recommandons d\'arriver tôt pour assurer une place de parking.',
        destsTitle: 'Que pouvez-vous voir en bateau depuis Blanes ?',
        destsIntro: 'Depuis le Port de Blanes, vous pouvez naviguer vers le nord en explorant la spectaculaire côte de la Costa Brava. Criques cachées aux eaux turquoise, falaises couvertes de pins et la silhouette impressionnante de Tossa de Mar à l\'horizon. Tout cela à votre portée depuis le bateau.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Criques de Blanes',
        pricingTitle: 'Tarifs de location de bateaux',
        pricingIntro: 'Prix transparents, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part sur tous les bateaux.',
        pricingNoLicTitle: 'Excursion privée avec skipper',
        pricingNoLicFrom: 'Dès {excursionBaja2h} € / 2 heures',
        pricingNoLicCapacity: 'Capacité : jusqu\'à 6 personnes, sans permis',
        pricingLicTitle: 'Bateaux avec permis',
        pricingLicFrom: 'Dès {licBaja2h} € / 2 heures',
        pricingLicEngines: 'Moteurs de 80 à 115 CV',
        pricingLicCapacity: 'Capacité : jusqu\'à 7 personnes',
        pricingButton: 'Voir tous les tarifs et bateaux',
        ctaTitle: 'Réservez votre bateau depuis Palafolls',
        ctaDesc: 'En 12 minutes vous serez au Port de Blanes prêt à appareiller. L\'excursion parfaite depuis votre camping. Contactez-nous par WhatsApp pour réserver.',
        ctaButton: 'Réserver par WhatsApp',
        faqTitle: 'Questions fréquentes sur la location de bateau depuis Palafolls',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'À quelle distance se trouve Pineda de Mar du Port de Blanes ?',
          answer: 'Pineda de Mar se trouve à 15 km du Port de Blanes, environ 18 minutes en voiture par la N-II. Vous pouvez également y accéder en train RENFE ligne R1 en seulement 12 minutes depuis la gare de Blanes.',
        },
        {
          question: 'Combien coûte la location d\'un bateau depuis Blanes si je suis à Pineda de Mar ?',
          answer: "Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper. Les bateaux avec permis se louent en forfaits de 2, 4 ou 8 heures dès {licBaja2h} € et l'excursion privée avec skipper dès {excursionBaja2h} € (2 heures). Le carburant se paie à part.",
        },
        {
          question: 'Ai-je besoin d\'un permis de navigation pour louer un bateau ?',
          answer: "Oui. Depuis le 1er octobre 2026 (RD 1188/2025), il faut un permis pour piloter tout bateau à moteur de location. La Licencia de Navegación, le titulín, suffit : on l'obtient en 1 jour, sans examen. Si vous ne l'avez pas, réservez l'excursion privée avec skipper : il pilote, vous profitez.",
        },
        {
          question: 'Puis-je aller de Pineda de Mar à Blanes en transports en commun ?',
          answer: 'Oui, la ligne R1 de RENFE relie Pineda de Mar à Blanes en 12 minutes. Les trains partent toutes les 30 minutes en saison. La gare de Blanes se trouve à environ 10 minutes à pied du port.',
        },
        {
          question: 'Y a-t-il de la location de bateaux à Pineda de Mar même ?',
          answer: 'Non, Pineda de Mar n\'a pas de port de plaisance avec location de bateaux. Le port le plus proche pour tout l\'Alt Maresme (Malgrat, Santa Susanna, Pineda et Calella) est le Port de Blanes, à 18 minutes en voiture ou 12 minutes en train R1.',
        },
        {
          question: 'Quelles criques puis-je visiter en partant de Blanes ?',
          answer: 'Avec un bateau pour la Licencia de Navegación ou avec l\'excursion privée avec skipper, vous parcourez Cala Sant Francesc, Sa Forcanera, la plage de Santa Cristina, Cala Sa Boadella et la plage de Fenals (sud de Lloret), et vous pouvez continuer jusqu\'à Tossa de Mar.',
        },
        {
          question: 'Puis-je faire une balade en bateau sans piloter moi-même ?',
          answer: 'Oui. Si vous préférez ne pas conduire, réservez l\'excursion privée avec capitaine : départs du Port de Blanes de 2 à 8 heures, jusqu\'à 6 personnes, avec des arrêts pour nager et faire du snorkeling dans les criques. Aucun titre nautique n\'est nécessaire.',
        },
      ],
      seo: {
        title: "Location Bateau Pineda de Mar | Port Blanes à 18 min | Permis ou Skipper",
        description: "En séjour à Pineda de Mar ? Le port de Blanes est à 18 min. Depuis le 1er octobre 2026, vous louez avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou partez avec un skipper.",
        ogTitle: 'Location Bateau Pineda de Mar | 18 min du Port de Blanes',
        ogDescription: 'De Pineda de Mar au port de Blanes en 18 min. Avec le titulín ou avec un skipper.',
      },
      schema: {
        name: 'Location de Bateaux près de Pineda de Mar',
        description: 'Louez des bateaux au port de Blanes, à seulement 18 minutes par la route de Pineda de Mar. Avec la Licencia de Navegación ou avec un skipper.',
      },
      breadcrumbName: 'Location Bateaux Pineda de Mar',
      sections: {
        heroTitle: 'Location de Bateaux près de Pineda de Mar',
        heroSubtitle: "Pineda de Mar est l'une des destinations touristiques majeures de la côte du Maresme, avec des dizaines d'hôtels et de resorts tout compris. Le port de Blanes, à seulement 18 minutes par la route ou 12 minutes en train, est le point de location de bateaux le plus proche. Profitez de la Costa Brava avec la Licencia de Navegación (s'obtient en 1 jour, sans examen) ou avec un skipper.",
        heroBadgeCar: '15 km / 18 min en voiture',
        heroBadgeTransport: 'RENFE R1 : 12 min',
        heroBadgeExtra: 'Côte du Maresme',
        heroImageAlt: 'Eaux turquoise de la Costa Brava à 18 minutes de Pineda de Mar, au départ du Port de Blanes',
        whyTitle: 'Pourquoi louer un bateau depuis Blanes si vous êtes à Pineda de Mar ?',
        whyCard1Title: 'Le port le plus proche avec location de bateaux',
        whyCard1Desc: 'Pineda de Mar ne dispose ni de port de plaisance ni de service de location d\'embarcations. Le Port de Blanes est le point le plus proche où vous pouvez louer un bateau, à seulement 15 km par la route N-II. Si vous êtes logé dans l\'un des nombreux hôtels de Pineda, en moins de 20 minutes vous naviguerez sur les eaux cristallines de la Costa Brava.',
        whyCard2Title: 'Avec Permis ou Skipper',
        whyCard2Desc: "Avec la Licencia de Navegación (s'obtient en 1 jour, sans examen), vous pilotez nos bateaux pour 6-7 personnes. Si personne du groupe n'a de permis, l'excursion privée avec skipper accueille jusqu'à 6 personnes.",
        whyCard3Title: 'Prix clairs, sans surprises',
        whyCard3Desc: 'Forfaits de 2, 4 ou 8 heures, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part selon la consommation réelle, sur tous les bateaux.',
        whyCard4Title: 'Aucune expérience préalable nécessaire',
        whyCard4Desc: 'Avec l\'excursion privée avec skipper, ni expérience ni permis ne sont nécessaires. Si vous pilotez, avant le départ nous vous expliquons le bateau, les règles de navigation de base et les meilleurs coins à explorer.',
        townTitle: 'Pineda de Mar : activités pour clients d\'hôtel',
        townIntro: 'Pineda de Mar est connue pour sa large offre hôtelière, avec de nombreux hôtels et resorts qui attirent des familles de toute l\'Europe. Si vous cherchez une activité différente pendant vos vacances, louer un bateau et explorer la Costa Brava depuis l\'eau est une expérience inoubliable qui complète parfaitement votre séjour à la plage.',
        townCard1Title: 'Zone hôtelière de premier niveau',
        townCard1Desc: 'Des dizaines d\'hôtels et resorts all-inclusive en première ligne de plage. Échappez-vous quelques heures pour vivre l\'expérience nautique qui rendra vos vacances uniques.',
        townCard2Title: 'Plage de Pineda',
        townCard2Desc: 'Plus d\'1 km de plage de sable doré avec tous les services. Après avoir navigué, retournez à votre hôtel pour vous détendre au bord de la mer.',
        townCard3Title: 'Parfaite pour les familles',
        townCard3Desc: 'Pineda est la destination familiale par excellence. L\'excursion privée avec skipper est idéale pour une sortie en famille le long de la côte : le skipper pilote, vous profitez.',
        howTitle: 'Comment aller de Pineda de Mar au Port de Blanes',
        howCarTitle: 'En voiture (18 minutes)',
        howCarDesc: 'Prenez la N-II direction nord vers Blanes. Ce sont 15 km de trajet confortable et direct. Depuis la plupart des hôtels de Pineda de Mar, vous arriverez au Port de Blanes en environ 18 minutes. Le trajet longe la côte et est très agréable.',
        howTaxiTitle: 'En taxi',
        howTaxiDesc: 'Un taxi depuis Pineda de Mar jusqu\'au Port de Blanes coûte environ 20-25 €. C\'est une bonne option si vous ne disposez pas de voiture ou préférez ne pas vous préoccuper du stationnement.',
        howTransportTitle: 'En train RENFE (12 minutes)',
        howTransportDesc: 'La ligne R1 de Rodalies de RENFE relie Pineda de Mar à Blanes en seulement 12 minutes. Les trains partent toutes les 30 minutes en haute saison. Depuis la gare de Blanes, le port se trouve à environ 10-15 minutes à pied par la promenade maritime.',
        howParkingTitle: 'Stationnement à Blanes',
        howParkingDesc: 'Il y a un parking gratuit disponible près du Port de Blanes. En haute saison (juillet-août), nous recommandons d\'arriver tôt ou de considérer le train comme alternative confortable et rapide.',
        destsTitle: 'Que pouvez-vous voir en bateau depuis Blanes ?',
        destsIntro: 'Depuis le port de Blanes, vous pouvez naviguer vers le nord le long de la spectaculaire Costa Brava. Découvrez criques cachées, falaises impressionnantes et villages médiévaux comme Tossa de Mar. Avec la Licencia de Navegación ou avec un skipper, vous atteignez les plus belles criques de la zone et jusqu\'à Tossa.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Criques de Blanes',
        pricingTitle: 'Tarifs de location de bateaux',
        pricingIntro: 'Prix transparents, TVA, amarrage, nettoyage et assurance inclus. Le carburant se paie à part sur tous les bateaux.',
        pricingNoLicTitle: 'Excursion privée avec skipper',
        pricingNoLicFrom: 'Dès {excursionBaja2h} € / 2 heures',
        pricingNoLicCapacity: 'Capacité : jusqu\'à 6 personnes, sans permis',
        pricingLicTitle: 'Bateaux avec permis',
        pricingLicFrom: 'Dès {licBaja2h} € / 2 heures',
        pricingLicEngines: 'Moteurs de 80 à 115 CV',
        pricingLicCapacity: 'Capacité : jusqu\'à 7 personnes',
        pricingButton: 'Voir tous les tarifs et bateaux',
        ctaTitle: 'Réservez votre bateau depuis Pineda de Mar',
        ctaDesc: 'En 18 minutes vous serez au Port de Blanes prêt à appareiller. Contactez-nous par WhatsApp pour réserver votre bateau et vivre une expérience unique sur la Costa Brava.',
        ctaButton: 'Réserver par WhatsApp',
        faqTitle: 'Questions fréquentes sur la location de bateau depuis Pineda de Mar',
      },
    },
    newsletter: {
      title: 'Guide gratuit des criques secrètes',
      subtitle: 'Recevez notre guide des 10 meilleures criques de la Costa Brava accessibles uniquement en bateau',
      placeholder: 'Votre email',
      button: 'Envoyer le guide gratuit',
      success: 'Guide envoyé ! Vérifiez votre email.',
      error: 'Échec de l\'envoi. Veuillez réessayer.',
    },
  },
  activitiesSection: {
    title: "Au-delà du bateau : jet ski et eFoil",
    subtitle: "Prenez les commandes d'un jet ski à Blanes ou volez au-dessus de l'eau en eFoil. Sans permis et sans expérience : on vous explique tout avant de partir.",
    subtitleShort: "Jet ski ou eFoil à Blanes.\nSans permis ni expérience :\ntout est expliqué avant de partir.",
  },
  titulinSection: {
    title: "Ce qu'est le titulín et quels bateaux vous pouvez piloter",
    subtitle: "Titre nautique d'initiation : 6 heures dans une école agréée, sans examen et valable à vie. Avec lui, vous pilotez nos trois bateaux avec permis.",
    ctaPrimary: "Qu'est-ce que le titulín ?",
    captainedLine: "Vous préférez ne pas prendre la barre ?",
    captainedCta: "Partez avec un skipper professionnel",
  },
  businessLinesSection: {
    title: "Choisissez comment naviguer",
    subtitle:
      "À l'heure, avec une cotisation mensuelle de membre ou en apprenant pour passer votre permis.",
    tiles: [
      {
        name: "Location de bateaux",
        status: "Avec permis ou skipper\nÀ l'heure depuis le port de Blanes",
        statusShort: "Avec permis ou skipper\nÀ l'heure depuis Blanes",
        cta: "Voir la flotte",
        imageAlt: "Bateau de location ancré dans une crique de la Costa Brava",
      },
      {
        name: "Boat Club",
        status: "Bateau partagé dès 220 € par mois\nListe d'attente ouverte !",
        statusShort: "Bateau partagé dès 220 €/mois\nListe d'attente ouverte !",
        cta: "Découvrir le Boat Club",
        imageAlt: "Poste de pilotage d'un bateau dans le port de Blanes",
      },
      {
        name: "École nautique",
        status: "Bientôt au port de Blanes\nPas encore d'inscription ni de places ouvertes",
        statusShort: "Bientôt à Blanes\nPas encore d'inscriptions",
        cta: "Voir l'école",
        imageAlt: "Mains sur la barre d'un bateau en navigation",
      },
    ],
  },
  extrasSection: {
    title: "Des extras pour votre journée en mer",
    subtitle: "Ajoutez-les à n'importe quel bateau de la flotte, à la réservation ou au port. Le même prix sur tous les bateaux.",
    packsTitle: "Packs avantageux",
    packSaving: "Au lieu de {price} séparément",
  },
};
