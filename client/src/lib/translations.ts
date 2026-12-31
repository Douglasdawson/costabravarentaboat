import { Language, useLanguage } from "@/hooks/use-language";
// The Spanish reference bundle is NO longer imported statically: it weighed
// ~65kb br inside the main chunk for every locale (load audit 2026-06-11,
// A2). The LanguageProvider lazy-loads it (eagerly for "es", on idle for the
// other locales) and registers it here for the deep-merge safety net.
let esFallback: Record<string, any> | null = null;
export function registerEsFallback(bundle: Record<string, any>): void {
  esFallback = bundle;
}

// Shared shape for Tordera / Palafolls / Pineda — 3 inland-town pages
// that share the same template. Each field is optional because faqItems
// shipped first and the section/seo/schema blocks were back-filled later.
interface TownLocationPage {
  faqItems: Array<{ question: string; answer: string }>;
  seo?: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  schema?: {
    name: string;
    description: string;
  };
  breadcrumbName?: string;
  sections?: {
    heroTitle: string;
    heroSubtitle: string;
    heroBadgeCar: string;
    heroBadgeTransport: string;
    heroBadgeExtra: string;
    heroImageAlt?: string;
    whyTitle: string;
    whyCard1Title: string;
    whyCard1Desc: string;
    whyCard2Title: string;
    whyCard2Desc: string;
    whyCard3Title: string;
    whyCard3Desc: string;
    whyCard4Title: string;
    whyCard4Desc: string;
    townTitle: string;
    townIntro: string;
    townCard1Title: string;
    townCard1Desc: string;
    townCard2Title: string;
    townCard2Desc: string;
    townCard3Title: string;
    townCard3Desc: string;
    howTitle: string;
    howCarTitle: string;
    howCarDesc: string;
    howTaxiTitle: string;
    howTaxiDesc: string;
    howTransportTitle: string;
    howTransportDesc: string;
    howParkingTitle: string;
    howParkingDesc: string;
    destsTitle: string;
    destsIntro: string;
    destLloret: string;
    destTossa: string;
    destBlanes: string;
    pricingTitle: string;
    pricingIntro: string;
    pricingNoLicTitle: string;
    pricingNoLicFrom: string;
    pricingNoLicCapacity: string;
    pricingLicTitle: string;
    pricingLicFrom: string;
    pricingLicEngines: string;
    pricingLicCapacity: string;
    pricingButton: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
    faqTitle: string;
  };
}

