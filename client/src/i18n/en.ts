import type { Translations } from "../lib/translations";

export const en: Translations = {
  account: {
    signIn: "Sign in",
    close: "Close",
    loginTitle: "Sign in",
    registerTitle: "Create your account",
    registerIntro: "Your rental history, 5% off after every trip, and access to the sailing school and the Boat Club, all in one place.",
    email: "Email",
    password: "Password",
    passwordHint: "At least 8 characters",
    showPassword: "Show password",
    hidePassword: "Hide password",
    firstName: "First name",
    lastName: "Last name",
    phonePrefix: "Prefix",
    phone: "Phone",
    howHeard: "How did you hear about us?",
    howHeardOptions: {
      social: "Social media",
      ai: "An AI assistant (ChatGPT, Gemini...)",
      friend: "A friend or family member",
      search: "Search engine (Google, Bing...)",
      ad: "An online ad",
      press: "A press article",
      other: "Other",
    },
    marketingOptIn: "I would like to receive offers and news from Costa Brava Rent a Boat by email. This is optional.",
    acceptPrefix: "I accept the ",
    termsLabel: "terms and conditions",
    acceptMid: " and have read the ",
    privacyLabel: "privacy policy",
    acceptSuffix: ".",
    submitRegister: "Create account",
    submitLogin: "Sign in",
    working: "One moment...",
    haveAccount: "Already have an account?",
    noAccount: "Don't have an account yet?",
    goLogin: "Sign in",
    goRegister: "Create one",
    sendLink: "Get a sign-in link by email",
    linkSent: "If an account exists for that email, we have sent you a sign-in link.",
    registeredTitle: "Account created",
    registeredBody: "We have sent you a link to confirm your email. Until you open it we cannot show you your rentals or your discount.",
    errInvalid: "Incorrect email or password.",
    errExists: "An account with this email already exists. Please sign in.",
    errGeneric: "We could not complete that. Please try again.",
    errRate: "Too many attempts. Try again in a few minutes.",
    greeting: "Hello, {name}",
    logout: "Sign out",
    tabs: {
      rentals: "Rentals",
      school: "Sailing school",
      club: "Boat Club",
    },
    signedOutTitle: "Sign in to see your account",
    signedOutBody: "Sign in or create your account to see your rentals, your discount and your panels.",
    verify: {
      title: "Confirm your email",
      body: "We have sent a link to {email}. Until you open it we cannot show you your rentals or your discount.",
      resend: "Resend link",
      sent: "Link sent. Check your inbox.",
      verifying: "Confirming your email...",
      failed: "The link has expired or was already used. Request a new one.",
    },
    rentals: {
      balanceTitle: "Your available discount",
      balanceRule: "You earn 5% when each rental is completed. It never expires, you can use all of it or just part, and the maximum you can accumulate is 25%.",
      balanceEmpty: "You have no discount yet: 5% is added when each rental is completed.",
      redeemTitle: "Redeem discount",
      redeemAmount: "Percentage to redeem",
      redeemCta: "Generate {percent}% code",
      redeemHelp: "You will receive a personal single-use code. Give it when you request your next booking.",
      codesTitle: "Your codes",
      codeAvailable: "Available",
      codeUsed: "Used",
      copy: "Copy",
      copied: "Copied",
      historyTitle: "Rental history",
      status: {
        completed: "Completed",
        upcoming: "Upcoming",
        pending: "Awaiting confirmation",
        cancelled: "Cancelled",
      },
      hours: "{n} h",
      emptyTitle: "No rentals yet",
      emptyBody: "Your first trip will appear here, and you will start earning discount with it.",
      emptyCta: "Book a boat",
      loadError: "We could not load your history. Please try again in a few minutes.",
    },
    sister: {
      schoolTitle: "Sailing school",
      schoolBody: "Your certificate, your invoices, the documents in your file and your code to invite friends.",
      schoolCta: "Open my school panel",
      schoolNone: "There is no course linked to this email yet. If you signed up with another email, sign in with that one.",
      schoolMore: "Discover the course",
      clubTitle: "Boat Club",
      clubBody: "Your plan, outing reservations, departure report and fees.",
      clubCta: "Open my club panel",
      clubNone: "There is no Boat Club membership linked to this email yet.",
      clubMore: "Discover the Boat Club",
      opening: "Opening...",
      unavailable: "This panel is not available from here yet. Please try again later.",
      error: "We could not open the panel. Please try again.",
    },
  },
  nav: {
    school: "Nautical School",
    home: "Home",
    licensedBoats: "Licensed boats",
    captained: "With skipper",
    boats: "Boats",
    allFleet: "Full fleet",
    more: "More",
    fleet: "Fleet",
    booking: "Booking",
    contact: "Contact",
    faq: "FAQ",
    giftCards: "Gift Cards",
    viewComponents: "View Components",
    jetski: "Jet skis",
    scooters: "Scooters",
    activities: "Activities",
    tienda: "Shop",
    bookNow: "Check Availability",
    myAccount: "My Account",
    skipToContent: "Skip to content",
    changeLanguage: "Change language",
  },
  photoLightbox: {
    title: "Image viewer",
    close: "Close viewer",
    previous: "Previous photo",
    next: "Next photo",
    altFallback: "Boating experience photo on the Costa Brava by {name}",
  },
  hero: {
    title: "Boat Rental, Boat Club\nand Nautical School in Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Boat rental, Boat Club\nand Nautical school",
    // Also the SSR/GEO fallback paragraph for locales without summaryGeo
    // (server/seoInjector.ts reads summaryGeo ?? subtitle for the home body).
    subtitle:
      "Rent a powerboat at the Port of Blanes and skipper it yourself: up to 115 HP, 7 seats and free rein all the way to Tossa de Mar. The basic Spanish Navigation Licence or an equivalent foreign title is enough, and we verify it online before you book. No licence yet? You sail with a professional skipper.",
    subtitleLine1: "Rent a boat, join our Boat Club or get your boating licence.",
    subtitleShort: "Rent a boat, join our Boat Club\nor get your boating licence.",
    subtitleLine2:
      "No licence yet? Go out with a professional skipper, or take the helm yourself with the titulín.",
    subtitleMobile: "Licensed powerboats from Blanes. Free rein to Tossa de Mar.",
    specsLine: "Up to 115 HP \u00B7 7 seats \u00B7 Free rein to Tossa de Mar and beyond",
    licenseNote:
      "The basic Navigation Licence is enough. We verify foreign titles online before you book.",
    bookNow: "Check Availability",
    findYourBoat: "Book now",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Book",
    ctaTitulinShort: "Get your licence",
    ctaTitulin: "Want your boating licence?",
    // Shown only while isLicenseFreeEraActive() (RD 1188/2025, until 2026-09-30).
    licenseFreeUntil: "No licence yet? Until September 30 you can still rent without one.",
    licenseFreeUntilCta: "See licence-free boats",
    imageAlt:
      "Rental powerboat cruising turquoise water near the coves of Blanes, Costa Brava",
    viewFleet: "See all boats",
    trustText: "No commitment \u2022 Instant confirmation \u2022 Transparent prices",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Location",
    googleRating: "4.8/5 on Google",
    reviewsLabel: "reviews",
    clients: "+5000 clients",
    insured: "Insured",
    experience: "+5 years exp.",
    instantConfirmation: "Instant confirmation",
    marqueeText:
      "Boat Rental in Blanes | Licensed Powerboats | Titulín | With Skipper",
    askWhatsApp: "Ask us on WhatsApp",
    testimonialQuote: "Amazing experience, we will definitely come back",
    testimonialQuoteShort: "We will be back",
    summaryTitle: "Costa Brava Rent a Boat at a glance",
    summaryShort: "Licensed motorboats or boats with a skipper from Blanes harbour, plus jet skis, eFoil and the Boat Club. Service in 8 languages.",
    summaryGeoPostEra: "Costa Brava Rent a Boat runs three lines from the Port of Blanes: rental of 80 to 115 HP powerboats for licensed skippers and a private excursion with a captain, plus jet skis and eFoil; the Boat Club, a shared boat with a monthly fee from €220 and an open waitlist; and a nautical school that will open in the port and has no enrolment yet. From 1 October 2026 Spanish law (RD 1188/2025) requires a boating licence to rent: the Licencia de Navegación, which takes 1 day with no exam, is enough, as is an equivalent foreign licence that we verify online. Service in 8 languages. Season from April to October.",
    summaryGeo:
      "Costa Brava Rent a Boat operates the largest boat rental fleet in the Port of Blanes with 9 boats: 3 powerboats of 80 to 115 HP for licensed skippers, 5 boats without a licence (rentable through September 30, 2026, when Royal Decree 1188/2025 starts requiring a nautical qualification from every renter) and 1 private excursion with skipper. The basic Navigation Licence, the one-day no-exam titul\u00EDn, or an equivalent foreign title we verify online. Assistance in 8 languages. Season from April to October. 4.8\u2605 on Google with over 300 reviews.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Open daily from 09:00 to 20:00, April to October.",
    coves: "Coves within reach of the port: Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella and Fenals.",
  },

  lifetimeStats: {
    title: "How long we have been at sea",
    subtitle: "Every figure comes from our own rental records, since the day we started.",
    seasons: "Summers at sea",
    seasonsLabel: "Since {year}",
    rentals: "Rentals",
    rentalsLabel: "Trips completed",
    customers: "Customers",
    customersLabel: "Have sailed with us",
  },

  fleet: {
    title: "Choose your experience at sea",
    subtitle:
      "Based on your group size and the experience you want.",
    helpText: "Not sure which one? We'll help you in under 5 minutes",
    callButton: "Call +34 611 500 372",
    whatsappHelpPrefill:
      "Hi! I need help choosing the best boat to rent in Blanes. Could you advise me on prices and availability?",
  },
  boats: {
    viewDetails: "View details",
    book: "See Price",
    notAvailable: "Not available",
    from: "from",
    upTo: "Up to",
    people: "pax",
    hours: "1-8 hours",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Choose between 2h, 4h, or 8h to rent our {boatName}",
    withLicense: "With licence",
    navigationLicenseName: "Navigation Licence (LN)",
    withoutLicense: "No licence needed",
    available: "Available",
    occupied: "Occupied",
    more: "more",
    mostPopular: "Most popular",
    perPerson: "person",
    popularDuration: "Most popular: 4h",
    seasonPriceLow: "Low season price",
    seasonPriceMid: "Mid season price",
    weeklyBookings: "{count} bookings this week",
    bestForBudget: "Best value",
    bestForSundeck: "Best sundeck",
    bestForFamilies: "Family favourite",
    bestForPremium: "Premium no-licence",
    bestForPremiumPostEra: "Premium up to 15 HP",
    imageAltNoLicensePostEra:
      "Rent the {name} boat with a skipper in Blanes, Costa Brava: {capacity} people, from {price}€",
    imageAltNoLicense:
      "Rent {name} boat without license in Blanes, Costa Brava, {capacity} people, from {price}€",
    imageAltWithLicense:
      "Rent {name} boat with license in Blanes, Costa Brava, {capacity} people, from {price}€",
  },
  features: {
    title: "Why Choose Costa Brava Rent a Boat",
    subtitle: "Everything you need for a perfect sea experience",
    withoutLicense: {
      title: "What the Titulín Is",
      description: "An entry-level boat licence, no exam and no expiry. Issued by authorised nautical schools.",
    },
    withLicense: {
      title: "Powerboats for Licensed Skippers",
      description: "More power, more range. Explore the whole Costa Brava without limits.",
    },
    includes: {
      title: "No Price Surprises",
      description: "The price you see is the price you pay. No hidden charges at the port.",
    },
    security: {
      title: "Maximum Safety",
      description: "Boats inspected every morning with approved safety equipment.",
    },
    capacity: {
      title: "Up to 7 People",
      description: "Boats for couples, families, or groups of friends. You choose the best fit.",
    },
    flexibleHours: {
      title: "You Decide How Long",
      description: "From 1 hour to try it out to a full 8-hour day exploring coves.",
    },
    location: {
      title: "10 Min from the Best Coves",
      description: "Direct departure from Blanes port, gateway to the Costa Brava.",
    },
    personalAttention: {
      title: "We're With You",
      description: "Guidance before, during, and after. Always reachable via WhatsApp.",
    },
    whyUs: "Why Costa Brava Rent a Boat Blanes?",
    whyUsSub: "Clear prices, no surprises, and the best guidance for your day at sea.",
    extrasTitle: "Available Extras",
    extrasSub: "Complete your experience with our optional extras.",
    extras: {
      snorkel: { name: "Snorkel", description: "Complete snorkeling gear to discover marine life" },
      paddle: { name: "Paddle Surf", description: "Paddleboard to explore coves and coastlines" },
      cooler: {
        name: "Cooler with Drinks",
        description: "Cooler with ice and refreshing drinks for your day at sea",
      },
      privateTour: {
        name: "Private Tour",
        description: "Private tour with skipper included for an exclusive experience",
        price: "From €265",
      },
      parking: {
        name: "Parking",
        description: "Parking space near the harbour for your convenience",
        price: "€10/day",
      },
    },
    exploreMore: "Explore our services",
    exploreLinks: {
      licenseFree: "License-free boats",
      licenseFreePostEra: "Licence-free boats: what changes in October 2026",
      licensed: "Licensed boats",
      navigationLicense: "Navigation Licence (titul\u00EDn)",
      pricing: "Prices and rates",
      costaBrava: "Costa Brava boat rental",
      blog: "Sailing blog",
    },
  },
  neverSailed: {
    title: "First time on a boat?",
    subtitle: "In 3 steps you'll be sailing through the most beautiful coves of the Costa Brava",
    step1Title: "Arrive at Blanes Port",
    step1Desc: "We'll be waiting at the port. Parking available nearby.",
    step2Title: "We train you in 15 minutes",
    step2Desc: "We teach you everything you need to sail safely.",
    step3Title: "Enjoy the coves",
    step3Desc: "Sail freely through the best coves of the Costa Brava.",
    cta: "See Licence-Free Boats",
    ctaPostEra: "See motorboats with the titulín",
  },
  contact: {
    title: "Got questions?",
    subtitle: "We reply in under 5 minutes on WhatsApp. No commitment.",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    send: "Send Message",
    whatsapp: "WhatsApp",
    location: "Blanes Port, Girona",
    schedule: "Schedule",
    scheduleTime: "Season: April - October",
    emailLabel: "Email",
    emailResponse: "Reply within 24h",
    locationLabel: "Location",
    locationCity: "Costa Brava, Spain",
    seasonLabel: "Season",
    seasonMonths: "April - October",
    flexibleHours: "Flexible hours",
    consultWhatsApp: "Message us, we reply in 5 min",
    discoverMore: "Discover More Options",
    discoverMoreSub: "Explore our destinations and boat types",
    viewDetails: "View Details",
    viewBoats: "View Boats",
    navBlanesTitle: "Boat Rental Blanes",
    navBlanesBadge: "Main base",
    navBlanesDesc:
      "Operational home port with all amenities. Perfect starting point to explore the entire Costa Brava.",
    navBlanesTag1: "Safe harbour",
    navBlanesTag2: "Free parking",
    navBlanesTag3: "Restaurants",
    navLloretTitle: "Trip to Lloret de Mar",
    navLloretBadge: "25 min from Blanes",
    navLloretDesc:
      "Vibrant beaches and hidden coves. From Blanes you arrive in 25 minutes sailing along the coast.",
    navLloretTag1: "Famous beaches",
    navLloretTag2: "Virgin coves",
    navLloretTag3: "Nightlife",
    navTossaTitle: "Visit Tossa de Mar",
    navTossaBadge: "45 min from Blanes",
    navTossaDesc:
      "Medieval town with castle and crystal-clear waters. A Mediterranean paradise you cannot miss.",
    navTossaTag1: "Medieval castle",
    navTossaTag2: "Crystal waters",
    navTossaTag3: "Picturesque village",
    navLicensedTitle: "Boats With Licence",
    navLicensedDesc: "Powerful vessels for advanced sailing with licence.",
    navLicensedTag1: "80-115 HP",
    navLicensedTag2: "Higher speed",
    navLicensedTag3: "Up to Tossa de Mar",
    mapTitle: "Find us at Blanes Harbour",
    mapSubtitle: "Easy access and parking available near the marina.",
    viewMap: "View on Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Licensed and licence-free boat rental in Blanes, Costa Brava.",
    descriptionPostEra: "Boat rental for licence holders in Blanes, Costa Brava. With the titulín or sail with a skipper.",
    quickLinks: "Quick Links",
    contact: "Contact",
    followUs: "Follow Us",
    rights: "All rights reserved.",
    terms: "Terms and Conditions",
    privacy: "Privacy Policy",
    whatsappInfo: "WhatsApp Information",
    operatingSeason: "Operating season: April - October",
    callsAndWhatsapp: "Calls and WhatsApp",
    responseTime: "Response within 24h",
    location: "Blanes Harbour",
    region: "Girona, Costa Brava",
    services: "Services",
    hours: "Hours",
    businessHours: "9:00 - 20:00 (High season)",
    flexibleHours: "Flexible hours according to availability",
    legal: "Legal",
    call: "Call",
    cancelationPolicy: "Cancellation Policy",
    newsletterEmailError: "Enter a valid email",
    extrasSnorkel: "Extras: Snorkel",
    extrasPaddle: "Extras: Paddle Surf",
    extrasSeascooter: "Extras: Seascooter",
    hourlyRental: "Hourly rental",
    portParking: "Parking inside the port",
    whatsappMessage: "Hello, I would like information about boat rental",
    information: "Information",
    blog: "Blog",
    faqLabel: "FAQ",
    customerReviews: "Customer Reviews",
    cookiesPolicy: "Cookie Policy",
    cookieSettings: "Cookie settings",
    newsletterLegal: "By subscribing you agree to receive the guide and occasional emails with news and offers from DAMAR COSTA BRAVA S.L. You can unsubscribe from any email. More information in our {privacyPolicy}.",
    legalNotice: "Legal Notice",
    rentalConditions: "Rental Conditions",
    destinations: "Destinations",
    gallery: "Gallery",
    accessibility: "Accessibility",
    independentOperator: "Our own operation · Port of Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat is an independent company. Not to be confused with other operators of similar name.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Boat rental by location",
    locations: {
      blanes: "Boat rental Blanes",
      lloret: "Boat rental Lloret de Mar",
      tossa: "Boat rental Tossa de Mar",
      malgrat: "Boat rental Malgrat de Mar",
      santaSusanna: "Boat rental Santa Susanna",
      calella: "Boat rental Calella",
      pinedaDeMar: "Boat rental Pineda de Mar",
      palafolls: "Boat rental Palafolls",
      tordera: "Boat rental Tordera",
      barcelona: "Boat rental near Barcelona",
      costaBrava: "Boat rental Costa Brava",
    },
    pricing: "Pricing",
    boatsNearBarcelona: "Boats near Barcelona",
  },
  booking: {
    title: "Request your booking",
    modalSubtitle: "Takes just 2 minutes. We confirm via WhatsApp.",
    specialRateTitle: "Special rate for this date",
    specialRateBody: "demand-adjusted pricing",
    specialRateFooter: "The final total in the next step already includes it.",
    seasonCountdown: "2026 season prices rise on June 1 · {days} days left · confirm today",
    selectBoat: "Select Boat",
    dateTime: "Date & Time",
    customerDetails: "Customer Details",
    payment: "Confirmation",
    confirmation: "Confirmation",
    date: "Date",
    time: "Time",
    duration: "Duration",
    extras: "Extras",
    customerInfo: "Customer Information",
    total: "Total",
    payNow: "Send request",
    backToFleet: "Back to Fleet",
    next: "Next",
    back: "Back",
    complete: "Complete",
    selectDuration: "Select duration",
    oneHour: "1 hour",
    twoHours: "2 hours",
    threeHours: "3 hours",
    fourHours: "4 hours - Half day",
    sixHours: "6 hours",
    eightHours: "8 hours - Full day",
    searchAvailability: "Check Availability",
    searchShort: "Check",
    selectDate: "Select the date",
    selectYourBoat: "Select your boat",
    continue: "Continue",
    customerData: "Customer Data",
    continueToPayment: "Review request",
    stripePaymentSecure:
      "We will confirm availability via WhatsApp within 2 hours. No commitment until then.",
    dateRequired: "Date required",
    dateRequiredDesc: "Please select a date",
    boatRequired: "Boat required",
    boatRequiredDesc: "Please select a boat",
    durationRequired: "Duration required",
    durationRequiredDesc: "Please select a duration",
    connectionError: "Connection error",
    connectionErrorDesc: "Could not connect to server",
    verifying: "Checking availability...",
    verifyingShort: "Checking...",
    firstName: "First Name",
    lastName: "Last Name",
    phone: "Phone",
    emailLabel: "Email",
    numberOfPeople: "People",
    preferredTime: "Start Time",
    selectTime: "Select...",
    boat: "Boat",
    withLicense: "With Licence",
    withoutLicense: "Without Licence",
    select: "Select...",
    pricesUpdateByDate: "Prices update based on the selected date",
    sendBookingRequest: "Request via WhatsApp",
    needHelp: "Need help?",
    people: "people",
    firstNameRequired: "Required: First Name",
    firstNameRequiredDesc: "Please enter your first name",
    lastNameRequired: "Required: Last Name",
    lastNameRequiredDesc: "Please enter your last name",
    phoneRequired: "Required: Phone",
    phoneRequiredDesc: "Please enter your phone number",
    emailRequired: "Required: Email",
    emailRequiredDesc: "Please enter your email address",
    emailInvalid: "Invalid Email",
    emailInvalidDesc: "Please enter a valid email address",
    peopleRequired: "Required: People",
    peopleRequiredDesc: "Please indicate the number of people",
    timeRequired: "Required: Time",
    timeRequiredDesc: "Please select a start time",
    extrasDetails: {
      parking: {
        name: "Parking inside the port",
        description: "Parking inside the port and in front of the boat",
      },
      cooler: { name: "Cooler", description: "Cooler to keep drinks cold" },
      snorkel: { name: "Snorkel set", description: "Complete snorkel equipment" },
      paddle: { name: "Paddleboard", description: "Stand-up paddleboard" },
      seascooter: { name: "Seascooter", description: "Underwater scooter" },
    },
    summaryTitle: "Booking Summary",
    summaryDate: "Date:",
    summarySchedule: "Schedule:",
    summaryBoat: "Boat:",
    summaryBasePrice: "Base price:",
    summaryTotal: "Total:",
    close: "Close",
    pay: "Send",
    sendRequest: "Request booking",
    error: "Error",
    missingFields: "Please complete all required fields.",
    missingPersonalData: "Please complete all required personal data.",
    boatNotFound: "Boat not found",
    bookingError: "Error creating the booking",
    paymentError: "Error sending your request",
    noPaymentSession: "Could not create your request",
    bookingCreated: "Booking created",
    redirectingPayment: "Sending your booking request...",
    acceptTerms: "I accept the terms and conditions and privacy policy",
    termsAndConditions: "terms and conditions",
    privacyPolicy: "privacy policy",
    boatType: "Boat type",
    allBoats: "All",
    optional: "optional",
    nationality: "Nationality",
    searchNationality: "Search nationality",
    person: "person",
    deposit: "Deposit",
    subtotal: "Subtotal",
    season: "Season",
    getQuote: "Get Quote",
    creatingQuote: "Creating quote...",
    quoteDescription:
      "Get the final price with seasonal rates and create a 30-minute temporary hold.",
    quoteCreated: "Quote created.",
    quoteTimeLimit: "You have 30 minutes to confirm your request.",
    processingPayment: "Sending request...",
    estimatedPriceNote: "*Estimated price. Final price will be calculated with seasonal rates.",
    scheduleAndDuration: "Schedule and duration",
    startTime: "Start time",
    iAcceptThe: "I accept the",
    andThe: "and the",
    extrasSection: {
      title: "Extras & Packs",
      packs: "Discounted Packs",
      individual: "Individual Extras",
      included: "Includes",
      savings: "You save",
      noPack: "No pack",
      selected: "selected",
      packSelected: "Pack selected",
    },
    coveragesMoreInfo: "See how they work",
    coverages: {
      title: "Optional coverages",
      weatherName: "Weather guarantee",
      weatherDesc: "If the day-before AEMET forecast shows a warning or 15+ knots, you can cancel and get everything back.",
      depositName: "Reduced deposit",
      depositDesc: "You leave a {amount}€ deposit{standard} on the day.",
      stepTitle: "If the sea says no",
      stepSubtitle: "You decide how you want to be covered.",
      withoutLabel: "Without guarantee",
      withoutBody: "If we call it off: new date, voucher or refund, your choice. If we sail and you don't, no refund.",
      withLabel: "With guarantee",
      withBody: "Your call: day-before forecast at 15 knots or a warning? Cancel and get it all back.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Official coastal warning for the area during your time slot.",
      triggerWindMark: "20 knots",
      triggerWind: "Sustained wind or gusts above it, or the company's decision on safety.",
      standardSuffix: " instead of {std}",
      noneCta: "Continue without coverages",
      criteriaShort: "We call it off with an AEMET warning or wind over 20 knots. With the guarantee, 15 knots in the day-before forecast lets you cancel.",
      warnTitle: "Continue without the bad weather guarantee?",
      warnBody:
        "If we call off the trip for bad weather, you still choose a new date, a voucher or a refund. But if we can sail and you decide not to because of the forecast, there's no refund.",
      warnAdd: "Add for {price}€",
      warnContinue: "Continue without it",
    },
    confirmTitle: "Confirm booking",
    confirmSubtitle: "Review the details. We confirm via WhatsApp within 2 hours.",
    summaryClient: "Customer",
    estimatedTotal: "Estimated total",
    basePrice: "Base price",
    discountApplied: "Discount applied",
    priceConfirmedWhatsApp: "Final price confirmed by WhatsApp",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Booked",
    timeSlotMaxDurationSuffix: " · only {n}h available",
    errors: {
      codeValidation: {
        title: "Could not validate code",
        description: "We couldn't verify the discount code. Please try again.",
      },
      inquirySave: {
        title: "Could not save your request",
        description: "Your WhatsApp message went through, but we couldn't log it internally.",
      },
    },
    requestSent: {
      title: "Request sent via WhatsApp",
      description: "Check WhatsApp to confirm your booking with us.",
    },
    gdprConsent:
      "I have read and accept the {privacyPolicy} and the {termsAndConditions}. My data will be processed to manage my booking (GDPR Art. 6.1.b).",
    gdprPassive:
      "By sending this request, you accept our {privacyPolicy}, the {termsAndConditions} and the {siteTerms}.",
    gdprPrivacyLink: "Privacy Policy",
    gdprTermsLink: "General Rental Conditions",
    gdprSiteTermsLink: "Terms and Conditions",
    errorGeneric: "An unexpected error occurred",
    errorPayment: "Error sending your request",
    backToHome: "Back to home",
    stepExperience: "Experience",
    stepPersonalize: "Personalize",
    stepPay: "Confirmation",
    stepCounter: "Step {current} of {total}",
    chooseBoatFirst: "Select a boat to choose a time",
    chooseTimeFirst: "Select date and boat first",
    quoteConfirmedTitle: "Almost ready. One message and we set sail.",
    quoteConfirmedNote: "We'll hold the boat the moment we read your message.",
    whatsappFlowTitle: "We'll take you to WhatsApp with everything ready",
    whatsappFlowBody:
      "Tap Send and we'll reply as soon as we read your message. We confirm availability and settle the payment on the day of the rental.",
    openingWhatsapp: "Opening WhatsApp…",
    requestViaWhatsapp: "Request via WhatsApp",
    whatsappFooterNote: "Just tap Send. No commitment until we confirm.",
  },
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Find answers to all your questions about boat rental in Blanes, Costa Brava.",
    askQuestion: "Ask Question",
    bookNow: "Book Now",
    moreQuestions: "More Questions?",
    pricing: {
      title: "Bookings and Prices",
      questions: {
        prices: "What are the rental prices?",
        howToBook: "How can I make a booking?",
        payment: "What payment methods do you accept?",
        cancellation: "What is the cancellation policy?",
      },
    },
    licenses: {
      title: "Licences and Requirements",
      questions: {
        withoutLicense: "Can I rent without a boating licence?",
        withLicense: "What licences do you accept for large boats?",
        minAge: "What is the minimum age to rent?",
        experience: "Do I need previous sailing experience?",
      },
    },
    includes: {
      title: "What's Included in the Rental",
      questions: {
        included: "What is included in the price?",
        fuel: "Do I have to pay for extra fuel?",
        extras: "What extras can I add?",
        bring: "What should I bring?",
      },
    },
    navigation: {
      title: "Navigation and Safety",
      questions: {
        zone: "Where can I navigate?",
        safety: "What safety measures do you have?",
        weather: "What happens if the weather is bad?",
        emergency: "What do I do in case of emergency?",
      },
    },
    practical: {
      title: "Practical Information",
      questions: {
        schedule: "What are the available schedules?",
        arrival: "When should I arrive at the port?",
        parking: "Is parking available?",
        luggage: "Can I leave luggage at the port?",
      },
    },
    season: {
      title: "Season and Availability",
      questions: {
        when: "When is the season open?",
        availability: "How can I check availability?",
        advance: "How far in advance should I book?",
      },
    },
  },
  common: {
    loading: "Loading...",
    error: "Error",
    success: "Success",
    yes: "Yes",
    no: "No",
    close: "Close",
    cancel: "Cancel",
    confirm: "Confirm",
    save: "Save",
    edit: "Edit",
    delete: "Delete",
    search: "Search",
    filter: "Filter",
    sort: "Sort",
    showMore: "Show more",
    showLess: "Show less",
  },
  breadcrumbs: {
    home: "Home",
    boats: "Boats",
    fleet: "Fleet",
    locations: "Locations",
    categories: "Categories",
    legal: "Legal",
    faq: "FAQ",
    categoryLicenseFree: "Licence-Free Boats",
    categoryLicensed: "Licensed Boats",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Boat Rental Malgrat de Mar",
    locationSantaSusanna: "Boat Rental Santa Susanna",
    locationCalella: "Boat Rental Calella",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms and Conditions",
    cookiesPolicy: "Cookies Policy",
    gallery: "Gallery",
    blog: "Blog",
    about: "About Us",
    giftCards: "Gift Cards",
    routes: "Routes",
    testimonios: "Reviews",
  },
  relatedBoats: {
    title: "You might also like",
    viewDetails: "View details",
    from: "from",
  },
  availability: {
    title: "Availability",
    available: "Available",
    partial: "Partial",
    booked: "Booked",
    offSeason: "Off season",
    slotsFor: "Time slots for",
    noSlots: "No time slots available for this date",
    selectDay: "Select a day to see available time slots",
    book: "Book",
  },
  gallery: {
    title: "Photo Gallery",
    subtitle: "Photos from our customers enjoying the Costa Brava",
    sharePhoto: "Share your photo",
    noPhotos: "No photos yet.",
    submitTitle: "Share your photo",
    photo: "Photo",
    yourName: "Your name",
    caption: "Description (optional)",
    boat: "Boat",
    tripDate: "Date",
    submit: "Submit photo",
    choosePhoto: "Choose a photo",
    changePhoto: "Change the photo",
    uploading: "Uploading...",
    onlyImages: "Only images are accepted",
    tooBig: "The image cannot be larger than 10 MB",
    uploadError: "We could not upload the photo. Please try again.",
    photoRequired: "Choose a photo first",
    chooseBoat: "Choose a boat",
    sending: "Sending...",
    sent: "Photo sent",
    sentText: "We review it before publishing it.",
    sendError: "We could not send the photo. Please try again.",
  },
  giftCardBanner: {
    title: "Give a unique experience on the sea",
    subtitle: "Gift cards from €50. The perfect gift for any occasion.",
    cta: "Buy gift card",
  },
  boatClubPromo: {
    eyebrow: "A new way to get on the water",
    title: "Costa Brava Boat Club",
    subtitle: "Your boat all year without buying one. Monthly membership, limited spots per boat and online booking whenever you feel like sailing.",
    perk1: "Sail all year round",
    perk2: "Limited spots per boat",
    perk3: "Book online from your dashboard",
    priceFrom: "From",
    priceAmount: "€200",
    pricePer: "per month",
    cta: "Discover the club",
    dismiss: "Not now",
  },
  codeValidation: {
    haveCode: "Have a gift card, discount, friend or student code?",
    phoneMismatch: "This code is tied to another phone: use the one you registered with",
    notApplicable: "This code is only valid on the licensed boats",
    dateNotApplicable: "This code is not valid for the chosen date: it applies to rentals in 2027",
    enterCode: "Enter your code",
    validate: "Validate",
    validGiftCard: "Valid gift card",
    validDiscount: "Valid discount code",
    invalidCode: "Invalid or expired code",
    value: "Value",
    discount: "Discount",
    applied: "Applied",
    apply: "Apply",
    notFound: "This code doesn't exist, check the spelling",
    expired: "This code has expired",
    consumed: "This code has already been used",
    cancelled: "This code was cancelled",
    inactive: "This code is not active yet",
    serverError: "We couldn't check the code right now: please try again",
    validReferral: "Valid friend code",
    referralPerk: "You get the Premium Pack free (30€). We'll confirm it on WhatsApp.",
  },
  giftCards: {
    title: "Gift Cards",
    subtitle: "Give an unforgettable nautical experience on the Costa Brava",
    selectAmount: "Select amount",
    customAmount: "Custom amount",
    details: "Your details",
    yourName: "Your name",
    yourEmail: "Your email",
    yourNameRequired: "Your name is required",
    yourEmailRequired: "Your email is required",
    recipientInfo: "Recipient details",
    recipientName: "Recipient name",
    recipientEmail: "Recipient email",
    recipientNameRequired: "Recipient name is required",
    recipientEmailRequired: "Recipient email is required",
    message: "Personal message (optional)",
    messagePlaceholder: "Write a message for the recipient...",
    total: "Total",
    validOneYear: "Valid for 1 year",
    allBoats: "Redeemable on all boats",
    buy: "Request gift card",
    processing: "Sending request...",
    purchaseSuccess: "Request received",
    purchaseSuccessDesc:
      "We'll email you the steps to complete the payment. As soon as it's confirmed, we'll send the card to the recipient. No online payment.",
    code: "Card code",
    forRecipient: "For",
    backHome: "Back to home",
    buyAnother: "Request another",
    whyTitle: "Why gift a boat experience?",
    whyP1:
      "An original gift no one forgets. Sailing the coves of the Costa Brava, discovering hidden beaches and enjoying the Mediterranean is a unique experience that beats any material gift.",
    whyP2:
      "Our gift cards are valid for any of our {count} boats: the licensed motorboats and the private excursion with a skipper. The recipient chooses the boat, the date and the duration they prefer, throughout the whole season (April to October).",
    whyP3:
      "Perfect for birthdays, anniversaries, stag and hen parties, or simply to surprise someone special. The sea is always the best gift.",
    viewFleet: "View the fleet",
    ctaTitle: "The sea is always the best gift",
    faqTitle: "Frequently asked questions about gift cards",
    faqItems: [
      {
        question: "How long is the gift card valid?",
        answer:
          "The gift card is valid for 1 year from the date of purchase. It can be used at any time during the sailing season (April to October).",
      },
      {
        question: "Can the recipient choose the boat?",
        answer:
          "Yes, the recipient can choose any boat in our fleet, subject to availability. If the value of the card does not cover the total, they can pay the difference.",
      },
      {
        question: "How is the gift card redeemed?",
        answer:
          "The recipient will receive a unique code by email. To redeem it, they just need to contact us on WhatsApp at +34 611 500 372 or by email, stating the code and the desired date.",
      },
    ],
    ctaSubtitle:
      "Surprise someone special with an unforgettable experience sailing the coves of the Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "This boat is no longer for rent",
    retiredBody: "Since 1 October 2026 the law requires a boating licence to rent any motorboat, and this one belonged to our licence-free fleet. With the basic licence you can skipper our motorboats, and if you'd rather not take the helm, you can go out with a skipper.",
    retiredCta: "See the available fleet",
    notFound: "Boat not found",
    loadError: "We couldn't load this boat. Wait a moment and try again.",
    backToFleet: "Back to fleet",
    description: "Description",
    fuelIncluded: "Fuel included!",
    whatsappPrefill: "Hi, I'm interested in the {boatName}. Could you give me more information?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Low",
    seasonMid: "Mid",
    seasonHigh: "High",
    priceIncludes: "Price includes:",
    pricesForDay: "Prices for {day}",
    backToSeasonPrices: "View seasonal prices",
    specialRateIncrease: "Special rate",
    specialRateDiscount: "Discount applied",
    loadingPrices: "Loading prices…",
    noPricesForDate: "No rate available for this date",
    occupiedHoursForDay: "Already booked from {ranges}",
    checkAvailability: "Pick a date and you'll see the prices",
    selectDateTitle: "Your day, your price",
    selectDateBody: "Pick the day and we'll show you what's open and the real price.",
    heroChipsLabel: "Trust and guarantees",
    heroChipReviews: "{rating} · {count} reviews on Google",
    heroChipFuelInsurance: "Fuel and insurance included",
    heroChipInsurance: "Insurance included",
    heroChipWeather: "If we call it off, new date or refund",
    recommendedBadge: "Recommended",
    viewsToday: "visits to this boat today",
    viewCustomerGallery: "View customer photo gallery",
    fuelIncludedShort: "Fuel included",
    fuelNotIncludedNote: "Fuel not included (based on consumption)",
    mainFeatures: "Main Features",
    noFeatures: "No features available",
    technicalSpecs: "Technical Specifications",
    specModel: "Model:",
    specLength: "Length:",
    specBeam: "Beam:",
    specEngine: "Engine:",
    specFuel: "Fuel:",
    specCapacity: "Capacity:",
    specDeposit: "Deposit:",
    equipmentIncluded: "Equipment Included",
    noEquipment: "No equipment available",
    licenseFreeAdvantages: "Licence-Free Boat Advantages",
    totalAccessibility: "Total Accessibility",
    noLicenseNeeded: "No licence or qualification needed",
    quickLearning: "Quick learning (15 minutes)",
    lowerCost: "Lower rental cost",
    perfectBeginners: "Perfect for beginners",
    guaranteedFun: "Guaranteed Fun",
    accessCoves: "Access to coves and beaches from the sea",
    idealFamilies: "Ideal for families with children",
    safeCoastalNavigation: "Safe coastal navigation zone",
    immediateAvailability: "Immediate availability",
    availableExtras: "Available Extras",
    extrasNote:
      "You can add any of these extras when completing your online booking or directly at the port before departure.",
    importantInfo: "Important Information",
    essentialDoc: "Essential: Bring a valid ID or passport",
    essentialDocLicense: " and original navigation licence",
    licenseRequired: "Nautical licence required",
    noLicenseRequired: "No nautical licence needed",
    idealForGroups: "Ideal for families and groups of up to {capacity} people",
    perfectExplore: "Perfect for exploring the coves of Costa Brava",
    fuelInsuranceIncluded: "Fuel, insurance and safety equipment included",
    fuelNotIncluded: "Fuel NOT included, insurance and safety equipment included",
    conditions: "Conditions:",
    rentalConditions: "the general rental conditions",
    beforeBooking: "before making your booking.",
    whatToBringTitle: "What to bring on your boat rental in Costa Brava",
    whatToBringItems: [
      "Waterproof sunscreen (SPF 50+ recommended)",
      "Sunglasses with a retainer strap",
      "Comfortable clothing and non-slip shoes (white sole)",
      "Towel and swimwear",
      "Water and light snacks for the trip",
      "Cap or hat for sun protection",
    ],
    whatToBringTip: "Arrive at Blanes Harbour 15 minutes before departure for the safety briefing.",
    imageAria: "Image",
    ssrPricesTitle: "Prices by season",
    ssrPricesIntro: "Rates in euros by rental duration, VAT included.",
    ssrMaxDuration: "Maximum rental duration: {hours} hours.",
    ssrInsurance: "Insurance: every boat carries the compulsory third-party liability insurance (Royal Decree 607/1999), extended with voluntary liability cover for damage to third parties, and accident cover for the occupants under each boat's policy. The accident cover applies to the boat's approved number of seats: exceeding it leaves the whole trip without cover.",
    ssrBookingNote: "Booking is by request: we confirm availability on WhatsApp and payment is made in person at Blanes Port, with no online charges.",
  },
  wizard: {
    stepBoat: "Boat",
    stepTrip: "Trip",
    stepExtras: "Extras",
    stepYourData: "Your info",
    stepConfirm: "Confirm",
    estimatedTime: "~2 min",
    chooseYourBoat: "Which boat suits you?",
    haveNauticalLicense: "Do you have a nautical licence?",
    withoutLicense: "I don't have one",
    withLicense: "Yes, I do",
    selectABoat: "Select a boat",
    selectDate: "Select date",
    yourTrip: "Your trip",
    howLongHowMany: "How long do you want to enjoy?",
    duration: "Duration",
    departureTime: "Departure time",
    selectTime: "Select time",
    numberOfPeople: "Number of people",
    maxCapacityError: "This boat has a maximum capacity of {max} people",
    yourData: "Your info",
    confirmViaWhatsApp: "We confirm via WhatsApp within 2 hours",
    firstName: "First name",
    lastName: "Last name",
    fullName: "Full name",
    phone: "Phone",
    searchCountry: "Search country...",
    email: "Email",
    emailHelper: "We'll send the summary here if you leave it",
    date: "Date",
    durationMinPeakSeason: "Min. {duration} in August (peak season)",
    durationMinWeekend: "Min. {duration} on weekends",
    mostPopular: "Most popular",
    suggestedDate: "Next available Saturday",
    missingFieldsTitle: "Check the highlighted fields",
    missingFieldsDesc: "Some details are missing. Look for the fields in red.",
  },
  bookingWizard: {
    steps: {
      whenWho: "When do you sail?",
      whenWhoShort: "When?",
      yourBoat: "Your boat",
      departureDuration: "Time and length",
      upgradeYourDay: "Upgrade your day",
      coverages: "Guarantees",
      yourDetails: "Confirm",
    },
    hints: {
      pricesNextStep: "In the next step you'll see real prices for your chosen date.",
      boatNotAvailableForDate: "No availability for {date}. Try another day or switch boats.",
      capacityExceeded: "This boat holds a maximum of {max} people. Change the boat or your group size.",
      noOnlinePayment: "No online payment, we confirm by WhatsApp",
      submitReassurance: "We reply within 2 hours. No online payment, no commitment.",
    },
    boatStatus: {
      partial: "Few hours left",
      booked: "Fully booked that day",
      changeDate: "Change date",
      seeOtherBoat: "See another boat",
    },
    multiBoat: {
      title: "Your boats",
      subtitle: "For {n} people we need 2 boats",
      recommended: "Recommended",
      combinedCapacity: "{n}p in total",
      noCombinations: "No combinations available for this group.",
      chooseManually: "Choose boats manually",
    },
    fuel: {
      included: "Fuel included",
      notIncluded: "Fuel not included",
    },
    restoreBanner: {
      message: "Picking up where you left off",
      startOver: "Start fresh",
    },
    exitIntent: {
      title: "Your booking is still here",
      description: "Want us to confirm it on WhatsApp?",
      cta: "Chat on WhatsApp",
      whatsappMessage: "Hi, I was about to book a boat in Blanes. Could you help me confirm availability?",
    },
    slotConflict: {
      title: "{time} is no longer available",
      subtitle: "Try one of these nearby times:",
      noAlternatives: "No times left that day. Change the date or message us on WhatsApp.",
      changeDate: "Change date",
      checking: "Checking availability…",
      toastTitle: "Pick an alternative",
      toastDesc: "Your preferred time is no longer available.",
    },
    boatReq: {
      captained: "With skipper, no licence needed",
      licensed: "With Navigation Licence",
    },
    licenseVerifier: {
      title: "Check your nautical licence",
      subtitle: "30 seconds to confirm whether your licence works for renting a boat in Spain.",
      panelEyebrow: "Check your licence · 30 s",
      compactCta: "Check your licence in 30 s",
      panelHelper: "Confirm whether your licence works for renting in Spain.",
      discoverCta: "Is your licence valid here? Check it in 1 minute",
      countryLabel: "Country that issued your licence",
      countryPlaceholder: "Select a country",
      countrySearchPlaceholder: "Search country...",
      countryNotFound: "No countries found.",
      licenseTypeLabel: "Licence type",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "National nautical licence",
        icc_only: "I only have the ICC (International Certificate of Competence)",
        other: "Other",
      },
      hasIccLabel: "Do you have an ICC (International Certificate of Competence)?",
      hasIccYes: "Yes",
      hasIccNo: "No",
      verify: "Check",
      skip: "I'll check later",
      change: "Change",
      result: {
        valid: "Your licence is valid in Spain",
        probablyValid: "Likely valid",
        needsIcc: "You need an ICC",
        notRecognized: "Your licence isn't directly recognised",
        insufficient: "Your licence doesn't meet the minimum level",
        inlandOnly: "Your licence is for inland waters only",
      },
      resultDesc: {
        valid: "Your national licence works in Spain with the attributions it gives you in your home country.",
        probablyValid: "Bring the original ICC on the rental day. We'll ask to see it before you set sail.",
        needsIcc: "Your country issues the ICC. Request it from your nautical federation before travelling.",
        notRecognized: "Your national licence isn't directly recognised in Spain. Message us on WhatsApp and we'll figure out the options together.",
        insufficient: "Your licence falls below the Spanish Licencia de Navegación, the minimum for our licensed fleet. Consider getting the LN or a higher qualification.",
        inlandOnly: "Your licence authorises rivers and lakes, not sea navigation, so it is not valid for our boats. With the Licencia de Navegación (obtained in 1 day, no exam) you can skipper them, or you can go out with a skipper on the private excursion.",
      },
      pill: {
        valid: "Valid",
        probablyValid: "Likely valid",
        needsIcc: "Needs ICC",
        notRecognized: "Not recognised",
        insufficient: "Insufficient",
        inlandOnly: "Inland waters only",
        unknown: "Not checked",
      },
      equivalentTo: "Maps to {level} in the Spanish system",
      meetsFleet: "Valid for our licensed fleet.",
      insufficientForFleet: "Not enough for our fleet. You need PER or higher.",
      ctaContinue: "Continue",
      ctaContinueAnyway: "Continue anyway",
      ctaSwitchToUnlicensed: "View license-free boats",
      ctaWhatsApp: "Contact us on WhatsApp",
      whatsappTemplate: "Hi, I have a nautical licence from {country} and would like to confirm whether it works for renting.",
      offlineHint: "You're offline. WhatsApp will still open and send the message once you're back online.",
      disclaimer: "Guidance only, based on Royal Decree 875/2014. Final authorisation depends on the Maritime Captaincy.",
      disclaimerLink: "View the regulation",
    },
  },
  validation: {
    required: "Missing detail",
    invalidEmail: "Check the email, missing @ or .com",
    invalidPhone: "Numbers only, no spaces or dashes",
    futureDate: "Select a future date",
    minPeople: "Minimum 1 person",
    addName: "Add your name",
    addPhone: "Add your phone",
    pickDate: "Pick a date",
    pickTime: "Pick a time",
    pickDuration: "Pick how long",
    pickBoat: "Pick a boat",
    addPeople: "How many of you?",
  },
  reviews: {
    googleReviews: "on Google",
    opinions: "reviews",
    title: "Thousands of families have already experienced it",
    subtitle: "Real experiences from customers who come back every summer",
    viewAll: "View all reviews",
    boatReviewsTitle: "Customer Reviews",
    reviewCount: "reviews",
  },
  destinations: {
    fromBlanes: "Destinations from Blanes",
    fromBlanesSub:
      "Explore the most spectacular locations on the Costa Brava from our home port in Blanes",
    boatTypes: "Boat Types",
    boatTypesSub: "Choose the type of boat that best suits your experience and needs",
    viewDetails: "View Details",
    viewBoats: "View Boats",
    tossaName: "Visit Tossa de Mar",
    tossaDesc:
      "Medieval village protected by walls. The most beautiful historical gem of the Costa Brava.",
    tossaDuration: "1h sailing",
    tossaH1: "Vila Vella",
    tossaH2: "Medieval history",
    tossaH3: "Crystal waters",
    licenseFree: "Boats Without Licence",
    licenseFreeDesc:
      "Vessels up to 15 HP that do not require nautical licence. Perfect for beginners and families.",
    licenseFreeFeat1: "Up to 15 HP",
    licenseFreeFeat2: "4-5 people",
    licenseFreeFeat3: "Easy handling",
  },
  homepageLocations: {
    sectionTitle: "Boat rental on the Costa Brava",
    sectionSubtitle: "Sail from Blanes harbour to the best destinations on the coast",
    sailTo: "Destinations by boat",
    nearbyTowns: "Nearby towns",
    blanes: "Boat rental Blanes",
    blanesDesc: "Home port, all boats depart from here",
    costaBrava: "Boat rental Costa Brava",
    costaBravaDesc: "Explore the best coves of the Costa Brava",
    lloret: "Boat rental Lloret de Mar",
    lloretDesc: "25 min sailing, beaches and hidden coves",
    tossa: "Boat rental Tossa de Mar",
    tossaDesc: "30-45 min sailing with a licence: medieval walled village",
    malgrat: "Boats near Malgrat de Mar",
    malgratDesc: "10 min drive to Blanes harbour",
    santaSusanna: "Boats near Santa Susanna",
    santaSusannaDesc: "15 min drive to Blanes harbour",
    calella: "Boats near Calella",
    calellaDesc: "20 min drive to Blanes harbour",
    pineda: "Boats near Pineda de Mar",
    pinedaDesc: "18 min drive, direct train connection",
    palafolls: "Boats near Palafolls",
    palafollsDesc: "12 min drive, ideal from the campsites",
    tordera: "Boats near Tordera",
    torderaDesc: "15 min drive, gateway to the Costa Brava",
    barcelona: "Boat rental near Barcelona",
    barcelonaDesc: "1h drive, the closest Costa Brava experience",
  },
  categoryLicenseFree: {
    synonymsTitle: "Motorboat, dinghy or vessel? Same thing",
    synonymsBody: "However you search for it (motorboat hire on the Costa Brava, renting a vessel without a qualification, or hiring a small boat in Blanes), our 4 license-free boats are leisure motorboats up to 5 metres and 15 HP that any adult can drive without a nautical license. Same boat, same price from 85€/h with fuel included, whatever you call it.",
    heroTitle: "Licence-Free Boats in Blanes",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Licence-free boats in Blanes: from 1 October 2026 we no longer rent them",
    postEraHeroDescription: "Since 1 October 2026 Spanish law requires a boating licence to rent any motorboat, so we have withdrawn our small licence-free boats. With the titulín, which takes 1 day with no exam, you can skipper our motorboats; and if you'd rather not take the helm, you go out with a skipper.",
    postEraBadge: "Titulín or skipper",
    postEraCtaButton: "See motorboats with the titulín",
    postEraNoticeTitle: "What changes on 1 October 2026",
    postEraNoticeBody: "Until 30 September 2026 we rented small boats with no qualification at all. From 1 October the law requires the renter to hold at least the Licencia de Navegación, and those boats are no longer rented. With it you skipper any boat up to 6 metres within 2 nautical miles of the coast, including our three licensed motorboats. Without a licence, the alternative is the private excursion with a skipper.",
    postEraNoticeLink: "What the titulín is and which boats it allows",
    postEraFaqCarnetAnswer: "Yes. From 1 October 2026 (Royal Decree 1188/2025) renting any motorboat requires a nautical qualification, which is why we no longer rent licence-free boats. The minimum is the Licencia de Navegación (titulín): it takes one day, with 2 hours of theory and 4 of practice, no exam, no expiry, issued by authorised nautical schools. It covers our three licensed motorboats. Without a licence you can sail with a skipper on the private excursion.",
    heroDescription:
      "4 license-free boats from €85/h at Blanes Port, fuel included. Up to 5 people, no license or sailing certificate, no prior experience. 15-min safety briefing and off you go to the Costa Brava coves: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina and Sa Boadella up to Fenals Beach (Lloret de Mar).",
    badgeNoLicense: "No Licence Required",
    badgePower: "Up to 15 HP",
    badgeCapacity: "4-7 people",
    whatAreTitle: "What Are Licence-Free Boats?",
    freeNavigation: "Free Navigation",
    freeNavigationDesc:
      "Licence-free boats are vessels of up to 15 HP (11 kW) that can be operated without an official boating licence. They are perfect for anyone who wants to enjoy the sea without any fuss.",
    easyToHandle: "Easy to Handle",
    easyToHandleDesc:
      "These boats are designed to be intuitive and safe. With simple controls and guaranteed stability, anyone can learn to handle them in just a few minutes.",
    safeLimits: "Safe Limits",
    safeLimitsDesc:
      "By law, they may only sail up to 2 nautical miles from the coast and in sheltered waters. This ensures you are always in a safe zone with the option to return to port easily.",
    completeEquipment: "Complete Equipment",
    completeEquipmentDesc:
      "All our boats include mandatory safety equipment, life jackets, fire extinguisher, plus extras such as a cool box, sun canopy, snorkelling gear and radio.",
    fleetTitle: "Our Licence-Free Fleet",
    advantagesTitle: "Advantages of Licence-Free Boats",
    totalAccessibility: "Total Accessibility",
    noLicenseNeeded: "No licence or qualification needed",
    quickLearning: "Quick to learn (15 minutes)",
    lowerCost: "Lower hire cost",
    perfectBeginners: "Perfect for beginners",
    guaranteedFun: "Guaranteed Fun",
    accessCoves: "Access coves and beaches from the sea",
    idealFamilies: "Ideal for families with children",
    safeCoastalNavigation: "Safe coastal navigation",
    immediateAvailability: "Immediate availability",
    safetyTitle: "Safety and Requirements",
    minRequirements: "Minimum Requirements",
    minAge: "Minimum age: 18 (driver)",
    validId: "Valid ID document",
    deposit: "Deposit: \u20AC200 (refundable)",
    safetyBriefing: "Safety briefing (15 min)",
    safetyIncluded: "Safety Included",
    lifeJackets: "Life jackets for everyone",
    fireExtinguisher: "Fire extinguisher and emergency kit",
    vhfRadio: "VHF radio for communication",
    civilLiability: "Civil liability insurance",
    ctaTitle: "Ready for Your First Licence-Free Adventure?",
    ctaDescription:
      "Hire a licence-free boat and discover the freedom of sailing the Costa Brava without any hassle. Ideal for beginners and families!",
    ctaButton: "Book a Licence-Free Boat",
    regulationTitle: "Licence-Free Boating Regulations in Spain",
    regulationIntro:
      "In Spain, Royal Decree 875/2014 governs nautical qualifications and establishes that vessels with engines up to 11.26 kW (15 HP) may be operated without any boating licence or qualification. This regulation means any person aged 18 or over can legally hire and drive a licence-free boat.",
    regulationRequirements:
      "The requirements are straightforward: be at least 18 years old, receive a safety briefing before departure (always included with us), carry life jackets for all passengers and respect the established navigation limits. No prior experience or specific training is needed.",
    regulationAllowed:
      "With a licence-free boat you can cruise freely along the Blanes coastline, anchor in coves and beaches, go snorkelling, sunbathe on the water and explore the Costa Brava cliffs. All within a radius of 2 nautical miles from shore and in favourable weather conditions.",
    regulationNotAllowed:
      "Licence-free boats may not navigate at night, venture beyond 2 nautical miles from shore, or carry more passengers than indicated on the boat's technical specifications. These limits exist to ensure the safety of all boaters.",
    regulationFuelIncluded:
      "On our licence-free boats, fuel is included in the hire price. You won't need to worry about refuelling or additional fuel costs. The price you see is the final price.",
    comparisonTitle: "Detailed Comparison of Our Licence-Free Boats",
    comparisonIntro:
      "We have 4 licence-free boats at the Port of Blanes, each with its own character. Check the table to find the one that best suits your plans.",
    comparisonBoatName: "Boat",
    comparisonCapacity: "Capacity",
    comparisonEngine: "Engine",
    comparisonBestFor: "Best for",
    comparisonPriceLow: "Price 2h (low)",
    comparisonPriceHigh: "Price 2h (high)",
    comparisonSolar450: "Sunbathing with spacious sundeck",
    comparisonRemus450: "Families and couples (most popular)",
    comparisonAstec400: "Couples, best price per person",
    comparisonAstec480: "Premium experience with bluetooth",
    testimonialsTitle: "What Our Customers Say",
    testimonial1Name: "The Garcia Family, Madrid",
    testimonial1Text:
      "We hired the Remus 450 for a day with the kids. They showed us how to handle it in 10 minutes and we anchored in a beautiful cove for snorkelling. The children kept jumping into the water non-stop. We will definitely come back.",
    testimonial1Context: "Family with 2 children, 4-hour hire in July",
    testimonial2Name: "Laura and Marc, Barcelona",
    testimonial2Text:
      "We went out at sunset on the Solar 450 and it was an unforgettable experience. Watching the Costa Brava bathed in golden tones from the sea, no engine noise, anchored in front of the cliffs... Romantic and very easy to handle.",
    testimonial2Context: "Couple, 2-hour sunset hire in September",
    testimonial3Name: "Javier's Group, Zaragoza",
    testimonial3Text:
      "There were 4 of us and we took the Astec 480 with bluetooth. We explored several coves from Blanes southwards, played music and stopped to swim in crystal-clear water. Best plan of the summer, no doubt.",
    testimonial3Context: "Group of 4 friends, 6-hour hire in August",
    testimonial4Name: "Sarah, London",
    testimonial4Text:
      "I was nervous because I had never driven a boat before, but the Costa Brava Rent a Boat team explained everything patiently. Within 15 minutes I was sailing on my own. The feeling of freedom on the Mediterranean is incomparable.",
    testimonial4Context: "Tourist, first time on a boat, 3-hour hire in June",
    faqSpeedQuestion: "How fast do licence-free boats go?",
    faqSpeedAnswer:
      "Licence-free boats with a 15 HP engine reach a top speed of approximately 12-15 knots (about 22-28 km/h). This is a comfortable and safe speed for coastal cruising, anchoring in coves and enjoying the scenery at a relaxed pace.",
    faqChildrenQuestion: "Can I take children on a licence-free boat?",
    faqChildrenAnswer:
      "Yes, children of any age are welcome on board. The driver must be at least 18, but passengers can be of any age. All our boats include life jackets of every size, including children's sizes. Many families choose our licence-free boats precisely because of their stability and safety.",
    faqDistanceQuestion: "How far can I travel without a licence from Blanes?",
    faqDistanceAnswer:
      "Regulations allow navigation up to 2 nautical miles (3.7 km) from the coast. From the Port of Blanes, this lets you explore numerous coves northwards (towards Lloret de Mar) and southwards (towards Malgrat de Mar). In 2-3 hours you can visit several coves, anchor for snorkelling and return to port at leisure.",
    faqCarnetQuestion: "Do I need a boating licence to rent?",
    faqCarnetAnswer:
      "No, you don't need any licence or sailing certificate for our license-free boats up to 15 HP. You just need to be 18+, have a valid ID and take our 15-minute safety briefing before departing. No course, exam or prior paperwork needed. Many customers search for us as \"boat rental no licence\" or \"no certificate\", it's the same product.",
    faqExperienceQuestion: "What if I've never driven a boat?",
    faqExperienceAnswer:
      "That's the most common case among our customers. License-free boats are designed precisely for people with no prior experience: intuitive controls, low-power engine (15 HP), 5-knot navigation (cruising speed) and protected coastal area. In the 15-minute briefing we teach you how to manoeuvre in the harbour, anchor, use the VHF radio and return to the mooring. To date no customer has had trouble handling the boat after the briefing.",
    faqGroupSizeQuestion: "How many people fit in a license-free boat?",
    faqGroupSizeAnswer:
      "Our 4 license-free boats hold 4 to 5 people (adults and children count the same). Remus 450 is ideal for couples or small families, and Solar 450, Remus 450 II and Astec 480 take up to 5 people. If you need 6 or 7 seats, take a look at the licensed boats (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) or our Private Excursion with skipper. The price is per boat, not per person, so the more people you bring, the cheaper it gets per head.",
    faqWhichBoatQuestion: "Which boat can I drive without a licence?",
    faqWhichBoatAnswer:
      "In Spain you can operate a boat of up to 5 metres in length with an engine of up to 15 HP (11 kW) without any qualification, under Royal Decree 875/2014. Our 4 licence-free boats (Solar 450, Remus 450, Remus 450 II and Astec 480) all fall within that limit: up to 5 people, fuel included and no licence. You only need to be over 18 and take the 15-minute safety briefing before setting off.",
    faqPriceQuestion: "How much does it cost to hire a licence-free boat by the hour?",
    faqPriceAnswer:
      "Prices start at 85€/h with fuel included. We work in time slots: 1 hour from 85€, 2 hours from 135€ and half a day (4 hours) from 180€ in low season. Rates go up in high season and at weekends. There are no platform fees and no extra fuel charge: the price you book is the final price.",
    faqWeatherQuestion: "What happens if the weather is bad?",
    faqWeatherAnswer:
      "If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. We call it off on objective criteria: an official AEMET coastal warning for the area during your rental slot, sustained wind or gusts above 20 knots, or our staff's decision on safety grounds. With the Weather guarantee you can also cancel yourself, up to departure time, with a full refund (excluding the price of the guarantee itself) if the AEMET forecast published the day before shows a coastal warning or wind of 15 knots or more for your slot. Without the guarantee, if the trip can go ahead and you'd rather not come, there's no refund.",
    howToTitle: "How to Hire a Licence-Free Boat in Blanes (5 Steps)",
    howToIntro:
      "Hiring a licence-free boat at the Port of Blanes is simpler than it sounds. Here are the 5 steps of the process, from booking to return, so you know exactly what to expect on the day.",
    howToStep1Title: "1. Choose Your Boat and Time",
    howToStep1Text:
      "Browse our licence-free fleet (Solar 450, Remus 450, Remus 450 II and Astec 480) and pick the boat that best suits your group. Book via WhatsApp (+34 611 500 372) or through the website with your date, time and number of people. We confirm availability within 2 hours.",
    howToStep2Title: "2. Arrive at the Port of Blanes 30 Min Before",
    howToStep2Text:
      "Our base is at the Port of Blanes (Girona), easily reachable by car from Barcelona (1h), Lloret de Mar (15 min) or Tossa de Mar (30 min). Free parking in the port area. Bring the driver's ID or passport (must be over 18) and the €200 deposit (card or cash, fully refunded on return).",
    howToStep3Title: "3. Safety Briefing (15 Minutes)",
    howToStep3Text:
      "Before departure, our local team teaches you how to handle the boat in the harbour: starting and stopping the engine, low-speed manoeuvring, anchoring in a cove, using the VHF radio and returning to the mooring. We answer all your questions. No prior experience needed: the briefing is designed for beginners.",
    howToStep4Title: "4. Sail the Costa Brava Coves",
    howToStep4Text:
      "You leave the Port of Blanes with fuel included and free navigation within the 2 nautical mile limit. The most popular coves: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina and Sa Boadella, up to Fenals Beach (Lloret de Mar). Anchor wherever you like, swim, snorkel and return at your own pace.",
    howToStep5Title: "5. Return the Boat and Collect Your Deposit",
    howToStep5Text:
      "Return to the Port of Blanes at the agreed time. Our team inspects the boat (5 min) and, if everything is in order, returns your €200 deposit immediately. No paperwork, no extra fees. The price you booked is the final price.",
    howToDurationLabel: "Process duration",
    howToDurationValue: "Booking 5 min · briefing 15 min · free sailing",
    howToCostLabel: "From",
    howToCostValue: "€85/h with fuel included",
    vsMarketplacesTitle: "Why Book Directly in Blanes Instead of a Marketplace",
    vsMarketplacesIntro:
      "Some marketplaces advertise licence-free boats on the Costa Brava from €55/day. It sounds cheap, but the price you see is not the price you pay. Here is what changes when you book directly with us compared to an intermediary platform.",
    vsMarketplacesCol1: "Booking here (direct)",
    vsMarketplacesCol2: "Intermediary marketplaces",
    vsMarketplacesRow1Label: "Fuel",
    vsMarketplacesRow1Direct: "Included in the price",
    vsMarketplacesRow1Market: "Extra (typically adds €25-50)",
    vsMarketplacesRow2Label: "Platform commission",
    vsMarketplacesRow2Direct: "€0: you pay the operator",
    vsMarketplacesRow2Market: "5-15% on top of the total",
    vsMarketplacesRow3Label: "Safety briefing",
    vsMarketplacesRow3Direct: "Local team in 8 languages (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Varies by operator, usually Spanish only",
    vsMarketplacesRow4Label: "On-the-day support",
    vsMarketplacesRow4Direct: "Direct WhatsApp with the team at the port",
    vsMarketplacesRow4Market: "Marketplace email support, not the operator",
    vsMarketplacesRow5Label: "Cancellation",
    vsMarketplacesRow5Direct: "Free date change up to 7 days before",
    vsMarketplacesRow5Market: "Marketplace policy + operator's own fee",
    vsMarketplacesConclusion:
      "The final price with a marketplace is typically 20-35% higher than advertised once you add fuel, commission and extras. Our €85/h already includes everything: fuel, equipment, briefing, civil liability insurance and on-site support.",
  },
  categoryLicensed: {
    heroTitle: "Self-drive powerboat hire in Blanes",
    heroSubtitle: "Take the helm to Tossa de Mar with your Licencia de Navegación, from {price} EUR for 2 hours.",
    heroSecondaryCta: "No licence? Skippered excursion",
    heroImageAlt: "Powerboat in turquoise water below the walls of Tossa de Mar",
    heroDescription:
      "Three licensed powerboats, 80 to 115 HP, at the Port of Blanes. You take the helm with your Licencia de Navegación or an equivalent foreign qualification, which we check online before your trip. From 175 EUR for 2 hours.",
    badgeLicense: "The Licencia de Navegación is enough",
    badgePower: "80-115 HP",
    badgeCapacity: "6-7 people",
    whatAreTitle: "What is a licensed powerboat?",
    advancedNavigation: "More power, more range",
    advancedNavigationDesc:
      "Our powerboats run 80 to 115 HP engines, against the 15 HP of a beginner boat. That means a real cruising speed and reaching coves that stay out of range for a small boat.",
    greaterFreedom: "You choose the course",
    greaterFreedomDesc:
      "With no skipper on board, the plan is yours within the area your qualification allows: an early start to anchor almost alone in Santa Cristina, lunch off Fenals or a mid-morning run to Tossa.",
    professionalEquipment: "Full equipment",
    professionalEquipmentDesc:
      "Approved safety gear, sun canopy, shower and bathing ladder. Every powerboat is checked between trips, and before you cast off we go through the handling with you in the technical briefing.",
    superiorPerformance: "Built for the whole day",
    superiorPerformanceDesc:
      "With 6 and 7 seats and range for a full day, they are the choice for groups and families who want a proper route: by the hour, half day or full day.",
    synonymsTitle: "Powerboat, motorboat or licensed boat? Same thing",
    synonymsBody:
      "On the Costa Brava you will hear all three names: powerboat, motorboat or licensed boat. They are motor vessels over 15 HP that require a boating qualification. And hiring without a skipper means exactly that: no hired skipper on board, because the skipper is you.",
    routeTitle: "From Blanes to Tossa at the helm: the route",
    routeIntro:
      "You leave the Port of Blanes and a quarter of an hour later you are off Lloret de Mar. From there the coast opens up into cove after cove all the way to the bay of Tossa de Mar, with its castle above the sea: 30-45 minutes with any of our powerboats.",
    routeStopLloret: "Lloret de Mar and Fenals beach: 15 minutes from the port",
    routeStopSantaCristina: "Cala Santa Cristina and Cala Treumal: quiet anchoring between Blanes and Lloret",
    routeStopCanyelles: "Cala Canyelles: the last stop before the cliffs on the way to Tossa",
    routeStopTossa: "Tossa de Mar: a bay with a medieval castle, 30-45 minutes at the helm",
    requirementsTitle: "Requirements and Qualifications",
    acceptedLicenses: "Accepted Qualifications",
    licenciaNavegacion: "Licencia de Navegación (LN): the entry-level Spanish licence, enough for our entire fleet",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Yacht Captain",
    icc: "ICC (International Certificate of Competence)",
    euEquivalent: "Equivalent EU licences",
    verifierLead: "Qualification from another country? Check it here in 30 seconds:",
    additionalRequirements: "Additional Requirements",
    minAge: "Minimum age: 18",
    validId: "Valid ID document",
    validLicense: "Current boating qualification (bring the original)",
    deposit: "Deposit: €500 (refundable)",
    technicalBriefing: "Technical briefing included",
    fleetTitle: "Our Licensed Fleet",
    comparisonTitle: "Which powerboat should I pick? Quick comparison",
    comparisonIntro:
      "All three leave from the Port of Blanes and can be handled with the Licencia de Navegación. What changes is the power, the seats and the character: this table sums it up with the 2-hour price by season.",
    comparisonBoatName: "Powerboat",
    comparisonCapacity: "Seats",
    comparisonEngine: "Engine",
    comparisonBestFor: "Best for",
    comparisonPriceLow: "2h low season",
    comparisonPriceHigh: "2h in August",
    comparisonMingolla: "Your first powerboat: nimble, easy and the best value of the three",
    comparisonTrimarchi: "Italian sporty character for routes with a bit of pace",
    comparisonPacific: "Groups of 7: the biggest and steadiest of the three",
    regulationTitle: "What the regulations say",
    regulationIntro:
      "Since Spanish Royal Decree 875/2014 (RD 875/2014), handling a recreational vessel over 15 HP requires an official boating qualification. Our three powerboats are above that threshold, so to hire them self-drive you need your qualification in force: with the Licencia de Navegación you can already take out our entire fleet.",
    regulationForeign:
      "If your qualification is from another EEA country, European reciprocity applies, and we also accept the international ICC. Bring the original on the day of departure along with your ID document.",
    regulationFuelDeposit:
      "Fuel is not included: it is paid separately according to actual consumption. The deposit is 500 EUR and is returned when you finish if the boat comes back as it left.",
    howToTitle: "How to hire a self-drive powerboat in Blanes",
    howToIntro:
      "From the first message to being out on the water there are five steps, and none of them needs an online payment: you book, you get your qualification checked and you pay at the port on the day of departure.",
    howToStep1Title: "Pick your powerboat and time slot",
    howToStep1Text:
      "Compare the three powerboats in the table and decide how many hours you want: 2 hours, half day or full day. Message us on WhatsApp or book from the website.",
    howToStep2Title: "Check your qualification",
    howToStep2Text:
      "Use the online checker on this page: pick your country and your qualification and you will know straight away whether it works. The Spanish Licencia de Navegación already covers the whole fleet.",
    howToStep3Title: "Come to the Port of Blanes",
    howToStep3Text:
      "On the day of departure bring the original qualification, your ID document and the 500 EUR deposit. The hire is paid at the port, with no online payment gateways.",
    howToStep4Title: "Briefing and off to Tossa",
    howToStep4Text:
      "We go through the boat and the navigation area with you in a few minutes and off you go at the helm: Lloret is 15 minutes away and Tossa de Mar 30-45.",
    howToStep5Title: "Bring it back and get your deposit",
    howToStep5Text:
      "Come back at the agreed time, we settle the fuel according to actual consumption and hand your deposit back on the spot if everything is in order.",
    vsMarketplacesTitle: "Booking direct or through a platform",
    vsMarketplacesIntro:
      "Our powerboats also appear on hire portals. The boat and the port are the same; what changes is who you deal with before and during your trip.",
    vsMarketplacesCol1: "Direct with us",
    vsMarketplacesCol2: "Through a platform",
    vsMarketplacesRow1Label: "Who you talk to",
    vsMarketplacesRow1Direct: "The owners on WhatsApp, from the first message to handover",
    vsMarketplacesRow1Market: "The portal's messaging system and its response times",
    vsMarketplacesRow2Label: "Your foreign qualification",
    vsMarketplacesRow2Direct: "We check it online before you book",
    vsMarketplacesRow2Market: "Checked at the port on the day of departure",
    vsMarketplacesRow3Label: "Weather guarantee",
    vsMarketplacesRow3Direct: "Optional: cancel with a full refund if the day-before forecast hits 15 kn",
    vsMarketplacesRow3Market: "Depends on each portal's terms",
    vsMarketplacesRow4Label: "Date changes",
    vsMarketplacesRow4Direct: "Free up to 7 days before, talking directly to us",
    vsMarketplacesRow4Market: "Handled through the intermediary",
    vsMarketplacesConclusion:
      "Same boat, same port: booking direct you talk to the people who hand the powerboat over, you arrive with your qualification already checked and you can add the Weather guarantee.",
    faqSinPatronQuestion: "Can I hire a boat without a skipper on the Costa Brava?",
    faqSinPatronAnswer:
      "Yes. Our three powerboats are hired self-drive: the skipper is you, with your Licencia de Navegación or any higher qualification in force. And if you would rather not drive, we have a private excursion with a professional skipper.",
    faqTossaQuestion: "Can I get to Tossa de Mar from Blanes at the helm myself?",
    faqTossaAnswer:
      "Yes. From the Port of Blanes you reach the bay of Tossa de Mar in 30-45 minutes with any of our licensed powerboats.",
    faqLanchaQuestion: "Which powerboats can I hire in Blanes, and for how many people?",
    faqLanchaAnswer:
      "Three powerboats from 80 to 115 HP: the Mingolla Brava 19 for 6 people, the Trimarchi 57S for 7 and the Pacific Craft 625 for 7. All of them leave from the Port of Blanes by the hour, half day or full day.",
    faqTitulacionQuestion: "What is the minimum qualification I need? Is the Licencia de Navegación enough?",
    faqTitulacionAnswer:
      "Yes, the Licencia de Navegación (the basic Spanish boating licence) is enough for our entire licensed fleet. The PNB, the PER and any higher qualification also work, as do the EU equivalents.",
    faqForeignLicenseQuestion: "Is my foreign licence valid (Permis Cotier, SBF See, ICC)?",
    faqForeignLicenseAnswer:
      "Yes, we accept equivalent foreign qualifications: the French Permis Cotier, the German SBF See, the international ICC and the equivalents from EEA countries. Check yours in the online checker on this page and bring the original on the day of departure.",
    faqPriceQuestion: "How much does it cost to hire a powerboat by the hour in Blanes?",
    faqPriceAnswer:
      "From 175 EUR for 2 hours in low season, and from 210 EUR in August depending on the powerboat. Half day and full day have their own rates by season: the comparison table on this page and the pricing page show the detail. Fuel is paid separately.",
    faqFuelQuestion: "Is fuel included on the licensed boats?",
    faqFuelAnswer:
      "No. On licensed powerboats fuel is paid separately according to the actual consumption of the trip. Insurance and safety equipment are always included.",
    faqDepositQuestion: "How does the 500 euro deposit work?",
    faqDepositAnswer:
      "It is left on the day of departure and returned in full when you bring the powerboat back in the same condition it went out in. There is also an optional Reduced deposit if you would rather block a smaller amount.",
    faqWeatherQuestion: "What happens if the weather is bad on the day of the hire?",
    faqWeatherAnswer:
      "You can change the date free of charge up to 7 days before departure. If we call off the trip for bad weather, you choose between a new date, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee you can also cancel yourself with a full refund if the day-before AEMET forecast shows a coastal warning or wind of 15 knots or more.",
    faqCrossLinkLabel: "See the licensed powerboats",
    crossLinkFromFree: "Got a qualification? Powerboats from 80 to 115 HP, all the way to Tossa",
    linksTitle: "Keep exploring",
    linksBlanes: "Port of Blanes: the starting point",
    linksTossa: "Boat hire in Tossa de Mar",
    linksBlogTossa: "The Blanes to Tossa route step by step",
    linksPricing: "Prices by season and duration",
    linksNoLicense: "No qualification? Go out with a skipper",
    linksSkipper: "Prefer a skipper? Private excursion with a captain",
    ctaTitle: "Got your licence? Your powerboat is waiting in Blanes",
    ctaDescription:
      "Tell us the day, the hours and how many of you there are and we will confirm availability right away. No online payment: you book on WhatsApp and pay at the port.",
    ctaButton: "Book my powerboat",
  },
  blogPage: {
    title: "Sailing Blog",
    subtitle:
      "Guides, tips and destinations to make the most of your boating experience on the Costa Brava",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    article: "article",
    articles: "articles",
    inCategory: "in",
    filterPlaceholder: "Filter by category",
    allCategories: "All categories",
    searchPlaceholder: "Search articles",
    noArticles: "No articles in this category",
    errorTitle: "Error loading articles",
    errorDescription: "We could not load the blog articles at this time. Please try again later.",
    retry: "Retry",
    prevPage: "Previous page",
    nextPage: "Next page",
    goToPage: "Go to page",
    featuredArticle: "Featured",
    readMore: "Read article",
    minRead: "min read",
    ctaBanner: "Know which boat you want? Book from \u20AC75/h",
    ctaBannerButton: "Book now",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Find my boat",
  },
  socialProof: {
    googleReviews: "on Google",
    happyCustomers: "happy customers",
    since2020: "Since 2020 in Blanes",
  },

  comparison: {
    title: "Do you hold a boating licence?",
    subtitle: "Three ways to get out on the water from the Port of Blanes, licence or not.",
    withLicense: "Yes, I have one",
    withLicenseDesc: "You skipper. More power, more range and free rein to Tossa de Mar.",
    licenseRequired: "The basic Navigation Licence is enough",
    licenseFeature1: "Powerboats up to {maxHP} HP",
    licenseFeature2: "Up to 7 seats and longer range",
    licenseFeature3: "Tossa de Mar in 30-45 minutes",
    licenseFeature4: "We verify foreign licences online",
    titulin: "Not yet, I want to get one",
    titulinDesc:
      "The titulín is the entry-level boat licence. With it you skipper our licensed powerboats, and authorised nautical schools issue it.",
    titulinBadge: "Takes 1 day, no exam",
    titulinFeature1: "2 hours of theory and 4 on board",
    titulinFeature2: "No exam, physical licence in about 2 weeks",
    titulinFeature3: "Never expires, valid across Spain",
    titulinFeature4: "It covers our three licensed powerboats",
    titulinCta: "How it works",
    captained: "No, and I would rather not steer",
    captainedDesc:
      "A professional skipper takes you to coves and sea caves between Blanes and Tossa while you just enjoy.",
    captainedBadge: "No licence, no experience",
    captainedFeature1: "Professional skipper on board",
    captainedFeature2: "Nobody on board needs a licence",
    captainedFeature3: "Up to 6 people, with a swim stop",
    captainedFeature4: "Unaffected by the new law",
    captainedCta: "See the excursion",
    licenseFreeBannerTitle: "No licence yet? Until September 30, 2026",
    licenseFreeBannerBody:
      "Royal Decree 1188/2025 requires a nautical qualification from every renter as of October 1, 2026. Until then our licence-free boats rent exactly as always, fuel included.",
    licenseFreeBannerCta: "See licence-free boats",
    fromPrice: "From",
    compare: "Compare boats",
    tableCapacity: "Capacity",
    tableLicense: "Licence",
    tableEngine: "Engine",
    tableDuration: "Duration",
    tablePriceFrom: "Price from",
    tablePricePerPerson: "Price/person from",
    tableRating: "Rating",
    tableFuelIncluded: "Fuel included",
    tableYes: "Yes",
    tableNo: "No",
    viewBoats: "View boats",
    viewAll: "View all",
  },

  socialProofToast: {
    booked: "Booked",
    forPeople: "for {n} people",
    from: "from",
    minutesAgo: "{n} min ago",
    hoursAgo: "{n}h ago",
    daysAgo: "{n} days ago",
    recently: "Recently",
  },

  pricing: {
    save: "Save",
    highSeason: "High season",
    depositLabel: "Security deposit",
    depositRefundable: "refundable",
    payAtPort: "Paid and returned at the port",
  },

  priceSummary: {
    base: "Base",
    extras: "Extras",
    discount: "Discount",
    total: "Total",
    seeDetails: "See details",
  },

  recommendation: {
    howManyPeople: "How many people are you?",
    people: "people",
    recommendedForYou: "Recommended for you",
    bestFor: "Ideal for {n} people",
    all: "All",
    licenseFilter: "Licence",
    withoutLicense: "No licence needed",
    withLicense: "Licence required",
  },

  boatQuiz: {
    dialogTitle: "Quiz to find your boat",
    title: "Find your ideal boat",
    subtitle: "Answer 3 questions and we'll recommend the perfect boat",
    q1: "How many people are you?",
    q1options: ["2 people", "3-4 people", "5 people", "6+ people"],
    q2: "How long do you want to sail?",
    q2options: ["1-2 hours", "3-4 hours (half day)", "6-8 hours (full day)"],
    q3: "What's your budget?",
    q3options: ["Budget", "Mid-range (100-200€)", "No limit"],
    result: "Your ideal boat is...",
    bestMatch: "Best match",
    alsoConsider: "Also consider",
    bookNow: "Book now",
    viewDetails: "View details",
    back: "Back",
    restart: "Start over",
    people: "people",
    noMatchTitle: "No exact match found",
    noMatchCta: "Message us on WhatsApp",
    reasons: {
      "astec-400": "Perfect for couples. The best price per person in the fleet.",
      "solar-450": "Large sundeck for sunbathing. Ideal to enjoy the coves.",
      "remus-450": "Stable and easy to handle. Excellent for families.",
      "remus-450-ii":
        "Sister to the Remus 450, ready when the first is booked. Same stability, same plan.",
      "astec-480": "The premium licence-free option. Bluetooth and more space.",
      "mingolla-brava-19": "Spacious for groups. Shower and dining table on board.",
      "trimarchi-57s": "Powerful and fast. Reaches Tossa de Mar in 30 minutes.",
      "pacific-craft-625": "The largest, most luxurious and complete. An unmatched experience.",
      "excursion-privada":
        "All day, zero worries. Professional skipper, hidden coves and maximum comfort.",
    },
  },

  reviewSummary: {
    title: "Your booking summary",
    modify: "Modify",
    modifyShort: "Edit",
    schedule: "Schedule",
  },

  endowment: {
    yourTripIn: "Your trip on {boat}",
    customizeExperience: "Customize your experience",
    confirmYourBooking: "Confirm your booking",
    yourPrice: "Your price",
    yourTrip: "Your trip",
    yourExperience: "Your experience",
    confirmStep: "Confirm",
    yourBoat: "Your {boat}",
  },

  // TODO: pro-translate — first 2 items were added for 7-calas range clarity; proofread EN copy before prod marketing
  homeHowTo: {
    name: "How to rent a boat in Blanes, Costa Brava",
    description: "Step-by-step guide to renting a boat in Blanes: check your licence, pick the boat and book.",
    steps: [
      { name: "Check your licence", text: "The basic Licencia de Navegación covers the whole licensed fleet, and equivalent foreign titles (ICC, Permis Côtier, SBF See) are verified free online before you book. No licence: book the private captained excursion, which needs none." },
      { name: "Choose your boat", text: "Licensed powerboats of 80-115 HP that you skipper yourself, or a private captained excursion with a professional skipper. Fuel is charged separately." },
      { name: "Select date and time", text: "Choose date, start time and duration. Available April to October, 09:00-20:00." },
      { name: "Confirm your booking", text: "Book via WhatsApp (+34 611 500 372) or on the website. If you skipper yourself, bring the original licence on the day of departure." },
      { name: "Receive the briefing and sail", text: "Safety briefing at Puerto de Blanes, then free rein to the coves and up to Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Frequently asked questions",
    subtitle: "Everything you need to know before setting sail",
    viewAll: "View all frequently asked questions",
    items: [
      {
        id: "normativa2026",
        question: "Is it true that license-free boat rental ends in 2026?",
        answer:
          "Yes, the law has changed: Royal Decree 1188/2025 requires a nautical qualification to rent any motorboat from 1 October 2026, and from that date we no longer rent licence-free boats. The Licencia de Navegación (titulín) is enough, which takes 1 day with no exam, as is any higher or equivalent foreign qualification. The skippered excursion is unaffected: there a professional skippers the boat.",
      },
      {
        id: "titulin",
        question: "What is the titul\u00EDn and how do I get one?",
        answer:
          "The titulín is the Licencia de Navegación, Spain's fastest boating licence. You get it in one day with 2 hours of theory and 4 of on-board practice, no exam, and it never expires. It covers boats up to 6 metres, daytime, up to 2 nautical miles from shelter: in our fleet the Mingolla Brava 19, the Trimarchi 57S and the Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "What are the rental prices?",
        answer:
          "Licensed boats from {licBaja2h}€ for 2 hours in low season, fuel not included (2h, 4h, 8h). Private excursion with a skipper from {excursionBaja2h}€ for 2 hours. Prices vary by season (July/August) and boat.",
      },
      {
        id: "sin-licencia",
        question: "Can I rent a boat without a boating licence?",
        answer:
          "From 1 October 2026, no: Royal Decree 1188/2025 requires a qualification from every renter of a motorboat. The Licencia de Navegación (titulín) takes a single day, with no exam, at an authorised nautical school. If you would rather not get qualified, the skippered excursion needs no licence.",
      },
      {
        id: "incluye",
        question: "What is included in the price?",
        answer:
          "Included in all rentals: equipped boat, life jackets, safety kit, anchor, swim ladder, usage instructions and basic insurance. Fuel is paid separately according to consumption.",
      },
      {
        id: "cancelacion",
        question: "What is the cancellation policy?",
        answer:
          "Free date change up to 7 days before departure (subject to availability). If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund (excluding the price of the guarantee itself) if the day before AEMET forecasts a coastal warning or wind of 15 knots or more for your slot, even if the trip could go ahead. Outside those cases, confirmed bookings with a deposit are not refunded in cash.",
      },
      {
        id: "mal-tiempo",
        question: "What happens if the weather is bad?",
        answer:
          "If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. We call it off on objective criteria: an official AEMET coastal warning for the area during your rental slot, sustained wind or gusts above 20 knots, or our staff's decision on safety grounds. With the Weather guarantee you can also cancel yourself, up to departure time, with a full refund (excluding the price of the guarantee itself) if the AEMET forecast published the day before shows a coastal warning or wind of 15 knots or more for your slot. Without the guarantee, if the trip can go ahead and you'd rather not come, there's no refund.",
      },
      {
        id: "experiencia",
        question: "Do I need previous experience?",
        answer:
          "You need no more experience than the titulín, which includes practical training. Before setting sail we give you a complete explanation of the boat (10-15 min), and if you'd rather not take the helm, you go out with a skipper.",
      },
      {
        id: "comida-bebida",
        question: "Can I bring food and drinks?",
        answer:
          "Of course! You can bring your own food, drinks and snacks. We have a cooler on board. We only ask that you avoid glass for safety reasons.",
      },
      {
        id: "fianza",
        question: "What is the deposit and when is it returned?",
        answer:
          "The deposit is a security bond (200-500€ depending on the boat) paid at the port before departure and fully returned when you come back if the boat is in good condition.",
      },
      {
        id: "equipamiento-seguridad",
        question: "What safety equipment is included?",
        answer:
          "All our boats include life jackets for all passengers, first aid kit, fire extinguisher, anchor, and signalling kit as required by regulations.",
      },
      {
        id: "descuentos",
        question: "Are there discounts for groups or early bookings?",
        answer:
          "The price you see is the final one: we don't use discount codes. Full-day trips work out cheaper per hour than half-day ones, and for large groups we'll put together a quote over WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "How far can I navigate?",
        answer:
          "North as far as Sant Feliu de Guíxols; south, with no limit. We recommend the coves of Sa Forcanera, Cala Bona and Cala Sant Francesc.",
      },
      // Comparative questions
      {
        id: "diferencia-licencia",
        question: "What is the difference between licence-free and licensed boats?",
        answer:
          "Until 30 September 2026 we rented licence-free boats of up to 15 HP and 4-5 seats. From 1 October 2026 the law requires a qualification to rent, so we rent our licensed motorboats: 80-115 HP engines, up to 7 people and the range to reach Tossa de Mar, from {licBaja2h}€ (fuel not included). The Licencia de Navegación, which takes 1 day with no exam, is enough.",
      },
      {
        id: "precio-blanes-vs-lloret",
        question: "Is it cheaper to rent a boat in Blanes or Lloret de Mar?",
        answer:
          "We operate from the Port of Blanes with our own fleet: licensed motorboats from {licBaja2h}€ for 2 hours in low season and a private excursion with a skipper. As we don't rely on intermediaries, we offer more competitive prices than other towns like Lloret de Mar or Tossa de Mar.",
      },
      {
        id: "barco-grupo-grande",
        question: "Which boat do you recommend for a large group?",
        answer:
          "For large groups we recommend the Pacific Craft 625 (up to 7 people, licence required) or our Private Excursion with skipper (up to 6 people, no licence needed). The skipper excursion is ideal if nobody in the group has a boating licence, as it includes a professional captain who takes you to the best coves.",
      },
      // Location-specific pricing questions
      {
        id: "precio-costa-brava",
        question: "How much does it cost to rent a boat on the Costa Brava?",
        answer:
          "On the Costa Brava you can rent a licensed motorboat from {licBaja2h}€ for 2 hours in Blanes (fuel extra), with the Licencia de Navegación or a higher qualification. Without a licence, the private excursion with a skipper starts from {excursionBaja2h}€. Prices vary by duration, boat type and season. July and August are peak season with higher prices; June and September offer the best value for money.",
      },
      {
        id: "blanes-tossa-barco",
        question: "Can I go to Tossa de Mar by boat from Blanes?",
        answer:
          "Yes, Tossa de Mar is 30-45 minutes by boat from Blanes with one of our licensed motorboats, or with our private excursion with a skipper. The coastal route from Blanes to Tossa is spectacular, with hidden coves and cliffs.",
      },
      {
        id: "excursion-con-patron",
        question: "How much does a boat trip with a captain cost?",
        answer:
          "Our private excursions with a professional captain start from 265€ for 2 hours for up to 6 people. The captain takes you to the best coves, handles all the navigation and you do not need a licence. It is the perfect option for families or groups who want to enjoy without any worries.",
      },
      // Decision-helping questions
      {
        id: "seguro-sin-experiencia",
        question: "Is it safe to rent a boat without experience?",
        answer:
          "Completely safe. Before heading out, our team gives you a 15-minute briefing covering how the boat works, navigation rules and the authorised zone. Whoever takes the helm holds at least the Licencia de Navegación, which includes practical training, and the Blanes area has calm and sheltered waters. If you'd rather not take the helm, you go out with a skipper.",
      },
      {
        id: "barco-vs-excursion",
        question: "What is better, renting a boat or a captain excursion?",
        answer:
          "It depends on what you are looking for. Renting a licensed motorboat (from {licBaja2h}€ for 2 hours, with the titulín) gives you total freedom to go at your own pace and explore independently. The skippered excursion (from {excursionBaja2h}€/2h) is ideal if you want to fully relax, have no licence or want to be taken to more distant coves like Tossa de Mar.",
      },
      {
        id: "mejor-epoca",
        question: "What is the best time of year to rent a boat in Blanes?",
        answer:
          "September is the star month: the sea water is at its warmest (24-25 degrees C), prices are mid-season, there are fewer tourists and weather conditions are excellent. June and early July are also great options. July and August have the best weather but prices and crowds are higher.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Your boat is reserved for",
    expired: "Your reservation has expired",
    selectAnother: "Please select another time slot",
    hurry: "Hurry up",
    expiredSoft:
      "Your selection may have changed. You can continue, but we recommend verifying availability.",
    verifyButton: "Verify",
  },

  scarcity: {
    soldOutToday: "Sold out today",
    onlyXSlots: "Only {count} slots today",
    availableToday: "Available today",
  },


  confirmation: {
    title: "Booking request sent successfully",
    responseTime: "We reply within 2 hours on WhatsApp",
    summary: "Your request summary",
    labels: {
      boat: "Boat",
      date: "Date",
      time: "Time",
      duration: "Duration",
      people: "People",
      price: "Price",
    },
    copyError: "Copy failed",
    copyErrorDescription: "Could not copy to the clipboard.",
    copyCode: "Copy code",
    checklist: "What to bring",
    checklistItems: [
      "Sunscreen and a hat",
      "Towel",
      "Water and snacks",
      "Waterproof camera or phone case",
      "Warm clothing (it can get cool at sea)",
    ],
    whatsNext: "Next steps",
    whatsNextSteps: [
      "You will receive confirmation via WhatsApp within 2 hours",
      "24h before: reminder with instructions",
      "Day of rental: arrive at Puerto de Blanes",
    ],
    shareTitle: "Share your adventure",
    shareWhatsApp: "Share on WhatsApp",
    copyLink: "Copy link",
    shareWhatsAppMessage: "I'm going to rent a boat in Blanes with Costa Brava Rent a Boat",
    repeatBooking: "Want to come back?",
    saveDiscount: "Save 10% on your next booking",
    discountCode: "Use code",
    linkCopied: "Link copied",
    close: "Close",
  },
  authority: {
    foreignLicenseVerified: "We verify your foreign licence",
    yearsExperience: "7+ summers of experience",
    fullInsurance: "Insurance included",
    happyCustomers: "5000+ happy customers",
    fleetInsured: "Liability and accident insurance included",
    zeroIncidents: "0 safety incidents",
    certifiedCaptains: "Certified captains",
    officialPort: "Official Blanes port",
    registeredBusiness: "Registered business in Spain",
    maritimeInsurance: "Liability and occupant accident cover",
    gdprCompliant: "GDPR compliant",
  },
  reciprocity: {
    captainTip: "Captain's tip",
    captainTipText:
      "If it is your first time, choose a licence-free boat for 4h in the morning. The sea is calmer and you will have plenty of time to explore 2-3 coves.",
    whatToBring: "What to bring on board",
    sunscreen: "Biodegradable sunscreen (protect the sea)",
    towels: "Towels and swimwear",
    waterSnacks: "Water and snacks",
    sunglasses: "Sunglasses with strap",
    camera: "Waterproof camera (GoPro)",
    freeGuideTitle: "Free guide to secret coves",
    freeGuideSubtitle:
      "Get our guide with the 10 best coves on the Costa Brava accessible only by boat",
    sendFreeGuide: "Send free guide",
    freeGuideSent: "Guide sent! Check your email.",
  },
  notFound: {
    title: "Page not found",
    description: "The page you're looking for doesn't exist or has been moved",
    backHome: "Back to home",
  },
  cancelBooking: {
    tokenNotFound: "Cancellation token not found",
  },

  a11y: {
    goToHomePage: "Go to Costa Brava Rent a Boat homepage",
    bookBoatNow: "Book a boat now",
    accessMyAccount: "Access my account",
    openNavMenu: "Open navigation menu",
    closeNavMenu: "Close navigation menu",
    mobileNavMenu: "Mobile navigation menu",
    switchToLightMode: "Switch to light mode",
    switchToDarkMode: "Switch to dark mode",
    decreasePeople: "Decrease number of people",
    increasePeople: "Increase number of people",
    remove: "Remove",
    bookingForm: "Booking form",
    goBackToStep: "Go back to previous step",
    continueToStep: "Continue to next step",
    submitBookingWhatsApp: "Submit booking via WhatsApp",
    sendingBooking: "Sending booking request…",
    openingWhatsApp: "Opening WhatsApp",
    retry: "Try again",
    sending: "Sending…",
    maxPeople: "Up to {max} people per booking.",
    minPeople: "At least one person has to come.",
    filterByLicense: "Filter by boating license",
    phonePrefix: "Phone prefix",
    scrollToTop: "Scroll to top",
    close: "Close",
    callPhone: "Call phone number",
    sendEmail: "Send email to",
    viewOnMap: "View location on Google Maps",
    checkWhatsApp: "Check availability via WhatsApp",
    viewBoatDetails: "View boat details",
    gridView: "Grid view",
    reviewPrev: "Previous review",
    reviewNext: "Next review",
    stepOf: "of",
    adminAccess: "Admin access",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Take the controls of a jet ski on a buoy-marked circuit off Blanes. Ideal for a first taste of jet ski adrenaline with no license needed: safety briefing and life jacket included.",
    "jetski-excursion-monitor":
      "Ride along the Costa Brava on a jet ski accompanied by a qualified instructor, on a guided route from Blanes towards Tossa de Mar through the coves of Blanes and Lloret. No license needed, with briefing, life jacket and fuel for the route included.",
    "solar-450":
      "Designed for sun lovers. Its cushioned solarium is the largest in the entire no-licence fleet: anchor in a turquoise cove near Blanes and relax like nowhere else. No licence needed, we teach you to drive in 15 minutes. Fuel, insurance and safety equipment included.",
    "remus-450":
      "The most rented boat in Blanes and the top choice for couples and families with children. Its Bi Mini canopy covers the whole boat to protect the little ones from the sun, and its stability makes it ideal for first-timers at sea. Perfect for 2-5 people looking for a peaceful day in crystal-clear coves. We teach you to handle it in 15 minutes. Fuel, insurance and safety equipment included.",
    "remus-450-ii":
      "Same model as our most popular boat, with guaranteed availability even in peak August. Ideal when the Remus 450 is already booked: enjoy the same comfort, stability and Bi Mini canopy that families on the Costa Brava love. Fuel, insurance and safety equipment included.",
    "astec-400":
      "The most affordable option for couples and families who want to enjoy the sea without overspending. With 2-4 passengers, the price per person is the lowest in the entire fleet. Stable, easy to handle and with a Bi Mini canopy to protect the little ones. Anchor in quiet coves near Blanes, no boating licence required. Fuel, insurance and safety equipment included.",
    "astec-480":
      "The premium no-licence experience. At 4.80 m, with Bluetooth speakers, a cushioned solarium and double fuel tank, it's the most complete no-licence boat in Blanes. Sail to the most beautiful Costa Brava coves with your favourite music. Fuel, insurance and safety equipment included.",
    "trimarchi-57s":
      "110 hp of Italian design for groups of up to 7 who want equal parts adrenaline and comfort. Double bow and stern solariums for sunbathing, a central table for lunch anchored in a cove, and the power to reach any spot between Blanes and Tossa de Mar in minutes. The boat for those who want speed without giving anything up. Licencia de Navegación (LN) or higher required.",
    "mingolla-brava-19":
      "The ideal speedboat to explore the full coastline: Lloret de Mar in 15 minutes, Tossa de Mar in half an hour. With 80 hp, GPS and depth sounder, you'll reach coves other boats can't. Freshwater shower, Bluetooth and stainless-steel arch for water sports. All the gear to cruise the Costa Brava with total freedom. Licencia de Navegación (LN) or higher required.",
    "pacific-craft-625":
      "The best rental in Blanes. 5.90 m registered length — the «625» is the trade name, not the measurement —, 115 hp Yamaha engine and luxury space for 7. Double solarium, dining table for meals at anchor, freshwater shower and electronic controls. For those who want no compromises and seek the most complete boating experience on the Costa Brava. Licencia de Navegación (LN) or higher required.",
    "excursion-privada":
      "You just enjoy, our professional skipper takes you to secret coves, sea caves and spots inaccessible on foot between Blanes and Tossa de Mar. You'll anchor in the perfect cove of the day, chosen by wind and currents. Ideal for celebrations, anniversaries or families who want an exclusive private excursion on the Costa Brava with zero worries.",
  },
  boatTeasers: {
    "jetski-circuito": "Buoyed circuit off Blanes, with safety briefing and life jacket included.",
    "jetski-excursion-monitor": "Guided jet ski route with an instructor, from Blanes to Tossa de Mar. Fuel included.",
    "solar-450": "The widest padded sundeck in the fleet, to anchor in a cove and soak up the sun.",
    "remus-450": "An awning covering the whole boat and great stability: ideal for families with kids.",
    "remus-450-ii": "Same model as the Remus 450, with awning and stability, in case the first is booked.",
    "astec-400": "Simple, stable boat for 2-4 people, with an awning and the lowest price per person.",
    "astec-480": "The most complete of its range: bluetooth music, padded sundeck and double fuel tank.",
    "trimarchi-57s": "110 hp and a double sundeck for groups of up to 7, with a table for lunch at anchor.",
    "mingolla-brava-19": "80 hp with GPS and depth sounder: Lloret in 15 minutes, Tossa de Mar in half an hour.",
    "pacific-craft-625": "Yamaha 115 hp, double sundeck and room for 7 people. The most complete licensed boat.",
    "excursion-privada": "You just enjoy: professional skipper, coves and sea caves between Blanes and Tossa de Mar.",
  },

  // TODO: pro-translate — functional translation only, proofread before prod use in EN-heavy markets
  rangeFromBlanes: {
    eyebrowHome: "REAL NAVIGATION RANGE",
    headlineHome:
      "How far you get from Blanes with your licence",
    introHome:
      "With the Licencia de Navegación (LN) or a higher qualification you skipper our 80 to 115 HP boats and the coast opens up: Lloret in 15 minutes, Cala Canyelles, Tossa de Mar in 30-45 minutes and, on a full day, Sant Feliu and Platja d'Aro. Without a qualification, you do the same route with a skipper.",
    eyebrowLloret: "FIRST STRETCH · 25 MIN BY BOAT",
    headlineLloret: "The 7 coves between Blanes and Playa de Fenals",
    introLloret: "In order from Blanes port. Accumulated distances at 5-knot cruising speed.",
    sinLicenciaTitle:
      "The coves between Blanes and Fenals (7 stops)",
    limitLabel: "END OF STRETCH",
    limitBoxTitle: "Why does this stretch end at Fenals?",
    limitBoxBody:
      "Until 30 September 2026, Fenals Beach was the limit for licence-free boats (2 miles from the coast, 5 knots, 15 HP). From 1 October boats are no longer rented without a qualification: with the Licencia de Navegación (obtained in 1 day, no exam) or with a skipper, the route continues north.",
    noteNorthOfFenals:
      "Note: Lloret Beach (centre), Cala Banys and Cala Canyelles lie north of Fenals; with the titulín or with a skipper you reach them too.",
    conLicenciaTitle:
      "With the Licencia de Navegaci\u00F3n (LN): the whole coast",
    conLicenciaIntro:
      "With a Licencia de Navegaci\u00F3n (LN) or a skipper on board, the route carries on north:",
    ext: {
      lloretCenter: "Lloret centre and Cala Banys (past Fenals)",
      canyelles: "Cala Canyelles, small marina",
      morisca: "Cala Morisca: no road access, easy to reach by boat",
      tossa: "Tossa de Mar, medieval Vila Vella from the sea (~30-45 min)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (half-day / full-day)",
    },
    ctaFleet:
      "What the titulín is",
    ctaLicensed: "Boats with the Licencia de Navegación",
    internalLinks:
      'Want to see all routes? Check out <a href="/en/boat-rental-blanes" class="underline text-primary hover:text-primary/80">Boat rental in Blanes</a>, <a href="/en/boat-rental-lloret-de-mar" class="underline text-primary hover:text-primary/80">boat rental in Lloret de Mar</a>, the licensed extension <a href="/en/boat-rental-tossa-de-mar" class="underline text-primary hover:text-primary/80">to Tossa de Mar</a>, all the <a href="/en/boat-rental-costa-brava" class="underline text-primary hover:text-primary/80">routes along the Costa Brava</a> and <a href="/en/boat-rental-near-barcelona" class="underline text-primary hover:text-primary/80">boat rental near Barcelona</a>. Full pricing in <a href="/en/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">How much does it cost to rent a boat in Blanes</a>.',
  },

  editorialMoment: {
    copy: "Coves that only exist if you arrive by boat.",
    alt: "Aerial view of a hidden Costa Brava cove with turquoise water, a boat anchored next to a pine-covered cliff and two swimmers in the water",
  },

  emotionTags: {
    sunLovers: "For sun lovers",
    familyFavorite: "Family favourite",
    alwaysAvailable: "Always available",
    bestPrice: "Best price per person",
    premiumNoLicense: "Premium license-free",
    explorer: "The explorer",
    adrenaline: "Pure adrenaline",
    luxury: "The luxury experience",
    vip: "VIP: just enjoy",
  },
  bookingTrust: {
    customers: "5000+ customers",
    rating: "4.8 Google",
    confirmation: "Reply within 2 hours",
    securePayment: "Secure booking",
    insuranceIncluded: "Insurance included",
    replyTime: "We reply within 2h on WhatsApp",
  },
  returnVisitor: {
    welcomeBack: "Welcome back",
    stillThinking: "Still thinking about the {boat}?",
    continueBooking: "Continue where you left off",
    checkAvailability: "Check availability",
  },
  neuro: {
    mostPopular: "Most popular",
    bestValue: "Best value",
    perHour: "/hour",
  },
  valueStack: {
    title: "Included in the price:",
    fuelIncluded: "Fuel included",
    insurance: "Liability insurance with accident cover for occupants",
    safetyEquipment: "Complete safety equipment",
    briefing: "15-min training included",
    securePayment: "Secure booking",
    gpsAndSonar: "GPS and sonar included",
    professionalSkipper: "Professional skipper included",
  },
  liveInterest: {
    viewing: "{count} people viewing this boat right now",
  },
  adaptiveUrgency: {
    highDemandWeekend: "High demand this weekend",
    bookingsToday: "{count} bookings today",
    mostBookedWeek: "Most booked this week",
    onlyXSlots: "Only {count} slots left for {date}",
    limitedAvailability: "Limited availability",
  },
  trustEscalation: {
    familiesThisSeason: "100+ families this season",
    bookingsThisWeek: "{count}+ bookings this week",
    officialPort: "Official port of Blanes",
    googleRating: "4.8 on Google",
    fullInsurance: "Insurance included",
    yearsExperience: "5 years of experience",
  },
  sensoryHero: {
    morningLine: "Feel the Mediterranean breeze on your skin",
    afternoonLine: "Tomorrow, this could be your sunset",
    eveningLine: "Wake up tomorrow on the water",
    nightLine: "Tomorrow, the sea awaits you",
    seasonLow: "Quiet season, coves all to yourself",
    seasonMid: "The best part of summer starts now",
    seasonHigh: "Last spots available in August, don't wait",
    seasonOff: "The season opens in April",
  },
  pricingPage: {
    heroTitle: "Boat Rental Prices in Blanes",
    heroSubtitle:
      "Check and compare the prices of our licensed motorboats and the private excursion with a skipper. Low, mid and high season.",
    fuelBadge: "Fuel extra, by consumption",
    fleetCountSuffix: "boats available",
    portAccessible: "Port of Blanes: accessible from",
    seasonLabels: {
      BAJA: "Apr-Jun, Sep-Oct",
      MEDIA: "July",
      ALTA: "August",
    },
    seasonNames: {
      BAJA: "Low Season",
      MEDIA: "Mid Season",
      ALTA: "High Season",
    },
    seasonShort: {
      BAJA: "Low",
      MEDIA: "Mid",
      ALTA: "High",
    },
    licenseTypes: {
      none: "No license",
      navegacion: "Navigation License",
      pnb: "PNB required",
      per: "PER required",
      patron_yate: "Yacht Skipper",
      capitan_yate: "Yacht Captain",
      captained: "With skipper",
    },
    licenseFallback: "License required",
    table: {
      boat: "Boat",
      capacity: "Capacity",
      license: "License",
    },
    fuelIncludedTag: "Fuel incl.",
    fuelIncludedFull: "Fuel included",
    perHour: "/h",
    perHourLong: "/hour",
    from: "From",
    reserveButton: "Book",
    reserveSpecificButton: "Book {name}",
    peopleSuffix: "people",
    info: {
      whatIncludesTitle: "What's included in the price?",
      fuelIncludedItem: "<strong>Fuel extra</strong>, according to the actual consumption of the trip",
      insurance: "Liability insurance with accident cover for occupants",
      briefing: "15-minute briefing before departure",
      equipment: "Snorkeling and paddle surf equipment (subject to availability)",
      importantTitle: "Important information",
      minPerHour:
        "Prices shown are the <strong>minimum per hour</strong>. Depending on the duration selected, the hourly rate may vary.",
      deposit:
        "A <strong>deposit</strong> is required and will be refunded at the end of the rental if there are no incidents.",
      freeCancellation: "<strong>Free date change</strong> with at least 7 days' notice.",
      licenseRequired:
        "Licensed boats require a valid <strong>Licencia de Navegación or higher qualification</strong> (PNB/PER). The Spanish Licencia de Navegación covers our entire licensed fleet.",
    },
    faqTitle: "Frequently asked questions about pricing",
    faq: {
      q1: "How much does it cost to rent a license-free boat in Blanes?",
      a1Template:
        "From 1 October 2026 we no longer rent licence-free boats: Royal Decree 1188/2025 requires a nautical qualification to rent any motorboat. With the Licencia de Navegación (titulín, which takes 1 day with no exam) you rent our motorboats from {licBaja2h} € for 2 hours in low season; without a licence, the private excursion with a skipper starts from {excursionBaja2h} € for 2 hours.",
      q2: "Is fuel included in the price?",
      a2: "No. None of our boats include fuel: it is paid separately according to the actual consumption of the trip.",
      q3: "Is there a price difference between low and high season?",
      a3: "Yes. Low season (April-June and September-October) has the best prices. Mid season is July with intermediate prices, and high season is August with the highest rates. We recommend booking in low season for the best value for money.",
      q4: "How much does it cost to rent a boat with a license?",
      a4Template:
        "Licensed boats in Blanes cost from {licBaja2h} €/2h in low season. The Licencia de Navegación (LN) or a higher qualification is enough. These are more powerful boats with greater range to explore the Costa Brava.",
    },
    cta: {
      title: "Book your boat at the best price",
      subtitle: "Choose your boat, date and time. We confirm within 2 hours.",
      button: "Book now",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Boat Rental near Barcelona",
      description:
        "Just 70 minutes from Barcelona, Blanes Port offers the best boating experience on the Costa Brava. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
      badgeDistance: "70 min from Barcelona",
      badgeLicense: "With titulín or skipper",
      badgeWaters: "Crystal-clear waters",
    },
    whyBlanes: {
      title: "Why rent in Blanes instead of Barcelona",
      betterPricesTitle: "Better prices",
      betterPricesBody:
        "In Blanes the licensed boats come in packages from {licBaja2h} € for 2 hours and the private excursion with a skipper starts at {excursionBaja2h} €, with VAT, mooring and insurance included. The coves are minutes from the port, so you make the most of every hour.",
      crystalWatersTitle: "Crystal-clear waters",
      crystalWatersBody:
        "The Costa Brava offers transparent turquoise waters you won't find along Barcelona's coast. Hidden coves, rocky seabeds for snorkeling and spectacular natural landscapes.",
      lessTrafficTitle: "Less maritime traffic",
      lessTrafficBody:
        "Barcelona port has heavy traffic from ferries, cruise ships and commercial vessels. In Blanes you sail peacefully through clean, uncrowded waters.",
      realCostaBravaTitle: "The authentic Costa Brava",
      realCostaBravaBody:
        "From Blanes you can explore secret coves like Cala Sant Francesc, reach Lloret de Mar or even Tossa de Mar. It's the gateway to the real Costa Brava, with cliffs, pine trees and emerald waters.",
    },
    howToGet: {
      title: "How to get from Barcelona to Blanes",
      carTitle: "By car",
      carDuration: "<strong>70 minutes</strong> via AP-7",
      carBody:
        "Take the AP-7 motorway towards Girona/France. Exit 9 (Blanes). Free parking next to the port.",
      trainTitle: "By train",
      trainDuration: "<strong>90 minutes</strong> RENFE Rodalies",
      trainBody:
        "R1 line from Barcelona Sants or Passeig de Gràcia to Blanes. Trains every 30 minutes. Station 10 min from the port.",
      busTitle: "By bus",
      busDuration: "<strong>80 minutes</strong> from Estació del Nord",
      busBody:
        "Direct buses from Barcelona's Estació del Nord. Multiple daily departures during summer season.",
    },
    boats: {
      title: "Our boats",
      noLicenseTitle: "Excursion with skipper",
      noLicenseBody:
        "For up to 6 people with no qualification needed: our skipper drives and takes you to the best coves between Blanes and Tossa. Fuel is paid separately.",
      noLicenseBullet1: "Up to 6 people",
      noLicenseBullet2: "Trips of 2 to 4 hours",
      licensedTitle: "Boats with license",
      licensedBody:
        "3 powerful boats for up to 7 people. The Licencia de Navegación (LN) or a higher qualification is enough. Greater range and speed to explore the entire Costa Brava.",
      licensedBullet1: "Up to 7 people per boat",
      licensedBullet2: "Full day available",
      viewAllCta: "View all boats",
    },
    faqTitle: "Frequently asked questions",
    faqItems: [
      {
        question: "Can I rent a boat without a licence near Barcelona?",
        answer: "Not since 1 October 2026 (RD 1188/2025): you need a qualification to skipper a rental motorboat. In Blanes, 70 minutes from Barcelona on the AP-7, you have two options: rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper on our private excursion, which requires no qualification.",
      },
      {
        question: "How long does it take from Barcelona to Blanes?",
        answer: "By car on the AP-7 it takes about 70 minutes. By RENFE train (R1 Rodalies line) about 90 minutes from Barcelona Sants or Passeig de Gràcia. There are also direct buses from Estació del Nord.",
      },
      {
        question: "How much does it cost to rent a boat in Blanes if I come from Barcelona?",
        answer: "Licensed boats come in packages from {licBaja2h} € for 2 hours and the private excursion with a skipper starts at {excursionBaja2h} €, with VAT, mooring and insurance included; fuel is paid separately. And the Costa Brava coves are minutes from the port, with clearer water and less boat traffic than in Barcelona.",
      },
    ],
    cta: {
      title: "Escape from Barcelona and sail the Costa Brava",
      subtitle:
        "Just 70 minutes from Barcelona. With the titulín or with a skipper, crystal-clear waters and secret coves await.",
      reserveButton: "Book boat",
      viewPricesButton: "View prices",
    },
    blog: {
      title: "Blog articles",
      description:
        'Discover more about sailing the Costa Brava on our <a href="{blogPath}" class="text-primary hover:underline font-medium">boating blog</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Hello! I'm interested in booking the {boatName} (from {price}€). Could you help me with availability and prices? Thanks!",
    bookingWithBoat:
      "Hello! I'm interested in booking the {boatName}. Could you help me with availability and prices? Thanks!",
    bookingGeneric:
      "Hello! I'd like to make a reservation to rent a boat. Could you help me with availability and prices?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "{year} Season: Boat Rental in Costa Brava",
      description:
        "Rent boats in Blanes, Costa Brava: motorboats with the Licencia de Navegación or a private excursion with a skipper. Season from April to October.",
    },
    coves: {
      listName: "Coves reachable by boat from Blanes Port",
      listDescription:
        "Ordered list of the 8 main coves between Blanes and Fenals Beach, less than 25 minutes by boat from Blanes Port.",
      propTimeFromPort: "Navigation time from Port de Blanes",
      propDistance: "Nautical distance from Port de Blanes",
      propDistanceUnit: "nautical miles",
      propLicenseRequired: "Boating license required",
      propEndpoint: "Northernmost cove on the route",
      descriptions: {
        saPalomera:
          "Iconic rock at Port de Blanes, coastal landmark. First natural stop. Crystal-clear waters.",
        saForcanera:
          "Unspoiled rocky cove with gravel seabed. Rich marine biodiversity, ideal for snorkelling.",
        calaSantFrancescBlanes:
          "Cove with pine trees down to the sand and turquoise waters. Sheltered from north winds. Ideal for first-time snorkelling.",
        calaDeSAgulla: "Small semi-unspoiled cove, difficult land access. Transparent water.",
        calaTreumal:
          "Rocky cove with pine trees, crystal-clear waters. Peaceful anchorage. Accessible on foot via coastal path.",
        playaDeSantaCristina:
          "Quiet family-friendly beach with pine grove. Beach services in season. Sandy bottom.",
        calaSaBoadella:
          "Semi-unspoiled cove with naturist section. Rock and pines. Difficult on foot, boat is the best option.",
        playaDeFenals:
          "Urban beach south of Lloret de Mar, a few minutes by boat from Blanes.",
      },
    },
  },
  licenseTypes: {
    none: "No license required",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Basic Navigation Skipper (PNB)",
    per: "Recreational Boat Skipper (PER)",
    patron_yate: "Yacht Skipper",
    capitan_yate: "Yacht Captain",
  },
  boatFaq: {
    title: "Frequently asked questions about {name}",
    q1: "How much does it cost to rent the {name}?",
    a1Intro: "Packages in low season (April-June and September-October):",
    a1PackItem: "{hours}h from €{price}",
    a1Empty: "Check current prices when making your booking via WhatsApp.",
    q2: "How many people does the {name} hold?",
    a2: "The {name} has capacity for {capacity} people. Ideal for {audience}.",
    audienceSmall: "couples and small families",
    audienceMedium: "families and groups of friends",
    audienceLarge: "large groups and celebrations",
    q3: "Do I need a licence for the {name}?",
    a3None:
      "No, the {name} does not require a boating licence. You only need to be over 18 years old. Before setting off you'll receive a 15-minute briefing on how to operate the boat.",
    a3Captained:
      "You don't need a licence or any experience: the {name} always sails with our professional captain. You just step aboard and enjoy the trip.",
    a3Licensed:
      "Yes, the {name} requires {license}. You must present your valid licence before setting off.",
    a3Fallback: "a valid boating licence",
    q4: "What does the {name} rental include?",
    a4Base: "The rental includes: {items}.",
    a4Empty: "The rental includes the boat's basic services.",
    a4FuelIncluded: "Fuel is included.",
    a4FuelNotIncluded: "Fuel is not included (paid separately based on consumption).",
    qFuel: "Can fuel be included in the {name} rental?",
    aFuel:
      "Yes, but only if it is agreed before finalising the rental: since our skipper sails a preset route, we can fix the fuel consumption in advance and offer you a price with fuel included. In that case the rental price is higher than the standard packs. Without a prior agreement, fuel is paid separately based on consumption.",
    q5: "What is the cancellation policy?",
    a5: "Free date change up to 7 days before departure (subject to availability). If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund (excluding the price of the guarantee itself) if the day before AEMET forecasts a coastal warning or wind of 15 knots or more for your slot, even if the trip could go ahead. Outside those cases, confirmed bookings with a deposit are not refunded in cash.",
  },
  activitySunset: {
    faqItems: [
      {
        question: "What time should I leave for a sunset boat trip?",
        answer:
          "We recommend leaving 2 hours before sunset. That gives you time to cruise along the coast, find a lovely cove and get settled before golden hour. In summer (June-July), head out around 7:00-7:30 PM. In spring and autumn, around 5:30-6:30 PM. Our team at the port will let you know the exact sunset time on the day of your trip.",
      },
      {
        question: "Do I need a boat licence for a sunset trip?",
        answer:
          "Yes: from 1 October 2026 you need at least the Licencia de Navegación (titulín) to take the helm, which takes 1 day with no exam; with it you can skipper any of our motorboats. If nobody in the group holds a licence, go out with a skipper on the private excursion: a professional handles the boat and all you do is watch the sunset.",
      },
      {
        question: "Is it safe to be on the boat at sunset and return in low light?",
        answer:
          "Yes. All our boats are equipped with navigation lights for use after dark. Blanes port is well lit and easy to enter at dusk. We recommend returning no later than 30 minutes after sunset, when there's still plenty of light. Our team will brief you on the return route.",
      },
      {
        question: "How much does a sunset boat trip cost?",
        answer:
          "The price is per boat, not per person: a 2-hour trip on one of our licensed motorboats or on the private excursion with a skipper is shared among the whole group. On the prices page you'll find each boat's rate by season. Fuel is paid separately according to consumption.",
      },
    ],
    sunsetTimes: [
      {
        month: "April",
        time: "20:15 - 20:30",
        suggestion: "Set off at 18:30 to enjoy the full golden hour.",
      },
      {
        month: "May",
        time: "20:45 - 21:00",
        suggestion: "Set off at 19:00 and catch the entire sunset over the sea.",
      },
      {
        month: "June",
        time: "21:15 - 21:30",
        suggestion: "Set off at 19:30, these are the longest sunsets of the year.",
      },
      {
        month: "July",
        time: "21:15 - 21:30",
        suggestion: "Set off at 19:30 to make the most of the warm summer evenings.",
      },
      {
        month: "August",
        time: "20:45 - 21:00",
        suggestion: "Set off at 19:00; the days are already starting to get shorter.",
      },
      {
        month: "September",
        time: "20:00 - 20:15",
        suggestion: "Set off at 18:15 for the warm light of early autumn.",
      },
      {
        month: "October",
        time: "19:00 - 19:15",
        suggestion: "Set off at 17:15 for the first autumn sunsets.",
      },
    ],
    viewpoints: [
      {
        name: "Cala Sant Francesc Viewpoint",
        description:
          "Anchor off Cala Sant Francesc and watch the sun disappear behind the hills of Blanes. The cliffs catch the golden light spectacularly and the water shifts from amber to pink.",
        distance: "20 minutes from the harbour",
      },
      {
        name: "Open sea off Sa Palomera",
        description:
          "Position your boat facing Blanes' iconic Sa Palomera rock. As the sun sets behind the town, the rock creates a dramatic silhouette against the orange sky.",
        distance: "10 minutes from the harbour",
      },
      {
        name: "Stretch between Blanes and Lloret",
        description:
          "The coastline between Blanes and Lloret de Mar offers unobstructed westward views. No buildings, no crowds, just you, the sea and an incredible sunset.",
        distance: "25 minutes from the harbour",
      },
    ],
    romanticIdeas: [
      {
        title: "Bring a picnic",
        description:
          "Pack cheese, cured meats, olives, bread and a bottle of cava or wine. Enjoy your spread floating in a cove as the sky changes colour.",
      },
      {
        title: "Music on board",
        description:
          "Bring a small Bluetooth speaker with a curated playlist. Soft jazz, acoustic guitar or chilled electronic music pair perfectly with golden hour.",
      },
      {
        title: "Capture the moment",
        description:
          "Golden hour light (30-60 minutes before sunset) is the most flattering for photos. Use your phone's portrait mode for stunning results.",
      },
      {
        title: "Swim at golden hour",
        description:
          "Take a dip just before sunset. The water is warmest in the late afternoon and swimming in golden light is an unforgettable experience.",
      },
    ],
    heroTitle: "Sunset Boat Trip from Blanes",
    heroDescription:
      "Watch the sunset over the Costa Brava from the deck of your own boat. Leave Blanes harbour, sail between hidden coves and enjoy the most magical light of the day over the Mediterranean. With the titulín on one of our motorboats or with a skipper on the private excursion.",
    badgeGoldenHour: "Golden hour views",
    badgeDuration: "2 hours recommended",
    badgeCouples: "Perfect for couples",
    whyTitle: "Why a sunset boat trip from Blanes",
    whyGoldenHourTitle: "The Mediterranean golden hour",
    whyGoldenHourDesc:
      "There is something extraordinary about watching the sunset from the sea. The light turns golden, then amber, then pink. The Costa Brava cliffs glow as if ablaze. The water becomes a mirror reflecting every colour of the sky. It is the kind of experience that makes a holiday truly unforgettable.",
    whyPrivateTitle: "Your own private experience",
    whyPrivateDesc:
      "Unlike group sunset cruises, the boat is yours alone. You choose where to anchor, how long to stay and what to bring on board. No guide rushing you along, no other tourists. Just you and the Mediterranean at its most beautiful.",
    whyAffordableTitle: "With the titulín or a skipper",
    whyAffordableDesc:
      "With the Licencia de Navegación, which takes 1 day with no exam, you can skipper any of our motorboats, for up to 7 people. The price is per boat, not per person, so shared among the group it works out well. If you'd rather not take the helm, the private excursion with a skipper takes you to the best views.",
    whyTemperatureTitle: "Perfect evening temperature",
    whyTemperatureDesc:
      "By late afternoon, the heat of the day has eased. The sea breeze keeps you comfortable. The water is at its warmest after absorbing sun all day. It is the ideal time to be on the water, whether swimming, floating or simply watching the sky change colour.",
    viewpointsTitle: "The best sunset views from the sea",
    sunsetTimesTitle: "Sunset times and suggested departure times",
    sunsetTimesTableMonth: "Month",
    sunsetTimesTableTime: "Sunset time",
    sunsetTimesTableDeparture: "Recommended departure",
    sunsetTimesNote:
      "Times are approximate and vary by a few minutes each week. Our team at the port will confirm the exact sunset time and recommend the best departure time on the day.",
    romanticIdeasTitle: "Ideas to make it special",
    whatToBringTitle: "What to bring on your sunset trip",
    whatToBringEssentials: "Essential",
    whatToBringEssentialItems: [
      "A light jacket or hoodie (it cools down after sunset)",
      "Sunglasses (the low sun can be dazzling)",
      "Phone or camera for photos",
      "Swimwear if you want to swim at golden hour",
    ],
    whatToBringNice: "Recommended",
    whatToBringNiceItems: [
      "Picnic or snacks: cheese, cured meats, olives",
      "Wine, cava or drinks in a cool bag",
      "Bluetooth speaker for music",
      "Towels if you plan to swim",
    ],
    exploreMore: "Explore more experiences",
    linkNoLicense: "Licensed boats",
    linkSnorkel: "Snorkelling trip",
    linkPrices: "Prices and rates",
    linkBlanes: "Blanes harbour info",
    linkRoutes: "Sea routes",
    faqTitle: "Frequently asked questions",
    ctaTitle: "Book your sunset boat trip from Blanes",
    ctaDescription:
      "The most magical way to end a day on the Costa Brava. Departures from the Port of Blanes, April to October, with the titulín or with a skipper.",
    ctaWhatsApp: "Book via WhatsApp",
    ctaViewBoats: "View available boats",
    breadcrumbHome: "Home",
    breadcrumbSunset: "Sunset boat trip",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Can I rent snorkeling equipment with the boat?",
        answer:
          "Yes. We offer snorkel kits (mask, snorkel and fins) for 7.50 € per person. Equipment is collected when boarding and returned at the end of the rental. You can also bring your own equipment at no extra cost.",
      },
      {
        question: "What's the best time for snorkeling in Blanes?",
        answer:
          "From June to September the water temperature ranges between 22 and 26 degrees, ideal for snorkeling without a wetsuit. The best visibility is in June and September, when it's less crowded and the water is calmer. In July and August the water is warmer but there may be more waves on windy days.",
      },
      {
        question: "Is it safe to snorkel from the boat without experience?",
        answer:
          "Absolutely. Before heading out we give you a 15-minute safety briefing where we explain how to anchor the boat correctly. All boats carry life jackets. We recommend snorkeling in sheltered coves like Cala Sant Francesc for beginners.",
      },
      {
        question: "How many coves can I visit on a snorkeling trip?",
        answer:
          "In 2 hours you can visit 1-2 coves with enough time for snorkeling. In 4 hours you can do a full route of 3-4 coves. We recommend a minimum of 3 hours to enjoy the snorkeling and boating without rushing.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 minutes from the port",
        depth: "2-8 metres",
        highlights:
          "Posidonia oceanica, white seabream, saddled seabream, starfish. Mixed sandy and rocky bottom with excellent visibility.",
        ideal:
          "Ideal for beginners and families thanks to its crystal-clear water and mild currents.",
      },
      {
        name: "Cala Bona",
        distance: "15 minutes from the port",
        depth: "3-10 metres",
        highlights:
          "Rock formations, juvenile groupers, octopuses, nudibranchs. Submerged walls teeming with marine life.",
        ideal:
          "Perfect for intermediate snorkelling. Anchor the boat and explore the rocky coastline.",
      },
      {
        name: "Cala Treumal",
        distance: "25 minutes from the port",
        depth: "2-6 metres",
        highlights:
          "Posidonia meadows, seahorses (protected species), shoals of damselfish and wrasse.",
        ideal: "The quietest cove for relaxed snorkelling. Turquoise water and very few visitors.",
      },
    ],
    recommendedBoats: [
      {
        name: "Private excursion with a skipper (up to 6 people)",
        duration: "2-4 hours recommended",
        price: "Skipper included",
        description:
          "Our skipper takes you to the coves with the best visibility of the day and anchors so you can jump straight into the water. Nobody in the group needs a nautical licence.",
      },
      {
        name: "Licence boats (6-7 people)",
        duration: "4-6 hours recommended",
        price: "From 90 €/hour",
        description:
          "Greater range to visit multiple coves in one trip. Ideal for groups wanting to combine snorkelling with sailing to Lloret or Tossa.",
      },
    ],
    depthLabel: "Depth:",
    heroTitle: "Boat Snorkelling Trip from Blanes",
    heroDescription:
      "Discover the Costa Brava seabed from our boats at the Port of Blanes. Sail to the best coves, drop anchor and dive into crystal-clear waters with visibility of up to 15 metres. Snorkelling gear available for € 7.50/person.",
    badgeSpots: "3 snorkelling coves",
    badgeVisibility: "Visibility 10-15m",
    badgeDuration: "2-4 hours recommended",
    whyTitle: "Why go snorkelling from a boat",
    whyAccessTitle: "Access to unreachable coves",
    whyAccessDesc:
      "The best snorkelling coves on the Costa Brava have no road access or require long hikes. From the boat you arrive directly, anchor a few metres from the shore and jump into the water. No crowds, no walking with your gear under the sun.",
    whyBaseTitle: "Your own floating base",
    whyBaseDesc:
      "The boat is your reference point in the water. You can leave towels, food and drinks on board. Rest between dives, dry off in the sun on deck and, whenever you want, switch coves in minutes.",
    whyMultiTitle: "Multiple spots in one trip",
    whyMultiDesc:
      "On a 3-4 hour outing you can visit 2-3 different coves. Each one has a distinct ecosystem: posidonia meadows, rocky bottoms, vertical walls. It's like doing three snorkelling trips in one.",
    whyNoExpTitle: "With the titulín or a skipper",
    whyNoExpDesc:
      "With the titulín, which takes 1 day with no exam, you skipper one of our motorboats, and before you set off we explain the boat in 15 minutes. If nobody in the group holds a licence, the skippered excursion takes you to the coves. Snorkelling is the most accessible water activity: all you need is a mask, snorkel and the desire to explore.",
    spotsTitle: "Best snorkelling coves near Blanes",
    equipmentTitle: "Snorkelling gear included and available",
    includedTitle: "Included with every boat",
    includedItems: [
      "Life jackets for all passengers",
      "Bathing ladder to get in and out of the water",
      "Awning / bimini for shade on deck",
      "Anchor for mooring in the coves",
    ],
    rentalTitle: "Extra rental: € 7.50/person",
    rentalItems: [
      "Quality snorkelling mask",
      "Snorkel with anti-flood valve",
      "Adjustable fins (various sizes available)",
      "You can also bring your own gear",
    ],
    boatsTitle: "Recommended boats for snorkelling",
    routeTitle: "Recommended snorkelling route (3 hours)",
    routeSteps: [
      {
        title: "Port of Blanes - Departure",
        desc: "15-minute briefing, snorkelling gear pick-up. Departure northwards along the coast.",
      },
      {
        title: "Cala Bona - First stop (45 min)",
        desc: "Anchor and snorkel among rock formations. Look for octopus in the crevices and watch the shoals of damselfish.",
      },
      {
        title: "Cala Sant Francesc - Second stop (45 min)",
        desc: "The crown jewel. Posidonia meadow with sea bream, saddled bream and starfish. Crystal-clear water and white sandy bottom.",
      },
      {
        title: "Return to the Port of Blanes",
        desc: "Sail back enjoying the coastal views. Return of the snorkelling gear at the port.",
      },
    ],
    exploreTitle: "Explore more activities and services",
    linkNoLicense: "Private excursion with a skipper",
    linkLicensed: "Licensed boats",
    linkFamilies: "Boats for families",
    linkPrices: "Prices and rates",
    linkRoutes: "Sea routes",
    ctaTitle: "Book your snorkelling trip from Blanes",
    ctaDescription:
      "Choose your boat, add the snorkelling gear and discover the Costa Brava seabed. Departures from the Port of Blanes from April to October.",
    ctaWhatsApp: "Book via WhatsApp",
    ctaViewBoats: "View available boats",
    faqTitle: "Frequently asked questions about boat snorkelling",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "From what age can children board the boat?",
        answer:
          "There is no minimum age. Babies and children of any age are welcome. All minors must wear approved life jackets during navigation. For babies we recommend short trips of 1-2 hours and choosing days with calm seas.",
      },
      {
        question: "Do I need a boating license to rent a family boat?",
        answer:
          "Yes: from 1 October 2026 the law requires at least the Licencia de Navegación (titulín), which takes 1 day with no exam, to rent any motorboat. If nobody in the family holds a licence, the private excursion with a skipper is the option: a professional handles the boat.",
      },
      {
        question: "What does the rental price include?",
        answer:
          "The price includes insurance, life jackets for everyone (including children's) and an explanation of the boat before departure. Fuel is paid separately according to consumption, and snorkelling equipment is extra (7.50 €/person).",
      },
      {
        question: "What should we bring for a boat trip with children?",
        answer:
          "We recommend bringing: high protection sunscreen (waterproof), caps or hats, plenty of water, snacks or picnic, towels, swimwear and a change of dry clothes. Optional: waterproof camera, beach toys and your own snorkeling equipment.",
      },
    ],
    safetyFeatures: [
      {
        title: "Children's life jackets",
        description:
          "All boats carry approved life jackets for children of all ages and sizes. Minors are required to wear them while sailing.",
      },
      {
        title: "Complete safety briefing",
        description:
          "Before departure, we spend 15 minutes teaching you how to operate the boat, safe navigation areas, and basic rules. We answer all questions before you set off.",
      },
      {
        title: "Stable, spacious boats",
        description:
          "Our motorboats have fibreglass hulls and are stable and spacious, with 6 or 7 seats. If you'd rather not take the helm, on the private excursion our skipper does it.",
      },
      {
        title: "Protected navigation area",
        description:
          "The coast between Blanes and Lloret offers coves sheltered from the waves. We recommend calm coves where children can swim safely.",
      },
    ],
    familyRoutes: [
      {
        name: "Short family route (2 hours)",
        stops: ["Port of Blanes", "Cala Sant Francesc", "Return"],
        description:
          "Ideal for families with young children. Short sail to a sheltered cove with shallow, crystal-clear water. Time for swimming, easy snorkelling, and a picnic on board.",
        price: "2 h, with the titulín or a skipper",
        tip: "Perfect for a first boating experience with children. The cove has a sandy area and calm water.",
      },
      {
        name: "Full family route (4 hours)",
        stops: ["Port of Blanes", "Cala Bona", "Cala Sant Francesc", "Fenals Beach", "Return"],
        description:
          "The complete experience for families. Three stops with enough time to explore each cove. Combines swimming, snorkelling, picnicking, and spectacular coastal views.",
        price: "4 h, with the titulín or a skipper",
        tip: "Recommended for children aged 4 and up. Bring food, water, sun cream, and hats.",
      },
    ],
    heroTitle: "Family Boat Rental on the Costa Brava",
    heroDescription:
      "A safe and fun adventure for the whole family. Licensed motorboats from the Port of Blanes, which you skipper with the titulín, or a private excursion with a skipper, with children's life jackets and sheltered coves perfect for kids.",
    badgeNoLicense: "Titulín or skipper",
    badgeKidsVests: "Children's life jackets included",
    badgeFuel: "Calm coves for kids",
    whyTitle: "Why it's perfect for families",
    whyMemoriesTitle: "An experience they'll always remember",
    whyMemoriesDesc:
      "Renting a boat as a family is much more than a trip on the sea. It's discovering hidden coves together, watching fish through the water, picnicking while floating in turquoise water and creating memories that children will talk about for years. On the Costa Brava, the coastline between Blanes and Lloret offers the perfect setting.",
    whyNoStressTitle: "No stress, no hassle",
    whyNoStressDesc:
      "With the titulín, which takes 1 day with no exam, you take the helm, and before you set off we explain the boat in 15 minutes. If you'd rather switch off completely, on the private excursion our skipper takes it. All you need to bring is the desire to have a great time.",
    whyCalmCovesTitle: "Calm coves for children",
    whyCalmCovesDesc:
      "We recommend sheltered coves with shallow, wave-free water. Cala Sant Francesc has a sandy bottom ideal for children to swim safely. Cala Bona offers crystal-clear water perfect for first snorkelling experiences.",
    whyFlexTitle: "Total flexibility",
    whyFlexDesc:
      "You set the pace. If the children want to stay longer in a cove, no problem. If someone gets tired, we head back. No fixed schedules, no mandatory routes. It's your boat, your plan, your day at sea.",
    safetyTitle: "Safety for the whole family",
    routesTitle: "Recommended family itineraries",
    stopsLabel: "Stops:",
    tipLabel: "Tip:",
    whatToBringTitle: "What to bring for a day at sea with children",
    essentialTitle: "Essential",
    essentialItems: [
      "SPF 50+ waterproof sunscreen",
      "Plenty of water (at least 1L per person)",
      "Caps or hats for sun protection",
      "Towels",
    ],
    recommendedTitle: "Recommended",
    recommendedItems: [
      "Snacks or packed picnic",
      "UV shirts for children",
      "Sunglasses with a retainer strap",
      "Dry clothes for the return",
    ],
    optionalTitle: "Optional",
    optionalItems: [
      "Waterproof camera or phone case",
      "Your own snorkelling equipment",
      "Small cool box with ice",
      "Inflatable beach toys",
    ],
    exploreTitle: "Discover more about our services",
    linkNoLicense: "Licensed boats",
    linkSnorkel: "Snorkelling trip",
    linkPrices: "Prices and rates",
    linkBlanes: "Port of Blanes",
    linkRoutes: "Sea routes",
    ctaTitle: "Book a boat for the whole family",
    ctaDescription:
      "Stable, spacious boats, with the titulín or with a skipper. The perfect plan for a family day on the Costa Brava. Departures from the Port of Blanes, April to October.",
    ctaWhatsApp: "Book via WhatsApp",
    ctaViewBoats: "View licensed boats",
    faqTitle: "Frequently asked questions about family boats",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Do the boats include fishing equipment?",
        answer:
          "No. You must bring your own fishing equipment (rods, reels, lures, bait). Our boats provide the navigation platform, but do not include fishing gear. In Blanes there are chandleries near the port where you can buy fresh bait and basic equipment.",
      },
      {
        question: "Do I need a fishing licence to fish from the boat?",
        answer:
          "Yes. For recreational sea fishing you need the maritime recreational fishing licence from the Generalitat de Catalunya. You can obtain it online at gencat.cat for approximately 14 € (valid for 2 years). It is different from the boating licence: the fishing licence is for fishing, the boating licence is for operating the boat.",
      },
      {
        question: "What boat do I need for sea fishing?",
        answer:
          "For fishing we use our licensed boats, which you skipper with the Licencia de Navegación (titulín) or a higher qualification. They suit bottom fishing in nearby coves (sea bass, sea bream) and, within what your qualification allows, heading into more open water (amberjack, trolling). Contact us on WhatsApp and we'll advise you based on your experience.",
      },
      {
        question: "What are the fishing regulations on the Costa Brava?",
        answer:
          "Recreational fishing in Catalonia has catch limits: maximum 5 kg per person per day (except if a single fish exceeds that weight). There are minimum sizes by species (sea bass 36 cm, sea bream 20 cm). Fishing is prohibited in marine reserves and bathing areas. Some techniques such as spearfishing require a specific licence.",
      },
    ],
    fishSpecies: [
      {
        name: "Sea Bass (Dicentrarchus labrax)",
        season: "Year-round, best in autumn and winter",
        where: "Rocky areas near the coast, river mouths",
        technique: "Spinning with lures, trolling",
      },
      {
        name: "Gilt-Head Bream (Sparus aurata)",
        season: "Spring and summer",
        where: "Sandy bottoms and seagrass beds, near the coast",
        technique: "Bottom fishing with natural bait (worm, shrimp)",
      },
      {
        name: "Greater Amberjack (Seriola dumerili)",
        season: "June to October",
        where: "Open waters, 2-5 miles from the coast",
        technique: "Jigging, trolling with large lures",
      },
      {
        name: "Common Dentex (Dentex dentex)",
        season: "Spring and autumn",
        where: "Rocky bottoms between 20-60 m depth",
        technique: "Bottom fishing, light jigging",
      },
      {
        name: "Squid (Loligo vulgaris)",
        season: "Autumn and winter (September-February)",
        where: "Sandy bottoms, near seagrass meadows",
        technique: "Squid jig fishing",
      },
    ],
    recommendedBoats: [
      {
        type: "Licensed boats",
        capacity: "6-7 people",
        autonomy: "Greater range and autonomy",
        price: "From 90 €/hour (fuel not included)",
        advantages: [
          "Access to more distant fishing areas (5+ miles)",
          "More power for trolling and jigging",
          "Ample space for fishing gear",
          "Able to go out in rougher seas",
        ],
        recommendation: "Recommended for experienced anglers wanting to fish in open waters.",
      },
    ],
    fishingSpots: [
      {
        name: "Sa Palomera Rocks",
        distance: "10 minutes from the port",
        target: "Sea bass, white seabream, picarel",
        description:
          "The rocky formations off Sa Palomera are a classic for coastal spinning. Depths of 5-15 meters with plenty of marine life.",
      },
      {
        name: "Cala Bona - Cala Sant Francesc Area",
        distance: "15-20 minutes from the port",
        target: "Gilt-head bream, dentex, octopus",
        description:
          "Mixed rock and sand bottoms between 10-25 meters. Excellent for bottom fishing with natural bait.",
      },
      {
        name: "Open Waters off Blanes",
        distance: "30-45 minutes from the port",
        target: "Greater amberjack, bonito, mahi-mahi",
        description:
          "3-5 miles from the coast, depths of 40-80 meters. Only accessible with licensed boats. Jigging and trolling.",
      },
    ],
    heroTitle: "Sea Fishing from Blanes - Costa Brava",
    heroDescription:
      "Hire a boat at the Port of Blanes and head out fishing in the waters of the Costa Brava. Sea bass, gilt-head bream, greater amberjack and more. Licensed boats that you skipper with the titulín or a higher qualification. Bring your gear and we'll provide the boat.",
    badgeSpecies: "5+ target species",
    badgeLicense: "With the titulín or higher",
    badgeDuration: "4-6 hours recommended",
    whyTitle: "Why fish from Blanes",
    whyLocationTitle: "Strategic location",
    whyLocationDesc:
      "Blanes sits at the point where the coastline changes character: sandy Maresme beaches to the south, the rocky Costa Brava to the north. This transition creates an exceptional diversity of marine habitats for fishing: sandy bottoms, seagrass meadows, rocky formations and open waters, all reachable within 30 minutes of leaving port.",
    whyPortTitle: "Comfortable, well-equipped port",
    whyPortDesc:
      "The Port of Blanes has free parking, a marine fuel station and shops where you can buy fresh bait. Leave the harbour and within 10 minutes you're in productive fishing grounds. On your return, you can clean your catch and eat at the port restaurants.",
    whyVarietyTitle: "Species variety",
    whyVarietyDesc:
      "The waters off Blanes are home to a wide diversity of species. Close to shore you'll find sea bass, gilt-head bream, white seabream and picarel. A little further out in open water, greater amberjack, bonito and dentex. In autumn and winter, squid jigging is excellent.",
    whySeasonTitle: "Extended season",
    whySeasonDesc:
      "Although the boat rental season runs from April to October, each month brings its own fishing opportunities. Spring for gilt-head bream, summer for greater amberjack, autumn for squid and dentex. There is always something to catch in Blanes.",
    speciesTitle: "Species you can catch in Blanes",
    seasonLabel: "Season:",
    whereLabel: "Where:",
    techniqueLabel: "Technique:",
    boatsTitle: "Recommended boats for fishing",
    spotsTitle: "Fishing spots from Blanes",
    targetLabel: "Target:",
    regulationsTitle: "Fishing regulations and rules",
    licenseTitle: "Fishing licence required",
    licenseDesc:
      "To fish at sea from a boat you need the maritime recreational fishing licence from the Generalitat de Catalunya. You can obtain it online at gencat.cat for approximately €14, valid for 2 years.",
    catchLimitsTitle: "Catch limits",
    catchLimitsItems: [
      "Maximum 5 kg per person per day",
      "If a single fish exceeds 5 kg, it counts as your quota",
      "Maximum 2 rods per person",
    ],
    minSizesTitle: "Main minimum sizes",
    minSizesItems: [
      "Sea bass: 36 cm",
      "Gilt-head bream: 20 cm",
      "Dentex: 35 cm",
      "Greater amberjack: 40 cm",
    ],
    prohibitedTitle: "Prohibited areas",
    prohibitedDesc:
      "Fishing is prohibited in marked bathing areas, marine reserves and inside harbours. Always respect marker buoys and protected zones.",
    equipmentTitle: "Fishing gear: bring your own",
    whatToBringTitle: "What to bring",
    whatToBringItems: [
      "Rods and reels (spinning, jigging or bottom fishing)",
      "Lures, weights and hooks",
      "Fresh bait (available at port shops)",
      "Cool box with ice for your catch",
      "Fishing pliers and a knife",
    ],
    whereBaitTitle: "Where to buy bait in Blanes",
    whereBaitDesc:
      "Near the Port of Blanes there are several chandleries where you can buy fresh bait (American worm, Korean worm, shrimp) and basic fishing gear. We recommend buying bait on the day of your trip for maximum freshness.",
    recommendationsTitle: "Recommendations",
    recommendationsDesc:
      "Bring sunscreen, plenty of water, a cap and polarised sunglasses (they help spot fish in the water). A long-sleeved shirt protects you from the sun during fishing hours. Don't forget your fishing licence, printed or on your phone.",
    exploreTitle: "Explore more activities and services",
    linkLicensed: "Licensed boats",
    linkNoLicense: "What the titulín is",
    linkSnorkel: "Snorkelling trip",
    linkPrices: "Prices and rates",
    linkBlanes: "Port of Blanes",
    ctaTitle: "Book your fishing boat in Blanes",
    ctaDescription:
      "Bring your gear, we'll provide the boat. Sea bass, gilt-head bream, greater amberjack and more await you in the waters of the Costa Brava. Departures from the Port of Blanes.",
    ctaWhatsApp: "Book via WhatsApp",
    ctaViewBoats: "View licensed boats",
    faqTitle: "Frequently asked questions about boat fishing",
  },
  faqPage: {
    schemaName: "FAQ - Boat Rentals in Blanes",
    schemaDescription:
      "Get answers to all your questions about boat rentals in Blanes, Costa Brava",
    whatsappGenericMessage: "Hello, I have a question about boat rentals. Could you help me?",
    contactTitle: "More Questions?",
    contactDesc:
      "If you haven't found the answer you were looking for, we're here to help. Our team responds quickly and will be happy to answer any questions.",
    contactWhatsApp: "Ask via WhatsApp",
    contactBooking: "Book Directly",
    searchPlaceholder: "Search: deposit, pets…",
    searchCount: "{n} answers",
    searchCountOne: "1 answer",
    searchEmpty: "We couldn't find “{q}”. Ask us and we'll reply on WhatsApp.",
    searchClear: "Clear search",
    categories: {
      all: "All",
      reservas: "Bookings & Pricing",
      comparativas: "Comparisons & Recommendations",
      licencias: "Licenses & Requirements",
      incluye: "What's Included",
      navegacion: "Navigation & Safety",
      practica: "Practical Information",
      temporada: "Season",
    },
    items: {
      precios: {
        question: "What are the rental prices?",
        answer:
          "Our prices vary depending on the boat and duration. Licensed boats from {licBaja2h}€, fuel not included (2h, 4h, 8h). Private excursion with a skipper from {excursionBaja2h}€ for 2 hours.",
      },
      reserva: {
        question: "How can I make a booking?",
        answer:
          "Making a booking is very easy: 1) Select your favorite boat, 2) Choose date, time and duration, 3) Complete your details and extras, 4) Send your request, 5) We confirm availability via WhatsApp and payment is handled directly with us (no online payments).",
      },
      pago: {
        question: "What payment methods do you accept?",
        answer:
          "We accept credit/debit card (Visa, Mastercard), bank transfer, cash (only at the port, before departure) and Bizum (for Spanish customers). A deposit of 50€ is required to confirm the booking.",
      },
      cancelacion: {
        question: "What is the cancellation policy?",
        answer:
          "Free date change up to 7 days before departure (subject to availability). If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund (excluding the price of the guarantee itself) if the day before AEMET forecasts a coastal warning or wind of 15 knots or more for your slot, even if the trip could go ahead. Outside those cases, confirmed bookings with a deposit are not refunded in cash.",
      },
      sinLicencia: {
        question: "Can I rent a boat without a boating licence?",
        answer:
          "From 1 October 2026, no: Royal Decree 1188/2025 requires a nautical qualification to rent any motorboat, and we have withdrawn our licence-free boats. The Licencia de Navegación (titulín), which takes 1 day with no exam, is enough. Without a licence, you can go out with a skipper on the private excursion.",
      },
      normativa2026: {
        question: "Is it true that licence-free boat rental ends in 2026?",
        answer:
          "Yes, the law has changed: Royal Decree 1188/2025 requires a nautical qualification to rent any motor boat from 1 October 2026, and from that date we no longer rent licence-free boats. The Licencia de Navegación (titulín), which takes 1 day with no exam, is enough, as is any higher or equivalent foreign qualification. The skippered excursion is not affected: a professional skipper drives the boat there.",
      },
      titulin: {
        question: "What is the titulín and how do I get it?",
        answer:
          "The titulín is the Licencia de Navegación: Spain's fastest boat licence. You get it in one day with 2 hours of theory and 4 hours of practice at an authorised nautical school, with no exam, and it never expires. It allows boats of up to 6 metres, in daytime and up to 2 miles from shelter: in our fleet it covers the Mingolla Brava 19, the Trimarchi 57S and the Pacific Craft 625. Any authorised nautical school can issue it. Our own school, Escola Nàutica Blanes (escolanauticablanes.com), will open in Blanes harbour: it is not authorised yet, so for now it only has a waiting list.",
      },
      licenciasAceptadas: {
        question: "What licenses do you accept for larger boats?",
        answer:
          "For licensed boats the Licencia de Navegación (LN) is enough, the entry-level Spanish qualification: it covers our entire fleet. We also accept the PNB (Patrón de Navegación Básica), the PER (Patrón de Embarcaciones de Recreo), Yacht Captain, equivalent European licences and approved international licences such as the ICC. You must present the original licence on the day of the rental.",
      },
      edadMinima: {
        question: "What is the minimum age to rent?",
        answer:
          "The captain must be at least 18 years old. Passengers have no age limit (with a responsible adult). Children under 12 must wear a life jacket. The captain must present a valid ID or passport.",
      },
      experiencia: {
        question: "Do I need previous boating experience?",
        answer:
          "No previous experience necessary. We provide a complete explanation of how it works, a map of the authorized area, safety tips, direct contact for emergencies and easy-to-handle boats.",
      },
      queIncluye: {
        question: "What's included in the price?",
        answer:
          "Included: equipped boat, life jackets, safety kit, anchor and rope, bathing ladder, instructions and map, basic insurance and telephone support. Fuel is paid separately according to consumption.",
      },
      combustible: {
        question: "Do I have to pay for fuel?",
        answer:
          "None of our boats include fuel. Licensed boats are delivered with a full tank and at the end of the rental our team accompanies you to the fuel station to refill it. On the private excursion with a skipper, fuel is paid separately unless a fixed price is agreed before booking.",
      },
      extras: {
        question: "What extras can I add?",
        answer:
          "Available extras: Paddle Board (+30€), Snorkel mask (+5€), GoPro waterproof camera (+30€) and Professional captain (+100€).",
      },
      queLlevar: {
        question: "What should I bring?",
        answer:
          "Essential: ID or passport, boat license (if applicable), sunscreen, cap/hat and towels. Recommended: food and drinks, sunglasses, non-slip footwear, change of clothes and camera/phone in waterproof bag.",
      },
      porDondeNavegar: {
        question: "Where can I navigate?",
        answer:
          "Authorised area: north to Sant Feliu de Guíxols; south, no limit. With the Licencia de Navegación you sail up to 2 miles from the coast. Recommended coves: Cala Brava, Cala Sant Francesc, Lloret Beach.",
      },
      seguridad: {
        question: "What safety measures do you have?",
        answer:
          "Approved life jackets for everyone, regulation safety kit, GPS and plotter on large boats, complete maritime signaling, 24h emergency contact and daily boat inspections.",
      },
      malTiempo: {
        question: "What happens if the weather is bad?",
        answer:
          "If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. We call it off on objective criteria: an official AEMET coastal warning for the area during your rental slot, sustained wind or gusts above 20 knots, or our staff's decision on safety grounds. With the Weather guarantee you can also cancel yourself, up to departure time, with a full refund (excluding the price of the guarantee itself) if the AEMET forecast published the day before shows a coastal warning or wind of 15 knots or more for your slot. Without the guarantee, if the trip can go ahead and you'd rather not come, there's no refund.",
      },
      emergencia: {
        question: "What do I do in case of emergency?",
        answer:
          "Emergency procedure: 1) Stay calm, 2) Call us immediately at +34 611 500 372, 3) We'll find your position thanks to the GPS installed on our boats. Emergency numbers included in the briefing.",
      },
      horarios: {
        question: "What are the available times?",
        answer:
          "Rental times: Mid-morning (09:00 - 13:00), Afternoon (14:00 - 18:00), Full day (09:00 - 17:00), Sunset (18:00 - 21:00). Times may vary depending on season and availability.",
      },
      llegadaPuerto: {
        question: "When should I arrive at the port?",
        answer:
          "We recommend arriving 30 minutes before departure time for check-in and document verification, complete safety briefing, explanation of how it works, delivery of materials and map, and to answer any last-minute questions.",
      },
      parking: {
        question: "Is parking available?",
        answer:
          "Parking options: Port Parking 10€/rental (inside the port and in front of the boat), Blue zone 1.5€/hour (10 min walk), Free parking (20/30 min walk). In high season we recommend booking a space.",
      },
      equipaje: {
        question: "Can I leave luggage at the port?",
        answer:
          "Options for luggage: on the boat (limited but secure space), port lockers (5€/day per suitcase), hotel/apartment (we recommend leaving large luggage there). Avoid bringing valuables.",
      },
      temporada: {
        question: "When is the season open?",
        answer:
          "High season: June - September. Mid season: April-May and October. Closed: November - March. The best time is May-June and September (less crowded, good weather).",
      },
      disponibilidad: {
        question: "How can I check availability?",
        answer:
          "You can check availability through our website (real-time calendar), WhatsApp (immediate response), phone (direct call) or email (detailed inquiries).",
      },
      antelacion: {
        question: "How far in advance should I book?",
        answer:
          "Recommendations: High season 1-2 weeks minimum, weekends 3-5 days, weekdays same-day booking possible, large groups as much advance notice as possible. In July-August book at least 2 weeks in advance.",
      },
      comidaBebida: {
        question: "Can I bring food and drinks on board?",
        answer:
          "Of course! You can bring your own food, drinks and snacks. We have a cooler on board. We only ask that you don't use glass for safety reasons.",
      },
      fianza: {
        question: "What is the deposit and when is it returned?",
        answer:
          "The deposit is a security deposit (200-500€ depending on the boat) that is paid at the port before departure and is fully refunded upon return if the boat is in good condition.",
      },
      equipoSeguridad: {
        question: "What safety equipment does the boat include?",
        answer:
          "All our boats include life jackets for all passengers, first aid kit, fire extinguisher, anchor, and signaling kit according to regulations.",
      },
      descuentos: {
        question: "Are there discounts for groups or advance bookings?",
        answer:
          "The price you see is the final one: we don't use discount codes. Full-day trips work out cheaper per hour than half-day ones, and for large groups we'll put together a quote over WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "How far can I navigate from Blanes?",
        answer:
          "North as far as Sant Feliu de Guíxols; south, with no limit. We recommend the coves of Sa Forcanera, Cala Bona and Cala Sant Francesc.",
      },
      mascotas: {
        question: "Can I bring pets on board?",
        answer:
          "Yes, pets are welcome on our boats. We recommend bringing fresh water and a towel for your pet. The animal should wear a life jacket if available.",
      },
      pesca: {
        question: "Can I fish from the boat?",
        answer:
          "Yes, you can fish from our boats. You'll need your own recreational fishing license. We don't provide fishing equipment, but you can bring your own.",
      },
      diferenciaLicencia: {
        question: "What's the difference between boats without license and with license?",
        answer:
          "Until 30 September 2026 we rented licence-free boats of up to 15 HP and 4-5 seats. From 1 October 2026 the law requires a qualification to rent, so we rent our licensed motorboats: 80-115 HP engines, up to 7 people and the range to reach Tossa de Mar, from {licBaja2h}€ (fuel not included). The Licencia de Navegación, which takes 1 day with no exam, is enough.",
      },
      precioBlanesVsLloret: {
        question: "Is it cheaper to rent a boat in Blanes or Lloret de Mar?",
        answer:
          "We operate from the Port of Blanes with our own fleet: licensed motorboats from {licBaja2h}€ for 2 hours in low season and a private excursion with a skipper. As we don't rely on intermediaries, we offer more competitive prices than other locations like Lloret de Mar or Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "Which boat do you recommend for a large group?",
        answer:
          "For large groups we recommend the Pacific Craft 625 (up to 7 people, with license) or our Private Excursion with skipper (up to 6 people, no license needed). The skipper excursion is ideal if no one in the group has a boat license, as it includes a professional captain who takes you to the best coves.",
      },
      precioCostaBrava: {
        question: "How much does it cost to rent a boat on the Costa Brava?",
        answer:
          "On the Costa Brava you can rent a licensed motorboat from {licBaja2h}€ for 2 hours in Blanes (fuel extra), with the Licencia de Navegación or a higher qualification. Without a licence, the private excursion with a skipper starts from {excursionBaja2h}€. Prices vary depending on duration, type of boat and season. July and August are high season with higher prices; June and September offer the best value for money.",
      },
      tossaBarco: {
        question: "Can you go to Tossa de Mar by boat from Blanes?",
        answer:
          "Yes, Tossa de Mar is 30-45 minutes by boat from Blanes with one of our licensed motorboats, or with our private excursion with a skipper. The coastal route from Blanes to Tossa is spectacular, with unspoilt coves and cliffs.",
      },
      excursionPatron: {
        question: "How much does an excursion with a captain cost?",
        answer:
          "Our private excursions with professional captain start from {excursionBaja2h}€ for 2 hours for up to 6 people. The captain takes you to the best coves, handles all the navigation and you don't need a license. It's the perfect option for families or groups who want to enjoy without worrying about anything.",
      },
      seguroSinExperiencia: {
        question: "Is it safe to rent a boat without experience?",
        answer:
          "Totally safe. Before heading out, our team gives you a 15-minute briefing explaining how the boat works, navigation rules and the authorised area. Whoever takes the helm holds at least the Licencia de Navegación, which includes practical training, and the Blanes area has calm and sheltered waters. If you'd rather not take the helm, you go out with a skipper.",
      },
      barcoVsExcursion: {
        question: "What's better, renting a boat or an excursion with captain?",
        answer:
          "It depends on what you're looking for. Renting a licensed motorboat (from {licBaja2h}€ for 2 hours, with the titulín) gives you total freedom to go at your own pace and explore on your own. The skippered excursion (from {excursionBaja2h}€/2h) is ideal if you want to relax completely, have no licence or want to be taken to more distant coves like Tossa de Mar.",
      },
      mejorEpoca: {
        question: "What's the best time to rent a boat in Blanes?",
        answer:
          "September is the star month: the sea water is at its warmest temperature (24-25°C), prices are mid-season, there are fewer tourists and weather conditions are excellent. June and the first half of July are also very good options.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    backToBlog: "Back to Blog",
    relatedArticles: "Related Articles",
    readMore: "Read more",
    notFoundTitle: "Article not found",
    notFoundDescription: "The article you are looking for does not exist or has been removed.",
    shareArticle: "Share this article",
    copyLink: "Copy link",
    linkCopied: "Copied!",
    share: "Share",
    minRead: "min read",
    previousArticle: "Previous article",
    nextArticle: "Next article",
    newsletterTitle: "Free guide to secret coves",
    newsletterSubtitle: "Get our guide to the best coves only accessible by boat",
    newsletterPlaceholder: "Your email",
    newsletterButton: "Send",
    newsletterSuccess: "Guide sent! Check your email.",
    newsletterError: "Error sending. Please try again.",
    tableOfContents: "Contents",
    ctaTitle: "Ready for your adventure?",
    ctaSubtitle: "Rent a motorboat with the titulín or go out with a skipper from the Port of Blanes",
    ctaBookNow: "Book now",
    ctaWhatsApp: "Ask on WhatsApp",
    relatedDestinationsTitle: "Related destinations",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Home port. Licensed motorboats and skippered excursion.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Coves and beaches 25 min by boat from Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Medieval Vila Vella and the best coves on the Costa Brava.",
  },
  legalPages: {
    legalDisclaimer:
      "This text is available in several languages. In case of discrepancy or ambiguity in translation, the Spanish version shall prevail for all legal purposes.",
    privacy: {
      heroTitle: "Privacy Policy",
      lastUpdated: "Last updated: December 2026",
      sections: [
        {
          title: "1. Data Controller",
          body: "Identity: DAMAR COSTA BRAVA S.L. (trading as Costa Brava Rent a Boat)\nTax ID (CIF): B22566327\nAddress: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spain\nPhone: +34 611 500 372\nContact email: info@costabravarentaboat.com",
        },
        {
          title: "2. Personal Data We Collect",
          body: "Data you provide to us:\n- Booking or enquiry: first and last name, telephone number, email address, language, date and time, boat, number of people and extras.\n- If you request a boat from your Escola Nàutica Blanes account, which belongs to the same company, those same details, the boating licence you state and your discount code reach us from there.\n- Shop and gift cards: name, email address, telephone number and, if you choose home delivery, the delivery address. Card details are processed directly by Stripe; we never see or store them.\n- Free guide and newsletter: your email address and language.\n- Together with your booking request we store the source of the visit (the campaign or website that brought you to us).\n- At the port, to sign the contract: identity document and the skipper's nautical qualification.\n\nData collected while browsing:\n- Technical and preference cookies (language, your cookie choice).\n- Only if you accept cookies: browsing data (IP address, browser, pages visited) and cookie identifiers from Google Analytics, Google Ads and Meta.\n\nWe do not collect special category data (health, racial origin, political opinions, etc.) or data from children under 14 years of age.",
        },
        {
          title: "3. Purpose of Processing and Legal Basis",
          body: "We process your data for the following purposes and legal bases (GDPR):\n\n- Managing and confirming boat bookings: Art. 6.1.b, performance of a contract or pre-contractual steps taken at your request\n- Sending reminders and booking-related communications: Art. 6.1.b, performance of a contract\n- Sale and delivery of shop products and gift cards: Art. 6.1.b, performance of a contract\n- Customer service and incident resolution: Art. 6.1.b and 6.1.f, performance of contract / legitimate interest\n- Sending the free guide and occasional emails with news and offers: Art. 6.1.a, consent when you subscribe (you can unsubscribe from any email)\n- Statistical analysis of website traffic (Google Analytics): Art. 6.1.a, consent (cookie banner)\n- Measuring the effectiveness of our ads (Google Ads and Meta): Art. 6.1.a, consent (cookie banner). Only if you have given it, when you send a booking request we share with Meta your email and telephone number hashed (SHA-256), your IP address and your browser, to find out which ad generated it\n- Compliance with legal and tax obligations: Art. 6.1.c, legal obligation\n\nWe do not make automated decisions with legal effects on you, nor do we create profiles from your booking data.\n\nADIOSPEDRO promotion: if you register on the promotion page we process your name, email, mobile number and Instagram username to generate your code, run the promotion and check that the details are real when you redeem the discount (Art. 6.1.b). If you tick the corresponding box, also to send you news and offers (Art. 6.1.a). If you accept news, the emails are sent through Resend (USA), a data processor. Retention: up to 12 months after the promotion ends; news and offers until you unsubscribe.",
        },
        {
          title: "4. Retention Periods",
          body: "- Booking data, shop orders and gift cards: 5 years from the date of the service or purchase (RD 1619/2012, Law 58/2003 General Tax Law).\n- WhatsApp/email communications: 1 year from the last communication, unless a claim is in progress.\n- Newsletter: until you unsubscribe.\n- Web analytics data (Google Analytics): 14 months.\n- Cookies: the period for each one is set out in the Cookie Policy.",
        },
        {
          title: "5. Recipients and International Transfers",
          body: "To provide the service, your data is processed on our behalf by these providers (data processors):\n\n- Neon Inc. (USA): database where bookings, orders and subscriptions are stored. Transfer covered by the Standard Contractual Clauses of the European Commission.\n- Hetzner Online GmbH (Germany): web server hosting, in EU data centres.\n- Resend (Resend, Inc., USA): sending confirmation, reminder and newsletter emails. Transfer covered by the European Commission Standard Contractual Clauses.\n- Twilio Inc. (USA): internal WhatsApp alerts to the team when a booking comes in. Transfer covered by the EU-US Data Privacy Framework and the Standard Contractual Clauses.\n- Stripe Payments Europe Ltd. (Ireland): card payment for shop orders and gift cards. Stripe acts as a processor to handle the payment and as an independent controller for its own legal obligations (fraud prevention and financial regulations).\n\nOnly if you accept cookies:\n- Google LLC (USA): Google Analytics, Google Tag Manager and Google Ads. Transfer covered by the EU-US Data Privacy Framework.\n- Meta Platforms Ireland Ltd. (Ireland): Meta Pixel and Conversions API, to measure our ads on Facebook and Instagram. Meta may transfer data to the USA under the EU-US Data Privacy Framework.\n\nOther recipients:\n- WhatsApp (Meta Platforms Ireland Ltd.): communication channel for managing bookings, only if you write to us on WhatsApp. These communications are also subject to WhatsApp's privacy policy.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): if you choose to collect a shop order at her premises, we give her your name and order number so she can hand it over to you.\n- Courier company: if you choose home delivery, your name, address and telephone number for the delivery.\n- Public authorities and courts, when required by law.\n\nWe do not sell or transfer your data to third parties for commercial purposes.",
        },
        {
          title: "6. Your Rights (ARCO+)",
          body: "Under Articles 15 to 22 of the GDPR and the LOPD-GDD, you have the right to:\n\n- Access: obtain confirmation as to whether we process your data and, if so, a copy.\n- Rectification: request the correction of inaccurate data.\n- Erasure ('right to be forgotten'): request the deletion of your data when it is no longer necessary for the purposes for which it was collected, unless there is a legal obligation to retain it.\n- Objection: object to processing based on legitimate interest.\n- Restriction of processing: request that we suspend processing while a claim is resolved.\n- Data portability: receive your data in a structured, machine-readable format.\n- Withdrawal of consent: you may withdraw your consent at any time without affecting the lawfulness of prior processing. For cookies, via 'Cookie settings' in the footer; for the newsletter, via the unsubscribe link in any email.\n\nHow to exercise your rights: send an email to info@costabravarentaboat.com stating the right you wish to exercise, from the email address you used for the booking or subscription. We will only ask you for an identification document if we have reasonable doubts about your identity (art. 12.6 GDPR). We will respond within a maximum of 1 month.\n\nIf you believe the processing does not comply with the GDPR, you have the right to lodge a complaint with the Spanish Data Protection Agency (AEPD): www.aepd.es",
        },
        {
          title: "7. Security Measures",
          body: "We apply appropriate technical and organisational measures to protect your data against unauthorised access, loss or accidental destruction, in accordance with Art. 32 GDPR:\n- Encrypted transmission via HTTPS (TLS 1.2+)\n- Restricted data access via authentication\n- HTTP security headers (Content-Security-Policy, X-Frame-Options, etc.)\n- Rate limiting to prevent attacks",
        },
        {
          title: "8. Cookies",
          body: "For detailed information about the cookies we use, please see our Cookie Policy.",
        },
        {
          title: "9. Escola Nàutica Blanes Waiting List",
          body: "If you join the Escola Nàutica Blanes waiting list, this section explains what we do with your data. It is the same text you see next to the form.\n\n- Data: full name, email, phone number (optional), language, the code of the person who invited you (optional) and the origin of the visit (the campaign or website that brought you to us).\n- Controller: DAMAR COSTA BRAVA S.L., the company behind Costa Brava Rent a Boat and Escola Nàutica Blanes.\n- Purpose: To email you when the school has its first course date and to give you your invitation code; if you give us your phone number, also to check your customer discount. No third-party advertising and no selling of data.\n- Legal basis: Your consent (art. 6.1.a GDPR), which you give by ticking the box. We keep the date and time you gave it. You can withdraw it whenever you like and that does not affect earlier processing.\n- Retention: Until we let you know the school is opening and you decide whether you are interested, or until you ask us to delete it. If the school project does not go ahead, it is deleted anyway.\n- Recipients: Nobody else, except the technical providers the site needs to work (server and database hosting), who act as processors. The waiting list is kept in the school's own system. Google Analytics only receives that someone signed up, with no name, email or phone number.\n- Your rights: You can ask for access to your data, rectification, erasure, restriction of processing, portability, and object to the processing. Write to {schoolEmail} and we will deal with it. If you have an account, you can see and delete your data yourself. If you think we have not handled it properly, you can complain to the Spanish Data Protection Agency (aepd.es).",
        },
        {
          title: "10. Boat Club Waiting List",
          body: "If you join the Boat Club waiting list, this section explains what we do with your data.\n\n- Data: full name, phone number, email (optional), language, whether you hold the Basic Navigation Licence, the plan you are interested in and the origin of the visit (the campaign or website that brought you to us).\n- Controller: DAMAR COSTA BRAVA S.L., the company behind Costa Brava Rent a Boat and the Boat Club.\n- Purpose: To let you know when we open places and to explain the plans. No third-party advertising and no selling of data.\n- Legal basis: Your consent (art. 6.1.a GDPR), which you give by submitting the form. You can withdraw it whenever you like and that does not affect earlier processing.\n- Retention: Until we open places and you decide whether you are interested, or until you ask us to delete it.\n- Recipients: Nobody else, except the technical providers the site needs to work (server and database hosting), who act as processors.\n- Measurement: We count in Google Analytics that someone has signed up, with no name, email or phone number. If you accept marketing cookies, we also report it to Meta with your email and phone number encrypted, to measure our ads.\n- Your rights: You can ask for access to your data, rectification, erasure, restriction of processing, portability, and object to the processing. Write to costabravarentaboat@gmail.com and we will deal with it. If you think we have not handled it properly, you can complain to the Spanish Data Protection Agency (aepd.es).",
        },
        {
          title: "11. Queries from AI Assistants",
          body: "We offer a read-only connector so that AI assistants such as Claude or ChatGPT can look up our boats, prices and availability, if you choose to use it.\n\n- What we receive: the data in each query (for example the boat, the date or the words being searched for), the IP address and the identifier of the assistant's service. We do not receive your conversation, and the connector never asks for your name, email or phone number.\n- Purpose and legal basis: Answering the query and protecting the service against abuse. Legitimate interest (art. 6.1.f GDPR).\n- Retention: We do not store the queries. The IP address is used only momentarily, to limit the number of requests. If a query fails, a technical record of the error may be kept so that we can fix it.\n- Recipients: Nobody else, except the technical providers that host the service.\n- Bookings: The connector does not book. If you open the link and send the request form, sections 2 to 5 apply, and we store which assistant you came from.\n- The assistant: Your conversation is handled by the assistant's provider under its own privacy policy.",
        },
        {
          title: "12. Changes to This Policy",
          body: "We may update this privacy policy to reflect legal changes or changes to our services. We will notify you of relevant changes through a notice on the website. The date of last update will always appear at the beginning of this document.",
        },
      ],
    },
    cookies: {
      heroTitle: "Cookie Policy",
      lastUpdated: "Last updated: November 2026",
      sections: [
        {
          title: "1. What cookies are",
          body: "A cookie is a small file that a website stores in your browser to remember information about your visit. In accordance with article 22.2 of Law 34/2002 (LSSI-CE), this policy explains which cookies and similar technologies (such as the browser's local storage) costabravarentaboat.com uses, what for and for how long.",
        },
        {
          title: "2. Technical and preference cookies (always active)",
          body: "They are necessary for the website to work or to remember what you have chosen. They do not require consent.\n\n- cookieConsent (first-party, cookie and local storage): stores your choice in the cookie banner. Duration: 1 year.\n- costa-brava-language (first-party, cookie and local storage): chosen language. Duration: 1 year.\n- theme (first-party, local storage): light or dark mode. Persistent until you clear your browser data.\n- cbrb_lastVisit (first-party, local storage): date of your last visit, to show you the welcome message when you come back. Persistent until you clear your browser data.\n- Session cookies for the booking process and the shop cart (first-party): deleted when you close the browser.\n- Stripe cookies (third-party, only on the payment page): fraud prevention during payment.",
        },
        {
          title: "3. First-party session storage to measure campaigns",
          body: "Data stored only in your browser for the duration of your visit and deleted when you close it. It is not shared with third parties.\n\n- cb_attribution and cbrab_utm (first-party, session storage): source of the visit (utm parameters of the campaign that brought you). If you send a booking request, it is stored with it so we know which campaign works.\n- ab_session_id (first-party, session storage): random identifier to consistently show the same version of the page in A/B tests.",
        },
        {
          title: "4. Analytics cookies (only with your consent)",
          body: "They allow us to count visits and see which pages work best. They are only set if you click 'Accept all'; until then no Google script is loaded.\n\n- _ga (Google Analytics, Google LLC): distinguishes unique users. Duration: 2 years.\n- _ga_<ID> (Google Analytics, Google LLC): maintains the session state. Duration: 2 years.",
        },
        {
          title: "5. Advertising cookies (only with your consent)",
          body: "They are used to measure which Google, Facebook and Instagram ads bring in bookings. They are only set if you click 'Accept all'.\n\n- _gcl_au and _gcl_aw (Google Ads, Google LLC): attribute visits and bookings to a Google ad. Duration: 90 days.\n- _fbp (Meta Platforms Ireland Ltd.): identifies the browser to measure Meta ads. Duration: 90 days.\n- _fbc (Meta Platforms Ireland Ltd.): stores the click on a Meta ad. Duration: 90 days.\n- _msclkid (Microsoft Advertising, first-party): stores the click on a Bing ad. Duration: 90 days.\n\nWith your consent we also use the Meta Conversions API, explained in the Privacy Policy.",
        },
        {
          title: "6. How to accept, reject or withdraw your consent",
          body: "On your first visit you will see a banner with two equally prominent options: 'Accept all' and 'Essential only'. If you choose 'Essential only', only the technical cookies in section 2 and the session storage in section 3 are used.\n\nYou can change your mind at any time via the 'Cookie settings' link in the footer: the banner appears again and, if you withdraw your consent, we delete the analytics and advertising cookies and reload the page.\n\nYou can also block or delete cookies in your browser settings (Chrome, Firefox, Safari or Edge). If you block the technical ones, parts of the website may stop working.",
        },
        {
          title: "7. International transfers",
          body: "Google and Meta may process data in the United States. These transfers are covered by the EU-US Data Privacy Framework. More information in the Privacy Policy.",
        },
        {
          title: "8. Contact",
          body: "If you have any questions about this policy, write to us at info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "The rental contract is written in Spanish, which is the prevailing version. You can read the equivalent clauses translated into your language in the {termsLink}.",
      langNoticeLink: "Terms and Conditions",
    },

    terms: {
      heroTitle: "Terms and Conditions",
      lastUpdated: "Last updated: November 2026",
      sections: [
        {
          title: "1. Owner Identification",
          body: "Registered name: DAMAR COSTA BRAVA S.L. (trading under the brand Costa Brava Rent a Boat)\nTax ID (CIF): B22566327\nRegistered office: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Spain\nContact phone: +34 611 500 372\nEmail: info@costabravarentaboat.com\nActivity: rental of recreational boats (with a nautical licence or with a professional skipper) and jet skis at the Port of Blanes, Costa Brava.",
        },
        {
          title: "2. Purpose",
          body: "These General Conditions govern the contractual relationship between Costa Brava Rent a Boat (hereinafter, 'the provider') and any person who uses the website costabravarentaboat.com or hires boat rental services (hereinafter, 'the customer').\n\nUse of the website and completion of a booking implies full and unreserved acceptance of these conditions.",
        },
        {
          title: "3. Booking Process",
          body: "The website captures booking requests. The customer fills in a form with date, boat, duration and contact details. The provider manually confirms availability and sends a confirmation message by WhatsApp or email.\n\nFor boat rentals, payment is handled in person at the Port of Blanes when boarding: the website does not automatically charge the rental amount. Shop products and gift cards are paid online by card at the time of purchase, as set out in sections 13 to 17.\n\nThe booking is firm only after the provider's explicit confirmation.\n\nRight of withdrawal: renting a boat or a jet ski for a specific date is a leisure service and, in accordance with article 103.l of Spanish Royal Legislative Decree 1/2007, is not subject to the 14-day right of withdrawal. Changes and cancellations are governed by section 7.",
        },
        {
          title: "4. Requirements for the Hirer",
          body: "- The skipper must be over 18 years of age and present a valid ID card or passport.\n- The skipper must present the original nautical qualification (Licencia de Navegación, PER, PNB, Yacht Captain or European equivalent). Since 1 October 2026 (RD 1188/2025) boats are not rented without a qualification; on the excursion with a professional skipper the customer does not need any qualification.\n- Minors must be accompanied by a responsible adult and must wear a life jacket at all times while sailing.",
        },
        {
          title: "5. Deposit and Payment Conditions",
          body: "Before departure a deposit is paid (500 € for boats requiring a licence), returned in full on return if the boat is handed back in the same condition it was received. The applicable amount is always the one shown at the time of booking and in the contract signed at the port.\n\nCustomers may optionally take out the Reduced Deposit, which lowers the amount withheld for a fixed price. It is an in-house commercial guarantee and not an insurance contract; its price is non-refundable.\n\nIn the event of damage, loss of equipment or breach of the authorised navigation area, the provider may withhold all or part of the deposit to cover the costs.",
        },
        {
          title: "6. Navigation Area and Duration",
          body: "Authorised area: north as far as the port of Sant Feliu de Guíxols and, in any case, within two miles of the coast and within the limits of the skipper's qualification. Sailing outside this area leaves the trip without insurance cover.\n\nThe maximum speed in ports and in the marked channels off the beaches is 3 knots. Swimmer areas must be respected, anchoring outside the yellow buoys, navigating more than 200 m from beaches and cliffs and keeping 100 m from divers' buoys.\n\nBoats must return to the Port of Blanes before the end of the booked time slot. If check-out takes place later than the agreed time without notice, the boat's current hourly rate increased by 50% will be charged for every 30-minute fraction of delay (for boats without a 1-hour price, the hourly rate is half the season's 2-hour price).",
        },
        {
          title: "7. Cancellation Policy",
          body: "- Free date change up to 7 days before departure, subject to boat availability.\n- Suspension for bad weather decided by the company: the customer chooses between a new date at no cost, a voucher for the amount paid valid for 12 months, or a full cash refund of the amounts paid.\n- Objective suspension criteria: an official AEMET coastal warning for the navigation area during the rental time slot, sustained wind or gusts above twenty knots, or the company staff's decision on safety grounds.\n- Weather guarantee contracted: the customer may cancel on their own initiative, up to the departure time, with a full refund of the amounts paid for the rental (excluding the price of the guarantee itself, which is non-refundable) when the AEMET forecast published the day before for the area and time slot of the rental shows a coastal warning or sustained wind or gusts of fifteen knots or more, even if the company considers the trip possible.\n- If the trip cannot go ahead for reasons attributable to the company (breakdown or other), the amounts paid are refunded.\n- Outside the cases above, cancellation by the customer or failure to show up does not entitle the customer to a refund of confirmed bookings with a deposit.\n\nThe Weather guarantee and the Reduced deposit are commercial guarantees of Costa Brava Rent a Boat and do not constitute an insurance contract. The decision to suspend for weather conditions rests with the provider and is taken on safety grounds. Written notice to info@costabravarentaboat.com or WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Customer Obligations",
          body: "The customer undertakes to:\n- Use the boat in accordance with the instructions received in the safety briefing.\n- Not exceed the maximum authorised capacity for each boat.\n- Not carry out prohibited activities (illegal fishing, access to protected marine reserves, consumption of substances while sailing, etc.).\n- Notify the provider immediately of any incident, breakdown or accident.\n- Comply with the regulations of the Girona Maritime Authority and maritime signage.",
        },
        {
          title: "9. Liability and Insurance",
          body: "All boats carry the compulsory Third-Party Liability insurance for recreational craft (Royal Decree 607/1999), extended by a voluntary third-party liability cover, which responds for damage caused to third parties. They also carry accident cover for occupants, with medical assistance and compensation for death or disability under the capital sums of each boat's policy. Cover applies while sailing within the authorised area and up to each boat's approved passenger capacity: exceeding it leaves the whole trip without cover.\n\nExcluded are activities involving the towing of devices (bananas, inflatable rings, skis and similar), for which the hirer is liable. Also excluded is damage arising from negligent use, intoxication, navigation outside the permitted area, adverse weather conditions ignored after a warning, or failure to follow safety instructions.\n\nBefore departure the customer is informed of the exact scope of the policy; any damage exceeding the cover or the deposit is borne by the hirer.",
        },
        {
          title: "10. Intellectual Property",
          body: "All website content (text, images, logos, trademarks, design) is the property of Costa Brava Rent a Boat or licensed third parties. Reproduction, distribution or modification without express written authorisation is prohibited.",
        },
        {
          title: "11. Applicable Law and Jurisdiction",
          body: "These conditions are governed by Spanish law. The Courts of Blanes have jurisdiction over any dispute, without prejudice to the forum legally available to the consumer client, who in no case waives the forum of their own domicile.\n\nOfficial complaint forms are available to consumer customers, who may also turn to the public consumer services (Agència Catalana del Consum).",
        },
        {
          title: "12. Modifications",
          body: "Costa Brava Rent a Boat reserves the right to modify these conditions at any time by publishing the new version on the website. The applicable version is the one in force at the time of booking.",
        },
        {
          title: "13. Online shop: seller identification",
          body: "Sections 13 to 16 exclusively govern the purchase of the physical products in the Shop section of this website (gift cards and jet ski activities are governed by sections 17 and 18) (the Costa Brava Culture collection, in collaboration with Laura Cabanas). The seller of these products is DAMAR COSTA BRAVA S.L., tax ID (CIF) B22566327, with address for notifications at Carrer Esplanada del Port, 17300 Blanes, Girona, Spain, phone +34 611 500 372 and email info@costabravarentaboat.com (hereinafter, the seller). Sections 1 to 12 refer to the boat rental service and do not apply to shop purchases.",
        },
        {
          title: "14. Online shop: prices, payment and delivery",
          body: "All shop prices are shown in euros and include VAT. Payment is made in advance through Stripe's secure payment gateway; the seller does not access or store card details.\n\nDelivery options:\n- Free pickup at the Port of Blanes, arranging the time via WhatsApp.\n- Free pickup at Laura Cabanas' store, Carrer del Carme 5, Lloret de Mar.\n- Home delivery in mainland Spain for 4.95 EUR, with estimated delivery of 3 to 7 working days from payment confirmation.\n\nIf a product turns out to be unavailable after payment, the seller will inform the customer as soon as possible and refund the corresponding amount.",
        },
        {
          title: "15. Online shop: right of withdrawal",
          body: "The customer has the right to withdraw from the purchase, without giving any reason, within 14 calendar days from receiving or picking up the product. To exercise it, an unequivocal statement within that period is enough, by email to info@costabravarentaboat.com or by WhatsApp to +34 611 500 372, stating the order number. This model may be used, although it is not mandatory: I hereby give notice that I withdraw from my contract of sale of the following product [product], ordered on [date] and received on [date]; name, address and date.\n\nThe product must be returned unused and in its original condition within a maximum of 14 calendar days from the notice, delivering it to either of the two pickup points or sending it to the address provided by the seller; the direct cost of returning it by post is borne by the customer. The seller will refund all payments received, including the initial delivery costs if any, within 14 calendar days from the withdrawal notice and using the same payment method as the purchase; the refund may be withheld until the product or proof of its return is received.",
        },
        {
          title: "16. Online shop: legal guarantee and complaints",
          body: "All shop products carry the 3-year legal guarantee of conformity from delivery, in accordance with Spanish Royal Legislative Decree 1/2007. If the product shows a lack of conformity (a manufacturing defect, transport damage or any other discrepancy with what was purchased), the customer may demand its repair or replacement free of charge and, if these are not possible or are disproportionate, a price reduction or the termination of the purchase; in these cases the return costs are borne by the seller.\n\nFor any complaint related to the shop, the customer may contact the seller through the channels indicated in section 13. Complaint forms are available to consumers.",
        },
        {
          title: "17. Gift cards",
          body: "Gift cards are purchased online by bank card and delivered by email with a unique code. They are valid for 12 months from issue, redeemable against any rental service subject to availability, and cannot be split across several bookings or exchanged for cash.\n\nYou may withdraw from the purchase of a gift card within 14 calendar days of purchase, without giving any reason, provided the code has not been redeemed: just write to info@costabravarentaboat.com or on WhatsApp to +34 611 500 372, and we will refund the amount using the same payment method within a maximum of 14 days. If the card is not used within its validity period, the amount is not refunded.",
        },
        {
          title: "18. Jet skis and other water activities",
          body: "The jet skis and the eFoil offered on this website work on a request basis: the website collects the request and the service is confirmed, contracted and paid for directly at the departure point. They require no nautical licence and always take place in a marked circuit or on a guided excursion.\n\nParticipants must be over 18 (or minors accompanied by a responsible adult in the formats that allow it), follow the guide's instructions at all times and wear a life jacket throughout the activity. The specific financial conditions, the deposit if any, and the cancellation policy applicable to these activities are those communicated to the customer when the request is confirmed.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Legal Notice",
      lastUpdated: "Last updated: November 2026",
      identificationTitle: "1. Owner identification details",
      labels: {
        legalName: "Registered name",
        taxId: "Tax ID (CIF)",
        registry: "Registration details",
        address: "Registered office",
        phone: "Phone",
        email: "Email",
        activity: "Activity",
      },
      activityValue: "Rental of recreational boats (with a nautical licence or with a professional skipper) and jet skis at the Port of Blanes (Girona), and sale of own-collection products and gift cards through the online shop.",
      sections: [
        {
          title: "2. Purpose and scope",
          body: "This legal notice sets out the information that article 10 of Spanish Law 34/2002 on information society services and electronic commerce (LSSI-CE) requires to be made available to users of the website costabravarentaboat.com.\n\nAccessing the website confers the status of user and implies acceptance of the conditions set out here. The contractual conditions of the rental and of the shop are detailed in the Terms and Conditions and in the General Rental Conditions, which prevail over this notice in all contractual matters.",
        },
        {
          title: "3. Intellectual and industrial property",
          body: "The contents of this website (texts, photographs, illustrations, logos, trademarks, design and code) belong to the provider or to third parties who have authorised their use. Their reproduction, distribution, public communication or transformation without express written authorisation is prohibited.\n\nThird-party trademarks and trade names that may appear on the site belong to their respective owners and their mention implies neither sponsorship nor endorsement.",
        },
        {
          title: "4. Liability and third-party links",
          body: "The provider is not responsible for the use users make of the website's contents, nor for damage arising from service interruptions beyond its control.\n\nThe site may contain links to third-party websites (for example, partner companies or payment gateways). The provider does not control their contents and assumes no responsibility for them; a link implies no relationship, approval or supervision.",
        },
        {
          title: "5. Applicable law and dispute resolution",
          body: "This legal notice is governed by Spanish law. The Courts of Blanes have jurisdiction over any dispute, without prejudice to the forum legally available to the consumer client.\n\nOfficial complaint forms are available to customers, who may also turn to the public consumer services (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Accessibility Statement",
      lastUpdated: "In accordance with Royal Decree 1112/2018, of 7 September",
      sections: [
        {
          title: "Commitment to Accessibility",
          body: "Costa Brava Rent a Boat is committed to making its website costabravarentaboat.com accessible in accordance with Royal Decree 1112/2018, of 7 September, on the accessibility of public sector websites and mobile applications, and taking into account the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.\n\nAlthough this site is private in nature and not strictly subject to RD 1112/2018 (which applies mainly to the public sector), we voluntarily commit to achieving and maintaining WCAG 2.1 AA conformance for the benefit of all our users.",
        },
        {
          title: "Conformance Status",
          body: 'This website is partially conformant with WCAG 2.1, level AA. Known non-conformances are detailed below.\n\nConformant aspects:\n- Aria-label attributes on all interactive elements\n- Alt attributes on images\n- Full keyboard navigation in forms and custom dropdowns\n- Minimum touch target size (44×44 px)\n- WCAG AA colour contrast ratio in main text\n- Forms with aria-describedby, aria-invalid and aria-required\n- Semantic structure with hierarchical headings\n- Navigation menu with aria-expanded, aria-hidden and aria-current\n- Landmark regions (nav, main, footer) on all pages\n- Modal dialogs with role="dialog", aria-modal and focus management\n- Dropdowns with ARIA roles (combobox, listbox, option) and arrow key navigation\n- Carousels with aria-live="polite" and aria-roledescription\n- Decorative icons marked with aria-hidden="true"\n- Tables with scope="col" in headers\n- Gallery with semantic buttons accessible by keyboard',
        },
        {
          title: "Known Non-Conformances",
          body: "- Placeholder contrast: some form fields have placeholder text with contrast below 4.5:1 (browser limitation).\n- CSP header with inline scripts: the content security policy includes unsafe-inline required by Google Tag Manager. We are evaluating nonce-based alternatives.\n\nLast audit carried out: March 2026. Next review scheduled: September 2026.",
        },
        {
          title: "Contact and Complaints",
          body: "If you detect any accessibility barrier on our website or need to access content in an alternative format, you can contact us:\n- Email: info@costabravarentaboat.com\n- Telephone: +34 611 500 372\n\nWe undertake to respond within a maximum of 5 working days.\n\nIf you do not receive a satisfactory response, you can submit a complaint through the General State Administration Portal (https://administracion.gob.es).",
        },
        {
          title: "Update Date",
          body: "This statement was updated on 17 March 2026 through self-assessment.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "By",
    publishedOn: "Published on",
    updatedOn: "Updated on",
    readMore: "More about the author",
    verifiedProfilesLabel: "Verified profiles",
  },

  homeReviewsBlock: {
    title: "What our customers say",
    subtitle: "Verified Google Maps reviews",
    viewAll: "View all reviews",
    fallbackAuthor: "Verified customer",
  },

  contentSummary: {
    keyTakeawaysTitle: "Key takeaways",
    quickFactsTitle: "Quick facts",
  },

  cookieBanner: {
    ariaLabel: "Cookie notice",
    wink: "Salty cookies, like the sea.",
    message:
      "Our own cookies come standard. Third-party ones, for analytics and advertising, only come aboard if you accept them.",
    cookiesPolicy: "Cookie Policy",
    privacyPolicy: "Privacy Policy",
    essentialOnly: "Essential only",
    acceptAll: "Accept all",
  },

  relatedLocations: {
    boatTitle: "Destinations by boat",
    boatIntro: "Sail from Blanes Port towards the north of the Costa Brava",
    carTitle: "Staying nearby?",
    carIntro: "If you're on the Maresme coast, Blanes Port is just a few minutes away by car.",
    categoriesTitle: "Boat types",
    categoriesIntro: "Find the perfect boat for your experience level",
    viewDetails: "View details",
    viewBoats: "View boats",
    locations: {
      costaBrava: {
        name: "Boat rental on the Costa Brava",
        description: "Discover the whole coast by boat: routes, coves and destinations from Blanes Port.",
        duration: "Whole region",
      },
      blanes: {
        name: "Boat rental in Blanes",
        description: "Our home port with free parking near the mooring. Starting point for every trip.",
        duration: "Home port",
      },
      lloret: {
        name: "Trip to Lloret de Mar",
        description: "Lively beaches and hidden coves. From Blanes you reach Lloret in 15-25 minutes sailing along the coast.",
        duration: "15-25 min by boat",
      },
      tossa: {
        name: "Visit Tossa de Mar",
        description: "A medieval town protected by walls, the historic jewel of the Costa Brava. Reachable with a licensed boat or a captained excursion.",
        duration: "30-45 min with a license",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "The closest boat rental point if you're staying in Malgrat.",
        duration: "10 min by car",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Resort area a quarter of an hour from Blanes Port.",
        duration: "15 min by car",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, the old town and Blanes Port 20 minutes away.",
        duration: "20 min by car",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Hotel area with direct access by R1 train or car.",
        duration: "18 min by car",
      },
      palafolls: {
        name: "Palafolls",
        description: "The perfect day trip from the Palafolls campsites.",
        duration: "12 min by car",
      },
      tordera: {
        name: "Tordera",
        description: "Gateway to the Costa Brava, with easy parking at the port.",
        duration: "15 min by car",
      },
    },
    categories: {
      licenseFree: {
        name: "No licence: 2026 rules",
        description: "From 1 October 2026 boats are no longer rented without a qualification. Your options: pilot yourself with the titulín, or go with a skipper.",
        features: ["With the titulín", "No exam", "Or go with a skipper"],
      },
      licensed: {
        name: "Licensed boats",
        description: "Powerful vessels for advanced sailing with a license.",
        features: ["80-115 HP", "More speed", "Greater range"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "What people who have already sailed with us say",
      subtitle:
        "Real reviews from families, couples and groups who have set sail with us from Blanes. No filters, no edits.",
      ratingLabel: "Based on {count} reviews",
    },
    intro: {
      title: "Real experiences out at sea",
      paragraph1:
        "Every season, hundreds of families, couples and groups of friends set sail from the Port of Blanes to discover the most beautiful coves on the Costa Brava. These are their words, unfiltered.",
      paragraph2:
        "We assist in 8 languages, rent motorboats with the Licencia de Navegación and offer the private excursion with a skipper if you prefer to sit back. We don't say it ourselves: it comes from those who have already been on board.",
      imageAlt: "Couple sailing a Trimarchi 57S along the Costa Brava",
    },
    filter: { title: "Filter by boat", all: "All" },
    card: { viewBoat: "View {boat}" },
    pagination: { showMore: "Show more reviews", showing: "Showing {shown} of {total}" },
    photoBreakAlt: "Sunset sailing along the Costa Brava",
    cta: {
      title: "Ready to live your own story at sea?",
      paragraph:
        "Book without online payment: write to us, we confirm by WhatsApp, and on the day all you need to do is step on board.",
      primary: "View our fleet",
      secondary: "Frequently asked questions",
    },
    countries: {
      ar: "Argentina",
      at: "Austria",
      be: "Belgium",
      ca: "Canada",
      ch: "Switzerland",
      cl: "Chile",
      co: "Colombia",
      cz: "Czech Republic",
      de: "Germany",
      dk: "Denmark",
      es: "Spain",
      fr: "France",
      gb: "United Kingdom",
      ie: "Ireland",
      it: "Italy",
      mx: "Mexico",
      nl: "Netherlands",
      no: "Norway",
      pl: "Poland",
      pt: "Portugal",
      ru: "Russia",
      se: "Sweden",
      us: "United States",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · New Concept!",
      title: "Share a boat. Meet people. Live the Costa Brava.",
      subtitle:
        "Hop on a shared trip from Blanes and spend half a day exploring coves with new people.",
      priceHook: "4 hours · €40/person",
      priceNote: "Just €10 per person per hour",
      scarcity: "Limited spots per boat · waiting list open",
      socialProof: "{rating}★ on Google · {count} reviews",
      cta: "Join for free",
    },
    chips: [
      "Whoever holds the titulín skippers",
      "One of the group steers",
      "From the Port of Blanes",
      "April–October",
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Do I need a licence?",
        a: "Yes: from 1 October 2026 the law requires whoever takes the helm to hold at least the Licencia de Navegación (titulín), which takes 1 day with no exam. The rest of the group travel as passengers. We are adapting shared sailings to this rule: sign up and we'll let you know.",
      },
      {
        q: "How much does it cost?",
        a: "€10 per person per hour. A half day of 4 hours works out at €40 per person sharing the boat. Payment is handled separately, with no online payments.",
      },
      {
        q: "Will I be with people I don't know?",
        a: "Yes, that's the point: we bring together several people or small groups on the same boat to meet new people. Small groups of 4 to 5.",
      },
      {
        q: "When and where do we set off?",
        a: "From the Port of Blanes, April to October (09:00–20:00). We're preparing the first trips: join the list and we'll let you know.",
      },
    ],
    form: {
      title: "Save your spot on the list",
      subtitle: "We'll tell you about the first trips. No commitment.",
      name: "Name",
      namePlaceholder: "Your full name",
      phone: "Phone / WhatsApp",
      email: "Email",
      emailHint: "Optional",
      people: "How many are you?",
      when: "When would you like to go?",
      whenFlexible: "Flexible / whenever",
      whenOptions: ["Flexible / whenever", "June", "July", "August", "September"],
      pilot: "Would you be up for steering?",
      pilotHint: "To take the helm you need the Licencia de Navegación (titulín). It helps us organise the group.",
      pilotYes: "Yes, no problem",
      pilotMaybe: "Maybe",
      pilotNo: "I'd rather someone else steers",
      message: "Anything else you'd like to tell us?",
      messagePlaceholder: "Tell us what you're looking for (optional)",
      submit: "Join for free",
      submitting: "Sending...",
      reassurance: "No commitment · limited spots",
      successTitle: "You're on the list!",
      successText: "Thank you. You'll be among the first to know when we open the shared trips.",
      errorText: "We couldn't send your details. Try again or message us on WhatsApp.",
      requiredError: "Please complete your name and phone.",
    },
  },
  routes: {
    title: 'Suggested Routes',
    subtitle: 'Discover the best boat routes from Blanes Port',
    bookBoat: 'Book a boat',
    introText: 'From Blanes Port, the gateway to the Costa Brava, you have direct access to some of the most spectacular coastal routes in the Mediterranean. Each route is designed for different experience levels and durations, from 1-hour getaways to full-day excursions. Explore our',
    introFleetLink: 'available boats',
    introSuffix: 'to find the perfect boat for your route.',
    lloretTitle: 'Lloret de Mar by boat',
    lloretDesc: 'Golden beaches, hidden coves and nightlife. Just 25 min by boat from Blanes.',
    tossaTitle: 'Tossa de Mar by boat',
    tossaDesc: 'The medieval Vila Vella, stunning cliffs and the most unspoilt coves on the Costa Brava.',
    pricesTitle: 'Prices and rates',
    pricesDesc: "Check the seasonal prices of our licensed motorboats and the private excursion with a skipper.",
    guide: {
      heading: 'Guide to Sailing the Costa Brava from Blanes',
      geographyTitle: 'The coastline: from Blanes to Tossa de Mar',
      geographyBody: 'Blanes Harbour marks the beginning of the Costa Brava. Sailing north, the Sa Palomera rock gives way to a succession of turquoise coves: Cala Sant Francesc, Santa Cristina and Cala Treumal before reaching Lloret de Mar (about 25 minutes by boat), and beyond, Cala Boadella and the unspoilt coves of Tossa de Mar, with its medieval Vila Vella crowning the sea. With a licensed boat, the Blanes–Tossa route takes about 30-45 minutes of relaxed coastal sailing.',
      seaTitle: 'Sea conditions and winds',
      seaBody: "The southern stretch of the Costa Brava is generally comfortable to navigate in summer. In the morning the sea is usually calm; in the afternoon the garbí may pick up, the south-westerly breeze that ripples the surface slightly. The wind to watch out for is the tramontana, a strong northerly that can get up quickly: always check the marine weather forecast before heading out. With our licensed motorboats, which you skipper with the Licencia de Navegación, you can explore all these coves safely.",
      calasTitle: 'Coves and snorkelling',
      calasBody: 'The coves between Blanes and Tossa have rocky seabeds and crystal-clear waters, ideal for anchoring and snorkelling. Cala Bona, Cala Treumal and Santa Cristina offer sheltered waters; in Lloret, Cala Boadella; and towards Tossa, Cala Llevadó, Cala Giverola and Cala Pola, many accessible only by sea. Remember to anchor on sandy ground (never over the protected posidonia meadows) and let out enough rope for the anchor to hold.',
      seasonTitle: 'Best time to sail',
      seasonBody: 'The sailing season runs from April to October, with departure times from 09:00 to 20:00. July and August offer the warmest and most stable sea, ideal for swimming and snorkelling; June and September are perfect for those seeking quieter coves and golden light. We do not operate outside the season. During the summer months we recommend booking in advance: boat availability and time slots are limited.',
    },
  },
  lastUpdated: {
    label: 'Last updated',
  },
  relatedContent: {
    sectionTitle: "You might also like",
    learnMore: "Learn more",
    types: {
      blog: "Blog",
      actividad: "Activity",
      ubicacion: "Location",
      guia: "Guide",
    },
    items: {
      locationBlanes: [
        { title: "Explore the whole Costa Brava by boat", description: "Routes, coves and destinations from Blanes Port" },
        { title: "The 10 best coves of Blanes by boat", description: "Discover the most beautiful coves reachable only from the sea" },
        { title: "Snorkel boat trip", description: "The best snorkel coves near Blanes" },
        { title: "Jet ski rental without a license", description: "Jet ski circuit and guided excursion from Blanes" },
        { title: "Boat routes from Blanes", description: "5 routes with interactive maps" },
      ],
      locationLloret: [
        { title: "Best Costa Brava coves by boat", description: "The 10 most spectacular coves between Blanes and Tossa" },
        { title: "Sunset boat trip", description: "A sunset experience on a boat" },
        { title: "Licensed boats", description: "Reach Lloret and Tossa at the helm with the titulín" },
        { title: "Scooter rental in Lloret de Mar", description: "Explore the Costa Brava by road, scooters from 45€/day with insurance included" },
        { title: "Jet skis near Lloret", description: "Jet ski circuit and guided tour from Blanes, no licence needed" },
      ],
      locationTossa: [
        { title: "More destinations on the Costa Brava", description: "Discover every Costa Brava route and cove by boat" },
        { title: "Best Costa Brava coves by boat", description: "The 10 most spectacular coves between Blanes and Tossa" },
        { title: "Licensed boats", description: "Reach Tossa in 30 min with our powerful boats" },
        { title: "Boat fishing", description: "Sport fishing in Costa Brava waters" },
        { title: "Jet ski excursion to Tossa", description: "Guided jet ski route from Blanes to Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Boat rental in Blanes", description: "Home port with free parking and every service" },
        { title: "Trip to Lloret de Mar", description: "Spectacular beaches and coves 25 min away by boat" },
        { title: "Sail to Tossa de Mar", description: "Medieval Vila Vella and crystal-clear coves 30-45 min away with a license" },
        { title: "Best Costa Brava coves by boat", description: "The 10 most spectacular coves between Blanes and Tossa" },
      ],
      activitySnorkel: [
        { title: "Best Blanes coves by boat", description: "Coves with crystal-clear water, perfect for snorkelling" },
        { title: "Licensed boats", description: "Snorkelling coves from Blanes to Tossa, with the titulín" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
        { title: "Jet ski circuit", description: "License-free jet ski adrenaline off Blanes" },
      ],
      activityFamilies: [
        { title: "What to bring on a boat", description: "Complete checklist for your day at sea" },
        { title: "Snorkel trip", description: "A perfect activity for kids" },
        { title: "Boat rental prices", description: "Check rates by season" },
      ],
      activitySunset: [
        { title: "Boat routes from Blanes", description: "5 routes with interactive maps" },
        { title: "Best Costa Brava coves by boat", description: "The 10 most spectacular coves between Blanes and Tossa" },
        { title: "Licensed boats", description: "The golden hour from your own motorboat, with the titulín" },
      ],
      activityFishing: [
        { title: "Licensed boats", description: "Powerful boats for fishing spots" },
        { title: "Boat routes from Blanes", description: "Discover the best areas" },
        { title: "Costa Brava boat rental", description: "8 boats available in Blanes" },
        { title: "Jet ski excursion", description: "Guided jet ski route from Blanes to Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "License-free vs licensed boat", description: "Complete comparison guide" },
        { title: "Boats for families", description: "A family day out with the titulín or with a skipper" },
        { title: "What to bring on the boat", description: "Checklist for your day at sea" },
        { title: "Jet ski rental without a license", description: "Jet ski circuit and guided excursion from Blanes" },
      ],
      categoryLicensed: [
        { title: "License-free vs licensed boat", description: "Complete comparison guide" },
        { title: "Boat fishing", description: "Licensed boats for fishing areas" },
        { title: "Trip to Tossa de Mar", description: "Get there in 30 min with a licensed boat" },
        { title: "The Blanes to Tossa boat route", description: "Times, coves and tips for doing it at the helm yourself" },
        { title: "Private excursion with skipper", description: "No licence and no steering: the skipper takes you to Tossa" },
        { title: "Boat Club in Blanes", description: "Sail for a monthly fee. Waiting list open" },
      ],
      jetskiHub: [
        { title: "Jet ski circuit", description: "Ride a license-free jet ski on a supervised circuit off Blanes" },
        { title: "Guided jet ski excursion to Tossa", description: "Guided route from Blanes to Tossa de Mar with a monitor" },
        { title: "eFoil in Blanes", description: "Fly above the water on an electric board, with an instructor and no licence needed" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
      ],
      jetskiCircuito: [
        { title: "Jet ski rental in Blanes", description: "Every license-free jet ski experience" },
        { title: "Guided jet ski excursion to Tossa", description: "Guided route from Blanes to Tossa de Mar with a monitor" },
        { title: "eFoil in Blanes", description: "Fly above the water on an electric board, with an instructor and no licence needed" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
      ],
      jetskiExcursion: [
        { title: "Jet ski rental in Blanes", description: "Every license-free jet ski experience" },
        { title: "License-free jet ski circuit", description: "A first taste on a supervised circuit off Blanes" },
        { title: "Trip to Tossa de Mar", description: "Discover the Vila Vella and its crystal-clear coves" },
        { title: "eFoil in Blanes", description: "Fly above the water on an electric board, with an instructor and no licence needed" },
      ],
      efoilBlanes: [
        { title: "Jet ski rental in Blanes", description: "Every license-free jet ski experience" },
        { title: "Jet ski circuit", description: "Ride a license-free jet ski on a supervised circuit off Blanes" },
        { title: "Guided jet ski excursion to Tossa", description: "Guided route from Blanes to Tossa de Mar with a monitor" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
      ],
      locationMalgrat: [
        { title: "Jet ski rental in Blanes", description: "Jet ski circuit and guided tour, a few minutes from Malgrat" },
        { title: "Jet ski circuit", description: "Ride a license-free jet ski on a supervised circuit off Blanes" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
      ],
      locationSantaSusanna: [
        { title: "Jet ski rental in Blanes", description: "Jet ski circuit and guided tour, a few minutes from Santa Susanna" },
        { title: "Jet ski circuit", description: "Ride a license-free jet ski on a supervised circuit off Blanes" },
        { title: "Boat rental Blanes", description: "Everything about renting a boat in Blanes Port" },
      ],
      scooters: [
        { title: "Boat rental in Lloret de Mar", description: "Spectacular beaches and coves from Blanes harbour" },
        { title: "Licensed boats", description: "Skipper with the titulín, which takes 1 day with no exam" },
        { title: "License-free jet ski rental", description: "Circuit and guided jet ski tour from Blanes" },
        { title: "Trip to Tossa de Mar", description: "Discover the Vila Vella and its crystal-clear coves" },
      ],
      boatClub: [
        { title: "Boat rental in Blanes", description: "Everything about renting a boat at the Port of Blanes" },
        { title: "Licensed boats", description: "Skipper your own boat with the licence" },
        { title: "Boat rental with a skipper", description: "Private excursion with a skipper from the port of Blanes" },
        { title: "Boat licence (Titulín)", description: "What it is and what it lets you sail" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Snorkelling by boat from Blanes: best coves | Costa Brava Rent a Boat',
        seoDescription: "Snorkelling by boat from Blanes in Cala Sant Francesc, Sa Forcanera or Cala Treumal. From 1 October 2026, with the titulín on our motorboats or with a skipper on the private excursion.",
        h1: 'Snorkelling by boat from Blanes',
        intro: "From Blanes harbour, a few minutes at sea take you to coves with crystal-clear waters and rocky seabeds perfect for snorkelling. With the titulín you take one of our motorboats, choose your cove, anchor and dive in at your own pace; without a licence, you go out with a skipper on the private excursion.",
        spotsTitle: 'Best snorkelling coves near Blanes',
        spots: [
          {
            name: 'Cala Sant Francesc (Cala Bona)',
            description: 'A sheltered pine-fringed inlet just outside Blanes, with calm water and rocky sides teeming with life: the best first anchorage for family snorkelling.',
          },
          {
            name: 'Sa Forcanera',
            description: 'A small cove beneath the cliffs of the Marimurtra Botanical Garden, with deep, transparent waters ideal for swimming over rocky seabeds.',
          },
          {
            name: 'Cala Treumal',
            description: 'On the border between Blanes and Lloret, a rocky and sandy seabed that attracts fish; a good anchorage sheltered from the south-westerly wind.',
          },
          {
            name: 'Punta de Santa Anna',
            description: 'Next to the Sant Joan castle, rocky walls dropping into the sea with excellent visibility for watching Mediterranean marine life.',
          },
        ],
        boatsTitle: 'Which boat to choose for snorkelling',
        boatsIntro: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper. With the titulín you take one of our three licensed motorboats, with 6 or 7 seats; on the private excursion with a skipper, for up to 6 people, nobody in the group needs a licence.",
        practicalTitle: 'Practical information',
        practicalBody: "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. All these coves are just a few minutes from the port. Bring your mask and snorkel, sun protection and water. Remember to anchor on sand, never on seagrass meadows.",
        faqTitle: 'Frequently asked questions',
        faq: [
          {
            q: 'Do I need a licence to go snorkelling by boat from Blanes?',
            a: "Yes: from 1 October 2026 you need at least the Licencia de Navegación (titulín) to take the helm, which takes 1 day with no exam. If nobody in the group holds a licence, the private excursion with a skipper takes you to the coves.",
          },
          {
            q: 'Is snorkelling equipment included?',
            a: "We recommend bringing your own mask and snorkel to ensure a comfortable fit. Please note that fuel is not included: it is paid separately according to consumption.",
          },
        ],
        ctaTitle: 'Book your snorkelling trip in Blanes',
        ctaText: "Choose your date and boat, with the titulín or with a skipper, and get ready for the best snorkelling day exploring the coves of Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Snorkelling by boat in Lloret de Mar: Cala Boadella and Cala Banys | Costa Brava Rent a Boat',
        seoDescription: 'Discover the best snorkelling coves in Lloret de Mar by boat from Blanes: Cala Boadella, Cala Banys, Cala dels Frares. Licensed boat, around 25 minutes sailing.',
        h1: 'Snorkelling by boat in Lloret de Mar',
        intro: 'Lloret de Mar hides some of the best coves on the southern Costa Brava, many accessible only by sea. Leaving from Blanes, you reach its rocky corners in around 25 minutes and explore them snorkelling without the beach crowds.',
        spotsTitle: 'Best snorkelling coves in Lloret de Mar',
        spots: [
          {
            name: 'Cala Boadella',
            description: 'One of the prettiest coves in Lloret; its southern rocky end, with clean water, reveals fish as soon as you put your head under.',
          },
          {
            name: 'Cala Banys',
            description: 'A rocky inlet with dark cliffs and deep water, a classic for rock snorkelling with good visibility.',
          },
          {
            name: 'Cala dels Frares',
            description: 'A small pebble cove surrounded by vertical walls, a Mediterranean marine life refuge ideal for slow swimming.',
          },
          {
            name: 'Santa Cristina',
            description: 'A wide sandy cove with rocky ends; the sides offer easy, safe snorkelling, perfect for beginners.',
          },
        ],
        boatsTitle: 'Which boat to choose to reach Lloret',
        boatsIntro: "To reach the coves of Lloret you need one of our licensed boats, which you skipper with the titulín, or the private excursion with a skipper. They cover the journey from Blanes in around 25 minutes and give you the freedom to visit several coves in one trip.",
        practicalTitle: 'Practical information',
        practicalBody: 'Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. The journey to Lloret\'s coves is around 25 minutes of calm sailing hugging the coast. Bring your mask and snorkel, sun protection and water. Anchor on sand, never on seagrass meadows.',
        faqTitle: 'Frequently asked questions',
        faq: [
          {
            q: 'How long does it take to get from Blanes to Lloret\'s coves by boat?',
            a: 'Around 25 minutes of calm sailing along the coast, depending on the cove and sea conditions.',
          },
          {
            q: 'Which coves in Lloret are best for snorkelling?',
            a: 'Cala Boadella, Cala Banys and Cala dels Frares stand out for their rocky seabeds and water transparency.',
          },
        ],
        ctaTitle: 'Book your snorkelling trip in Lloret de Mar',
        ctaText: 'Choose your date and licensed boat, and discover Lloret\'s snorkelling coves departing from Blanes.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Snorkelling by boat in Tossa de Mar: pristine coves and protected waters | Costa Brava Rent a Boat',
        seoDescription: 'Go snorkelling in the clear waters of Tossa de Mar: La Mar Menuda, Cala Giverola, Cala Pola. Licensed boat departure from Blanes, 30-45 minutes sailing.',
        h1: 'Snorkelling by boat in Tossa de Mar',
        intro: 'Tossa de Mar is one of the best snorkelling destinations on the Costa Brava: part of its coastline is protected, with rocky seabeds and meadows brimming with life. From Blanes it\'s around 30-45 minutes sailing with a licensed boat to its most pristine coves.',
        spotsTitle: 'Best snorkelling coves in Tossa de Mar',
        spots: [
          {
            name: 'La Mar Menuda',
            description: 'Next to the old town, a bay with sheltered waters and a rocky seabed highly valued by divers and snorkelling enthusiasts for its rich marine life.',
          },
          {
            name: 'Cala Giverola',
            description: 'A deep cove nestled between mountains, with exceptionally clear water and rocky walls perfect for swimming whilst watching fish.',
          },
          {
            name: 'Cala Pola',
            description: 'A protected natural area north of Tossa, with a rocky and sandy seabed and excellent transparency.',
          },
          {
            name: 'Cala Futadera',
            description: 'An unspoilt cove with no road access, only by sea or footpath; clean, calm waters, an exclusive snorkelling anchorage.',
          },
        ],
        boatsTitle: 'Which boat to choose to reach Tossa',
        boatsIntro: "Tossa is 30-45 minutes from Blanes on one of our licensed boats, which you skipper with the titulín, or on the private excursion with a skipper. They let you spend the day exploring several coves.",
        practicalTitle: 'Practical information',
        practicalBody: 'Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. The sail to Tossa takes 30-45 minutes; that\'s why it\'s best to book 4 hours or more to enjoy the destination without rushing. Bring your mask and snorkel, sun protection and water. Respect protected areas and anchor only on sand.',
        faqTitle: 'Frequently asked questions',
        faq: [
          {
            q: 'Can you go from Blanes to Tossa in a licence-free boat?',
            a: "No. From 1 October 2026 you need at least the Licencia de Navegación (titulín) to rent; with it you reach Tossa in 30-45 minutes from Blanes. Without a licence, you can go with a skipper on the private excursion.",
          },
          {
            q: 'Why is Tossa good for snorkelling?',
            a: 'Part of its coastline is protected, with very well-preserved rocky seabeds and meadows; coves like La Mar Menuda or Giverola offer excellent visibility.',
          },
        ],
        ctaTitle: 'Book your snorkelling trip in Tossa de Mar',
        ctaText: 'Choose your date and licensed boat, and spend the day exploring Tossa\'s protected coves departing from Blanes.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Snorkelling by boat along the Costa Brava: best coves from Blanes | Costa Brava Rent a Boat',
        seoDescription: "Explore by boat the best snorkelling coves on the southern Costa Brava, from Blanes to Tossa de Mar, with the titulín on our motorboats or with a skipper on the private excursion.",
        h1: 'Snorkelling by boat along the Costa Brava',
        intro: 'The southern stretch of the Costa Brava, from Blanes to Tossa de Mar, is home to dozens of coves with rocky seabeds and transparent waters ideal for snorkelling. From Blanes harbour you can choose between a short trip to the nearest coves or a full day touring the coast.',
        spotsTitle: 'Essential snorkelling coves on the southern Costa Brava',
        spots: [
          {
            name: 'Cala Sant Francesc (Blanes)',
            description: "The most accessible, sheltered and family-friendly cove: the perfect starting point, just a few minutes from the port.",
          },
          {
            name: 'Cala Boadella (Lloret)',
            description: 'A rocky corner with clean water, one of the best snorkelling anchorages on the middle section of the coast.',
          },
          {
            name: 'Cala Giverola (Tossa)',
            description: 'A deep cove with crystal-clear waters between mountains, already at the northern end of the route.',
          },
          {
            name: 'Cala Pola (Tossa)',
            description: 'A protected natural area with a rocky and sandy seabed, a reward for those who make the full crossing.',
          },
        ],
        boatsTitle: 'Which boat to choose depending on how far you want to go',
        boatsIntro: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper. Our licensed motorboats give you the range to visit coves in Blanes, Lloret and Tossa in one day; on the private excursion, our skipper plans the route.",
        practicalTitle: 'Practical information',
        practicalBody: "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. With a licensed boat you reach Lloret in around 25 minutes and Tossa in 30-45 minutes. Bring your mask and snorkel, sun protection and water. Always anchor on sand, never on seagrass.",
        faqTitle: 'Frequently asked questions',
        faq: [
          {
            q: 'Which section of the Costa Brava can I cover in one trip?',
            a: "With a licensed boat or the private excursion with a skipper you can visit coves in Blanes, Lloret and Tossa in one day.",
          },
          {
            q: 'What\'s the best time for snorkelling?',
            a: 'From June to September the sea is warmer and clearer; July and August offer the best conditions, and June or September, quieter coves.',
          },
        ],
        ctaTitle: 'Book your snorkelling route along the Costa Brava',
        ctaText: 'Choose your boat depending on how far you want to go and discover the best coves on the coast departing from Blanes.',
      },
      families__locationBlanes: {
        seoTitle: "Family boat rental in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "A family day out on the water from Blanes: peaceful coves, shallow water and roomy, stable boats for up to 7 people. With the titulín or with a skipper on the private excursion.",
        h1: "Family boat rental in Blanes",
        intro:
          "A family day on the water from Blanes harbour is one of the best things to do on the Costa Brava: sheltered coves just minutes away, calm water where children can swim safely, and roomy, stable boats. With the titulín you take the helm; with a skipper, all you have to do is enjoy yourselves.",
        spotsTitle: "Best family-friendly coves near Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "A sandy cove sheltered by pine trees, with calm, shallow water at the shoreline: the favourite for families with small children." },
          { name: "Cala Treumal", description: "A small sand-and-rock cove between Blanes and Lloret, sheltered from the wind, ideal for anchoring and swimming without any swell." },
          { name: "Bahía de Blanes and Sa Palomera", description: "The large beach of Blanes beside the Sa Palomera rock, with amenities nearby and open but calm waters for a first dip without straying far from the harbour." },
        ],
        boatsTitle: "Which boat to choose for a family trip",
        boatsIntro:
          "For families we recommend spacious, stable boats with 6 or 7 seats. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper on the private excursion, where nobody in the group needs a licence.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. We carry life jackets in all sizes, including children's. Bring sun protection, a cap, water and some snacks. The coves near Blanes are just a few minutes from the port.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Is it safe to go out on a boat with children?", a: "Yes. We carry children's life jackets, the nearby coves are calm and shallow, and we explain how to handle the boat and stay safe before setting off." },
          { q: "Do I need a licence for a family trip from Blanes?", a: "Yes: from 1 October 2026 whoever takes the helm needs at least the Licencia de Navegación (titulín), which takes 1 day with no exam. If nobody in the family holds a licence, the private excursion with a skipper is the option: our skipper handles the boat." },
        ],
        ctaTitle: "Book your family boat day in Blanes",
        ctaText: "Choose a date and a boat, and enjoy a day at sea with your loved ones departing from Blanes harbour.",
      },
      families__locationLloret: {
        seoTitle: "Family boat rental in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "A family boat day in Lloret de Mar departing from Blanes (~25 min with a licensed boat): sandy beaches, calm coves and roomy boats for up to 7 people.",
        h1: "Family boat rental in Lloret de Mar",
        intro:
          "Lloret de Mar combines wide sandy beaches and sheltered coves, perfect for a family day out. Departing from Blanes you arrive in about 25 minutes of calm sailing and can explore its beaches with the freedom to anchor wherever you like.",
        spotsTitle: "Best beaches and coves for families in Lloret",
        spots: [
          { name: "Santa Cristina", description: "A wide beach of fine sand with calm waters and amenities nearby, one of the most comfortable in the area for going with children." },
          { name: "Cala Boadella", description: "A sand-and-rock cove surrounded by pines, with clean water and sheltered spots ideal for family swimming." },
          { name: "Platja de Fenals", description: "A wide, sheltered beach with a gentle slope, perfect for anchoring nearby and spending the day with the little ones." },
        ],
        boatsTitle: "Which boat to choose to reach Lloret as a family",
        boatsIntro:
          "Lloret lies beyond the 2-mile range, so you get there with one of our licensed boats. They are roomy and stable (the Pacific Craft 625 takes up to 7 people) and cover the trip from Blanes in about 25 minutes.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. The trip to Lloret is about 25 minutes. We carry life jackets in all sizes; bring sun protection, a cap, water and some snacks.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "How long does it take from Blanes to Lloret by boat?", a: "About 25 minutes of calm sailing along the coast with a licensed boat." },
          { q: "Which beach in Lloret is best with children?", a: "Santa Cristina and Fenals, for their sand, calm waters and nearby amenities." },
        ],
        ctaTitle: "Book your family boat day in Lloret",
        ctaText: "Choose a date and a licensed boat, and enjoy Lloret's beaches as a family departing from Blanes.",
      },
      families__locationTossa: {
        seoTitle: "Family boat rental in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "A family boat day in Tossa de Mar from Blanes (30-45 min with a licensed boat): the Platja Gran, sheltered coves and roomy boats for up to 7 people.",
        h1: "Family boat rental in Tossa de Mar",
        intro:
          "Tossa de Mar offers families an unforgettable picture: the medieval Vila Vella above the sea and coves of clear water. From Blanes it's about 30-45 minutes of sailing with a licensed boat, ideal for a full-day excursion.",
        spotsTitle: "Best beaches and coves for families in Tossa",
        spots: [
          { name: "Platja Gran de Tossa", description: "The main beach, sandy and at the foot of the castle; calm waters and all the amenities for a comfortable day with children." },
          { name: "La Mar Menuda", description: "A sheltered bay next to the old town, with calm waters, perfect for anchoring and swimming as a family." },
          { name: "Cala Llevadó", description: "A natural setting of pines and crystal-clear water; a quieter cove for those looking to get away from the crowds." },
        ],
        boatsTitle: "Which boat to choose to reach Tossa as a family",
        boatsIntro:
          "Tossa is 30-45 minutes from Blanes on one of our licensed boats, spacious and for up to 7 people, which you skipper with the titulín; you can also go with a skipper on the private excursion. It's best to book half-day durations or longer.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. The sailing time to Tossa is 30-45 minutes. We carry life jackets in all sizes; bring sun protection, a cap, water and food for the day.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Can I go to Tossa as a family with a licence-free boat?", a: "No. From 1 October 2026 you need at least the Licencia de Navegación (titulín) to rent; with it you reach Tossa in 30-45 minutes from Blanes. Without a licence, you can go with a skipper on the private excursion." },
          { q: "Is it a good plan for a full day?", a: "Yes: given the distance, it's best to book a half day or a full day and combine the Platja Gran with a nearby cove." },
        ],
        ctaTitle: "Book your family boat day in Tossa",
        ctaText: "Choose a date and a licensed boat, and enjoy a family day in Tossa de Mar departing from Blanes.",
      },
      families__locationCostaBrava: {
        seoTitle: "Family boat rental along the Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "A family boat day along the southern Costa Brava from Blanes: calm coves and sandy beaches from Blanes to Tossa, with the titulín on our motorboats or with a skipper on the private excursion.",
        h1: "Family boat rental along the Costa Brava",
        intro:
          "The southern Costa Brava, from Blanes to Tossa de Mar, is made to be enjoyed as a family: sheltered coves, sandy beaches and calm water. From Blanes harbour you can choose between a short trip to the nearby coves or a day exploring the coast.",
        spotsTitle: "Must-see family coves and beaches",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "The most accessible and sheltered, just a few minutes from the port: the perfect plan to start out with children." },
          { name: "Santa Cristina (Lloret)", description: "A large sandy beach with amenities and calm waters, on the middle section of the coast." },
          { name: "Platja Gran de Tossa", description: "Sand at the foot of the medieval Vila Vella, the reward for those who make the full crossing with a licensed boat." },
        ],
        boatsTitle: "Which boat to choose depending on how far you want to go",
        boatsIntro:
          "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper. Our licensed motorboats, spacious and for up to 7 people, reach Lloret and Tossa; the private excursion with a skipper takes up to 6 people.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. With a licensed boat you reach Lloret in around 25 minutes and Tossa in 30-45 minutes. We carry life jackets in all sizes.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "How much of the coast can we cover as a family in one day?", a: "With a licensed boat or the private excursion with a skipper, the coves of Blanes, Lloret and Tossa in a single day." },
          { q: "What's the best time of year to go with children?", a: "From June to September, with the sea warmer and calmer; July and August offer the best swimming conditions." },
        ],
        ctaTitle: "Book your family boat day along the Costa Brava",
        ctaText: "Choose your boat depending on how far you want to go and enjoy the coast as a family departing from Blanes.",
      },
      sunset__locationBlanes: {
        seoTitle: "Sunset boat trip in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Sail in the late afternoon from Blanes and enjoy the golden light over the coast, the Sa Palomera rock and the bay. A relaxed boat trip, with the titulín or with a skipper.",
        h1: "Sunset boat trip in Blanes",
        intro:
          "In the late afternoon, when the light turns golden, the Blanes coast shows its most beautiful side from the sea. A relaxed boat trip departing from Blanes harbour to watch the Sa Palomera rock and the cliffs catch fire with the last rays of sun.",
        spotsTitle: "Best spots for sunset near Blanes",
        spots: [
          { name: "Sa Palomera", description: "The rock that marks the start of the Costa Brava; in the low light, its silhouette and the bay of Blanes take on warm tones." },
          { name: "Acantilados de Marimurtra", description: "The rocky walls below the Botanical Garden, especially photogenic when the sun grazes the coast." },
          { name: "Bahía de Blanes", description: "Calm waters in front of the town, perfect for anchoring, toasting and watching the harbour lights come on." },
        ],
        boatsTitle: "Which boat to choose for the sunset",
        boatsIntro:
          "For the sunset we recommend a short, relaxed outing near Blanes. From 1 October 2026 you rent one of our motorboats with the Licencia de Navegación (obtained in 1 day, no exam), or go out with a skipper on the private excursion.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, with departures until 20:00 from Blanes harbour; the late-afternoon slot offers the best light. On the Costa Brava the sun sets behind the coast, so you'll enjoy the golden light and the lit-up cliffs more than a sunset over the water. Bring a light jacket: it cools down as evening falls.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "What time is the sunset departure?", a: "We operate until 20:00; the last slot of the afternoon offers the golden light. We recommend booking 1 or 2 hours at the end of the day." },
          { q: "Do I need a licence?", a: "Yes: from 1 October 2026 you need at least the Licencia de Navegación (titulín), which takes 1 day with no exam. Without a licence, you can go out with a skipper on the private excursion." },
        ],
        ctaTitle: "Book your sunset trip in Blanes",
        ctaText: "Choose a date and a boat, and enjoy the golden hour at sea departing from Blanes harbour.",
      },
      sunset__locationLloret: {
        seoTitle: "Sunset boat trip in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Sunset boat trip in Lloret de Mar departing from Blanes (~25 min with a licensed boat): golden light over the Cala Banys cliffs and the Lloret castle.",
        h1: "Sunset boat trip in Lloret de Mar",
        intro:
          "The coast of Lloret de Mar, with its cliffs and its castle above the sea, becomes spectacular in the late afternoon. Departing from Blanes in about 25 minutes with a licensed boat, you arrive in time for the best light of the day.",
        spotsTitle: "Best spots for sunset in Lloret",
        spots: [
          { name: "Cala Banys", description: "Dark cliffs and rocky corners that, in the low light, offer one of the most dramatic scenes in the area." },
          { name: "Castell d'en Plaja", description: "The iconic castle above Lloret beach, lovely seen from the sea when it lights up as evening falls." },
          { name: "Santa Cristina", description: "A wide, sheltered cove, ideal for anchoring calmly and watching the golden light wash over the pines." },
        ],
        boatsTitle: "Which boat to choose to reach Lloret at sunset",
        boatsIntro:
          "Lloret lies beyond the 2 miles, so the trip is made with one of our licensed boats, comfortable and with a good sundeck. They cover the trip from Blanes in about 25 minutes.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, with departures until 20:00 from Blanes harbour. On the Costa Brava the sun sets behind the coast: you'll enjoy the golden light over the cliffs and the castle more than a sunset over the sea. Bring a light jacket for the return.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "How long does it take from Blanes to Lloret at sunset?", a: "About 25 minutes with a licensed boat; it's best to set off with time to spare to make the most of the best light." },
          { q: "Can you see the sun set over the sea?", a: "On this coast the sun sets behind the land, not over the water; the beautiful part is the golden light and the lit-up cliffs and castle." },
        ],
        ctaTitle: "Book your sunset trip in Lloret",
        ctaText: "Choose a date and a licensed boat, and experience the golden hour along the Lloret coast departing from Blanes.",
      },
      sunset__locationTossa: {
        seoTitle: "Sunset boat trip in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Sunset boat trip in Tossa de Mar from Blanes (30-45 min with a licensed boat): the medieval Vila Vella lit up and the golden light over the coves.",
        h1: "Sunset boat trip in Tossa de Mar",
        intro:
          "Few images of the Costa Brava match the Vila Vella of Tossa de Mar lit up at dusk, seen from the sea. From Blanes it's about 30-45 minutes of sailing with a licensed boat to reach this unique setting.",
        spotsTitle: "Best spots for sunset in Tossa",
        spots: [
          { name: "Vila Vella", description: "The medieval walls above the sea, which glow with warm tones as evening falls: the most iconic image of Tossa." },
          { name: "La Mar Menuda", description: "A sheltered bay next to the old town, perfect for anchoring and admiring the coast in the low light." },
          { name: "Cala Giverola", description: "A deep cove between mountains, with calm waters, ideal for a serene anchorage before the return." },
        ],
        boatsTitle: "Which boat to choose to reach Tossa at sunset",
        boatsIntro:
          "For the trip to Tossa we use our licensed boats, comfortable and with a good sundeck, which you skipper with the titulín; you can also go with a skipper on the private excursion. The trip from Blanes is 30-45 minutes.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, with departures until 20:00 from Blanes harbour. Given the distance (30-45 min), plan your departure to make the most of the last light and a relaxed return. On this coast the sun sets behind the land: what's spectacular is the lit-up Vila Vella. Bring a light jacket.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Is there time to go to Tossa and back at sunset?", a: "Yes, with planning: it's 30-45 minutes each way, so it's best to book several hours and set off with time to spare." },
          { q: "What makes the sunset in Tossa special?", a: "The medieval Vila Vella above the sea, which lights up at dusk and looks unique from the boat." },
        ],
        ctaTitle: "Book your sunset trip in Tossa",
        ctaText: "Choose a date and a licensed boat, and admire the lit-up Vila Vella from the sea departing from Blanes.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Sunset boat trip along the Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Sunset boat trip along the southern Costa Brava from Blanes: golden light over cliffs, coves and the Vila Vella of Tossa. With the titulín on our motorboats or with a skipper on the private excursion.",
        h1: "Sunset boat trip along the Costa Brava",
        intro:
          "The southern Costa Brava, from Blanes to Tossa, offers a succession of cliffs, coves and villages in the late afternoon that light up with the golden light. From Blanes harbour you can choose between a short trip nearby or a longer outing along the coast.",
        spotsTitle: "Best spots along the coast at sunset",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "The rock that opens the Costa Brava, just a few minutes from the port: the simplest plan for the golden hour." },
          { name: "Cala Banys (Lloret)", description: "Dramatic cliffs that stand out in the low light, on the middle section of the coast." },
          { name: "Vila Vella (Tossa)", description: "The medieval walls lit up above the sea, the reward of the full crossing with a licensed boat." },
        ],
        boatsTitle: "Which boat to choose depending on how far you want to go",
        boatsIntro:
          "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or go out with a skipper. With our licensed motorboats you cover the stretch to Lloret and Tossa; on the private excursion, our skipper takes you.",
        practicalTitle: "Practical information",
        practicalBody:
          "Season from April to October, with departures until 20:00 from Blanes harbour. On this coast the sun sets behind the land: you'll enjoy the golden light and the lit-up villages and cliffs. With a licensed boat you reach Lloret or Tossa. Bring a light jacket.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Where do you see the best sunset from the boat?", a: "Near Blanes, Sa Palomera; on the full stretch, the lit-up Vila Vella of Tossa is the most spectacular." },
          { q: "Do I need a licensed boat?", a: "Yes: from 1 October 2026 all our rental boats are skippered with at least the Licencia de Navegación (titulín). If you don't hold a licence, go out with a skipper on the private excursion." },
        ],
        ctaTitle: "Book your sunset trip along the Costa Brava",
        ctaText: "Choose your boat depending on how far you want to go and chase the golden hour departing from Blanes.",
      },
      fishing__locationBlanes: {
        seoTitle: "Boat rental for fishing in Blanes | Costa Brava Rent a Boat",
        seoDescription:
          "Go fishing by boat from Blanes with our licensed boats. Waters and rocky seabeds off the coast. You need a recreational fishing licence; we'll inform you.",
        h1: "Boat rental for fishing in Blanes",
        intro:
          "Heading out fishing by boat from Blanes harbour is a great way to enjoy the sea of the Costa Brava. We rent you a licensed boat to reach the waters and seabeds close to the coast for a day of recreational fishing.",
        spotsTitle: "Fishing areas near Blanes",
        spots: [
          { name: "Aguas frente a Sa Palomera", description: "The area around the rock, with rocky seabeds where rock fishing is common a short distance from the harbour." },
          { name: "Fondos rocosos de la costa de Blanes", description: "Stretches of rock and sand off the coastline, accessible for a relaxed half-day outing." },
          { name: "Zona exterior de la bahía", description: "Slightly deeper waters for those looking to try their luck beyond the shelter of the bay, always within the regulations." },
        ],
        boatsTitle: "Which boat to choose for fishing",
        boatsIntro:
          "For fishing we use our licensed boats, which you skipper with the titulín: they have the range to move between fishing areas and spend the day in comfort.",
        practicalTitle: "Practical information and regulations",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. To fish you need the Catalan recreational fishing licence, which is the customer's responsibility. Respect minimum sizes, protected species and regulated areas. Fishing equipment is not included.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Do I need a licence to fish from the boat?", a: "Yes. Recreational fishing in Catalonia requires a licence, which the customer arranges and provides. The boat rental does not include it." },
          { q: "Does the boat come with fishing equipment?", a: "No, fishing equipment is not included; we rent you the licensed boat for your outing." },
        ],
        ctaTitle: "Book your fishing trip in Blanes",
        ctaText: "Choose a date and a licensed boat, and get ready for your day of recreational fishing departing from Blanes harbour.",
      },
      fishing__locationLloret: {
        seoTitle: "Boat rental for fishing in Lloret de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Recreational fishing by boat in Lloret de Mar from Blanes (~25 min with a licensed boat). Rocky seabeds off the coast. Fishing licence is the customer's responsibility.",
        h1: "Boat rental for fishing in Lloret de Mar",
        intro:
          "The coast of Lloret de Mar, with its cliffs and rocky seabeds, offers good areas for recreational fishing. Departing from Blanes with a licensed boat you arrive in about 25 minutes and have the range to move between spots.",
        spotsTitle: "Fishing areas near Lloret",
        spots: [
          { name: "Fondos de Cala Banys", description: "A stretch of cliffs and rock where rock fishing is common, off the coast of Lloret." },
          { name: "Aguas de Fenals", description: "A slightly more open area next to the Fenals point, to try different techniques during a day out." },
          { name: "Litoral entre Lloret y Tossa", description: "A rocky, little-developed coast with interesting seabeds, always respecting the regulated areas." },
        ],
        boatsTitle: "Which boat to choose to reach Lloret for fishing",
        boatsIntro:
          "Lloret lies beyond the 2 miles, so you get there with one of our licensed boats, with the range to move between fishing areas. The trip from Blanes is about 25 minutes.",
        practicalTitle: "Practical information and regulations",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. You need the Catalan recreational fishing licence (the customer's responsibility). Respect minimum sizes, protected species and regulated areas. Fishing equipment is not included.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "How long does it take from Blanes to Lloret by boat?", a: "About 25 minutes with a licensed boat, the ones we use for fishing outings." },
          { q: "Do I need a fishing licence?", a: "Yes, the Catalan recreational fishing licence is provided by the customer; the boat rental does not include it." },
        ],
        ctaTitle: "Book your fishing trip in Lloret",
        ctaText: "Choose a date and a licensed boat, and get ready for your day of fishing off Lloret departing from Blanes.",
      },
      fishing__locationTossa: {
        seoTitle: "Boat rental for fishing in Tossa de Mar | Costa Brava Rent a Boat",
        seoDescription:
          "Recreational fishing by boat near Tossa de Mar from Blanes (30-45 min with a licensed boat). Note: part of the coastline is a protected reserve where fishing is restricted.",
        h1: "Boat rental for fishing in Tossa de Mar",
        intro:
          "The waters of Tossa de Mar are famous for their richness, largely thanks to their protection. From Blanes it's about 30-45 minutes with a licensed boat, but it's worth keeping firmly in mind that part of this coastline is a protected area where fishing is restricted.",
        spotsTitle: "Fishing areas and protected zones in Tossa",
        spots: [
          { name: "Aguas exteriores a la reserva", description: "Recreational fishing is only possible outside the protected areas; check the current limits before casting." },
          { name: "Litoral entre Lloret y Tossa", description: "Stretches of rock outside the protected area where rock fishing is allowed with a licence." },
          { name: "Reserva marina de Tossa (protected)", description: "A stretch of its coastline is protected and fishing is restricted or prohibited: always respect it." },
        ],
        boatsTitle: "Which boat to choose to reach Tossa",
        boatsIntro:
          "The trip to Tossa is made with one of our licensed boats, with the range for a full day. The trip from Blanes is 30-45 minutes.",
        practicalTitle: "Practical information and regulations",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. Part of the Tossa coastline is a protected area where fishing is restricted: respect its limits. You need the Catalan recreational fishing licence (the customer's responsibility) and you must respect sizes and species. Fishing equipment is not included.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "Can you fish in Tossa de Mar?", a: "Only outside the protected areas and with a recreational fishing licence. Part of the coastline is a reserve where fishing is restricted or prohibited." },
          { q: "Can you get there with a licence-free boat?", a: "No. From 1 October 2026 you need at least the Licencia de Navegación (titulín) to rent; with it you get there in 30-45 minutes from Blanes." },
        ],
        ctaTitle: "Book your fishing trip near Tossa",
        ctaText: "Choose a date and a licensed boat, respect the protected areas and get ready for your day of fishing departing from Blanes.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Boat rental for fishing along the Costa Brava | Costa Brava Rent a Boat",
        seoDescription:
          "Recreational fishing by boat along the southern Costa Brava from Blanes. Licensed boats to move between areas. Fishing licence is the customer's responsibility; respect the protected zones.",
        h1: "Boat rental for fishing along the Costa Brava",
        intro:
          "The southern Costa Brava, from Blanes to Tossa, alternates rocky seabeds, headlands and open waters that make it a good recreational fishing destination. From Blanes harbour we rent you a licensed boat to move between the different areas.",
        spotsTitle: "Fishing areas on the southern Costa Brava",
        spots: [
          { name: "Aguas frente a Blanes", description: "Rocky seabeds near the harbour, the simplest starting point for a half-day outing." },
          { name: "Litoral de Lloret", description: "Cliffs and rock around Cala Banys and Fenals, with good rock-fishing areas." },
          { name: "Costa de Tossa (with protected reserve)", description: "Rich waters, but with a protected strip where fishing is restricted: fish only outside it." },
        ],
        boatsTitle: "Which boat to choose for fishing along the coast",
        boatsIntro:
          "For fishing we use licensed boats, with the range needed to travel the coast between areas. The Licencia de Navegación (titulín), which takes 1 day with no exam, is all you need.",
        practicalTitle: "Practical information and regulations",
        practicalBody:
          "Season from April to October, departures from 09:00 to 20:00 from Blanes harbour. You need the Catalan recreational fishing licence (the customer's responsibility). Respect minimum sizes, protected species and, especially, the regulated areas such as the Tossa reserve. Fishing equipment is not included.",
        faqTitle: "Frequently asked questions",
        faq: [
          { q: "What do I need to fish from the boat?", a: "The Catalan recreational fishing licence, provided by the customer, and to respect the regulations on sizes, species and protected areas." },
          { q: "Where can you fish on the southern Costa Brava?", a: "On the rocky seabeds off Blanes and Lloret, always outside the protected areas such as part of the Tossa coastline." },
        ],
        ctaTitle: "Book your fishing trip along the Costa Brava",
        ctaText: "Choose your licensed boat, respect the regulations and protected areas, and get ready for your day of fishing departing from Blanes.",
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Nautical Glossary · Boat Rental Costa Brava | Costa Brava Rent a Boat',
      description: 'Glossary of essential nautical terms: LNB, PER, PNB, knots, nautical miles, length, anchoring, coves and boat parts. Practical dictionary for renting a boat in Blanes.',
      keywords: 'nautical glossary, what is LNB, what is PER, what is PNB, nautical miles, knots, length, anchoring, boat glossary',
    },
    breadcrumbName: 'Nautical Glossary',
    h1: 'Nautical Glossary',
    intro: '{count} essential terms for renting a boat on the Costa Brava. Licenses, units of measurement, boat parts and marine vocabulary.',
    filterAll: 'All',
    ctaTitle: 'Ready to rent your boat?',
    ctaDesc: "Now that you know the terminology, choose your boat to explore the Costa Brava: with the titulín or with a skipper.",
    ctaFleet: 'View the fleet',
    ctaFaq: 'Frequently asked questions',
    schemaName: 'Nautical glossary · Costa Brava boat rental',
    schemaDescription: 'Definitions of essential nautical terms for renting a boat on the Costa Brava: licenses, units of measurement, boat parts and marine terminology.',
    categories: {
      titulacion: 'Licenses',
      unidad: 'Units of measurement',
      accion: 'Actions',
      parte: 'Boat and coast parts',
      equipamiento: 'Equipment',
      seguridad: 'Safety on board',
      meteo: 'Weather and sea',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Minimum Spanish nautical license recognized by RD 875/2014. Allows you to operate vessels up to 6 metres in length, with engine suitable for the hull and up to 2 nautical miles from the coast, during daylight hours. This is the minimum license required for the licensed boats in our fleet (Mingolla Brava 19, Trimarchi 57S and Pacific Craft 625). No exam: the authorised nautical school certifies the training and issues the licence under its own responsibility.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Spanish nautical license higher than the LN. Allows you to operate vessels up to 8 metres in length and up to 5 miles from the coast. Recommended for those wanting more flexibility in range. Valid for life after passing the theory exam + practical course.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Spanish nautical license higher than the LNB. Allows you to operate vessels up to 15 metres in length and up to 12 miles from the coast. Requires theory exam + navigation practice + radio communications.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Old nautical license replaced in 2014 by the LNB. Allows you to operate vessels up to 8 metres up to 5 miles. Those who hold it remain valid without needing to update to LNB.',
        category: 'titulacion',
      },
      {
        term: 'Milla náutica',
        definition: 'International maritime distance unit equivalent to 1,852 metres (1.852 km). Unlicensed boats in Spain can navigate up to a maximum of 2 nautical miles from the coast (3.7 km).',
        category: 'unidad',
      },
      {
        term: 'Nudo',
        definition: 'Maritime speed unit equivalent to 1 nautical mile per hour (1.852 km/h). Unlicensed boats are limited to 5 knots (9.3 km/h). Licensed boats can reach much higher speeds.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Total length of the boat, measured from bow to stern. Unit: metres. In Spain, length determines the minimum nautical license: up to 5m may not require a license, up to 8m requires LNB, up to 15m requires PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Maximum width of the boat, measured from one side to the other at its widest point. Unit: metres. Together with length, it defines the stability and space available on board.',
        category: 'unidad',
      },
      {
        term: 'CV (caballos de vapor)',
        definition: 'Marine engine power unit. Unlicensed boats in Spain are limited to 15 HP. Licensed boats typically have 40-150 HP, allowing faster navigation and greater range.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'The act of stopping the boat by dropping the anchor to the seabed to keep it stationary in a cove or area without mooring. Requires choosing a sandy (not rocky) bottom, releasing enough line (3-4 times the depth) and checking that the anchor holds.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Small sheltered inlet on the coast, typically surrounded by cliffs or vegetation. On the Costa Brava there are dozens of coves accessible only by sea, with crystal-clear waters and rocky bottoms ideal for snorkelling.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Port facility for recreational vessels with moorings, fuel services, water, electricity and dry dock. Blanes Marina (Girona) is the main nautical marina on the southern Costa Brava.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Front part of the boat, opposite the stern. On recreational boats it usually has the main sundeck and the white navigation light.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Rear part of the boat, opposite the bow. Houses the outboard motor, the bathing ladder and typically the central table area.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Right side of the boat looking from stern to bow. Identified by the green navigation light. Golden rule: \'Starboard = right\'.',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Left side of the boat looking from stern to bow. Identified by the red navigation light.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Folding awning that covers the boat's cockpit providing shade. Essential for boating with children or in summer.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Padded area of the boat for sunbathing, typically at the bow or stern. Premium boats have double sundecks (bow and stern).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Central area of the boat where the seats, helm station and table are located. It\'s the operational space of the boat while underway.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Spanish nautical license higher than PER. Allows you to operate vessels up to 24 metres in length and up to 150 miles from the coast. Extends PER with navigation, meteorology and technical English. Not needed for any boat in our fleet, but is the reference for offshore navigation.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Depth a boat needs to float without touching the bottom, measured from the waterline to the lowest point of the keel or propeller. Unit: metres. Light recreational vessels have shallow drafts, allowing them to approach shallow coves.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Direction the boat is sailing, measured in degrees (0° to 360°) from north: 0°/360° north, 90° east, 180° south, 270° west. Maintaining a steady course is the basis of navigation between Blanes and the Costa Brava coves.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'Distance covered or navigation carried out in one day. In coastal recreational boating it\'s used colloquially to refer to the outing or full day at sea.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Old depth unit equivalent to 1.8288 metres (6 feet). Still appears on some nautical charts and among sailors to refer to depth or the length of line released when anchoring.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Manoeuvre of approaching and mooring the boat to a quay, pontoon or jetty. Requires controlling speed, anticipating wind and current and protecting the hull with fenders.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'Releasing the lines that secure the boat to the mooring to begin navigation; the opposite of mooring. Colloquially, \'cast off\' is equivalent to setting sail.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'Changing the boat\'s course by turning the bow to one side. Also describes the complete turn to reverse the direction of travel.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Weathering bad weather or heavy seas by keeping the boat with the bow or bow quarter to the waves at low speed, to minimize rolling and wave impacts.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Engine commands. \'Go ahead\' is propelling the boat forward; \'go astern\' (or reverse) is propelling it backwards. Essential in port manoeuvres and when anchoring.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'Pointing the boat\'s bow towards a specific point: the waves, wind or desired course. Heading into the sea is the basic technique for safe navigation when there are waves.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Longitudinal piece at the base of the hull that provides stability and rigidity to the boat and reduces lateral drift. On light motorboats it\'s not very pronounced.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Body or floating structure of the boat, which keeps it afloat and supports the rest of the elements. Most common in recreational boating is fibreglass; there are also aluminium or wooden ones.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Movable piece located under the stern which, when turned, deflects the water flow and makes the boat change course. It\'s controlled with the wheel or tiller at the helm station.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Rotating bladed piece that, powered by the engine, propels the boat by displacing water. On outboard motors it\'s integrated into the engine\'s lower unit.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Area of the boat\'s side near the bow, between it and the beam. We speak of port or starboard bow; \'sea on the bow\' is the waves coming from that area.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Area of the boat\'s side near the stern, between the beam and stern. We speak of port or starboard quarter.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Line where the water surface touches the hull with the boat afloat and with its normal load. Separates the underwater body (submerged) from the topsides (emerged).',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Metal piece dropped to the seabed, attached to the boat by chain or line, to anchor and maintain position. The grapnel is a type of light multi-fluked anchor common on small boats.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Nautical name for any rope on board: never say \'rope\'. Lines are used for mooring, anchoring, towing or securing boat elements.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Cylindrical or spherical elements, usually inflatable, that hang from the side to protect the hull from impacts against the quay or other boats when mooring.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'T-shaped metal fitting fixed on deck where mooring lines are secured. Allows securing and releasing the line quickly.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Instrument that measures the water depth under the hull by emitting ultrasound and measuring the echo from the bottom. Essential for safe anchoring and avoiding running aground.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'GPS gives the boat\'s position by satellite; the chartplotter displays it on an electronic nautical chart with depths, buoys and hazards. The nautical chart is the official map of the sea.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Individual flotation device mandatory on board, one per person. Keeps afloat anyone who falls into the water. Its use is mandatory in risky situations and highly recommended for children and non-swimmers.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Circular float thrown to a person who has fallen overboard so they can hold on while being recovered. Usually has a line attached and, in some cases, a locating light.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Emergency in which a person falls into the sea. The manoeuvre consists of marking the casualty, not losing sight of them, throwing a lifebuoy and returning heading carefully to pick them up from leeward.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Pyrotechnic safety equipment (hand flares, parachute rockets, smoke signals) to request help and be located in case of emergency at sea.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'Very high frequency radio for maritime communications. Channel 16 is the international distress, urgency and calling frequency, monitored by Maritime Rescue.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Set of medical supplies, mandatory depending on navigation area, to treat seasickness, cuts, sunburn and minor emergencies during the outing.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Strong, cold and dry north wind characteristic of the Gulf of Lion and northern Costa Brava. Can pick up quickly and complicate navigation; it\'s advisable to check the forecast before leaving Blanes.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Southwest wind typical of summer afternoons on the Costa Brava, associated with the sea breeze. Usually moderate and refreshing, though it can roughen the sea in the afternoon.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'South wind (midday) on the Catalan coast. Warm and humid, usually heralds a weather change and increased swell.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Swell formed by distant or past wind that reaches the coast as long, regular waves, even without local wind. Can make anchoring uncomfortable in exposed coves.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'Sea states according to wave height: \'rippled sea\' is very small waves (up to 0.5 m) and \'slight sea\' is waves of 0.5 to 1.25 m. These are terms from the maritime weather forecast.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Beach flag system: green flag (swimming allowed), yellow (caution, swimming with limitations) and red (swimming prohibited). Also guide the sea state for going out in a boat.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Specific forecast for the sea (wind, sea state, visibility and phenomena) issued by AEMET by areas. Checking it before each outing is the first safety rule.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Jet ski',
    requestCta: 'Book now',
    fromLabel: 'from',
    modal: {
      title: 'Request your jet ski',
      subtitle: 'Choose your time slot and we\'ll confirm availability.',
      slot: 'Time slot',
      date: 'Preferred date',
      datePlaceholder: 'What day would you like?',
      people: 'People',
      name: 'Name',
      namePlaceholder: 'Your first and last name',
      firstName: 'First name',
      firstNamePlaceholder: 'First name',
      lastName: 'Last name',
      lastNamePlaceholder: 'Last name',
      phone: 'Phone / WhatsApp',
      email: 'Email',
      emailHint: 'Optional',
      submit: 'Send request',
      submitting: 'Sending...',
      reassurance: 'No commitment · we\'ll confirm via WhatsApp or email',
      whatsappDirect: 'I\'d rather message on WhatsApp',
      successTitle: 'Tap send on WhatsApp!',
      successText: 'We’ve opened WhatsApp with your request. Tap Send and we’ll confirm availability shortly.',
      errorText: 'We couldn\'t send your request. Please try again or message us on WhatsApp.',
      requiredError: 'Please complete your name and phone number.',
    },
  },
  jetskiHub: {
    "seoTitle": "Jet ski rental in Blanes (Costa Brava) | No license required",
    "navLabel": "Jet skis",
    "hero": {
      "title": "Jet ski rental in Blanes",
      "subtitle": "Ride a jet ski without a license on the Costa Brava: a marked circuit off Blanes or a guided tour to Tossa de Mar. Life jacket and fuel included.",
      "cta": "See experiences",
    },
    "intro": "Two ways to enjoy a jet ski without a license from the port of Blanes. Choose the circuit for a first taste or the guided tour, with an instructor, to travel the coast all the way to Tossa de Mar.",
    "productsTitle": "Our jet ski experiences",
    "faqTitle": "FAQ",
    "pricesTitle": "Jet ski rental prices in Blanes",
    "guide": [
      {
        "title": "Circuit or tour? How to choose",
        "text": "If you have never ridden a jet ski or you are short on time, start with the circuit: from 15 minutes, in a buoyed area off Blanes and at your own pace. If you feel confident and want to see the coast, the tour with an instructor takes you past the coves of Blanes and Lloret de Mar towards Tossa de Mar, in 1 or 2 hours."
      },
      {
        "title": "Jet skis without a licence on the Costa Brava",
        "text": "To ride a jet ski on your own in Spain you need a boating qualification. Without a licence there are two ways to do it, and we offer both: inside a buoyed circuit or on a tour guided by a qualified instructor. You only need to be 18 to ride and bring your ID card or passport."
      },
      {
        "title": "Staying in Lloret, Malgrat, Santa Susanna or Tossa?",
        "text": "Blanes is a few minutes' drive from Lloret de Mar, Malgrat de Mar and Santa Susanna, and has a train station on the Rodalies R1 line. Book here and we will send you the exact meeting point on WhatsApp."
      },
      {
        "title": "What about the eFoil?",
        "text": "If you fancy something different, try the eFoil: an electric board that rises above the water thanks to a submerged wing. Lessons with an instructor from 30 minutes, no licence and no previous experience needed."
      },
      {
        "title": "Season and bookings",
        "text": "The jet skis run from spring to autumn, whenever sea conditions allow. In July and August the slots fill up fast: send your request a few days ahead and we will confirm availability on WhatsApp, with no commitment."
      }
    ],
    "faq": [
      {
        "q": "Do I need a license for the jet ski?",
        "a": "No. None of our experiences require a licence: on the circuit you ride in a marked area, and on the excursion a qualified instructor goes with you."
      },
      {
        "q": "How many people can ride per jet ski?",
        "a": "Between 1 and 2 people per jet ski, depending on the experience you choose."
      },
      {
        "q": "Where do they depart from?",
        "a": "From the port of Blanes (Girona), at the same jetty as our boats."
      },
      {
        "q": "What is the minimum age?",
        "a": "18 to ride. Passengers can come along from age 14; minors need the consent of a parent or legal guardian."
      },
      {
        "q": "What documents do I need?",
        "a": "An ID card or passport is required on the day of the activity. No licence or previous experience is needed."
      },
      {
        "q": "What should I bring?",
        "a": "Swimwear, a towel and sun cream. In the cooler months, a thermal top or a wetsuit. We provide the life jacket."
      },
      {
        "q": "What if the weather is bad?",
        "a": "If sea conditions do not allow us to go out, we find another date at no cost."
      },
      {
        "q": "How do I book?",
        "a": "Choose the experience and time slot, pick the date and send your request. We confirm availability on WhatsApp; until then there is no commitment."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil in Blanes",
      "seoTitle": "eFoil in Blanes: lesson with instructor, no licence needed",
      "hero": {
        "title": "E-Foil in Blanes",
        "subtitle": "Fly above the water on an electric hydrofoil board. With an instructor, no licence and no experience needed."
      },
      "chips": [
        "No licence",
        "Instructor included",
        "From 30 minutes",
        "1 person"
      ],
      "intro": "An e-foil is a board with a submerged wing and an electric motor: once it picks up speed it lifts and you ride above the water, in silence. The instructor goes out with you from the beach and teaches you from scratch, so no previous course is needed. There are also 5- and 10-hour packs if you want to keep progressing; ask us on WhatsApp.",
      "faq": [
        {
          "q": "Do I need a licence or experience?",
          "a": "No. No qualification and no previous session are required: the instructor teaches you from scratch during the lesson."
        },
        {
          "q": "Is there a minimum age?",
          "a": "There is no age limit. Minors need the consent of a parent or legal guardian."
        },
        {
          "q": "What should I bring?",
          "a": "Just swimwear. In colder months, a thermal top or wetsuit. We provide the vest and all safety gear."
        },
        {
          "q": "Is there a deposit?",
          "a": "Yes, 20€ per e-foil on the day of the activity, returned when you finish through the same payment method."
        },
        {
          "q": "What if the weather turns?",
          "a": "The activity can be postponed for weather reasons and we arrange another date at no cost."
        },
        {
          "q": "Is it hard to learn?",
          "a": "Less than it looks. The electric motor does the work and the instructor guides you step by step: most people manage to take off in their first session."
        },
        {
          "q": "Can two of us go together?",
          "a": "Yes. As well as the 30 and 60 minute solo sessions, there is a 60 minute tandem option for two people."
        },
        {
          "q": "What if I arrive late?",
          "a": "Please be on time: every session has a fixed start time and arriving late can mean losing your booking."
        }
      ],
      "howTitle": "What an eFoil lesson is like",
      "how": [
        "An eFoil is a board with a mast and a wing under the water, driven by an electric motor that you control with a wireless remote. As it picks up speed, the wing lifts the board and you glide above the water, almost silently.",
        "The lesson starts on the beach in Blanes. The instructor explains the remote and your stance, and you head into the water lying or kneeling on the board. Once you feel comfortable, you stand up and take off.",
        "You can choose 30 or 60 minutes, or the 60 minute tandem option for two people. If you want to keep progressing, there are 5 and 10 hour packs: ask us on WhatsApp."
      ],
      "requirements": [
        "No minimum age: minors need the consent of a parent or legal guardian",
        "ID card or passport required on the day of the activity",
        "20€ deposit per eFoil, returned when you finish",
        "No licence or previous experience needed"
      ],
      "included": [
        "Instructor for the whole session",
        "eFoil board and battery",
        "Vest and safety gear",
        "Third-party liability insurance"
      ]
    },
    pricePerTwo: "1 person · {price}€ for 2",
    requirementsTitle: "Requirements",
    priceColDuration: "Duration",
    priceColOne: "1 person",
    priceColTwo: "2 people",
    moreTitle: "More experiences on the water",
    specCapacity: "1-2 people",
    "fromLabel": "from",
    "ctaRequest": "Book now",
    "slotsTitle": "Time slots & prices",
    "includedTitle": "What's included",
    "faqTitle": "FAQ",
    "reassurance": "No commitment · we confirm via WhatsApp",
    "circuito": {
      "navLabel": "Jet Ski Circuit",
      "seoTitle": "Jet ski circuit in Blanes, no licence needed | 15 to 60 min",
      "hero": {
        "title": "Jet Ski Circuit in Blanes",
        "subtitle": "Take the controls of a jet ski on a marked course off Blanes. No licence needed, from 15 minutes."
      },
      "chips": [
        "No licence needed",
        "1-2 people",
        "From 15 min"
      ],
      "intro": "Your first time on a jet ski, hassle-free: we explain everything and you ride in a safe area off the port of Blanes.",
      "faq": [
        {
          "q": "Do I need a license?",
          "a": "No. The circuit takes place in a marked, signposted area off the port of Blanes."
        },
        {
          "q": "How many people per jet ski?",
          "a": "Up to 2 people per jet ski."
        },
        {
          "q": "Minimum age?",
          "a": "18 to ride. Passengers can come along from age 14; minors need the consent of a parent or legal guardian."
        },
        {
          "q": "What should I bring?",
          "a": "Swimwear, a towel, sun cream and your ID card or passport. In the cooler months, a thermal top or a wetsuit. We provide the life jacket."
        },
        {
          "q": "What if the weather is bad?",
          "a": "If sea conditions do not allow us to go out, we find another date at no cost."
        },
        {
          "q": "Can I get photos or video?",
          "a": "Yes, there is a photo and video pack that must be booked in advance. Ask for it when you send your request."
        },
        {
          "q": "How is it different from the tour?",
          "a": "On the circuit you ride freely inside a buoyed area off Blanes. On the tour you head out to open sea in single file behind an instructor, following the coast towards Tossa de Mar."
        }
      ],
      "howTitle": "What the circuit is like",
      "how": [
        "Before you set off, the instructor gives you a safety briefing on land: how to accelerate and brake, how to turn and which signals you will see on the water. You put on an approved life jacket and we walk you to the jet ski.",
        "The circuit is a buoyed, signposted area off Blanes, designed for learning to ride with no boat traffic around you. You are at the controls from the very first minute, at your own pace, with the instructor supervising from the water.",
        "If it is your first time, 15 or 30 minutes is enough to build confidence. With 45 or 60 minutes you have time to loosen up and enjoy the speed. If there are two of you, you can ride together on the same jet ski."
      ],
      "requirements": [
        "Aged 18 or over to ride the jet ski",
        "Passengers from age 14, with consent from a parent or guardian if under 18",
        "ID card or passport required on the day of the activity",
        "No licence or previous experience needed"
      ],
      "included": [
        "Approved life jacket",
        "Safety briefing",
        "Buoyed circuit supervised by an instructor",
        "Fuel",
        "Third-party liability insurance"
      ]
    },
    "excursion": {
      "navLabel": "Guided Jet Ski Tour",
      "seoTitle": "Guided jet ski tour from Blanes to Tossa de Mar, no licence",
      "hero": {
        "title": "Jet Ski Tour from Blanes to Tossa",
        "subtitle": "Explore the Costa Brava by jet ski accompanied by a qualified instructor, on a guided route from Blanes to Tossa de Mar. No license."
      },
      "chips": [
        "No licence needed",
        "Guide to Tossa de Mar",
        "Fuel included",
        "1-2 people"
      ],
      "intro": "A guided route along the coves and cliffs of the Costa Brava, with an instructor by your side the whole time. Fuel and insurance included.",
      "faq": [
        {
          "q": "Do I need a license?",
          "a": "No. You're accompanied by a qualified instructor throughout the tour."
        },
        {
          "q": "What's included?",
          "a": "Fuel, liability insurance, instructor/guide, life jacket and safety briefing."
        },
        {
          "q": "How long is it?",
          "a": "There's a 1-hour or 2-hour option towards Tossa de Mar."
        },
        {
          "q": "Minimum age?",
          "a": "18 to ride. Passengers can come along from age 14; minors need the consent of a parent or legal guardian."
        },
        {
          "q": "Do I need experience?",
          "a": "No. Before setting off you get a safety briefing, and throughout the route you follow the instructor, who sets the pace and the course."
        },
        {
          "q": "What should I bring?",
          "a": "Swimwear, a towel, sun cream and your ID card or passport. In the cooler months, a thermal top or a wetsuit."
        },
        {
          "q": "What if the weather is bad?",
          "a": "If sea conditions do not allow us to go out, we find another date at no cost."
        },
        {
          "q": "Can I get photos or video?",
          "a": "Yes, there is a photo and video pack that must be booked in advance. Ask for it when you send your request."
        }
      ],
      "howTitle": "What the tour is like",
      "how": [
        "You set off from Blanes as a group with a qualified instructor leading the way. The jet skis ride in single file behind them, keeping a safe distance, and you are at the controls of your own the whole time.",
        "The route follows the coast north: Sa Palomera, the coves of Blanes, the Lloret de Mar coastline and the cliffs towards Tossa de Mar. How far you get depends on the duration you choose and on sea conditions: the instructor adapts the route.",
        "It is the way to see the Costa Brava from the water with no licence or experience: the briefing beforehand covers everything you need to ride safely."
      ],
      "requirements": [
        "Aged 18 or over to ride the jet ski",
        "Passengers from age 14, with consent from a parent or guardian if under 18",
        "ID card or passport required on the day of the activity",
        "No licence or previous experience needed"
      ],
      "included": [
        "Qualified instructor guiding the route",
        "Fuel",
        "Third-party liability insurance",
        "Approved life jacket",
        "Safety briefing"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: 10% off your boat rental in Blanes in 2027",
    seoDescription: "Get your personal ADIOSPEDRO code: 10% off the boat rental price in Blanes for 2027.",
    hero: { title: "Goodbye, Pedro. 10% off your 2027 boat.", subtitle: "Get your personal ADIOSPEDRO code and request your boat in Blanes with 10% off the rental.", cta: "Get my code" },
    facts: ["10% off the boat rental", "For rentals in 2027", "Requests until 31 March"],
    form: {
      title: "Want your code?",
      subtitle: "Fill in your details and we generate your personal code.",
      name: "Your name",
      email: "Your email",
      phone: "Mobile (WhatsApp)",
      instagram: "Your Instagram handle (@username)",
      marketing: "I want to receive news and offers from Costa Brava Rent a Boat by email. It is optional: the code is yours either way.",
      privacy: "Your details must be real: we will check them when you redeem the discount. We use your data to generate the code and manage this promotion. Controller: DAMAR COSTA BRAVA S.L. More information in the",
      privacyLink: "privacy policy",
      submit: "Get my code",
      submitting: "Generating...",
      errName: "Enter your name",
      errEmail: "Check your email",
      errPhone: "Enter a valid Spanish mobile number: 9 digits starting with 6 or 7.",
      errInstagram: "Enter your Instagram handle (letters, numbers, periods and underscores).",
      errGeneric: "We could not generate your code. Please try again in a moment.",
    },
    success: {
      title: "Your code is ready",
      text: "Copy it and send us a WhatsApp message so it is registered. It applies on its own when you pick a 2027 date.",
      whatsapp: "Notify Costa Brava",
      waMessage: "Hi, I'm {name}. I just got my code {code} (10% off for 2027) and I want to get it registered. When I want to come, I'll write to you here.",
      codeLabel: "Your code",
      copy: "Copy",
      copied: "Copied",
      book: "Request my boat with the code",
    },
    stepsTitle: "Thanks Pedro, I want my code",
    steps: [
      { t: "Sign up", d: "Leave us your name, email, mobile and Instagram and we generate your personal code." },
      { t: "Share and follow us", d: "Share the post on your Instagram story and follow @costabravarentaboat." },
      { t: "Request your boat", d: "Use your code with the same mobile: it takes 10% off the rental price. Pick a 2027 date." },
    ],
    follow: "Follow on Instagram",
    termsTitle: "Promotion terms",
    terms: [
      { q: "What discount does it include?", a: "10% off the boat rental price. It does not apply to extras, coverages, deposit, shop or jet ski." },
      { q: "Which dates does it cover?", a: "Rentals dated in 2027, requested by 31 March 2027. Each code can be used once." },
      { q: "Why do I need to sign up?", a: "The code is personal: it carries your mobile (for example, ADIOSPEDRO-611500372) and only works with that number. That is why your details must be real: we check them when you redeem it." },
      { q: "Can I combine it with other offers?", a: "One code per rental. It cannot be combined with gift cards or other offers. Subject to availability." },
      { q: "Is it a confirmed booking?", a: "No, it is a request. We confirm availability and the final price by WhatsApp or email." },
      { q: "Who processes my data?", a: "DAMAR COSTA BRAVA S.L. We use your name, email, mobile and Instagram username to generate the code, run the promotion and check your details when you redeem it. We only send news if you tick the box, and you can unsubscribe at any time. To access or delete your data, write to info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Blanes Fireworks by Boat · July 25 and 26 | Costa Brava Rent a Boat",
    seoDescription:
      "Experience the 54th Blanes fireworks competition from the sea: a 5-hour boat trip on Saturday July 25 and Sunday July 26 for 60€ per person, with 3 glasses of cava or soft drinks, coca bread and tapas. Limited places.",
    navLabel: "Blanes Fireworks",
    hero: {
      eyebrow: "Blanes Harbour · July 25 and 26",
      title: "The Blanes fireworks, from the sea",
      subtitle:
        "The 54th International Fireworks Competition of the Costa Brava, watched from the boat: the full display over Sa Palomera, mirrored on the water and away from the crowds.",
    },
    chips: ["Saturday July 25", "Sunday July 26", "60€ per person", "Limited places"],
    intro:
      "Every late July, Blanes launches its firework displays from Sa Palomera at 10:30 pm, and between 120,000 and 150,000 people fill the beach each night. From the boat you watch it all anchored in front of the rock, with music, festival atmosphere and the whole show right in front of you.",
    detailsTitle: "How it works",
    details: [
      {
        name: "Departure from Blanes harbour",
        description:
          "A 5-hour trip: we set off in the evening and return after the fireworks. The exact boarding time is confirmed when you book.",
      },
      {
        name: "Front row from the water",
        description:
          "We anchor in front of Sa Palomera, where the displays are launched at 10:30 pm. No queues, no fighting for a spot on the beach.",
      },
      {
        name: "Book via WhatsApp",
        description:
          "Message us with your night and number of places and we confirm right away. Payment is arranged once the booking is confirmed.",
      },
    ],
    includesTitle: "What the ticket includes",
    includes: [
      "3 glasses of cava or soft drinks",
      "Coca bread on board",
      "Local tapas: cured ham, fuet and cheeses",
      "Music and a great atmosphere on board",
    ],
    capacityNote:
      "The boat has a maximum capacity of 100 to 120 people, to guarantee more comfort during these special events.",
    programTitle: "The two nights",
    program: [
      { day: "Saturday July 25", pyro: "Display by Pirotecnia Xaraiva (Ourense)" },
      { day: "Sunday July 26", pyro: "Display by Pirotecnia Valenciana (Valencia)" },
    ],
    priceLabel: "60€",
    priceMeta: "per person · 5-hour trip",
    cta: "Book via WhatsApp",
    ctaNote: "We reply right away. Limited places, first come first served.",
    whatsappMessage:
      "Hi, I would like to book places for the Blanes fireworks boat trip (July 25 or 26).",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What time do the fireworks start?",
        a: "The displays are launched at 10:30 pm from Sa Palomera every night of the competition. The boat is anchored in front of the rock well in advance.",
      },
      {
        q: "Where does the boat leave from?",
        a: "From Blanes harbour. When you book, we confirm the exact boarding time and the meeting point at the harbour.",
      },
      {
        q: "What if the weather is bad?",
        a: "If we call off the trip for bad weather, you choose: a new date at no cost, a 12-month voucher or your money back. With the Weather guarantee you can also cancel yourself if the day-before forecast shows 15 knots or a warning.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Guarantees",
    heroTitle: "If the sea says no, the answer is already written",
    heroSubtitle:
      "If we call off the trip for bad weather, you choose: a new date, a 12-month voucher or your money back. With the Weather guarantee the decision is also yours: if the day-before forecast shows 15 knots or a warning, you cancel and we refund everything. No small print.",
    weatherTitle: "If the forecast looks bad",
    withoutLabel: "Without the guarantee",
    withoutBody: "If we call off the trip, you choose: a new date at no cost, a voucher for the amount paid valid for 12 months, or a full refund. If the trip can go ahead and you'd rather not sail, there's no refund (date changes are free up to 7 days before).",
    withLabel: "With the Weather guarantee",
    withBody: "You also decide: if the AEMET forecast published the day before shows a coastal warning or wind of 15 knots or more for your slot, you can cancel up to departure time and get back everything you paid for the rental, excluding the price of the guarantee itself.",
    criteriaTitle: "When we call off the trip",
    criteriaMarks: ["AEMET", "20 kn", "The company"],
    criteria: [
      "An official AEMET coastal warning for our navigation area during your rental slot.",
      "Sustained wind or gusts above 20 knots.",
      "Our staff calling it off on safety grounds, even if neither of the above applies.",
    ],
    depositTitle: "Reduced deposit",
    depositBody: "The deposit is handed over before departure and returned in full if the boat comes back as it left. This coverage leaves less of your money on hold.",
    colStandard: "Standard deposit",
    colReduced: "With the coverage",
    notInsurance: "The Weather guarantee and the Reduced deposit are commercial guarantees of Costa Brava Rent a Boat and do not constitute an insurance contract.",
    ctaTitle: "Choose your coverages when you book",
    ctaLabel: "Book and add coverages",
    conditionsLink: "Read the general rental conditions",
  },
  navigationLicensePage: {
    seoTitle: "Spanish Boat Licence (Titulín) in Blanes | What It Allows",
    seoDescription:
      "What the Licencia de Navegación (titulín) is, what it allows and which boats you can take with it. No exam. From October 2026 Spanish law requires it to rent.",
    navLabel: "Boat licence",
    hero: {
      title: "The Licencia de Navegación (titulín)",
      subtitle: "Get your licence in one day, with no exam and without it ever expiring.",
    },
    heroBadges: {
      hours: ["hours", "in one day"],
      exams: ["exams", "never expires"],
    },
    paths: {
      title: "The course in three steps",
      tiles: [
        { imageAlt: "Boat in the port of Blanes, with a red buoy and the coast behind" },
        { imageAlt: "Helm and pilot seat of a rental boat, with the port of Blanes behind" },
        { imageAlt: "Family aboard a rental boat anchored in a Costa Brava cove" },
      ],
    },
    chips: ["Takes 1 day (6 hours)", "No exam", "Never expires", "Valid across Spain"],
    newRule: {
      title: "Law change: what happens on 1 October 2026",
      body:
        "Royal Decree 1188/2025 amends Spain's nautical qualification rules (RD 875/2014): from 1 October 2026, renting any motor boat requires a nautical qualification, including the small boats that until then could be rented without a licence. The exemption for boats up to 5 metres and 15 HP remains for privately owned boats only.",
      note:
        "Until 30 September 2026 we rented licence-free boats; from 1 October, we no longer do. With the Licencia de Navegación, which takes 1 day with no exam, you skipper our three licensed motorboats; without a licence, you go out with a skipper on the private excursion.",
    },
    whatIs: {
      title: "What is the Licencia de Navegación (titulín)?",
      body:
        "It is Spain's entry-level boat licence, regulated by RD 875/2014. There is no exam: authorised recreational nautical schools and the sailing and motorboat federations issue it after a one-day course with 2 hours of theory and 4 hours of on-board practice. You can get it from age 18, or at 16 or 17 with parental consent.",
    },
    allows: {
      title: "What else will the Basic Licence let you do?",
      daylightLabel: "When does the Basic Licence let you sail?",
      items: [
        "Skipper recreational motor boats of up to 6 metres in length",
        "Navigate up to 2 nautical miles from a port, marina or shelter",
        "Daytime navigation, when the Costa Brava is at its best",
        "It also lets you ride jet skis.",
      ],
      limits: {
        label: "What are the titulín's limits?",
        title: "One of the limits is that you can't sail at night.",
        body: "That is what the higher licences (PNB and PER) are for, and they do require an exam.",
      },
      note:
        "For longer boats, night navigation or going further offshore there are the higher Spanish titles (PNB and PER), which do require an exam.",
    },
    bento: {
      durationLabel: "Course length",
      durationFigure: "6",
      durationUnit: "hours",
      durationNote: "2 of theory and 4 of practice, in a single day",
      durationCellsAria: "2 hours of theory and 4 hours of practice",
      validLabel: "Validity",
      validStatement: "Valid across Spain",
      examLabel: "Exam",
      examFigure: "0",
      examUnit: "exams",
      examNote: "No exam. The physical licence arrives in about 2 weeks",
      expiryLabel: "Expiry",
      expiryStatement: "Never expires",
      rangeLabel: "How far can you go?",
      rangeFigure: "2",
      rangeUnit: "nautical miles",
      rangeNote: "From a port or sheltered spot.",
      rangeAria: "Route of 2 nautical miles from a port",
      lengthLabel: "How long a boat can you take?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Motor pleasure boats.",
      fleetLabel: "With the licence you can take",
      fleetCta: "See the boats",
      photoAlt: "Boat anchored in a clear-water cove on the Costa Brava",
    },
    course: {
      title: "How to get it: a 6-hour course, no exam",
      steps: [
        {
          title: "2 hours of theory",
          description:
            "Basic rules, navigation limits, safety and buoyage. At an authorised nautical school or federation.",
        },
        {
          title: "4 hours of practice on board",
          description:
            "Manoeuvres, docking and real navigation on a training boat with an instructor.",
        },
        {
          title: "You have your licence",
          description:
            "When the course ends your licence is processed and the physical one reaches you in about two weeks. No exam and no expiry date.",
        },
      ],
      note:
        "The course is run by authorised recreational nautical schools and federations, not by us: you choose where and when to take it. With the titulín in hand, you book any powerboat from our licensed fleet.",
    },
    fleet: {
      title: "With the Basic Licence, this fleet is yours!",
      body:
        "The Licencia de Navegación is all you need to rent our Mingolla Brava 19, Trimarchi 57S and Pacific Craft 625 powerboats, with 80, 110 and 115 HP engines and Tossa de Mar within reach. From October 2026 it is also the minimum qualification the law requires to rent any motor boat. One day of course, many summers of skippering yourself.",
      cta: "See the boats you can skipper",
    },
    faqTitle: "Titulín frequently asked questions",
    faq: [
      {
        q: "Do I already need a licence to rent a boat?",
        a: "Yes. From 1 October 2026, RD 1188/2025 requires anyone renting a motor boat to hold a nautical qualification, including boats up to 5 metres and 15 HP that could previously be rented without one. The Licencia de Navegación is the fastest to get: it takes 1 day with no exam.",
      },
      {
        q: "How long is the course and is there an exam?",
        a: "A single day: 2 hours of theory and 4 hours of practice on board. There is no exam; when you finish, your licence is processed and the physical one reaches you in about two weeks.",
      },
      {
        q: "What can I skipper with the Licencia de Navegación?",
        a: "Motor boats of up to 6 metres in length, in daytime and up to 2 nautical miles from a port or shelter, plus class C jet skis. In our fleet it covers the Mingolla Brava 19, the Trimarchi 57S and the Pacific Craft 625.",
      },
      {
        q: "Does it expire? From what age can I get it?",
        a: "It never expires and is valid across Spain. You can get it from age 18, or at 16 or 17 with signed parental consent.",
      },
      {
        q: "I hold a boat licence from another country, is it valid?",
        a: "If it is equivalent (ICC, the French Permis Côtier, the German SBF See and other European titles), yes. We have a free online checker on our licensed boats page: verify it before booking and bring the original document on the day.",
      },
      {
        q: "What if I don't want any licence at all?",
        a: "You can book the private excursion with a skipper: a professional drives the boat and nobody on board needs a qualification, on any date of the season. From 1 October 2026 we no longer rent licence-free boats.",
      },
    ],
    alternative: {
      title: "Rather not take the helm?",
      body:
        "With the private captained excursion you need no qualification at all, now or under the new law: a professional skipper takes you to coves and sea caves between Blanes and Tossa de Mar while you simply enjoy the ride.",
      cta: "See the captained excursion",
      imageAlt: "Bow of the private excursion boat anchored in a cove between Blanes and Tossa de Mar",
    },
    boatClub: {
      text:
        "With the titulín you will also be able to sail for a monthly fee at the Boat Club in Blanes, which has its waiting list open.",
      cta: "See the Boat Club in Blanes",
    },
    ctaTitle: "With the titulín in hand, the powerboat is waiting",
    ctaText:
      "Write to us on WhatsApp to check dates and available powerboats. If you do not have a licence yet, the private skippered excursion needs none.",
    ctaButton: "Message us on WhatsApp",
    whatsappMessage:
      "Hi, I have (or am about to get) the Licencia de Navegación (titulín) and would like information to rent a powerboat.",
  },
  activitiesPage: {
    seoTitle: "What to do in Blanes and Lloret de Mar besides the boat | Activities",
    seoDescription: "Parasailing, buggies, wakeboard, paddle surf, inflatables and an escape room in Blanes, Lloret de Mar and Fenals, from 15 EUR. Booked through Activitatum; the boats and jet skis are ours.",
    navLabel: "Activities",
    hero: {
      title: "What to do in Blanes and Lloret besides sailing",
      subtitle: "A boat trip takes half a day. Blanes and Lloret are ten minutes apart, so the rest of it fits: here is what is within reach.",
    },
    chips: [
      "From 15 EUR",
      "Blanes and Lloret",
      "Instant booking",
    ],
    intro: "We do not rent any of this: local companies run it and you book on Activitatum, the agency we work with. It is here because it is the question we get the most when you hand the boat back.",
    teaserTitle: "And the rest of the day?",
    teaserText: "Parasailing, buggies, wakeboard or paddle surf, ten minutes from the port. We do not rent them: Activitatum, the activity agency we work with, does.",
    afterBoatTitle: "The afternoon after the boat",
    afterBoatIntro: "All of this leaves from Blanes beach, a short walk from the port where we moor. Sessions run ten to twenty minutes: they fit between handing the boat back and dinner.",
    landDayTitle: "The day the sea is out",
    landDayIntro: "Half day plans in Lloret, for when the wind cancels the trip or you simply would rather not repeat it.",
    rainyDayTitle: "And if it rains",
    priceFrom: "from",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "The inflatable that takes off when the boat pulls. Five minutes, no experience needed.",
      },
      bananaBoat: {
        name: "Banana boat",
        note: "The towing classic, four to eight people per run. In a group it is the cheapest thing on the beach.",
      },
      paddle: {
        name: "Paddle surf",
        note: "An hour on the board around the bay. Standing up takes about ten minutes.",
      },
      wakeboard: {
        name: "Wakeboard and water ski",
        note: "With an instructor in the boat. Fifteen minutes is enough for several tries and to get up.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "An inflatable disc on tow that spins until someone falls off. Everyone falls off.",
      },
      parasailing: {
        name: "Parasailing over Lloret bay",
        note: "Two hundred metres of rope, taking off and landing from the boat platform. You go up and come back down dry.",
      },
      buggy: {
        name: "Buggy along the coast",
        note: "Two hours on tracks inland from Lloret with a stop at a viewpoint. A category B licence is enough.",
      },
      holidayPack: {
        name: "Holiday Pack",
        note: "Three water activities the same afternoon, cheaper than booking them separately.",
      },
      escapeRoom: {
        name: "Escape room in Malgrat de Mar",
        note: "Ninety minutes indoors, ten minutes from Blanes. The plan for tramuntana days.",
      },
    },
    operatedByTitle: "Booked through Activitatum",
    operatedByText: "Activitatum is the activity agency we work with, owned by the same people as us. It brings together the calendars and payments of the operators in Blanes, Lloret and Fenals. What runs on an engine over water is still ours: boats and jet skis are booked on this site.",
    cta: "See activities in Blanes",
    ctaSecondary: "See activities in Lloret de Mar",
    ctaNote: "Activitatum opens in a new tab.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Do the activities leave from the same place as the boats?",
        a: "The Blanes ones do: the beach is right next to the port where we moor. The Lloret de Mar ones are about ten minutes away by car.",
      },
      {
        q: "Can I do an activity on the same day I rent the boat?",
        a: "That is the usual thing. A half day trip leaves the afternoon free, and the water activities last between ten minutes and an hour.",
      },
      {
        q: "Why is it booked on another website?",
        a: "Because different companies run them. Activitatum brings the local operators together in one calendar, with instant confirmation and the pass on your phone.",
      },
      {
        q: "Do you rent jet skis there too?",
        a: "No. Jet skis and boats are ours and are booked here, on this site, with no middleman.",
      },
    ],
  },
  coastrentOffice: {
    title: "Booking office in Lloret de Mar",
    opensOn: "opens on 1 February 2027",
    open: "open",
    departures: "Boats depart from the Port of Blanes, 10 minutes away.",
    catalogCta: "All Coast Rent vehicles",
    paddlePick: "Paddle boarding in Lloret de Mar (Coast Rent)",
    postBooking: "And on land? Scooter, bike or paddle board in Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Scooter and motorbike rental in Lloret de Mar | Coast Rent",
    seoDescription:
      "Rent scooters, motorbikes and bicycles in Lloret de Mar with Coast Rent: scooters from 45€/day, insurance included, no card needed to book and free cancellation. Combine it with your boat day on the Costa Brava.",
    navLabel: "Scooters",
    hero: {
      title: "Scooter and motorbike rental in Lloret de Mar",
      subtitle:
        "Explore the Costa Brava by road with Coast Rent: scooters from 45€/day, motorbikes from 75€/day and bicycles from 15€/day in Lloret de Mar, with insurance, helmet and unlimited mileage included.",
    },
    chips: ["Scooters from 45€/day", "Insurance included", "Book without a card", "Free cancellation"],
    intro:
      "The sea isn't the only way to discover the Costa Brava. With a motorbike or scooter you can link Lloret de Mar, Tossa de Mar and the winding cliffside roads at your own pace. Coast Rent, in Lloret de Mar, rents scooters, motorbikes and bicycles with pick-up in just a few minutes and free cancellation.",
    vehiclesTitle: "Available vehicles",
    vehicles: [
      {
        name: "50cc scooter",
        description: "Piaggio Liberty 50, perfect for getting around Lloret and the nearby coast. From 45€/day; an AM or car (B) licence is enough.",
      },
      {
        name: "125cc scooter",
        description: "Kymco Sky Town 125 or MITT Urban 125: the perfect balance for day trips along the Costa Brava. From 45€/day; B licence held for 3+ years or A1.",
      },
      {
        name: "125cc and 650cc motorbikes",
        description: "Motron X-Nord 125 from 75€/day, or CF Moto 650 MT from 105€/day for longer rides along the Costa Brava and inland Girona (A2 or A licence).",
      },
      {
        name: "Bicycle",
        description: "A Rockrider, no licence needed, for rides along the Lloret seafront. From 15€/day.",
      },
    ],
    operatedByTitle: "A Coast Rent service",
    operatedByText:
      "Scooter and motorbike rental is operated by Coast Rent, a local company in Lloret de Mar that we recommend. Booking, handover and customer service are handled directly on their website, available in your language.",
    combineTitle: "Combine sea and road",
    combineText:
      "In the morning, a boat from Blanes harbour, with the titulín or with a skipper; in the afternoon, a scooter ride to Tossa de Mar along one of Catalonia's most beautiful coastal roads. Blanes and Lloret are 10 minutes apart: you can do both in one day.",
    cta: "Check availability on coastrent.es",
    ctaNote: "Opens the Coast Rent website in a new tab.",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What licence do I need to rent a scooter in Lloret de Mar?",
        a: "For the 50cc scooter an AM or car (B) licence is enough. For the 125cc, a B licence held for at least 3 years or an A1. The CF Moto 650 MT requires an A2 or A licence. The bicycle needs no licence.",
      },
      {
        q: "Do I have to leave a deposit?",
        a: "Yes. When you pick up the vehicle you leave a deposit of 50 to 300€ depending on the vehicle, refunded in full when you return it undamaged. No card or upfront payment is needed to book, and third-party insurance is included in the price.",
      },
      {
        q: "Can I cancel my booking?",
        a: "Yes, cancellation is free up to 24 hours before pick-up.",
      },
      {
        q: "Can I combine the scooter with a boat day?",
        a: "Yes. Our boats depart from Blanes harbour, about 10 minutes from Lloret de Mar, so you can sail in the morning and ride the coast in the afternoon, or the other way round.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club in Blanes (Costa Brava): sail for a monthly fee",
    seoDescription:
      "Boat club at the Port of Blanes with a monthly fee. Sail the Costa Brava with mooring and maintenance included. Free waitlist, no commitment.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Port of Blanes · Costa Brava",
        title: "Boat Club in Blanes. Sail without buying a boat!",
        subtitle:
          "A boat club on a monthly subscription in Blanes. Pay one fixed fee, book your outings and forget about mooring and maintenance.",
      subtitleShort: "One fixed monthly fee, and no mooring or maintenance to worry about.",
      feeBadge: ["per month", "lowest fee"],
      askShort: "Ask us",
    },
    cta: "Join the waitlist",
    ctaWhatsapp: "Ask on WhatsApp",
    ctaNote: "Pre-launch: joining the waitlist is free and non-binding.",
    closeTitle: "Join the Boat Club waitlist in Blanes",
    howTitle: "How does the Boat Club work?",
    howImageAlt: "Couple aboard the Trimarchi 57S, one of the boats in the fleet, cruising in the harbour",
    steps: [
      {
        title: "You pick a plan",
        text: "You choose the plan that suits you best, we explain how it works and you sign in writing before paying anything.",
      },
      {
        title: "You book your slot",
        text: "You pick a day and a slot in the calendar: 3 a day from May to August and 2 for the rest of the season, 4 hours each. You can take two on the same day by using two bookings. You always return before dark.",
      },
      {
        title: "You show up, and off you sail!",
        text: "You set sail from the Port of Blanes, no skipper, with your own boating licence. Sea, sun and the Costa Brava at your own pace. When you are back, check the boat out and you are set until your next trip.",
      },
    ],
    includesTitle: "What the monthly fee includes",
    includes: [
      "Mooring in Blanes Harbour, plus maintenance and servicing of the boat",
      "Club booking calendar, with the same rules for all members",
      "Last Call: free slots in the 48 hours beforehand, without using up any of your bookings",
      "2 hours of hands-on training on the boat with our team when you join, before going out on your own",
      "Discount on renting the other Costa Brava Rent a Boat boats: 50% in April, May, September and October, and 30% in June, July and August",
      "Up to 7 people on board, yourself included",
    ],
    plansTitle: "Boat Club membership and prices",
    plansIntro: "Sail without owning a boat",
    plans: [
      {
        name: "Weekday",
        price: "€220",
        per: "per month",
        summary: "For sailing Monday to Friday.",
        features: ["2 bookings at a time, Monday to Friday"],
        note: "Weekends not included.",
      },
      {
        name: "Full Week",
        price: "€350",
        per: "per month",
        summary: "Weekdays and weekends.",
        features: [
          "3 bookings at a time, Monday to Friday",
          "1 slot every weekend, guaranteed",
        ],
        note: "Only 4 weekend places in the whole club, shared between Full Week and Duo.",
      },
      {
        name: "Duo",
        price: "€490",
        per: "per month",
        summary: "For two members sharing the plan.",
        features: [
          "3 bookings at a time, Monday to Friday",
          "1 slot every weekend for both of you, guaranteed",
          "Second member included",
        ],
        note: "Only 4 weekend places in the whole club, shared between Full Week and Duo.",
      },
    ],
    plansFootnote:
      "Prices planned for launch, VAT included, plus a one-off joining fee of €500 that is not part of the discount. The contract covers one season, April to October (7 monthly payments). We confirm everything in writing before you pay anything.",
    offSeason: {
      name: "Spring and Autumn",
      price: "€190",
      per: "per month",
      summary: "For sailing when it is quieter, without the summer.",
      totalLine: "4 payments: April, May, September and October. {total} for the season",
      features: [
        "Weekday bookings",
        "Weekends only if there is room",
      ],
      note: "Up to 4 places, on top of the 12 summer members. Does not include June, July or August.",
    },
    weekend: {
      title: "Weekends: only 4 places",
      all: "12 members at most in summer",
      some: "4 with weekends (Full Week and Duo)",
      rows: [
        { label: "Guaranteed", text: "1 slot every weekend, also in June, July and August" },
        { label: "If it is free", text: "The other slot of the day is yours too" },
        { label: "To book", text: "At least 24 hours ahead. After that, any slot still free is opened to rental" },
      ],
      note: "Except in bad weather or breakdown. If the club boat breaks down, you go out on another of our licensed boats if one is free; if not, you get the outing back.",
    },
    signup: {
      title: "€500 joining fee: when you pay less",
      rows: [
        { label: "You have already rented with us", text: "Half the joining fee: €250" },
        { label: "You rented in 2025 or 2026", text: "Half the joining fee (€250) and your first monthly fee at half price" },
        { label: "You are a founding member: you secure your place before 1 April 2027", text: "Half the joining fee (€250) and the same monthly fee in your second season" },
        { label: "You try the club boat first with a 2-hour rental", text: "If you join within 30 days, we take what you paid off the joining fee" },
      ],
      note: "The half-price first fee cannot be combined with the pay-once discount. Joining fee offers cannot be combined: the best one for you applies, and the trial outing does not count as having rented before.",
    },
    outing: {
      title: "How much does each outing cost?",
      intro:
        "The more you go out, the less you pay per outing. The figures are for an outing of one 4-hour slot at the season's fees, without the joining fee.",
      question: "How many times would you go out in the season?",
      rentalRow: "Renting the same boat for 4 hours, from",
      trips: "{n} outings",
      perPartner: "per member",
      rentalRef:
        "Renting this same boat for 4 hours costs from {price}, fuel not included: with few outings, renting still works out better.",
      fuelNote: "Fuel is extra in both options.",
    },
    proof: {
      title: "Run by the team that already runs the port's boats",
      text: "Costa Brava Rent a Boat rents boats in Blanes Harbour and has {rating} out of 5 from {count} Google reviews. The same team runs the club.",
      link: "See the reviews on Google",
    },
    pricing: {
      payLabel: "Payment method",
      payMonthly: "Monthly",
      payUpfront: "Pay once",
      paySaving: "Save {amount}",
      monthlyLine: "{months} payments, April to October: {total} for the season",
      upfrontLine: "Per season, in one payment. Month by month it would be {total}",
      perPartner: "{amount} per member per month",
      signupLine: "+ {amount} joining fee, one-off, with 2 hours of training",
      allPlans: "On every plan: once you have been out, you can book your next outing, up to 30 days ahead.",
      planCta: "I'm interested",
    },
    compareTitle: "Boat Club, rental or your own boat in Blanes?",
    compareIntro: "There is no single answer: it depends on how often you go out.",
    compare: [
      {
        title: "Rent by the hour",
        lead: "A few outings a year?",
        text: "You pay only when you go out and commit to nothing. It is the best option if you sail a few times a year, and we keep renting as always.",
      },
      {
        title: "Become a club member",
        lead: "Regular outings?",
        text: "A fixed fee and an allowance of outings on a boat moored in Blanes, with no mooring or maintenance to look after. It makes sense if you want to go out regularly during the season.",
      },
      {
        title: "Buy a boat",
        lead: "Sailing a great deal?",
        text: "It is yours whenever you want, but you take on mooring, insurance, maintenance and the value it loses every year. It pays off if you sail a great deal.",
      },
    ],
    requirementsTitle: "Requirements to become a Boat Club member",
    requirements: [
      "A valid Basic Navigation Licence (Licencia de Navegación Básica, LNB): you sail without a skipper and we check your licence before every outing.",
      "Looking after the boat: the fuel for your outings is at your own cost, you do the check-out when you return, hand back the keys and leave it clean.",
      "If you don't have a licence yet, see [[how to get your boating licence]] or write to us and we'll point you in the right direction.",
    ],
    faqTitle: "Boat Club in Blanes: frequently asked questions",
    faq: [
      {
        q: "What is a boat club?",
        a: "A members' club that shares the use of a boat. You pay a monthly fee, book your outings and the club takes care of the mooring, maintenance and management of the vessel.",
      },
      {
        q: "Is it like buying part of a boat?",
        a: "No. You buy access, not ownership. You are a member of the club, not a co-owner of the boat, and what you sign up for is an allowance of outings.",
      },
      {
        q: "Can I sign up and pay now?",
        a: "Right now there is only a waitlist. We charge nothing to put you on it and you commit to nothing. When we open places we will write to you with the terms in writing.",
      },
      {
        q: "Do I need a licence?",
        a: "Yes. You sail without a skipper and a valid [[Basic Navigation Licence (LNB)]] is required. We check it before every outing.",
      },
      {
        q: "How many members will there be per boat?",
        a: "At most 12 in summer, and only 4 of them with a weekend plan, so that booking stays easy. On top of that there are up to 4 places on the Spring and Autumn plan, without June, July or August.",
      },
      {
        q: "How much does the Boat Club in Blanes cost?",
        a: "The planned membership plans cost €220 to €490 a month over the April to October season (7 monthly payments), VAT included, plus a one-off joining fee of €500. You can pay month by month or in one payment with a 10% discount on the fees. There is a separate plan for spring and autumn at €190 a month (4 monthly payments). Everything is confirmed in writing before you pay.",
      },
      {
        q: "What do I have to put in?",
        a: "The fuel for your outings, the check-out when you return, handing back the keys and leaving the boat clean. The club handles mooring and maintenance.",
      },
      {
        q: "Is it better than renting?",
        a: "It depends on how often you go out. If you sail a few times a year, renting by the hour usually works out better and we still do that. The club is for people who want to go out regularly.",
      },
      {
        q: "How many people can come with me?",
        a: "The boat takes up to 7 people on board, yourself included. That is the boat's seating limit and it cannot be exceeded.",
      },
      {
        q: "How do weekend bookings work?",
        a: "Only 4 places have a weekend plan (Full Week and Duo), out of a maximum of 12 members in summer. Each one has 1 guaranteed slot every weekend, also in June, July and August. Bookings need at least 24 hours' notice: after that, any slot still free is opened to rental. Except in bad weather or breakdown.",
      },
      {
        q: "What training does the joining fee include, and what is Last Call?",
        a: "Before going out on your own you do 2 hours of hands-on training on the boat with our team, even if you pay half the joining fee. It is not the licence course: you need to hold the licence already. Last Call lets you book the slots that are still free in the 48 hours beforehand without using up any of your bookings.",
      },
      {
        q: "What if my boating licence is not Spanish?",
        a: "Write to us with your licence details and we will check it before signing you up. Licences from other countries are reviewed one by one.",
      },
      {
        q: "Is there a plan just for spring and autumn?",
        a: "Yes: Spring and Autumn, €190 a month in 4 monthly payments (April, May, September and October), with weekday bookings and weekends only if there is room. There are up to 4 places, on top of the 12 summer members, and it does not include June, July or August.",
      },
    ],
    waitlist: {
      title: "Boat Club waitlist",
      intro:
        "Leave us your details and we will write to you when we open places. You pay nothing now.",
      firstName: "First name",
      lastName: "Last name",
      phone: "Phone",
      email: "Email (optional)",
      license: "Do you hold the Basic Navigation Licence (LNB)?",
      licenseYes: "Yes, I do",
      licenseNo: "Not yet",
      planLabel: "Plan you are interested in",
      planAny: "I don't know yet",
      submit: "Sign me up",
      submitting: "Sending…",
      successTitle: "You are on the list",
      successText: "We have added you. We will write to you on WhatsApp when we open places.",
      error: "We could not send it. Check your name and phone, or write to us on WhatsApp.",
      privacy: "We use your details only to let you know about the Boat Club.",
      privacyLink: "Privacy policy",
      close: "Close",
    },
  },
  captainedPage: {
    seoTitle: "Boat Rental with Skipper Costa Brava | From Blanes",
    seoDescription:
      "Private boat trip with skipper from Blanes: coves and sea caves up to Tossa de Mar, with a swim stop. Up to 6 people, from 265€/2h. {rating}★ on Google.",
    heroTitle: "Boat rental with skipper on the Costa Brava",
    heroSubtitle: "Your private trip from Blanes to Tossa de Mar, no licence or experience needed, from {price} EUR for 2 hours.",
    heroSecondaryCta: "Have a licence? Self-drive boats",
    heroImageAlt: "Boat anchored in a turquoise Costa Brava cove with swimmers nearby",
    heroDescription:
      "All you do is enjoy it. Our professional skipper takes you to clear-water coves and sea caves between Blanes and Tossa de Mar, and anchors in the best spot of the day so you can swim. No licence, no experience and nothing to worry about.",
    badgeSkipper: "Professional skipper included",
    badgeCapacity: "Up to 6 people",
    badgeNoLicense: "No licence or experience",
    whatIsTitle: "What the private boat trip with skipper is",
    whatIsIntro:
      "It is a boat rental with the skipper included: you book the whole boat for your group and a professional handles the helm, the route and the anchoring. Nobody on board needs a boating licence, and the day is built around you, not around a shared tour timetable.",
    cardSkipperTitle: "The skipper knows every cove",
    cardSkipperDesc:
      "Picks the route and the anchoring spot of the day based on the wind and the state of the sea, and tells you about everything you pass along the way.",
    cardCovesTitle: "Coves and caves you cannot reach on foot",
    cardCovesDesc:
      "Corners of the coast between Blanes and Tossa de Mar that can only be reached from the water, far from the crowded beaches.",
    cardSwimTitle: "A stop for a swim",
    cardSwimDesc:
      "Anchoring in a clear-water cove with time in the water. You can add snorkel gear or a paddleboard as an extra.",
    cardComfortTitle: "A boat set up for the day",
    cardComfortDesc:
      "Bow and stern solariums, bimini top, freshwater shower, table and Bluetooth speakers for your own music.",
    synonymsTitle: "Boat with skipper, private excursion or boat trip: same plan",
    synonymsBody:
      "Boat rental with skipper, private boat excursion, private boat trip and private boat tour are different names for the same thing: a boat just for your group with a professional at the helm. The opposite is self-drive rental, where you take the helm yourself.",
    routeTitle: "The route: Blanes to Tossa de Mar along the coves",
    routeIntro:
      "There is no fixed itinerary: the skipper chooses the route and the anchoring spot according to the sea that day. This is the usual run when the weather plays along.",
    routeStops: [
      "Blanes harbour: boarding and departure with your skipper. Parking next to the boat is available as an extra.",
      "Cala Sant Francesc and Santa Cristina: the first clear-water coves, a few minutes from the harbour.",
      "Lloret de Mar and Fenals: beaches and cliffs seen from the water, a regular spot for anchoring and swimming.",
      "Tossa de Mar and its sea caves: the wildest stretch, with the medieval walls seen from the sea (30-45 min sailing from Blanes).",
    ],
    routeNote:
      "If there is a cove you have set your heart on, tell the skipper as you board: if the sea allows it, it goes into the route.",
    includedTitle: "What the price includes",
    includedItems: [
      "Professional skipper",
      "Mooring at Blanes harbour",
      "Boat cleaning",
      "Third-party liability insurance with accident cover for occupants",
      "VAT",
    ],
    notIncludedTitle: "What is not included",
    notIncludedItems: [
      "Fuel: paid at the end according to what your trip actually uses",
      "Optional extras: cooler, snorkel gear, paddleboard or parking next to the boat",
    ],
    fuelNote:
      "Fuel is not included in the price. Back at the harbour we top up what was used and you pay for the actual consumption of your trip.",
    boatTitle: "The boat: Pacific Craft 625 Open",
    boatIntro:
      "The trip runs on our largest boat, a Pacific Craft 625 Open with a 115 hp Yamaha engine: stable, fast and built for spending the day in the sun between coves.",
    boatCta: "See the private excursion details",
    specCapacityLabel: "Seats",
    specEngineLabel: "Engine",
    specLengthLabel: "Length",
    specDepositLabel: "Deposit",
    pricingTitle: "Private excursion with skipper: prices",
    pricingIntro:
      "The price is per boat, not per person: between 6 of you it works out from 45€ each for the 2 hours. Season from April to October, departures between 9:00 and 20:00.",
    pricingColDuration: "Duration",
    pricingDurations: ["2 hours", "3 hours", "4 hours"],
    seasonLow: "April-June and September",
    seasonMid: "July",
    seasonHigh: "August",
    pricingNote:
      "200€ deposit, returned at the end of the trip. Fuel is paid separately according to consumption.",
    forWhomTitle: "Who this trip is for",
    forWhomItems: [
      {
        title: "Celebrations and anniversaries",
        text: "A birthday, a proposal or an anniversary with the whole boat to yourselves. Tell us what you are celebrating when you book and add the cooler as an extra to bring whatever you fancy chilled.",
      },
      {
        title: "Families with children",
        text: "The skipper takes care of the boat and you take care of your family. Life jackets and safety gear on board, and swimming in calm, shallow coves.",
      },
      {
        title: "Groups of friends",
        text: "Up to 6 people with Bluetooth music, two solariums and stops to jump straight into the water. The perfect day out, and nobody has to stay sober at the helm.",
      },
      {
        title: "Couples",
        text: "Two hours at sunset anchored off the coast, with nobody else on board. The private version of a boat trip along the Costa Brava.",
      },
    ],
    howToTitle: "How to book your trip with skipper",
    howToIntro: "From request to your first swim in five steps.",
    howToSteps: [
      {
        title: "Choose the day and the duration",
        text: "Trips of 2, 3 or 4 hours, from April to October, between 9:00 and 20:00. If you are unsure, 3 hours gives you time to reach the Tossa area at an easy pace with a swim along the way.",
      },
      {
        title: "Send your request",
        text: "Book on the website or by WhatsApp. We confirm availability and the meeting point, and payment is made in person on the day of the trip.",
      },
      {
        title: "Arrive at Blanes harbour",
        text: "Turn up about 15 minutes early with your ID or passport. The 200€ deposit is left at the harbour and returned when you get back.",
      },
      {
        title: "Sail, anchor and swim",
        text: "The skipper adapts the route to the sea that day: coves, caves and a stop at anchor to swim wherever the water is best.",
      },
      {
        title: "Back to harbour",
        text: "On your return you pay for the fuel actually used and get your deposit back. All that is left is picking the date of the next one.",
      },
    ],
    vsTitle: "With a skipper, or at the helm yourself?",
    vsIntro:
      "Both options exist in our fleet. The difference is who drives the boat: on the private excursion our skipper drives it and nobody needs a licence; when you rent self-drive, the skipper is you.",
    vsCaptainedTitle: "With a skipper: this trip",
    vsCaptainedText:
      "For anyone who wants to switch off completely, has something to celebrate, or has no boating licence and still wants to reach the Tossa caves with no limits on engine power.",
    vsSelfDriveTitle: "Self-drive: you take the helm",
    vsSelfDriveText:
      "With the Licencia de Navegación (obtained in 1 day, no exam) or a higher qualification you can rent our 80-115 hp powerboats and set your own route.",
    vsLinkLicensed: "Self-drive powerboats (licence required)",
    vsLinkFree: "What the titulín is",
    faq: [
      {
        q: "Do I need a licence or experience for this trip?",
        a: "No. The professional skipper is included and takes care of driving the boat, the route and the anchoring. All you have to do is come on board and enjoy it.",
      },
      {
        q: "How many people can come on board?",
        a: "Up to 6 people, and the skipper does not take up any of your seats. The limit is firm: the insurance policy declares the boat's occupants and we cannot take anyone extra on board.",
      },
      {
        q: "What does the price include?",
        a: "Professional skipper, mooring, cleaning, VAT and third-party liability insurance with accident cover for occupants. Fuel is not included: it is paid at the end according to what your trip actually uses.",
      },
      {
        q: "How much does the private boat trip cost?",
        a: "From 265€ for 2 hours from April to June and in September, 285€ in July and 310€ in August. There are also 3 hour trips (from 350€) and 4 hour trips (from 420€). The price is per boat, for up to 6 people.",
      },
      {
        q: "What route do we take, and who decides it?",
        a: "The usual route runs along the coves between Blanes and Tossa de Mar: Cala Sant Francesc, Santa Cristina, Fenals, Lloret and the caves around Tossa. The skipper chooses the route and the anchoring spot according to the wind and the state of the sea, and can include the cove you ask for if conditions allow.",
      },
      {
        q: "Can we swim and snorkel?",
        a: "Yes. The trip includes a stop at anchor in a cove for a swim. If you want snorkel gear or a paddleboard, they are added as an extra when you book.",
      },
      {
        q: "What happens if the weather is bad?",
        a: "If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund if the day-before AEMET forecast shows a coastal warning or wind of 15 knots or more.",
      },
      {
        q: "How is it different from renting a boat without a skipper?",
        a: "When you rent self-drive you take the helm, and for that you need at least the Licencia de Navegación. On the private excursion our skipper drives the boat: nobody in the group needs a licence and you all travel as passengers. It is the option for switching off completely, or for groups where nobody holds a licence.",
      },
    ],
    linksTitle: "Keep exploring",
    linksBlanes: "Boat rental in Blanes",
    linksTossa: "Boat rental in Tossa de Mar",
    linksPricing: "All fleet prices",
    linksGarantias: "Weather guarantee and reduced deposit",
    linksBlogTossa: "The Blanes to Tossa route by boat, step by step",
    crossLinkLabel: "Private boat excursion with skipper",
    ctaTitle: "Book your private trip with skipper",
    ctaDescription:
      "Tell us which day you want to go out and how many of you there are. We confirm availability right away and payment is made in person, with no online charges.",
    ctaButton: "Book on WhatsApp",
  },
  shopPage: {
    gate: {
      title: 'Shop in early access',
      subtitle: 'We are getting the launch ready. Enter the password to take a look.',
      placeholder: 'Password',
      button: 'Enter',
      error: 'Incorrect password',
    },
    seoTitle: "Shop: Costa Brava Culture t-shirts and tote bags | Costa Brava Rent a Boat",
    seoDescription:
      "T-shirts and tote bags from the Costa Brava Culture collection, designed with Laura Cabanas (Lloret de Mar). Limited edition, secure payment and free pickup at the port of Blanes or shipping across mainland Spain.",
    navLabel: "Shop",
    hero: {
      collabBadge: "Collaboration with Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "A capsule collection designed with Laura Cabanas, a fashion designer from Lloret de Mar: an oversize tee in two colors and a tote bag, featuring the illustration of our boat sailing the coast.",
      limitedNote: "Limited edition: once it is gone, it is gone.",
      credit: "Illustration by Laura Cabanas. Shot at the port of Blanes.",
      meta: "3 pieces",
      cta: "See the pieces",
    },
    products: {
      tee: {
        name: "Costa Brava Culture T-shirt",
        description:
          "Oversize cotton tee with the Costa Brava Rent a Boat and Laura Cabanas logos on the chest and the large illustration on the back.",
      },
      tote: {
        name: "Costa Brava Culture tote bag",
        description:
          "Royal blue canvas bag with the Costa Brava Culture illustration in white. For the beach, the shops or your boat day.",
      },
    },
    colors: {
      butter: "Butter yellow",
      navy: "Navy",
      royal: "Royal blue",
    },
    colorLabel: "Color",
    sizeLabel: "Size",
    viewBack: "View back",
    viewFront: "View front",
    viewEditorial: "On the street",
    addToCart: "Add to cart",
    outOfStock: "Sold out",
    lowStock: "Last units",
    unitsLeft: "Only {n} left",
    alsoIn: "Also in {color}",
    selectSizeFirst: "Pick your size to continue",
    fitNote: "Unisex oversized fit. If you want it closer to the body, order one size down.",
    trust: {
      pickup: "Free pickup at the port of Blanes",
      shipping: "Delivery across mainland Spain in 3 to 7 days",
      payment: "Secure payment by card, Apple Pay or Google Pay",
    },
    pack: {
      title: "Take both",
      text: "T-shirt and tote bag in the same order: we take the bundle off at checkout and home delivery is on us.",
      saving: "You save",
      instead: "instead of",
      cta: "Choose a t-shirt",
    },
    boatCta: {
      title: "The boat will not fit in the bag",
      text: "The illustration comes from one of our boats at the port of Blanes, where we rent motorboats by the hour and run skippered trips.",
      cta: "See boats and prices",
    },
    cart: {
      title: "Your cart",
      empty: "Your cart is empty. Add a tee or a tote bag to get started.",
      quantity: "Quantity",
      remove: "Remove",
      subtotal: "Subtotal",
      added: "Added to your cart",
      discount: "T-shirt + tote bundle",
      freeShippingReached: "Free home delivery included",
      toFreeShipping: "You are {importe} away from free delivery",
      shippingNote: "Free pickup at the port of Blanes or shipping to mainland Spain (4.95 EUR). You choose at checkout.",
      checkout: "Checkout",
      checkoutLoading: "Preparing payment...",
      securePayment: "Secure payment with card, Apple Pay or Google Pay",
      itemUnavailable: "Some items in your cart have sold out and are marked. Remove them to continue.",
      genericError: "We could not start the payment. Please try again in a few seconds.",
      legalNote: "By paying you accept the {enlace}.",
      legalNoteLink: "shop terms of sale",
    },
    delivery: {
      title: "Delivery",
      pickupTitle: "Pickup at the port of Blanes",
      pickupText:
        "Free. We will contact you to arrange the pickup; if you have a boat trip booked, we will hand it to you that same day at the port.",
      pickupLauraTitle: 'Pickup at Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Free. Collect your order at the Laura Cabanas store in Carrer del Carme 5, Lloret de Mar. We confirm opening hours and the address when you order.',
      shippingTitle: "Home delivery",
      shippingText: "Shipping across mainland Spain for 4.95 EUR. Delivered in 3 to 7 business days.",
    },
    designer: {
      title: "About Laura Cabanas",
      text:
        "Laura Cabanas is a fashion designer from Lloret de Mar. This capsule was born from a summer shared on the Costa Brava: her stroke and our boats, in pieces made to wear the Mediterranean.",
      cta: "Visit lauracabanas.com",
    },
    success: {
      title: "Order confirmed",
      text: "Thank you for your purchase. We have emailed you the payment receipt and we will write to arrange delivery.",
      pending: "Confirming your payment...",
      cta: "Keep shopping",
      orderLabel: "Order",
      total: "Total paid",
      discount: "Bundle discount",
    },
    cancelled: {
      title: "Payment cancelled",
      text: "No charge has been made. Your cart is still saved in case you want to finish your order.",
    },
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How does pickup at the port of Blanes work?",
        a: "At checkout, choose the pickup option (free). We will contact you to arrange a time; if you have a boat booking, we will hand you the order on the day of your trip at the same port.",
      },
      {
        q: "Do you ship outside Spain?",
        a: "For now we only ship to mainland Spain (4.95 EUR, delivery in 3 to 7 business days). If you are on holiday in the area, pickup at the port of Blanes is free.",
      },
      {
        q: "What is the fit of the t-shirt like?",
        a: "It is a unisex oversize fit. If you prefer it more fitted, we recommend going one size down from your usual one.",
      },
      {
        q: "Who is behind the design?",
        a: "The Costa Brava Culture collection is designed with Laura Cabanas, a fashion designer from Lloret de Mar, in collaboration with Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'With captain',
      licensed: 'License required',
      noLicense: 'No license needed',
    },
    pages: {
      barcelona: {
        title: 'Boats for your getaway from Barcelona',
        description: '1 hour by car or R1 train, Blanes Port is the closest option to rent a boat on the Costa Brava: boats with the Licencia de Navegación or a private excursion with a skipper.',
      },
      lloret: {
        title: 'Popular boats for your route to Lloret de Mar',
        description: 'The boats we rent most for the route to Lloret: with the Licencia de Navegación you reach Lloret beach and beyond, and with a skipper you need no qualification. Up to 7 people depending on the boat.',
      },
      blanes: {
        title: 'Popular Boats at Blanes Harbour',
        description: 'The whole fleet leaves from the same Blanes Port: boats for 6-7 people with the Licencia de Navegación and the private excursion with a skipper. These are the most booked.',
      },
      malgrat: {
        title: 'Popular Boats for Hire from Blanes Harbour',
        description: "10 minutes from Malgrat de Mar. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      santaSusanna: {
        title: 'Popular Boats for Hire from Blanes Harbour',
        description: "15 minutes from Santa Susanna. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      calella: {
        title: 'Popular Boats for Hire from Blanes Harbour',
        description: "20 minutes from Calella. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      pineda: {
        title: 'Popular boats to rent from Blanes Port',
        description: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      palafolls: {
        title: 'Popular boats to rent from Blanes Port',
        description: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      tordera: {
        title: 'Popular boats to rent from Blanes Port',
        description: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. These are the boats that take you to Lloret and Tossa de Mar.",
      },
      tossa: {
        title: 'Boats for your route to Tossa de Mar',
        description: "These are the boats that reach Tossa de Mar: with the Licencia de Navegación, obtained in 1 day with no exam, or with our Private Excursion with Captain, which requires no qualification.",
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Costa Brava',
    destLloret: 'Lloret de Mar - 25 min',
    destTossa: 'Tossa de Mar - 45 min',
    destBlanesCoves: 'Blanes Coves',
    whyRentImgAlt: 'Friends enjoying a day out boating and snorkeling on the Costa Brava',
    coastBreakImgAlt: 'Boat anchored in a cove with crystal-clear waters on the Costa Brava',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Do I need a license to rent a boat in Blanes?',
          answer: "Yes. From 1 October 2026 (RD 1188/2025) you need a qualification to skipper any rental motorboat. The Licencia de Navegación, the titulín, is enough: it takes 1 day with no exam. If you don't have it, book the private excursion with a skipper: they drive and you enjoy.",
        },
        {
          question: 'How much does it cost to rent a boat at Blanes Marina?',
          answer: 'Boats for the Licencia de Navegación come in 2, 4 or 8-hour packages from {licBaja2h} € in low season (April-June, September-October), and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). VAT, mooring, cleaning and insurance included; fuel is paid separately.',
        },
        {
          question: 'Where can I go by boat from Blanes?',
          answer: 'From Blanes Marina you can visit Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min) and Tossa de Mar (45 min). Licensed boats have greater range for more distant destinations.',
        },
        {
          question: 'Is there parking near Blanes Marina?',
          answer: 'Yes. There is free parking next to Blanes Marina. There are also restaurants, chandleries and a petrol station in the marina area.',
        },
        {
          question: 'What\'s the best time to rent a boat in Blanes?',
          answer: 'The season runs from April to October. June and September offer the best prices and fewer crowds. August is high season with the best sea conditions but higher prices.',
        },
        {
          question: 'Can I rent a boat in Blanes on the same day?',
          answer: 'Yes, we accept last-minute bookings if there\'s availability. Contact us on WhatsApp at +34 611 500 372 to check same-day availability.',
        },
        {
          question: 'Is it safe to sail from Blanes if it\'s my first time?',
          answer: 'Yes. With the private excursion with a skipper you sail with a professional on board. If you skipper yourself, you do it with the Licencia de Navegación and, before departure, we walk you through the boat, anchoring and the safety equipment. Every boat carries life jackets and emergency equipment.',
        },
        {
          question: 'How do I get to Blanes Port?',
          answer: 'Blanes Port is 60 km from Barcelona (1h by car via A-2/C-32/AP-7, exit 9 toward Blanes), 35 km from Girona (40 min via AP-7 exit 9) and 100 km from the French border. By train use the R1 Rodalies line from Barcelona-Sants (1h 30 min to Blanes station, then 10 min by bus L2 or taxi to the port). Closest airport: Girona-Costa Brava (35 km, 30 min).',
        },
        {
          question: 'Are there shops or restaurants at Blanes Port?',
          answer: 'Yes. The port area has several restaurants with seafront terraces (specialising in rice dishes and fresh fish), a small supermarket for supplies, a chandlery, fuel station, public toilets and showers. Blanes town beach is right next to the port. After your boat trip you can eat at the port or walk up to Blanes old town (10 min on foot).',
        },
      ],
      hero: {
        title: 'Boat Rentals in Blanes',
        subtitle: "Boat rental directly in Blanes Port. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper: boats for 6-7 people and a private excursion for up to 6. Free parking 100 m from the mooring. From here you sail to Sa Palomera (5 min), Cala Sant Francesc (8 min), Cala Treumal (15 min), Lloret de Mar (15-25 min) and Tossa de Mar (30-45 min).",
        badgePort: 'Blanes Harbour',
        badgeCapacity: 'Up to 7 people',
        badgeDuration: '2h-8h duration',
        imageAlt: 'Turquoise water cove near Blanes Harbour, departure point for our fleet',
      },
      sections: {
        whyBlanesTitle: 'Why Choose Blanes for Your Boat Hire?',
        strategicLocation: 'Strategic Location',
        strategicLocationDesc: 'Blanes is the southern gateway to the Costa Brava, with direct access to the most spectacular coves. From the Port of Blanes you can sail north towards Lloret de Mar or south along the coast to Malgrat de Mar.',
        safePorts: 'Safe and Well-Equipped Port',
        safePortsDesc: 'The Port of Blanes offers every convenience: parking, restaurants, nautical shops, fuel and services. A perfect starting point for your maritime adventure.',
        accessibleCoves: 'Accessible Coves',
        accessibleCovesDesc: 'From Blanes you have easy access to Cala Brava, Cala Sant Francesc, the beaches of Lloret and many unspoilt coves. Short distances mean more time to enjoy.',
        allLevels: 'For All Levels',
        allLevelsDesc: 'Whether it is your first time or you are an experienced sailor, Blanes offers calm waters for beginners and exciting routes for the more adventurous.',
        destinationsTitle: 'Top Destinations from Blanes',
        calaBrava: 'Cala Brava',
        calaBravaTime: '15 minutes by boat',
        calaBravaDesc: 'Unspoilt cove with crystal-clear waters. Perfect for snorkelling and relaxation.',
        lloretDeMar: 'Lloret de Mar',
        lloretTime: '25 minutes by boat',
        lloretDesc: 'Lively beaches with beach bars and water sports.',
        calaSantFrancesc: 'Cala Sant Francesc',
        calaSantFrancescTime: '10 minutes by boat',
        calaSantFrancescDesc: 'Sheltered cove ideal for families with young children.',
        servicesTitle: 'Services at the Port of Blanes',
        portAmenities: 'Port Amenities',
        freeParking: 'Free parking available',
        fuelStation: 'Marine fuel station',
        restaurants: 'Restaurants and cafes',
        nauticalShops: 'Nautical shops',
        howToGet: 'How to Get Here',
        fromBarcelona: 'From Barcelona: AP-7 towards Girona, exit Blanes (60 min)',
        fromGirona: 'From Girona: N-II towards Blanes (45 min)',
        fromFrance: 'From France: AP-7 towards Barcelona, exit Blanes',
        publicTransport: 'Public transport: RENFE train line R1 to Blanes',
        ctaTitle: 'Ready to Explore from Blanes?',
        ctaDescription: 'Book your boat and discover the most beautiful coves on the Costa Brava',
        ctaButton: 'Book from Blanes',
        mapTitle: 'Location - Port of Blanes',
        fleetTitle: 'Our Fleet at the Port of Blanes',
        fleetIntro: 'Our fleet is moored in Blanes Port, ready to sail from April to October. From 1 October 2026 boats are rented with a qualification: 3 licensed boats (Mingolla Brava 19, Trimarchi 57S and Pacific Craft 625, for 6-7 people) that you skipper with the Licencia de Navegación, and a Private Excursion with a skipper for those who prefer not to take the helm. Every boat is checked daily and carries third-party liability insurance.',
        fleetNoLicense: 'No licence',
        fleetLicense: 'Licence required',
        fleetFrom: 'From',
        fleetViewDetails: 'View details',
        guideTitle: 'Complete Guide: Renting a Boat in Blanes',
        guideRequirementsTitle: 'Requirements to rent a boat',
        guideRequirementsText: "From 1 October 2026 (RD 1188/2025) you need a nautical qualification to skipper a rental motorboat. The Licencia de Navegación is enough (the titulín: it takes 1 day with no exam); PNB, PER or European equivalents are also valid. You must also be over 18 and show an ID card or passport. Before departure we walk you through the boat, anchoring and the safety equipment. If you have no qualification, the private excursion with a skipper doesn't require one.",
        guideSeasonTitle: 'Season and timetables',
        guideSeasonText: 'The boating season in Blanes runs from April to October. We offer three time slots: morning (9:00-13:00), afternoon (14:00-18:00) and full day (9:00-18:00). June and September are ideal for sailing: pleasant temperatures, calm seas and fewer crowds. July and August are peak season with the best swimming conditions but higher demand, so we recommend booking in advance.',
        guideIncludedTitle: 'What is included',
        guideIncludedText: 'The rental includes VAT, mooring, cleaning, third-party liability insurance, approved safety equipment (life jackets, fire extinguisher, flares) and a swim ladder. Fuel is not included on any boat: it is paid separately according to actual consumption.',
        guideBookingTitle: 'How to book',
        guideBookingText: 'You can book your boat in three ways: through our website (we confirm via WhatsApp within 2 hours), via WhatsApp on +34 611 500 372 where we assist in Spanish, English and Catalan, or directly at the Port of Blanes if same-day availability exists. We accept last-minute bookings whenever boats are free.',
        pricingTitle: 'Boat Rental Prices in Blanes 2026',
        pricingIntro: 'Our rates vary by season and rental duration. All prices include VAT, mooring and cleaning.',
        pricingSeasons: 'Low season: April-June and September-October. Mid season: July. High season: August. A 15% weekend surcharge applies on Saturdays and Sundays.',
        pricingBoatCol: 'Boat',
        pricingCapacityCol: 'Capacity',
        pricingLowCol: 'Low Season (2h)',
        pricingHighCol: 'High Season (2h)',
        pricingFuelNote: '* Fuel is not included on any boat and is paid separately.',
        pricingFullDetails: 'View all rates and durations',
        experiencesTitle: 'Popular Experiences from Blanes',
        expSnorkelTitle: 'Snorkelling at Cala Brava',
        expSnorkelDesc: 'Sail 15 minutes to Cala Brava and discover its rocky seabeds and posidonia meadows. Crystal-clear waters with up to 15 metres visibility, perfect for spotting rock fish, starfish and octopus. Rent snorkelling gear for just 7.50 €.',
        expSunsetTitle: 'Sunset boat trip',
        expSunsetDesc: 'Book the last afternoon slot and enjoy the sunset over the sea from your boat. The golden light bathing the Costa Brava cliffs is a spectacle you will never forget. Ideal for couples and special occasions.',
        expTossaTitle: 'Day trip to Tossa de Mar',
        expTossaDesc: 'With the titulín or with a skipper, sail 30-45 min north to the Vila Vella of Tossa de Mar, past hidden coves and spectacular cliffs. Anchor in front of the medieval walls and swim in turquoise water.',
        expFishingTitle: 'Sport fishing',
        expFishingDesc: 'The waters off Blanes are rich in sea bream, sea bass and white seabream. Head out early, anchor over the rocky seabeds between Blanes and Lloret, and enjoy a day of fishing on the Costa Brava.',
        nearbyTownsTitle: 'Towns near Blanes Port',
        nearbyTownsIntro: 'Tourists staying on the Maresme coast can easily reach Blanes Port:',
        nearbyTownsMalgratTime: '10 min',
        nearbyTownsSantaSusannaTime: '15 min',
        nearbyTownsCalellaTime: '20 min by car',
        nearbyTownsConjunction: 'and',
        nearbyTownsTransport: 'Also accessible by RENFE train line R1.',
        crossLinksTitle: 'Explore our services from Blanes',
        crossLinkCostaBrava: 'Explore the entire Costa Brava by boat',
        crossLinkLicenseFree: 'No licence: what changes from 1 October',
        crossLinkLicensed: 'Licensed boats in Blanes',
        crossLinkPricing: 'Prices and rates by season',
        crossLinkLloret: 'Boat trip to Lloret de Mar',
        crossLinkTossa: 'Sail to Tossa de Mar',
        mapIframeTitle: 'Location map - Blanes Port',
      },
      schema: {
        name: 'Boat Rental in Blanes, Costa Brava',
        description: 'Boat rental in Blanes with the Licencia de Navegación or with a skipper. Blanes Port, Costa Brava. Boats for up to 7 people.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Do I need a license or experience to reach Lloret by boat?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. With the titulín you skipper to Lloret beach in about 15-25 minutes; with the private excursion with a skipper you need no qualification or experience.",
        },
        {
          question: 'How far can I go by boat from Blanes towards Lloret?',
          answer: 'With the Licencia de Navegación you reach the whole Lloret coastline: the 7 coves between Blanes and Fenals Beach, Lloret town beach, Cala Banys and Cala Canyelles, and you can carry on to Tossa de Mar. Until 30 September 2026 licence-free boats had to stop at Fenals; that option no longer exists.',
        },
        {
          question: 'How much does it cost to rent a boat to go to Lloret?',
          answer: 'Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € (low season), and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.',
        },
        {
          question: 'Can I reach Tossa de Mar via Lloret?',
          answer: 'Yes. Tossa is about 4-5 miles north of Fenals. From Blanes you get there in 30-45 minutes with a boat for the Licencia de Navegación (LN) or, if you have no qualification, with the Private Excursion with Captain.',
        },
        {
          question: 'What happens if the sea is rough?',
          answer: 'If the forecast shows >20 knots sustained or a warning for waves >1.5 m, we don\'t go out and you choose: a new date at no cost, a 12-month voucher or a full refund. The Blanes–Fenals stretch is sheltered from the Tramuntana by the coast itself, so it\'s one of the safest for beginners even with a north wind.',
        },
        {
          question: 'How do I get from Lloret de Mar to the Port of Blanes?',
          answer: 'By car it is 10 minutes on the GI-682 (free parking 100 m from the port). By bus, the Lloret-Blanes line takes about 20 minutes. A taxi costs around 15-18 euros. There is no rental base inside Lloret: all departures are from the Port of Blanes.',
        },
        {
          question: 'Which coves will I see on the boat route to Lloret?',
          answer: 'Leaving Blanes Port you\'ll pass Cala Sant Francesc, Sa Forcanera, Santa Cristina beach, Cala Treumal and Cala Sa Boadella before reaching Fenals Beach. They are the most photographed coves of the southern Costa Brava and, past Fenals, the route continues to Lloret town beach.',
        },
      ],
      hero: {
        title: 'Boat Rental in Lloret de Mar: Route from Blanes with Licence or Skipper',
        subtitle: "From Blanes port to Lloret beach, with seven unspoilt Costa Brava coves along the way. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
        badgeFrom: 'From Blanes Harbour',
        badgeTime: '15-25 min by boat',
        badgeCapacity: 'Up to 7 people per boat',
      },
      sections: {
        whyLloretTitle: 'Why Visit Lloret de Mar by Boat?',
        uniquePerspective: 'A Unique Perspective',
        uniquePerspectiveDesc: 'Seeing Lloret de Mar from the sea offers a completely different perspective. Admire its iconic cliffs, hidden coves and the famous "La Dona Marinera" sculpture from the water.',
        spectacularBeaches: 'Spectacular Beaches',
        spectacularBeachesDesc: 'Lloret boasts some of the finest beaches on the Costa Brava: Lloret Beach, Cala Boadella, Santa Cristina and Cala Treumal. Each with its own special charm.',
        vibrantAtmosphere: 'Vibrant Atmosphere',
        vibrantAtmosphereDesc: 'Lloret de Mar is famous for its lively atmosphere, beach bars, seafront restaurants and a wide range of entertainment. Perfect for all types of visitors.',
        easyAccess: 'Easy Access by Boat',
        easyAccessDesc: 'Just 25 minutes sailing from Blanes to Lloret. You can anchor near the main beaches or explore the more secluded coves before reaching the centre.',
        beachesTitle: 'Main Beaches and Coves of Lloret de Mar',
        playaLloret: 'Lloret Beach',
        playaLloretSub: 'Main beach - 1.5 km',
        playaLloretDesc: 'The main beach of Lloret with full services, restaurants and a lively atmosphere.',
        calaBoadella: 'Cala Boadella',
        calaBoadellaSub: 'Naturist cove',
        calaBoadellaDesc: 'A quiet naturist cove south of Lloret, ideal for those seeking peace and tranquillity.',
        santaCristina: 'Santa Cristina',
        santaCristinaSub: 'Family beach',
        santaCristinaDesc: 'A lovely family beach with chapels and excellent views. Less crowded than the main beach.',
        whatToDoTitle: 'What to Do in Lloret de Mar',
        entertainment: 'Entertainment and Leisure',
        nightlife: 'Nightclubs and nightlife',
        restaurantsSea: 'Seafront restaurants',
        waterSports: 'Water sports',
        santaClotildeMirador: 'Santa Clotilde Viewpoint',
        pointsOfInterest: 'Points of Interest',
        mujerMarinera: '"La Dona Marinera" Sculpture',
        castilloSantJoan: 'Sant Joan Castle',
        jardinesSantaClotilde: 'Santa Clotilde Gardens',
        sportsMarina: 'Sports marina',
        navigationTipsTitle: 'Navigation Tips for Lloret',
        recommendedRoute: 'Recommended Route',
        recommendedRouteDesc: 'From the Port of Blanes, head north following the coastline. You will pass Cala Sant Francesc and S\'Abanell before reaching Lloret. Always keep the coast in sight.',
        bestTimes: 'Best Times',
        bestTimesDesc: 'Mornings (9:00-12:00) to avoid the crowds. Afternoons (16:00-19:00) to enjoy the livelier atmosphere. Avoid weekends in peak season if you prefer peace and quiet.',
        whereToAnchor: 'Where to Anchor',
        whereToAnchorDesc: 'Lloret Beach: designated area for recreational boats (signposted). Cala Boadella: free anchoring but respect swimmers. Santa Cristina: anchor in the southern part of the beach.',
        safety: 'Safety',
        safetyDesc: 'Lloret can have heavier maritime traffic. Keep a safe distance from other boats. Respect swimming zones and marker buoys.',
        ctaTitle: 'Ready for Your Trip to Lloret de Mar?',
        ctaDescription: 'Book your boat from the Port of Blanes and discover the best beaches of Lloret de Mar in complete freedom and comfort.',
        ctaButton: 'Book a Trip to Lloret',
        crossLinkingText: 'We also offer services for tourists staying in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> and <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. From these towns on the Maresme coast, you can reach the Port of Blanes in 10-20 minutes by car.',
        relatedTitle: 'Related services and destinations',
        relatedLicenseFree: 'No licence: what changes from 1 October',
        relatedPricing: 'View prices by season',
        relatedTossa: 'Continue your route to Tossa de Mar',
        relatedCostaBrava: 'Boat rentals on the Costa Brava',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Can I reach Tossa de Mar by boat from Blanes?',
          answer: 'Yes. With the Licencia de Navegación (LN), the 1-day titulín with no exam, you skipper one of our licensed boats to Tossa in 30-45 minutes. If you have no qualification, book the Private Excursion with Captain. From 1 October 2026 licence-free boats are no longer rented.',
        },
        {
          question: 'How long does it take by boat from Blanes to Tossa?',
          answer: 'Between 30 and 45 minutes from Blanes Marina. 7 miles of spectacular coast with cliffs and hidden coves.',
        },
        {
          question: 'How much does the Private Excursion with Captain to Tossa cost?',
          answer: 'Pacific Craft 625 with professional skipper, 4 h maximum, up to 6 people (plus the skipper). From {excursionBaja4h} € for the 4 hours in low season (April–June, September–close). Includes VAT, skipper, mooring, cleaning and insurance. Fuel extra.',
        },
        {
          question: 'How much does it cost to rent to Tossa with the Licencia de Navegación (LN)?',
          answer: 'Fixed packs 2 h / 4 h / 8 h, without skipper. From {licBaja2h} € (2 h low season) with licensed boats. 3 seasonal tiers. Deposit 500 €. VAT, mooring, cleaning and insurance included; fuel extra.',
        },
        {
          question: 'Can I disembark in Tossa town from the boat?',
          answer: 'There is no public tourist mooring in Tossa. You can anchor in nearby coves such as Cala Llevadó, Mar d\'en Roig or Cala Pola.',
        },
        {
          question: 'Is it worth going to Tossa by boat if I don\'t have a license?',
          answer: 'Yes, via the Private Excursion with Captain (Pacific Craft 625, 4 h, from {excursionBaja4h} €). The only option without needing a license.',
        },
      ],
      hero: {
        title: 'Boat Rental in Tossa de Mar: with the Licencia de Navegación or Skippered Excursion',
        subtitle: 'Sail past the Vila Vella, the only medieval castle over the sea in the western Mediterranean. From Blanes harbour, 30-45 minutes with the Licencia de Navegación (LN) or the Private Excursion with Captain.',
        badgeFrom: 'From Blanes Harbour',
        badgeTime: '30-45 min with a licence',
        badgeCapacity: '4-7 people',
      },
      sections: {
        whyTossaTitle: 'Why Visit Tossa de Mar by Boat?',
        jewelCostaBrava: 'The Jewel of the Costa Brava',
        jewelCostaBravaDesc: 'Tossa de Mar is considered one of the most beautiful towns in Spain. Its famous Vila Vella (old town), a 12th-century fortified settlement, is unique on the entire Costa Brava and offers spectacular views from the sea.',
        historicHeritage: 'Historic Heritage',
        historicHeritageDesc: 'The medieval walls surrounding the Vila Vella are a National Historic-Artistic Monument. From the sea you will have the best view of this 13th-century fortress that once protected the coast from pirates and invaders.',
        paradisiacalCoves: 'Paradise Coves',
        paradisiacalCovesDesc: 'Tossa boasts some of the most unspoilt and crystal-clear coves on the Costa Brava: Cala Pola, Cala Bona and Cala d\'es Codolar. Many are only accessible from the sea, perfect for anchoring and enjoying in private.',
        panoramicNavigation: 'Panoramic Sailing',
        panoramicNavigationDesc: '30-45 min sailing along the coast will reveal cliffs, secret coves, and the silhouette of Tossa growing on the horizon until its full majesty is unveiled. An unforgettable experience.',
        attractionsTitle: 'Top Attractions of Tossa de Mar',
        vilaVella: 'Vila Vella',
        vilaVellaSub: '12th century - National Heritage',
        vilaVellaDesc: 'Fortified medieval town with walls, towers and cobbled streets. Spectacular views from the sea.',
        playaGrande: 'Platja Gran',
        playaGrandeSub: 'Main beach',
        playaGrandeDesc: 'A wide golden-sand beach sheltered by the medieval walls. Perfect for anchoring nearby.',
        virginCoves: 'Unspoilt Coves',
        virginCovesSub: 'Only accessible by sea',
        virginCovesDesc: 'Cala Pola, Cala Bona, Es Codolar. Crystal-clear waters and absolute tranquillity.',
        whatToDoTitle: 'What to Do in Tossa de Mar',
        cultureHistory: 'Culture and History',
        exploreVilaVella: 'Explore the medieval Vila Vella',
        climbWalls: 'Climb the walls and towers',
        municipalMuseum: 'Municipal Museum',
        tossaLighthouse: 'Tossa Lighthouse',
        natureRelax: 'Nature and Relaxation',
        diveCrystalWaters: 'Dive in crystal-clear waters',
        anchorSecretCoves: 'Anchor in secret coves',
        coastalPaths: 'Coastal walking paths',
        sunsetFromSea: 'Sunsets from the sea',
        navigationTipsTitle: 'Navigation Tips for Tossa',
        recommendedRoute: 'Recommended Route',
        recommendedRouteDesc: 'From the Port of Blanes, sail north past Lloret de Mar. Continue following the coastline until you spot the medieval towers of Tossa. The silhouette of the Vila Vella is unmistakable from afar.',
        bestSeason: 'Best Season',
        bestSeasonDesc: 'May to October. June and September offer the best balance: good weather, calm seas and fewer crowds. Avoid August if you are looking for peace and quiet.',
        anchoringZones: 'Anchoring Zones',
        anchoringZonesDesc: 'Platja Gran: designated area for recreational boats. Cala Pola: free anchoring in crystal-clear waters. Es Codolar: unspoilt cove ideal for spending the day. Keep clear of signposted swimming zones.',
        safeNavigation: 'Safe Navigation',
        safeNavigationDesc: 'Reaching Tossa requires planning. Check the weather, bring enough fuel and water. Respect speed limits in coastal areas and always keep the shore in sight.',
        ctaTitle: 'Ready to Discover Tossa de Mar?',
        ctaDescription: 'Book your boat from the Port of Blanes and experience the unique thrill of arriving by sea at the most beautiful medieval town on the Costa Brava.',
        ctaButton: 'Book a Trip to Tossa',
        warningTitle: 'Two ways to reach Tossa from Blanes',
        warningBody: "From 1 October 2026 licence-free boats are no longer rented. To reach Tossa from Blanes you have two options: (1) self-drive rental with the Licencia de Navegación (fixed packages 2 h / 4 h / 8 h from {licBaja2h} € with Mingolla Brava 19, Trimarchi 57S or Pacific Craft 625, VAT, mooring, cleaning and insurance included; fuel and 500 € deposit separate), or (2) the <a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Private Excursion with Captain</a> (Pacific Craft 625 + skipper, 4 h maximum, up to 6 pax, from {excursionBaja4h} € for the 4 hours with VAT, skipper, mooring, cleaning and insurance included; fuel separate). If you don't have the licence yet, the Licencia de Navegación is obtained in 1 day with no exam.",
        crossLinkingText: 'We also offer service for tourists staying in <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> and <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. From these towns on the Maresme coast, Blanes Port can be reached in 10-20 minutes by car.',
        relatedTitle: 'Related services and destinations',
        relatedCostaBrava: 'More destinations on the Costa Brava',
        relatedLicensed: 'Licensed boats to reach Tossa',
        relatedPricing: 'Check prices and seasons',
        relatedLloret: 'Intermediate route: Lloret de Mar by boat',
        relatedBlanes: 'Departure port: Blanes',
      },
    },
    malgrat: {
      hero: {
        title: 'Boat Rental near Malgrat de Mar',
        subtitle: 'Staying in Malgrat de Mar? Blanes Port is just 10 minutes by car. Rent a boat and discover the most beautiful coves of the Costa Brava.',
        badgeDistance: '8 km from Blanes',
        badgeTime: '10 min by car',
        badgeBeach: 'Family beach',
        imageAlt: 'Costa Brava cove with cliffs and pine trees, 25 minutes by boat from Blanes Harbour',
      },
      sections: {
        whyRentTitle: 'Why Rent a Boat from Blanes?',
        closestPort: 'The Closest Port',
        closestPortDesc: 'Blanes is the nearest marina to Malgrat de Mar, just 10 minutes along the N-II. Licensed boats and an excursion with a skipper, ready to set sail with every comfort.',
        varietyBoats: 'With Licence or Skipper',
        varietyBoatsDesc: "Licensed boats for 6-7 people that you skipper with the Licencia de Navegación (obtained in 1 day, no exam), or a private excursion with a skipper for up to 6 people.",
        fuelIncluded: 'Clear Prices',
        fuelIncludedDesc: 'Fixed 2, 4 or 8-hour packages with VAT, mooring, cleaning and insurance included. Fuel is paid separately according to actual consumption.',
        noExperience: 'No Licence? Go with a Skipper',
        noExperienceDesc: 'If you\'ve never sailed, the private excursion with a skipper is for you: you enjoy the coves and they drive. And if you want to take the helm, the titulín takes 1 day, with no exam.',
        townAttractionsTitle: 'What to See in Malgrat de Mar',
        attraction1: 'Malgrat Beach',
        attraction1Desc: 'Wide golden sand beach with all services. Ideal for families with beach bars and sports areas.',
        attraction2: 'Parc Francesc Macià',
        attraction2Desc: 'Large urban park with gardens, playgrounds and green spaces. Perfect for afternoon walks.',
        attraction3: 'Seafront Promenade',
        attraction3Desc: 'Promenade along the sea with restaurants, ice cream shops and Mediterranean views. Relaxed family atmosphere.',
        howToGetTitle: 'How to Get to Blanes Port',
        byCar: 'By Car',
        byCarDesc: 'From Malgrat de Mar, take the N-II towards Blanes. 8 km, about 10 minutes. Follow signs to "Port de Blanes".',
        byTaxi: 'By Taxi',
        byTaxiDesc: 'A taxi from Malgrat de Mar to Blanes Port costs approximately 12-15 € and takes about 10 minutes.',
        byPublicTransport: 'By Public Transport',
        byPublicTransportDesc: 'RENFE train line R1 from Malgrat de Mar to Blanes (5 minutes, every 30 min). From the station, 15 min walk to the port.',
        parkingAtBlanes: 'Parking in Blanes',
        parkingAtBlanesDesc: 'Free parking available near Blanes Port. In summer we recommend arriving early to secure a spot.',
        boatDestinationsTitle: 'What to Explore by Boat from Blanes',
        boatDestinationsDesc: 'From Blanes Port you can sail north to Lloret de Mar (25 min) and Tossa de Mar (30-45 min), discovering pristine coves like Cala Sant Francesc and Cala Brava along the way.',
        ctaTitle: 'From Malgrat de Mar? Your Boat Awaits in Blanes',
        ctaDescription: 'Just 10 minutes by car. Book your boat and discover the Costa Brava from the sea.',
        ctaButton: 'Book a Boat from Blanes',
      },
      faqItems: [
        {
          question: 'How far is Malgrat de Mar from Blanes Marina?',
          answer: 'Malgrat de Mar is just 8 km from Blanes Marina, about 10 minutes by car on the N-II. You can also get there by RENFE train on the R1 line in just 5 minutes.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Do I need a boating license?',
          answer: "Yes. From 1 October 2026 (RD 1188/2025) you need a qualification to skipper any rental motorboat. The Licencia de Navegación, the titulín, is enough: it takes 1 day with no exam. If you don't have it, book the private excursion with a skipper: they drive and you enjoy.",
        },
        {
          question: 'Is there parking at Blanes Marina?',
          answer: 'Yes, there is free parking available near Blanes Marina. In high season we recommend arriving early to secure a space, or considering train/taxi.',
        },
        {
          question: 'Can I rent the boat directly from Malgrat de Mar?',
          answer: 'No. Malgrat de Mar does not have a marina or motorboat rental facility. The nearest marina to Malgrat is Blanes Marina (8 km, 10 min by car or 5 min by R1 train). All our boats depart from and return to Blanes Marina.',
        },
        {
          question: 'What coves can I reach by boat from Blanes if I\'m staying in Malgrat?',
          answer: 'From Blanes, in about 25 minutes along the coast you pass 7 coves: Sa Forcanera, Cala Sant Francesc, Cala de s\'Agulla, Cala Treumal, Santa Cristina Beach, Cala Sa Boadella and Fenals Beach (south of Lloret). With a boat for the Licencia de Navegación (LN) or with the private excursion with a skipper you can carry on to Lloret town and Tossa de Mar (30-45 min).',
        },
        {
          question: 'Is there a transfer service from Malgrat hotels to Blanes Marina?',
          answer: 'We don\'t offer a direct transfer, but the journey is very short: 5 minutes by R1 train (Malgrat → Blanes) or 10 minutes by car/taxi (approximate cost 12-15 €). Blanes station is a 10-minute walk from the marina. There\'s also local bus L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'How far is Santa Susanna from Blanes Marina?',
          answer: 'Santa Susanna is 12 km from Blanes Marina, about 15 minutes by car on the N-II. You can also get there by RENFE train on the R1 line in just 10 minutes.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes if I\'m in Santa Susanna?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Do I need a boating license to rent a boat?',
          answer: "Yes. From 1 October 2026 (RD 1188/2025) you need a qualification to skipper any rental motorboat. The Licencia de Navegación, the titulín, is enough: it takes 1 day with no exam. If you don't have it, book the private excursion with a skipper: they drive and you enjoy.",
        },
        {
          question: 'Is it easy to get there by public transport from Santa Susanna?',
          answer: 'Yes, the RENFE R1 line connects Santa Susanna with Blanes in just 10 minutes. Trains run every 30 minutes in high season. Blanes station is a 10-minute walk from the marina.',
        },
        {
          question: 'Is there boat rental in Santa Susanna itself?',
          answer: 'No. Santa Susanna has a wide beach but does not have a marina or motorboat rental service. The nearest marina is Blanes Marina (12 km, 15 min by car or 10 min by R1 train). It\'s the most practical rental point if you\'re staying in Santa Susanna.',
        },
        {
          question: 'What\'s the best boat trip if I\'m staying in Santa Susanna?',
          answer: "From Blanes we recommend: (a) 4h private excursion with a skipper to Tossa and Cala Bona (from {excursionBaja4h} €, ideal if you have no qualification or boating experience); (b) 4h boat with the Licencia de Navegación (LN) to anchor in 2-3 coves between Blanes and Lloret or head up to Tossa (from 255 € / 4h). If nobody in the group has a qualification, the titulín takes 1 day with no exam.",
        },
        {
          question: 'Can I do a sunset boat trip from Santa Susanna?',
          answer: 'Yes, it\'s very popular. From Blanes you can head out at sunset (18:30-21:00 depending on the month) with a boat for the Licencia de Navegación on a 2-hour package, from {licBaja2h} €, or with the private excursion with a skipper. You\'ll cruise the 7 coves in golden light. From Santa Susanna it\'s 15 min by road or 10 min by train. Book ahead in summer.',
        },
        {
          question: 'Can I take a boat trip from Santa Susanna without driving myself?',
          answer: 'Yes. Book the private excursion with a skipper: a boat trip from Blanes Port lasting 2 to 4 hours for up to 6 people, with stops to swim and snorkel. No qualification needed. Ideal if you travel with family and prefer to just enjoy.',
        },
      ],
      hero: {
        title: 'Boat Rental near Santa Susanna',
        subtitle: 'On holiday in Santa Susanna? Blanes Port is just 15 minutes away by road. Rent a boat with the titulín or sail with a skipper and explore the Costa Brava.',
        badgeDistance: '12 km from Blanes',
        badgeTime: '15 min by car',
        badgeBeach: 'Resort area',
        imageAlt: 'Cliff-lined coast with turquoise waters of the Costa Brava, accessible by boat from Blanes',
      },
      sections: {
        whyRentTitle: 'Why Rent a Boat from Blanes?',
        closestPort: 'Nearby and Accessible Port',
        closestPortDesc: 'Blanes Port is the nearest boat rental point to Santa Susanna. Just 15 minutes by road, with licensed boats and an excursion with a skipper ready for your adventure.',
        varietyBoats: 'Boats for Everyone',
        varietyBoatsDesc: 'With the Licencia de Navegación you skipper boats for 6-7 people; without a qualification, you go out with a skipper on the private excursion (up to 6 people).',
        fuelIncluded: 'No Hidden Costs',
        fuelIncludedDesc: 'VAT, mooring, cleaning, insurance, life jackets and safety equipment included. Fuel is paid separately according to consumption.',
        noExperience: 'First Time? No Problem',
        noExperienceDesc: 'If you\'ve never sailed, the private excursion with a skipper is for you: you enjoy the coves and they drive. And if you want to take the helm, the titulín takes 1 day, with no exam.',
        townAttractionsTitle: 'What to See in Santa Susanna',
        attraction1: 'Santa Susanna Beach',
        attraction1Desc: 'Fine sand beach with calm waters, perfect for families. Blue flag award and all services.',
        attraction2: 'Castell de Can Rates',
        attraction2Desc: 'Medieval defense tower from the 16th century. Cultural centre with exhibitions and panoramic views.',
        attraction3: 'Resort & Spa Area',
        attraction3Desc: 'Santa Susanna is famous for its spa hotels and thermal baths. Combine a boat day with an afternoon of relaxation.',
        howToGetTitle: 'How to Get to Blanes Port',
        byCar: 'By Car',
        byCarDesc: 'From Santa Susanna, take the N-II or C-32 towards Blanes. 12 km, about 15 minutes. Follow signs to "Port de Blanes".',
        byTaxi: 'By Taxi',
        byTaxiDesc: 'Taxi from Santa Susanna to Blanes Port: approximately 18-22 €, about 15 minutes.',
        byPublicTransport: 'By Public Transport',
        byPublicTransportDesc: 'RENFE train line R1 from Santa Susanna to Blanes (10 minutes, every 30 min). From the station, 15 min walk to the port.',
        parkingAtBlanes: 'Parking in Blanes',
        parkingAtBlanesDesc: 'Free parking available next to Blanes Port. In high season, we recommend arriving before 10:00.',
        boatDestinationsTitle: 'Boat Destinations from Blanes',
        boatDestinationsDesc: 'Explore the northern coast to Lloret de Mar (25 min) and Tossa de Mar (30-45 min). Discover coves like Cala Sant Francesc, Cala Brava and pristine beaches between Blanes and Lloret.',
        ctaTitle: 'From Santa Susanna? 15 Minutes from Your Adventure',
        ctaDescription: 'Blanes Port is waiting for you. Book with the titulín or with a skipper and discover the Costa Brava from the sea.',
        ctaButton: 'Book a Boat from Blanes',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'How far is Calella from Blanes Marina?',
          answer: 'Calella is 17 km from Blanes Marina, about 20 minutes by car on the N-II. You can also get there by RENFE train on the R1 line in just 15 minutes.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes if I\'m in Calella?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Do I need prior experience to rent a boat?',
          answer: "No previous experience is needed. With the private excursion with a skipper you don't drive. If you want to take the helm you need the Licencia de Navegación (obtained in 1 day, no exam), and before departure we walk you through the boat, anchoring and safety rules.",
        },
        {
          question: 'Can I get to and from Calella by public transport?',
          answer: 'Yes, the RENFE R1 line connects Calella with Blanes in 15 minutes. Trains run every 30 minutes in season. Blanes station is about a 10-minute walk from the marina.',
        },
        {
          question: 'Is there boat rental in Calella itself?',
          answer: 'Calella is the largest town in the area but does not have a marina with motorboat rental service. The nearest marinas are Blanes (17 km north, best fleet in the area) and Arenys de Mar (15 km south, higher prices). We recommend Blanes for better value and a direct R1 connection in 15 minutes.',
        },
        {
          question: 'Can I do a boat trip from Calella to Tossa de Mar?',
          answer: 'Not directly from Calella (there is no rental there). From Blanes, yes: with a boat for the Licencia de Navegación (LN) you reach Tossa in 30-45 min (from {licBaja2h} €/2h), or with our 4h Private Excursion with Captain to Tossa including Cala Bona and Vila Vella (from {excursionBaja4h} € for up to 6 people, plus the skipper), which requires no qualification.',
        },
        {
          question: 'How much does the R1 train from Calella to Blanes cost?',
          answer: 'A single R1 ticket Calella → Blanes costs approximately 3 € (ATM zone 4-5 fare). With a T-Casual 10-journey card it\'s more economical. Duration: 15 minutes. Frequency: every 30 minutes in season. From Blanes station to the Marina it\'s a 10-minute walk or 3 min by taxi.',
        },
      ],
      hero: {
        title: 'Boat Rental near Calella',
        subtitle: 'Staying in Calella? Just 20 minutes by car from Blanes Port. Rent a boat and live a unique Costa Brava experience.',
        badgeDistance: '17 km from Blanes',
        badgeTime: '20 min by car',
        badgeBeach: 'Playa Gran',
        imageAlt: 'Hidden Costa Brava cove with crystal-clear water, on the boat route from Blanes',
      },
      sections: {
        whyRentTitle: 'Why Rent a Boat from Blanes?',
        closestPort: 'Your Costa Brava Port',
        closestPortDesc: 'Blanes is the most accessible marina from Calella. 20 minutes via the C-32 or N-II, with licensed boats, an excursion with a skipper and professional service.',
        varietyBoats: 'Full Fleet',
        varietyBoatsDesc: "Licensed boats for holders of the Licencia de Navegación (obtained in 1 day, no exam) and a private excursion with a skipper for those who prefer not to drive.",
        fuelIncluded: 'Clear Price',
        fuelIncludedDesc: 'VAT, mooring, cleaning, life jackets and safety equipment included. Fuel is paid separately.',
        noExperience: 'For All Levels',
        noExperienceDesc: 'If you\'ve never sailed, the private excursion with a skipper is for you: you enjoy the coves and they drive. And if you want to take the helm, the titulín takes 1 day, with no exam.',
        townAttractionsTitle: 'What to See in Calella',
        attraction1: 'Playa Gran de Calella',
        attraction1Desc: 'Urban beach of 2 km with blue flag, beach bars, water sports and a lively seafront promenade.',
        attraction2: 'Calella Lighthouse',
        attraction2Desc: 'Historic lighthouse atop the town with spectacular panoramic views of the Mediterranean and Maresme coast.',
        attraction3: 'Parc Dalmau & Old Town',
        attraction3Desc: 'Centennial park with Mediterranean pines and old town with cobbled streets, churches and charming squares.',
        howToGetTitle: 'How to Get to Blanes Port',
        byCar: 'By Car',
        byCarDesc: 'From Calella, take the C-32 towards Blanes. 17 km, about 20 minutes. Follow signs to "Port de Blanes".',
        byTaxi: 'By Taxi',
        byTaxiDesc: 'Taxi from Calella to Blanes Port: approximately 25-30 €, about 20 minutes.',
        byPublicTransport: 'By Public Transport',
        byPublicTransportDesc: 'RENFE train line R1 from Calella to Blanes (15 minutes, every 30 min). From Blanes station, 15 min walk to the port.',
        parkingAtBlanes: 'Parking in Blanes',
        parkingAtBlanesDesc: 'Free parking near Blanes Port. In summer we recommend arriving early or considering a taxi/train.',
        boatDestinationsTitle: 'Explore the Costa Brava by Boat',
        boatDestinationsDesc: 'From Blanes sail to Lloret de Mar (25 min) or Tossa de Mar (30-45 min). Pristine coves, crystal waters and the most beautiful Mediterranean coast await.',
        ctaTitle: 'From Calella? Your Adventure Starts in Blanes',
        ctaDescription: '20 minutes by road from Blanes Port. With the titulín or with a skipper, explore the Costa Brava.',
        ctaButton: 'Book a Boat from Blanes',
      },
    },
    costaBrava: {
      hero: {
        title: 'Boat Rental on the Costa Brava',
        subtitle: "Discover the best coves and beaches of the Costa Brava aboard our boats. Departures from Blanes Port, in the heart of the Catalan coast. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
        badgePort: 'Port of Blanes',
        badgeCapacity: 'Up to 7 people',
        badgeLicense: 'With titulín or skipper',
      },
      sections: {
        introP1: 'The Costa Brava is one of the most spectacular nautical destinations in the Mediterranean. With over 200 kilometres of coastline between Blanes and the French border, it offers a unique combination of cliffs, coves with crystal-clear waters, medieval villages and nature that can only be appreciated from the sea.',
        introP2: "At Costa Brava Rent a Boat we offer the simplest boat rental on the Costa Brava: choose your boat in Blanes Port and sail at your own pace. To skipper, the Licencia de Navegación is enough (obtained in 1 day, no exam); if you don't have it, go out with our skipper. Before departure we walk you through the boat and give you everything you need for a perfect day at sea.",
        introP3: 'The price includes VAT, mooring, cleaning, third-party liability insurance and safety equipment; fuel is paid separately according to consumption. No hidden costs. Book today and discover why thousands of families choose the Costa Brava every summer for their boating adventures.',
        whyChooseTitle: 'Why choose the Costa Brava for boat rental',
        covesTitle: 'Coves and beaches inaccessible by land',
        covesDesc: 'The Costa Brava hides dozens of coves that can only be visited by boat. From Blanes, in just 15-45 minutes you will reach pristine beaches with turquoise waters without the crowds of the main beaches. Cala Brava, Cala Sant Francesc, Sa Forcanera and many more await.',
        calmWatersTitle: 'Calm, sheltered waters',
        calmWatersDesc: 'The orientation of the coast and its numerous bays create ideal conditions for sailing, even for beginners. The waters are calm and crystal-clear, perfect for swimming, snorkelling or simply enjoying the sunshine on board.',
        accessibleTitle: 'Accessible from Barcelona and Girona',
        accessibleDesc: 'Our home port in Blanes is just 70 minutes from Barcelona and 35 minutes from Girona by motorway. Free parking next to the port. The perfect getaway for a full or half day of nautical adventure.',
        allLevelsTitle: 'For all skill levels',
        allLevelsDesc: 'Whether you\'ve never sailed or you\'re an experienced skipper, we have an option for you: the private excursion with a skipper if you\'d rather not drive, and 80 to 115 HP boats you take out with the Licencia de Navegación to explore further.',
        navigationGuideTitle: 'Costa Brava Navigation Guide',
        routeBlanesLloret: 'Blanes - Lloret de Mar: 15-30 min, easy',
        routeBlanesLloretDesc: 'One of the most popular routes on the Costa Brava. Heading north from the Port of Blanes, we skirt cliffs and hidden coves until we reach the lively beaches of Lloret. Suitable for all levels, with sheltered waters and the coast always in sight. Perfect for a half-day trip with a stop at Cala Treumal.',
        routeBlanesTossa: 'Blanes - Tossa de Mar: 30-45 min, medium, with licence or skipper',
        routeBlanesTossaDesc: 'The most spectacular route on the whole coast. Passing Lloret de Mar and its coves, you\'ll reach the iconic Vila Vella of Tossa de Mar, the medieval fortress rising above the Mediterranean. It\'s done with a boat for the Licencia de Navegación or with the private excursion with a skipper.',
        routeBlaneSantFeliu: 'Blanes - Sant Feliu de Guixols: 1.5h, advanced, licence required',
        routeBlaneSantFeliuDesc: 'This route passes through the wildest coves between Tossa de Mar and Sant Feliu de Guixols, including stops at Cala Giverola, Cala Futadera and Cala Senyor Ramon. Open-sea navigation requiring planning and attention to weather conditions.',
        routeBlaneCalaBrava: 'Blanes - Cala Brava: 15 min, easy',
        routeBlaneCalaBravaDesc: 'The perfect quick getaway for families and beginners. Just 15 minutes separate the Port of Blanes from this pristine cove with crystal-clear waters, ideal for snorkelling and relaxation. Easy anchoring on sand, sheltered from the wind. Our recommendation for first-time boating experiences.',
        boatTypesTitle: 'Types of Boats for the Costa Brava',
        noLicenseTitle: 'Excursion with Skipper',
        noLicensePower: 'Professional skipper on board',
        noLicenseCapacity: 'Up to 6 people on board',
        noLicenseNavigation: 'No qualification needed',
        noLicenseFuel: 'Fuel not included on any boat',
        noLicensePrice: 'Trips of 2 to 4 hours',
        noLicenseDesc: 'The private excursion with a skipper is the option for families and groups who want to discover the coves without driving: the skipper picks the cove of the day according to the wind and you just enjoy. It leaves Blanes Port on the Pacific Craft 625, for up to 6 people plus the skipper. VAT, skipper, mooring, cleaning and insurance included; fuel is paid separately.',
        licensedTitle: 'Licensed Boats',
        licensedPower: '80 HP to 115 HP',
        licensedCapacity: 'Up to 7 persons on board',
        licensedNavigation: 'Open-sea navigation with no limits',
        licensedFuel: 'Fuel NOT included (separate deposit)',
        licensedPrice: '2, 4 and 8-hour packages',
        licensedDesc: 'For qualified sailors looking to explore beyond the immediate coastline. Our licensed boats offer greater power, range and capacity. Ideal for reaching Tossa de Mar, Sant Feliu de Guixols or even the Medes Islands. Fuel is charged separately based on actual consumption. The Licencia de Navegación (LN) is enough; PNB, PER or European equivalents are also valid.',
        bestCovesTitle: 'The Best Coves on the Costa Brava by Boat',
        calaBravaName: 'Cala Brava',
        calaBravaDesc: 'A hidden gem just 15 minutes by boat from Blanes. This pristine cove offers intense turquoise waters and a spectacular seabed for snorkelling. Surrounded by pine-covered cliffs, it is one of the few corners of the Costa Brava that retains its wild, natural state. Easy anchoring on sand at shallow depth.',
        calaSantFrancescName: 'Cala Sant Francesc',
        calaSantFrancescDesc: 'Situated between Blanes and Lloret de Mar, this fine-sand cove with transparent waters is perfect for families. Its sandy bottom allows comfortable anchoring close to shore. Protected from waves by rock formations, it offers unbeatable conditions for swimming and snorkelling with children. A 14th-century monastery crowns the hill above the cove.',
        calaTreumalName: 'Cala Treumal',
        calaTreumalDesc: 'On the border between Blanes and Lloret de Mar, Cala Treumal combines subtropical vegetation with crystal-clear Mediterranean waters. The botanical gardens of Pinya de Rosa descend to the beach, creating a unique landscape. Perfect for a stop between Blanes and Lloret on a coastal route. Anchoring zone marked with eco-friendly buoys.',
        calaBBoadellaName: 'Cala Boadella',
        calaBBoadellaDesc: 'Considered the most beautiful cove in Lloret de Mar, Boadella is a golden-sand beach sheltered by wooded cliffs. Accessible only by a steep path or by boat, guaranteeing tranquillity even in the height of August. Calm waters, clean sand and a natural setting reminiscent of Sardinia\'s beaches. Free anchoring zone respecting swimmers.',
        platjaPalomeraName: 'Platja de Sa Palomera',
        platjaPalomeraDesc: 'The most iconic beach in Blanes, recognised by the great rock that marks the official start of the Costa Brava. With full services and a privileged orientation, it offers spectacular sunsets over the sea. From the boat you will enjoy a unique perspective of the Sa Palomera rock and the Blanes seafront promenade. Anchoring zone at a distance from shore.',
        pricingTitle: 'Boat Rental Prices Costa Brava 2026',
        ctaTitle: 'Book Your Boat on the Costa Brava',
        ctaDescription: 'Choose your boat, date and time: with the titulín or with a skipper. Insurance and safety equipment included. Book via WhatsApp: we confirm in less than 2 hours.',
        ctaButton: 'Book via WhatsApp',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Do I need previous experience to rent a boat on the Costa Brava?',
        experienceA: "No, you don't need previous experience. With the private excursion with a skipper you don't drive. To take the helm, the Licencia de Navegación is enough (obtained in 1 day, no exam) and you must be over 18; before departure we show you how to manoeuvre, anchor and use the safety equipment. Our staff are available by phone throughout your trip.",
        distanceQ: 'How far can I sail from Blanes?',
        distanceA: 'With the Licencia de Navegación, by day and close to the coast, from Blanes you reach Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min), Cala Treumal and Tossa de Mar (30-45 min) and, on a full day, Sant Feliu de Guíxols. With the private excursion with a skipper you do the route without a qualification.',
        weatherQ: 'What happens if the weather is bad on the day of my booking?',
        weatherA: 'Safety is our priority. If we call off the trip for bad weather, you choose between a new date at no cost, a voucher for the amount paid valid for 12 months or a full cash refund. With the Weather guarantee contracted you can also cancel yourself with a full refund (excluding the price of the guarantee itself) if the day-before AEMET forecast shows a coastal warning or wind of 15 knots or more. We check the professional maritime forecast daily and notify you in advance; an official AEMET coastal warning or winds above 20 knots mean cancellation.',
        petsQ: 'Can I bring pets on the boat?',
        petsA: 'Yes, pets are welcome on all our boats. We recommend bringing fresh water for your pet, a towel and suitable sun protection. For large dogs, licensed boats offer more space. We ask that you keep your pet in a canine life jacket if it will be near the water. We can provide one upon request.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'How far is Tordera from Blanes Marina?',
          answer: 'Tordera is just 10 km from Blanes Marina, about 15 minutes by car on the C-32 or local road. You can also get there by RENFE train on the R1 line in just 8 minutes from Blanes station.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes if I live in Tordera?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Do I need a boating license?',
          answer: "Yes. From 1 October 2026 (RD 1188/2025) you need a qualification to skipper any rental motorboat. The Licencia de Navegación, the titulín, is enough: it takes 1 day with no exam. If you don't have it, book the private excursion with a skipper: they drive and you enjoy.",
        },
        {
          question: 'Is there parking at Blanes Marina?',
          answer: 'Yes, there is free parking available near Blanes Marina. From Tordera you can park comfortably as, being a less touristy area than other coastal points, there is usually availability even in high season.',
        },
      ],
      seo: {
        title: "Boat Rental Tordera | Blanes Port 15 min | Licence or Skipper",
        description: "Staying in Tordera? Blanes Port is 15 min away. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
        ogTitle: 'Boat Rental Tordera | Tordera Delta by Boat',
        ogDescription: 'From Tordera to Blanes Port in 15 min. With the titulín or with a skipper.',
      },
      schema: {
        name: 'Boat Rental near Tordera',
        description: 'Rent boats from Blanes Port, just 15 minutes by road from Tordera. With the Licencia de Navegación or with a skipper.',
      },
      breadcrumbName: 'Boat Rental Tordera',
      sections: {
        heroTitle: 'Boat Rental near Tordera',
        heroSubtitle: 'Tordera is an inland residential town that serves as the gateway to the Costa Brava. Just 15 minutes by car from Blanes Port, or 8 minutes by train, it\'s an ideal starting point to enjoy the sea. With easy parking at the port and without the coastal crowds, sailing from Blanes is the best option for Tordera residents and visitors.',
        heroBadgeCar: '10 km / 15 min by car',
        heroBadgeTransport: 'RENFE R1: 8 min',
        heroBadgeExtra: 'Easy parking',
        whyTitle: 'Why rent a boat from Blanes if you\'re in Tordera?',
        whyCard1Title: 'Your nearest port',
        whyCard1Desc: 'Blanes Port is just 10 km from Tordera, making it the closest and most accessible boat rental point. Whether you\'re a resident or just passing through, in 15 minutes you can be sailing the crystal-clear waters of the Costa Brava. The road connection is direct and straightforward.',
        whyCard2Title: 'With Licence or Skipper',
        whyCard2Desc: "With the Licencia de Navegación (obtained in 1 day, no exam) you skipper our licensed boats for 6-7 people. If nobody in the group has a qualification, the private excursion with a skipper takes up to 6 people.",
        whyCard3Title: 'Clear prices, no surprises',
        whyCard3Desc: '2, 4 or 8-hour packages with VAT, mooring, cleaning and insurance included. Fuel is paid separately according to actual consumption, on every boat.',
        whyCard4Title: 'No previous experience necessary',
        whyCard4Desc: 'With the private excursion with a skipper you need no experience or qualification. If you skipper yourself, before departure we walk you through the boat, basic navigation rules and the best spots to explore.',
        townTitle: 'Tordera: gateway to the Costa Brava',
        townIntro: 'Tordera is a quiet and well-connected town, located in the Tordera river valley. Its strategic position between the inland and the coast makes it an excellent base for exploring the Costa Brava. Many Tordera residents take advantage of the proximity to Blanes Port to enjoy boating without the crowds of large coastal towns.',
        townCard1Title: 'Inland and nature',
        townCard1Desc: 'Residential town surrounded by nature, with Montnegre and Corredor nearby as natural parks. Combine inland hiking with a day of coastal sailing.',
        townCard2Title: 'Minutes from the coast',
        townCard2Desc: 'Although it\'s inland, Tordera has quick access to both Maresme and the Costa Brava. Blanes Port is your direct link to the Mediterranean.',
        townCard3Title: 'Well connected',
        townCard3Desc: 'With a RENFE train station (R1 line), C-32 motorway and good local roads, getting to Blanes Port from Tordera is quick and comfortable by any means of transport.',
        howTitle: 'How to get from Tordera to Blanes Port',
        howCarTitle: 'By car (15 minutes)',
        howCarDesc: 'From Tordera, take the road towards Blanes (GI-600 or C-32). It\'s 10 km of direct journey to Blanes Port. Parking in the port area is free and generally has good availability, especially if you arrive in the morning.',
        howTaxiTitle: 'By taxi',
        howTaxiDesc: 'A taxi from Tordera to Blanes Port costs approximately 15-20 €. It\'s a quick and comfortable option for getting there and back.',
        howTransportTitle: 'By RENFE train (8 minutes)',
        howTransportDesc: 'RENFE\'s Rodalies R1 line connects Tordera with Blanes in just 8 minutes. It\'s the quickest and most economical option. Trains run every 30 minutes in season. From Blanes station, the port is 10-15 minutes on foot along the seafront promenade.',
        howParkingTitle: 'Parking in Blanes',
        howParkingDesc: 'There\'s free parking near Blanes Port. Tordera residents have the advantage of arriving early from inland, so finding a parking space is usually easier than for those coming from more distant coastal towns.',
        destsTitle: 'What can you see by boat from Blanes?',
        destsIntro: 'From Blanes Port you can sail north along the spectacular Costa Brava coast. Discover turquoise coves hidden among cliffs, beaches only accessible by sea, and charming towns like Lloret de Mar and historic Tossa de Mar with its walled medieval old town.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Blanes Coves',
        pricingTitle: 'Boat rental prices',
        pricingIntro: 'Transparent prices, with VAT, mooring, cleaning and insurance included. Fuel is paid separately on every boat.',
        pricingNoLicTitle: 'Private excursion with skipper',
        pricingNoLicFrom: 'From {excursionBaja2h} € / 2 hours',
        pricingNoLicCapacity: 'Capacity: up to 6 people, no qualification',
        pricingLicTitle: 'Boats with license',
        pricingLicFrom: 'From {licBaja2h} € / 2 hours',
        pricingLicEngines: 'Engines from 80 to 115 HP',
        pricingLicCapacity: 'Capacity: up to 7 people',
        pricingButton: 'See all prices and boats',
        ctaTitle: 'Book your boat from Tordera',
        ctaDesc: 'In 15 minutes by car or 8 minutes by train you\'ll be at Blanes Port ready to set sail. Contact us on WhatsApp to book your boat and discover the Costa Brava from the water.',
        ctaButton: 'Book on WhatsApp',
        faqTitle: 'Frequently asked questions about renting a boat from Tordera',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'How far is Palafolls from Blanes Marina?',
          answer: 'Palafolls is just 8 km from Blanes Marina, about 12 minutes by car. It\'s one of the closest towns to the marina, making it an ideal base for a Costa Brava boat trip.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes if I\'m in Palafolls?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Can I easily get from the Palafolls campsite to Blanes Marina?',
          answer: 'Yes, from the campsites in the Palafolls area (such as La Masía or Neptuno) you reach Blanes Marina in about 10-15 minutes by car. There are bus lines connecting both towns, although car is the most convenient option.',
        },
        {
          question: 'Do I need experience to rent a boat?',
          answer: "No previous experience is needed. With the private excursion with a skipper you don't drive. If you want to take the helm you need the Licencia de Navegación (obtained in 1 day, no exam), and before departure we walk you through the boat, anchoring and safety rules.",
        },
      ],
      seo: {
        title: "Boat Rental Palafolls | Blanes Port 12 min | Licence or Skipper",
        description: "Staying in Palafolls? Blanes Port is 12 min away. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
        ogTitle: 'Boat Rental Palafolls | 12 min to Blanes Port',
        ogDescription: 'From Palafolls to Blanes Port in 12 min. With the titulín or with a skipper.',
      },
      schema: {
        name: 'Boat Rental near Palafolls',
        description: 'Rent boats from Blanes Port, just 12 minutes by road from Palafolls. With the Licencia de Navegación or with a skipper.',
      },
      breadcrumbName: 'Boat Rental Palafolls',
      sections: {
        heroTitle: 'Boat Rental near Palafolls',
        heroSubtitle: 'Palafolls is an inland Maresme town known for its many campsites and nature resorts. Just 12 minutes by road from Blanes Port, it\'s the perfect starting point for a boat trip along the Costa Brava. With the titulín or with a skipper, it\'s the ideal activity for camping families looking for something different.',
        heroBadgeCar: '8 km / 12 min by car',
        heroBadgeTransport: 'Very close to Blanes',
        heroBadgeExtra: 'Camping area',
        whyTitle: 'Why rent a boat from Blanes if you\'re in Palafolls?',
        whyCard1Title: '12 minutes from the port',
        whyCard1Desc: 'Palafolls is one of the closest towns to Blanes Port. At just 8 km away, you can leave the campsite in the morning, sail for a few hours along the Costa Brava and return in time for lunch. It\'s the perfect excursion for a different kind of holiday.',
        whyCard2Title: 'Ideal for campers',
        whyCard2Desc: 'If you\'re staying at one of Palafolls\' campsites such as La Masía, Neptuno, or the bungalow complexes in the area, renting a boat is the star activity that will make your holiday unique. Many families from nearby campsites visit us every season.',
        whyCard3Title: 'Clear prices, no surprises',
        whyCard3Desc: '2, 4 or 8-hour packages with VAT, mooring, cleaning and insurance included. Fuel is paid separately according to actual consumption, on every boat.',
        whyCard4Title: 'No previous experience necessary',
        whyCard4Desc: 'With the private excursion with a skipper you need no experience or qualification. If you skipper yourself, before departure we walk you through the boat, basic navigation rules and the best spots to explore.',
        townTitle: 'Palafolls: campsites, nature and sea',
        townIntro: 'Palafolls combines the tranquility of an inland town with proximity to the sea. Its wide range of campsites and rural accommodation attracts thousands of European families every summer. Complement your stay with a day of sailing through the most beautiful coves of the Costa Brava.',
        townCard1Title: 'Camping area',
        townCard1Desc: 'Camping La Masía, Neptuno and other tourist complexes in the area attract families from all over Europe. A boat trip is the perfect activity to complete your holiday.',
        townCard2Title: 'Minutes from the sea',
        townCard2Desc: 'Although Palafolls is an inland town, the beaches of Blanes and Malgrat are less than 10 minutes away. Blanes Port is your gateway to the Costa Brava by sea.',
        townCard3Title: 'Nature and castle',
        townCard3Desc: 'Palafolls Castle and the trails in the area offer peaceful walks. Combine inland nature with the excitement of sailing through crystal-clear waters.',
        howTitle: 'How to get from Palafolls to Blanes Port',
        howCarTitle: 'By car (12 minutes)',
        howCarDesc: 'From Palafolls, take the BV-6001 towards Blanes. It\'s only 8 km to Blanes Port. The journey is quick and easy, with good signposting. From the campsites in the area, the route is even more direct.',
        howTaxiTitle: 'By taxi',
        howTaxiDesc: 'A taxi from Palafolls to Blanes Port costs approximately 12-18 €. It\'s a comfortable option if you don\'t have your own car.',
        howTransportTitle: 'By bus',
        howTransportDesc: 'Palafolls doesn\'t have a train station, but there are bus lines that connect with Blanes. The journey takes about 20 minutes. Check local line timetables in high season, as frequency increases during summer.',
        howParkingTitle: 'Parking in Blanes',
        howParkingDesc: 'There\'s free parking available near Blanes Port. In high season (July-August) we recommend arriving early to secure a parking space.',
        destsTitle: 'What can you see by boat from Blanes?',
        destsIntro: 'From Blanes Port you can sail north exploring the spectacular Costa Brava coast. Hidden turquoise coves, pine-covered cliffs and the impressive silhouette of Tossa de Mar on the horizon. All this within reach from the boat.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Blanes Coves',
        pricingTitle: 'Boat rental prices',
        pricingIntro: 'Transparent prices, with VAT, mooring, cleaning and insurance included. Fuel is paid separately on every boat.',
        pricingNoLicTitle: 'Private excursion with skipper',
        pricingNoLicFrom: 'From {excursionBaja2h} € / 2 hours',
        pricingNoLicCapacity: 'Capacity: up to 6 people, no qualification',
        pricingLicTitle: 'Boats with license',
        pricingLicFrom: 'From {licBaja2h} € / 2 hours',
        pricingLicEngines: 'Engines from 80 to 115 HP',
        pricingLicCapacity: 'Capacity: up to 7 people',
        pricingButton: 'See all prices and boats',
        ctaTitle: 'Book your boat from Palafolls',
        ctaDesc: 'In 12 minutes you\'ll be at Blanes Port ready to set sail. The perfect excursion from your campsite. Contact us on WhatsApp to book.',
        ctaButton: 'Book on WhatsApp',
        faqTitle: 'Frequently asked questions about renting a boat from Palafolls',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'How far is Pineda de Mar from Blanes Marina?',
          answer: 'Pineda de Mar is 15 km from Blanes Marina, about 18 minutes by car on the N-II. You can also get there by RENFE train on the R1 line in just 12 minutes from Blanes station.',
        },
        {
          question: 'How much does it cost to rent a boat from Blanes if I\'m in Pineda de Mar?',
          answer: "From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper. Licensed boats come in 2, 4 or 8-hour packages from {licBaja2h} € and the private excursion with a skipper starts at {excursionBaja2h} € (2 hours). Fuel is paid separately.",
        },
        {
          question: 'Do I need a boating license to rent a boat?',
          answer: "Yes. From 1 October 2026 (RD 1188/2025) you need a qualification to skipper any rental motorboat. The Licencia de Navegación, the titulín, is enough: it takes 1 day with no exam. If you don't have it, book the private excursion with a skipper: they drive and you enjoy.",
        },
        {
          question: 'Can I get from Pineda de Mar to Blanes by public transport?',
          answer: 'Yes, the RENFE R1 line connects Pineda de Mar with Blanes in 12 minutes. Trains run every 30 minutes in season. Blanes station is about a 10-minute walk from the marina.',
        },
        {
          question: 'Is there boat rental in Pineda de Mar itself?',
          answer: 'No, Pineda de Mar has no marina with boat rental. The nearest port for the whole Alt Maresme (Malgrat, Santa Susanna, Pineda and Calella) is the Port of Blanes, 18 minutes by car or 12 minutes on the R1 train.',
        },
        {
          question: 'Which coves can I visit departing from Blanes?',
          answer: 'With a boat for the Licencia de Navegación or with the private excursion with a skipper you visit Cala Sant Francesc, Sa Forcanera, Santa Cristina beach, Cala Sa Boadella and Fenals Beach (south of Lloret), and you can carry on to Tossa de Mar.',
        },
        {
          question: 'Can I go on a boat trip without driving the boat myself?',
          answer: 'Yes. If you prefer not to drive, book the private excursion with captain: departures from the Port of Blanes from 2 to 8 hours, up to 6 people, with stops to swim and snorkel in the coves. No qualification needed.',
        },
      ],
      seo: {
        title: "Boat Rental Pineda de Mar | Blanes Port 18 min | Licence or Skipper",
        description: "Staying in Pineda de Mar? Blanes Port is 18 min away. From 1 October 2026 you rent with the Licencia de Navegación (obtained in 1 day, no exam) or sail with a skipper.",
        ogTitle: 'Boat Rental Pineda de Mar | 18 min to Blanes Port',
        ogDescription: 'From Pineda de Mar to Blanes Port in 18 min. With the titulín or with a skipper.',
      },
      schema: {
        name: 'Boat Rental near Pineda de Mar',
        description: 'Rent boats from Blanes Port, just 18 minutes by road from Pineda de Mar. With the Licencia de Navegación or with a skipper.',
      },
      breadcrumbName: 'Boat Rental Pineda de Mar',
      sections: {
        heroTitle: 'Boat Rental near Pineda de Mar',
        heroSubtitle: "Pineda de Mar is one of the most important tourist destinations on the Maresme coast, with dozens of hotels and all-inclusive resorts. Blanes Port, just 18 minutes by road or 12 minutes by train, is the nearest boat rental point. Enjoy the Costa Brava with the Licencia de Navegación (obtained in 1 day, no exam) or with a skipper.",
        heroBadgeCar: '15 km / 18 min by car',
        heroBadgeTransport: 'RENFE R1: 12 min',
        heroBadgeExtra: 'Maresme Coast',
        heroImageAlt: 'Turquoise waters of the Costa Brava, 18 minutes from Pineda de Mar, departing from Blanes Harbour',
        whyTitle: 'Why rent a boat from Blanes if you\'re in Pineda de Mar?',
        whyCard1Title: 'The nearest port with boat rentals',
        whyCard1Desc: 'Pineda de Mar doesn\'t have a marina or boat rental service. Blanes Port is the closest point where you can rent a boat, just 15 km along the N-II road. If you\'re staying at one of Pineda\'s many hotels, in less than 20 minutes you\'ll be sailing the crystal-clear waters of the Costa Brava.',
        whyCard2Title: 'With Licence or Skipper',
        whyCard2Desc: "With the Licencia de Navegación (obtained in 1 day, no exam) you skipper our licensed boats for 6-7 people. If nobody in the group has a qualification, the private excursion with a skipper takes up to 6 people.",
        whyCard3Title: 'Clear prices, no surprises',
        whyCard3Desc: '2, 4 or 8-hour packages with VAT, mooring, cleaning and insurance included. Fuel is paid separately according to actual consumption, on every boat.',
        whyCard4Title: 'No previous experience necessary',
        whyCard4Desc: 'With the private excursion with a skipper you need no experience or qualification. If you skipper yourself, before departure we walk you through the boat, basic navigation rules and the best spots to explore.',
        townTitle: 'Pineda de Mar: activities for hotel guests',
        townIntro: 'Pineda de Mar is known for its extensive hotel offering, with numerous hotels and resorts that attract families from all over Europe. If you\'re looking for something different during your holiday, renting a boat and exploring the Costa Brava from the water is an unforgettable experience that perfectly complements your beach stay.',
        townCard1Title: 'Top-quality hotel area',
        townCard1Desc: 'Dozens of hotels and all-inclusive resorts on the beachfront. Escape for a few hours to experience the boating adventure that will make your holiday unique.',
        townCard2Title: 'Pineda Beach',
        townCard2Desc: 'Over 1 km of golden sandy beach with all services. After sailing, return to your hotel to relax by the sea.',
        townCard3Title: 'Perfect for families',
        townCard3Desc: 'Pineda is a family destination par excellence. The private excursion with a skipper is ideal for a family outing along the coast: the skipper drives and you enjoy.',
        howTitle: 'How to get from Pineda de Mar to Blanes Port',
        howCarTitle: 'By car (18 minutes)',
        howCarDesc: 'Take the N-II northbound towards Blanes. It\'s 15 km of comfortable and direct journey. From most hotels in Pineda de Mar you\'ll reach Blanes Port in about 18 minutes. The route hugs the coast and is very pleasant.',
        howTaxiTitle: 'By taxi',
        howTaxiDesc: 'A taxi from Pineda de Mar to Blanes Port costs approximately 20-25 €. It\'s a good option if you don\'t have a car or prefer not to worry about parking.',
        howTransportTitle: 'By RENFE train (12 minutes)',
        howTransportDesc: 'RENFE\'s Rodalies R1 line connects Pineda de Mar with Blanes in just 12 minutes. Trains run every 30 minutes in high season. From Blanes station, the port is about 10-15 minutes on foot along the seafront promenade.',
        howParkingTitle: 'Parking in Blanes',
        howParkingDesc: 'There\'s free parking available near Blanes Port. In high season (July-August) we recommend arriving early or considering the train as a comfortable and quick alternative.',
        destsTitle: 'What can you see by boat from Blanes?',
        destsIntro: 'From Blanes Port you can sail north along the spectacular Costa Brava coastline. Discover hidden coves, impressive cliffs and medieval towns like Tossa de Mar. With the Licencia de Navegación or with a skipper you reach the most beautiful coves in the area and even Tossa.',
        destLloret: 'Lloret de Mar - 25 min',
        destTossa: 'Tossa de Mar - 30-45 min',
        destBlanes: 'Blanes Coves',
        pricingTitle: 'Boat rental prices',
        pricingIntro: 'Transparent prices, with VAT, mooring, cleaning and insurance included. Fuel is paid separately on every boat.',
        pricingNoLicTitle: 'Private excursion with skipper',
        pricingNoLicFrom: 'From {excursionBaja2h} € / 2 hours',
        pricingNoLicCapacity: 'Capacity: up to 6 people, no qualification',
        pricingLicTitle: 'Boats with license',
        pricingLicFrom: 'From {licBaja2h} € / 2 hours',
        pricingLicEngines: 'Engines from 80 to 115 HP',
        pricingLicCapacity: 'Capacity: up to 7 people',
        pricingButton: 'See all prices and boats',
        ctaTitle: 'Book your boat from Pineda de Mar',
        ctaDesc: 'In 18 minutes you\'ll be at Blanes Port ready to set sail. Contact us on WhatsApp to book your boat and enjoy a unique experience on the Costa Brava.',
        ctaButton: 'Book on WhatsApp',
        faqTitle: 'Frequently asked questions about renting a boat from Pineda de Mar',
      },
    },
    newsletter: {
      title: 'Free guide to secret coves',
      subtitle: 'Get our guide with the 10 best coves on the Costa Brava accessible only by boat',
      placeholder: 'Your email',
      button: 'Send free guide',
      success: 'Guide sent! Check your email.',
      error: 'Failed to send. Please try again.',
    },
  },
  activitiesSection: {
    title: "Beyond the boat: jet ski and eFoil",
    subtitle: "Take the controls of a jet ski in Blanes or fly above the water on an eFoil. No licence and no experience needed: we explain everything before you head out.",
    subtitleShort: "Jet ski or eFoil in Blanes.\nNo licence or experience needed:\nwe explain it all before you go.",
  },
  titulinSection: {
    title: "What the titulín is and which boats you can take",
    subtitle: "An entry-level boat licence: 6 hours at an authorised school, no exam, and valid for life. With it you skipper our three licensed powerboats.",
    ctaPrimary: "What is the titulín?",
    captainedLine: "Rather not take the helm?",
    captainedCta: "Go out with a professional skipper",
  },
  businessLinesSection: {
    title: "Choose how you want to go out on the water",
    subtitle:
      "By the hour, with a monthly member fee, or learning to get your licence.",
    tiles: [
      {
        name: "Boat rental",
        status: "With a licence or a skipper\nBy the hour from Blanes harbour",
        statusShort: "With a licence or a skipper\nBy the hour from Blanes",
        cta: "See the fleet",
        imageAlt: "Rental boat anchored in a Costa Brava cove",
      },
      {
        name: "Boat Club",
        status: "Shared boat from €220 a month\nWaitlist open!",
        statusShort: "Shared boat from €220/month\nWaitlist open!",
        cta: "See the Boat Club",
        imageAlt: "Helm of a boat in Blanes harbour",
      },
      {
        name: "Nautical school",
        status: "Coming soon to Blanes harbour\nNo enrolment or open places yet",
        statusShort: "Coming soon to Blanes\nNo enrolment or places yet",
        cta: "See the school",
        imageAlt: "Hands on the helm of a boat under way",
      },
    ],
  },
  extrasSection: {
    title: "Extras for your day at sea",
    subtitle: "Add them to any boat in the fleet, when booking or at the harbour. Same price on every boat.",
    packsTitle: "Money-saving packs",
    packSaving: "Instead of {price} separately",
  },
};