export interface Translations {
  // Home sections (2026-09-24 redesign)
  activitiesSection: { title: string; subtitle: string; subtitleShort?: string };
  titulinSection: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    captainedLine: string;
    captainedCta: string;
  };
  businessLinesSection: {
    title: string;
    subtitle: string;
    tiles: Array<{
      name: string;
      status: string;
      statusShort?: string;
      cta: string;
      imageAlt: string;
    }>;
  };
  extrasSection: { title: string; subtitle: string; packsTitle: string; packSaving: string };

  // Navigation
  account: {
    signIn: string;
    close: string;
    loginTitle: string;
    registerTitle: string;
    registerIntro: string;
    email: string;
    password: string;
    passwordHint: string;
    showPassword: string;
    hidePassword: string;
    firstName: string;
    lastName: string;
    phonePrefix: string;
    phone: string;
    howHeard: string;
    howHeardOptions: { social: string; ai: string; friend: string; search: string; ad: string; press: string; other: string };
    marketingOptIn: string;
    acceptPrefix: string;
    termsLabel: string;
    acceptMid: string;
    privacyLabel: string;
    acceptSuffix: string;
    submitRegister: string;
    submitLogin: string;
    working: string;
    haveAccount: string;
    noAccount: string;
    goLogin: string;
    goRegister: string;
    sendLink: string;
    linkSent: string;
    registeredTitle: string;
    registeredBody: string;
    errInvalid: string;
    errExists: string;
    errGeneric: string;
    errRate: string;
    greeting: string;
    logout: string;
    tabs: { rentals: string; school: string; club: string };
    signedOutTitle: string;
    signedOutBody: string;
    verify: { title: string; body: string; resend: string; sent: string; verifying: string; failed: string };
    rentals: {
      balanceTitle: string;
      balanceRule: string;
      balanceEmpty: string;
      redeemTitle: string;
      redeemAmount: string;
      redeemCta: string;
      redeemHelp: string;
      codesTitle: string;
      codeAvailable: string;
      codeUsed: string;
      copy: string;
      copied: string;
      historyTitle: string;
      status: { completed: string; upcoming: string; pending: string; cancelled: string };
      hours: string;
      emptyTitle: string;
      emptyBody: string;
      emptyCta: string;
      loadError: string;
    };
    sister: {
      schoolTitle: string;
      schoolBody: string;
      schoolCta: string;
      schoolNone: string;
      schoolMore: string;
      clubTitle: string;
      clubBody: string;
      clubCta: string;
      clubNone: string;
      clubMore: string;
      opening: string;
      unavailable: string;
      error: string;
    };
  };
  nav: {
    school: string;
    home: string;
    licensedBoats?: string;
    captained?: string;
    boats: string;
    allFleet: string;
    more: string;
    fleet: string;
    booking: string;
    contact: string;
    faq: string;
    giftCards: string;
    viewComponents: string;
    jetski: string;
    scooters: string;
    activities: string;
    tienda: string;
    bookNow: string;
    myAccount: string;
    skipToContent: string;
    changeLanguage: string;
  };

  // Photo lightbox (screen-reader labels)
  photoLightbox: {
    title: string;
    close: string;
    previous: string;
    next: string;
    altFallback: string;
  };

  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    subtitleLine1: string;
    subtitleShort?: string;
    subtitleLine2: string;
    subtitleMobile: string;
    specsLine: string;
    licenseNote: string;
    bookNow: string;
    findYourBoat: string;
    ctaTitulin: string;
    licenseFreeUntil: string;
    licenseFreeUntilCta: string;
    imageAlt: string;
    viewFleet: string;
    trustText: string;
    whatsappContact: string;
    location: string;
    googleRating: string;
    reviewsLabel: string;
    clients: string;
    insured: string;
    experience: string;
    instantConfirmation: string;
    marqueeText: string;
    askWhatsApp: string;
    testimonialQuote: string;
    testimonialQuoteShort: string;
    summaryGeo?: string;
    /** Visible "at a glance" heading above summaryGeo (home) and a one-sentence screen-reader line in the hero. */
    summaryTitle?: string;
    titleShort?: string;
    findYourBoatShort?: string;
    ctaTitulinShort?: string;
    summaryShort?: string;
    /** From 2026-10-01 (RD 1188/2025): licence-free boats are withdrawn. */
    summaryGeoPostEra?: string;
  };

  // Lifetime numbers section (data from the CRM)
  homeSsr: {
    hours: string;
    coves: string;
  };
  lifetimeStats: {
    title: string;
    subtitle: string;
    seasons: string;
    /** Contains {year}. */
    seasonsLabel: string;
    rentals: string;
    rentalsLabel: string;
    customers: string;
    customersLabel: string;
  };

  // Fleet Section
  fleet: {
    title: string;
    subtitle: string;
    helpText: string;
    callButton: string;
    whatsappHelpPrefill: string;
  };

  // Boat Cards
  boats: {
    viewDetails: string;
    book: string;
    notAvailable: string;
    from: string;
    upTo: string;
    people: string;
    hours: string;
    hoursWithLicense: string;
    hoursTooltip: string;
    withLicense: string;
    navigationLicenseName: string;
    withoutLicense: string;
    available: string;
    occupied: string;
    more: string;
    mostPopular: string;
    perPerson: string;
    popularDuration: string;
    seasonPriceLow: string;
    seasonPriceMid: string;
    weeklyBookings: string;
    bestForBudget?: string;
    bestForSundeck?: string;
    bestForFamilies?: string;
    bestForPremium?: string;
    bestForPremiumPostEra?: string;
    imageAltNoLicensePostEra?: string;
    imageAltWithLicense: string;
    imageAltNoLicense: string;
  };

  // Features Section
  features: {
    title: string;
    subtitle: string;
    withoutLicense: {
      title: string;
      description: string;
    };
    withLicense: {
      title: string;
      description: string;
    };
    includes: {
      title: string;
      description: string;
    };
    security: {
      title: string;
      description: string;
    };
    capacity: {
      title: string;
      description: string;
    };
    flexibleHours: {
      title: string;
      description: string;
    };
    location: {
      title: string;
      description: string;
    };
    personalAttention: {
      title: string;
      description: string;
    };
    whyUs: string;
    whyUsSub: string;
    extrasTitle: string;
    extrasSub: string;
    extras: {
      snorkel: { name: string; description: string };
      paddle: { name: string; description: string };
      cooler: { name: string; description: string };
      privateTour: { name: string; description: string; price: string };
      parking: { name: string; description: string; price?: string };
    };
    exploreMore?: string;
    exploreLinks?: {
      licenseFree: string;
      licenseFreePostEra?: string;
      licensed: string;
      navigationLicense: string;
      pricing: string;
      costaBrava: string;
      blog: string;
    };
  };

  // Never Sailed Section
  neverSailed: {
    title: string;
    ctaPostEra?: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    cta: string;
  };

  // Contact Section
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    send: string;
    whatsapp: string;
    location: string;
    schedule: string;
    scheduleTime: string;
    emailLabel: string;
    emailResponse: string;
    locationLabel: string;
    locationCity: string;
    seasonLabel: string;
    seasonMonths: string;
    flexibleHours: string;
    consultWhatsApp: string;
    discoverMore: string;
    discoverMoreSub: string;
    viewDetails: string;
    viewBoats: string;
    navBlanesTitle: string;
    navBlanesBadge: string;
    navBlanesDesc: string;
    navBlanesTag1: string;
    navBlanesTag2: string;
    navBlanesTag3: string;
    navLloretTitle: string;
    navLloretBadge: string;
    navLloretDesc: string;
    navLloretTag1: string;
    navLloretTag2: string;
    navLloretTag3: string;
    navTossaTitle: string;
    navTossaBadge: string;
    navTossaDesc: string;
    navTossaTag1: string;
    navTossaTag2: string;
    navTossaTag3: string;
    navLicensedTitle: string;
    navLicensedDesc: string;
    navLicensedTag1: string;
    navLicensedTag2: string;
    navLicensedTag3: string;
    mapTitle: string;
    mapSubtitle: string;
    viewMap: string;
  };

  // Footer
  footer: {
    company: string;
    description: string;
    descriptionPostEra?: string;
    quickLinks: string;
    contact: string;
    followUs: string;
    rights: string;
    terms: string;
    privacy: string;
    whatsappInfo: string;
    operatingSeason: string;
    callsAndWhatsapp: string;
    responseTime: string;
    location: string;
    region: string;
    services: string;
    hours: string;
    businessHours: string;
    flexibleHours: string;
    legal: string;
    call: string;
    cancelationPolicy: string;
    newsletterEmailError: string;
    extrasSnorkel: string;
    extrasPaddle: string;
    extrasSeascooter: string;
    hourlyRental: string;
    portParking: string;
    whatsappMessage: string;
    information: string;
    blog: string;
    faqLabel: string;
    customerReviews: string;
    cookiesPolicy: string;
    cookieSettings: string;
    newsletterLegal: string;
    legalNotice: string;
    rentalConditions: string;
    destinations: string;
    gallery: string;
    accessibility: string;
    independentOperator: string;
    nameDifferentiator: string;
    locationsHeading: string;
    locations: {
      blanes: string;
      lloret: string;
      tossa: string;
      malgrat: string;
      santaSusanna: string;
      calella: string;
      pinedaDeMar: string;
      palafolls: string;
      tordera: string;
      barcelona: string;
      costaBrava: string;
    };
    pricing: string;
    boatsNearBarcelona: string;
  };

  // Booking Flow
  booking: {
    title: string;
    modalSubtitle: string;
    specialRateTitle?: string;
    specialRateBody?: string;
    specialRateFooter?: string;
    seasonCountdown?: string;
    selectBoat: string;
    dateTime: string;
    customerDetails: string;
    payment: string;
    confirmation: string;
    date: string;
    time: string;
    duration: string;
    extras: string;
    customerInfo: string;
    total: string;
    payNow: string;
    backToFleet: string;
    next: string;
    back: string;
    complete: string;
    // Validation messages
    dateRequired: string;
    dateRequiredDesc: string;
    boatRequired: string;
    boatRequiredDesc: string;
    durationRequired: string;
    durationRequiredDesc: string;
    connectionError: string;
    connectionErrorDesc: string;
    // Form elements
    verifying: string;
    verifyingShort: string;
    searchAvailability: string;
    searchShort: string;
    selectDuration: string;
    oneHour: string;
    twoHours: string;
    threeHours: string;
    fourHours: string;
    sixHours: string;
    eightHours: string;
    selectDate: string;
    selectYourBoat: string;
    continue: string;
    customerData: string;
    continueToPayment: string;
    stripePaymentSecure: string;
    // New booking translations
    extrasDetails: {
      parking: { name: string; description: string };
      cooler: { name: string; description: string };
      snorkel: { name: string; description: string };
      paddle: { name: string; description: string };
      seascooter: { name: string; description: string };
    };
    summaryTitle: string;
    summaryDate: string;
    summarySchedule: string;
    summaryBoat: string;
    summaryBasePrice: string;
    summaryTotal: string;
    close: string;
    pay: string;
    sendRequest: string;
    error: string;
    missingFields: string;
    missingPersonalData: string;
    boatNotFound: string;
    bookingError: string;
    paymentError: string;
    noPaymentSession: string;
    bookingCreated: string;
    redirectingPayment: string;
    acceptTerms: string;
    termsAndConditions: string;
    privacyPolicy: string;
    // New booking flow keys
    boatType: string;
    allBoats: string;
    optional: string;
    nationality: string;
    searchNationality: string;
    person: string;
    deposit: string;
    subtotal: string;
    season: string;
    getQuote: string;
    creatingQuote: string;
    quoteDescription: string;
    quoteCreated: string;
    quoteTimeLimit: string;
    processingPayment: string;
    estimatedPriceNote: string;
    scheduleAndDuration: string;
    startTime: string;
    iAcceptThe: string;
    andThe: string;
    // BookingFormWidget labels
    firstName: string;
    lastName: string;
    phone: string;
    emailLabel: string;
    numberOfPeople: string;
    preferredTime: string;
    selectTime: string;
    boat: string;
    withLicense: string;
    withoutLicense: string;
    select: string;
    pricesUpdateByDate: string;
    sendBookingRequest: string;
    needHelp: string;
    people: string;
    // BookingFormWidget validation
    firstNameRequired: string;
    firstNameRequiredDesc: string;
    lastNameRequired: string;
    lastNameRequiredDesc: string;
    phoneRequired: string;
    phoneRequiredDesc: string;
    emailRequired: string;
    emailRequiredDesc: string;
    emailInvalid: string;
    emailInvalidDesc: string;
    peopleRequired: string;
    peopleRequiredDesc: string;
    timeRequired: string;
    timeRequiredDesc: string;
    // Extras & Packs
    extrasSection: {
      title: string;
      packs: string;
      individual: string;
      included: string;
      savings: string;
      noPack: string;
      selected: string;
      packSelected: string;
    };
    // Optional coverages (step 4). NEVER word these as insurance ("seguro",
    // "insurance", "Versicherung"…): they are commercial guarantees.
    coveragesMoreInfo: string;
    coverages: {
      title: string;
      weatherName: string;
      weatherDesc: string;
      depositName: string;
      depositDesc: string; // {amount} = reduced deposit, {standard} = standardSuffix (or empty)
      standardSuffix?: string; // " en vez de {std}" — only when the CRM reports the standard
      noneCta?: string; // primary button label while nothing is ticked
      criteriaShort?: string; // one-line version of the AEMET / 20 kn rule
      // Step 5 screen (own step since 2026-07-25)
      stepTitle?: string;
      stepSubtitle?: string;
      withoutLabel?: string;
      withoutBody?: string;
      withLabel?: string;
      withBody?: string;
      triggerAemetMark?: string;
      triggerAemet?: string;
      triggerWindMark?: string;
      triggerWind?: string;
      // Confirmation shown when leaving step 5 without the weather guarantee.
      // warnBody must stay level with clause 7 of the rental terms (no refund for
      // a bad forecast if the trip can go ahead; if we suspend: date, voucher or
      // refund): never harsher, never softer.
      warnTitle?: string;
      warnBody?: string;
      warnAdd?: string; // {price} = weather guarantee price
      warnContinue?: string;
    };
    // Step 4 wizard
    confirmTitle: string;
    confirmSubtitle: string;
    summaryClient: string;
    estimatedTotal: string;
    basePrice: string;
    discountApplied: string;
    priceConfirmedWhatsApp: string;
    gdprConsent: string;
    gdprPrivacyLink: string;
    gdprTermsLink: string;
    /** Label of the third consent link: the site's terms, the only legal page
     *  translated into all 8 locales. See GdprConsentText. */
    gdprSiteTermsLink?: string;
    gdprPassive: string;
    errorGeneric: string;
    errorPayment: string;
    backToHome: string;
    // 3-step flow labels
    stepExperience: string;
    stepPersonalize: string;
    stepPay: string;
    stepCounter?: string;
    chooseBoatFirst: string;
    chooseTimeFirst: string;
    // Pricing transparency
    weekendSurchargeTitle?: string;
    weekendSurcharge?: string;
    weekendSurchargeLabel?: string;
    minDuration2h?: string;
    // Step 3 — quote + WhatsApp flow
    quoteConfirmedTitle?: string;
    quoteConfirmedNote?: string;
    whatsappFlowTitle?: string;
    whatsappFlowBody?: string;
    openingWhatsapp?: string;
    requestViaWhatsapp?: string;
    whatsappFooterNote?: string;
    // P1.21 (2026-05-20): time slot suffixes (locale-aware "h", "Reservado").
    timeSuffix?: string;
    timeSlotReservedSuffix?: string;
    // P1.22 (2026-05-21): suffix when the slot is free but maxDuration < user-selected duration.
    // Placeholder {n} is replaced at render time with maxDuration in hours.
    timeSlotMaxDurationSuffix?: string;
    // P1.21: toast errors and post-submit confirmation surfaced to the user.
    errors?: {
      codeValidation: { title: string; description: string };
      inquirySave: { title: string; description: string };
    };
    requestSent?: {
      title: string;
      description: string;
    };
  };

  // FAQ Page
  faq: {
    title: string;
    subtitle: string;
    askQuestion: string;
    bookNow: string;
    moreQuestions: string;

    // FAQ Sections
    pricing: {
      title: string;
      questions: {
        prices: string;
        howToBook: string;
        payment: string;
        cancellation: string;
      };
    };

    licenses: {
      title: string;
      questions: {
        withoutLicense: string;
        withLicense: string;
        minAge: string;
        experience: string;
      };
    };

    includes: {
      title: string;
      questions: {
        included: string;
        fuel: string;
        extras: string;
        bring: string;
      };
    };

    navigation: {
      title: string;
      questions: {
        zone: string;
        safety: string;
        weather: string;
        emergency: string;
      };
    };

    practical: {
      title: string;
      questions: {
        schedule: string;
        arrival: string;
        parking: string;
        luggage: string;
      };
    };

    season: {
      title: string;
      questions: {
        when: string;
        availability: string;
        advance: string;
      };
    };
  };

  // Common
  common: {
    loading: string;
    error: string;
    success: string;
    yes: string;
    no: string;
    close: string;
    cancel: string;
    confirm: string;
    save: string;
    edit: string;
    delete: string;
    search: string;
    filter: string;
    sort: string;
    showMore: string;
    showLess: string;
  };

  // Breadcrumbs
  breadcrumbs: {
    home: string;
    boats: string;
    fleet: string;
    locations: string;
    categories: string;
    legal: string;
    faq: string;
    categoryLicenseFree: string;
    categoryLicensed: string;
    locationBlanes: string;
    locationLloret: string;
    locationTossa: string;
    locationMalgrat: string;
    locationSantaSusanna: string;
    locationCalella: string;
    privacyPolicy: string;
    termsConditions: string;
    cookiesPolicy: string;
    gallery: string;
    blog: string;
    about: string;
    giftCards: string;
    routes: string;
    testimonios?: string;
  };

  // Related Boats
  relatedBoats: {
    title: string;
    viewDetails: string;
    from: string;
  };

  // Availability Calendar
  availability: {
    title: string;
    available: string;
    partial: string;
    booked: string;
    offSeason: string;
    slotsFor: string;
    noSlots: string;
    selectDay: string;
    book: string;
  };

  // Gallery
  gallery: {
    title: string;
    subtitle: string;
    sharePhoto: string;
    noPhotos: string;
    submitTitle: string;
    photo: string;
    yourName: string;
    caption: string;
    boat: string;
    tripDate: string;
    submit: string;
    choosePhoto: string;
    changePhoto: string;
    uploading: string;
    onlyImages: string;
    tooBig: string;
    uploadError: string;
    photoRequired: string;
    chooseBoat: string;
    sending: string;
    sent: string;
    sentText: string;
    sendError: string;
  };

  // Routes
  routes: {
    title: string;
    subtitle: string;
    bookBoat: string;
    introText: string;
    introFleetLink: string;
    introSuffix: string;
    lloretTitle: string;
    lloretDesc: string;
    tossaTitle: string;
    tossaDesc: string;
    pricesTitle: string;
    pricesDesc: string;
    guide?: {
      heading: string;
      geographyTitle: string;
      geographyBody: string;
      seaTitle: string;
      seaBody: string;
      calasTitle: string;
      calasBody: string;
      seasonTitle: string;
      seasonBody: string;
    };
  };

  lastUpdated?: {
    label: string;
  };

  // "You might also like" cross-linking cards (RelatedContent.tsx). Structure
  // (pageKey/param/type) stays in the component; copy lives here per locale.
  relatedContent?: {
    sectionTitle: string;
    learnMore: string;
    types: { blog: string; actividad: string; ubicacion: string; guia: string };
    items: Record<string, Array<{ title: string; description: string }>>;
  };

  // PopularBoatsSection props per location page (title/description/badges).
  locationTemplate?: {
    destCostaBrava: string;
    destLloret: string;
    destTossa: string;
    destBlanesCoves: string;
    whyRentImgAlt: string;
    coastBreakImgAlt: string;
  };
  popularBoatsSection?: {
    badges: { captain: string; licensed: string; noLicense: string };
    pages: Record<string, { title: string; description: string }>;
  };

  // Programmatic matrix pages (occasion × location) — keyed by comboId, e.g.
  // "snorkel__locationBlanes". Gated behind OCCASION_MATRIX_ENABLED.
  occasionMatrix?: {
    pages: Record<
      string,
      {
        seoTitle: string;
        seoDescription: string;
        h1: string;
        intro: string;
        spotsTitle: string;
        spots: Array<{ name: string; description: string }>;
        boatsTitle: string;
        boatsIntro: string;
        practicalTitle: string;
        practicalBody: string;
        faqTitle: string;
        faq: Array<{ q: string; a: string }>;
        ctaTitle: string;
        ctaText: string;
      }
    >;
  };

  // Gift Card Banner (homepage)
  giftCardBanner: {
    title: string;
    subtitle: string;
    cta: string;
  };

  // Boat Club cross-promo modal (sister business)
  boatClubPromo?: {
    eyebrow: string;
    title: string;
    subtitle: string;
    perk1: string;
    perk2: string;
    perk3: string;
    priceFrom: string;
    priceAmount: string;
    pricePer: string;
    cta: string;
    dismiss: string;
  };

  // Code Validation (booking form)
  codeValidation: {
    haveCode: string;
    enterCode: string;
    validate: string;
    validGiftCard: string;
    validDiscount: string;
    invalidCode: string;
    value: string;
    discount: string;
    applied: string;
    apply: string;
    /** P2.4: discriminated error messages from /api/{gift-cards,discounts}/validate.
     *  Optional — fall back to `invalidCode` when an unknown errorCode arrives. */
    notFound?: string;
    phoneMismatch?: string;
    notApplicable?: string;
    /** Code with a service window (ADIOSPEDRO = rentals in 2027) used with a date outside it. */
    dateNotApplicable?: string;
    expired?: string;
    consumed?: string;
    cancelled?: string;
    inactive?: string;
    /** Infra failure: the code may well be valid, so we must not call it invalid. */
    serverError?: string;
    /** Friend code from the CRM referral programme (no money off: free Premium Pack). */
    validReferral?: string;
    referralPerk?: string;
  };

  // Gift Cards
  giftCards: {
    title: string;
    subtitle: string;
    selectAmount: string;
    customAmount: string;
    details: string;
    yourName: string;
    yourEmail: string;
    yourNameRequired: string;
    yourEmailRequired: string;
    recipientInfo: string;
    recipientName: string;
    recipientEmail: string;
    recipientNameRequired: string;
    recipientEmailRequired: string;
    message: string;
    messagePlaceholder: string;
    total: string;
    validOneYear: string;
    allBoats: string;
    buy: string;
    processing: string;
    purchaseSuccess: string;
    purchaseSuccessDesc: string;
    code: string;
    forRecipient: string;
    backHome: string;
    buyAnother: string;
    whyTitle?: string;
    whyP1?: string;
    whyP2?: string;
    whyP3?: string;
    viewFleet?: string;
    ctaTitle?: string;
    faqTitle?: string;
    faqItems?: Array<{ question: string; answer: string }>;
    ctaSubtitle?: string;
  };

  // Boat Detail Page
  boatDetail: {
    retiredTitle?: string;
    retiredBody?: string;
    retiredCta?: string;
    notFound: string;
    loadError: string;
    backToFleet: string;
    description: string;
    fuelIncluded: string;
    whatsappPrefill: string;
    locationSuffix: string;
    seasonLow: string;
    seasonMid: string;
    seasonHigh: string;
    priceIncludes: string;
    pricesForDay: string;
    backToSeasonPrices: string;
    specialRateIncrease: string;
    specialRateDiscount: string;
    loadingPrices: string;
    noPricesForDate: string;
    occupiedHoursForDay: string;
    selectDateTitle: string;
    selectDateBody: string;
    heroChipsLabel: string;
    heroChipReviews: string;
    heroChipFuelInsurance: string;
    heroChipInsurance: string;
    heroChipWeather: string;
    checkAvailability: string;
    recommendedBadge: string;
    viewsToday: string;
    viewCustomerGallery: string;
    fuelIncludedShort: string;
    fuelNotIncludedNote: string;
    mainFeatures: string;
    noFeatures: string;
    technicalSpecs: string;
    specModel: string;
    specLength: string;
    specBeam: string;
    specEngine: string;
    specFuel: string;
    specCapacity: string;
    specDeposit: string;
    equipmentIncluded: string;
    noEquipment: string;
    licenseFreeAdvantages: string;
    totalAccessibility: string;
    noLicenseNeeded: string;
    quickLearning: string;
    lowerCost: string;
    perfectBeginners: string;
    guaranteedFun: string;
    accessCoves: string;
    idealFamilies: string;
    safeCoastalNavigation: string;
    immediateAvailability: string;
    availableExtras: string;
    extrasNote: string;
    importantInfo: string;
    essentialDoc: string;
    essentialDocLicense: string;
    licenseRequired: string;
    noLicenseRequired: string;
    idealForGroups: string;
    perfectExplore: string;
    fuelInsuranceIncluded: string;
    fuelNotIncluded: string;
    conditions: string;
    rentalConditions: string;
    beforeBooking: string;
    whatToBringTitle: string;
    whatToBringItems: string[];
    whatToBringTip: string;
    imageAria: string;
    // SSR body of the boat page (server/seoInjector.ts), INSURANCE_SCOPE_ES wording
    ssrPricesTitle: string;
    ssrPricesIntro: string;
    ssrMaxDuration: string;
    ssrInsurance: string;
    ssrBookingNote: string;
  };

  // Booking Wizard Mobile
  wizard: {
    stepBoat: string;
    stepTrip: string;
    stepExtras: string;
    stepYourData: string;
    stepConfirm: string;
    estimatedTime: string;
    chooseYourBoat: string;
    haveNauticalLicense: string;
    withoutLicense: string;
    withLicense: string;
    selectABoat: string;
    selectDate: string;
    yourTrip: string;
    howLongHowMany: string;
    duration: string;
    departureTime: string;
    selectTime: string;
    numberOfPeople: string;
    maxCapacityError: string;
    yourData: string;
    confirmViaWhatsApp: string;
    firstName: string;
    lastName: string;
    /** Single combined full-name input label (P0.6, 2026-05-19). */
    fullName: string;
    phone: string;
    searchCountry: string;
    email: string;
    /** Helper text shown under the (optional) email input. */
    emailHelper: string;
    date: string;
    /** Tooltip: "Min. {duration} in August (peak season)" */
    durationMinPeakSeason: string;
    /** Tooltip: "Min. {duration} on weekends" */
    durationMinWeekend: string;
    /** Badge on 4h duration: "Most popular" */
    mostPopular: string;
    /** Suggestion text near calendar: "Next available Saturday" */
    suggestedDate: string;
    /** P0.7 toast title shown once when the user tries to submit with missing/invalid fields. */
    missingFieldsTitle: string;
    /** P0.7 toast description — guides the user to fields already marked inline. */
    missingFieldsDesc: string;
  };

  // Reordered Hero booking wizard (date-first) — distinct namespace so legacy `wizard` keys keep working
  bookingWizard?: {
    steps?: {
      whenWho?: string;
      /** Mobile-only short variant of whenWho — keeps the step label in
       *  the progress bar from wrapping on narrow viewports. */
      whenWhoShort?: string;
      yourBoat?: string;
      departureDuration?: string;
      /** Step 4 of 5 — extras & packs. Shown in the progress bar. */
      upgradeYourDay?: string;
      coverages?: string; // Step 5 label
      yourDetails?: string;
    };
    hints?: {
      pricesNextStep?: string;
      boatNotAvailableForDate?: string;
      capacityExceeded?: string;
      /** P0.4: step 1 reassurance under the heading. Communicates the business model. */
      noOnlinePayment?: string;
      /** P0.4: step 4 reassurance above the submit button. */
      submitReassurance?: string;
    };
    /** Per-boat day-status badge (step 2) + the "no slots left" banner (step 3). */
    boatStatus?: {
      partial?: string;
      booked?: string;
      changeDate?: string;
      seeOtherBoat?: string;
    };
    /** P0.5: explicit fuel inclusion signal. Only license-free boats include fuel. */
    fuel?: {
      included?: string;
      notIncluded?: string;
    };
    /** P1.10: shown when the form state is restored from sessionStorage so the
     *  user understands why fields are pre-filled. */
    restoreBanner?: {
      message?: string;
      startOver?: string;
    };
    /** P1.11: shown as a toast (NOT a modal-on-modal) when the user closes
     *  the booking modal mid-wizard (step ≥ 2) without submitting. Offers
     *  a one-tap WhatsApp escape hatch. */
    exitIntent?: {
      title?: string;
      description?: string;
      cta?: string;
      /** Pre-filled WhatsApp message when the user accepts the nudge. */
      whatsappMessage?: string;
    };
    /** P1.9: shown in step 4 when the preferred slot was taken between
     *  selection and submit. Offers nearby alternatives. */
    slotConflict?: {
      /** "Las {time}h ya no están libres" — supports {time} placeholder */
      title?: string;
      subtitle?: string;
      noAlternatives?: string;
      changeDate?: string;
      checking?: string;
      toastTitle?: string;
      toastDesc?: string;
    };
    // Multi-boat (group bookings that exceed any single boat's capacity)
    multiBoat?: {
      title?: string;
      subtitle?: string; // supports {n} placeholder for peopleNum
      recommended?: string;
      combinedCapacity?: string; // supports {n} for total capacity
      noCombinations?: string;
      chooseManually?: string;
    };
    /** Real info on each boat card: who can drive it. */
    boatReq?: {
      captained?: string;
      licensed?: string;
    };
    // Nautical license verifier (modal triggered when selecting "with licence").
    // Orientation-only tool based on RD 875/2014.
    licenseVerifier?: {
      title?: string;
      subtitle?: string;
      panelEyebrow?: string;
      compactCta?: string;
      panelHelper?: string;
      discoverCta?: string;
      countryLabel?: string;
      countryPlaceholder?: string;
      countrySearchPlaceholder?: string;
      countryNotFound?: string;
      licenseTypeLabel?: string;
      licenseTypeOptions?: {
        pnb?: string;
        per?: string;
        patron_yate?: string;
        capitan_yate?: string;
        national?: string;
        icc_only?: string;
        other?: string;
      };
      hasIccLabel?: string;
      hasIccYes?: string;
      hasIccNo?: string;
      verify?: string;
      skip?: string;
      change?: string;
      result?: {
        valid?: string;
        probablyValid?: string;
        needsIcc?: string;
        notRecognized?: string;
        insufficient?: string;
        inlandOnly?: string;
      };
      resultDesc?: {
        valid?: string;
        probablyValid?: string;
        needsIcc?: string;
        notRecognized?: string;
        insufficient?: string;
        inlandOnly?: string;
      };
      pill?: {
        valid?: string;
        probablyValid?: string;
        needsIcc?: string;
        notRecognized?: string;
        insufficient?: string;
        inlandOnly?: string;
        unknown?: string;
      };
      equivalentTo?: string;
      meetsFleet?: string;
      insufficientForFleet?: string;
      ctaContinue?: string;
      ctaContinueAnyway?: string;
      ctaSwitchToUnlicensed?: string;
      ctaWhatsApp?: string;
      whatsappTemplate?: string;
      offlineHint?: string;
      disclaimer?: string;
      disclaimerLink?: string;
    };
  };

  // Inline validation messages
  validation: {
    required: string;
    invalidEmail: string;
    invalidPhone: string;
    futureDate: string;
    minPeople: string;
    /** P2.11: context-aware "required" messages — more actionable than the
     *  generic "Campo obligatorio". The wizard prefers these; other forms
     *  may keep using `required`. */
    addName?: string;
    addPhone?: string;
    pickDate?: string;
    pickTime?: string;
    pickDuration?: string;
    pickBoat?: string;
    addPeople?: string;
  };

  // Reviews Section
  reviews: {
    googleReviews?: string;
    opinions: string;
    title: string;
    subtitle: string;
    viewAll: string;
    boatReviewsTitle: string;
    reviewCount: string;
  };

  // Destinations Section
  destinations: {
    fromBlanes: string;
    fromBlanesSub: string;
    boatTypes: string;
    boatTypesSub: string;
    viewDetails: string;
    viewBoats: string;
    tossaName: string;
    tossaDesc: string;
    tossaDuration: string;
    tossaH1: string;
    tossaH2: string;
    tossaH3: string;
    licenseFree: string;
    licenseFreeDesc: string;
    licenseFreeFeat1: string;
    licenseFreeFeat2: string;
    licenseFreeFeat3: string;
  };

  // Homepage Locations Section (SEO internal linking)
  homepageLocations: {
    sectionTitle: string;
    sectionSubtitle: string;
    sailTo: string;
    nearbyTowns: string;
    blanes: string;
    blanesDesc: string;
    costaBrava: string;
    costaBravaDesc: string;
    lloret: string;
    lloretDesc: string;
    tossa: string;
    tossaDesc: string;
    malgrat: string;
    malgratDesc: string;
    santaSusanna: string;
    santaSusannaDesc: string;
    calella: string;
    calellaDesc: string;
    pineda: string;
    pinedaDesc: string;
    palafolls: string;
    palafollsDesc: string;
    tordera: string;
    torderaDesc: string;
    barcelona: string;
    barcelonaDesc: string;
  };

  locationPages: {
    blanes: {
      hero: {
        title: string;
        subtitle: string;
        badgePort: string;
        badgeCapacity: string;
        badgeDuration: string;
        imageAlt?: string;
      };
      faqItems?: Array<{ question: string; answer: string }>;
      sections?: {
        whyBlanesTitle: string;
        strategicLocation: string;
        strategicLocationDesc: string;
        safePorts: string;
        safePortsDesc: string;
        accessibleCoves: string;
        accessibleCovesDesc: string;
        allLevels: string;
        allLevelsDesc: string;
        destinationsTitle: string;
        calaBrava: string;
        calaBravaTime: string;
        calaBravaDesc: string;
        lloretDeMar: string;
        lloretTime: string;
        lloretDesc: string;
        calaSantFrancesc: string;
        calaSantFrancescTime: string;
        calaSantFrancescDesc: string;
        servicesTitle: string;
        portAmenities: string;
        freeParking: string;
        fuelStation: string;
        restaurants: string;
        nauticalShops: string;
        howToGet: string;
        fromBarcelona: string;
        fromGirona: string;
        fromFrance: string;
        publicTransport: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
        mapTitle: string;
        // Section A: Fleet
        fleetTitle: string;
        fleetIntro: string;
        fleetNoLicense: string;
        fleetLicense: string;
        fleetFrom: string;
        fleetViewDetails: string;
        // Section B: Complete Guide
        guideTitle: string;
        guideRequirementsTitle: string;
        guideRequirementsText: string;
        guideSeasonTitle: string;
        guideSeasonText: string;
        guideIncludedTitle: string;
        guideIncludedText: string;
        guideBookingTitle: string;
        guideBookingText: string;
        // Section C: Pricing
        pricingTitle: string;
        pricingIntro: string;
        pricingSeasons: string;
        pricingBoatCol: string;
        pricingCapacityCol: string;
        pricingLowCol: string;
        pricingHighCol: string;
        pricingFuelNote: string;
        pricingFullDetails: string;
        // Section D: Experiences
        experiencesTitle: string;
        expSnorkelTitle: string;
        expSnorkelDesc: string;
        expSunsetTitle: string;
        expSunsetDesc: string;
        expTossaTitle: string;
        expTossaDesc: string;
        expFishingTitle: string;
        expFishingDesc: string;
        // Nearby towns
        nearbyTownsTitle?: string;
        nearbyTownsIntro?: string;
        nearbyTownsMalgratTime?: string;
        nearbyTownsSantaSusannaTime?: string;
        nearbyTownsCalellaTime?: string;
        nearbyTownsConjunction?: string;
        nearbyTownsTransport?: string;
        // Cross-links
        crossLinksTitle?: string;
        crossLinkCostaBrava?: string;
        crossLinkLicenseFree?: string;
        crossLinkLicensed?: string;
        crossLinkPricing?: string;
        crossLinkLloret?: string;
        crossLinkTossa?: string;
        // Map iframe title
        mapIframeTitle?: string;
      };
      schema?: {
        name: string;
        description: string;
      };
    };
    lloret: {
      faqItems?: Array<{ question: string; answer: string }>;
      hero: {
        title: string;
        subtitle: string;
        badgeFrom: string;
        badgeTime: string;
        badgeCapacity: string;
      };
      sections?: {
        whyLloretTitle: string;
        uniquePerspective: string;
        uniquePerspectiveDesc: string;
        spectacularBeaches: string;
        spectacularBeachesDesc: string;
        vibrantAtmosphere: string;
        vibrantAtmosphereDesc: string;
        easyAccess: string;
        easyAccessDesc: string;
        beachesTitle: string;
        playaLloret: string;
        playaLloretSub: string;
        playaLloretDesc: string;
        calaBoadella: string;
        calaBoadellaSub: string;
        calaBoadellaDesc: string;
        santaCristina: string;
        santaCristinaSub: string;
        santaCristinaDesc: string;
        whatToDoTitle: string;
        entertainment: string;
        nightlife: string;
        restaurantsSea: string;
        waterSports: string;
        santaClotildeMirador: string;
        pointsOfInterest: string;
        mujerMarinera: string;
        castilloSantJoan: string;
        jardinesSantaClotilde: string;
        sportsMarina: string;
        navigationTipsTitle: string;
        recommendedRoute: string;
        recommendedRouteDesc: string;
        bestTimes: string;
        bestTimesDesc: string;
        whereToAnchor: string;
        whereToAnchorDesc: string;
        safety: string;
        safetyDesc: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
        crossLinkingText: string;
        relatedTitle: string;
        relatedLicenseFree: string;
        relatedPricing: string;
        relatedTossa: string;
        relatedCostaBrava: string;
      };
    };
    tossa: {
      faqItems?: Array<{ question: string; answer: string }>;
      hero: {
        title: string;
        subtitle: string;
        badgeFrom: string;
        badgeTime: string;
        badgeCapacity: string;
      };
      sections?: {
        whyTossaTitle: string;
        jewelCostaBrava: string;
        jewelCostaBravaDesc: string;
        historicHeritage: string;
        historicHeritageDesc: string;
        paradisiacalCoves: string;
        paradisiacalCovesDesc: string;
        panoramicNavigation: string;
        panoramicNavigationDesc: string;
        attractionsTitle: string;
        vilaVella: string;
        vilaVellaSub: string;
        vilaVellaDesc: string;
        playaGrande: string;
        playaGrandeSub: string;
        playaGrandeDesc: string;
        virginCoves: string;
        virginCovesSub: string;
        virginCovesDesc: string;
        whatToDoTitle: string;
        cultureHistory: string;
        exploreVilaVella: string;
        climbWalls: string;
        municipalMuseum: string;
        tossaLighthouse: string;
        natureRelax: string;
        diveCrystalWaters: string;
        anchorSecretCoves: string;
        coastalPaths: string;
        sunsetFromSea: string;
        navigationTipsTitle: string;
        recommendedRoute: string;
        recommendedRouteDesc: string;
        bestSeason: string;
        bestSeasonDesc: string;
        anchoringZones: string;
        anchoringZonesDesc: string;
        safeNavigation: string;
        safeNavigationDesc: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
        warningTitle: string;
        warningBody: string;
        crossLinkingText: string;
        relatedTitle: string;
        relatedCostaBrava: string;
        relatedLicensed: string;
        relatedPricing: string;
        relatedLloret: string;
        relatedBlanes: string;
      };
    };
    malgrat: {
      faqItems?: Array<{ question: string; answer: string }>;
      hero: {
        title: string;
        subtitle: string;
        badgeDistance: string;
        badgeTime: string;
        badgeBeach: string;
        imageAlt?: string;
      };
      sections?: {
        whyRentTitle: string;
        closestPort: string;
        closestPortDesc: string;
        varietyBoats: string;
        varietyBoatsDesc: string;
        fuelIncluded: string;
        fuelIncludedDesc: string;
        noExperience: string;
        noExperienceDesc: string;
        townAttractionsTitle: string;
        attraction1: string;
        attraction1Desc: string;
        attraction2: string;
        attraction2Desc: string;
        attraction3: string;
        attraction3Desc: string;
        howToGetTitle: string;
        byCar: string;
        byCarDesc: string;
        byTaxi: string;
        byTaxiDesc: string;
        byPublicTransport: string;
        byPublicTransportDesc: string;
        parkingAtBlanes: string;
        parkingAtBlanesDesc: string;
        boatDestinationsTitle: string;
        boatDestinationsDesc: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
      };
    };
    santaSusanna: {
      faqItems?: Array<{ question: string; answer: string }>;
      hero: {
        title: string;
        subtitle: string;
        badgeDistance: string;
        badgeTime: string;
        badgeBeach: string;
        imageAlt?: string;
      };
      sections?: {
        whyRentTitle: string;
        closestPort: string;
        closestPortDesc: string;
        varietyBoats: string;
        varietyBoatsDesc: string;
        fuelIncluded: string;
        fuelIncludedDesc: string;
        noExperience: string;
        noExperienceDesc: string;
        townAttractionsTitle: string;
        attraction1: string;
        attraction1Desc: string;
        attraction2: string;
        attraction2Desc: string;
        attraction3: string;
        attraction3Desc: string;
        howToGetTitle: string;
        byCar: string;
        byCarDesc: string;
        byTaxi: string;
        byTaxiDesc: string;
        byPublicTransport: string;
        byPublicTransportDesc: string;
        parkingAtBlanes: string;
        parkingAtBlanesDesc: string;
        boatDestinationsTitle: string;
        boatDestinationsDesc: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
      };
    };
    calella: {
      faqItems?: Array<{ question: string; answer: string }>;
      hero: {
        title: string;
        subtitle: string;
        badgeDistance: string;
        badgeTime: string;
        badgeBeach: string;
        imageAlt?: string;
      };
      sections?: {
        whyRentTitle: string;
        closestPort: string;
        closestPortDesc: string;
        varietyBoats: string;
        varietyBoatsDesc: string;
        fuelIncluded: string;
        fuelIncludedDesc: string;
        noExperience: string;
        noExperienceDesc: string;
        townAttractionsTitle: string;
        attraction1: string;
        attraction1Desc: string;
        attraction2: string;
        attraction2Desc: string;
        attraction3: string;
        attraction3Desc: string;
        howToGetTitle: string;
        byCar: string;
        byCarDesc: string;
        byTaxi: string;
        byTaxiDesc: string;
        byPublicTransport: string;
        byPublicTransportDesc: string;
        parkingAtBlanes: string;
        parkingAtBlanesDesc: string;
        boatDestinationsTitle: string;
        boatDestinationsDesc: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
      };
    };
    costaBrava?: {
      hero: {
        title: string;
        subtitle: string;
        badgePort: string;
        badgeCapacity: string;
        badgeLicense: string;
      };
      sections: {
        introP1: string;
        introP2: string;
        introP3: string;
        whyChooseTitle: string;
        covesTitle: string;
        covesDesc: string;
        calmWatersTitle: string;
        calmWatersDesc: string;
        accessibleTitle: string;
        accessibleDesc: string;
        allLevelsTitle: string;
        allLevelsDesc: string;
        navigationGuideTitle: string;
        routeBlanesLloret: string;
        routeBlanesLloretDesc: string;
        routeBlanesTossa: string;
        routeBlanesTossaDesc: string;
        routeBlaneSantFeliu: string;
        routeBlaneSantFeliuDesc: string;
        routeBlaneCalaBrava: string;
        routeBlaneCalaBravaDesc: string;
        boatTypesTitle: string;
        noLicenseTitle: string;
        noLicensePower: string;
        noLicenseCapacity: string;
        noLicenseNavigation: string;
        noLicenseFuel: string;
        noLicensePrice: string;
        noLicenseDesc: string;
        licensedTitle: string;
        licensedPower: string;
        licensedCapacity: string;
        licensedNavigation: string;
        licensedFuel: string;
        licensedPrice: string;
        licensedDesc: string;
        bestCovesTitle: string;
        calaBravaName: string;
        calaBravaDesc: string;
        calaSantFrancescName: string;
        calaSantFrancescDesc: string;
        calaTreumalName: string;
        calaTreumalDesc: string;
        calaBBoadellaName: string;
        calaBBoadellaDesc: string;
        platjaPalomeraName: string;
        platjaPalomeraDesc: string;
        pricingTitle: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButton: string;
        crossLinkEnglish: string;
      };
      faq: {
        experienceQ: string;
        experienceA: string;
        distanceQ: string;
        distanceA: string;
        weatherQ: string;
        weatherA: string;
        petsQ: string;
        petsA: string;
      };
    };
    tordera?: TownLocationPage;
    palafolls?: TownLocationPage;
    pineda?: TownLocationPage;
    newsletter: {
      title: string;
      subtitle: string;
      placeholder: string;
      button: string;
      success: string;
      error: string;
    };
  };

  // Category License-Free Page
  categoryLicenseFree?: {
    heroTitle: string;
    // Post-era copy (RD 1188/2025), picked with eraCopy() from 2026-10-01.
    postEraHeroTitle?: string;
    postEraHeroDescription?: string;
    postEraBadge?: string;
    postEraCtaButton?: string;
    postEraNoticeTitle?: string;
    postEraNoticeBody?: string;
    postEraNoticeLink?: string;
    postEraFaqCarnetAnswer?: string;
    heroDescription: string;
    badgeNoLicense: string;
    badgePower: string;
    badgeCapacity: string;
    whatAreTitle: string;
    freeNavigation: string;
    freeNavigationDesc: string;
    easyToHandle: string;
    easyToHandleDesc: string;
    safeLimits: string;
    safeLimitsDesc: string;
    completeEquipment: string;
    completeEquipmentDesc: string;
    // "Lancha / embarcación / barca" synonym section (GSC 2026-06-10:
    // ~190 impressions with zero targeting). Optional: older locales render
    // the section only when present.
    synonymsTitle?: string;
    synonymsBody?: string;
    fleetTitle: string;
    advantagesTitle: string;
    totalAccessibility: string;
    noLicenseNeeded: string;
    quickLearning: string;
    lowerCost: string;
    perfectBeginners: string;
    guaranteedFun: string;
    accessCoves: string;
    idealFamilies: string;
    safeCoastalNavigation: string;
    immediateAvailability: string;
    safetyTitle: string;
    minRequirements: string;
    minAge: string;
    validId: string;
    deposit: string;
    safetyBriefing: string;
    safetyIncluded: string;
    lifeJackets: string;
    fireExtinguisher: string;
    vhfRadio: string;
    civilLiability: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
    // Section A: Legal framework
    regulationTitle: string;
    regulationIntro: string;
    regulationRequirements: string;
    regulationAllowed: string;
    regulationNotAllowed: string;
    regulationFuelIncluded: string;
    // Section B: Detailed comparison
    comparisonTitle: string;
    comparisonIntro: string;
    comparisonBoatName: string;
    comparisonCapacity: string;
    comparisonEngine: string;
    comparisonBestFor: string;
    comparisonPriceLow: string;
    comparisonPriceHigh: string;
    comparisonSolar450: string;
    comparisonRemus450: string;
    comparisonAstec400: string;
    comparisonAstec480: string;
    // Section C: Testimonials
    testimonialsTitle: string;
    testimonial1Name: string;
    testimonial1Text: string;
    testimonial1Context: string;
    testimonial2Name: string;
    testimonial2Text: string;
    testimonial2Context: string;
    testimonial3Name: string;
    testimonial3Text: string;
    testimonial3Context: string;
    testimonial4Name: string;
    testimonial4Text: string;
    testimonial4Context: string;
    // FAQ additions
    faqSpeedQuestion: string;
    faqSpeedAnswer: string;
    faqChildrenQuestion: string;
    faqChildrenAnswer: string;
    faqDistanceQuestion: string;
    faqDistanceAnswer: string;
    // GSC 2026-05-18: FAQ long-tail para "alquiler barco sin carnet/experiencia"
    faqCarnetQuestion: string;
    faqCarnetAnswer: string;
    faqExperienceQuestion: string;
    faqExperienceAnswer: string;
    faqGroupSizeQuestion: string;
    faqGroupSizeAnswer: string;
    // Fase 2 SEO 2026-07-24: FAQ que espejan queries exactas (qué barco / precio por horas / mal tiempo)
    faqWhichBoatQuestion: string;
    faqWhichBoatAnswer: string;
    faqPriceQuestion: string;
    faqPriceAnswer: string;
    faqWeatherQuestion: string;
    faqWeatherAnswer: string;
    // GSC 2026-05-21: HowTo schema + sección "Cómo alquilar" (rescate pos 13→18)
    // Opcionales hasta que i18n:translate propague a los 7 idiomas (es queda 1º).
    howToTitle?: string;
    howToIntro?: string;
    howToStep1Title?: string;
    howToStep1Text?: string;
    howToStep2Title?: string;
    howToStep2Text?: string;
    howToStep3Title?: string;
    howToStep3Text?: string;
    howToStep4Title?: string;
    howToStep4Text?: string;
    howToStep5Title?: string;
    howToStep5Text?: string;
    howToDurationLabel?: string;
    howToDurationValue?: string;
    howToCostLabel?: string;
    howToCostValue?: string;
    // GSC 2026-05-21: comparativa vs marketplaces (ALERT SamBoat price floor)
    vsMarketplacesTitle?: string;
    vsMarketplacesIntro?: string;
    vsMarketplacesCol1?: string;
    vsMarketplacesCol2?: string;
    vsMarketplacesRow1Label?: string;
    vsMarketplacesRow1Direct?: string;
    vsMarketplacesRow1Market?: string;
    vsMarketplacesRow2Label?: string;
    vsMarketplacesRow2Direct?: string;
    vsMarketplacesRow2Market?: string;
    vsMarketplacesRow3Label?: string;
    vsMarketplacesRow3Direct?: string;
    vsMarketplacesRow3Market?: string;
    vsMarketplacesRow4Label?: string;
    vsMarketplacesRow4Direct?: string;
    vsMarketplacesRow4Market?: string;
    vsMarketplacesRow5Label?: string;
    vsMarketplacesRow5Direct?: string;
    vsMarketplacesRow5Market?: string;
    vsMarketplacesConclusion?: string;
  };

  // Category Licensed Page
  // Retargeted 2026-08-06 to the self-drive powerboat vocabulary (lancha /
  // sin patrón / Tossa). The server FAQPage and HowTo schemas are built from
  // these same keys, so renaming any of them changes the emitted JSON-LD.
  categoryLicensed?: {
    heroTitle: string;
    /** One-sentence hero subtitle; "{price}" is replaced by the live catalog minimum. */
    heroSubtitle: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    heroDescription: string;
    badgeLicense: string;
    badgePower: string;
    badgeCapacity: string;
    whatAreTitle: string;
    advancedNavigation: string;
    advancedNavigationDesc: string;
    greaterFreedom: string;
    greaterFreedomDesc: string;
    professionalEquipment: string;
    professionalEquipmentDesc: string;
    superiorPerformance: string;
    superiorPerformanceDesc: string;
    synonymsTitle: string;
    synonymsBody: string;
    routeTitle: string;
    routeIntro: string;
    routeStopLloret: string;
    routeStopSantaCristina: string;
    routeStopCanyelles: string;
    routeStopTossa: string;
    requirementsTitle: string;
    acceptedLicenses: string;
    licenciaNavegacion: string;
    per: string;
    pnb: string;
    yachtCaptain: string;
    icc: string;
    euEquivalent: string;
    verifierLead: string;
    additionalRequirements: string;
    minAge: string;
    validId: string;
    validLicense: string;
    deposit: string;
    technicalBriefing: string;
    fleetTitle: string;
    comparisonTitle: string;
    comparisonIntro: string;
    comparisonBoatName: string;
    comparisonCapacity: string;
    comparisonEngine: string;
    comparisonBestFor: string;
    comparisonPriceLow: string;
    comparisonPriceHigh: string;
    comparisonMingolla: string;
    comparisonTrimarchi: string;
    comparisonPacific: string;
    regulationTitle: string;
    regulationIntro: string;
    regulationForeign: string;
    regulationFuelDeposit: string;
    howToTitle: string;
    howToIntro: string;
    howToStep1Title: string;
    howToStep1Text: string;
    howToStep2Title: string;
    howToStep2Text: string;
    howToStep3Title: string;
    howToStep3Text: string;
    howToStep4Title: string;
    howToStep4Text: string;
    howToStep5Title: string;
    howToStep5Text: string;
    vsMarketplacesTitle: string;
    vsMarketplacesIntro: string;
    vsMarketplacesCol1: string;
    vsMarketplacesCol2: string;
    vsMarketplacesRow1Label: string;
    vsMarketplacesRow1Direct: string;
    vsMarketplacesRow1Market: string;
    vsMarketplacesRow2Label: string;
    vsMarketplacesRow2Direct: string;
    vsMarketplacesRow2Market: string;
    vsMarketplacesRow3Label: string;
    vsMarketplacesRow3Direct: string;
    vsMarketplacesRow3Market: string;
    vsMarketplacesRow4Label: string;
    vsMarketplacesRow4Direct: string;
    vsMarketplacesRow4Market: string;
    vsMarketplacesConclusion: string;
    faqSinPatronQuestion: string;
    faqSinPatronAnswer: string;
    faqTossaQuestion: string;
    faqTossaAnswer: string;
    faqLanchaQuestion: string;
    faqLanchaAnswer: string;
    faqTitulacionQuestion: string;
    faqTitulacionAnswer: string;
    faqForeignLicenseQuestion: string;
    faqForeignLicenseAnswer: string;
    faqPriceQuestion: string;
    faqPriceAnswer: string;
    faqFuelQuestion: string;
    faqFuelAnswer: string;
    faqDepositQuestion: string;
    faqDepositAnswer: string;
    faqWeatherQuestion: string;
    faqWeatherAnswer: string;
    faqCrossLinkLabel: string;
    crossLinkFromFree: string;
    linksTitle: string;
    linksBlanes: string;
    linksTossa: string;
    linksBlogTossa: string;
    linksPricing: string;
    linksNoLicense: string;
    linksSkipper: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };

  // Blog Page
  blogPage?: {
    title: string;
    subtitle: string;
    breadcrumbHome: string;
    breadcrumbBlog: string;
    article: string;
    articles: string;
    inCategory: string;
    filterPlaceholder: string;
    allCategories: string;
    searchPlaceholder: string;
    noArticles: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    prevPage: string;
    nextPage: string;
    goToPage: string;
    featuredArticle: string;
    readMore: string;
    minRead: string;
    ctaBanner: string;
    ctaBannerButton: string;
  };

  // Blog Detail Page
  blogDetail?: {
    breadcrumbHome: string;
    breadcrumbBlog: string;
    backToBlog: string;
    relatedArticles: string;
    readMore: string;
    notFoundTitle: string;
    notFoundDescription: string;
    shareArticle: string;
    copyLink: string;
    linkCopied: string;
    share: string;
    minRead: string;
    previousArticle: string;
    nextArticle: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    newsletterSuccess: string;
    newsletterError: string;
    tableOfContents: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBookNow: string;
    ctaWhatsApp: string;
    relatedDestinationsTitle?: string;
    relatedBlanesName?: string;
    relatedBlanesDesc?: string;
    relatedLloretName?: string;
    relatedLloretDesc?: string;
    relatedTossaName?: string;
    relatedTossaDesc?: string;
  };

  // Social Proof Strip (homepage)
  socialProof: {
    googleReviews: string;
    happyCustomers: string;
    since2020: string;
  };

  // License Comparison Section (homepage)
  comparison: {
    title: string;
    subtitle: string;
    withLicense: string;
    withLicenseDesc: string;
    licenseRequired: string;
    licenseFeature1: string;
    licenseFeature2: string;
    licenseFeature3: string;
    licenseFeature4: string;
    titulin: string;
    titulinDesc: string;
    titulinBadge: string;
    titulinFeature1: string;
    titulinFeature2: string;
    titulinFeature3: string;
    titulinFeature4: string;
    titulinCta: string;
    captained: string;
    captainedDesc: string;
    captainedBadge: string;
    captainedFeature1: string;
    captainedFeature2: string;
    captainedFeature3: string;
    captainedFeature4: string;
    captainedCta: string;
    licenseFreeBannerTitle: string;
    licenseFreeBannerBody: string;
    licenseFreeBannerCta: string;
    fromPrice: string;
    // Fleet comparison table
    compare: string;
    tableCapacity: string;
    tableLicense: string;
    tableEngine: string;
    tableDuration: string;
    tablePriceFrom: string;
    tablePricePerPerson: string;
    tableRating: string;
    tableFuelIncluded: string;
    tableYes: string;
    tableNo: string;
    viewBoats: string;
    viewAll: string;
  };

  // Exit Intent Modal
  // Lo que queda del popup de salida, borrado en jul-2026 junto con el código de
  // descuento que anunciaba y que no existía en la base de datos: el botón del quiz.
  exitIntent?: {
    quizCta: string;
  };

  // Price Anchoring
  pricing?: {
    save: string;
    highSeason: string;
    depositLabel: string;
    depositRefundable: string;
    payAtPort: string;
  };

  // Price Summary (persistent during booking flow)
  priceSummary?: {
    base: string;
    extras: string;
    discount: string;
    total: string;
    seeDetails: string;
  };

  // Boat Recommendation
  recommendation?: {
    howManyPeople: string;
    people: string;
    recommendedForYou: string;
    bestFor: string;
    all: string;
    licenseFilter: string;
    withoutLicense: string;
    withLicense: string;
  };

  // Boat Quiz (3-step recommender wizard launched from Hero CTA)
  boatQuiz?: {
    dialogTitle: string;
    title: string;
    subtitle: string;
    q1: string;
    q1options: [string, string, string, string];
    q2: string;
    q2options: [string, string, string];
    q3: string;
    q3options: [string, string, string];
    result: string;
    bestMatch: string;
    alsoConsider: string;
    bookNow: string;
    viewDetails: string;
    back: string;
    restart: string;
    people: string;
    noMatchTitle?: string;
    noMatchCta?: string;
    reasons: Record<string, string>;
  };

  // Social Proof Toast (FOMO notification)
  socialProofToast?: {
    booked: string;
    forPeople: string;
    from: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    recently: string;
  };

  // Review Summary (step 4 booking review card)
  reviewSummary?: {
    title: string;
    modify: string;
    modifyShort?: string;
    schedule?: string;
  };

  // Endowment Effect (possessive language after boat selection)
  endowment?: {
    yourTripIn: string; // "Tu viaje en {boat}" — step 2 header with boat name
    customizeExperience: string; // "Personaliza tu experiencia" — step 3 header
    confirmYourBooking: string; // "Confirma tu reserva" — step 4 header
    yourPrice: string; // "Tu precio" — price summary label
    yourTrip: string; // "Tu viaje" — progress bar step 2 label
    yourExperience: string; // "Tu experiencia" — progress bar step 3 label
    confirmStep: string; // "Confirmar" — progress bar step 4 label
    yourBoat: string; // "Tu {boat}" — review summary boat name
  };

  // Reciprocity — free value before asking for booking
  reciprocity?: {
    captainTip: string;
    captainTipText: string;
    whatToBring: string;
    sunscreen: string;
    towels: string;
    waterSnacks: string;
    sunglasses: string;
    camera: string;
    freeGuideTitle: string;
    freeGuideSubtitle: string;
    sendFreeGuide: string;
    freeGuideSent: string;
  };

  // Final CTA (peak-end conversion section)

  // HowTo JSON-LD of the home (structured data only, not rendered): localized so the schema is never es/en literals
  homeHowTo: {
    name: string;
    description: string;
    steps: Array<{ name: string; text: string }>;
  };

  // FAQ Preview (homepage accordion — 12 items)
  faqPreview?: {
    title: string;
    subtitle: string;
    viewAll: string;
    items: Array<{
      id: string;
      question: string;
      answer: string;
    }>;
  };

  // Booking Trust Strip (inside booking modal)
  bookingTrust?: {
    customers: string;
    rating: string;
    confirmation: string;
    /** Honest footnote for the `freeCancellation` pill — the real policy
     *  is "subject to availability of the new date", reflected by the `*`
     *  in the pill copy. Rendered as small italic text below the banner. */
    securePayment: string;
    insuranceIncluded: string;
    /** P2.1: SLA reassurance pill shown across the wizard stages. */
    replyTime?: string;
  };

  // Hold Countdown (booking form urgency timer)
  holdCountdown?: {
    reserved: string;
    expired: string;
    selectAnother: string;
    hurry: string;
    expiredSoft: string;
    verifyButton: string;
  };

  // Fleet Scarcity Badges
  scarcity?: {
    soldOutToday: string;
    onlyXSlots: string;
    availableToday: string;
  };

  // Season Urgency Banner
  // Authority Badges & Trust Credentials
  authority?: {
    yearsExperience: string;
    fullInsurance: string;
    foreignLicenseVerified: string;
    happyCustomers: string;
    fleetInsured: string;
    zeroIncidents: string;
    certifiedCaptains: string;
    officialPort: string;
    registeredBusiness: string;
    maritimeInsurance: string;
    gdprCompliant: string;
  };

  // Booking Confirmation (post-booking peak-end experience)
  confirmation?: {
    title: string;
    /** P2.5: prominent SLA reassurance right under the success title. */
    responseTime?: string;
    summary: string;
    labels?: {
      boat: string;
      date: string;
      time: string;
      duration: string;
      people: string;
      price: string;
    };
    copyError?: string;
    copyErrorDescription?: string;
    copyCode?: string;
    checklist: string;
    checklistItems: string[];
    whatsNext: string;
    whatsNextSteps: string[];
    shareTitle: string;
    shareWhatsApp: string;
    copyLink: string;
    shareWhatsAppMessage: string;
    repeatBooking: string;
    saveDiscount: string;
    discountCode: string;
    linkCopied: string;
    close: string;
  };

  // Return Visitor Banner
  returnVisitor?: {
    welcomeBack: string;
    stillThinking: string;
    continueBooking: string;
    checkAvailability: string;
  };

  // Not Found Page
  notFound?: {
    title: string;
    description: string;
    backHome: string;
  };

  // Cancel Booking Page
  cancelBooking?: {
    tokenNotFound: string;
  };

  // Accessibility aria-labels
  a11y: {
    goToHomePage: string;
    bookBoatNow: string;
    accessMyAccount: string;
    openNavMenu: string;
    closeNavMenu: string;
    mobileNavMenu: string;
    switchToLightMode: string;
    switchToDarkMode: string;
    decreasePeople: string;
    increasePeople: string;
    remove: string;
    bookingForm: string;
    goBackToStep: string;
    continueToStep: string;
    submitBookingWhatsApp: string;
    sendingBooking?: string;
    openingWhatsApp?: string;
    retry?: string;
    sending?: string;
    maxPeople?: string;
    minPeople?: string;
    filterByLicense: string;
    phonePrefix: string;
    scrollToTop: string;
    close: string;
    callPhone: string;
    sendEmail: string;
    viewOnMap: string;
    checkWhatsApp: string;
    viewBoatDetails: string;
    gridView: string;
    reviewPrev: string;
    reviewNext: string;
    stepOf: string;
    adminAccess?: string;
  };

  // Neuro CRO techniques
  neuro?: {
    mostPopular: string;
    bestValue: string;
    perHour: string;
  };

  // Editorial moment — full-bleed photographic break in the home (between Fleet and Reviews)
  editorialMoment?: {
    copy: string;
    alt: string;
  };

  // Emotion tags for boat cards (identity-based decision making)
  emotionTags?: {
    sunLovers: string;
    familyFavorite: string;
    alwaysAvailable: string;
    bestPrice: string;
    premiumNoLicense: string;
    explorer: string;
    adrenaline: string;
    luxury: string;
    vip: string;
  };

  // Value stacking at checkout
  valueStack?: {
    title: string;
    fuelIncluded: string;
    insurance: string;
    safetyEquipment: string;
    briefing: string;
    securePayment: string;
    gpsAndSonar: string;
    professionalSkipper: string;
  };

  // Live Interest Indicator
  liveInterest?: {
    viewing: string;
  };

  // Adaptive Urgency
  adaptiveUrgency?: {
    highDemandWeekend: string;
    bookingsToday: string;
    mostBookedWeek: string;
    onlyXSlots: string;
    limitedAvailability: string;
  };

  // Progressive Trust Escalation
  trustEscalation?: {
    familiesThisSeason: string;
    bookingsThisWeek: string;
    officialPort: string;
    googleRating: string;
    fullInsurance: string;
    yearsExperience: string;
  };

  // Sensory Hero Copy (time & season aware)
  sensoryHero?: {
    morningLine: string;
    afternoonLine: string;
    eveningLine: string;
    nightLine: string;
    seasonLow: string;
    seasonMid: string;
    seasonHigh: string;
    seasonOff: string;
  };

  // Boat descriptions (keyed by boat ID)
  boatDescriptions?: Record<string, string>;
  /** One-line card blurbs (<=95 chars), shown whole on the fleet cards. */
  boatTeasers?: Record<string, string>;

  // Navigation range component (used on home + Lloret page)
  rangeFromBlanes?: {
    eyebrowHome: string;
    headlineHome: string;
    introHome: string;
    eyebrowLloret: string;
    headlineLloret: string;
    introLloret: string;
    sinLicenciaTitle: string;
    limitLabel: string;
    limitBoxTitle: string;
    limitBoxBody: string;
    noteNorthOfFenals: string;
    conLicenciaTitle: string;
    conLicenciaIntro: string;
    ext: {
      lloretCenter: string;
      canyelles: string;
      morisca: string;
      tossa: string;
      platjaAro: string;
    };
    ctaFleet: string;
    ctaLicensed: string;
    internalLinks?: string;
  };

  activitySunset?: {
    faqItems: Array<{ question: string; answer: string }>;
    sunsetTimes?: Array<{ month: string; time: string; suggestion: string }>;
    viewpoints?: Array<{ name: string; description: string; distance: string }>;
    romanticIdeas?: Array<{ title: string; description: string }>;
    heroTitle?: string;
    heroDescription?: string;
    badgeGoldenHour?: string;
    badgeDuration?: string;
    badgeCouples?: string;
    whyTitle?: string;
    whyGoldenHourTitle?: string;
    whyGoldenHourDesc?: string;
    whyPrivateTitle?: string;
    whyPrivateDesc?: string;
    whyAffordableTitle?: string;
    whyAffordableDesc?: string;
    whyTemperatureTitle?: string;
    whyTemperatureDesc?: string;
    viewpointsTitle?: string;
    sunsetTimesTitle?: string;
    sunsetTimesTableMonth?: string;
    sunsetTimesTableTime?: string;
    sunsetTimesTableDeparture?: string;
    sunsetTimesNote?: string;
    romanticIdeasTitle?: string;
    whatToBringTitle?: string;
    whatToBringEssentials?: string;
    whatToBringEssentialItems?: string[];
    whatToBringNice?: string;
    whatToBringNiceItems?: string[];
    exploreMore?: string;
    linkNoLicense?: string;
    linkSnorkel?: string;
    linkPrices?: string;
    linkBlanes?: string;
    linkRoutes?: string;
    faqTitle?: string;
    ctaTitle?: string;
    ctaDescription?: string;
    ctaWhatsApp?: string;
    ctaViewBoats?: string;
    breadcrumbHome?: string;
    breadcrumbSunset?: string;
  };
  activitySnorkel?: {
    faqItems: Array<{ question: string; answer: string }>;
    spots?: Array<{
      name: string;
      distance: string;
      depth: string;
      highlights: string;
      ideal: string;
    }>;
    recommendedBoats?: Array<{
      name: string;
      duration: string;
      price: string;
      description: string;
    }>;
    depthLabel?: string;
    heroTitle?: string;
    heroDescription?: string;
    badgeSpots?: string;
    badgeVisibility?: string;
    badgeDuration?: string;
    whyTitle?: string;
    whyAccessTitle?: string;
    whyAccessDesc?: string;
    whyBaseTitle?: string;
    whyBaseDesc?: string;
    whyMultiTitle?: string;
    whyMultiDesc?: string;
    whyNoExpTitle?: string;
    whyNoExpDesc?: string;
    spotsTitle?: string;
    equipmentTitle?: string;
    includedTitle?: string;
    includedItems?: string[];
    rentalTitle?: string;
    rentalItems?: string[];
    boatsTitle?: string;
    routeTitle?: string;
    routeSteps?: Array<{ title: string; desc: string }>;
    exploreTitle?: string;
    linkNoLicense?: string;
    linkLicensed?: string;
    linkFamilies?: string;
    linkPrices?: string;
    linkRoutes?: string;
    ctaTitle?: string;
    ctaDescription?: string;
    ctaWhatsApp?: string;
    ctaViewBoats?: string;
    faqTitle?: string;
  };
  activityFamilies?: {
    faqItems: Array<{ question: string; answer: string }>;
    safetyFeatures?: Array<{ title: string; description: string }>;
    familyRoutes?: Array<{
      name: string;
      stops: string[];
      description: string;
      price: string;
      tip: string;
    }>;
    heroTitle?: string;
    heroDescription?: string;
    badgeNoLicense?: string;
    badgeKidsVests?: string;
    badgeFuel?: string;
    whyTitle?: string;
    whyMemoriesTitle?: string;
    whyMemoriesDesc?: string;
    whyNoStressTitle?: string;
    whyNoStressDesc?: string;
    whyCalmCovesTitle?: string;
    whyCalmCovesDesc?: string;
    whyFlexTitle?: string;
    whyFlexDesc?: string;
    safetyTitle?: string;
    routesTitle?: string;
    stopsLabel?: string;
    tipLabel?: string;
    whatToBringTitle?: string;
    essentialTitle?: string;
    essentialItems?: string[];
    recommendedTitle?: string;
    recommendedItems?: string[];
    optionalTitle?: string;
    optionalItems?: string[];
    exploreTitle?: string;
    linkNoLicense?: string;
    linkSnorkel?: string;
    linkPrices?: string;
    linkBlanes?: string;
    linkRoutes?: string;
    ctaTitle?: string;
    ctaDescription?: string;
    ctaWhatsApp?: string;
    ctaViewBoats?: string;
    faqTitle?: string;
  };
  activityFishing?: {
    faqItems: Array<{ question: string; answer: string }>;
    fishSpecies?: Array<{ name: string; season: string; where: string; technique: string }>;
    recommendedBoats?: Array<{
      type: string;
      capacity: string;
      autonomy: string;
      price: string;
      advantages: string[];
      recommendation: string;
    }>;
    fishingSpots?: Array<{ name: string; distance: string; target: string; description: string }>;
    heroTitle?: string;
    heroDescription?: string;
    badgeSpecies?: string;
    badgeLicense?: string;
    badgeDuration?: string;
    whyTitle?: string;
    whyLocationTitle?: string;
    whyLocationDesc?: string;
    whyPortTitle?: string;
    whyPortDesc?: string;
    whyVarietyTitle?: string;
    whyVarietyDesc?: string;
    whySeasonTitle?: string;
    whySeasonDesc?: string;
    speciesTitle?: string;
    seasonLabel?: string;
    whereLabel?: string;
    techniqueLabel?: string;
    boatsTitle?: string;
    spotsTitle?: string;
    targetLabel?: string;
    regulationsTitle?: string;
    licenseTitle?: string;
    licenseDesc?: string;
    catchLimitsTitle?: string;
    catchLimitsItems?: string[];
    minSizesTitle?: string;
    minSizesItems?: string[];
    prohibitedTitle?: string;
    prohibitedDesc?: string;
    equipmentTitle?: string;
    whatToBringTitle?: string;
    whatToBringItems?: string[];
    whereBaitTitle?: string;
    whereBaitDesc?: string;
    recommendationsTitle?: string;
    recommendationsDesc?: string;
    exploreTitle?: string;
    linkLicensed?: string;
    linkNoLicense?: string;
    linkSnorkel?: string;
    linkPrices?: string;
    linkBlanes?: string;
    ctaTitle?: string;
    ctaDescription?: string;
    ctaWhatsApp?: string;
    ctaViewBoats?: string;
    faqTitle?: string;
  };

  whatsappMessages?: {
    bookingWithBoatAndPrice: string;
    bookingWithBoat: string;
    bookingGeneric: string;
  };

  locationBarcelona?: {
    hero: {
      title: string;
      description: string;
      badgeDistance: string;
      badgeLicense: string;
      badgeWaters: string;
    };
    whyBlanes: Record<string, string>;
    howToGet: Record<string, string>;
    boats: Record<string, string>;
    faqTitle: string;
    faqItems?: Array<{ question: string; answer: string }>;
    cta: {
      title: string;
      subtitle: string;
      reserveButton: string;
      viewPricesButton: string;
    };
    blog: {
      title: string;
      description: string;
    };
  };

  faqPage?: {
    schemaName: string;
    schemaDescription: string;
    whatsappGenericMessage: string;
    contactTitle?: string;
    contactDesc?: string;
    contactWhatsApp?: string;
    contactBooking?: string;
    searchPlaceholder: string;
    searchCount: string;
    searchCountOne: string;
    searchEmpty: string;
    searchClear: string;
    categories: Record<string, string>;
    items: Record<string, { question: string; answer: string }>;
  };

  pricingPage?: {
    heroTitle: string;
    heroSubtitle: string;
    fuelBadge: string;
    fleetCountSuffix: string;
    portAccessible: string;
    seasonLabels: { BAJA: string; MEDIA: string; ALTA: string };
    seasonNames: { BAJA: string; MEDIA: string; ALTA: string };
    seasonShort: { BAJA: string; MEDIA: string; ALTA: string };
    licenseTypes: {
      none: string;
      navegacion: string;
      pnb: string;
      per: string;
      patron_yate: string;
      capitan_yate: string;
      captained?: string;
    };
    licenseFallback: string;
    table: {
      boat: string;
      capacity: string;
      license: string;
    };
    fuelIncludedTag: string;
    fuelIncludedFull: string;
    perHour: string;
    perHourLong: string;
    from: string;
    reserveButton: string;
    reserveSpecificButton: string;
    peopleSuffix: string;
    info: {
      whatIncludesTitle: string;
      fuelIncludedItem: string;
      insurance: string;
      briefing: string;
      equipment: string;
      importantTitle: string;
      minPerHour: string;
      deposit: string;
      freeCancellation: string;
      licenseRequired: string;
    };
    faqTitle: string;
    faq: {
      q1: string;
      a1Template: string;
      q2: string;
      a2: string;
      q3: string;
      a3: string;
      q4: string;
      a4Template: string;
    };
    cta: {
      title: string;
      subtitle: string;
      button: string;
    };
  };

  // Boat FAQ (per-boat FAQ on /barco/:id, driven by admin data via shared/boatFaqBuilder)
  boatFaq?: {
    title: string;
    q1: string;
    a1Intro: string;
    a1PackItem: string;
    a1Empty: string;
    q2: string;
    a2: string;
    audienceSmall: string;
    audienceMedium: string;
    audienceLarge: string;
    q3: string;
    a3None: string;
    a3Captained?: string;
    a3Licensed: string;
    a3Fallback: string;
    q4: string;
    a4Base: string;
    a4Empty: string;
    a4FuelIncluded: string;
    a4FuelNotIncluded: string;
    qFuel: string;
    aFuel: string;
    q5: string;
    a5: string;
  };

  // License type labels (maps to boat.licenseType values from admin)
  licenseTypes?: {
    none: string;
    navegacion: string;
    pnb: string;
    per: string;
    patron_yate: string;
    capitan_yate: string;
    captained?: string;
  };

  legalPages?: {
    legalDisclaimer: string;
    privacy: {
      heroTitle: string;
      lastUpdated: string;
      sections: Array<{ title: string; body: string }>;
    };
    cookies: {
      heroTitle: string;
      lastUpdated: string;
      sections: Array<{ title: string; body: string }>;
    };
    /** Shown only outside Spanish on /condiciones-generales: the clause text is
     *  the Spanish contract and stays untranslated, so the notice points at the
     *  equivalent clauses in `terms`, which is localised. */
    condicionesGeneralesPage?: {
      langNoticeBody: string; // {termsLink} = link to the site terms page
      langNoticeLink: string;
    };
    terms: {
      heroTitle: string;
      lastUpdated: string;
      sections: Array<{ title: string; body: string }>;
    };
    accessibility: {
      heroTitle: string;
      lastUpdated: string;
      sections: Array<{ title: string; body: string }>;
    };
    // Aviso legal (LSSI-CE art. 10). La sección de identificación NO lleva los
    // datos en el texto: los rotula y el componente los rellena desde
    // shared/businessProfile.ts, que es la fuente de la razón social y el
    // domicilio. Traducir aquí un CIF o una calle es cómo se generó el drift
    // que tenían privacidad y términos.
    legalNotice: {
      heroTitle: string;
      lastUpdated: string;
      identificationTitle: string;
      labels: {
        legalName: string;
        taxId: string;
        registry: string;
        address: string;
        phone: string;
        email: string;
        activity: string;
      };
      activityValue: string;
      sections: Array<{ title: string; body: string }>;
    };
  };

  glossaryPage?: {
    seo: { title: string; description: string; keywords: string };
    breadcrumbName: string;
    h1: string;
    intro: string;
    filterAll: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaFleet: string;
    ctaFaq: string;
    schemaName: string;
    schemaDescription: string;
    categories: {
      titulacion: string;
      unidad: string;
      accion: string;
      parte: string;
      equipamiento: string;
      seguridad?: string;
      meteo?: string;
    };
    terms: Array<{ term: string; definition: string; category: string }>;
  };

  seoSchemas?: {
    seasonalEvent: {
      name: string;
      description: string;
    };
    coves: {
      listName: string;
      listDescription: string;
      propTimeFromPort: string;
      propDistance: string;
      propDistanceUnit: string;
      propLicenseRequired: string;
      propEndpoint: string;
      descriptions: {
        saPalomera: string;
        saForcanera: string;
        calaSantFrancescBlanes: string;
        calaDeSAgulla: string;
        calaTreumal: string;
        playaDeSantaCristina: string;
        calaSaBoadella: string;
        playaDeFenals: string;
      };
    };
  };

  blogAuthorByline?: {
    writtenBy: string;
    publishedOn: string;
    updatedOn: string;
    readMore: string;
    verifiedProfilesLabel: string;
  };

  homeReviewsBlock?: {
    title: string;
    subtitle: string;
    viewAll: string;
    fallbackAuthor: string;
  };

  contentSummary?: {
    keyTakeawaysTitle: string;
    quickFactsTitle: string;
  };

  // /testimonios page — full body copy (was hard-coded in JSX prior to 2026-05).
  relatedLocations?: {
    boatTitle: string;
    boatIntro: string;
    carTitle: string;
    carIntro: string;
    categoriesTitle: string;
    categoriesIntro: string;
    viewDetails: string;
    viewBoats: string;
    locations: Record<string, { name: string; description: string; duration: string }>;
    categories: Record<string, { name: string; description: string; features: string[] }>;
  };

  cookieBanner?: {
    ariaLabel: string;
    wink?: string;
    message: string;
    cookiesPolicy: string;
    privacyPolicy: string;
    essentialOnly: string;
    acceptAll: string;
  };

  testimonios?: {
    hero: {
      title: string;
      subtitle: string;
      ratingLabel: string;
    };
    intro: {
      title: string;
      paragraph1: string;
      paragraph2: string;
      imageAlt: string;
    };
    filter: {
      title: string;
      all: string;
    };
    card: {
      viewBoat: string;
    };
    pagination: {
      showMore: string;
      showing: string;
    };
    photoBreakAlt: string;
    cta: {
      title: string;
      paragraph: string;
      primary: string;
      secondary: string;
    };
    countries: Record<string, string>;
  };

  // Shared Sailing — "barco compartido" social experience validation landing
  sharedSailing: {
    navLabel: string;
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      priceHook: string;
      priceNote: string;
      scarcity: string;
      socialProof: string;
      cta: string;
    };
    chips: string[];
    faqTitle: string;
    faq: { q: string; a: string }[];
    form: {
      title: string;
      subtitle: string;
      name: string;
      namePlaceholder: string;
      phone: string;
      email: string;
      emailHint: string;
      people: string;
      when: string;
      whenFlexible: string;
      whenOptions: string[];
      pilot: string;
      pilotHint: string;
      pilotYes: string;
      pilotMaybe: string;
      pilotNo: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      reassurance: string;
      successTitle: string;
      successText: string;
      errorText: string;
      requiredError: string;
    };
  };
  jetski: {
    badge: string;
    requestCta: string;
    fromLabel: string;
    modal: {
      title: string;
      subtitle: string;
      slot: string;
      date: string;
      datePlaceholder: string;
      people: string;
      name: string;
      namePlaceholder: string;
      firstName: string;
      firstNamePlaceholder: string;
      lastName: string;
      lastNamePlaceholder: string;
      phone: string;
      email: string;
      emailHint: string;
      submit: string;
      submitting: string;
      reassurance: string;
      whatsappDirect: string;
      successTitle: string;
      successText: string;
      errorText: string;
      requiredError: string;
    };
  };
  jetskiLanding: {
    specCapacity?: string;
    /** "1 persona · {price}€ los 2" — derived from the slot's price2. */
    pricePerTwo?: string;
    fromLabel: string;
    ctaRequest: string;
    slotsTitle: string;
    includedTitle: string;
    faqTitle: string;
    reassurance: string;
    requirementsTitle?: string;
    priceColDuration?: string;
    priceColOne?: string;
    priceColTwo?: string;
    moreTitle?: string;
    circuito: JetskiLandingCopy;
    excursion: JetskiLandingCopy;
    efoil?: JetskiLandingCopy;
  };
  jetskiHub: {
    seoTitle: string;
    navLabel: string;
    hero: { title: string; subtitle: string; cta: string };
    intro: string;
    productsTitle: string;
    pricesTitle?: string;
    guide?: { title: string; text: string }[];
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  adiosPedroPage: {
    seoTitle: string;
    seoDescription: string;
    hero: { title: string; subtitle: string; cta: string };
    facts: string[];
    form: {
      title: string;
      subtitle: string;
      name: string;
      email: string;
      phone: string;
      instagram: string;
      marketing: string;
      privacy: string;
      privacyLink: string;
      submit: string;
      submitting: string;
      errName: string;
      errEmail: string;
      errPhone: string;
      errInstagram: string;
      errGeneric: string;
    };
    success: {
      title: string;
      text: string;
      whatsapp: string;
      waMessage: string;
      codeLabel: string;
      copy: string;
      copied: string;
      book: string;
    };
    stepsTitle: string;
    steps: { t: string; d: string }[];
    follow: string;
    termsTitle: string;
    terms: { q: string; a: string }[];
  };
  fuegosBlanesPage: {
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: { eyebrow: string; title: string; subtitle: string };
    chips: string[];
    intro: string;
    detailsTitle: string;
    details: { name: string; description: string }[];
    includesTitle: string;
    includes: string[];
    capacityNote: string;
    programTitle: string;
    program: { day: string; pyro: string }[];
    priceLabel: string;
    priceMeta: string;
    cta: string;
    ctaNote: string;
    whatsappMessage: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  // Página /garantias: explica las dos coberturas opcionales, el criterio
  // objetivo de mal tiempo y qué recibe el cliente con y sin garantía.
  garantiasPage: {
    navLabel: string;
    heroTitle: string;
    heroSubtitle: string;
    weatherTitle: string;
    withoutLabel: string;
    withoutBody: string;
    withLabel: string;
    withBody: string;
    criteriaTitle: string;
    /** Short label that leads each criterion: the value we actually measure. */
    criteriaMarks: string[];
    criteria: string[];
    depositTitle: string;
    depositBody: string;
    colStandard: string;
    colReduced: string;
    notInsurance: string;
    ctaTitle: string;
    ctaLabel: string;
    conditionsLink: string;
  };
  // Navigation licence (titulín) pillar page (/licencia-navegacion-titulin).
  // The server-side meta in seoInjector.ts reads seoTitle/seoDescription from
  // these same keys — renaming one desyncs the SSR head.
  navigationLicensePage?: {
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: { title: string; subtitle: string };
    /** Two lines beside the 6 (hours) and the 0 (exams) of the hero. */
    heroBadges: { hours: string[]; exams: string[] };
    paths: {
      title: string;
      tiles: Array<{ imageAlt: string }>;
    };
    chips: string[];
    newRule: { title: string; body: string; note: string };
    whatIs: { title: string; body: string };
    allows: {
      title: string;
      /** Label of the daylight card (when you can sail); `title` stays for the rest. */
      daylightLabel: string;
      items: string[];
      limits: { label: string; title: string; body: string };
      note: string;
    };
    bento: {
      durationLabel: string;
      durationFigure: string;
      durationUnit: string;
      durationNote: string;
      durationCellsAria: string;
      validLabel: string;
      validStatement: string;
      examLabel: string;
      examFigure: string;
      examUnit: string;
      examNote: string;
      expiryLabel: string;
      expiryStatement: string;
      rangeLabel: string;
      rangeFigure: string;
      rangeUnit: string;
      rangeNote: string;
      rangeAria: string;
      lengthLabel: string;
      lengthFigure: string;
      lengthUnit: string;
      lengthNote: string;
      fleetLabel: string;
      fleetCta: string;
      photoAlt: string;
    };
    course: { title: string; steps: { title: string; description: string }[]; note: string };
    fleet: { title: string; body: string; cta: string };
    faqTitle: string;
    faq: { q: string; a: string }[];
    alternative: { title: string; body: string; cta: string; imageAlt: string };
    boatClub: { text: string; cta: string };
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    whatsappMessage: string;
  };
  // Oficina de reservas en Lloret (Coast Rent, Centro Comercial Carabela, desde el 1-feb-2027).
  // Consumido por CoastrentOfficeNote.tsx, BookingConfirmation, ActivitatumTeaser y el
  // bodyFallback de seoInjector; el gating por fecha es carabelaOpen() de shared/coastrentLinks.
  coastrentOffice: {
    title: string;
    opensOn: string;
    open: string;
    departures: string;
    catalogCta: string;
    paddlePick: string;
    postBooking: string;
  };
  scootersPage: {
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: { title: string; subtitle: string };
    chips: string[];
    intro: string;
    vehiclesTitle: string;
    vehicles: { name: string; description: string }[];
    operatedByTitle: string;
    operatedByText: string;
    combineTitle: string;
    combineText: string;
    cta: string;
    ctaNote: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  // Boat Club landing (/boat-club): pre-launch waitlist for the subscription boat club.
  boatClubPage: {
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      /** Phone: the subtitle in one breath. */
      subtitleShort: string;
      /** Two short lines next to the lowest monthly fee. */
      feeBadge: string[];
      /** WhatsApp pill. */
      askShort: string;
    };
    cta: string;
    ctaWhatsapp: string;
    ctaNote: string;
    closeTitle: string;
    howTitle: string;
    howImageAlt: string;
    steps: { title: string; text: string }[];
    includesTitle: string;
    includes: string[];
    plansTitle: string;
    plansIntro: string;
    plans: { name: string; price: string; per: string; summary: string; features: string[]; note?: string }[];
    offSeason: { name: string; price: string; per: string; summary: string; totalLine: string; features: string[]; note: string };
    plansFootnote: string;
    /** Weekend rules. `all` and `some` are the legend of the 12 drawn places (4 of them with weekends). */
    weekend: { title: string; all: string; some: string; rows: { label: string; text: string }[]; note: string };
    /** Who skips the joining fee: your case, and what you get. */
    signup: { title: string; rows: { label: string; text: string }[]; note: string };
    outing: {
      title: string;
      intro: string;
      question: string; rentalRow: string;
      trips: string;
      perPartner: string;
      rentalRef: string;
      fuelNote: string;
    };
    proof: { title: string; text: string; link: string };
    pricing: {
      payLabel: string;
      payMonthly: string;
      payUpfront: string;
      paySaving: string;
      monthlyLine: string;
      upfrontLine: string;
      /** "{amount}": the Duo fee split between its two members. */
      perPartner: string;
      /** "{amount}": the one-off joining fee, next to every price. */
      signupLine: string;
      /** What every plan shares, said once under the cards. */
      allPlans: string;
      /** Button of each plan card; it opens the waitlist with that plan chosen. */
      planCta: string;
    };
    compareTitle: string;
    compareIntro: string;
    compare: { title: string; lead: string; text: string }[];
    requirementsTitle: string;
    requirements: string[];
    faqTitle: string;
    faq: { q: string; a: string }[];
    waitlist: {
      title: string;
      intro: string;
      firstName: string;
      lastName: string;
      phone: string;
      email: string;
      license: string;
      licenseYes: string;
      licenseNo: string;
      planLabel: string;
      planAny: string;
      submit: string;
      submitting: string;
      successTitle: string;
      successText: string;
      error: string;
      privacy: string;
      privacyLink: string;
      close: string;
    };
  };
  // Activities bridge page (/actividades-costa-brava) — everything on the coast
  // that is NOT a boat or a jet ski, operated by local companies and booked on
  // Activitatum. The activity keys must match ACTIVITATUM_PICKS in
  // shared/activitatumLinks.ts: the page joins copy and price by that key.
  activitiesPage?: {
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: { title: string; subtitle: string };
    chips: string[];
    intro: string;
    teaserTitle: string;
    teaserText: string;
    afterBoatTitle: string;
    afterBoatIntro: string;
    landDayTitle: string;
    landDayIntro: string;
    rainyDayTitle: string;
    priceFrom: string;
    activities: Record<string, { name: string; note: string }>;
    operatedByTitle: string;
    operatedByText: string;
    cta: string;
    ctaSecondary: string;
    ctaNote: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
  // Captained private excursion landing (/alquiler-barco-con-patron). The
  // server-side Service/FAQPage/HowTo schemas in seoInjector.ts are built from
  // these same keys — renaming one changes the emitted JSON-LD.
  captainedPage?: {
    seoTitle: string;
    seoDescription: string;
    heroTitle: string;
    /** One-sentence hero subtitle; "{price}" is replaced by the live catalog minimum. */
    heroSubtitle: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    heroDescription: string;
    badgeSkipper: string;
    badgeCapacity: string;
    badgeNoLicense: string;
    whatIsTitle: string;
    whatIsIntro: string;
    cardSkipperTitle: string;
    cardSkipperDesc: string;
    cardCovesTitle: string;
    cardCovesDesc: string;
    cardSwimTitle: string;
    cardSwimDesc: string;
    cardComfortTitle: string;
    cardComfortDesc: string;
    synonymsTitle: string;
    synonymsBody: string;
    routeTitle: string;
    routeIntro: string;
    routeStops: string[];
    routeNote: string;
    includedTitle: string;
    includedItems: string[];
    notIncludedTitle: string;
    notIncludedItems: string[];
    fuelNote: string;
    boatTitle: string;
    boatIntro: string;
    boatCta: string;
    specCapacityLabel: string;
    specEngineLabel: string;
    specLengthLabel: string;
    specDepositLabel: string;
    pricingTitle: string;
    pricingIntro: string;
    pricingColDuration: string;
    pricingDurations: string[];
    seasonLow: string;
    seasonMid: string;
    seasonHigh: string;
    pricingNote: string;
    forWhomTitle: string;
    forWhomItems: { title: string; text: string }[];
    howToTitle: string;
    howToIntro: string;
    howToSteps: { title: string; text: string }[];
    vsTitle: string;
    vsIntro: string;
    vsCaptainedTitle: string;
    vsCaptainedText: string;
    vsSelfDriveTitle: string;
    vsSelfDriveText: string;
    vsLinkLicensed: string;
    vsLinkFree: string;
    faq: { q: string; a: string }[];
    linksTitle: string;
    linksBlanes: string;
    linksTossa: string;
    linksPricing: string;
    linksGarantias: string;
    linksBlogTossa: string;
    crossLinkLabel: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  shopPage: {
    gate: {
      title: string;
      subtitle: string;
      placeholder: string;
      button: string;
      error: string;
    };
    seoTitle: string;
    seoDescription: string;
    navLabel: string;
    hero: {
      collabBadge: string;
      title: string;
      subtitle: string;
      limitedNote: string;
      credit: string;
      meta: string;
      cta: string;
    };
    products: {
      tee: { name: string; description: string };
      tote: { name: string; description: string };
    };
    colors: Record<string, string>;
    colorLabel: string;
    sizeLabel: string;
    viewBack: string;
    viewFront: string;
    viewEditorial: string;
    addToCart: string;
    outOfStock: string;
    lowStock: string;
    /** Sentence with a {n} placeholder for the remaining unit count. */
    unitsLeft: string;
    /** Sentence with a {color} placeholder for the other colourway. */
    alsoIn: string;
    selectSizeFirst: string;
    fitNote: string;
    trust: { pickup: string; shipping: string; payment: string };
    pack: {
      title: string;
      text: string;
      saving: string;
      instead: string;
      cta: string;
    };
    boatCta: { title: string; text: string; cta: string };
    cart: {
      title: string;
      empty: string;
      quantity: string;
      remove: string;
      subtotal: string;
      added: string;
      discount: string;
      freeShippingReached: string;
      /** Sentence with a {importe} placeholder for the missing amount. */
      toFreeShipping: string;
      shippingNote: string;
      checkout: string;
      checkoutLoading: string;
      securePayment: string;
      itemUnavailable: string;
      genericError: string;
      /** Sentence with a {enlace} placeholder for the terms-of-sale link. */
      legalNote: string;
      legalNoteLink: string;
    };
    delivery: {
      title: string;
      pickupTitle: string;
      pickupText: string;
      pickupLauraTitle: string;
      pickupLauraText: string;
      shippingTitle: string;
      shippingText: string;
    };
    designer: { title: string; text: string; cta: string };
    success: {
      title: string;
      text: string;
      pending: string;
      cta: string;
      orderLabel: string;
      total: string;
      discount: string;
    };
    cancelled: { title: string; text: string };
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
}
interface JetskiLandingCopy {
  navLabel: string;
  seoTitle: string;
  hero: { title: string; subtitle: string };
  chips: string[];
  intro: string;
  faq: { q: string; a: string }[];
  howTitle?: string;
  how?: string[];
  requirements?: string[];
  /** Translated "what's included"; falls back to the Spanish catalogue list. */
  included?: string[];
}
function deepMerge(
  target: Record<string, any>,
  fallback: Record<string, any>
): Record<string, any> {
  const result = { ...fallback, ...target };
  for (const key of Object.keys(fallback)) {
    if (
      typeof fallback[key] === "object" &&
      fallback[key] !== null &&
      !Array.isArray(fallback[key]) &&
      typeof target[key] === "object" &&
      target[key] !== null
    ) {
      result[key] = deepMerge(target[key], fallback[key]);
    }
  }
  return result;
}

// Translation hook — loads current language lazily; falls back to Spanish for missing keys
export function useTranslations(): Translations {
  const { language, currentTranslation } = useLanguage();
  if (language === "es") return currentTranslation as Translations;
  // Until the idle-loaded Spanish fallback arrives, serve the raw bundle.
  // CI (i18n:validate) guarantees all 8 locales are key-complete, so the
  // merge is a safety net against runtime drift, not a correctness need.
  if (!esFallback) return currentTranslation as Translations;
  return deepMerge(currentTranslation as Record<string, any>, esFallback) as Translations;
}
