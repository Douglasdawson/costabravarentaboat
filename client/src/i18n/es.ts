import type { Translations } from "../lib/translations";

export const es: Translations = {
  account: {
    signIn: "Iniciar sesión",
    close: "Cerrar",
    loginTitle: "Inicia sesión",
    registerTitle: "Crea tu cuenta",
    registerIntro:
      "Tu historial de alquileres, un 5 % de descuento por cada salida y el acceso a la escuela y al Boat Club, en un solo sitio.",
    email: "Correo electrónico",
    password: "Contraseña",
    passwordHint: "Mínimo 8 caracteres",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    firstName: "Nombre",
    lastName: "Apellidos",
    phonePrefix: "Prefijo",
    phone: "Teléfono",
    howHeard: "¿Cómo nos conociste?",
    howHeardOptions: {
      social: "Las redes sociales",
      ai: "Un asistente de IA (ChatGPT, Gemini...)",
      friend: "Un amigo o familiar",
      search: "Motor de búsqueda (Google, Bing...)",
      ad: "Un anuncio en línea",
      press: "Un artículo de prensa",
      other: "Otro",
    },
    marketingOptIn: "Quiero recibir ofertas y novedades de Costa Brava Rent a Boat por email. Es opcional.",
    acceptPrefix: "Acepto las ",
    termsLabel: "condiciones generales",
    acceptMid: " y he leído la ",
    privacyLabel: "política de privacidad",
    acceptSuffix: ".",
    submitRegister: "Crear cuenta",
    submitLogin: "Entrar",
    working: "Un momento...",
    haveAccount: "¿Ya tienes cuenta?",
    noAccount: "¿Aún no tienes cuenta?",
    goLogin: "Inicia sesión",
    goRegister: "Crea una",
    sendLink: "Recibir un enlace de acceso por correo",
    linkSent: "Si existe una cuenta con ese correo, te hemos enviado un enlace de acceso.",
    registeredTitle: "Cuenta creada",
    registeredBody:
      "Te hemos enviado un enlace para confirmar tu correo. Hasta que lo abras no podemos enseñarte tus alquileres ni tu descuento.",
    errInvalid: "Correo o contraseña incorrectos.",
    errExists: "Ya existe una cuenta con este correo. Inicia sesión.",
    errGeneric: "No hemos podido completarlo. Inténtalo de nuevo.",
    errRate: "Demasiados intentos. Prueba de nuevo en unos minutos.",
    greeting: "Hola, {name}",
    logout: "Cerrar sesión",
    tabs: { rentals: "Alquiler", school: "Escuela náutica", club: "Boat Club" },
    signedOutTitle: "Entra para ver tu cuenta",
    signedOutBody: "Inicia sesión o crea tu cuenta para ver tus alquileres, tu descuento y tus paneles.",
    verify: {
      title: "Confirma tu correo",
      body: "Te hemos enviado un enlace a {email}. Hasta que lo abras no podemos enseñarte tus alquileres ni tu descuento.",
      resend: "Reenviar enlace",
      sent: "Enlace enviado. Revisa tu bandeja de entrada.",
      verifying: "Confirmando tu correo...",
      failed: "El enlace ha caducado o ya se usó. Pide uno nuevo.",
    },
    rentals: {
      balanceTitle: "Tu descuento disponible",
      balanceRule:
        "Sumas un 5 % cuando termina cada alquiler. No caduca, puedes usar todo el saldo o solo una parte, y el máximo acumulable es un 25 %.",
      balanceEmpty: "Todavía no tienes descuento: se suma un 5 % cuando termina cada alquiler.",
      redeemTitle: "Canjear descuento",
      redeemAmount: "Porcentaje a canjear",
      redeemCta: "Generar código de {percent} %",
      redeemHelp: "Recibirás un código personal de un solo uso. Indícalo al pedir tu próxima reserva.",
      codesTitle: "Tus códigos",
      codeAvailable: "Disponible",
      codeUsed: "Usado",
      copy: "Copiar",
      copied: "Copiado",
      historyTitle: "Historial de alquileres",
      status: { completed: "Realizado", upcoming: "Próximo", pending: "Pendiente de confirmar", cancelled: "Cancelado" },
      hours: "{n} h",
      emptyTitle: "Aún no hay alquileres",
      emptyBody: "Tu primera salida aparecerá aquí y con ella empezarás a sumar descuento.",
      emptyCta: "Reservar un barco",
      loadError: "No hemos podido cargar tu historial. Inténtalo en unos minutos.",
    },
    sister: {
      schoolTitle: "Escuela náutica",
      schoolBody: "Tu título, tus facturas, los documentos de tu expediente y tu código para invitar a amigos.",
      schoolCta: "Abrir mi panel de la escuela",
      schoolNone: "Todavía no hay ningún curso asociado a este correo. Si te apuntaste con otro correo, entra con ese.",
      schoolMore: "Conocer el curso",
      clubTitle: "Boat Club",
      clubBody: "Tu plan, las reservas de salidas, el parte de salida y las cuotas.",
      clubCta: "Abrir mi panel del club",
      clubNone: "Todavía no hay ninguna membresía del club asociada a este correo.",
      clubMore: "Conocer el Boat Club",
      opening: "Abriendo...",
      unavailable: "Este panel aún no está disponible desde aquí. Inténtalo más tarde.",
      error: "No hemos podido abrir el panel. Inténtalo de nuevo.",
    },
  },
  nav: {
    school: "Escuela Náutica",
    home: "Inicio",
    licensedBoats: "Lanchas con licencia",
    captained: "Con patrón",
    boats: "Barcos",
    allFleet: "Toda la flota",
    more: "Más",
    fleet: "Flota",
    booking: "Reserva",
    contact: "Contacto",
    faq: "FAQ",
    giftCards: "Tarjetas Regalo",
    viewComponents: "Ver Componentes",
    jetski: "Motos de agua",
    scooters: "Scooters",
    activities: "Actividades",
    tienda: "Tienda",
    bookNow: "Reservar",
    myAccount: "Mi Cuenta",
    skipToContent: "Saltar al contenido",
    changeLanguage: "Cambiar idioma",
  },
  photoLightbox: {
    title: "Visor de imágenes",
    close: "Cerrar visor",
    previous: "Foto anterior",
    next: "Foto siguiente",
    altFallback: "Foto de experiencia náutica en la Costa Brava de {name}",
  },
  hero: {
    title: "Alquiler de barcos, Boat Club\ny escuela náutica en Blanes, Costa Brava",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Alquiler, Boat Club\ny Escuela náutica",
    // Also the SSR/GEO fallback paragraph for locales without summaryGeo
    // (server/seoInjector.ts reads summaryGeo ?? subtitle for the home body).
    subtitle:
      "Alquila una lancha en el puerto de Blanes y pilótala tú mismo: hasta 115 CV, 7 plazas y rumbo libre hasta Tossa de Mar. Basta la Licencia de Navegación o un título extranjero equivalente, que verificamos online antes de que reserves. Si aún no tienes título, sales con patrón profesional.",
    subtitleLine1:
      "Alquila un barco, únete a nuestro Boat Club o sácate la Licencia de Navegación.",
    subtitleShort: "Alquila un barco, únete al Boat Club\no sácate la Licencia de Navegación.",
    subtitleLine2: "¿Aún sin título? Sales con patrón profesional, o con el titulín pilotas tú.",
    subtitleMobile: "Lanchas con titulación en Blanes. Rumbo libre hasta Tossa de Mar.",
    specsLine: "Hasta 115 CV · 7 plazas · Rumbo libre hasta Tossa de Mar y más allá",
    licenseNote:
      "Basta la Licencia de Navegación. Verificamos títulos extranjeros online antes de reservar.",
    bookNow: "Reservar",
    findYourBoat: "Reservar ahora",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Reservar",
    ctaTitulinShort: "Sácate la licencia",
    ctaTitulin: "¿Quieres tu licencia de navegación?",
    // Shown only while isLicenseFreeEraActive() (RD 1188/2025, until 2026-09-30).
    licenseFreeUntil: "¿Aún sin título? Hasta el 30 de septiembre puedes alquilar sin titulación.",
    licenseFreeUntilCta: "Ver barcos sin licencia",
    imageAlt:
      "Lancha de alquiler navegando por aguas turquesa cerca de las calas de Blanes, Costa Brava",
    viewFleet: "Ver todos los barcos",
    trustText: "Sin compromiso • Precios transparentes",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "Ubicación",
    googleRating: "4.8/5 en Google",
    reviewsLabel: "reseñas",
    clients: "+5000 clientes",
    insured: "Seguro incluido",
    experience: "+5 años exp.",
    instantConfirmation: "Confirmación inmediata",
    marqueeText:
      "Alquiler de Embarcaciones en Blanes | Con Titulación | Titulín | Con Patrón",
    askWhatsApp: "Preg\u00FAntanos por WhatsApp",
    testimonialQuote: "Experiencia incre\u00EDble, repetiremos seguro",
    testimonialQuoteShort: "Repetiremos seguro",
    // GEO summary \u2014 declarative factual paragraph rendered as sr-only at the
    // top of the hero. Citable by LLMs answering "what is Costa Brava Rent a
    // Boat" without affecting visual hierarchy.
    // Fleet numbers use the "9 embarcaciones" / "5 barcos" baselines on purpose:
    // applyFleetStatsToText() rewrites them to the live counts at request time.
    summaryTitle: "Costa Brava Rent a Boat en resumen",
    summaryShort: "Lanchas con titulación o patrón desde el Puerto de Blanes, motos de agua, eFoil y Boat Club. Atención en 8 idiomas.",
    summaryGeoPostEra: "Costa Brava Rent a Boat opera desde el Puerto de Blanes tres líneas: el alquiler de lanchas de 80 a 115 CV para patrones titulados y una excursión privada con capitán, además de motos de agua y eFoil; el Boat Club, un barco compartido con cuota mensual desde 220 € y lista de espera abierta; y una escuela náutica que abrirá en el puerto y todavía no tiene matrícula. Desde el 1 de octubre de 2026 el RD 1188/2025 exige título náutico para alquilar: basta la Licencia de Navegación, el titulín de un día sin examen, o un título extranjero equivalente que verificamos online. Atención en 8 idiomas. Temporada de abril a octubre.",
    summaryGeo:
      "Costa Brava Rent a Boat opera la mayor flota de alquiler de embarcaciones del Puerto de Blanes con 9 embarcaciones: 3 lanchas de 80 a 115 CV para patrones titulados, 5 barcos sin titulaci\u00F3n (alquilables hasta el 30 de septiembre de 2026, cuando el RD 1188/2025 pasa a exigir t\u00EDtulo n\u00E1utico a todo arrendatario) y 1 excursi\u00F3n privada con capit\u00E1n. Basta la Licencia de Navegaci\u00F3n, el titul\u00EDn de un d\u00EDa sin examen, o un t\u00EDtulo extranjero equivalente que verificamos online. Atenci\u00F3n en 8 idiomas. Temporada de abril a octubre. 4.8\u2605 en Google con m\u00E1s de 300 rese\u00F1as.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Abierto todos los días de 09:00 a 20:00, de abril a octubre.",
    coves: "Calas accesibles desde el puerto: Sa Palomera, Sa Forcanera, Sant Francesc, S'Agulla, Treumal, Santa Cristina, Sa Boadella y Fenals.",
  },

  lifetimeStats: {
    title: "Lo que llevamos navegando",
    subtitle: "Cada cifra sale de nuestro propio registro de alquileres, desde que empezamos.",
    seasons: "Veranos en el mar",
    seasonsLabel: "Desde {year}",
    rentals: "Alquileres",
    rentalsLabel: "Salidas completadas",
    customers: "Clientes",
    customersLabel: "Han navegado con nosotros",
  },

  fleet: {
    title: "Elige tu experiencia en el mar",
    subtitle:
      "Según el tamaño de tu grupo y la experiencia que buscas.",
    helpText: "¿No sabes cuál elegir? Te ayudamos en menos de 5 minutos",
    callButton: "Llama al +34 611 500 372",
    whatsappHelpPrefill:
      "¡Hola! Necesito ayuda para elegir el mejor barco para alquilar en Blanes. ¿Podrían asesorarme sobre precios y disponibilidad?",
  },
  boats: {
    viewDetails: "Ver detalles",
    book: "Reservar",
    notAvailable: "No disponible",
    from: "desde",
    upTo: "Hasta",
    people: "pax",
    hours: "1-8 horas",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Elige entre 2h, 4h, u 8h para alquilar nuestra {boatName}",
    withLicense: "Con licencia",
    navigationLicenseName: "Licencia de Navegación (LN)",
    withoutLicense: "Sin necesidad de licencia",
    available: "Disponible",
    occupied: "Ocupado",
    more: "más",
    mostPopular: "Más popular",
    perPerson: "persona",
    popularDuration: "Duración más popular: 4h",
    seasonPriceLow: "Precio temporada baja",
    seasonPriceMid: "Precio temporada media",
    weeklyBookings: "{count} reservas esta semana",
    bestForBudget: "Mejor precio",
    bestForSundeck: "Mejor solárium",
    bestForFamilies: "Favorito familias",
    bestForPremium: "Premium sin licencia",
    bestForPremiumPostEra: "Premium hasta 15 CV",
    imageAltNoLicensePostEra:
      "Alquilar barco {name} con patrón en Blanes, Costa Brava: {capacity} personas, desde {price}€",
    imageAltNoLicense:
      "Alquilar barco {name} sin licencia en Blanes, Costa Brava: {capacity} personas, desde {price}€",
    imageAltWithLicense:
      "Alquilar barco {name} con licencia en Blanes, Costa Brava: {capacity} personas, desde {price}€",
  },
  features: {
    title: "Por qué elegir Costa Brava Rent a Boat",
    subtitle: "Todo lo que necesitas para una experiencia perfecta en el mar",
    withoutLicense: {
      title: "Qué es el Titulín",
      description: "Título náutico de iniciación, sin examen y sin caducidad. Lo expiden escuelas náuticas autorizadas.",
    },
    withLicense: {
      title: "Lanchas para Patrones Titulados",
      description: "Más potencia, más autonomía. Explora toda la Costa Brava sin límites.",
    },
    includes: {
      title: "Sin Sorpresas de Precio",
      description: "El precio que ves es el que pagas. Sin cargos ocultos al llegar al puerto.",
    },
    security: {
      title: "Máxima Seguridad",
      description: "Embarcaciones revisadas cada mañana y equipo de seguridad homologado.",
    },
    capacity: {
      title: "Hasta 7 Personas",
      description:
        "Barcos para parejas, familias o grupos de amigos. Tú eliges el que mejor encaje.",
    },
    flexibleHours: {
      title: "Tú Decides Cuánto Tiempo",
      description: "Desde 1 hora para probar hasta un día completo de 8 horas explorando calas.",
    },
    location: {
      title: "A 10 Min de las Mejores Calas",
      description: "Salida directa desde el puerto de Blanes, puerta de la Costa Brava.",
    },
    personalAttention: {
      title: "Te Acompañamos",
      description: "Asesoramiento antes, durante y después. Siempre localizables por WhatsApp.",
    },
    whyUs: "¿Por qué Costa Brava Rent a Boat Blanes?",
    whyUsSub: "Precios claros, sin sorpresas, y el mejor asesoramiento para tu día en el mar.",
    extrasTitle: "Extras Disponibles",
    extrasSub: "Completa tu experiencia con nuestros extras opcionales.",
    extras: {
      snorkel: {
        name: "Snorkel",
        description: "Equipo completo de snorkel para descubrir la vida marina",
      },
      paddle: {
        name: "Paddle Surf",
        description: "Tabla de paddle surf para explorar calas y costas",
      },
      cooler: {
        name: "Nevera con Bebidas",
        description: "Nevera con hielo y bebidas refrescantes para tu día en el mar",
      },
      privateTour: {
        name: "Excursión Privada",
        description: "Tour privado con patrón incluido para una experiencia exclusiva",
        price: "Desde 265€",
      },
      parking: {
        name: "Parking",
        description: "Plaza de parking cerca del puerto para mayor comodidad",
        price: "10€/día",
      },
    },
    exploreMore: "Explora nuestros servicios",
    exploreLinks: {
      // GSC 2026-05-21: anchor diversificado a long-tail "sin carnet" + "Blanes"
      licenseFree: "Barcos sin licencia ni carnet en Blanes",
      licenseFreePostEra: "Barcos sin licencia: qué cambia en octubre de 2026",
      licensed: "Barcos con licencia",
      navigationLicense: "Licencia de Navegaci\u00F3n (titul\u00EDn)",
      pricing: "Precios y tarifas",
      costaBrava: "Alquiler barcos Costa Brava",
      blog: "Blog de navegación",
    },
  },
  neverSailed: {
    title: "¿Primera vez en un barco?",
    subtitle: "En 3 pasos estarás navegando por las calas más bonitas de la Costa Brava",
    step1Title: "Llega al Puerto de Blanes",
    step1Desc: "Te esperamos en el puerto. Parking disponible cerca.",
    step2Title: "Te formamos en 15 minutos",
    step2Desc: "Te enseñamos todo lo necesario para navegar con seguridad.",
    step3Title: "A disfrutar de las calas",
    step3Desc: "Navega libre por las mejores calas de la Costa Brava.",
    cta: "Ver Barcos sin Licencia",
    ctaPostEra: "Ver lanchas con titulín",
  },
  contact: {
    title: "¿Tienes dudas?",
    subtitle: "Te respondemos en menos de 5 minutos por WhatsApp. Sin compromiso.",
    name: "Nombre",
    email: "Email",
    phone: "Teléfono",
    message: "Mensaje",
    send: "Enviar Mensaje",
    whatsapp: "WhatsApp",
    location: "Puerto de Blanes, Girona",
    schedule: "Horario",
    scheduleTime: "Temporada: Abril - Octubre",
    emailLabel: "Email",
    emailResponse: "Respuesta en menos de 24h",
    locationLabel: "Ubicación",
    locationCity: "Costa Brava, España",
    seasonLabel: "Temporada",
    seasonMonths: "Abril - Octubre",
    flexibleHours: "Horarios flexibles",
    consultWhatsApp: "Escríbenos: respondemos en 5 min",
    discoverMore: "Descubre Más Opciones",
    discoverMoreSub: "Explora nuestros destinos y tipos de embarcación",
    viewDetails: "Ver Detalles",
    viewBoats: "Ver Barcos",
    navBlanesTitle: "Alquiler Barcos Blanes",
    navBlanesBadge: "Base principal",
    navBlanesDesc:
      "Puerto base de operaciones con todas las comodidades. Punto de partida perfecto para explorar toda la Costa Brava.",
    navBlanesTag1: "Puerto seguro",
    navBlanesTag2: "Parking gratuito",
    navBlanesTag3: "Restaurantes",
    navLloretTitle: "Excursión a Lloret de Mar",
    navLloretBadge: "25 min desde Blanes",
    navLloretDesc:
      "Playas vibrantes y calas escondidas. Desde Blanes llegas en 25 minutos navegando por la costa.",
    navLloretTag1: "Playas famosas",
    navLloretTag2: "Calas vírgenes",
    navLloretTag3: "Vida nocturna",
    navTossaTitle: "Visita Tossa de Mar",
    navTossaBadge: "45 min desde Blanes",
    navTossaDesc:
      "Pueblo medieval con castillo y aguas cristalinas. Un paraíso mediterráneo que no puedes perderte.",
    navTossaTag1: "Castillo medieval",
    navTossaTag2: "Aguas cristalinas",
    navTossaTag3: "Pueblo pintoresco",
    navLicensedTitle: "Barcos Con Licencia",
    navLicensedDesc: "Embarcaciones potentes para navegación avanzada con titulación.",
    navLicensedTag1: "80-115 CV",
    navLicensedTag2: "Mayor velocidad",
    navLicensedTag3: "Hasta Tossa de Mar",
    mapTitle: "Nos encontramos en el Puerto de Blanes",
    mapSubtitle: "Fácil acceso y parking disponible cerca del puerto deportivo.",
    viewMap: "Ver en Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Alquiler de barcos con y sin licencia en Blanes, Costa Brava.",
    descriptionPostEra: "Alquiler de barcos con titulación en Blanes, Costa Brava. Con titulín o salida con patrón.",
    quickLinks: "Enlaces Rápidos",
    contact: "Contacto",
    followUs: "Síguenos",
    rights: "Todos los derechos reservados.",
    terms: "Términos y Condiciones",
    privacy: "Política de Privacidad",
    whatsappInfo: "Información por WhatsApp",
    operatingSeason: "Temporada operativa: Abril - Octubre",
    callsAndWhatsapp: "Llamadas y WhatsApp",
    responseTime: "Respuesta en 24h",
    location: "Puerto de Blanes",
    region: "Girona, Costa Brava",
    services: "Servicios",
    hours: "Horarios",
    businessHours: "9:00 - 20:00 (Temporada alta)",
    flexibleHours: "Horarios flexibles según disponibilidad",
    legal: "Legal",
    call: "Llamar",
    cancelationPolicy: "Política de Cancelación",
    newsletterEmailError: "Escribe un email válido",
    extrasSnorkel: "Extras: Snorkel",
    extrasPaddle: "Extras: Paddle Surf",
    extrasSeascooter: "Extras: Seascooter",
    hourlyRental: "Alquiler por horas",
    portParking: "Parking dentro del puerto",
    whatsappMessage: "Hola, me gustaría información sobre el alquiler de barcos",
    information: "Información",
    blog: "Blog",
    faqLabel: "Preguntas Frecuentes",
    customerReviews: "Opiniones de Clientes",
    cookiesPolicy: "Política de Cookies",
    cookieSettings: "Configurar cookies",
    newsletterLegal: "Al suscribirte aceptas recibir la guía y emails ocasionales con novedades y ofertas de DAMAR COSTA BRAVA S.L. Puedes darte de baja desde cualquier email. Más información en la {privacyPolicy}.",
    legalNotice: "Aviso Legal",
    rentalConditions: "Condiciones del Alquiler",
    destinations: "Destinos",
    gallery: "Galería",
    accessibility: "Accesibilidad",
    independentOperator: "Operador propio · Puerto de Blanes",
    nameDifferentiator:
      "Costa Brava Rent a Boat es una empresa independiente. No confundir con otros operadores de nombre similar.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Alquiler de barcos por ubicación",
    locations: {
      blanes: "Alquiler barcos Blanes",
      lloret: "Alquiler barcos Lloret de Mar",
      tossa: "Alquiler barcos Tossa de Mar",
      malgrat: "Alquiler barcos Malgrat de Mar",
      santaSusanna: "Alquiler barcos Santa Susanna",
      calella: "Alquiler barcos Calella",
      pinedaDeMar: "Alquiler barcos Pineda de Mar",
      palafolls: "Alquiler barcos Palafolls",
      tordera: "Alquiler barcos Tordera",
      barcelona: "Alquiler barcos cerca de Barcelona",
      costaBrava: "Alquiler barcos Costa Brava",
    },
    pricing: "Precios",
    boatsNearBarcelona: "Barcos cerca de Barcelona",
  },
  booking: {
    title: "Petición de reserva",
    modalSubtitle: "Solo tardas 2 minutos. Te confirmamos por WhatsApp.",
    specialRateTitle: "Tarifa especial para esta fecha",
    specialRateBody: "precio adaptado por demanda",
    specialRateFooter: "El total final del siguiente paso ya lo incluye.",
    seasonCountdown:
      "Precios temporada 2026 suben el 1 de junio · quedan {days} días · confirma hoy",
    selectBoat: "Seleccionar Barco",
    dateTime: "Fecha y Hora",
    customerDetails: "Datos del Cliente",
    payment: "Confirmación",
    confirmation: "Confirmación",
    date: "Fecha",
    time: "Hora",
    duration: "Duración",
    extras: "Extras",
    customerInfo: "Información del Cliente",
    total: "Total",
    payNow: "Enviar solicitud",
    backToFleet: "Volver a la Flota",
    next: "Siguiente",
    back: "Atrás",
    complete: "Completar",
    // Validation messages
    dateRequired: "Fecha requerida",
    dateRequiredDesc: "Por favor selecciona una fecha",
    boatRequired: "Embarcación requerida",
    boatRequiredDesc: "Por favor selecciona una embarcación",
    durationRequired: "Duración requerida",
    durationRequiredDesc: "Por favor selecciona la duración",
    connectionError: "Error de conexión",
    connectionErrorDesc: "No se pudo conectar al servidor",
    // Form elements
    verifying: "Verificando disponibilidad...",
    verifyingShort: "Verificando...",
    searchAvailability: "Buscar Disponibilidad",
    searchShort: "Buscar",
    selectDuration: "Seleccionar duración",
    oneHour: "1 hora",
    twoHours: "2 horas",
    threeHours: "3 horas",
    fourHours: "4 horas - Media día",
    sixHours: "6 horas",
    eightHours: "8 horas - Día completo",
    selectDate: "Selecciona la fecha",
    selectYourBoat: "Selecciona tu embarcación",
    continue: "Continuar",
    customerData: "Datos del cliente",
    continueToPayment: "Revisar solicitud",
    stripePaymentSecure:
      "Te confirmaremos disponibilidad por WhatsApp en menos de 2 horas. Sin compromiso hasta entonces.",
    // Extras details
    extrasDetails: {
      parking: {
        name: "Parking dentro del puerto",
        description: "Parking dentro del puerto y delante del barco",
      },
      cooler: { name: "Nevera", description: "Nevera para mantener bebidas frías" },
      snorkel: { name: "Equipo snorkel", description: "Equipo completo de snorkel" },
      paddle: { name: "Tabla de paddlesurf", description: "Tabla de paddle surf" },
      seascooter: { name: "Seascooter", description: "Scooter acuático" },
    },
    // Summary
    summaryTitle: "Resumen de la reserva",
    summaryDate: "Fecha:",
    summarySchedule: "Horario:",
    summaryBoat: "Embarcación:",
    summaryBasePrice: "Precio base:",
    summaryTotal: "Total:",
    // Navigation & Actions
    close: "Cerrar",
    pay: "Enviar",
    sendRequest: "Solicitar reserva",
    // Errors
    error: "Error",
    missingFields: "Por favor completa todos los campos requeridos.",
    missingPersonalData: "Por favor completa todos los datos personales requeridos.",
    boatNotFound: "Barco no encontrado",
    bookingError: "Error al crear la reserva",
    paymentError: "Error al enviar la solicitud",
    noPaymentSession: "No se pudo crear la solicitud",
    // Success
    bookingCreated: "Reserva creada",
    redirectingPayment: "Enviando tu solicitud de reserva...",
    // Terms
    acceptTerms: "Acepto los términos y condiciones y la política de privacidad",
    termsAndConditions: "términos y condiciones",
    privacyPolicy: "política de privacidad",
    // New booking flow keys
    boatType: "Tipo de embarcación",
    allBoats: "Todos",
    optional: "opcional",
    nationality: "Nacionalidad",
    searchNationality: "Buscar nacionalidad",
    person: "persona",
    deposit: "Depósito",
    subtotal: "Subtotal",
    season: "Temporada",
    getQuote: "Obtener Cotización",
    creatingQuote: "Creando cotización...",
    quoteDescription:
      "Obtén el precio final con tarifas de temporada y crea una reserva temporal de 30 minutos.",
    quoteCreated: "Cotización creada.",
    quoteTimeLimit: "Tienes 30 minutos para confirmar tu solicitud.",
    processingPayment: "Enviando solicitud...",
    estimatedPriceNote:
      "*Precio estimado. El precio final se calculará con las tarifas de temporada.",
    scheduleAndDuration: "Horario y duración",
    startTime: "Horario de inicio",
    iAcceptThe: "Acepto los",
    andThe: "y la",
    // BookingFormWidget labels
    firstName: "Nombre",
    lastName: "Apellidos",
    phone: "Teléfono",
    emailLabel: "Email",
    numberOfPeople: "Personas",
    preferredTime: "Hora de inicio",
    selectTime: "Seleccionar...",
    boat: "Barco",
    withLicense: "Con Licencia",
    withoutLicense: "Sin Licencia",
    select: "Seleccionar...",
    pricesUpdateByDate: "Los precios se actualizan según la fecha",
    sendBookingRequest: "Pedir por WhatsApp",
    needHelp: "¿Necesitas ayuda?",
    people: "personas",
    // BookingFormWidget validation
    firstNameRequired: "Campo requerido: Nombre",
    firstNameRequiredDesc: "Por favor ingresa tu nombre",
    lastNameRequired: "Campo requerido: Apellidos",
    lastNameRequiredDesc: "Por favor ingresa tus apellidos",
    phoneRequired: "Campo requerido: Teléfono",
    phoneRequiredDesc: "Por favor ingresa tu número de teléfono",
    emailRequired: "Campo requerido: Email",
    emailRequiredDesc: "Por favor ingresa tu correo electrónico",
    emailInvalid: "Email inválido",
    emailInvalidDesc: "Por favor ingresa un email válido",
    peopleRequired: "Campo requerido: Personas",
    peopleRequiredDesc: "Por favor indica el número de personas",
    timeRequired: "Campo requerido: Hora",
    timeRequiredDesc: "Por favor selecciona una hora de inicio",
    extrasSection: {
      title: "Extras y Packs",
      packs: "Packs con descuento",
      individual: "Extras individuales",
      included: "Incluye",
      savings: "Ahorras",
      noPack: "Sin pack",
      selected: "seleccionados",
      packSelected: "Pack seleccionado",
    },
    coveragesMoreInfo: "Ver cómo funcionan",
    coverages: {
      title: "Coberturas opcionales",
      weatherName: "Garantía de mal tiempo",
      weatherDesc: "Decide tú: si el parte de la víspera da 15 nudos o aviso costero, cancelas y te devolvemos todo.",
      depositName: "Fianza reducida",
      depositDesc: "Dejas {amount}€ de fianza{standard} el día de la salida.",
      stepTitle: "Si el mar no acompaña",
      stepSubtitle: "Tú decides cómo quieres estar cubierto.",
      withoutLabel: "Sin garantía",
      withoutBody: "Si suspendemos nosotros, eliges nueva fecha, bono de 12 meses o devolución. Si la salida es posible y prefieres no venir, no hay devolución.",
      withLabel: "Con garantía",
      withBody: "Decides tú: si el parte de AEMET de la víspera da aviso costero o 15 nudos o más, cancelas hasta la hora de salida y te devolvemos todo.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Aviso costero oficial para la zona en tu franja horaria.",
      triggerWindMark: "20 nudos",
      triggerWind: "Viento sostenido o rachas por encima, o decisión de la empresa por seguridad.",
      standardSuffix: " en vez de {std}",
      noneCta: "Continuar sin coberturas",
      criteriaShort: "Suspendemos con aviso de AEMET, viento sobre 20 nudos o por seguridad. Con la garantía cancelas tú desde 15 nudos o aviso en el parte de la víspera.",
      warnTitle: "¿Seguir sin la garantía de mal tiempo?",
      warnBody:
        "Si suspendemos por mal tiempo, eliges nueva fecha, bono o devolución. Pero si la salida es posible y el parte de la víspera da viento, sin la garantía no podrás cancelar con devolución.",
      warnAdd: "Añadir por {price}€",
      warnContinue: "Continuar sin garantía",
    },
    confirmTitle: "Confirmar reserva",
    confirmSubtitle: "Revisa los detalles. Te confirmamos por WhatsApp en menos de 2 horas.",
    summaryClient: "Cliente",
    estimatedTotal: "Total estimado",
    basePrice: "Precio base",
    discountApplied: "Descuento aplicado",
    priceConfirmedWhatsApp: "El precio final se confirma por WhatsApp",
    gdprConsent:
      "He leído y acepto la {privacyPolicy} y las {termsAndConditions}. Mis datos serán tratados para gestionar mi reserva (RGPD Art. 6.1.b).",
    gdprPassive:
      "Al enviar esta solicitud, aceptas nuestra {privacyPolicy}, las {termsAndConditions} y los {siteTerms}.",
    gdprPrivacyLink: "Política de Privacidad",
    // Dos documentos distintos, y en fr/de/nl sus nombres genericos colisionaban:
    // el del contrato lleva "de alquiler" para que no haya dos enlaces homonimos
    // apuntando a paginas diferentes.
    gdprTermsLink: "Condiciones Generales de Alquiler",
    gdprSiteTermsLink: "Términos y Condiciones",
    errorGeneric: "Ha ocurrido un error inesperado",
    errorPayment: "Error al enviar la solicitud",
    backToHome: "Volver al inicio",
    stepExperience: "Experiencia",
    stepPersonalize: "Personaliza",
    stepPay: "Confirmación",
    stepCounter: "Paso {current} de {total}",
    chooseBoatFirst: "Selecciona un barco para elegir horario",
    chooseTimeFirst: "Selecciona fecha y barco primero",
    quoteConfirmedTitle: "Casi listo. Un mensaje y zarpamos.",
    quoteConfirmedNote: "Te guardamos el barco en cuanto leamos tu mensaje.",
    whatsappFlowTitle: "Te llevamos a WhatsApp con todo preparado",
    whatsappFlowBody:
      "Pulsa Enviar y te respondemos en cuanto leamos el mensaje. Confirmamos la disponibilidad y el pago lo cerramos el día del alquiler.",
    openingWhatsapp: "Abriendo WhatsApp…",
    requestViaWhatsapp: "Solicitar por WhatsApp",
    whatsappFooterNote: "Solo tienes que pulsar Enviar. Sin compromiso hasta que confirmemos.",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Reservado",
    timeSlotMaxDurationSuffix: " · solo {n}h",
    errors: {
      codeValidation: {
        title: "Error al validar código",
        description: "No se pudo verificar el código de descuento. Inténtalo de nuevo.",
      },
      inquirySave: {
        title: "Error al guardar la solicitud",
        description: "Tu mensaje por WhatsApp salió bien, pero no pudimos registrarlo internamente.",
      },
    },
    requestSent: {
      title: "Solicitud enviada por WhatsApp",
      description: "Revisa WhatsApp para confirmar tu reserva con nosotros.",
    },
  },
  faq: {
    title: "Preguntas Frecuentes",
    subtitle:
      "Encuentra respuestas a todas tus dudas sobre el alquiler de barcos en Blanes, Costa Brava.",
    askQuestion: "Hacer Pregunta",
    bookNow: "Reservar Ahora",
    moreQuestions: "¿Más Preguntas?",
    pricing: {
      title: "Reservas y Precios",
      questions: {
        prices: "¿Cuáles son los precios del alquiler?",
        howToBook: "¿Cómo puedo hacer una reserva?",
        payment: "¿Qué formas de pago aceptan?",
        cancellation: "¿Cuál es la política de cancelación?",
      },
    },
    licenses: {
      title: "Licencias y Requisitos",
      questions: {
        withoutLicense: "¿Puedo alquilar sin tener licencia náutica?",
        withLicense: "¿Qué licencias aceptan para barcos grandes?",
        minAge: "¿Cuál es la edad mínima para alquilar?",
        experience: "¿Necesito experiencia previa navegando?",
      },
    },
    includes: {
      title: "Qué Incluye el Alquiler",
      questions: {
        included: "¿Qué está incluido en el precio?",
        fuel: "¿Tengo que pagar combustible extra?",
        extras: "¿Qué extras puedo añadir?",
        bring: "¿Qué debo llevar yo?",
      },
    },
    navigation: {
      title: "Navegación y Seguridad",
      questions: {
        zone: "¿Por dónde puedo navegar?",
        safety: "¿Qué medidas de seguridad tienen?",
        weather: "¿Qué pasa si hace mal tiempo?",
        emergency: "¿Qué hago en caso de emergencia?",
      },
    },
    practical: {
      title: "Información Práctica",
      questions: {
        schedule: "¿Cuáles son los horarios disponibles?",
        arrival: "¿Cuándo debo llegar al puerto?",
        parking: "¿Hay parking disponible?",
        luggage: "¿Puedo dejar equipaje en el puerto?",
      },
    },
    season: {
      title: "Temporada y Disponibilidad",
      questions: {
        when: "¿Cuándo está abierta la temporada?",
        availability: "¿Cómo puedo consultar disponibilidad?",
        advance: "¿Con qué antelación debo reservar?",
      },
    },
  },
  common: {
    loading: "Cargando...",
    error: "Error",
    success: "Éxito",
    yes: "Sí",
    no: "No",
    close: "Cerrar",
    cancel: "Cancelar",
    confirm: "Confirmar",
    save: "Guardar",
    edit: "Editar",
    delete: "Eliminar",
    search: "Buscar",
    filter: "Filtrar",
    sort: "Ordenar",
    showMore: "Ver más",
    showLess: "Ver menos",
  },
  breadcrumbs: {
    home: "Inicio",
    boats: "Barcos",
    fleet: "Flota",
    locations: "Ubicaciones",
    categories: "Categorías",
    legal: "Legal",
    faq: "FAQ",
    categoryLicenseFree: "Barcos Sin Licencia",
    categoryLicensed: "Barcos Con Licencia",
    locationBlanes: "Blanes",
    locationLloret: "Lloret de Mar",
    locationTossa: "Tossa de Mar",
    locationMalgrat: "Alquiler Barcos Malgrat de Mar",
    locationSantaSusanna: "Alquiler Barcos Santa Susanna",
    locationCalella: "Alquiler Barcos Calella",
    privacyPolicy: "Política de Privacidad",
    termsConditions: "Términos y Condiciones",
    cookiesPolicy: "Política de Cookies",
    gallery: "Galería",
    blog: "Blog",
    about: "Sobre Nosotros",
    giftCards: "Tarjetas Regalo",
    routes: "Rutas",
    testimonios: "Opiniones",
  },
  relatedBoats: {
    title: "También te puede interesar",
    viewDetails: "Ver detalles",
    from: "desde",
  },
  availability: {
    title: "Disponibilidad",
    available: "Disponible",
    partial: "Parcial",
    booked: "Ocupado",
    offSeason: "Fuera de temporada",
    slotsFor: "Horarios para",
    noSlots: "No hay horarios disponibles para esta fecha",
    selectDay: "Selecciona un día para ver los horarios disponibles",
    book: "Reservar",
  },
  gallery: {
    title: "Galería de Fotos",
    subtitle: "Fotos de nuestros clientes disfrutando de la Costa Brava",
    sharePhoto: "Comparte tu foto",
    noPhotos: "Aún no hay fotos. ¡Sé el primero en compartir!",
    submitTitle: "Comparte tu foto",
    photo: "Foto",
    yourName: "Tu nombre",
    caption: "Descripción (opcional)",
    boat: "Barco",
    tripDate: "Fecha",
    submit: "Enviar foto",
    choosePhoto: "Elige una foto",
    changePhoto: "Cambiar la foto",
    uploading: "Subiendo...",
    onlyImages: "Solo se admiten imágenes",
    tooBig: "La imagen no puede pasar de 10 MB",
    uploadError: "No hemos podido subir la foto. Inténtalo de nuevo.",
    photoRequired: "Elige una foto primero",
    chooseBoat: "Elige un barco",
    sending: "Enviando...",
    sent: "Foto enviada",
    sentText: "La revisamos antes de publicarla.",
    sendError: "No hemos podido enviar la foto. Inténtalo de nuevo.",
  },
  routes: {
    title: "Rutas Sugeridas",
    subtitle: "Descubre las mejores rutas en barco desde el Puerto de Blanes",
    bookBoat: "Reservar barco",
    introText:
      "Desde el Puerto de Blanes, la puerta de entrada a la Costa Brava, tienes acceso directo a algunas de las rutas costeras más espectaculares del Mediterráneo. Cada ruta está pensada para diferentes niveles de experiencia y duraciones, desde escapadas de 1 hora hasta excursiones de día completo. Explora nuestras",
    introFleetLink: "embarcaciones disponibles",
    introSuffix: "para encontrar el barco perfecto para tu ruta.",
    lloretTitle: "Lloret de Mar en barco",
    lloretDesc:
      "Playas doradas, calas escondidas y vida nocturna. A solo 25 min en barco desde Blanes.",
    tossaTitle: "Tossa de Mar en barco",
    tossaDesc:
      "La Vila Vella medieval, acantilados impresionantes y las calas más vírgenes de la Costa Brava.",
    pricesTitle: "Precios y tarifas",
    pricesDesc:
      "Consulta los precios por temporada de nuestras lanchas con licencia y de la excursión privada con patrón.",
    guide: {
      heading: "Guía para navegar la Costa Brava desde Blanes",
      geographyTitle: "El litoral: de Blanes a Tossa de Mar",
      geographyBody:
        "El Puerto de Blanes marca el inicio de la Costa Brava. Navegando hacia el norte, el peñón de Sa Palomera da paso a una sucesión de calas de aguas turquesas: Cala Sant Francesc, Santa Cristina y Cala Treumal antes de llegar a Lloret de Mar (a unos 25 minutos en barco), y más allá Cala Boadella y las calas vírgenes de Tossa de Mar, con su Vila Vella medieval coronando el mar. Con un barco con licencia, el trayecto Blanes–Tossa son unos 30-45 minutos de navegación tranquila pegado a la costa.",
      seaTitle: "Condiciones de mar y vientos",
      seaBody:
        "El tramo sur de la Costa Brava es, en general, de navegación cómoda en verano. Por la mañana el mar suele estar en calma; por la tarde puede entrar el garbí, la brisa del suroeste que riza ligeramente la superficie. El viento a vigilar es la tramontana, fuerte y del norte, que puede levantarse con rapidez: consulta siempre el parte meteorológico marítimo antes de salir. Con nuestras lanchas con licencia, que llevas con la Licencia de Navegación, recorres todas estas calas con seguridad.",
      calasTitle: "Calas y snorkel",
      calasBody:
        "Las calas entre Blanes y Tossa tienen fondos rocosos y aguas cristalinas, ideales para fondear y hacer snorkel. Cala Bona, Cala Treumal y Santa Cristina ofrecen aguas resguardadas; en Lloret, Cala Boadella; y hacia Tossa, Cala Llevadó, Cala Giverola y Cala Pola, muchas accesibles solo por mar. Recuerda fondear sobre fondo arenoso (nunca sobre las praderas de posidonia, protegidas) y largar cabo suficiente para que el ancla agarre.",
      seasonTitle: "Mejor época para navegar",
      seasonBody:
        "La temporada de navegación va de abril a octubre, con horario de salidas de 09:00 a 20:00. Julio y agosto ofrecen el mar más cálido y estable, ideal para baño y snorkel; junio y septiembre son perfectos para quien busca calas menos concurridas y luz dorada. Fuera de temporada no operamos. En los meses de verano conviene reservar con antelación: la disponibilidad de barco y franja horaria es limitada.",
    },
  },
  lastUpdated: {
    label: "Última actualización",
  },
  locationTemplate: {
    destCostaBrava: "Costa Brava",
    destLloret: "Lloret de Mar - 25 min",
    destTossa: "Tossa de Mar - 45 min",
    destBlanesCoves: "Calas de Blanes",
    whyRentImgAlt: "Amigos disfrutando de un día en barco con snorkel en la Costa Brava",
    coastBreakImgAlt: "Barco fondeado en una cala de aguas cristalinas de la Costa Brava",
  },
  popularBoatsSection: {
    badges: {
      captain: "Con capitán",
      licensed: "Con licencia",
      noLicense: "Sin licencia",
    },
    pages: {
      barcelona: {
        title: "Barcos para tu escapada desde Barcelona",
        description: "A 1h en coche o en tren R1, el Puerto de Blanes es la opción más cercana para alquilar barco en la Costa Brava: barcos con Licencia de Navegación o excursión privada con patrón.",
      },
      lloret: {
        title: "Barcos populares para tu ruta a Lloret de Mar",
        description: "Los barcos que más alquilamos para la ruta hacia Lloret: con la Licencia de Navegación llegas a la playa de Lloret y más allá, y con patrón no necesitas titulación. Para hasta 7 personas según el barco.",
      },
      blanes: {
        title: "Barcos populares en el Puerto de Blanes",
        description: "Toda la flota sale del mismo Puerto de Blanes: barcos con Licencia de Navegación para 6-7 personas y la excursión privada con patrón. Estos son los que más se reservan.",
      },
      malgrat: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "A 10 minutos de Malgrat de Mar. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      santaSusanna: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "A 15 minutos de Santa Susanna. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      calella: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "A 20 minutos de Calella. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      pineda: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      palafolls: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      tordera: {
        title: "Barcos populares para alquilar desde el Puerto de Blanes",
        description: "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Estos son los barcos que te llevan a Lloret y a Tossa de Mar.",
      },
      tossa: {
        title: "Barcos para tu ruta a Tossa de Mar",
        description: "Estos son los barcos que llegan a Tossa de Mar: con la Licencia de Navegación, que se saca en 1 día, sin examen, o con nuestra Excursión Privada con Capitán, que no requiere titulación.",
      },
    },
  },
  relatedContent: {
    sectionTitle: "También te puede interesar",
    learnMore: "Ver más",
    types: {
      blog: "Blog",
      actividad: "Actividad",
      ubicacion: "Ubicación",
      guia: "Guía",
    },
    items: {
      locationBlanes: [
        { title: "Explorar toda la Costa Brava en barco", description: "Rutas, calas y destinos desde el Puerto de Blanes" },
        { title: "Las 10 mejores calas de Blanes en barco", description: "Descubre las calas más bonitas accesibles solo desde el mar" },
        { title: "Excursión de snorkel en barco", description: "Las mejores calas para snorkel cerca de Blanes" },
        { title: "Alquiler de moto de agua sin licencia", description: "Circuito y excursión guiada en moto de agua desde Blanes" },
        { title: "Rutas en barco desde Blanes", description: "5 rutas con mapas interactivos" },
      ],
      locationLloret: [
        { title: "Mejores calas Costa Brava en barco", description: "Las 10 calas más espectaculares entre Blanes y Tossa" },
        { title: "Salida al atardecer en barco", description: "Experiencia de atardecer en barco" },
        { title: "Barcos con licencia", description: "Llega a Lloret y Tossa pilotando con el titulín" },
        { title: "Alquiler de scooters en Lloret de Mar", description: "Recorre la Costa Brava por carretera, scooters desde 45€/día con seguro incluido" },
        { title: "Motos de agua cerca de Lloret", description: "Circuito y excursión guiada en moto de agua desde Blanes, sin licencia" },
      ],
      locationTossa: [
        { title: "Más destinos en la Costa Brava", description: "Descubre todas las rutas y calas de la Costa Brava en barco" },
        { title: "Mejores calas Costa Brava en barco", description: "Las 10 calas más espectaculares entre Blanes y Tossa" },
        { title: "Barcos con licencia", description: "Llega a Tossa en 30 min con nuestros barcos potentes" },
        { title: "Pesca desde barco", description: "Pesca deportiva en las aguas de la Costa Brava" },
        { title: "Excursión en moto de agua a Tossa", description: "Ruta guiada en moto de agua de Blanes a Tossa de Mar" },
      ],
      locationCostaBrava: [
        { title: "Alquiler barcos en Blanes", description: "Puerto base con parking gratuito y todos los servicios" },
        { title: "Excursión a Lloret de Mar", description: "Playas y calas espectaculares a 25 min en barco" },
        { title: "Navega hasta Tossa de Mar", description: "Vila Vella medieval y calas cristalinas a 30-45 min con licencia" },
        { title: "Mejores calas Costa Brava en barco", description: "Las 10 calas más espectaculares entre Blanes y Tossa" },
      ],
      activitySnorkel: [
        { title: "Mejores calas de Blanes en barco", description: "Calas con aguas cristalinas perfectas para snorkel" },
        { title: "Barcos con licencia", description: "Calas de snorkel de Blanes a Tossa, con el titulín" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
        { title: "Circuito en moto de agua", description: "Adrenalina en moto de agua sin licencia frente a Blanes" },
      ],
      activityFamilies: [
        { title: "Qué llevar en un barco", description: "Checklist completo para tu día en el mar" },
        { title: "Excursión de snorkel", description: "Actividad perfecta para niños" },
        { title: "Precios alquiler barcos", description: "Consulta tarifas por temporada" },
      ],
      activitySunset: [
        { title: "Rutas en barco desde Blanes", description: "5 rutas con mapas interactivos" },
        { title: "Mejores calas Costa Brava en barco", description: "Las 10 calas más espectaculares entre Blanes y Tossa" },
        { title: "Barcos con licencia", description: "La hora dorada desde tu propia lancha, con el titulín" },
      ],
      activityFishing: [
        { title: "Barcos con licencia", description: "Barcos potentes para zonas de pesca" },
        { title: "Rutas en barco desde Blanes", description: "Descubre las mejores zonas" },
        { title: "Alquiler barcos Costa Brava", description: "8 barcos disponibles en Blanes" },
        { title: "Excursión en moto de agua", description: "Ruta guiada en moto de agua de Blanes a Tossa de Mar" },
      ],
      categoryLicenseFree: [
        { title: "Barco sin licencia vs con licencia", description: "Guía comparativa completa" },
        { title: "Barcos para familias", description: "Un día en familia con el titulín o con patrón" },
        { title: "Qué llevar en el barco", description: "Checklist para tu día en el mar" },
        { title: "Alquiler de moto de agua sin licencia", description: "Circuito y excursión guiada en moto de agua desde Blanes" },
      ],
      categoryLicensed: [
        { title: "Barco sin licencia vs con licencia", description: "Guía comparativa completa" },
        { title: "Pesca desde barco", description: "Barcos con licencia para zonas de pesca" },
        { title: "Excursión a Tossa de Mar", description: "Llega en 30 min con barco con licencia" },
        { title: "La ruta de Blanes a Tossa en barco", description: "Tiempos, calas y consejos para hacerla pilotando tú" },
        { title: "Excursión privada con patrón", description: "Sin título y sin pilotar: el patrón os lleva hasta Tossa" },
        { title: "Boat Club en Blanes", description: "Navega con cuota mensual. Lista de espera abierta" },
      ],
      jetskiHub: [
        { title: "Circuito en moto de agua", description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes" },
        { title: "Excursión guiada a Tossa en moto de agua", description: "Ruta guiada de Blanes a Tossa de Mar con monitor" },
        { title: "eFoil en Blanes", description: "Vuela sobre el agua con una tabla eléctrica, con instructor y sin licencia" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
      ],
      jetskiCircuito: [
        { title: "Alquiler de moto de agua en Blanes", description: "Todas las experiencias en moto de agua sin licencia" },
        { title: "Excursión guiada a Tossa en moto de agua", description: "Ruta guiada de Blanes a Tossa de Mar con monitor" },
        { title: "eFoil en Blanes", description: "Vuela sobre el agua con una tabla eléctrica, con instructor y sin licencia" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
      ],
      jetskiExcursion: [
        { title: "Alquiler de moto de agua en Blanes", description: "Todas las experiencias en moto de agua sin licencia" },
        { title: "Circuito en moto de agua sin licencia", description: "Primera toma de contacto en un circuito vigilado frente a Blanes" },
        { title: "Excursión a Tossa de Mar", description: "Descubre la Vila Vella y sus calas cristalinas" },
        { title: "eFoil en Blanes", description: "Vuela sobre el agua con una tabla eléctrica, con instructor y sin licencia" },
      ],
      efoilBlanes: [
        { title: "Alquiler de moto de agua en Blanes", description: "Todas las experiencias en moto de agua sin licencia" },
        { title: "Circuito en moto de agua", description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes" },
        { title: "Excursión guiada a Tossa en moto de agua", description: "Ruta guiada de Blanes a Tossa de Mar con monitor" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
      ],
      locationMalgrat: [
        { title: "Alquiler de moto de agua en Blanes", description: "Circuito y excursión guiada en moto de agua, a pocos minutos de Malgrat" },
        { title: "Circuito en moto de agua", description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
      ],
      locationSantaSusanna: [
        { title: "Alquiler de moto de agua en Blanes", description: "Circuito y excursión guiada en moto de agua, a pocos minutos de Santa Susanna" },
        { title: "Circuito en moto de agua", description: "Pilota una moto de agua sin licencia en un circuito vigilado frente a Blanes" },
        { title: "Alquiler barcos Blanes", description: "Todo sobre alquilar barco en Puerto de Blanes" },
      ],
      scooters: [
        { title: "Alquiler barcos en Lloret de Mar", description: "Playas y calas espectaculares desde el puerto de Blanes" },
        { title: "Barcos con licencia", description: "Pilota con el titulín, que se saca en 1 día sin examen" },
        { title: "Alquiler de moto de agua sin licencia", description: "Circuito y excursión guiada en moto de agua desde Blanes" },
        { title: "Excursión a Tossa de Mar", description: "Descubre la Vila Vella y sus calas cristalinas" },
      ],
      boatClub: [
        { title: "Alquiler de barcos en Blanes", description: "Todo sobre alquilar un barco en el Puerto de Blanes" },
        { title: "Barcos con licencia", description: "Pilota tu propia lancha con el titulín" },
        { title: "Alquiler de barco con patrón", description: "Excursión privada con patrón desde el puerto de Blanes" },
        { title: "Licencia de Navegación (Titulín)", description: "Qué es y qué te permite pilotar" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: "Snorkel en barco desde Blanes: las mejores calas",
        seoDescription:
          "Snorkel en barco desde Blanes: Cala Sant Francesc, Sa Forcanera y Treumal. Con Licencia de Navegación (titulín) o con patrón en la excursión privada.",
        h1: "Snorkel en barco desde Blanes",
        intro:
          "Desde el Puerto de Blanes, en pocos minutos de navegación llegas a calas de aguas cristalinas y fondos rocosos perfectos para el snorkel. Con el titulín llevas una de nuestras lanchas, eliges tu cala, fondeas y te lanzas al agua a tu ritmo; sin título, sales con patrón en la excursión privada.",
        spotsTitle: "Mejores calas para snorkel cerca de Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Ensenada protegida de pinos a la salida de Blanes, de agua tranquila y rocas laterales llenas de vida: el mejor primer fondeo para snorkel en familia." },
          { name: "Sa Forcanera", description: "Pequeña cala bajo los acantilados del Jardín Botánico Marimurtra, de aguas profundas y transparentes, ideal para nadar sobre fondos rocosos." },
          { name: "Cala Treumal", description: "En el límite entre Blanes y Lloret, fondo de roca y arena que atrae peces; buen fondeadero resguardado del garbí." },
          { name: "Punta de Santa Anna", description: "Junto al castillo de Sant Joan, paredes rocosas que caen al mar con excelente visibilidad para observar fauna mediterránea." },
        ],
        boatsTitle: "Qué barco elegir para hacer snorkel",
        boatsIntro:
          "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Con el titulín llevas una de nuestras tres lanchas con licencia, de 6 o 7 plazas; en la excursión privada con patrón, para hasta 6 personas, nadie del grupo necesita título.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Todas estas calas quedan a pocos minutos del puerto. Trae tus gafas y tubo, protección solar y agua. Recuerda fondear sobre arena, nunca sobre las praderas de posidonia.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Necesito licencia para hacer snorkel en barco desde Blanes?", a: "Sí: desde el 1 de octubre de 2026, para pilotar hace falta al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen. Si nadie del grupo tiene título, la excursión privada con patrón os lleva a las calas." },
          { q: "¿Está incluido el equipo de snorkel?", a: "Te recomendamos traer tus propias gafas y tubo, así te aseguras una talla cómoda. Ten en cuenta que la gasolina no está incluida: se paga aparte según el consumo." },
        ],
        ctaTitle: "Reserva tu salida de snorkel en Blanes",
        ctaText: "Elige fecha y barco, con titulín o con patrón, y prepara la mejor jornada de snorkel por las calas de Blanes.",
      },
      snorkel__locationLloret: {
        seoTitle: "Snorkel en barco en Lloret de Mar: Boadella y Banys",
        seoDescription:
          "Snorkel en Lloret de Mar en barco desde Blanes: Cala Boadella, Banys y dels Frares, a unos 25 minutos. Con titulín o con patrón en la excursión privada.",
        h1: "Snorkel en barco en Lloret de Mar",
        intro:
          "Lloret de Mar esconde algunas de las calas con mejor agua de la Costa Brava sur, muchas accesibles solo por mar. Saliendo desde Blanes en unos 25 minutos de navegación llegas a sus rincones rocosos y los recorres haciendo snorkel sin las multitudes de la playa.",
        spotsTitle: "Mejores calas para snorkel en Lloret de Mar",
        spots: [
          { name: "Cala Boadella", description: "Una de las calas más bonitas de Lloret; su extremo sur, rocoso y de agua limpia, deja ver peces nada más asomar la cabeza." },
          { name: "Cala Banys", description: "Entrante rocoso de acantilados oscuros y agua profunda, un clásico para snorkel de roca con buena visibilidad." },
          { name: "Cala dels Frares", description: "Pequeña cala de cantos rodados rodeada de paredes verticales, refugio de fauna mediterránea ideal para nadar despacio." },
          { name: "Santa Cristina", description: "Amplia cala de arena con extremos rocosos; los laterales ofrecen un snorkel fácil y seguro, perfecto para principiantes." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Lloret",
        boatsIntro:
          "Para llegar a las calas de Lloret necesitas uno de nuestros barcos con licencia, que llevas con el titulín, o la excursión privada con patrón. Cubren el trayecto desde Blanes en unos 25 minutos y te dan autonomía para encadenar varias calas en la misma salida.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. El trayecto hasta las calas de Lloret son unos 25 minutos de navegación tranquila pegada a la costa. Trae tus gafas y tubo, protección solar y agua. Fondea sobre arena, nunca sobre las praderas de posidonia.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Cuánto se tarda de Blanes a las calas de Lloret en barco?", a: "Unos 25 minutos de navegación tranquila bordeando la costa, según la cala y el estado del mar." },
          { q: "¿Qué calas de Lloret son mejores para snorkel?", a: "Cala Boadella, Cala Banys y Cala dels Frares destacan por su fondo rocoso y la transparencia del agua." },
        ],
        ctaTitle: "Reserva tu salida de snorkel en Lloret de Mar",
        ctaText: "Elige fecha y barco con licencia, y descubre las calas de snorkel de Lloret saliendo desde Blanes.",
      },
      snorkel__locationTossa: {
        seoTitle: "Snorkel en barco en Tossa de Mar: calas vírgenes | Blanes",
        seoDescription:
          "Snorkel en Tossa de Mar: La Mar Menuda, Cala Giverola y Cala Pola, a 30-45 minutos de Blanes. Con titulín en nuestras lanchas o con patrón.",
        h1: "Snorkel en barco en Tossa de Mar",
        intro:
          "Tossa de Mar es uno de los mejores destinos de snorkel de la Costa Brava: parte de su litoral está protegido, con fondos rocosos y praderas rebosantes de vida. Desde Blanes son unos 30-45 minutos de navegación con un barco con licencia hasta sus calas más vírgenes.",
        spotsTitle: "Mejores calas para snorkel en Tossa de Mar",
        spots: [
          { name: "La Mar Menuda", description: "Junto al casco antiguo, una bahía de aguas resguardadas y fondo rocoso muy apreciada por buceadores y aficionados al snorkel por su riqueza de fauna." },
          { name: "Cala Giverola", description: "Cala profunda encajada entre montañas, de agua especialmente clara y paredes rocosas perfectas para nadar observando peces." },
          { name: "Cala Pola", description: "Entorno natural protegido al norte de Tossa, con fondo de roca y arena y una transparencia excelente." },
          { name: "Cala Futadera", description: "Cala virgen sin acceso rodado, solo por mar o sendero; aguas limpias y tranquilas, un fondeo de snorkel exclusivo." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Tossa",
        boatsIntro:
          "Tossa queda a 30-45 minutos de Blanes con uno de nuestros barcos con licencia, que llevas con el titulín, o con la excursión privada con patrón. Te permiten pasar el día explorando varias calas.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. La navegación hasta Tossa es de 30-45 minutos; por eso conviene reservar duraciones de 4 horas o más para disfrutar el destino sin prisa. Trae tus gafas y tubo, protección solar y agua. Respeta las zonas protegidas y fondea solo sobre arena.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Se puede ir de Blanes a Tossa en barco sin licencia?", a: "No. Desde el 1 de octubre de 2026 hace falta al menos la Licencia de Navegación (titulín) para alquilar; con ella llegas a Tossa en 30-45 minutos desde Blanes. Sin título, puedes ir con patrón en la excursión privada." },
          { q: "¿Por qué Tossa es buena para snorkel?", a: "Parte de su litoral está protegido, con fondos rocosos y praderas muy bien conservados; calas como La Mar Menuda o Giverola ofrecen una visibilidad excelente." },
        ],
        ctaTitle: "Reserva tu salida de snorkel en Tossa de Mar",
        ctaText: "Elige fecha y barco con licencia, y dedica el día a las calas protegidas de Tossa saliendo desde Blanes.",
      },
      snorkel__locationCostaBrava: {
        seoTitle: "Snorkel en barco por la Costa Brava desde Blanes",
        seoDescription:
          "Las mejores calas de snorkel de la Costa Brava sur, de Blanes a Tossa de Mar, en barco: con titulín en nuestras lanchas o con patrón en la excursión privada.",
        h1: "Snorkel en barco por la Costa Brava",
        intro:
          "El tramo sur de la Costa Brava, de Blanes a Tossa de Mar, concentra decenas de calas de fondo rocoso y agua transparente ideales para el snorkel. Desde el Puerto de Blanes puedes elegir entre una salida corta a las calas más cercanas o una jornada completa recorriendo la costa.",
        spotsTitle: "Calas de snorkel imprescindibles en la Costa Brava sur",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "La cala más accesible, resguardada y familiar: el punto de partida perfecto, a pocos minutos del puerto." },
          { name: "Cala Boadella (Lloret)", description: "Rincón rocoso de agua limpia, uno de los mejores fondeos de snorkel del tramo medio de la costa." },
          { name: "Cala Giverola (Tossa)", description: "Cala profunda de aguas cristalinas entre montañas, ya en el extremo norte del recorrido." },
          { name: "Cala Pola (Tossa)", description: "Entorno natural protegido con fondo de roca y arena, recompensa para quien hace la travesía completa." },
        ],
        boatsTitle: "Qué barco elegir según hasta dónde quieras llegar",
        boatsIntro:
          "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Nuestras lanchas con licencia te dan autonomía para encadenar calas de Blanes, Lloret y Tossa en el día; en la excursión privada, la ruta la hace nuestro patrón.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Con barco con licencia llegas a Lloret en unos 25 minutos y a Tossa en 30-45 minutos. Trae tus gafas y tubo, protección solar y agua. Fondea siempre sobre arena, nunca sobre posidonia.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Qué tramo de la Costa Brava puedo recorrer en una salida?", a: "Con un barco con licencia o con la excursión privada con patrón puedes encadenar calas de Blanes, Lloret y Tossa en una jornada." },
          { q: "¿Cuál es la mejor época para el snorkel?", a: "De junio a septiembre el mar está más cálido y claro; julio y agosto ofrecen las mejores condiciones, y junio o septiembre, calas más tranquilas." },
        ],
        ctaTitle: "Reserva tu ruta de snorkel por la Costa Brava",
        ctaText: "Elige tu barco según hasta dónde quieras llegar y descubre las mejores calas de la costa saliendo desde Blanes.",
      },
      families__locationBlanes: {
        seoTitle: "Alquiler de barco para familias en Blanes | Costa Brava",
        seoDescription:
          "Día de barco en familia desde Blanes: calas tranquilas, poca profundidad y barcos estables de hasta 7 plazas. Con titulín o con patrón en la excursión privada.",
        h1: "Alquiler de barco para familias en Blanes",
        intro:
          "Un día de barco en familia desde el Puerto de Blanes es de los mejores planes de la Costa Brava: calas resguardadas a pocos minutos, agua tranquila donde los niños se bañan con calma y barcos amplios y estables. Con el titulín llevas tú el timón; con patrón, solo os preocupáis de disfrutar.",
        spotsTitle: "Mejores calas para ir en familia cerca de Blanes",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Cala de arena resguardada de pinos, con agua tranquila y poco profunda en la orilla: la favorita para familias con niños pequeños." },
          { name: "Cala Treumal", description: "Pequeña cala de arena y roca entre Blanes y Lloret, protegida del viento, ideal para fondear y bañarse sin oleaje." },
          { name: "Bahía de Blanes y Sa Palomera", description: "La gran playa de Blanes junto al peñón de Sa Palomera, con servicios cerca y aguas abiertas pero tranquilas para un primer chapuzón sin alejarse del puerto." },
        ],
        boatsTitle: "Qué barco elegir para ir en familia",
        boatsIntro:
          "Para familias recomendamos barcos espaciosos y estables, de 6 o 7 plazas. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón en la excursión privada, donde nadie del grupo necesita título.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Llevamos chalecos salvavidas de todas las tallas, incluidas infantiles. Trae protección solar, gorra, agua y algo de picar. Las calas cercanas a Blanes están a pocos minutos del puerto.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Es seguro ir en barco con niños?", a: "Sí. Llevamos chalecos salvavidas infantiles, las calas cercanas son tranquilas y poco profundas, y te explicamos el manejo y la seguridad antes de salir." },
          { q: "¿Hace falta licencia para ir en familia desde Blanes?", a: "Sí: desde el 1 de octubre de 2026, quien pilota necesita al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen. Si nadie de la familia tiene título, la excursión privada con patrón es la opción: el barco lo lleva nuestro patrón." },
        ],
        ctaTitle: "Reserva tu día de barco en familia en Blanes",
        ctaText: "Elige fecha y barco, y disfruta de un día en el mar con los tuyos saliendo del Puerto de Blanes.",
      },
      families__locationLloret: {
        seoTitle: "Barco para familias en Lloret de Mar | Desde Blanes",
        seoDescription:
          "Día de barco en familia en Lloret de Mar desde Blanes (unos 25 min): playas de arena, calas tranquilas y barcos de hasta 7 plazas. Con titulín o con patrón.",
        h1: "Alquiler de barco para familias en Lloret de Mar",
        intro:
          "Lloret de Mar combina playas amplias de arena y calas resguardadas, perfectas para un día en familia. Saliendo desde Blanes llegas en unos 25 minutos de navegación tranquila y recorres sus playas con la libertad de fondear donde quieras.",
        spotsTitle: "Mejores playas y calas para familias en Lloret",
        spots: [
          { name: "Santa Cristina", description: "Amplia playa de arena fina con aguas tranquilas y servicios cerca, una de las más cómodas de la zona para ir con niños." },
          { name: "Cala Boadella", description: "Cala de arena y roca rodeada de pinos, con agua limpia y zonas resguardadas ideales para el baño en familia." },
          { name: "Platja de Fenals", description: "Playa amplia y protegida, de pendiente suave, perfecta para fondear cerca y pasar el día con los más pequeños." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Lloret en familia",
        boatsIntro:
          "Lloret queda más allá de las 2 millas, así que se llega con uno de nuestros barcos con licencia. Son espaciosos y estables (el Pacific Craft 625 admite hasta 7 personas) y cubren el trayecto desde Blanes en unos 25 minutos.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. El trayecto hasta Lloret son unos 25 minutos. Llevamos chalecos de todas las tallas; trae protección solar, gorra, agua y algo de picar.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Cuánto se tarda de Blanes a Lloret en barco?", a: "Unos 25 minutos de navegación tranquila bordeando la costa con un barco con licencia." },
          { q: "¿Qué playa de Lloret es mejor con niños?", a: "Santa Cristina y Fenals, por su arena, aguas tranquilas y servicios cercanos." },
        ],
        ctaTitle: "Reserva tu día de barco en familia en Lloret",
        ctaText: "Elige fecha y barco con licencia, y disfruta de las playas de Lloret en familia saliendo desde Blanes.",
      },
      families__locationTossa: {
        seoTitle: "Barco para familias en Tossa de Mar | Desde Blanes",
        seoDescription:
          "Día de barco en familia en Tossa de Mar desde Blanes (30-45 min): la Platja Gran, calas resguardadas y barcos de hasta 7 plazas. Con titulín o con patrón.",
        h1: "Alquiler de barco para familias en Tossa de Mar",
        intro:
          "Tossa de Mar regala a las familias una postal inolvidable: la Vila Vella medieval sobre el mar y calas de aguas limpias. Desde Blanes son unos 30-45 minutos de navegación con un barco con licencia, ideal para una excursión de día completo.",
        spotsTitle: "Mejores playas y calas para familias en Tossa",
        spots: [
          { name: "Platja Gran de Tossa", description: "La playa principal, de arena y al pie del castillo; aguas tranquilas y todos los servicios para un día cómodo con niños." },
          { name: "La Mar Menuda", description: "Bahía resguardada junto al casco antiguo, de aguas calmadas, perfecta para fondear y bañarse en familia." },
          { name: "Cala Llevadó", description: "Entorno natural de pinos y agua cristalina; una cala más tranquila para quien busca alejarse del bullicio." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Tossa en familia",
        boatsIntro:
          "Tossa queda a 30-45 minutos de Blanes con uno de nuestros barcos con licencia, espaciosos y de hasta 7 plazas, que llevas con el titulín; también podéis ir con patrón en la excursión privada. Conviene reservar duraciones de medio día o más.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. La navegación hasta Tossa es de 30-45 minutos. Llevamos chalecos de todas las tallas; trae protección solar, gorra, agua y comida para el día.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Se puede ir a Tossa en familia con barco sin licencia?", a: "No. Desde el 1 de octubre de 2026 hace falta al menos la Licencia de Navegación (titulín) para alquilar; con ella llegáis a Tossa en 30-45 minutos desde Blanes. Sin título, podéis ir con patrón en la excursión privada." },
          { q: "¿Es buen plan para un día completo?", a: "Sí: por la distancia, lo ideal es reservar medio día o jornada completa y combinar la Platja Gran con alguna cala cercana." },
        ],
        ctaTitle: "Reserva tu día de barco en familia en Tossa",
        ctaText: "Elige fecha y barco con licencia, y vive un día en familia en Tossa de Mar saliendo desde Blanes.",
      },
      families__locationCostaBrava: {
        seoTitle: "Barco para familias en la Costa Brava | Desde Blanes",
        seoDescription:
          "Día de barco en familia por la Costa Brava sur desde Blanes: calas tranquilas y playas de arena hasta Tossa. Con titulín en nuestras lanchas o con patrón.",
        h1: "Alquiler de barco para familias por la Costa Brava",
        intro:
          "La Costa Brava sur, de Blanes a Tossa de Mar, está hecha para disfrutarla en familia: calas resguardadas, playas de arena y agua tranquila. Desde el Puerto de Blanes eliges entre una salida corta a las calas cercanas o una jornada explorando la costa.",
        spotsTitle: "Calas y playas familiares imprescindibles",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "La más accesible y resguardada, a pocos minutos del puerto: el plan perfecto para empezar con niños." },
          { name: "Santa Cristina (Lloret)", description: "Gran playa de arena con servicios y aguas tranquilas, en el tramo medio de la costa." },
          { name: "Platja Gran de Tossa", description: "Arena al pie de la Vila Vella medieval, recompensa para quien hace la travesía completa con un barco con licencia." },
        ],
        boatsTitle: "Qué barco elegir según hasta dónde quieras llegar",
        boatsIntro:
          "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Nuestras lanchas con licencia, espaciosas y de hasta 7 plazas, llegan a Lloret y Tossa; la excursión privada con patrón admite hasta 6 personas.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Con barco con licencia llegas a Lloret en unos 25 minutos y a Tossa en 30-45 minutos. Llevamos chalecos de todas las tallas.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Qué tramo podemos recorrer en familia en un día?", a: "Con un barco con licencia o con la excursión privada con patrón, calas de Blanes, Lloret y Tossa en una jornada." },
          { q: "¿Cuál es la mejor época para ir con niños?", a: "De junio a septiembre, con el mar más cálido y tranquilo; julio y agosto ofrecen las mejores condiciones de baño." },
        ],
        ctaTitle: "Reserva tu día de barco en familia por la Costa Brava",
        ctaText: "Elige tu barco según hasta dónde quieras llegar y disfruta de la costa en familia saliendo desde Blanes.",
      },
      sunset__locationBlanes: {
        seoTitle: "Paseo en barco al atardecer en Blanes | Costa Brava",
        seoDescription:
          "Navega al atardecer desde Blanes con luz dorada sobre la costa, Sa Palomera y la bahía. Paseo tranquilo en barco, con titulín o con patrón en la excursión.",
        h1: "Paseo en barco al atardecer en Blanes",
        intro:
          "A última hora de la tarde, cuando la luz se vuelve dorada, la costa de Blanes ofrece su cara más bonita desde el mar. Un paseo tranquilo en barco saliendo del Puerto de Blanes para ver el peñón de Sa Palomera y los acantilados encenderse con los últimos rayos.",
        spotsTitle: "Mejores rincones para el atardecer cerca de Blanes",
        spots: [
          { name: "Sa Palomera", description: "El peñón que marca el inicio de la Costa Brava; con la luz baja, su silueta y la bahía de Blanes se tiñen de tonos cálidos." },
          { name: "Acantilados de Marimurtra", description: "Las paredes rocosas bajo el Jardín Botánico, especialmente fotogénicas cuando el sol roza la costa." },
          { name: "Bahía de Blanes", description: "Aguas tranquilas frente al pueblo, perfectas para fondear, brindar y ver cómo se encienden las luces del puerto." },
        ],
        boatsTitle: "Qué barco elegir para el atardecer",
        boatsIntro:
          "Para el atardecer recomendamos una salida corta y relajada cerca de Blanes. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) una de nuestras lanchas, o sales con patrón en la excursión privada.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, con salidas hasta las 20:00 desde el Puerto de Blanes; la franja de última hora de la tarde es la que regala la mejor luz. En la Costa Brava el sol se pone tras la costa, así que disfrutarás de la luz dorada y los acantilados iluminados más que de la puesta sobre el agua. Trae una chaqueta ligera: al caer la tarde refresca.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿A qué hora es la salida al atardecer?", a: "Operamos hasta las 20:00; la última franja de la tarde es la que ofrece la luz dorada. Te recomendamos reservar 1 o 2 horas a última hora del día." },
          { q: "¿Necesito licencia?", a: "Sí: desde el 1 de octubre de 2026 hace falta al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen. Sin título, puedes salir con patrón en la excursión privada." },
        ],
        ctaTitle: "Reserva tu paseo al atardecer en Blanes",
        ctaText: "Elige fecha y barco, y disfruta de la hora dorada en el mar saliendo del Puerto de Blanes.",
      },
      sunset__locationLloret: {
        seoTitle: "Paseo en barco al atardecer en Lloret de Mar | Blanes",
        seoDescription:
          "Atardecer en barco en Lloret de Mar desde Blanes (unos 25 min): luz dorada sobre los acantilados de Cala Banys y el castillo. Con titulín o con patrón.",
        h1: "Paseo en barco al atardecer en Lloret de Mar",
        intro:
          "La costa de Lloret de Mar, con sus acantilados y su castillo sobre el mar, se vuelve espectacular a última hora de la tarde. Saliendo desde Blanes en unos 25 minutos con un barco con licencia llegas a tiempo para la mejor luz del día.",
        spotsTitle: "Mejores rincones para el atardecer en Lloret",
        spots: [
          { name: "Cala Banys", description: "Acantilados oscuros y rincones rocosos que, con la luz baja, ofrecen una de las estampas más dramáticas de la zona." },
          { name: "Castell d'en Plaja", description: "El icónico castillo sobre la playa de Lloret, precioso visto desde el mar cuando se ilumina al caer la tarde." },
          { name: "Santa Cristina", description: "Cala amplia y resguardada, ideal para fondear con calma y ver cómo la luz dorada baña los pinos." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Lloret al atardecer",
        boatsIntro:
          "Lloret queda más allá de las 2 millas, así que el paseo se hace con uno de nuestros barcos con licencia, cómodos y con buen solárium. Cubren el trayecto desde Blanes en unos 25 minutos.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, con salidas hasta las 20:00 desde el Puerto de Blanes. En la Costa Brava el sol se pone tras la costa: disfrutarás de la luz dorada sobre los acantilados y el castillo más que de la puesta sobre el mar. Trae una chaqueta ligera para el regreso.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Cuánto se tarda de Blanes a Lloret al atardecer?", a: "Unos 25 minutos con un barco con licencia; conviene salir con margen para aprovechar la mejor luz." },
          { q: "¿Se ve la puesta de sol sobre el mar?", a: "En esta costa el sol se pone tras la tierra, no sobre el agua; lo bonito es la luz dorada y los acantilados y el castillo iluminados." },
        ],
        ctaTitle: "Reserva tu paseo al atardecer en Lloret",
        ctaText: "Elige fecha y barco con licencia, y vive la hora dorada en la costa de Lloret saliendo desde Blanes.",
      },
      sunset__locationTossa: {
        seoTitle: "Paseo en barco al atardecer en Tossa de Mar | Blanes",
        seoDescription:
          "Atardecer en barco en Tossa de Mar desde Blanes (30-45 min): la Vila Vella iluminada y luz dorada sobre las calas. Con titulín o con patrón.",
        h1: "Paseo en barco al atardecer en Tossa de Mar",
        intro:
          "Pocas imágenes de la Costa Brava igualan la Vila Vella de Tossa de Mar iluminada al caer la tarde, vista desde el mar. Desde Blanes son unos 30-45 minutos de navegación con un barco con licencia hasta este escenario único.",
        spotsTitle: "Mejores rincones para el atardecer en Tossa",
        spots: [
          { name: "Vila Vella", description: "Las murallas medievales sobre el mar, que se encienden con tonos cálidos al caer la tarde: la estampa más icónica de Tossa." },
          { name: "La Mar Menuda", description: "Bahía resguardada junto al casco antiguo, perfecta para fondear y contemplar la costa con la luz baja." },
          { name: "Cala Giverola", description: "Cala profunda entre montañas, de aguas tranquilas, ideal para un fondeo sereno antes del regreso." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Tossa al atardecer",
        boatsIntro:
          "Para el paseo hasta Tossa usamos nuestros barcos con licencia, cómodos y con buen solárium, que llevas con el titulín; también puedes ir con patrón en la excursión privada. El trayecto desde Blanes es de 30-45 minutos.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, con salidas hasta las 20:00 desde el Puerto de Blanes. Por la distancia (30-45 min), planifica la salida para aprovechar la última luz y el regreso con tranquilidad. En esta costa el sol se pone tras la tierra: lo espectacular es la Vila Vella iluminada. Trae una chaqueta ligera.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Da tiempo a ir y volver de Tossa al atardecer?", a: "Sí, planificándolo: son 30-45 minutos por trayecto, así que conviene reservar varias horas y salir con margen." },
          { q: "¿Qué hace especial el atardecer en Tossa?", a: "La Vila Vella medieval sobre el mar, que se ilumina al caer la tarde y se ve de forma única desde el barco." },
        ],
        ctaTitle: "Reserva tu paseo al atardecer en Tossa",
        ctaText: "Elige fecha y barco con licencia, y contempla la Vila Vella iluminada desde el mar saliendo desde Blanes.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Paseo en barco al atardecer por la Costa Brava | Blanes",
        seoDescription:
          "Atardecer en barco por la Costa Brava sur desde Blanes: luz dorada sobre acantilados, calas y la Vila Vella de Tossa. Con titulín o con patrón.",
        h1: "Paseo en barco al atardecer por la Costa Brava",
        intro:
          "La Costa Brava sur, de Blanes a Tossa, ofrece a última hora de la tarde una sucesión de acantilados, calas y pueblos que se encienden con la luz dorada. Desde el Puerto de Blanes eliges entre un paseo corto cerca o una salida más larga por la costa.",
        spotsTitle: "Mejores rincones de la costa al atardecer",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "El peñón que abre la Costa Brava, a pocos minutos del puerto: el plan más sencillo para la hora dorada." },
          { name: "Cala Banys (Lloret)", description: "Acantilados dramáticos que destacan con la luz baja, en el tramo medio de la costa." },
          { name: "Vila Vella (Tossa)", description: "Las murallas medievales iluminadas sobre el mar, la recompensa de la travesía completa con un barco con licencia." },
        ],
        boatsTitle: "Qué barco elegir según hasta dónde quieras llegar",
        boatsIntro:
          "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Con nuestras lanchas con licencia recorres el tramo hasta Lloret y Tossa; en la excursión privada, el paseo lo hace nuestro patrón.",
        practicalTitle: "Información práctica",
        practicalBody:
          "Temporada de abril a octubre, con salidas hasta las 20:00 desde el Puerto de Blanes. En esta costa el sol se pone tras la tierra: disfrutarás de la luz dorada y los pueblos y acantilados iluminados. Con barco con licencia llegas a Lloret o Tossa. Trae una chaqueta ligera.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Dónde se ve el mejor atardecer desde el barco?", a: "Cerca de Blanes, Sa Palomera; en el tramo completo, la Vila Vella de Tossa iluminada es lo más espectacular." },
          { q: "¿Necesito barco con licencia?", a: "Sí: desde el 1 de octubre de 2026 todos nuestros barcos de alquiler se llevan con al menos la Licencia de Navegación (titulín). Si no tienes título, sal con patrón en la excursión privada." },
        ],
        ctaTitle: "Reserva tu paseo al atardecer por la Costa Brava",
        ctaText: "Elige tu barco según hasta dónde quieras llegar y persigue la hora dorada saliendo desde Blanes.",
      },
      fishing__locationBlanes: {
        seoTitle: "Alquiler de barco para pescar en Blanes | Costa Brava",
        seoDescription:
          "Sal a pescar en barco desde Blanes con lanchas con Licencia de Navegación (titulín). Fondos rocosos frente a la costa. Necesitas licencia de pesca recreativa.",
        h1: "Alquiler de barco para pescar en Blanes",
        intro:
          "Salir a pescar en barco desde el Puerto de Blanes es una forma estupenda de disfrutar el mar de la Costa Brava. Te alquilamos una embarcación con licencia con la que acercarte a las aguas y fondos cercanos a la costa para una jornada de pesca recreativa.",
        spotsTitle: "Zonas de pesca cerca de Blanes",
        spots: [
          { name: "Aguas frente a Sa Palomera", description: "Los alrededores del peñón, con fondos rocosos donde es habitual la pesca de roca a poca distancia del puerto." },
          { name: "Fondos rocosos de la costa de Blanes", description: "Tramos de roca y arena frente al litoral, accesibles para una salida tranquila de media jornada." },
          { name: "Zona exterior de la bahía", description: "Aguas algo más profundas para quien busca probar suerte fuera del abrigo de la bahía, siempre dentro de la normativa." },
        ],
        boatsTitle: "Qué barco elegir para pescar",
        boatsIntro:
          "Para pescar usamos nuestros barcos con licencia, que llevas con el titulín: tienen autonomía y alcance para moverte entre zonas de pesca y pasar la jornada con comodidad.",
        practicalTitle: "Información práctica y normativa",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Para pescar necesitas la licencia de pesca recreativa de Cataluña, que es responsabilidad del cliente. Respeta las tallas mínimas, las especies protegidas y las zonas reguladas. El equipo de pesca no está incluido.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Necesito licencia para pescar desde el barco?", a: "Sí. La pesca recreativa en Cataluña requiere licencia, que tramita y aporta el cliente. El alquiler del barco no la incluye." },
          { q: "¿El barco lleva equipo de pesca?", a: "No, el equipo de pesca no está incluido; te alquilamos la embarcación con licencia para tu salida." },
        ],
        ctaTitle: "Reserva tu salida de pesca en Blanes",
        ctaText: "Elige fecha y barco con licencia, y prepara tu jornada de pesca recreativa saliendo del Puerto de Blanes.",
      },
      fishing__locationLloret: {
        seoTitle: "Barco para pescar en Lloret de Mar | Desde Blanes",
        seoDescription:
          "Pesca recreativa en barco en Lloret de Mar desde Blanes (unos 25 min), con titulín. Fondos rocosos frente a la costa. Licencia de pesca a cargo del cliente.",
        h1: "Alquiler de barco para pescar en Lloret de Mar",
        intro:
          "La costa de Lloret de Mar, de acantilados y fondos rocosos, ofrece buenas zonas para la pesca recreativa. Saliendo desde Blanes con un barco con licencia llegas en unos 25 minutos y dispones de autonomía para moverte entre puntos.",
        spotsTitle: "Zonas de pesca cerca de Lloret",
        spots: [
          { name: "Fondos de Cala Banys", description: "Tramo de acantilados y roca donde es habitual la pesca de roca, frente a la costa de Lloret." },
          { name: "Aguas de Fenals", description: "Zona algo más abierta junto a la punta de Fenals, para probar distintas técnicas en una jornada." },
          { name: "Litoral entre Lloret y Tossa", description: "Costa rocosa y poco urbanizada con fondos interesantes, siempre respetando las zonas reguladas." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Lloret a pescar",
        boatsIntro:
          "Lloret queda más allá de las 2 millas, así que se llega con uno de nuestros barcos con licencia, con autonomía para moverte entre zonas de pesca. El trayecto desde Blanes es de unos 25 minutos.",
        practicalTitle: "Información práctica y normativa",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Necesitas la licencia de pesca recreativa de Cataluña (a cargo del cliente). Respeta tallas mínimas, especies protegidas y zonas reguladas. El equipo de pesca no está incluido.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Cuánto se tarda de Blanes a Lloret en barco?", a: "Unos 25 minutos con un barco con licencia, los que usamos para las salidas de pesca." },
          { q: "¿Hace falta licencia de pesca?", a: "Sí, la licencia de pesca recreativa de Cataluña la aporta el cliente; el alquiler del barco no la incluye." },
        ],
        ctaTitle: "Reserva tu salida de pesca en Lloret",
        ctaText: "Elige fecha y barco con licencia, y prepara tu jornada de pesca frente a Lloret saliendo desde Blanes.",
      },
      fishing__locationTossa: {
        seoTitle: "Barco para pescar en Tossa de Mar | Desde Blanes",
        seoDescription:
          "Pesca recreativa en barco cerca de Tossa de Mar desde Blanes (30-45 min), con titulín. Parte del litoral es reserva protegida con pesca restringida.",
        h1: "Alquiler de barco para pescar en Tossa de Mar",
        intro:
          "Las aguas de Tossa de Mar son célebres por su riqueza, en buena parte gracias a su protección. Desde Blanes son unos 30-45 minutos con un barco con licencia, pero conviene tener muy presente que parte de este litoral es zona protegida con la pesca restringida.",
        spotsTitle: "Zonas de pesca y áreas protegidas en Tossa",
        spots: [
          { name: "Aguas exteriores a la reserva", description: "La pesca recreativa solo es posible fuera de las zonas protegidas; infórmate de los límites vigentes antes de calar." },
          { name: "Litoral entre Lloret y Tossa", description: "Tramos de roca fuera del área protegida donde la pesca de roca está permitida con licencia." },
          { name: "Reserva marina de Tossa (protegida)", description: "Una franja de su litoral está protegida y la pesca está restringida o prohibida: respétala siempre." },
        ],
        boatsTitle: "Qué barco elegir para llegar a Tossa",
        boatsIntro:
          "El viaje a Tossa se hace con uno de nuestros barcos con licencia, con autonomía para la jornada. El trayecto desde Blanes es de 30-45 minutos.",
        practicalTitle: "Información práctica y normativa",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Parte del litoral de Tossa es zona protegida donde la pesca está restringida: respeta sus límites. Necesitas la licencia de pesca recreativa de Cataluña (a cargo del cliente) y debes respetar tallas y especies. El equipo de pesca no está incluido.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Se puede pescar en Tossa de Mar?", a: "Solo fuera de las zonas protegidas y con licencia de pesca recreativa. Parte del litoral es reserva donde la pesca está restringida o prohibida." },
          { q: "¿Se llega en barco sin licencia?", a: "No. Desde el 1 de octubre de 2026 hace falta al menos la Licencia de Navegación (titulín) para alquilar; con ella llegas en 30-45 minutos desde Blanes." },
        ],
        ctaTitle: "Reserva tu salida de pesca cerca de Tossa",
        ctaText: "Elige fecha y barco con licencia, respeta las zonas protegidas y prepara tu jornada de pesca saliendo desde Blanes.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Barco para pescar en la Costa Brava | Desde Blanes",
        seoDescription:
          "Pesca recreativa en barco por la Costa Brava sur desde Blanes, con titulín. Licencia de pesca a cargo del cliente; respeta las áreas protegidas.",
        h1: "Alquiler de barco para pescar por la Costa Brava",
        intro:
          "La Costa Brava sur, de Blanes a Tossa, alterna fondos rocosos, puntas y aguas abiertas que la convierten en un buen destino de pesca recreativa. Desde el Puerto de Blanes te alquilamos un barco con licencia para moverte entre las distintas zonas.",
        spotsTitle: "Zonas de pesca en la Costa Brava sur",
        spots: [
          { name: "Aguas frente a Blanes", description: "Fondos rocosos cerca del puerto, el punto de partida más sencillo para una salida de media jornada." },
          { name: "Litoral de Lloret", description: "Acantilados y roca alrededor de Cala Banys y Fenals, con buenas zonas de pesca de roca." },
          { name: "Costa de Tossa (con reserva protegida)", description: "Aguas ricas, pero con una franja protegida donde la pesca está restringida: pesca solo fuera de ella." },
        ],
        boatsTitle: "Qué barco elegir para pescar por la costa",
        boatsIntro:
          "Para la pesca usamos barcos con licencia, con la autonomía necesaria para recorrer la costa entre zonas. Basta la Licencia de Navegación (titulín), que se saca en 1 día sin examen.",
        practicalTitle: "Información práctica y normativa",
        practicalBody:
          "Temporada de abril a octubre, salidas de 09:00 a 20:00 desde el Puerto de Blanes. Necesitas la licencia de pesca recreativa de Cataluña (a cargo del cliente). Respeta tallas mínimas, especies protegidas y, muy especialmente, las zonas reguladas como la reserva de Tossa. El equipo de pesca no está incluido.",
        faqTitle: "Preguntas frecuentes",
        faq: [
          { q: "¿Qué necesito para pescar desde el barco?", a: "La licencia de pesca recreativa de Cataluña, que aporta el cliente, y respetar la normativa de tallas, especies y zonas protegidas." },
          { q: "¿Dónde se puede pescar en la Costa Brava sur?", a: "En los fondos rocosos frente a Blanes y Lloret, siempre fuera de las áreas protegidas como parte del litoral de Tossa." },
        ],
        ctaTitle: "Reserva tu salida de pesca por la Costa Brava",
        ctaText: "Elige tu barco con licencia, respeta la normativa y las zonas protegidas, y prepara tu jornada de pesca saliendo desde Blanes.",
      },
    },
  },
  giftCardBanner: {
    title: "Regala una experiencia única en el mar",
    subtitle: "Tarjetas regalo desde 50 €. El regalo perfecto para cualquier ocasión.",
    cta: "Comprar tarjeta regalo",
  },
  boatClubPromo: {
    eyebrow: "Otra forma de salir al mar",
    title: "Costa Brava Boat Club",
    subtitle: "Tu barco todo el año sin comprarlo. Cuota mensual, plazas limitadas por barco y reservas online cuando te apetezca navegar.",
    perk1: "Navega todo el año",
    perk2: "Plazas limitadas por barco",
    perk3: "Reserva online desde tu panel",
    priceFrom: "Desde",
    priceAmount: "200 €",
    pricePer: "al mes",
    cta: "Descubrir el club",
    dismiss: "Ahora no",
  },
  codeValidation: {
    haveCode: "¿Tienes un código de regalo, descuento, de amigo o de alumno?",
    phoneMismatch: "Este código va ligado a otro teléfono: usa el mismo con el que te registraste",
    notApplicable: "Este código solo vale para los barcos con licencia",
    dateNotApplicable: "Este código no es válido para la fecha elegida: vale para alquileres en 2027",
    enterCode: "Introduce tu código",
    validate: "Validar",
    validGiftCard: "Tarjeta regalo válida",
    validDiscount: "Código de descuento válido",
    invalidCode: "Código no válido o expirado",
    value: "Valor",
    discount: "Descuento",
    applied: "Aplicado",
    apply: "Aplicar",
    notFound: "Este código no existe: revisa que esté bien escrito",
    expired: "Este código ha caducado",
    consumed: "Este código ya se usó",
    cancelled: "Este código fue cancelado",
    inactive: "Este código aún no está activo",
    serverError: "No hemos podido comprobar el código ahora mismo: inténtalo de nuevo",
    validReferral: "Código de amigo válido",
    referralPerk: "Te llevas el Pack Premium gratis (30€). Te lo confirmamos por WhatsApp.",
  },
  giftCards: {
    title: "Tarjetas Regalo",
    subtitle: "Regala una experiencia náutica inolvidable en la Costa Brava",
    selectAmount: "Selecciona importe",
    customAmount: "Importe personalizado",
    details: "Tus datos",
    yourName: "Tu nombre",
    yourEmail: "Tu email",
    yourNameRequired: "Tu nombre es obligatorio",
    yourEmailRequired: "Tu email es obligatorio",
    recipientInfo: "Datos del destinatario",
    recipientName: "Nombre del destinatario",
    recipientEmail: "Email del destinatario",
    recipientNameRequired: "El nombre del destinatario es obligatorio",
    recipientEmailRequired: "El email del destinatario es obligatorio",
    message: "Mensaje personal (opcional)",
    messagePlaceholder: "Escribe un mensaje para el destinatario...",
    total: "Total",
    validOneYear: "Válida durante 1 año",
    allBoats: "Canjeable en todos los barcos",
    buy: "Solicitar tarjeta regalo",
    processing: "Enviando solicitud...",
    purchaseSuccess: "Solicitud recibida",
    purchaseSuccessDesc:
      "Te escribimos por email con los pasos para completar el pago. En cuanto quede confirmado, enviamos la tarjeta al destinatario. Sin pago online.",
    code: "Código de la tarjeta",
    forRecipient: "Para",
    backHome: "Volver al inicio",
    buyAnother: "Solicitar otra",
    whyTitle: "¿Por qué regalar una experiencia en barco?",
    whyP1:
      "Un regalo original que no se olvida. Navegar por las calas de la Costa Brava, descubrir playas escondidas y disfrutar del Mediterráneo es una experiencia única que supera cualquier regalo material.",
    whyP2:
      "Nuestras tarjetas regalo son válidas para cualquiera de nuestros {count} barcos: las lanchas con licencia y la excursión privada con patrón. El destinatario elige el barco, la fecha y la duración que prefiera durante toda la temporada (abril a octubre).",
    whyP3:
      "Perfecta para cumpleaños, aniversarios, despedidas de soltero/a o simplemente para sorprender a alguien especial. El mar siempre es el mejor regalo.",
    viewFleet: "Ver la flota",
    ctaTitle: "El mar siempre es el mejor regalo",
    faqTitle: "Preguntas frecuentes sobre tarjetas regalo",
    faqItems: [
      {
        question: "¿Cuánto tiempo es válida la tarjeta regalo?",
        answer:
          "La tarjeta regalo tiene una validez de 1 año desde la fecha de compra. Puede utilizarse en cualquier momento durante la temporada de navegación (abril a octubre).",
      },
      {
        question: "¿El destinatario puede elegir el barco?",
        answer:
          "Sí, el destinatario puede elegir cualquier barco de nuestra flota, sujeto a disponibilidad. Si el valor de la tarjeta no cubre el total, puede pagar la diferencia.",
      },
      {
        question: "¿Cómo se canjea la tarjeta regalo?",
        answer:
          "El destinatario recibirá un código único por email. Para canjearla, solo tiene que contactarnos por WhatsApp al +34 611 500 372 o por email indicando el código y la fecha deseada.",
      },
    ],
    ctaSubtitle:
      "Sorprende a alguien especial con una experiencia inolvidable navegando por las calas de la Costa Brava.",
  },
  boatDetail: {
    retiredTitle: "Este barco ya no se alquila",
    retiredBody: "Desde el 1 de octubre de 2026 la ley exige titulación náutica para alquilar cualquier barco a motor, y este era de nuestra flota sin licencia. Con el titulín llevas nuestras lanchas, y si prefieres no llevar el timón, sales con patrón.",
    retiredCta: "Ver la flota disponible",
    notFound: "Barco no encontrado",
    loadError: "No hemos podido cargar el barco. Espera un momento y vuelve a intentarlo.",
    backToFleet: "Volver a la flota",
    description: "Descripción",
    fuelIncluded: "¡Gasolina incluida!",
    whatsappPrefill: "Hola, me interesa el {boatName}. ¿Podrían darme más información?",
    locationSuffix: "Blanes, Costa Brava",
    seasonLow: "Baja",
    seasonMid: "Media",
    seasonHigh: "Alta",
    priceIncludes: "El precio incluye:",
    pricesForDay: "Precios para {day}",
    backToSeasonPrices: "Ver precios por temporada",
    specialRateIncrease: "Tarifa especial",
    specialRateDiscount: "Descuento aplicado",
    loadingPrices: "Cargando precios…",
    noPricesForDate: "No hay tarifa configurada para esta fecha",
    occupiedHoursForDay: "De {ranges} ya está reservada",
    checkAvailability: "Elige fecha y verás los precios",
    selectDateTitle: "Tu día, tu precio",
    selectDateBody: "Elige el día y te enseñamos los huecos libres y el precio real.",
    heroChipsLabel: "Confianza y garantías",
    heroChipReviews: "{rating} · {count} reseñas en Google",
    heroChipFuelInsurance: "Gasolina y seguro incluidos",
    heroChipInsurance: "Seguro incluido",
    heroChipWeather: "Si suspendemos por el mar: fecha, bono o reembolso",
    recommendedBadge: "Recomendado",
    viewsToday: "visitas a este barco hoy",
    viewCustomerGallery: "Ver galería de fotos de clientes",
    fuelIncludedShort: "Gasolina incluida",
    fuelNotIncludedNote: "Combustible no incluido (según consumo)",
    mainFeatures: "Características Principales",
    noFeatures: "No hay características disponibles",
    technicalSpecs: "Especificaciones Técnicas",
    specModel: "Modelo:",
    specLength: "Eslora:",
    specBeam: "Manga:",
    specEngine: "Motor:",
    specFuel: "Combustible:",
    specCapacity: "Capacidad:",
    specDeposit: "Fianza:",
    equipmentIncluded: "Equipamiento Incluido",
    noEquipment: "No hay equipamiento disponible",
    licenseFreeAdvantages: "Ventajas de los Barcos Sin Licencia",
    totalAccessibility: "Accesibilidad Total",
    noLicenseNeeded: "No necesitas licencia ni titulación",
    quickLearning: "Aprendizaje rápido (15 minutos)",
    lowerCost: "Menor coste de alquiler",
    perfectBeginners: "Perfecto para principiantes",
    guaranteedFun: "Diversión Garantizada",
    accessCoves: "Acceso a calas y playas desde el mar",
    idealFamilies: "Ideal para familias con niños",
    safeCoastalNavigation: "Navegación en zona segura costera",
    immediateAvailability: "Disponibilidad inmediata",
    availableExtras: "Extras Disponibles",
    extrasNote:
      "Puedes añadir cualquiera de estos extras al completar tu reserva online o directamente en el puerto antes de zarpar.",
    importantInfo: "Información Importante",
    essentialDoc: "Imprescindible: Acudir con documento de identidad o pasaporte en vigor",
    essentialDocLicense: " y licencia de navegación original",
    licenseRequired: "Licencia náutica requerida",
    noLicenseRequired: "Sin necesidad de licencia náutica",
    idealForGroups: "Ideal para familias y grupos de hasta {capacity} personas",
    perfectExplore: "Perfecto para explorar las calas de la Costa Brava",
    fuelInsuranceIncluded: "Gasolina, seguro y equipo de seguridad incluidos",
    fuelNotIncluded: "Combustible NO incluido, seguro y equipo de seguridad incluidos",
    conditions: "Condiciones:",
    rentalConditions: "las condiciones generales del alquiler",
    beforeBooking: "antes de hacer tu reserva.",
    whatToBringTitle: "Qué llevar a bordo en tu alquiler de barco en Blanes",
    whatToBringItems: [
      "Protección solar resistente al agua (SPF 50+ recomendado)",
      "Gafas de sol con cordón de sujeción",
      "Ropa cómoda y calzado antideslizante (suela blanca)",
      "Toalla y bañador",
      "Agua y snacks ligeros para la travesía",
      "Gorra o sombrero para protegerse del sol",
    ],
    whatToBringTip:
      "Llega al Puerto de Blanes 15 minutos antes de la hora de salida para el briefing de seguridad.",
    imageAria: "Imagen",
    ssrPricesTitle: "Precios por temporada",
    ssrPricesIntro: "Tarifas en euros según la duración del alquiler, IVA incluido.",
    ssrMaxDuration: "Duración máxima de alquiler: {hours} horas.",
    ssrInsurance: "Seguro: cada embarcación lleva el seguro de Responsabilidad Civil obligatorio (RD 607/1999), ampliado con una Responsabilidad Civil voluntaria por los daños a terceros, y cobertura de accidentes para los ocupantes según la póliza de cada embarcación. La cobertura de accidentes se aplica al número de plazas homologado: sobrepasarlo deja la salida entera sin cobertura.",
    ssrBookingNote: "Reserva por solicitud: te confirmamos la disponibilidad por WhatsApp y el pago se hace en persona en el Puerto de Blanes, sin cobros online.",
  },
  wizard: {
    stepBoat: "Barco",
    stepTrip: "Excursión",
    stepExtras: "Extras",
    stepYourData: "Tus datos",
    stepConfirm: "Confirmar",
    estimatedTime: "~2 min",
    chooseYourBoat: "¿Qué barco va contigo?",
    haveNauticalLicense: "¿Tienes licencia náutica?",
    withoutLicense: "No tengo licencia",
    withLicense: "Sí tengo licencia",
    selectABoat: "Selecciona un barco",
    selectDate: "Seleccionar fecha",
    yourTrip: "Tu excursión",
    howLongHowMany: "¿Cuánto tiempo quieres disfrutar?",
    duration: "Duración",
    departureTime: "Hora de salida deseada",
    selectTime: "Selecciona hora",
    numberOfPeople: "Número de personas",
    maxCapacityError: "Este barco tiene capacidad para {max} personas como máximo",
    yourData: "Tus datos",
    confirmViaWhatsApp: "Te confirmamos por WhatsApp en menos de 2 horas",
    firstName: "Nombre",
    lastName: "Apellidos",
    fullName: "Nombre completo",
    phone: "Teléfono",
    searchCountry: "Buscar país...",
    email: "Email",
    emailHelper: "Te enviamos el resumen aquí si lo dejas",
    date: "Fecha",
    durationMinPeakSeason: "Min. {duration} en agosto (temporada alta)",
    durationMinWeekend: "Min. {duration} en fines de semana",
    mostPopular: "Más popular",
    suggestedDate: "Próximo sábado disponible",
    missingFieldsTitle: "Revisa los datos marcados",
    missingFieldsDesc: "Faltan datos para enviar la solicitud. Mira los campos en rojo.",
  },
  bookingWizard: {
    steps: {
      whenWho: "¿Cuándo zarpas?",
      whenWhoShort: "¿Cuándo?",
      yourBoat: "Tu barco",
      departureDuration: "Hora y duración",
      upgradeYourDay: "Mejora tu día",
      coverages: "Garantías",
      yourDetails: "Confirmar",
    },
    hints: {
      pricesNextStep: "En el siguiente paso verás precios reales para tu fecha.",
      boatNotAvailableForDate: "Sin disponibilidad para {date}. Mira otro día o cambia de barco.",
      capacityExceeded: "Este barco admite hasta {max} personas. Cambia el barco o el grupo.",
      noOnlinePayment: "Sin pago online: te confirmamos por WhatsApp",
      submitReassurance: "Te respondemos en menos de 2 horas. Sin pago online, sin compromiso.",
    },
    boatStatus: {
      partial: "Pocas horas libres",
      booked: "Completo ese día",
      changeDate: "Cambiar fecha",
      seeOtherBoat: "Ver otro barco",
    },
    multiBoat: {
      title: "Vuestros barcos",
      subtitle: "Para {n} personas necesitamos 2 barcos",
      recommended: "Recomendado",
      combinedCapacity: "{n}p en total",
      noCombinations: "No hay combinaciones disponibles para este grupo.",
      chooseManually: "Elegir barcos manualmente",
    },
    fuel: {
      included: "Combustible incluido",
      notIncluded: "Combustible no incluido",
    },
    restoreBanner: {
      message: "Continuamos donde lo dejaste",
      startOver: "Empezar nuevo",
    },
    exitIntent: {
      title: "Tu reserva sigue ahí",
      description: "¿Te ayudamos a confirmar por WhatsApp?",
      cta: "Hablar por WhatsApp",
      whatsappMessage: "Hola, estaba a punto de reservar un barco en Blanes. ¿Me ayudas a confirmar disponibilidad?",
    },
    slotConflict: {
      title: "Las {time} ya no están libres",
      subtitle: "Te proponemos estas horas cercanas:",
      noAlternatives: "No quedan horas libres ese día. Cambia la fecha o escríbenos por WhatsApp.",
      changeDate: "Cambiar fecha",
      checking: "Comprobando disponibilidad…",
      toastTitle: "Elige una alternativa",
      toastDesc: "Tu horario preferido ya no está disponible.",
    },
    boatReq: {
      captained: "Con patrón, sin título",
      licensed: "Con Licencia de Navegación",
    },
    licenseVerifier: {
      title: "Verifica tu licencia náutica",
      subtitle: "Comprueba en 30 segundos si tu título sirve para alquilar barco con licencia en España.",
      panelEyebrow: "Verifica tu licencia · 30 s",
      compactCta: "Verifica tu título en 30 s",
      panelHelper: "Comprueba si tu título sirve para alquilar en España.",
      discoverCta: "¿Te vale tu licencia? Compruébalo en 1 minuto",
      countryLabel: "País que emitió tu licencia",
      countryPlaceholder: "Selecciona un país",
      countrySearchPlaceholder: "Buscar país...",
      countryNotFound: "No se encontraron países.",
      licenseTypeLabel: "Tipo de licencia",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Licencia náutica de mi país",
        icc_only: "Solo tengo el ICC (International Certificate of Competence)",
        other: "Otra",
      },
      hasIccLabel: "¿Tienes un ICC (International Certificate of Competence)?",
      hasIccYes: "Sí",
      hasIccNo: "No",
      verify: "Verificar",
      skip: "Lo verifico más tarde",
      change: "Cambiar",
      result: {
        valid: "Tu licencia es válida en España",
        probablyValid: "Probablemente válida",
        needsIcc: "Necesitas un ICC",
        notRecognized: "Tu licencia no se reconoce directamente",
        insufficient: "Tu licencia no alcanza el nivel mínimo",
        inlandOnly: "Tu licencia es solo para aguas interiores",
      },
      resultDesc: {
        valid: "Tu título nacional sirve en España con las atribuciones que te dé en tu país de origen.",
        probablyValid: "Trae el ICC original el día del alquiler. Te lo pediremos antes de zarpar.",
        needsIcc: "Tu país emite ICC. Pídelo en tu federación náutica antes de viajar.",
        notRecognized: "Tu licencia nacional no se reconoce directamente en España. Escríbenos por WhatsApp y miramos contigo qué opciones tienes.",
        insufficient: "Tu licencia queda por debajo de la Licencia de Navegación española, el mínimo para nuestra flota con licencia. Considera obtener la LN o un título superior.",
        inlandOnly: "Tu licencia autoriza ríos y lagos, no navegación marítima, así que no sirve para nuestros barcos. Con la Licencia de Navegación (se saca en 1 día, sin examen) podrás llevarlos, o puedes salir con patrón en la excursión privada.",
      },
      pill: {
        valid: "Válida",
        probablyValid: "Probablemente válida",
        needsIcc: "Necesita ICC",
        notRecognized: "No reconocida",
        insufficient: "Insuficiente",
        inlandOnly: "Solo aguas interiores",
        unknown: "Sin verificar",
      },
      equivalentTo: "Equivale a {level} en el sistema español",
      meetsFleet: "Válida para nuestra flota con licencia.",
      insufficientForFleet: "Insuficiente para nuestra flota. Necesitas la Licencia de Navegación (LN) o un título superior.",
      ctaContinue: "Continuar",
      ctaContinueAnyway: "Continuar igualmente",
      ctaSwitchToUnlicensed: "Ver barcos sin licencia",
      ctaWhatsApp: "Contactar por WhatsApp",
      whatsappTemplate: "Hola, tengo licencia náutica de {country} y quiero confirmar si sirve para alquilar.",
      offlineHint: "Sin conexión. WhatsApp se abrirá igualmente y enviará el mensaje cuando vuelvas online.",
      disclaimer: "Información orientativa basada en el Real Decreto 875/2014. La autorización final depende de la Capitanía Marítima.",
      disclaimerLink: "Ver norma",
    },
  },
  validation: {
    required: "Falta este dato",
    invalidEmail: "Revisa el email: falta el @ o el .com",
    invalidPhone: "Solo números, sin espacios ni guiones",
    futureDate: "Selecciona una fecha futura",
    minPeople: "Mínimo 1 persona",
    addName: "Añade tu nombre",
    addPhone: "Añade tu teléfono",
    pickDate: "Elige una fecha",
    pickTime: "Elige una hora",
    pickDuration: "Elige cuánto tiempo",
    pickBoat: "Elige un barco",
    addPeople: "¿Cuántos sois?",
  },
  reviews: {
    googleReviews: "en Google",
    opinions: "opiniones",
    title: "Miles de familias ya lo han vivido",
    subtitle: "Experiencias reales de clientes que repiten cada verano",
    viewAll: "Ver todas las opiniones",
    boatReviewsTitle: "Opiniones de clientes",
    reviewCount: "opiniones",
  },
  destinations: {
    fromBlanes: "Destinos desde Blanes",
    fromBlanesSub:
      "Explora las ubicaciones más espectaculares de la Costa Brava desde nuestro puerto base en Blanes",
    boatTypes: "Tipos de Embarcación",
    boatTypesSub: "Elige el tipo de barco que mejor se adapte a tu experiencia y necesidades",
    viewDetails: "Ver Detalles",
    viewBoats: "Ver Barcos",
    tossaName: "Visita Tossa de Mar",
    tossaDesc:
      "Villa medieval protegida por murallas. La joya histórica más bella de la Costa Brava.",
    tossaDuration: "1h navegando",
    tossaH1: "Vila Vella",
    tossaH2: "Historia medieval",
    tossaH3: "Aguas cristalinas",
    licenseFree: "Barcos Sin Licencia",
    licenseFreeDesc:
      "Embarcaciones hasta 15 CV que no requieren titulación náutica. Perfectos para principiantes y familias.",
    licenseFreeFeat1: "Hasta 15 CV",
    licenseFreeFeat2: "4-5 personas",
    licenseFreeFeat3: "Fácil manejo",
  },
  homepageLocations: {
    sectionTitle: "Alquiler de barcos en la Costa Brava",
    sectionSubtitle: "Navega desde el Puerto de Blanes hacia los mejores destinos de la costa",
    sailTo: "Destinos en barco",
    nearbyTowns: "Pueblos cercanos",
    blanes: "Alquiler barcos Blanes",
    blanesDesc: "Puerto base: todos los barcos salen desde aquí",
    costaBrava: "Alquiler barcos Costa Brava",
    costaBravaDesc: "Explora las mejores calas de la Costa Brava",
    lloret: "Alquiler barcos Lloret de Mar",
    lloretDesc: "25 min navegando: playas y calas escondidas",
    tossa: "Alquiler barcos Tossa de Mar",
    tossaDesc: "30-45 min navegando con licencia: villa medieval amurallada",
    malgrat: "Barcos cerca de Malgrat de Mar",
    malgratDesc: "10 min por carretera hasta el Puerto de Blanes",
    santaSusanna: "Barcos cerca de Santa Susanna",
    santaSusannaDesc: "15 min por carretera hasta el Puerto de Blanes",
    calella: "Barcos cerca de Calella",
    calellaDesc: "20 min por carretera hasta el Puerto de Blanes",
    pineda: "Barcos cerca de Pineda de Mar",
    pinedaDesc: "18 min por carretera: conexión directa por tren",
    palafolls: "Barcos cerca de Palafolls",
    palafollsDesc: "12 min por carretera: ideal desde los campings",
    tordera: "Barcos cerca de Tordera",
    torderaDesc: "15 min por carretera: puerta de la Costa Brava",
    barcelona: "Alquiler barcos cerca de Barcelona",
    barcelonaDesc: "1h por carretera: la Costa Brava más cercana",
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: "¿Necesito licencia para alquilar un barco en Blanes?",
          answer:
            "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar cualquier barco a motor de alquiler hace falta titulación. Basta la Licencia de Navegación, el titulín: se saca en 1 día, sin examen. Si no la tienes, reserva la excursión privada con patrón: él pilota y tú disfrutas.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco en el Puerto de Blanes?",
          answer:
            "Los barcos con Licencia de Navegación van en packs de 2, 4 u 8 horas desde {licBaja2h} € en temporada baja (abril-junio, septiembre-octubre), y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). Incluyen IVA, amarre, limpieza y seguro; el combustible se paga aparte.",
        },
        {
          question: "¿A dónde puedo ir en barco desde Blanes?",
          answer:
            "Desde el Puerto de Blanes puedes visitar Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min) y Tossa de Mar (45 min). Los barcos con licencia tienen mayor autonomía para destinos más lejanos.",
        },
        {
          question: "¿Hay aparcamiento cerca del Puerto de Blanes?",
          answer:
            "Sí. Hay aparcamiento gratuito junto al Puerto de Blanes. También hay restaurantes, tiendas náuticas y gasolinera en la zona portuaria.",
        },
        {
          question: "¿Cuál es la mejor época para alquilar un barco en Blanes?",
          answer:
            "La temporada va de abril a octubre. Junio y septiembre ofrecen los mejores precios y menos afluencia. Agosto es temporada alta con las mejores condiciones de mar pero precios más altos.",
        },
        {
          question: "¿Se puede alquilar un barco en Blanes el mismo día?",
          answer:
            "Sí, aceptamos reservas de último momento si hay disponibilidad. Contacta por WhatsApp al +34 611 500 372 para comprobar disponibilidad el mismo día.",
        },
        {
          question: "¿Es seguro navegar desde Blanes si es mi primera vez?",
          answer:
            "Sí. Con la excursión privada con patrón navegas con un profesional a bordo. Si pilotas tú, lo haces con la Licencia de Navegación y, antes de zarpar, te explicamos el barco, el fondeo y el equipo de seguridad. Todos los barcos llevan chalecos salvavidas y equipo de emergencia.",
        },
        {
          question: "¿Cómo llego al Puerto de Blanes?",
          answer:
            "El Puerto de Blanes está a 60 km de Barcelona (1h en coche por la A-2/C-32/AP-7, salida 9 dirección Blanes), 35 km de Girona (40 min por la AP-7 salida 9) y a 100 km de la frontera francesa. En tren llegas con la línea R1 de Rodalies desde Barcelona-Sants (1h 30 min hasta la estación de Blanes, luego 10 min en autobús L2 o taxi al puerto). El aeropuerto más cercano es Girona-Costa Brava (35 km, 30 min).",
        },
        {
          question: "¿Hay tiendas o restaurantes en el Puerto de Blanes?",
          answer:
            "Sí. La zona portuaria de Blanes tiene varios restaurantes con terraza frente al mar (especialidad en arroces y pescado fresco), un supermercado pequeño para provisiones, tienda náutica, gasolinera, baños públicos y duchas. La playa de Blanes Centro está justo al lado del puerto. Tras la salida en barco puedes comer en el puerto o subir al casco antiguo de Blanes (10 min andando).",
        },
      ],
      hero: {
        title: "Alquiler de Barcos en Blanes",
        // GSC 2026-05-18: subtitle SEO-extractable con keywords long-tail
        // (Puerto de Blanes, sin/con licencia, calas con tiempos)
        subtitle:
          "Alquiler de barcos directo en el Puerto de Blanes. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón: barcos para 6-7 personas y excursión privada para hasta 6. Parking gratuito a 100 m del amarre. Desde aquí navegas a Sa Palomera (5 min), Cala Sant Francesc (8 min), Cala Treumal (15 min), Lloret de Mar (15-25 min) y Tossa de Mar (30-45 min).",
        badgePort: "Puerto de Blanes",
        badgeCapacity: "Hasta 7 personas",
        badgeDuration: "2h-8h duración",
        imageAlt: "Cala de aguas turquesas cerca del Puerto de Blanes, punto de salida de la flota",
      },
      sections: {
        whyBlanesTitle: "¿Por qué elegir Blanes para tu alquiler de barco?",
        strategicLocation: "Ubicación Estratégica",
        strategicLocationDesc:
          "Blanes es la puerta sur de la Costa Brava, con acceso directo a las calas más espectaculares. Desde el Puerto de Blanes puedes navegar hacia el norte hasta Lloret de Mar o hacia el sur explorando la costa hasta Malgrat de Mar.",
        safePorts: "Puerto Seguro y Completo",
        safePortsDesc:
          "El Puerto de Blanes ofrece todas las comodidades: parking, restaurantes, tiendas náuticas, combustible y servicios. Un punto de partida perfecto para tu aventura marítima.",
        accessibleCoves: "Calas Accesibles",
        accessibleCovesDesc:
          "Desde Blanes tienes acceso fácil a Cala Brava, Cala Sant Francesc, las playas de Lloret y muchas calas vírgenes. Distancias cortas, más tiempo para disfrutar.",
        allLevels: "Para Todos los Niveles",
        allLevelsDesc:
          "Tanto si es tu primera vez como si eres un navegante experimentado, Blanes ofrece aguas tranquilas para principiantes y rutas emocionantes para aventureros.",
        destinationsTitle: "Destinos Principales desde Blanes",
        calaBrava: "Cala Brava",
        calaBravaTime: "15 minutos navegando",
        calaBravaDesc: "Cala virgen con aguas cristalinas. Perfecta para snorkel y relax.",
        lloretDeMar: "Lloret de Mar",
        lloretTime: "25 minutos navegando",
        lloretDesc: "Playas animadas con chiringuitos y actividades acuáticas.",
        calaSantFrancesc: "Cala Sant Francesc",
        calaSantFrancescTime: "10 minutos navegando",
        calaSantFrancescDesc: "Cala protegida ideal para familias con niños pequeños.",
        servicesTitle: "Servicios en Puerto de Blanes",
        portAmenities: "Comodidades del Puerto",
        freeParking: "Parking gratuito disponible",
        fuelStation: "Estación de combustible marina",
        restaurants: "Restaurantes y cafeterías",
        nauticalShops: "Tiendas náuticas",
        howToGet: "Cómo Llegar",
        fromBarcelona: "Desde Barcelona: AP-7 dirección Girona, salida Blanes (60 min)",
        fromGirona: "Desde Girona: N-II dirección Blanes (45 min)",
        fromFrance: "Desde Francia: AP-7 dirección Barcelona, salida Blanes",
        publicTransport: "Transporte público: Tren RENFE línea R1 hasta Blanes",
        ctaTitle: "¿Listo para explorar desde Blanes?",
        ctaDescription: "Reserva tu barco y descubre las calas más hermosas de la Costa Brava",
        ctaButton: "Reservar desde Blanes",
        mapTitle: "Ubicación - Puerto de Blanes",
        // Section A: Fleet
        fleetTitle: "Nuestra Flota en el Puerto de Blanes",
        fleetIntro:
          "Nuestra flota está amarrada en el Puerto de Blanes, lista para navegar de abril a octubre. Desde el 1 de octubre de 2026 se alquila con titulación: 3 barcos con licencia (Mingolla Brava 19, Trimarchi 57S y Pacific Craft 625, para 6-7 personas) que pilotas con la Licencia de Navegación, y una Excursión Privada con patrón para quien prefiere navegar sin llevar el timón. Todas las embarcaciones se revisan a diario y cuentan con seguro de responsabilidad civil.",
        fleetNoLicense: "Sin licencia",
        fleetLicense: "Con licencia",
        fleetFrom: "Desde",
        fleetViewDetails: "Ver detalles",
        // Section B: Complete Guide
        guideTitle: "Guía Completa: Alquilar un Barco en Blanes",
        guideRequirementsTitle: "Requisitos para alquilar un barco",
        guideRequirementsText:
          "Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar un barco a motor de alquiler necesitas titulación náutica. Basta la Licencia de Navegación (el titulín: se saca en 1 día, sin examen); también valen PNB, PER o equivalentes europeos. Además tienes que ser mayor de 18 años y presentar DNI o pasaporte. Antes de zarpar te explicamos el barco, el fondeo y el equipo de seguridad. Si no tienes titulación, la excursión privada con patrón no la requiere.",
        guideSeasonTitle: "Temporada y horarios",
        guideSeasonText:
          "La temporada de navegación en Blanes va de abril a octubre. Ofrecemos tres franjas horarias: mañana (de 9:00 a 13:00), tarde (de 14:00 a 18:00) y día completo (de 9:00 a 18:00). Los meses de junio y septiembre son ideales para navegar: temperaturas agradables, mar en calma y menos afluencia. Julio y agosto son temporada alta con las mejores condiciones para el baño pero mayor demanda, por lo que recomendamos reservar con antelación.",
        guideIncludedTitle: "Qué incluye el alquiler",
        guideIncludedText:
          "El alquiler incluye IVA, amarre, limpieza, seguro de responsabilidad civil, equipo de seguridad homologado (chalecos salvavidas, extintor, bengalas) y escalera de baño. El combustible no está incluido en ningún barco: se paga aparte según el consumo real.",
        guideBookingTitle: "Cómo reservar",
        guideBookingText:
          "Puedes reservar tu barco de tres formas: a través de nuestra web (te confirmamos por WhatsApp en menos de 2 horas), por WhatsApp al +34 611 500 372 donde te atendemos en español, inglés y catalán, o directamente en el Puerto de Blanes si hay disponibilidad el mismo día. Aceptamos reservas de último momento siempre que haya embarcaciones libres.",
        // Section C: Pricing
        pricingTitle: "Precios del Alquiler de Barcos en Blanes 2026",
        pricingIntro:
          "Nuestras tarifas varían según la temporada y la duración del alquiler. Todos los precios incluyen IVA, amarre y limpieza.",
        pricingSeasons:
          "Temporada baja: abril-junio y septiembre-octubre. Temporada media: julio. Temporada alta: agosto. Los fines de semana se aplica un suplemento del 15% sobre el precio base.",
        pricingBoatCol: "Barco",
        pricingCapacityCol: "Capacidad",
        pricingLowCol: "Temp. Baja (2h)",
        pricingHighCol: "Temp. Alta (2h)",
        pricingFuelNote:
          "* El combustible no está incluido en ningún barco y se paga aparte.",
        pricingFullDetails: "Ver todas las tarifas y duraciones",
        // Section D: Experiences
        experiencesTitle: "Experiencias Populares desde Blanes",
        expSnorkelTitle: "Snorkel en Cala Brava",
        expSnorkelDesc:
          "Navega 15 minutos hasta Cala Brava y descubre sus fondos marinos de roca y posidonia. Aguas cristalinas con visibilidad de hasta 15 metros, ideales para ver peces de roca, estrellas de mar y pulpos. Alquila un equipo de snorkel por solo 7,50 €.",
        expSunsetTitle: "Paseo al atardecer",
        expSunsetDesc:
          "Reserva la última franja de la tarde y disfruta del atardecer sobre el mar desde tu barco. La luz dorada bañando los acantilados de la Costa Brava es un espectáculo que no olvidarás. Ideal para parejas y ocasiones especiales.",
        expTossaTitle: "Excursión a Tossa de Mar",
        expTossaDesc:
          "Con el titulín o con patrón, navega 30-45 min hacia el norte hasta la Vila Vella de Tossa de Mar, pasando por calas escondidas y acantilados espectaculares. Fondea frente a las murallas medievales y báñate en aguas turquesa.",
        expFishingTitle: "Pesca deportiva",
        expFishingDesc:
          "Las aguas frente a Blanes son ricas en doradas, lubinas y sargos. Sal temprano con tu barco, fondea sobre los fondos rocosos entre Blanes y Lloret, y disfruta de una jornada de pesca en la Costa Brava.",
        // Nearby towns block
        nearbyTownsTitle: "Pueblos cercanos al Puerto de Blanes",
        nearbyTownsIntro:
          "Turistas alojados en la costa del Maresme pueden llegar fácilmente al Puerto de Blanes:",
        nearbyTownsMalgratTime: "10 min",
        nearbyTownsSantaSusannaTime: "15 min",
        nearbyTownsCalellaTime: "20 min por carretera",
        nearbyTownsConjunction: "y",
        nearbyTownsTransport: "También accesible en tren RENFE línea R1.",
        // Cross-links (related services)
        crossLinksTitle: "Explora nuestros servicios desde Blanes",
        crossLinkCostaBrava: "Explorar toda la Costa Brava en barco",
        crossLinkLicenseFree: "Sin licencia: qué cambia desde el 1 de octubre",
        crossLinkLicensed: "Barcos con licencia en Blanes",
        crossLinkPricing: "Precios y tarifas por temporada",
        crossLinkLloret: "Excursión en barco a Lloret de Mar",
        crossLinkTossa: "Navega hasta Tossa de Mar",
        // Map iframe (accessible title attribute)
        mapIframeTitle: "Mapa de ubicación - Puerto de Blanes",
      },
      schema: {
        name: "Alquiler de Barcos en Blanes, Costa Brava",
        description:
          "Alquiler de barcos en Blanes con Licencia de Navegación o con patrón. Puerto de Blanes, Costa Brava. Embarcaciones para hasta 7 personas.",
      },
    },
    lloret: {
      faqItems: [
        {
          question: "¿Necesito licencia o experiencia para llegar a Lloret en barco?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Con el titulín pilotas tú hasta la playa de Lloret en unos 15-25 minutos; con la excursión privada con patrón no necesitas titulación ni experiencia.",
        },
        {
          question: "¿Hasta dónde puedo llegar en barco desde Blanes hacia Lloret?",
          answer:
            "Con la Licencia de Navegación llegas a toda la costa de Lloret: las 7 calas entre Blanes y Playa de Fenals, la playa de Lloret centro, Cala Banys y Cala Canyelles, y puedes seguir hasta Tossa de Mar. Hasta el 30 de septiembre de 2026 los barcos sin licencia tenían que quedarse en Fenals; esa modalidad ya no existe.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco para ir a Lloret?",
          answer:
            "Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € (temporada baja), y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Puedo llegar a Tossa de Mar pasando por Lloret?",
          answer:
            "Sí. Tossa está unas 4-5 millas al norte de Fenals. Desde Blanes llegas en 30-45 minutos con un barco con Licencia de Navegación (LN) o, si no tienes titulación, con la Excursión Privada con Capitán.",
        },
        {
          question: "¿Qué pasa si el mar está malo?",
          answer:
            "Si hay aviso costero de AEMET o la previsión marca más de 20 nudos, no salimos y eliges entre nueva fecha sin coste, un bono válido 12 meses o la devolución íntegra del dinero. El tramo Blanes–Fenals está protegido de la Tramuntana por la propia costa, así que es de los más seguros para principiantes incluso con viento del norte.",
        },
        {
          question: "¿Cómo llego de Lloret de Mar al Puerto de Blanes?",
          answer:
            "En coche son 10 minutos por la GI-682 (hay parking gratuito a 100 m del puerto). En bus, la línea Lloret-Blanes tarda unos 20 minutos. En taxi, el trayecto cuesta unos 15-18 €. No hay base de alquiler dentro de Lloret: todas las salidas son desde el Puerto de Blanes.",
        },
        {
          question: "¿Qué calas veré en la ruta en barco hacia Lloret?",
          answer:
            "Saliendo del Puerto de Blanes pasarás por Cala Sant Francesc, Sa Forcanera, la playa de Santa Cristina, Cala Treumal y Cala Sa Boadella antes de llegar a Playa de Fenals. Son las calas más fotografiadas de la Costa Brava sur y, pasado Fenals, la ruta sigue hasta la playa de Lloret centro.",
        },
      ],
      hero: {
        title: "Alquiler de Barcos en Lloret de Mar: Ruta desde Blanes con Titulín o Patrón",
        subtitle:
          "Desde el puerto de Blanes hasta la playa de Lloret, con siete calas vírgenes de la Costa Brava por el camino. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
        badgeFrom: "Desde el puerto de Blanes (3 millas)",
        badgeTime: "15-25 min de navegación",
        badgeCapacity: "Hasta 7 personas por barco",
      },
      sections: {
        whyLloretTitle: "¿Por qué visitar Lloret de Mar en barco?",
        uniquePerspective: "Perspectiva Única",
        uniquePerspectiveDesc:
          'Ver Lloret de Mar desde el mar te ofrece una perspectiva completamente diferente. Contempla sus icónicos acantilados, calas escondidas y la famosa escultura de "La Mujer Marinera" desde el agua.',
        spectacularBeaches: "Playas Espectaculares",
        spectacularBeachesDesc:
          "Lloret cuenta con algunas de las mejores playas de la Costa Brava: Playa de Lloret, Cala Boadella, Santa Cristina y Cala Treumal. Cada una con su encanto especial.",
        vibrantAtmosphere: "Ambiente Vibrante",
        vibrantAtmosphereDesc:
          "Lloret de Mar es famoso por su ambiente animado, chiringuitos en la playa, restaurantes con vistas al mar y una amplia oferta de entretenimiento. Perfecto para diferentes tipos de visitantes.",
        easyAccess: "Fácil Acceso en Barco",
        easyAccessDesc:
          "Solo 25 minutos navegando desde Blanes hasta Lloret. Puedes fondear cerca de las playas principales o explorar las calas más apartadas antes de llegar al centro.",
        beachesTitle: "Principales Playas y Calas de Lloret de Mar",
        playaLloret: "Playa de Lloret",
        playaLloretSub: "Playa principal - 1,5 km",
        playaLloretDesc:
          "La playa principal de Lloret con todos los servicios, restaurantes y ambiente animado.",
        calaBoadella: "Cala Boadella",
        calaBoadellaSub: "Cala naturista",
        calaBoadellaDesc:
          "Cala tranquila y naturista al sur de Lloret, ideal para quienes buscan tranquilidad.",
        santaCristina: "Santa Cristina",
        santaCristinaSub: "Playa familiar",
        santaCristinaDesc:
          "Hermosa playa familiar con ermitas y excelentes vistas. Menos masificada que la principal.",
        whatToDoTitle: "Qué Hacer en Lloret de Mar",
        entertainment: "Entretenimiento y Ocio",
        nightlife: "Discotecas y vida nocturna",
        restaurantsSea: "Restaurantes frente al mar",
        waterSports: "Deportes acuáticos",
        santaClotildeMirador: "Mirador de Santa Clotilde",
        pointsOfInterest: "Puntos de Interés",
        mujerMarinera: 'Escultura "La Mujer Marinera"',
        castilloSantJoan: "Castillo de Sant Joan",
        jardinesSantaClotilde: "Jardines de Santa Clotilde",
        sportsMarina: "Puerto deportivo",
        navigationTipsTitle: "Consejos de Navegación a Lloret",
        recommendedRoute: "Ruta Recomendada",
        recommendedRouteDesc:
          "Desde Puerto de Blanes, dirígete hacia el norte siguiendo la costa. Pasarás por Cala Sant Francesc y S'Abanell antes de llegar a Lloret. Mantente siempre a la vista de la costa.",
        bestTimes: "Mejores Horarios",
        bestTimesDesc:
          "Por la mañana (9:00-12:00) para evitar multitudes. Por la tarde (16:00-19:00) para disfrutar del ambiente más animado. Evita los fines de semana en temporada alta si buscas tranquilidad.",
        whereToAnchor: "Dónde Fondear",
        whereToAnchorDesc:
          "Playa de Lloret: zona habilitada para embarcaciones recreativas (señalizada). Cala Boadella: fondeo libre pero respetando a los bañistas. Santa Cristina: fondeo en la zona sur de la playa.",
        safety: "Seguridad",
        safetyDesc:
          "Lloret puede tener más tráfico marítimo. Mantén distancia de seguridad con otras embarcaciones. Respeta las zonas de baño y las boyas de señalización.",
        ctaTitle: "¿Listo para tu Excursión a Lloret de Mar?",
        ctaDescription:
          "Reserva tu barco desde Puerto de Blanes y descubre las mejores playas de Lloret de Mar con total libertad y comodidad.",
        ctaButton: "Reservar Excursión a Lloret",
        crossLinkingText:
          'También ofrecemos servicio para turistas alojados en <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> y <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Desde estos pueblos de la costa del Maresme se llega al Puerto de Blanes en 10-20 minutos por carretera.',
        relatedTitle: "Servicios y destinos relacionados",
        relatedLicenseFree: "Sin licencia: qué cambia desde el 1 de octubre",
        relatedPricing: "Ver precios por temporada",
        relatedTossa: "Continúa la ruta hasta Tossa de Mar",
        relatedCostaBrava: "Alquiler de barcos en la Costa Brava",
      },
    },
    tossa: {
      faqItems: [
        {
          question: "¿Puedo llegar a Tossa de Mar en barco desde Blanes?",
          answer:
            "Sí. Con la Licencia de Navegación (LN), el titulín de 1 día sin examen, pilotas tú uno de nuestros barcos con licencia hasta Tossa en 30-45 minutos. Si no tienes titulación, contrata la Excursión Privada con Capitán. Desde el 1 de octubre de 2026 ya no se alquilan barcos sin licencia.",
        },
        {
          question: "¿Cuánto se tarda en barco de Blanes a Tossa?",
          answer:
            "Entre 30 y 45 minutos desde el Puerto de Blanes. 7 millas de costa espectacular con acantilados y calas vírgenes.",
        },
        {
          question: "¿Cuánto cuesta la Excursión Privada con Capitán a Tossa?",
          answer:
            "Pacific Craft 625 con patrón profesional, 4 h máximo, hasta 6 personas (más el patrón). Desde {excursionBaja4h} € temporada baja (abril-junio, septiembre-cierre). Incluye IVA, patrón, amarre, limpieza y seguro. Combustible aparte.",
        },
        {
          question: "¿Cuánto cuesta alquilar a Tossa con Licencia de Navegación (LN)?",
          answer:
            "Packs cerrados 2 h / 4 h / 8 h, sin patrón. Desde {licBaja2h} € (2 h temporada baja) con los barcos con licencia. 3 tiers estacionales. Fianza 500 €. IVA, amarre, limpieza y seguro incluidos; combustible aparte.",
        },
        {
          question: "¿Puedo desembarcar en Tossa pueblo desde el barco?",
          answer:
            "No hay amarre turístico público en Tossa. Se puede fondear en calas cercanas como Cala Llevadó, Mar d'en Roig o Cala Pola.",
        },
        {
          question: "¿Merece la pena ir a Tossa en barco si no tengo licencia?",
          answer:
            "Sí, mediante la Excursión Privada con Capitán (Pacific Craft 625, 4 h, desde {excursionBaja4h} €). Única opción sin necesidad de licencia.",
        },
      ],
      hero: {
        title: "Alquiler de Barcos en Tossa de Mar: con Licencia de Navegación o Excursión con Capitán",
        subtitle:
          "Navega frente a la Vila Vella, el único castillo medieval sobre el mar del Mediterráneo occidental. Desde el puerto de Blanes, 30-45 minutos con Licencia de Navegación (LN) o Excursión Privada con Capitán.",
        badgeFrom: "Desde el puerto de Blanes (7 millas)",
        badgeTime: "30–45 min con licencia",
        badgeCapacity: "Vila Vella medieval desde el mar",
      },
      sections: {
        whyTossaTitle: "¿Por qué visitar Tossa de Mar en barco?",
        jewelCostaBrava: "La Joya de la Costa Brava",
        jewelCostaBravaDesc:
          "Tossa de Mar es considerado uno de los pueblos más bonitos de España. Su famosa Vila Vella (ciudad vieja) fortificada del siglo XII es única en toda la Costa Brava y ofrece unas vistas espectaculares desde el mar.",
        historicHeritage: "Patrimonio Histórico",
        historicHeritageDesc:
          "Las murallas medievales que rodean la Vila Vella son Monumento Histórico-Artístico Nacional. Desde el mar tendrás la mejor perspectiva de esta fortaleza del siglo XIII que protegía la costa de piratas y invasores.",
        paradisiacalCoves: "Calas Paradisíacas",
        paradisiacalCovesDesc:
          "Tossa cuenta con algunas de las calas más vírgenes y cristalinas de la Costa Brava: Cala Pola, Cala Bona, Cala d'es Codolar. Muchas solo accesibles desde el mar, perfectas para fondear y disfrutar en privado.",
        panoramicNavigation: "Navegación Panorámica",
        panoramicNavigationDesc:
          "30-45 min navegando por la costa te permitirá ver acantilados, calas secretas, y la silueta de Tossa creciendo en el horizonte hasta revelar toda su majestuosidad. Una experiencia inolvidable.",
        attractionsTitle: "Principales Atractivos de Tossa de Mar",
        vilaVella: "Vila Vella",
        vilaVellaSub: "Siglo XII - Patrimonio Nacional",
        vilaVellaDesc:
          "Ciudad medieval fortificada con murallas, torres y calles empedradas. Vista espectacular desde el mar.",
        playaGrande: "Playa Grande",
        playaGrandeSub: "Playa principal",
        playaGrandeDesc:
          "Amplia playa de arena dorada protegida por las murallas medievales. Perfecta para fondear cerca.",
        virginCoves: "Calas Vírgenes",
        virginCovesSub: "Solo accesibles por mar",
        virginCovesDesc:
          "Cala Pola, Cala Bona, Es Codolar. Aguas cristalinas y tranquilidad absoluta.",
        whatToDoTitle: "Qué Hacer en Tossa de Mar",
        cultureHistory: "Cultura e Historia",
        exploreVilaVella: "Recorrer la Vila Vella medieval",
        climbWalls: "Subir a las murallas y torres",
        municipalMuseum: "Museo Municipal",
        tossaLighthouse: "Faro de Tossa",
        natureRelax: "Naturaleza y Relax",
        diveCrystalWaters: "Bucear en aguas cristalinas",
        anchorSecretCoves: "Fondear en calas secretas",
        coastalPaths: "Caminos de ronda costeros",
        sunsetFromSea: "Atardeceres desde el mar",
        navigationTipsTitle: "Consejos de Navegación a Tossa",
        recommendedRoute: "Ruta Recomendada",
        recommendedRouteDesc:
          "Desde Puerto de Blanes, navega hacia el norte pasando por Lloret de Mar. Continúa bordeando la costa hasta avistar las torres medievales de Tossa. La silueta de la Vila Vella es inconfundible desde lejos.",
        bestSeason: "Mejor Época",
        bestSeasonDesc:
          "Mayo a octubre. Los meses de junio y septiembre ofrecen el mejor equilibrio: buen tiempo, mar en calma y menos aglomeraciones. Evita agosto si buscas tranquilidad.",
        anchoringZones: "Zonas de Fondeo",
        anchoringZonesDesc:
          "Playa Grande: zona habilitada para embarcaciones recreativas. Cala Pola: fondeo libre en aguas cristalinas. Es Codolar: cala virgen ideal para pasar el día. Mantén distancia de las zonas de baño señalizadas.",
        safeNavigation: "Navegación Segura",
        safeNavigationDesc:
          "Llegar a Tossa requiere planificación. Consulta el tiempo, lleva suficiente combustible y agua. Respeta las velocidades en zonas costeras y mantén la costa siempre a la vista.",
        ctaTitle: "¿Listo para Descubrir Tossa de Mar?",
        ctaDescription:
          "Reserva tu barco desde Puerto de Blanes y vive la experiencia única de llegar por mar al pueblo medieval más bonito de la Costa Brava.",
        ctaButton: "Reservar Excursión a Tossa",
        warningTitle: "Dos formas de llegar a Tossa desde Blanes",
        warningBody:
          "Desde el 1 de octubre de 2026 ya no se alquilan barcos sin licencia. Para llegar a Tossa desde Blanes tienes dos opciones: (1) auto-alquiler con Licencia de Navegación (packs cerrados 2 h / 4 h / 8 h desde {licBaja2h} € con Mingolla Brava 19, Trimarchi 57S o Pacific Craft 625, IVA, amarre, limpieza y seguro incluidos; combustible y fianza 500 € aparte), o (2) la <a href=\"/es/barco/excursion-privada\" class=\"underline font-medium text-foreground hover:text-primary\">Excursión Privada con Capitán</a> (Pacific Craft 625 + patrón, 4 h máximo, hasta 6 pax, desde {excursionBaja4h} € con IVA, patrón, amarre, limpieza y seguro incluidos; combustible aparte). Si todavía no tienes el título, la Licencia de Navegación se saca en 1 día, sin examen.",
        crossLinkingText:
          'También ofrecemos servicio para turistas alojados en <a href="{malgratPath}" class="text-primary hover:underline font-medium">Malgrat de Mar</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Santa Susanna</a> y <a href="{calellaPath}" class="text-primary hover:underline font-medium">Calella</a>. Desde estos pueblos de la costa del Maresme se llega al Puerto de Blanes en 10-20 minutos por carretera.',
        relatedTitle: "Servicios y destinos relacionados",
        relatedCostaBrava: "Más destinos en la Costa Brava",
        relatedLicensed: "Barcos con licencia para llegar a Tossa",
        relatedPricing: "Consulta precios y temporadas",
        relatedLloret: "Ruta intermedia: Lloret de Mar en barco",
        relatedBlanes: "Puerto de salida: Blanes",
      },
    },
    malgrat: {
      hero: {
        title: "Alquiler de Barcos cerca de Malgrat de Mar",
        subtitle:
          "¿Alojado en Malgrat de Mar? El Puerto de Blanes está a solo 10 minutos por carretera. Alquila un barco y descubre las calas más bonitas de la Costa Brava.",
        badgeDistance: "8 km de Blanes",
        badgeTime: "10 min por carretera",
        badgeBeach: "Playa familiar",
        imageAlt: "Cala de la Costa Brava con acantilados y pinos, a 25 minutos en barco del Puerto de Blanes",
      },
      sections: {
        whyRentTitle: "¿Por qué alquilar un barco desde Blanes?",
        closestPort: "El Puerto Más Cercano",
        closestPortDesc:
          "Blanes es el puerto náutico más cercano a Malgrat de Mar, a solo 10 minutos por la N-II. Barcos con licencia y excursión con patrón, listos para zarpar con todas las comodidades.",
        varietyBoats: "Con Titulín o con Patrón",
        varietyBoatsDesc:
          "Barcos con licencia para 6-7 personas que pilotas con la Licencia de Navegación (se saca en 1 día, sin examen), o excursión privada con patrón para hasta 6 personas.",
        fuelIncluded: "Precios Claros",
        fuelIncludedDesc:
          "Packs cerrados de 2, 4 u 8 horas con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte según el consumo real.",
        noExperience: "¿Sin Titulación? Sal con Patrón",
        noExperienceDesc:
          "Si nunca has navegado, la excursión privada con patrón es tu opción: tú disfrutas de las calas y él pilota. Y si quieres llevar el timón, el titulín se saca en 1 día, sin examen.",
        townAttractionsTitle: "Qué Ver en Malgrat de Mar",
        attraction1: "Playa de Malgrat",
        attraction1Desc:
          "Amplia playa de arena dorada con todos los servicios. Ideal para familias con chiringuitos y zonas deportivas.",
        attraction2: "Parc Francesc Macià",
        attraction2Desc:
          "Gran parque urbano con jardines, áreas de juego y espacios verdes. Perfecto para pasear por las tardes.",
        attraction3: "Paseo Marítimo",
        attraction3Desc:
          "Paseo junto al mar con restaurantes, heladerías y vistas al Mediterráneo. Ambiente relajado y familiar.",
        howToGetTitle: "Cómo Llegar al Puerto de Blanes",
        byCar: "En Coche",
        byCarDesc:
          'Desde Malgrat de Mar, toma la N-II dirección Blanes. 8 km, unos 10 minutos. Sigue las indicaciones hacia "Port de Blanes".',
        byTaxi: "En Taxi",
        byTaxiDesc:
          "Un taxi desde Malgrat de Mar al Puerto de Blanes cuesta aproximadamente 12-15 € y tarda unos 10 minutos.",
        byPublicTransport: "En Transporte Público",
        byPublicTransportDesc:
          "Tren RENFE línea R1 desde Malgrat de Mar a Blanes (5 minutos, cada 30 min). Desde la estación de Blanes, 15 min andando al puerto.",
        parkingAtBlanes: "Parking en Blanes",
        parkingAtBlanesDesc:
          "Parking gratuito disponible cerca del Puerto de Blanes. En verano recomendamos llegar temprano para asegurar plaza.",
        boatDestinationsTitle: "Qué Explorar en Barco desde Blanes",
        boatDestinationsDesc:
          "Desde el Puerto de Blanes puedes navegar hacia el norte hasta Lloret de Mar (25 min) y Tossa de Mar (30-45 min), descubriendo calas vírgenes como Cala Sant Francesc y Cala Brava por el camino.",
        ctaTitle: "¿Desde Malgrat de Mar? Tu Barco Te Espera en Blanes",
        ctaDescription:
          "A solo 10 minutos por carretera. Reserva tu barco y descubre la Costa Brava desde el mar.",
        ctaButton: "Reservar Barco desde Blanes",
      },
      faqItems: [
        {
          question: "¿A cuánta distancia está Malgrat de Mar del Puerto de Blanes?",
          answer:
            "Malgrat de Mar está a solo 8 km del Puerto de Blanes, unos 10 minutos por carretera por la N-II. También puedes llegar en tren RENFE línea R1 en solo 5 minutos.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Necesito licencia de navegación?",
          answer:
            "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar cualquier barco a motor de alquiler hace falta titulación. Basta la Licencia de Navegación, el titulín: se saca en 1 día, sin examen. Si no la tienes, reserva la excursión privada con patrón: él pilota y tú disfrutas.",
        },
        {
          question: "¿Hay parking en el Puerto de Blanes?",
          answer:
            "Sí, hay parking gratuito disponible cerca del Puerto de Blanes. En temporada alta recomendamos llegar temprano para asegurar plaza, o considerar tren/taxi.",
        },
        {
          question: "¿Puedo alquilar el barco directamente desde Malgrat de Mar?",
          answer:
            "No. Malgrat de Mar no tiene puerto deportivo ni punto de alquiler de barcos a motor. El puerto náutico más cercano a Malgrat es el Puerto de Blanes (8 km, 10 min por carretera o 5 min en tren R1). Todas nuestras embarcaciones salen y regresan al Puerto de Blanes.",
        },
        {
          question:
            "¿Qué calas se pueden alcanzar en barco desde Blanes si estoy alojado en Malgrat?",
          answer:
            "Desde Blanes, en unos 25 minutos de navegación costera pasas por 7 calas: Sa Forcanera, Cala Sant Francesc, Cala de s'Agulla, Cala Treumal, Playa de Santa Cristina, Cala Sa Boadella y Playa de Fenals (sur de Lloret). Con un barco con Licencia de Navegación (LN) o con la excursión privada con patrón puedes seguir hasta Lloret centro y Tossa de Mar (30-45 min).",
        },
        {
          question: "¿Hay servicio de transfer desde hoteles de Malgrat al Puerto de Blanes?",
          answer:
            "No ofrecemos transfer directo, pero el trayecto es muy corto: 5 minutos en tren R1 (Malgrat → Blanes) o 10 minutos por carretera/taxi (coste aproximado 12-15 €). La estación de Blanes está a 10 minutos andando del puerto. También hay bus local L23.",
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: "¿A cuánta distancia está Santa Susanna del Puerto de Blanes?",
          answer:
            "Santa Susanna está a 12 km del Puerto de Blanes, unos 15 minutos por carretera por la N-II. También puedes llegar en tren RENFE línea R1 en solo 10 minutos.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes si estoy en Santa Susanna?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Necesito licencia de navegación para alquilar un barco?",
          answer:
            "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar cualquier barco a motor de alquiler hace falta titulación. Basta la Licencia de Navegación, el titulín: se saca en 1 día, sin examen. Si no la tienes, reserva la excursión privada con patrón: él pilota y tú disfrutas.",
        },
        {
          question: "¿Es fácil llegar en transporte público desde Santa Susanna?",
          answer:
            "Sí, la línea R1 de RENFE conecta Santa Susanna con Blanes en solo 10 minutos. Los trenes salen cada 30 minutos en temporada alta. La estación de Blanes está a 10 minutos andando del puerto.",
        },
        {
          question: "¿Hay alquiler de barcos en la propia Santa Susanna?",
          answer:
            "No. Santa Susanna tiene playa amplia pero no dispone de puerto deportivo ni servicio de alquiler de barcos a motor. El puerto náutico más cercano es el Puerto de Blanes (12 km, 15 min por carretera o 10 min en tren R1). Es el punto de alquiler más práctico si te alojas en Santa Susanna.",
        },
        {
          question: "¿Cuál es la mejor excursión en barco si me alojo en Santa Susanna?",
          answer:
            "Desde Blanes recomendamos: (a) Excursión privada con patrón 4h hasta Tossa y Cala Bona (desde {excursionBaja4h} €, ideal si no tienes titulación ni experiencia náutica); (b) Barco con Licencia de Navegación (LN) 4h para fondear en 2-3 calas entre Blanes y Lloret o subir hasta Tossa (desde 255 € / 4h). Si nadie del grupo tiene titulación, el titulín se saca en 1 día, sin examen.",
        },
        {
          question: "¿Puedo hacer una excursión en barco al atardecer desde Santa Susanna?",
          answer:
            "Sí, es muy popular. Desde Blanes puedes salir al atardecer (18:30-21:00 según mes) con un barco con Licencia de Navegación en pack de 2 horas, desde {licBaja2h} €, o con la excursión privada con patrón. Navegarás por las 7 calas con luz dorada. Desde Santa Susanna llegas en 15 min por carretera o 10 min en tren. Reserva con antelación en verano.",
        },
        {
          question: "¿Puedo hacer un paseo en barco desde Santa Susanna sin pilotar yo?",
          answer:
            "Sí. Reserva la excursión privada con patrón: un paseo en barco desde el Puerto de Blanes de 2 a 4 horas para hasta 6 personas, con paradas para nadar y hacer snorkel. No necesitas ninguna titulación. Ideal si viajas en familia y prefieres solo disfrutar.",
        },
      ],
      hero: {
        title: "Alquiler de Barcos cerca de Santa Susanna",
        subtitle:
          "¿Vacaciones en Santa Susanna? El Puerto de Blanes está a solo 15 minutos por carretera. Alquila un barco con el titulín o sal con patrón y explora la Costa Brava.",
        badgeDistance: "12 km de Blanes",
        badgeTime: "15 min por carretera",
        badgeBeach: "Zona resort",
        imageAlt: "Costa de acantilados y aguas turquesas de la Costa Brava, accesible en barco desde Blanes",
      },
      sections: {
        whyRentTitle: "¿Por qué alquilar un barco desde Blanes?",
        closestPort: "Puerto Cercano y Accesible",
        closestPortDesc:
          "El Puerto de Blanes es el punto de alquiler náutico más cercano a Santa Susanna. A solo 15 minutos por carretera, con barcos con licencia y excursión con patrón listos para tu aventura.",
        varietyBoats: "Barcos Para Todos",
        varietyBoatsDesc:
          "Con la Licencia de Navegación pilotas barcos para 6-7 personas; sin titulación, sales con patrón en la excursión privada (hasta 6 personas).",
        fuelIncluded: "Sin Costes Ocultos",
        fuelIncludedDesc:
          "IVA, amarre, limpieza, seguro, chalecos salvavidas y equipo de seguridad incluidos. El combustible se paga aparte según el consumo.",
        noExperience: "¿Primera Vez? Sin Problema",
        noExperienceDesc:
          "Si nunca has navegado, la excursión privada con patrón es tu opción: tú disfrutas de las calas y él pilota. Y si quieres llevar el timón, el titulín se saca en 1 día, sin examen.",
        townAttractionsTitle: "Qué Ver en Santa Susanna",
        attraction1: "Playa de Santa Susanna",
        attraction1Desc:
          "Playa de arena fina y aguas tranquilas, perfecta para familias. Bandera azul y todos los servicios.",
        attraction2: "Castell de Can Rates",
        attraction2Desc:
          "Torre de defensa medieval del siglo XVI. Centro cultural con exposiciones y vistas panorámicas al pueblo.",
        attraction3: "Zona Resort y Spa",
        attraction3Desc:
          "Santa Susanna es famosa por sus hoteles con spa y termas. Combina un día de barco con una tarde de relax.",
        howToGetTitle: "Cómo Llegar al Puerto de Blanes",
        byCar: "En Coche",
        byCarDesc:
          'Desde Santa Susanna, toma la N-II o C-32 dirección Blanes. 12 km, unos 15 minutos. Indicaciones hacia "Port de Blanes".',
        byTaxi: "En Taxi",
        byTaxiDesc:
          "Taxi desde Santa Susanna al Puerto de Blanes: aproximadamente 18-22 €, unos 15 minutos de trayecto.",
        byPublicTransport: "En Transporte Público",
        byPublicTransportDesc:
          "Tren RENFE línea R1 desde Santa Susanna a Blanes (10 minutos, cada 30 min). Desde la estación, 15 min andando al puerto.",
        parkingAtBlanes: "Parking en Blanes",
        parkingAtBlanesDesc:
          "Parking gratuito disponible junto al Puerto de Blanes. En temporada alta, recomendamos llegar antes de las 10:00.",
        boatDestinationsTitle: "Destinos en Barco desde Blanes",
        boatDestinationsDesc:
          "Explora la costa norte hacia Lloret de Mar (25 min) y Tossa de Mar (30-45 min). Descubre calas como Cala Sant Francesc, Cala Brava y las playas vírgenes entre Blanes y Lloret.",
        ctaTitle: "¿Desde Santa Susanna? A 15 Minutos de Tu Aventura",
        ctaDescription:
          "El Puerto de Blanes te espera. Reserva con el titulín o con patrón y descubre la Costa Brava desde el mar.",
        ctaButton: "Reservar Barco desde Blanes",
      },
    },
    calella: {
      faqItems: [
        {
          question: "¿A cuánta distancia está Calella del Puerto de Blanes?",
          answer:
            "Calella está a 17 km del Puerto de Blanes, unos 20 minutos por carretera por la N-II. También puedes llegar en tren RENFE línea R1 en solo 15 minutos.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes si estoy en Calella?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Necesito experiencia previa para alquilar un barco?",
          answer:
            "No hace falta experiencia previa. Con la excursión privada con patrón no pilotas tú. Si quieres llevar el timón necesitas la Licencia de Navegación (se saca en 1 día, sin examen) y, antes de zarpar, te explicamos el barco, el fondeo y las normas de seguridad.",
        },
        {
          question: "¿Puedo ir y volver desde Calella en transporte público?",
          answer:
            "Sí, la línea R1 de RENFE conecta Calella con Blanes en 15 minutos. Los trenes salen cada 30 minutos en temporada. La estación de Blanes está a unos 10 minutos andando del puerto.",
        },
        {
          question: "¿Hay alquiler de barcos en el propio Calella?",
          answer:
            "Calella es la localidad más grande del tramo pero no dispone de puerto deportivo con servicio de alquiler a motor. Los puertos náuticos más cercanos son Blanes (17 km al norte, mejor flota del tramo) y Arenys de Mar (15 km al sur, precios más altos). Recomendamos Blanes para mejor relación calidad-precio y conexión directa por R1 en 15 minutos.",
        },
        {
          question: "¿Puedo hacer una excursión en barco desde Calella a Tossa de Mar?",
          answer:
            "No directamente desde Calella (no hay alquiler). Desde Blanes sí: con un barco con Licencia de Navegación (LN) llegas a Tossa en 30-45 min (desde {licBaja2h} €/2h), o con nuestra Excursión Privada con Capitán 4h hasta Tossa incluyendo Cala Bona y Vila Vella (desde {excursionBaja4h} € para hasta 6 personas, más el patrón), que no requiere titulación.",
        },
        {
          question: "¿Cuánto cuesta el tren R1 de Calella a Blanes?",
          answer:
            "El billete sencillo R1 Calella → Blanes cuesta aproximadamente 3 € (tarifa ATM zona 4-5). Con tarjeta T-Casual 10 viajes es más económico. Duración: 15 minutos. Frecuencia: cada 30 minutos en temporada. Desde la estación de Blanes al Puerto son 10 minutos andando o 3 min en taxi.",
        },
      ],
      hero: {
        title: "Alquiler de Barcos cerca de Calella",
        subtitle:
          "¿Alojado en Calella? A solo 20 minutos por carretera del Puerto de Blanes. Alquila un barco y vive una experiencia única en la Costa Brava.",
        badgeDistance: "17 km de Blanes",
        badgeTime: "20 min por carretera",
        badgeBeach: "Playa Gran",
        imageAlt: "Cala escondida de la Costa Brava con agua transparente, en la ruta en barco desde Blanes",
      },
      sections: {
        whyRentTitle: "¿Por qué alquilar un barco desde Blanes?",
        closestPort: "Tu Puerto en la Costa Brava",
        closestPortDesc:
          "Blanes es el puerto náutico más accesible desde Calella. A 20 minutos por la C-32 o N-II, con barcos con licencia, excursión con patrón y servicio profesional.",
        varietyBoats: "Flota Completa",
        varietyBoatsDesc:
          "Barcos con licencia para quien tiene la Licencia de Navegación (se saca en 1 día, sin examen) y excursión privada con patrón para quien prefiere no pilotar.",
        fuelIncluded: "Precio Claro",
        fuelIncludedDesc:
          "IVA, amarre, limpieza, chalecos salvavidas y equipo de seguridad incluidos. El combustible se paga aparte.",
        noExperience: "Para Todos los Niveles",
        noExperienceDesc:
          "Si nunca has navegado, la excursión privada con patrón es tu opción: tú disfrutas de las calas y él pilota. Y si quieres llevar el timón, el titulín se saca en 1 día, sin examen.",
        townAttractionsTitle: "Qué Ver en Calella",
        attraction1: "Playa Gran de Calella",
        attraction1Desc:
          "Playa urbana de 2 km con bandera azul, chiringuitos, deportes acuáticos y un animado paseo marítimo.",
        attraction2: "Faro de Calella",
        attraction2Desc:
          "Faro histórico en lo alto del pueblo con vistas panorámicas espectaculares al Mediterráneo y la costa del Maresme.",
        attraction3: "Parc Dalmau y Casco Antiguo",
        attraction3Desc:
          "Parque centenario con pinos mediterráneos y casco antiguo con calles empedradas, iglesias y plazas con encanto.",
        howToGetTitle: "Cómo Llegar al Puerto de Blanes",
        byCar: "En Coche",
        byCarDesc:
          'Desde Calella, toma la C-32 dirección Blanes. 17 km, unos 20 minutos. Sigue las indicaciones "Port de Blanes".',
        byTaxi: "En Taxi",
        byTaxiDesc:
          "Taxi desde Calella al Puerto de Blanes: aproximadamente 25-30 €, unos 20 minutos de trayecto.",
        byPublicTransport: "En Transporte Público",
        byPublicTransportDesc:
          "Tren RENFE línea R1 desde Calella a Blanes (15 minutos, cada 30 min). Desde la estación de Blanes, 15 min andando al puerto.",
        parkingAtBlanes: "Parking en Blanes",
        parkingAtBlanesDesc:
          "Parking gratuito cerca del Puerto de Blanes. En verano recomendamos llegar temprano o considerar taxi/tren.",
        boatDestinationsTitle: "Explora la Costa Brava en Barco",
        boatDestinationsDesc:
          "Desde Blanes navega hacia Lloret de Mar (25 min) o Tossa de Mar (30-45 min). Calas vírgenes, aguas cristalinas y la costa más bonita del Mediterráneo te esperan.",
        ctaTitle: "¿Desde Calella? Tu Aventura Empieza en Blanes",
        ctaDescription:
          "A 20 minutos por carretera del Puerto de Blanes. Con el titulín o con patrón, explora la Costa Brava.",
        ctaButton: "Reservar Barco desde Blanes",
      },
    },
    costaBrava: {
      hero: {
        title: "Alquiler de Barcos en la Costa Brava",
        subtitle:
          "Descubre las mejores calas y playas de la Costa Brava a bordo de nuestros barcos. Salidas desde el Puerto de Blanes, en el corazón de la costa catalana. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
        badgePort: "Puerto de Blanes",
        badgeCapacity: "Hasta 7 personas",
        badgeLicense: "Con titulín o con patrón",
      },
      sections: {
        introP1:
          "La Costa Brava es uno de los destinos náuticos más espectaculares del Mediterráneo. Con más de 200 kilómetros de litoral entre Blanes y la frontera francesa, ofrece una combinación única de acantilados, calas de aguas cristalinas, pueblos medievales y una naturaleza que solo se puede apreciar desde el mar.",
        introP2:
          "En Costa Brava Rent a Boat te ofrecemos el alquiler de barcos en la Costa Brava más sencillo: elige tu embarcación en el Puerto de Blanes y navega a tu ritmo. Para pilotar basta la Licencia de Navegación (se saca en 1 día, sin examen); si no la tienes, sal con nuestro patrón. Antes de zarpar te explicamos el barco y te damos todo lo necesario para un día perfecto en el mar.",
        introP3:
          "El precio incluye IVA, amarre, limpieza, seguro de responsabilidad civil y equipo de seguridad; el combustible se paga aparte según el consumo. Sin costes ocultos. Reserva hoy y descubre por qué miles de familias eligen la Costa Brava cada verano para sus aventuras náuticas.",
        whyChooseTitle: "Por qué elegir la Costa Brava para alquilar un barco",
        covesTitle: "Calas y playas inaccesibles por tierra",
        covesDesc:
          "La Costa Brava esconde decenas de calas que solo se pueden visitar en barco. Desde Blanes, en solo 15-45 minutos llegarás a playas vírgenes de aguas turquesa sin las aglomeraciones de las playas principales. Cala Brava, Cala Sant Francesc, Sa Forcanera y muchas más te esperan.",
        calmWatersTitle: "Aguas tranquilas y protegidas",
        calmWatersDesc:
          "La orientación de la costa y sus numerosas bahías crean condiciones ideales para la navegación, incluso para principiantes. Las aguas son calmas y cristalinas, perfectas para bañarse, hacer snorkel o simplemente disfrutar del sol a bordo.",
        accessibleTitle: "Accesible desde Barcelona y Girona",
        accessibleDesc:
          "Nuestro puerto base en Blanes está a solo 70 minutos de Barcelona y 35 minutos de Girona por autopista. Aparcamiento gratuito junto al puerto. La escapada perfecta para un día o medio día de aventura náutica.",
        allLevelsTitle: "Para todos los niveles",
        allLevelsDesc:
          "Tanto si nunca has navegado como si eres un patrón experimentado, tenemos una opción para ti: la excursión privada con patrón si prefieres no pilotar, y barcos de 80 a 115 CV que llevas con la Licencia de Navegación para explorar más lejos.",
        navigationGuideTitle: "Guía de Navegación por la Costa Brava",
        routeBlanesLloret: "Blanes - Lloret de Mar: 15-30 min, fácil",
        routeBlanesLloretDesc:
          "Una de las rutas más populares de la Costa Brava. Navegando hacia el norte desde el Puerto de Blanes, bordeamos acantilados y calas escondidas hasta llegar a las animadas playas de Lloret. Apta para todos los niveles, con aguas protegidas y costa siempre a la vista. Perfecta para una excursión de medio día con parada en Cala Treumal.",
        routeBlanesTossa: "Blanes - Tossa de Mar: 30-45 min, media, con titulín o patrón",
        routeBlanesTossaDesc:
          "La ruta más espectacular de toda la costa. Pasando por Lloret de Mar y sus calas, llegarás a la icónica Vila Vella de Tossa de Mar, la fortaleza medieval que se alza sobre el Mediterráneo. Se hace con un barco con Licencia de Navegación o con la excursión privada con patrón.",
        routeBlaneSantFeliu: "Blanes - Sant Feliu de Guixols: 1,5h, avanzada, licencia requerida",
        routeBlaneSantFeliuDesc:
          "Esta ruta recorre las calas más salvajes entre Tossa de Mar y Sant Feliu de Guíxols, incluyendo paradas en Cala Giverola, Cala Futadera y Cala Senyor Ramon. Navegación en mar abierto que requiere planificación y atención a las condiciones meteorológicas.",
        routeBlaneCalaBrava: "Blanes - Cala Brava: 15 min, fácil",
        routeBlaneCalaBravaDesc:
          "La escapada rápida perfecta para familias y principiantes. Solo 15 minutos separan el Puerto de Blanes de esta cala virgen de aguas cristalinas, ideal para snorkel y relajación. Fondeo fácil sobre arena, protegida del viento. Nuestra recomendación para primeras experiencias en barco.",
        boatTypesTitle: "Tipos de Barcos para la Costa Brava",
        noLicenseTitle: "Excursión con Patrón",
        noLicensePower: "Patrón profesional a bordo",
        noLicenseCapacity: "Hasta 6 personas a bordo",
        noLicenseNavigation: "No necesitas titulación",
        noLicenseFuel: "Combustible no incluido en ningún barco",
        noLicensePrice: "Salidas de 2 a 4 horas",
        noLicenseDesc:
          "La excursión privada con patrón es la opción para familias y grupos que quieren descubrir las calas sin pilotar: el patrón elige la cala del día según el viento y tú solo disfrutas. Sale del Puerto de Blanes en el Pacific Craft 625, para hasta 6 personas más el patrón. Incluye IVA, patrón, amarre, limpieza y seguro; el combustible se paga aparte.",
        licensedTitle: "Barcos Con Licencia",
        licensedPower: "De 80 CV a 115 CV",
        licensedCapacity: "Hasta 7 personas a bordo",
        licensedNavigation: "Navegación en mar abierto sin límites",
        licensedFuel: "Combustible NO incluido (depósito aparte)",
        licensedPrice: "Packs de 2, 4 y 8 horas",
        licensedDesc:
          "Para navegantes con titulación que buscan explorar más allá de la costa inmediata. Nuestras embarcaciones con licencia ofrecen mayor potencia, autonomía y capacidad. Ideales para llegar a Tossa de Mar, Sant Feliu de Guíxols o incluso las Islas Medas. El combustible se paga por separado según el consumo real. Basta la Licencia de Navegación (LN); también valen PNB, PER o equivalentes europeos.",
        bestCovesTitle: "Las Mejores Calas de la Costa Brava en Barco",
        calaBravaName: "Cala Brava",
        calaBravaDesc:
          "Una joya escondida a solo 15 minutos en barco desde Blanes. Esta cala virgen ofrece aguas de un turquesa intenso y un fondo marino espectacular para hacer snorkel. Rodeada de acantilados cubiertos de pinos, es uno de los pocos rincones de la Costa Brava que mantiene su estado salvaje y natural. Fondeo fácil sobre arena a poca profundidad.",
        calaSantFrancescName: "Cala Sant Francesc",
        calaSantFrancescDesc:
          "Situada entre Blanes y Lloret de Mar, esta cala de arena fina y aguas transparentes es perfecta para familias. Su fondo arenoso permite fondear cómodamente cerca de la orilla. Protegida del oleaje por formaciones rocosas, ofrece condiciones inmejorables para nadar y practicar snorkel con niños. Un antiguo monasterio del siglo XIV corona la colina sobre la cala.",
        calaTreumalName: "Cala Treumal",
        calaTreumalDesc:
          "En la frontera entre Blanes y Lloret de Mar, Cala Treumal combina vegetación subtropical con aguas mediterráneas cristalinas. Los jardines botánicos de Pinya de Rosa descienden hasta la playa, creando un paisaje único. Perfecta para una parada entre Blanes y Lloret durante una ruta costera. Zona de fondeo señalizada con boyas ecológicas.",
        calaBBoadellaName: "Cala Boadella",
        calaBBoadellaDesc:
          "Considerada la cala más bonita de Lloret de Mar, Boadella es una playa de arena dorada protegida por acantilados boscosos. Solo accesible por un sendero empinado o en barco, lo que garantiza tranquilidad incluso en pleno agosto. Aguas tranquilas, arena limpia y un entorno natural que recuerda a las playas de Cerdeña. Zona de fondeo libre respetando bañistas.",
        platjaPalomeraName: "Platja de Sa Palomera",
        platjaPalomeraDesc:
          "La playa más icónica de Blanes, reconocida por la gran roca que marca el inicio oficial de la Costa Brava. Con todos los servicios y una orientación privilegiada, ofrece atardeceres espectaculares sobre el mar. Desde el barco disfrutarás de una perspectiva única de la roca de Sa Palomera y del paseo marítimo de Blanes. Zona de fondeo a distancia de la orilla.",
        pricingTitle: "Precios Alquiler Barco Costa Brava 2026",
        ctaTitle: "Reserva tu Barco en la Costa Brava",
        ctaDescription:
          "Elige tu barco, fecha y horario: con el titulín o con patrón. Seguro y equipo de seguridad incluidos. Reserva por WhatsApp: te confirmamos en menos de 2 horas.",
        ctaButton: "Reservar por WhatsApp",
        crossLinkEnglish: "This page in English: Boat Rental Costa Brava",
      },
      faq: {
        experienceQ: "Necesito experiencia previa para alquilar un barco en la Costa Brava?",
        experienceA:
          "No, no necesitas experiencia previa. Con la excursión privada con patrón no pilotas tú. Para llevar el timón basta la Licencia de Navegación (se saca en 1 día, sin examen) y ser mayor de 18 años; antes de salir te explicamos cómo maniobrar, fondear y usar el equipo de seguridad. Nuestro personal estará disponible por teléfono durante toda tu navegación.",
        distanceQ: "¿Hasta dónde puedo navegar desde Blanes?",
        distanceA:
          "Con la Licencia de Navegación, de día y cerca de la costa, llegas desde Blanes a Cala Brava (15 min), Cala Sant Francesc (20 min), Lloret de Mar (30 min), Cala Treumal y Tossa de Mar (30-45 min) y, en jornada completa, a Sant Feliu de Guíxols. Con la excursión privada con patrón haces la ruta sin titulación.",
        weatherQ: "Qué pasa si hace mal tiempo el día de mi reserva?",
        weatherA:
          "La seguridad es nuestra prioridad. Consultamos la previsión marítima profesional a diario y te avisamos con antelación: el aviso costero de AEMET o vientos superiores a 20 nudos suponen la suspensión de la salida, y en ese caso eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo contratada puedes además cancelar tú con devolución íntegra (excluido el precio de la propia garantía) si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja.",
        petsQ: "Puedo llevar mascotas en el barco?",
        petsA:
          "Sí, las mascotas son bienvenidas en todos nuestros barcos. Recomendamos traer agua fresca para tu mascota, una toalla y protección solar adecuada. Para perros grandes, los barcos con licencia ofrecen más espacio. Te pedimos que mantengas a tu mascota con chaleco salvavidas canino si va a estar cerca del agua. Podemos proporcionarte uno bajo petición.",
      },
    },
    tordera: {
      faqItems: [
        {
          question: "¿A cuánta distancia está Tordera del Puerto de Blanes?",
          answer:
            "Tordera está a solo 10 km del Puerto de Blanes, unos 15 minutos por carretera por la C-32 o la carretera local. También puedes llegar en tren RENFE línea R1 en solo 8 minutos desde la estación de Blanes.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes si vivo en Tordera?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Necesito licencia de navegación?",
          answer:
            "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar cualquier barco a motor de alquiler hace falta titulación. Basta la Licencia de Navegación, el titulín: se saca en 1 día, sin examen. Si no la tienes, reserva la excursión privada con patrón: él pilota y tú disfrutas.",
        },
        {
          question: "¿Hay parking en el Puerto de Blanes?",
          answer:
            "Sí, hay parking gratuito disponible cerca del Puerto de Blanes. Desde Tordera puedes aparcar cómodamente ya que al ser una zona menos turística que otros puntos de la costa, suele haber disponibilidad incluso en temporada alta.",
        },
      ],
      seo: {
        title:
          "Alquiler Barco Tordera | Puerto Blanes a 15 min | Titulín o Patrón",
        description:
          "¿Alojado en Tordera? El Puerto de Blanes está a 15 min. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
        ogTitle: "Alquiler Barco Tordera | Delta del Tordera en Barco",
        ogDescription:
          "Desde Tordera al Puerto Blanes en 15 min. Con titulín o con patrón.",
      },
      schema: {
        name: "Alquiler de Barcos cerca de Tordera",
        description:
          "Alquila barcos desde el Puerto de Blanes, a solo 15 minutos por carretera de Tordera. Con la Licencia de Navegación o con patrón.",
      },
      breadcrumbName: "Alquiler Barcos Tordera",
      sections: {
        heroTitle: "Alquiler de Barcos cerca de Tordera",
        heroSubtitle:
          "Tordera es un municipio residencial del interior que sirve como puerta de entrada a la Costa Brava. A solo 15 minutos por carretera del Puerto de Blanes, o 8 minutos en tren, es un punto de partida ideal para disfrutar del mar. Con aparcamiento fácil en el puerto y sin las aglomeraciones de la costa, navegar desde Blanes es la mejor opción para los residentes y visitantes de Tordera.",
        heroBadgeCar: "10 km / 15 min por carretera",
        heroBadgeTransport: "RENFE R1: 8 min",
        heroBadgeExtra: "Parking fácil",
        whyTitle: "¿Por qué alquilar un barco desde Blanes si estás en Tordera?",
        whyCard1Title: "Tu puerto más cercano",
        whyCard1Desc:
          "El Puerto de Blanes está a solo 10 km de Tordera, lo que lo convierte en el punto de alquiler de barcos más cercano y accesible. Tanto si eres residente como si estás de paso, en 15 minutos puedes estar navegando por las aguas cristalinas de la Costa Brava. La conexión por carretera es directa y sin complicaciones.",
        whyCard2Title: "Con Titulín o con Patrón",
        whyCard2Desc:
          "Con la Licencia de Navegación (se saca en 1 día, sin examen) pilotas nuestros barcos con licencia para 6-7 personas. Si nadie del grupo tiene titulación, la excursión privada con patrón lleva hasta 6 personas.",
        whyCard3Title: "Precios claros, sin sorpresas",
        whyCard3Desc:
          "Packs de 2, 4 u 8 horas con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte según el consumo real, en todos los barcos.",
        whyCard4Title: "Sin experiencia previa necesaria",
        whyCard4Desc:
          "Con la excursión privada con patrón no necesitas experiencia ni titulación. Si pilotas tú, antes de zarpar te explicamos el barco, las normas básicas de navegación y los mejores rincones para explorar.",
        townTitle: "Tordera: puerta de entrada a la Costa Brava",
        townIntro:
          "Tordera es un municipio tranquilo y bien comunicado, situado en el valle del río Tordera. Su posición estratégica entre el interior y la costa lo convierte en una base excelente para explorar la Costa Brava. Muchos residentes de Tordera aprovechan la cercanía al Puerto de Blanes para disfrutar de la náutica sin las aglomeraciones de las grandes localidades costeras.",
        townCard1Title: "Interior y naturaleza",
        townCard1Desc:
          "Municipio residencial rodeado de naturaleza, con el Montnegre y el Corredor como parques naturales cercanos. Combina senderismo de interior con una jornada de navegación costera.",
        townCard2Title: "A minutos de la costa",
        townCard2Desc:
          "Aunque está en el interior, Tordera tiene acceso rápido tanto al Maresme como a la Costa Brava. El Puerto de Blanes es tu enlace directo con el Mediterráneo.",
        townCard3Title: "Bien comunicado",
        townCard3Desc:
          "Con estación de tren RENFE (línea R1), autopista C-32 y buenas carreteras locales, llegar al Puerto de Blanes desde Tordera es rápido y cómodo en cualquier medio de transporte.",
        howTitle: "Cómo llegar de Tordera al Puerto de Blanes",
        howCarTitle: "En coche (15 minutos)",
        howCarDesc:
          "Desde Tordera, toma la carretera en dirección Blanes (GI-600 o C-32). Son 10 km de trayecto directo hasta el Puerto de Blanes. El aparcamiento en la zona del puerto es gratuito y generalmente tiene buena disponibilidad, especialmente si llegas por la mañana.",
        howTaxiTitle: "En taxi",
        howTaxiDesc:
          "Un taxi desde Tordera al Puerto de Blanes cuesta aproximadamente 15-20 €. Es una opción rápida y cómoda para ir y volver.",
        howTransportTitle: "En tren RENFE (8 minutos)",
        howTransportDesc:
          "La línea R1 de Rodalies de RENFE conecta Tordera con Blanes en solo 8 minutos. Es la opción más rápida y económica. Los trenes salen cada 30 minutos en temporada. Desde la estación de Blanes, el puerto está a 10-15 minutos caminando por el paseo marítimo.",
        howParkingTitle: "Aparcamiento en Blanes",
        howParkingDesc:
          "Hay parking gratuito cerca del Puerto de Blanes. Los residentes de Tordera tienen la ventaja de llegar temprano desde el interior, por lo que encontrar plaza de aparcamiento suele ser más fácil que para quienes vienen de localidades costeras más lejanas.",
        destsTitle: "¿Qué puedes ver en barco desde Blanes?",
        destsIntro:
          "Desde el Puerto de Blanes puedes navegar hacia el norte por la espectacular costa de la Costa Brava. Descubre calas de aguas turquesas escondidas entre acantilados, playas solo accesibles por mar, y pueblos con encanto como Lloret de Mar y la histórica Tossa de Mar con su villa medieval amurallada.",
        destLloret: "Lloret de Mar - 25 min",
        destTossa: "Tossa de Mar - 30-45 min",
        destBlanes: "Calas de Blanes",
        pricingTitle: "Precios de alquiler de barcos",
        pricingIntro:
          "Precios transparentes, con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte en todos los barcos.",
        pricingNoLicTitle: "Excursión privada con patrón",
        pricingNoLicFrom: "Desde {excursionBaja2h} € / 2 horas",
        pricingNoLicCapacity: "Capacidad: hasta 6 personas, sin titulación",
        pricingLicTitle: "Barcos con licencia",
        pricingLicFrom: "Desde {licBaja2h} € / 2 horas",
        pricingLicEngines: "Motores de 80 a 115 CV",
        pricingLicCapacity: "Capacidad: hasta 7 personas",
        pricingButton: "Ver todos los precios y barcos",
        ctaTitle: "Reserva tu barco desde Tordera",
        ctaDesc:
          "En 15 minutos por carretera o 8 minutos en tren estarás en el Puerto de Blanes listo para zarpar. Contáctanos por WhatsApp para reservar tu barco y descubrir la Costa Brava desde el agua.",
        ctaButton: "Reservar por WhatsApp",
        faqTitle: "Preguntas frecuentes sobre alquilar barco desde Tordera",
      },
    },
    palafolls: {
      faqItems: [
        {
          question: "¿A cuánta distancia está Palafolls del Puerto de Blanes?",
          answer:
            "Palafolls está a solo 8 km del Puerto de Blanes, unos 12 minutos por carretera. Es uno de los municipios más cercanos al puerto, lo que lo convierte en un punto ideal para hacer una excursión en barco por la Costa Brava.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes si estoy en Palafolls?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Puedo ir desde el camping de Palafolls al Puerto de Blanes fácilmente?",
          answer:
            "Sí, desde los campings de la zona de Palafolls (como La Masía o Neptuno) llegas al Puerto de Blanes en unos 10-15 minutos por carretera. Hay líneas de autobús que conectan ambas localidades, aunque el coche es la opción más cómoda.",
        },
        {
          question: "¿Necesito experiencia para alquilar un barco?",
          answer:
            "No hace falta experiencia previa. Con la excursión privada con patrón no pilotas tú. Si quieres llevar el timón necesitas la Licencia de Navegación (se saca en 1 día, sin examen) y, antes de zarpar, te explicamos el barco, el fondeo y las normas de seguridad.",
        },
      ],
      seo: {
        title: "Alquiler Barco Palafolls | Puerto Blanes a 12 min | Titulín o Patrón",
        description:
          "¿Alojado en Palafolls? El Puerto de Blanes está a 12 min. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
        ogTitle: "Alquiler Barco Palafolls | 12 min al Puerto Blanes",
        ogDescription:
          "Desde Palafolls al Puerto Blanes en 12 min. Con titulín o con patrón.",
      },
      schema: {
        name: "Alquiler de Barcos cerca de Palafolls",
        description:
          "Alquila barcos desde el Puerto de Blanes, a solo 12 minutos por carretera de Palafolls. Con la Licencia de Navegación o con patrón.",
      },
      breadcrumbName: "Alquiler Barcos Palafolls",
      sections: {
        heroTitle: "Alquiler de Barcos cerca de Palafolls",
        heroSubtitle:
          "Palafolls es un municipio del interior del Maresme conocido por su amplia zona de campings y resorts naturales. A solo 12 minutos por carretera del Puerto de Blanes, es el punto de partida perfecto para una excursión en barco por la Costa Brava. Con el titulín o con patrón, es la actividad ideal para familias de camping que buscan algo diferente.",
        heroBadgeCar: "8 km / 12 min por carretera",
        heroBadgeTransport: "Muy cerca de Blanes",
        heroBadgeExtra: "Zona de campings",
        whyTitle: "¿Por qué alquilar un barco desde Blanes si estás en Palafolls?",
        whyCard1Title: "A 12 minutos del puerto",
        whyCard1Desc:
          "Palafolls es uno de los municipios más cercanos al Puerto de Blanes. Con solo 8 km de distancia, puedes salir del camping por la mañana, navegar durante unas horas por la Costa Brava y volver a tiempo para la comida. Es la excursión perfecta para un día de vacaciones diferente.",
        whyCard2Title: "Ideal para campistas",
        whyCard2Desc:
          "Si te alojas en uno de los campings de Palafolls como La Masía, Neptuno, o los complejos de bungalows de la zona, alquilar un barco es la actividad estrella que hará únicas tus vacaciones. Muchas familias de campings cercanos nos visitan cada temporada.",
        whyCard3Title: "Precios claros, sin sorpresas",
        whyCard3Desc:
          "Packs de 2, 4 u 8 horas con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte según el consumo real, en todos los barcos.",
        whyCard4Title: "Sin experiencia previa necesaria",
        whyCard4Desc:
          "Con la excursión privada con patrón no necesitas experiencia ni titulación. Si pilotas tú, antes de zarpar te explicamos el barco, las normas básicas de navegación y los mejores rincones para explorar.",
        townTitle: "Palafolls: campings, naturaleza y mar",
        townIntro:
          "Palafolls combina la tranquilidad de un pueblo de interior con la proximidad al mar. Su amplia oferta de campings y alojamientos rurales atrae a miles de familias europeas cada verano. Complementa tu estancia con una jornada de navegación por las calas más bonitas de la Costa Brava.",
        townCard1Title: "Zona de campings",
        townCard1Desc:
          "Camping La Masía, Neptuno y otros complejos turísticos de la zona atraen a familias de toda Europa. Una excursión en barco es la actividad perfecta para completar las vacaciones.",
        townCard2Title: "A minutos del mar",
        townCard2Desc:
          "Aunque Palafolls es un municipio de interior, las playas de Blanes y Malgrat están a menos de 10 minutos. El Puerto de Blanes es tu puerta de entrada a la Costa Brava por mar.",
        townCard3Title: "Naturaleza y castillo",
        townCard3Desc:
          "El Castillo de Palafolls y los senderos de la zona ofrecen paseos tranquilos. Combina naturaleza de interior con la emoción de navegar por aguas cristalinas.",
        howTitle: "Cómo llegar de Palafolls al Puerto de Blanes",
        howCarTitle: "En coche (12 minutos)",
        howCarDesc:
          "Desde Palafolls, toma la BV-6001 en dirección a Blanes. Son solo 8 km hasta el Puerto de Blanes. El trayecto es rápido y sencillo, con buena señalización. Desde los campings de la zona, el recorrido es aún más directo.",
        howTaxiTitle: "En taxi",
        howTaxiDesc:
          "Un taxi desde Palafolls al Puerto de Blanes cuesta aproximadamente 12-18 €. Es una opción cómoda si no dispones de coche propio.",
        howTransportTitle: "En autobús",
        howTransportDesc:
          "Palafolls no tiene estación de tren, pero hay líneas de autobús que conectan con Blanes. El trayecto dura unos 20 minutos. Consulta los horarios de las líneas locales en temporada alta, ya que la frecuencia aumenta durante el verano.",
        howParkingTitle: "Aparcamiento en Blanes",
        howParkingDesc:
          "Hay aparcamiento gratuito disponible cerca del Puerto de Blanes. En temporada alta (julio-agosto) recomendamos llegar temprano para asegurar plaza de parking.",
        destsTitle: "¿Qué puedes ver en barco desde Blanes?",
        destsIntro:
          "Desde el Puerto de Blanes puedes navegar hacia el norte explorando la espectacular costa de la Costa Brava. Calas escondidas de aguas turquesas, acantilados cubiertos de pinos y la impresionante silueta de Tossa de Mar en el horizonte. Todo esto a tu alcance desde el barco.",
        destLloret: "Lloret de Mar - 25 min",
        destTossa: "Tossa de Mar - 30-45 min",
        destBlanes: "Calas de Blanes",
        pricingTitle: "Precios de alquiler de barcos",
        pricingIntro:
          "Precios transparentes, con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte en todos los barcos.",
        pricingNoLicTitle: "Excursión privada con patrón",
        pricingNoLicFrom: "Desde {excursionBaja2h} € / 2 horas",
        pricingNoLicCapacity: "Capacidad: hasta 6 personas, sin titulación",
        pricingLicTitle: "Barcos con licencia",
        pricingLicFrom: "Desde {licBaja2h} € / 2 horas",
        pricingLicEngines: "Motores de 80 a 115 CV",
        pricingLicCapacity: "Capacidad: hasta 7 personas",
        pricingButton: "Ver todos los precios y barcos",
        ctaTitle: "Reserva tu barco desde Palafolls",
        ctaDesc:
          "En 12 minutos estarás en el Puerto de Blanes listo para zarpar. La excursión perfecta desde tu camping. Contáctanos por WhatsApp para reservar.",
        ctaButton: "Reservar por WhatsApp",
        faqTitle: "Preguntas frecuentes sobre alquilar barco desde Palafolls",
      },
    },
    pineda: {
      faqItems: [
        {
          question: "¿A cuánta distancia está Pineda de Mar del Puerto de Blanes?",
          answer:
            "Pineda de Mar está a 15 km del Puerto de Blanes, unos 18 minutos por carretera por la N-II. También puedes llegar en tren RENFE línea R1 en solo 12 minutos desde la estación de Blanes.",
        },
        {
          question: "¿Cuánto cuesta alquilar un barco desde Blanes si estoy en Pineda de Mar?",
          answer:
            "Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón. Los barcos con licencia van en packs de 2, 4 u 8 horas desde {licBaja2h} € y la excursión privada con patrón sale desde {excursionBaja2h} € (2 horas). El combustible se paga aparte.",
        },
        {
          question: "¿Necesito licencia de navegación para alquilar un barco?",
          answer:
            "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para pilotar cualquier barco a motor de alquiler hace falta titulación. Basta la Licencia de Navegación, el titulín: se saca en 1 día, sin examen. Si no la tienes, reserva la excursión privada con patrón: él pilota y tú disfrutas.",
        },
        {
          question: "¿Puedo ir desde Pineda de Mar a Blanes en transporte público?",
          answer:
            "Sí, la línea R1 de RENFE conecta Pineda de Mar con Blanes en 12 minutos. Los trenes salen cada 30 minutos en temporada. La estación de Blanes está a unos 10 minutos andando del puerto.",
        },
        {
          question: "¿Hay alquiler de barcos en la propia Pineda de Mar?",
          answer:
            "No, Pineda de Mar no tiene puerto deportivo con alquiler de barcos. El puerto más cercano para todo el Alt Maresme (Malgrat, Santa Susanna, Pineda y Calella) es el Puerto de Blanes, a 18 minutos en coche o 12 minutos en tren R1.",
        },
        {
          question: "¿Qué calas puedo visitar saliendo desde Blanes?",
          answer:
            "Con un barco con Licencia de Navegación o con la excursión privada con patrón recorres Cala Sant Francesc, Sa Forcanera, la playa de Santa Cristina, Cala Sa Boadella y Playa de Fenals (sur de Lloret), y puedes seguir hasta Tossa de Mar.",
        },
        {
          question: "¿Puedo hacer un paseo en barco sin pilotar yo?",
          answer:
            "Sí. Si prefieres no llevar el barco, reserva la excursión privada con patrón: salidas desde el Puerto de Blanes de 2 a 8 horas, hasta 6 personas, con paradas para nadar y hacer snorkel en las calas. No necesitas ninguna titulación.",
        },
      ],
      seo: {
        title: "Alquiler Barco Pineda de Mar | Puerto Blanes a 18 min | Titulín o Patrón",
        description:
          "¿Alojado en Pineda de Mar? El Puerto de Blanes está a 18 min. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
        ogTitle: "Alquiler Barco Pineda de Mar | 18 min al Puerto Blanes",
        ogDescription:
          "Desde Pineda de Mar al Puerto Blanes en 18 min. Con titulín o con patrón.",
      },
      schema: {
        name: "Alquiler de Barcos cerca de Pineda de Mar",
        description:
          "Alquila barcos desde el Puerto de Blanes, a solo 18 minutos por carretera de Pineda de Mar. Con la Licencia de Navegación o con patrón.",
      },
      breadcrumbName: "Alquiler Barcos Pineda de Mar",
      sections: {
        heroTitle: "Alquiler de Barcos cerca de Pineda de Mar",
        heroSubtitle:
          "Pineda de Mar es uno de los destinos turísticos más importantes de la costa del Maresme, con decenas de hoteles y resorts all-inclusive. El Puerto de Blanes, a solo 18 minutos por carretera o 12 minutos en tren, es el punto de alquiler de barcos más cercano. Disfruta de la Costa Brava con la Licencia de Navegación (se saca en 1 día, sin examen) o con patrón.",
        heroBadgeCar: "15 km / 18 min por carretera",
        heroBadgeTransport: "RENFE R1: 12 min",
        heroBadgeExtra: "Costa del Maresme",
        heroImageAlt: "Aguas turquesas de la Costa Brava a 18 minutos de Pineda de Mar, saliendo del Puerto de Blanes",
        whyTitle: "¿Por qué alquilar un barco desde Blanes si estás en Pineda de Mar?",
        whyCard1Title: "El puerto más cercano con alquiler de barcos",
        whyCard1Desc:
          "Pineda de Mar no dispone de puerto deportivo ni de servicio de alquiler de embarcaciones. El Puerto de Blanes es el punto más cercano donde puedes alquilar un barco, a tan solo 15 km por la carretera N-II. Si estás alojado en uno de los muchos hoteles de Pineda, en menos de 20 minutos estarás navegando por las aguas cristalinas de la Costa Brava.",
        whyCard2Title: "Con Titulín o con Patrón",
        whyCard2Desc:
          "Con la Licencia de Navegación (se saca en 1 día, sin examen) pilotas nuestros barcos con licencia para 6-7 personas. Si nadie del grupo tiene titulación, la excursión privada con patrón lleva hasta 6 personas.",
        whyCard3Title: "Precios claros, sin sorpresas",
        whyCard3Desc:
          "Packs de 2, 4 u 8 horas con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte según el consumo real, en todos los barcos.",
        whyCard4Title: "Sin experiencia previa necesaria",
        whyCard4Desc:
          "Con la excursión privada con patrón no necesitas experiencia ni titulación. Si pilotas tú, antes de zarpar te explicamos el barco, las normas básicas de navegación y los mejores rincones para explorar.",
        townTitle: "Pineda de Mar: actividades para huéspedes de hotel",
        townIntro:
          "Pineda de Mar es conocida por su amplia oferta hotelera, con numerosos hoteles y resorts que atraen a familias de toda Europa. Si buscas una actividad diferente durante tus vacaciones, alquilar un barco y explorar la Costa Brava desde el agua es una experiencia inolvidable que complementa perfectamente tu estancia en la playa.",
        townCard1Title: "Zona hotelera de primer nivel",
        townCard1Desc:
          "Decenas de hoteles y resorts all-inclusive en primera línea de playa. Escápate unas horas para vivir la experiencia náutica que hará únicas tus vacaciones.",
        townCard2Title: "Playa de Pineda",
        townCard2Desc:
          "Más de 1 km de playa de arena dorada con todos los servicios. Después de navegar, vuelve a tu hotel a relajarte junto al mar.",
        townCard3Title: "Perfecta para familias",
        townCard3Desc:
          "Pineda es un destino familiar por excelencia. La excursión privada con patrón es ideal para una salida en familia por la costa: el patrón pilota y vosotros disfrutáis.",
        howTitle: "Cómo llegar de Pineda de Mar al Puerto de Blanes",
        howCarTitle: "En coche (18 minutos)",
        howCarDesc:
          "Toma la N-II en dirección norte hacia Blanes. Son 15 km de trayecto cómodo y directo. Desde la mayoría de hoteles de Pineda de Mar llegarás al Puerto de Blanes en unos 18 minutos. El trayecto bordea la costa y es muy agradable.",
        howTaxiTitle: "En taxi",
        howTaxiDesc:
          "Un taxi desde Pineda de Mar al Puerto de Blanes cuesta aproximadamente 20-25 €. Es una buena opción si no dispones de coche o prefieres no preocuparte por el aparcamiento.",
        howTransportTitle: "En tren RENFE (12 minutos)",
        howTransportDesc:
          "La línea R1 de Rodalies de RENFE conecta Pineda de Mar con Blanes en solo 12 minutos. Los trenes salen cada 30 minutos en temporada alta. Desde la estación de Blanes, el puerto está a unos 10-15 minutos caminando por el paseo marítimo.",
        howParkingTitle: "Aparcamiento en Blanes",
        howParkingDesc:
          "Hay aparcamiento gratuito disponible cerca del Puerto de Blanes. En temporada alta (julio-agosto) recomendamos llegar temprano o considerar el tren como alternativa cómoda y rápida.",
        destsTitle: "¿Qué puedes ver en barco desde Blanes?",
        destsIntro:
          "Desde el Puerto de Blanes puedes navegar hacia el norte por la espectacular costa de la Costa Brava. Descubre calas escondidas, acantilados impresionantes y pueblos medievales como Tossa de Mar. Con la Licencia de Navegación o con patrón llegas a las calas más bonitas de la zona y hasta Tossa.",
        destLloret: "Lloret de Mar - 25 min",
        destTossa: "Tossa de Mar - 30-45 min",
        destBlanes: "Calas de Blanes",
        pricingTitle: "Precios de alquiler de barcos",
        pricingIntro:
          "Precios transparentes, con IVA, amarre, limpieza y seguro incluidos. El combustible se paga aparte en todos los barcos.",
        pricingNoLicTitle: "Excursión privada con patrón",
        pricingNoLicFrom: "Desde {excursionBaja2h} € / 2 horas",
        pricingNoLicCapacity: "Capacidad: hasta 6 personas, sin titulación",
        pricingLicTitle: "Barcos con licencia",
        pricingLicFrom: "Desde {licBaja2h} € / 2 horas",
        pricingLicEngines: "Motores de 80 a 115 CV",
        pricingLicCapacity: "Capacidad: hasta 7 personas",
        pricingButton: "Ver todos los precios y barcos",
        ctaTitle: "Reserva tu barco desde Pineda de Mar",
        ctaDesc:
          "En 18 minutos estarás en el Puerto de Blanes listo para zarpar. Contáctanos por WhatsApp para reservar tu barco y vivir una experiencia única en la Costa Brava.",
        ctaButton: "Reservar por WhatsApp",
        faqTitle: "Preguntas frecuentes sobre alquilar barco desde Pineda de Mar",
      },
    },
    newsletter: {
      title: "Guía gratuita de calas secretas",
      subtitle:
        "Recibe nuestra guía con las 10 mejores calas de la Costa Brava accesibles solo en barco",
      placeholder: "Tu email",
      button: "Enviar guía gratis",
      success: "Guía enviada. Revisa tu email.",
      error: "Error al enviar. Inténtalo de nuevo.",
    },
  },
  categoryLicenseFree: {
    heroTitle: "Barcos Sin Licencia en Costa Brava: Puerto de Blanes",
    // GSC 2026-05-18: heroDescription extractable por Google cuando ignora meta.
    // Densidad de keywords + entidades concretas (precio, calas, capacidad).
    heroDescription:
      "4 barcos sin licencia desde 85€/h en el Puerto de Blanes, gasolina incluida. Hasta 5 personas, sin carnet ni titulación, sin experiencia previa. Briefing de seguridad 15 minutos y a navegar por las calas de la Costa Brava: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina y Sa Boadella hasta Playa de Fenals (Lloret de Mar).",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Barcos sin licencia en Blanes: desde el 1 de octubre de 2026 ya no los alquilamos",
    postEraHeroDescription: "Desde el 1 de octubre de 2026 la ley exige título náutico para alquilar cualquier barco a motor, y hemos retirado nuestros barcos pequeños sin licencia. Con el titulín, que se saca en 1 día sin examen, llevas nuestras lanchas; y si no quieres llevar el timón, sales con patrón.",
    postEraBadge: "Titulín o patrón",
    postEraCtaButton: "Ver lanchas con titulín",
    postEraNoticeTitle: "Qué cambia el 1 de octubre de 2026",
    postEraNoticeBody: "Hasta el 30 de septiembre de 2026 alquilábamos barcos pequeños sin ningún título. Desde el 1 de octubre la ley pide que el arrendatario tenga al menos la Licencia de Navegación, y esos barcos dejan de alquilarse. Con ella pilotas cualquier barco de hasta 6 metros a 2 millas de la costa, incluidas nuestras tres lanchas con licencia. Sin título, la alternativa es la excursión privada con patrón.",
    postEraNoticeLink: "Qué es el titulín y qué lanchas permite",
    postEraFaqCarnetAnswer: "Sí. Desde el 1 de octubre de 2026 (RD 1188/2025) para alquilar cualquier barco a motor hace falta un título náutico, y por eso ya no alquilamos barcos sin licencia. El mínimo es la Licencia de Navegación (titulín): se saca en un día, con 2 horas de teoría y 4 de prácticas, sin examen y sin caducidad, que expiden las escuelas náuticas autorizadas. Con ella pilotas nuestras tres lanchas con licencia. Si no tienes título, puedes salir con patrón en la excursión privada.",
    badgeNoLicense: "Sin Licencia Necesaria",
    badgePower: "Hasta 15 CV",
    badgeCapacity: "4-7 personas",
    whatAreTitle: "¿Qué son los Barcos Sin Licencia?",
    freeNavigation: "Navegación Libre",
    freeNavigationDesc:
      "Los barcos sin licencia son embarcaciones de hasta 15 CV (11 kW) de potencia que pueden ser navegados sin necesidad de titulación náutica oficial. El alquiler de barcos sin licencia en Costa Brava es la opción perfecta para quienes quieren disfrutar del mar sin complicaciones.",
    easyToHandle: "Fácil de Manejar",
    easyToHandleDesc:
      "Estas embarcaciones están diseñadas para ser intuitivas y seguras. Con controles simples y estabilidad garantizada, cualquier persona puede aprender a manejarlas en pocos minutos.",
    safeLimits: "Limitaciones Seguras",
    safeLimitsDesc:
      "Por ley, solo pueden navegar hasta 2 millas náuticas de la costa y en aguas protegidas. Esto garantiza que siempre estarás en zona segura y con posibilidad de volver a puerto fácilmente.",
    completeEquipment: "Equipamiento Completo",
    completeEquipmentDesc:
      "Todos nuestros barcos incluyen equipo de seguridad reglamentario, chalecos salvavidas, extintor, y extras como nevera, toldo solar, equipo de snorkel y radio.",
    // GSC 2026-06-10: "alquiler embarcaciones" (121 imp, pos 15) y "alquiler
    // lancha costa brava" (68 imp, pos 9.5) sin targeting en ninguna página.
    // Sinónimos integrados aquí en vez de crear una landing duplicada.
    synonymsTitle: "¿Lancha, barca o embarcación? Es lo mismo",
    synonymsBody:
      "Da igual cómo lo busques: alquiler de lanchas en la Costa Brava, alquiler de embarcaciones sin titulación o alquilar una barca en Blanes. Nuestros 4 barcos sin licencia son lanchas de recreo de hasta 5 metros y 15 CV que cualquier adulto puede pilotar sin carnet náutico. Mismo barco y mismo precio desde 85€/h con gasolina incluida, lo llames como lo llames.",
    fleetTitle: "Nuestra Flota Sin Licencia",
    advantagesTitle: "Ventajas del Alquiler de Barcos Sin Licencia en Costa Brava",
    totalAccessibility: "Accesibilidad Total",
    noLicenseNeeded: "No necesitas licencia ni titulación",
    quickLearning: "Aprendizaje rápido (15 minutos)",
    lowerCost: "Menor coste de alquiler",
    perfectBeginners: "Perfecto para principiantes",
    guaranteedFun: "Diversión Garantizada",
    accessCoves: "Acceso a calas y playas desde el mar",
    idealFamilies: "Ideal para familias con niños",
    safeCoastalNavigation: "Navegación en zona segura costera",
    immediateAvailability: "Disponibilidad inmediata",
    safetyTitle: "Seguridad y Requisitos",
    minRequirements: "Requisitos Mínimos",
    minAge: "Edad mínima: 18 años (conductor)",
    validId: "Documento de identidad válido",
    deposit: "Fianza: 200€ (se devuelve)",
    safetyBriefing: "Briefing de seguridad (15 min)",
    safetyIncluded: "Seguridad Incluida",
    lifeJackets: "Chalecos salvavidas para todos",
    fireExtinguisher: "Extintor y equipo de emergencia",
    vhfRadio: "Radio VHF para comunicación",
    civilLiability: "Seguro de responsabilidad civil",
    ctaTitle: "¿Listo para tu Primera Aventura Sin Licencia?",
    ctaDescription:
      "Alquila un barco sin licencia y descubre la libertad de navegar por la Costa Brava sin complicaciones. ¡Ideal para principiantes y familias!",
    ctaButton: "Reservar Barco Sin Licencia",
    // Section A: Legal framework
    regulationTitle: "Normativa de Navegación sin Licencia en España",
    regulationIntro:
      "En España, el Real Decreto 875/2014 regula las titulaciones náuticas y establece que las embarcaciones con motores de hasta 11,26 kW (15 CV) pueden ser manejadas sin ningún tipo de licencia o título náutico. Gracias a esta normativa, el alquiler de barcos sin licencia en la Costa Brava está al alcance de cualquier persona mayor de 18 años de forma totalmente legal.",
    regulationRequirements:
      "Los requisitos son sencillos: tener al menos 18 años, recibir un briefing de seguridad antes de zarpar (nosotros lo incluimos siempre), llevar chalecos salvavidas para todos los ocupantes y respetar los límites de navegación establecidos. No se necesita experiencia previa ni ninguna formación específica.",
    regulationAllowed:
      "Con un barco sin licencia puedes navegar libremente por la costa de Blanes, fondear en calas y playas, practicar snorkel, tomar el sol en el mar y explorar los acantilados de la Costa Brava. Todo esto dentro de un radio de 2 millas náuticas de la costa y en condiciones meteorológicas favorables.",
    regulationNotAllowed:
      "Las embarcaciones sin licencia no pueden navegar de noche, adentrarse en alta mar más allá de 2 millas de la costa, ni transportar más personas de las indicadas en la ficha técnica del barco. Estas limitaciones existen para garantizar la seguridad de todos los navegantes.",
    regulationFuelIncluded:
      "En nuestros barcos sin licencia, la gasolina está incluida en el precio del alquiler. No tendrás que preocuparte por repostar ni por costes adicionales de combustible. El precio que ves es el precio final.",
    // Section B: Detailed comparison
    comparisonTitle: "Comparativa Detallada de Nuestros Barcos sin Licencia",
    comparisonIntro:
      "Disponemos de 4 embarcaciones sin licencia en el Puerto de Blanes, cada una con personalidad propia. Consulta la tabla para encontrar la que mejor se adapta a tu plan.",
    comparisonBoatName: "Barco",
    comparisonCapacity: "Capacidad",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideal para",
    comparisonPriceLow: "Precio 2h (baja)",
    comparisonPriceHigh: "Precio 2h (alta)",
    comparisonSolar450: "Tomar el sol con solarium amplio",
    comparisonRemus450: "Familias y parejas (el más popular)",
    comparisonAstec400: "Parejas, mejor precio por persona",
    comparisonAstec480: "Experiencia premium con bluetooth",
    // Section C: Testimonials
    testimonialsTitle: "Lo que Dicen Nuestros Clientes",
    testimonial1Name: "Familia Garcia, Madrid",
    testimonial1Text:
      "Alquilamos la Remus 450 para un día con los niños. Nos enseñaron a manejarla en 10 minutos y fondeamos en una cala preciosa donde hicimos snorkel. Los peques no pararon de saltar al agua. Repetiremos seguro.",
    testimonial1Context: "Familia con 2 niños, alquiler de 4 horas en julio",
    testimonial2Name: "Laura y Marc, Barcelona",
    testimonial2Text:
      "Fuimos al atardecer con la Solar 450 y fue una experiencia inolvidable. Ver la Costa Brava bañada en tonos dorados desde el mar, sin ruido de motor, fondeados frente a los acantilados... Romántico y muy fácil de manejar.",
    testimonial2Context: "Pareja, alquiler de 2 horas al atardecer en septiembre",
    testimonial3Name: "Grupo de Javier, Zaragoza",
    testimonial3Text:
      "Éramos 4 amigos y cogimos la Astec 480 con bluetooth. Nos recorrimos varias calas desde Blanes hacia el sur, pusimos música y paramos a bañar nos en aguas cristalinas. Mejor plan del verano sin duda.",
    testimonial3Context: "Grupo de 4 amigos, alquiler de 6 horas en agosto",
    testimonial4Name: "Sarah, Londres",
    testimonial4Text:
      "Estaba nerviosa porque nunca había llevado un barco, pero el equipo de Costa Brava Rent a Boat me explicó todo con paciencia. En 15 minutos ya navegaba sola. La sensación de libertad en el Mediterráneo es incomparable.",
    testimonial4Context: "Turista, primera vez en barco, alquiler de 3 horas en junio",
    // FAQ additions
    faqSpeedQuestion: "Qué velocidad alcanzan los barcos sin licencia?",
    faqSpeedAnswer:
      "Los barcos sin licencia con motor de 15 CV alcanzan una velocidad máxima de aproximadamente 12-15 nudos (unos 22-28 km/h). Es una velocidad cómoda y segura para navegar por la costa, fondear en calas y disfrutar del paisaje sin prisas.",
    faqChildrenQuestion: "Puedo llevar niños en un barco sin licencia?",
    faqChildrenAnswer:
      "Sí, los niños pueden ir a bordo sin restricción de edad. El conductor debe ser mayor de 18 años, pero los pasajeros pueden ser de cualquier edad. Todos nuestros barcos incluyen chalecos salvavidas de todas las tallas, incluidas las infantiles. Muchas familias eligen nuestros barcos sin licencia precisamente por su estabilidad y seguridad.",
    faqDistanceQuestion: "Qué distancia puedo recorrer sin licencia desde Blanes?",
    faqDistanceAnswer:
      "La normativa permite navegar hasta 2 millas náuticas (3,7 km) de la costa. Desde el Puerto de Blanes, esto te permite explorar numerosas calas hacia el norte (dirección Lloret de Mar) y hacia el sur (dirección Malgrat de Mar). En 2-3 horas puedes visitar varias calas, fondear para hacer snorkel y volver al puerto sin prisa.",
    // GSC 2026-05-18: FAQ long-tail. Atacan queries "alquiler barco sin carnet",
    // "sin experiencia previa", "barco familias". Pos actual: 4 en "alquiler
    // barco sin licencia costa brava". Target: subir a top 3 con más entities.
    faqCarnetQuestion: "Necesito carnet de barco para alquilar?",
    faqCarnetAnswer:
      "No necesitas ningún carnet ni titulación náutica para los barcos sin licencia hasta 15 CV. Solo necesitas tener 18 años cumplidos, un documento de identidad válido y recibir el briefing de seguridad de 15 minutos que damos antes de zarpar. No hay que hacer ningún curso, examen ni trámite previo. Por eso muchos clientes nos buscan como \"alquiler barco sin carnet\" o \"alquiler barco sin titulación\": es el mismo producto.",
    faqExperienceQuestion: "Y si nunca he conducido un barco?",
    faqExperienceAnswer:
      "Es lo más habitual entre nuestros clientes. Los barcos sin licencia están diseñados precisamente para personas sin experiencia previa: controles intuitivos, motor de baja potencia (15 CV), navegación a 5 nudos (velocidad de paseo) y zona protegida costera. En el briefing de 15 minutos te enseñamos a maniobrar el barco en el puerto, fondear, usar la radio VHF y volver al amarre. Hasta hoy ningún cliente ha tenido problemas para manejar el barco después del briefing.",
    faqGroupSizeQuestion: "Cuánta gente cabe en un barco sin licencia?",
    faqGroupSizeAnswer:
      "Nuestros 4 barcos sin licencia tienen capacidad de 4 a 5 personas (adultos y niños cuentan igual). Remus 450 es ideal para parejas o familias pequeñas, y Solar 450, Remus 450 II y Astec 480 admiten hasta 5 personas. Si necesitas 6 o 7 plazas, mira los barcos con licencia (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) o la Excursión Privada con patrón. El precio es por barco, no por persona, así que cuanta más gente, más económico sale por cabeza.",
    // Fase 2 SEO 2026-07-24: 3 FAQ que espejan las queries exactas de búsqueda
    // (qué barco / cuánto cuesta por horas / mal tiempo). Alimentan el
    // FAQSection visible y el FAQPage JSON-LD (faqItems en la página).
    faqWhichBoatQuestion: "¿Qué barco puedo llevar sin licencia?",
    faqWhichBoatAnswer:
      "En España puedes gobernar sin ninguna titulación una embarcación de hasta 5 metros de eslora y motor de hasta 15 CV (11 kW), según el Real Decreto 875/2014. Nuestros 4 barcos sin licencia (Solar 450, Remus 450, Remus 450 II y Astec 480) cumplen ese límite: hasta 5 personas, gasolina incluida y sin carnet. Solo necesitas ser mayor de 18 años y hacer el briefing de 15 minutos antes de zarpar.",
    faqPriceQuestion: "¿Cuánto cuesta alquilar un barco sin licencia por horas?",
    faqPriceAnswer:
      "El precio arranca en 85€/h con la gasolina incluida. Trabajamos por franjas: 1 hora desde 85€, 2 horas desde 135€ y medio día (4 horas) desde 180€ en temporada baja. La tarifa sube en temporada alta y los fines de semana. No hay comisiones de plataforma ni coste extra de combustible: el precio que reservas es el precio final.",
    faqWeatherQuestion: "¿Qué pasa si hace mal tiempo?",
    faqWeatherAnswer:
      "Si suspendemos nosotros la salida por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. El criterio de suspensión es objetivo: aviso costero oficial de AEMET para la zona en la franja horaria de tu alquiler, viento sostenido o rachas superiores a 20 nudos, o la decisión de nuestro personal por motivos de seguridad. Con la Garantía de mal tiempo decides tú: si la previsión de AEMET publicada la víspera indica aviso costero o viento de 15 nudos o más para tu franja, puedes cancelar hasta la hora de salida con devolución íntegra (excluido el precio de la propia garantía), aunque la salida fuera posible. Sin la garantía, si la salida es posible y prefieres no venir, no hay devolución.",
    // Section: HowTo (added 2026-05-21 to rescue ranking drop pos 13→18).
    // Long-tail "cómo alquilar barco sin licencia" + HowTo rich result.
    howToTitle: "Cómo alquilar un barco sin licencia en Blanes (5 pasos)",
    howToIntro:
      "Alquilar un barco sin licencia en el Puerto de Blanes es más sencillo de lo que parece. Estos son los 5 pasos del proceso, desde la reserva hasta la devolución, para que sepas exactamente qué esperar el día de tu salida.",
    howToStep1Title: "1. Elige tu barco y horario",
    howToStep1Text:
      "Consulta nuestra flota sin licencia (Solar 450, Remus 450, Remus 450 II y Astec 480) y elige el barco que mejor encaja con tu grupo. Reserva por WhatsApp (+34 611 500 372) o desde la web indicando fecha, hora y número de personas. Confirmamos disponibilidad en menos de 2 horas.",
    howToStep2Title: "2. Llega al Puerto de Blanes 30 min antes",
    howToStep2Text:
      "Nuestra base está en el Puerto de Blanes (Girona), accesible en coche desde Barcelona (1h), Lloret de Mar (15 min) o Tossa de Mar (30 min). Parking gratuito en la zona portuaria. Trae el DNI o pasaporte del conductor (mayor de 18 años) y la fianza de 200€ (tarjeta o efectivo, se devuelve íntegra).",
    howToStep3Title: "3. Briefing de seguridad (15 minutos)",
    howToStep3Text:
      "Antes de zarpar, nuestro equipo local te enseña a manejar el barco en el puerto: arrancar y parar el motor, maniobrar a baja velocidad, fondear en cala, usar la radio VHF y volver al amarre. Resolvemos todas tus dudas. No necesitas experiencia previa: el briefing está pensado para principiantes.",
    howToStep4Title: "4. Navega por las calas de la Costa Brava",
    howToStep4Text:
      "Sales del Puerto de Blanes con gasolina incluida y rumbo libre dentro del límite de 2 millas náuticas. Las calas más populares: Sa Palomera, Sant Francesc, Cala Treumal, Santa Cristina y Sa Boadella, hasta Playa de Fenals (Lloret de Mar). Fondea donde quieras, baña, haz snorkel y vuelve a tu ritmo.",
    howToStep5Title: "5. Devuelve el barco y recoge tu fianza",
    howToStep5Text:
      "Regresa al Puerto de Blanes a la hora pactada. Nuestro equipo revisa el barco (5 min) y, si todo está correcto, te devolvemos la fianza de 200€ al instante. Sin trámites, sin comisiones extra. El precio que reservaste es el precio final.",
    howToDurationLabel: "Duración del proceso",
    howToDurationValue: "Reserva 5 min · briefing 15 min · navegación libre",
    howToCostLabel: "Coste desde",
    howToCostValue: "85€/h con gasolina incluida",
    // Section: vs marketplaces (added 2026-05-21).
    // Responde al ALERT-2026-04-24-A: marketplaces bajaron precio floor 80€→55€/día.
    // Framing positivo, sin nombrar competidores. Defiende el snippet de precio.
    vsMarketplacesTitle: "Por qué alquilar directo en Blanes en lugar de un marketplace",
    vsMarketplacesIntro:
      "Algunos marketplaces anuncian barcos sin licencia en la Costa Brava desde 55€/día. Suena barato, pero el precio que ves no es el precio que pagas. Esto es lo que cambia cuando reservas directamente con nosotros frente a una plataforma intermediaria.",
    vsMarketplacesCol1: "Reservando aquí (directo)",
    vsMarketplacesCol2: "Marketplaces intermediarios",
    vsMarketplacesRow1Label: "Gasolina",
    vsMarketplacesRow1Direct: "Incluida en el precio",
    vsMarketplacesRow1Market: "Aparte (suele añadir 25-50€)",
    vsMarketplacesRow2Label: "Comisión de plataforma",
    vsMarketplacesRow2Direct: "0€: pagas al armador",
    vsMarketplacesRow2Market: "5-15% sobre el total",
    vsMarketplacesRow3Label: "Briefing de seguridad",
    vsMarketplacesRow3Direct: "Equipo local en 8 idiomas (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Variable según armador, normalmente solo español",
    vsMarketplacesRow4Label: "Soporte el día de la salida",
    vsMarketplacesRow4Direct: "WhatsApp directo con el equipo en puerto",
    vsMarketplacesRow4Market: "Soporte por email del marketplace, no del armador",
    vsMarketplacesRow5Label: "Cancelación",
    vsMarketplacesRow5Direct: "Cambio de fecha gratis hasta 7 días antes",
    vsMarketplacesRow5Market: "Política del marketplace + tarifa del armador",
    vsMarketplacesConclusion:
      "El precio final con marketplace suele ser un 20-35% mayor que el anunciado una vez sumas gasolina, comisión y extras. Nuestros 85€/h incluyen ya todo: gasolina, equipamiento, briefing, seguro de responsabilidad civil y soporte en puerto.",
  },
  categoryLicensed: {
    heroTitle: "Alquiler de lanchas sin patrón en Blanes",
    heroSubtitle: "Pilota tú hasta Tossa de Mar con tu Licencia de Navegación, desde {price} EUR las 2 horas.",
    heroSecondaryCta: "¿Sin título? Excursión con patrón",
    heroImageAlt: "Lancha en aguas turquesa bajo la muralla de Tossa de Mar",
    heroDescription:
      "Tres lanchas con licencia de 80 a 115 CV en el Puerto de Blanes. Tú al timón con tu Licencia de Navegación o título extranjero equivalente, que verificamos online antes de tu viaje. Desde 175 EUR las 2 horas.",
    badgeLicense: "Basta la Licencia de Navegación",
    badgePower: "80-115 CV",
    badgeCapacity: "6-7 personas",
    whatAreTitle: "¿Qué es una lancha con licencia?",
    advancedNavigation: "Más potencia, más radio",
    advancedNavigationDesc:
      "Nuestras lanchas montan motores de 80 a 115 CV, frente a los 15 CV de un barco de iniciación. Eso se traduce en velocidad de crucero real y en llegar a calas que quedan fuera del alcance de un barco pequeño.",
    greaterFreedom: "Tú decides el rumbo",
    greaterFreedomDesc:
      "Sin patrón a bordo, el plan lo marcas tú dentro de la zona que permite tu titulación: madrugar para fondear casi en solitario en Santa Cristina, comer frente a Fenals o plantarte en Tossa a media mañana.",
    professionalEquipment: "Equipamiento completo",
    professionalEquipmentDesc:
      "Equipo de seguridad homologado, toldo para la sombra, ducha y escalera de baño. Cada lancha se revisa entre salida y salida, y antes de zarpar repasamos contigo el manejo en el briefing técnico.",
    superiorPerformance: "Pensadas para la jornada entera",
    superiorPerformanceDesc:
      "Con 6 y 7 plazas y autonomía para el día completo, son la opción de grupos y familias que quieren ruta de verdad: por horas, medio día o jornada completa.",
    synonymsTitle: "¿Lancha, motora o barco con licencia? Es lo mismo",
    synonymsBody:
      "En la Costa Brava se les llama de las tres formas: lancha, motora o barco con licencia. Son embarcaciones de motor de más de 15 CV que exigen titulación náutica. Y alquilar sin patrón significa exactamente eso: que no llevas patrón contratado porque el patrón eres tú.",
    routeTitle: "De Blanes a Tossa pilotando tú: la ruta",
    routeIntro:
      "Sales del Puerto de Blanes y en un cuarto de hora estás frente a Lloret de Mar. Desde ahí la costa se abre en calas hasta la bahía de Tossa de Mar, con su castillo sobre el mar: 30-45 minutos de trayecto con cualquiera de nuestras lanchas.",
    routeStopLloret: "Lloret de Mar y la playa de Fenals: a 15 minutos del puerto",
    routeStopSantaCristina: "Cala Santa Cristina y Cala Treumal: fondeo tranquilo entre Blanes y Lloret",
    routeStopCanyelles: "Cala Canyelles: la última parada antes del tramo de acantilados hacia Tossa",
    routeStopTossa: "Tossa de Mar: bahía con castillo medieval, a 30-45 minutos pilotando",
    requirementsTitle: "Requisitos y Titulaciones",
    acceptedLicenses: "Titulaciones Aceptadas",
    licenciaNavegacion: "Licencia de Navegación (LN): la titulación mínima, basta para toda nuestra flota",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Capitán de Yate",
    icc: "ICC (Certificado Internacional)",
    euEquivalent: "Licencias equivalentes UE",
    verifierLead: "¿Título de otro país? Compruébalo aquí en 30 segundos:",
    additionalRequirements: "Requisitos Adicionales",
    minAge: "Edad mínima: 18 años",
    validId: "Documento de identidad válido",
    validLicense: "Titulación náutica en vigor (trae el original)",
    deposit: "Fianza: 500€ (se devuelve)",
    technicalBriefing: "Briefing técnico incluido",
    fleetTitle: "Nuestra Flota Con Licencia",
    comparisonTitle: "¿Qué lancha elijo? Comparativa rápida",
    comparisonIntro:
      "Las tres salen del Puerto de Blanes y se manejan con la Licencia de Navegación. Cambian la potencia, las plazas y el carácter: esta tabla lo resume con el precio de 2 horas por temporada.",
    comparisonBoatName: "Lancha",
    comparisonCapacity: "Plazas",
    comparisonEngine: "Motor",
    comparisonBestFor: "Ideal para",
    comparisonPriceLow: "2h temporada baja",
    comparisonPriceHigh: "2h agosto",
    comparisonMingolla: "Estrenarse con lancha: ágil, fácil y la más económica",
    comparisonTrimarchi: "Carácter deportivo italiano para rutas con ritmo",
    comparisonPacific: "Grupos de 7: la más grande y estable de las tres",
    regulationTitle: "Lo que dice la normativa",
    regulationIntro:
      "Desde el RD 875/2014, manejar una embarcación de recreo de más de 15 CV exige titulación náutica oficial. Nuestras tres lanchas superan ese umbral, así que para alquilarlas sin patrón necesitas tu título en vigor: con la Licencia de Navegación ya puedes llevar toda nuestra flota.",
    regulationForeign:
      "Si tu título es de otro país del EEE se aplica la reciprocidad europea, y también aceptamos el ICC internacional. Tráelo en original el día de la salida junto con tu documento de identidad.",
    regulationFuelDeposit:
      "La gasolina no está incluida: se paga aparte según el consumo real. La fianza es de 500 EUR y se devuelve al finalizar si el barco vuelve como salió.",
    howToTitle: "Cómo alquilar una lancha sin patrón en Blanes",
    howToIntro:
      "Del primer mensaje a estar navegando hay cinco pasos y ninguno requiere pago online: reservas, verificas tu título y pagas en el puerto el día de la salida.",
    howToStep1Title: "Elige lancha y franja",
    howToStep1Text:
      "Compara las tres lanchas de la tabla y decide cuántas horas quieres: 2 horas, medio día o jornada completa. Escríbenos por WhatsApp o reserva desde la web.",
    howToStep2Title: "Verifica tu titulación",
    howToStep2Text:
      "Usa el verificador online de esta página: seleccionas tu país y tu título y sabes al momento si vale. La Licencia de Navegación española ya cubre toda la flota.",
    howToStep3Title: "Ven al Puerto de Blanes",
    howToStep3Text:
      "El día de la salida trae el título original, tu documento de identidad y la fianza de 500 EUR. El pago del alquiler se hace en el puerto, sin pasarelas online.",
    howToStep4Title: "Briefing y rumbo a Tossa",
    howToStep4Text:
      "Repasamos contigo el barco y la zona de navegación en unos minutos y sales pilotando: Lloret queda a 15 minutos y Tossa de Mar a 30-45.",
    howToStep5Title: "Devuelve y recupera la fianza",
    howToStep5Text:
      "Vuelve a la hora acordada, ajustamos la gasolina según el consumo real y te devolvemos la fianza en el momento si todo está en orden.",
    vsMarketplacesTitle: "Reservar directo o por plataforma",
    vsMarketplacesIntro:
      "Nuestras lanchas también aparecen en portales de alquiler. El barco y el puerto son los mismos; lo que cambia es con quién tratas antes y durante tu salida.",
    vsMarketplacesCol1: "Directo con nosotros",
    vsMarketplacesCol2: "A través de plataforma",
    vsMarketplacesRow1Label: "Con quién hablas",
    vsMarketplacesRow1Direct: "Con los armadores por WhatsApp, del primer mensaje a la entrega",
    vsMarketplacesRow1Market: "Con la mensajería del portal y sus tiempos de respuesta",
    vsMarketplacesRow2Label: "Tu titulación extranjera",
    vsMarketplacesRow2Direct: "La verificamos online antes de reservar",
    vsMarketplacesRow2Market: "Se comprueba el día de la salida en el puerto",
    vsMarketplacesRow3Label: "Garantía de mal tiempo",
    vsMarketplacesRow3Direct: "Opcional: si el parte de la víspera da 15 nudos o aviso, cancelas y te devolvemos todo",
    vsMarketplacesRow3Market: "Según las condiciones de cada portal",
    vsMarketplacesRow4Label: "Cambios de fecha",
    vsMarketplacesRow4Direct: "Gratis hasta 7 días antes, hablando directamente con nosotros",
    vsMarketplacesRow4Market: "Gestionados a través del intermediario",
    vsMarketplacesConclusion:
      "Mismo barco y mismo puerto: reservando directo hablas con quien te entrega la lancha, dejas tu titulación verificada antes de venir y puedes añadir la Garantía de mal tiempo.",
    faqSinPatronQuestion: "¿Puedo alquilar un barco sin patrón en la Costa Brava?",
    faqSinPatronAnswer:
      "Sí. Nuestras tres lanchas se alquilan sin patrón: el patrón eres tú con tu Licencia de Navegación o cualquier título superior en vigor. Y si prefieres no pilotar, tenemos una excursión privada con patrón profesional.",
    faqTossaQuestion: "¿Puedo llegar a Tossa de Mar pilotando yo desde Blanes?",
    faqTossaAnswer:
      "Sí. Desde el Puerto de Blanes se llega a la bahía de Tossa de Mar en 30-45 minutos con cualquiera de nuestras lanchas con licencia.",
    faqLanchaQuestion: "¿Qué lanchas puedo alquilar en Blanes y para cuántas personas?",
    faqLanchaAnswer:
      "Tres lanchas de 80 a 115 CV: la Mingolla Brava 19 para 6 personas, la Trimarchi 57S para 7 y la Pacific Craft 625 para 7. Todas salen del Puerto de Blanes por horas, medio día o día completo.",
    faqTitulacionQuestion: "¿Qué titulación mínima necesito? ¿Basta la Licencia de Navegación?",
    faqTitulacionAnswer:
      "Sí, la Licencia de Navegación (el titulín) basta para toda nuestra flota con licencia. También valen el PNB, el PER y cualquier título superior, además de los equivalentes de la UE.",
    faqForeignLicenseQuestion: "¿Vale mi licencia extranjera (Permis Cotier, SBF See, ICC)?",
    faqForeignLicenseAnswer:
      "Sí, aceptamos títulos extranjeros equivalentes: el Permis Cotier francés, el SBF See alemán, el ICC internacional y los equivalentes de países del EEE. Compruébalo en el verificador online de esta página y trae el título original el día de la salida.",
    faqPriceQuestion: "¿Cuánto cuesta alquilar una lancha por horas en Blanes?",
    faqPriceAnswer:
      "Desde 175 EUR las 2 horas en temporada baja, y desde 210 EUR en agosto según la lancha. El medio día y el día completo tienen tarifas propias por temporada: la tabla comparativa de esta página y la página de precios muestran el detalle. La gasolina se paga aparte.",
    faqFuelQuestion: "¿La gasolina está incluida en los barcos con licencia?",
    faqFuelAnswer:
      "No. En las lanchas con licencia la gasolina se paga aparte según el consumo real de la salida. El seguro y el equipo de seguridad sí están incluidos siempre.",
    faqDepositQuestion: "¿Cómo funciona la fianza de 500 euros?",
    faqDepositAnswer:
      "Se deposita el día de la salida y se devuelve íntegra al devolver la lancha en el mismo estado en que salió. Existe también una cobertura opcional de fianza reducida si prefieres bloquear menos importe.",
    faqWeatherQuestion: "¿Qué pasa si hace mal tiempo el día del alquiler?",
    faqWeatherAnswer:
      "Puedes cambiar la fecha gratis hasta 7 días antes de la salida. Si suspendemos nosotros por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo decides tú: si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, cancelas y te devolvemos todo lo pagado por el alquiler, excluido el precio de la garantía.",
    faqCrossLinkLabel: "Ver las lanchas con licencia",
    crossLinkFromFree: "¿Tienes titulación? Lanchas de 80 a 115 CV hasta Tossa",
    linksTitle: "Sigue explorando",
    linksBlanes: "Puerto de Blanes: el punto de salida",
    linksTossa: "Alquiler de barco en Tossa de Mar",
    linksBlogTossa: "La ruta Blanes a Tossa paso a paso",
    linksPricing: "Precios por temporada y duración",
    linksNoLicense: "¿Sin titulación? Sal con patrón",
    linksSkipper: "¿Prefieres patrón? Excursión privada con capitán",
    ctaTitle: "¿Tienes el título? La lancha te espera en Blanes",
    ctaDescription:
      "Cuéntanos día, horas y cuántos sois y te confirmamos disponibilidad al momento. Sin pago online: reservas por WhatsApp y pagas en el puerto.",
    ctaButton: "Reservar mi lancha",
  },
  blogPage: {
    title: "Blog de Navegación",
    subtitle:
      "Guías, consejos y destinos para disfrutar al máximo de tu experiencia en barco por la Costa Brava",
    breadcrumbHome: "Inicio",
    breadcrumbBlog: "Blog",
    article: "artículo",
    articles: "artículos",
    inCategory: "en",
    filterPlaceholder: "Filtrar por categoría",
    allCategories: "Todas las categorías",
    searchPlaceholder: "Buscar artículos",
    noArticles: "No hay artículos en esta categoría",
    errorTitle: "Error al cargar artículos",
    errorDescription:
      "No pudimos cargar los artículos del blog en este momento. Por favor, intenta de nuevo más tarde.",
    retry: "Reintentar",
    prevPage: "Página anterior",
    nextPage: "Página siguiente",
    goToPage: "Ir a página",
    featuredArticle: "Destacado",
    readMore: "Leer artículo",
    minRead: "min de lectura",
    ctaBanner: "Ya sabes que barco quieres? Reserva desde 75\u20AC/h",
    ctaBannerButton: "Reservar ahora",
  },
  blogDetail: {
    breadcrumbHome: "Inicio",
    breadcrumbBlog: "Blog",
    backToBlog: "Volver al Blog",
    relatedArticles: "Artículos Relacionados",
    readMore: "Leer más",
    notFoundTitle: "Artículo no encontrado",
    notFoundDescription: "El artículo que buscas no existe o ha sido eliminado.",
    shareArticle: "Compartir este artículo",
    copyLink: "Copiar enlace",
    linkCopied: "Copiado!",
    share: "Compartir",
    minRead: "min de lectura",
    previousArticle: "Artículo anterior",
    nextArticle: "Siguiente artículo",
    newsletterTitle: "Guía gratuita de calas secretas",
    newsletterSubtitle: "Recibe nuestra guía con las mejores calas accesibles solo en barco",
    newsletterPlaceholder: "Tu email",
    newsletterButton: "Enviar",
    newsletterSuccess: "Guía enviada. Revisa tu email.",
    newsletterError: "Error al enviar. Inténtalo de nuevo.",
    tableOfContents: "Índice",
    ctaTitle: "Listo para tu aventura?",
    ctaSubtitle: "Alquila una lancha con el titulín o sal con patrón desde el Puerto de Blanes",
    ctaBookNow: "Reservar ahora",
    ctaWhatsApp: "Preguntar por WhatsApp",
    relatedDestinationsTitle: "Destinos relacionados",
    relatedBlanesName: "Blanes",
    relatedBlanesDesc: "Puerto base. Lanchas con licencia y excursión con patrón.",
    relatedLloretName: "Lloret de Mar",
    relatedLloretDesc: "Calas y playas a 25 min en barco desde Blanes.",
    relatedTossaName: "Tossa de Mar",
    relatedTossaDesc: "Vila Vella medieval y las mejores calas de la Costa Brava.",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Encontrar mi barco",
  },
  socialProof: {
    googleReviews: "en Google",
    happyCustomers: "clientes satisfechos",
    since2020: "Desde 2020 en Blanes",
  },

  comparison: {
    title: "¿Tienes titulación náutica?",
    subtitle:
      "Tres formas de salir a navegar desde el puerto de Blanes, tengas título o no.",
    // Card 1 — the licensed fleet (leads the block since the 2026 pivot)
    withLicense: "Sí, tengo título",
    withLicenseDesc: "Pilotas tú. Más potencia, más alcance y rumbo libre hasta Tossa de Mar.",
    licenseRequired: "Basta la Licencia de Navegación",
    licenseFeature1: "Lanchas potentes de hasta {maxHP}CV",
    licenseFeature2: "Hasta 7 plazas y mayor autonomía",
    licenseFeature3: "Tossa de Mar en 30-45 minutos",
    licenseFeature4: "Verificamos títulos extranjeros online",
    // Card 2 — the titulín pack (course + rental)
    titulin: "Aún no, quiero sacármelo",
    titulinDesc:
      "El titulín es el título náutico de iniciación. Con él pilotas nuestras lanchas con licencia, y lo expiden escuelas náuticas autorizadas.",
    titulinBadge: "Se saca en 1 día, sin examen",
    titulinFeature1: "2 horas de teoría y 4 de prácticas a bordo",
    titulinFeature2: "Sin examen, licencia física en unas 2 semanas",
    titulinFeature3: "No caduca y es válida en toda España",
    titulinFeature4: "Con él llevas nuestras tres lanchas con licencia",
    titulinCta: "Cómo funciona",
    // Card 3 — captained excursion (no title needed, ever)
    captained: "No, y prefiero no llevar el timón",
    captainedDesc:
      "Un patrón profesional os lleva a calas y cuevas entre Blanes y Tossa mientras vosotros disfrutáis.",
    captainedBadge: "Sin título ni experiencia",
    captainedFeature1: "Patrón profesional a bordo",
    captainedFeature2: "Nadie a bordo necesita titulación",
    captainedFeature3: "Hasta 6 personas, con parada de baño",
    captainedFeature4: "La nueva ley no le afecta",
    captainedCta: "Ver la excursión",
    // Temporary banner — self-retires on 2026-10-01 (RD 1188/2025)
    licenseFreeBannerTitle: "¿Aún sin título? Hasta el 30 de septiembre de 2026",
    licenseFreeBannerBody:
      "El RD 1188/2025 exige título náutico a todo arrendatario a partir del 1 de octubre de 2026. Hasta entonces, nuestros barcos sin titulación se alquilan como siempre, con gasolina incluida.",
    licenseFreeBannerCta: "Ver barcos sin licencia",
    fromPrice: "Desde",
    compare: "Comparar barcos",
    tableCapacity: "Capacidad",
    tableLicense: "Licencia",
    tableEngine: "Motor",
    tableDuration: "Duración",
    tablePriceFrom: "Precio desde",
    tablePricePerPerson: "Precio/persona desde",
    tableRating: "Valoración",
    tableFuelIncluded: "Gasolina incluida",
    tableYes: "Sí",
    tableNo: "No",
    viewBoats: "Ver barcos",
    viewAll: "Ver todos",
  },

  socialProofToast: {
    booked: "Reservó",
    forPeople: "para {n} personas",
    from: "de",
    minutesAgo: "Hace {n} min",
    hoursAgo: "Hace {n}h",
    daysAgo: "Hace {n} días",
    recently: "Recientemente",
  },

  pricing: {
    save: "Ahorra",
    highSeason: "Temp. alta",
    depositLabel: "Fianza",
    depositRefundable: "reembolsable",
    payAtPort: "Se paga y devuelve en el puerto",
  },

  priceSummary: {
    base: "Base",
    extras: "Extras",
    discount: "Descuento",
    total: "Total",
    seeDetails: "Ver detalle",
  },

  recommendation: {
    howManyPeople: "¿Cuántas personas sois?",
    people: "personas",
    recommendedForYou: "Recomendado para ti",
    bestFor: "Ideal para {n} personas",
    all: "Todos",
    licenseFilter: "Licencia",
    withoutLicense: "No necesitas licencia",
    withLicense: "Licencia requerida",
  },

  boatQuiz: {
    dialogTitle: "Quiz para encontrar tu barco",
    title: "Encuentra tu barco ideal",
    subtitle: "Responde 3 preguntas y te recomendamos el barco perfecto",
    q1: "¿Cuántas personas sois?",
    q1options: ["2 personas", "3-4 personas", "5 personas", "6+ personas"],
    q2: "¿Cuánto tiempo quieres navegar?",
    q2options: ["1-2 horas", "3-4 horas (medio día)", "6-8 horas (día completo)"],
    q3: "¿Cuál es tu presupuesto?",
    q3options: ["Económico", "Medio (100-200€)", "Sin límite"],
    result: "Tu barco ideal es...",
    bestMatch: "Mejor opción",
    alsoConsider: "También puedes considerar",
    bookNow: "Reservar ahora",
    viewDetails: "Ver detalles",
    back: "Atrás",
    restart: "Empezar de nuevo",
    people: "personas",
    noMatchTitle: "No encontramos una coincidencia exacta",
    noMatchCta: "Escríbenos por WhatsApp",
    reasons: {
      "astec-400": "Perfecto para parejas. El mejor precio por persona de toda la flota.",
      "solar-450": "Gran solárium para tomar el sol. Ideal para disfrutar de las calas.",
      "remus-450": "Estable y fácil de manejar. Excelente para familias.",
      "remus-450-ii":
        "Hermana del Remus 450, lista cuando el primero está reservado. Misma estabilidad, mismo plan.",
      "astec-480": "La opción premium sin licencia. Bluetooth y más espacio.",
      "mingolla-brava-19": "Espaciosa para grupos. Ducha y mesa para comer a bordo.",
      "trimarchi-57s": "Potente y rápida. Llega a Tossa de Mar en 30 minutos.",
      "pacific-craft-625": "La más grande, lujosa y completa. Para disfrutar sin igual.",
      "excursion-privada":
        "Día completo sin preocupaciones. Patrón profesional, calas secretas y máxima comodidad.",
    },
  },

  reviewSummary: {
    title: "Resumen de tu reserva",
    modify: "Modificar",
    modifyShort: "Editar",
    schedule: "Horario",
  },

  endowment: {
    yourTripIn: "Tu viaje en {boat}",
    customizeExperience: "Personaliza tu experiencia",
    confirmYourBooking: "Confirma tu reserva",
    yourPrice: "Tu precio",
    yourTrip: "Tu viaje",
    yourExperience: "Tu experiencia",
    confirmStep: "Confirmar",
    yourBoat: "Tu {boat}",
  },

  bookingTrust: {
    customers: "5000+ clientes",
    rating: "4.8 Google",
    confirmation: "Respuesta en menos de 2 horas",
    securePayment: "Reserva segura",
    insuranceIncluded: "Seguro incluido",
    replyTime: "Respondemos en <2h por WhatsApp",
  },

  homeHowTo: {
    name: "Cómo alquilar un barco en Blanes, Costa Brava",
    description: "Guía paso a paso para alquilar un barco en Blanes: comprueba tu titulación, elige barco y reserva.",
    steps: [
      { name: "Comprueba tu titulación", text: "La Licencia de Navegación basta para toda la flota con licencia, y los títulos extranjeros equivalentes (ICC, Permis Côtier, SBF See) se verifican gratis online antes de reservar. Sin título, reserva la excursión privada con patrón, que no lo necesita." },
      { name: "Elige tu barco", text: "Lanchas con licencia de 80-115 CV que pilotas tú, o excursión privada con patrón profesional. La gasolina se paga aparte." },
      { name: "Selecciona fecha y horario", text: "Elige fecha, hora de inicio y duración. Disponible de abril a octubre, 09:00-20:00." },
      { name: "Confirma tu reserva", text: "Reserva por WhatsApp (+34 611 500 372) o en la web. Si pilotas tú, trae el título original el día de la salida." },
      { name: "Briefing y a navegar", text: "Briefing de seguridad en el Puerto de Blanes y rumbo libre a las calas y hasta Tossa de Mar." },
    ],
  },
  faqPreview: {
    title: "Preguntas frecuentes",
    subtitle: "Las respuestas que buscas, sin letra pequeña",
    viewAll: "Ver todas las preguntas frecuentes",
    items: [
      {
        id: "normativa2026",
        question: "¿Es verdad que en 2026 se acaba el alquiler de barcos sin licencia?",
        answer:
          "Sí, cambió la ley: el RD 1188/2025 exige un título náutico para alquilar cualquier embarcación a motor desde el 1 de octubre de 2026, y desde esa fecha ya no alquilamos barcos sin licencia. Basta la Licencia de Navegación (titulín), que se saca en 1 día sin examen, o cualquier título superior o extranjero equivalente. La excursión con patrón no se ve afectada: ahí el barco lo gobierna un profesional.",
      },
      {
        id: "titulin",
        question: "¿Qué es el titulín y cómo me lo saco?",
        answer:
          "El titulín es la Licencia de Navegación: el título náutico más rápido de España. Se consigue en un día con 2 horas de teoría y 4 de prácticas a bordo, sin examen, y no caduca. Permite llevar barcos de hasta 6 metros, de día y hasta 2 millas de un abrigo: en nuestra flota cubre la Mingolla Brava 19, la Trimarchi 57S y la Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "¿Cuáles son los precios del alquiler?",
        answer:
          "Barcos con licencia desde {licBaja2h}€ las 2 horas en temporada baja, sin gasolina incluida (2h, 4h, 8h). Excursión privada con patrón desde {excursionBaja2h}€ las 2 horas. Los precios varían según temporada (julio/agosto) y embarcación.",
      },
      {
        id: "sin-licencia",
        question: "¿Puedo alquilar un barco sin tener licencia náutica?",
        answer:
          "Desde el 1 de octubre de 2026, no: el RD 1188/2025 exige título a todo arrendatario de un barco a motor. La Licencia de Navegación (titulín) se saca en un día, sin examen, en una escuela náutica autorizada. Si prefieres no titularte, la excursión con patrón no requiere título.",
      },
      {
        id: "incluye",
        question: "¿Qué está incluido en el precio?",
        answer:
          "Incluido en todos los alquileres: embarcación equipada, chalecos salvavidas, kit de seguridad, ancla, escalera de baño, instrucciones de uso y seguro básico. La gasolina se paga aparte según el consumo.",
      },
      {
        id: "cancelacion",
        question: "¿Cuál es la política de cancelación?",
        answer:
          "Cambio de fecha gratuito hasta 7 días antes de la salida (sujeto a disponibilidad). Si cancelamos nosotros por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo contratada puedes además cancelar tú con devolución íntegra (excluido el precio de la propia garantía) si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, aunque la salida fuera posible. Fuera de esos supuestos, las reservas confirmadas con depósito no se devuelven en dinero.",
      },
      {
        id: "mal-tiempo",
        question: "¿Qué pasa si hace mal tiempo?",
        answer:
          "Si suspendemos nosotros la salida por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. El criterio de suspensión es objetivo: aviso costero oficial de AEMET para la zona en la franja horaria de tu alquiler, viento sostenido o rachas superiores a 20 nudos, o la decisión de nuestro personal por motivos de seguridad. Con la Garantía de mal tiempo decides tú: si la previsión de AEMET publicada la víspera indica aviso costero o viento de 15 nudos o más para tu franja, puedes cancelar hasta la hora de salida con devolución íntegra (excluido el precio de la propia garantía), aunque la salida fuera posible. Sin la garantía, si la salida es posible y prefieres no venir, no hay devolución.",
      },
      {
        id: "experiencia",
        question: "¿Necesito experiencia previa?",
        answer:
          "No hace falta más experiencia que la del titulín, que incluye prácticas. Antes de zarpar te damos una explicación completa del barco (10-15 min), y si prefieres no llevar el timón, sales con patrón.",
      },
      {
        id: "comida-bebida",
        question: "¿Puedo llevar comida y bebida?",
        answer:
          "¡Por supuesto! Puedes traer tu propia comida, bebidas y snacks. Tenemos nevera a bordo. Solo pedimos que no se use cristal por seguridad.",
      },
      {
        id: "fianza",
        question: "¿Qué es la fianza y cuándo se devuelve?",
        answer:
          "La fianza es un depósito de seguridad (200-500€ según el barco) que se paga en el puerto antes de salir y se devuelve íntegramente al regresar si el barco está en buen estado.",
      },
      {
        id: "equipamiento-seguridad",
        question: "¿Qué equipamiento de seguridad incluye?",
        answer:
          "Todos nuestros barcos incluyen chalecos salvavidas para todos los pasajeros, botiquín de primeros auxilios, extintor, ancla, y kit de señalización según normativa.",
      },
      {
        id: "descuentos",
        question: "¿Hay descuentos para grupos o reservas anticipadas?",
        answer:
          "El precio que ves ya es el final: no trabajamos con códigos de descuento. Las salidas de día completo salen mejor de precio por hora que las de medio día, y para grupos grandes te preparamos un presupuesto por WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "¿Hasta dónde puedo navegar?",
        answer:
          "Al norte, hasta Sant Feliu de Guíxols; al sur, sin límite. Te recomendamos las calas de Sa Forcanera, Cala Bona y Cala Sant Francesc.",
      },
      // Comparative questions
      {
        id: "diferencia-licencia",
        question: "¿Cuál es la diferencia entre barcos sin licencia y con licencia?",
        answer:
          "Hasta el 30 de septiembre de 2026 alquilábamos barcos sin licencia de hasta 15 CV y 4-5 plazas. Desde el 1 de octubre de 2026 la ley exige título para alquilar, así que alquilamos nuestras lanchas con licencia: motores de 80-115 CV, hasta 7 personas y autonomía para llegar a Tossa de Mar, desde {licBaja2h}€ (gasolina no incluida). Basta la Licencia de Navegación, que se saca en 1 día sin examen.",
      },
      {
        id: "precio-blanes-vs-lloret",
        question: "¿Es más barato alquilar un barco en Blanes o en Lloret de Mar?",
        answer:
          "Operamos desde el Puerto de Blanes con nuestra propia flota: lanchas con licencia desde {licBaja2h}€ las 2 horas en temporada baja y excursión privada con patrón. Al no depender de intermediarios, ofrecemos precios más competitivos que otras localidades como Lloret de Mar o Tossa de Mar.",
      },
      {
        id: "barco-grupo-grande",
        question: "¿Qué barco me recomendáis para un grupo grande?",
        answer:
          "Para grupos grandes recomendamos el Pacific Craft 625 (hasta 7 personas, con licencia) o nuestra Excursión Privada con patrón (hasta 6 personas, sin necesidad de licencia). La excursión con patrón es ideal si nadie del grupo tiene licencia náutica, ya que incluye un capitán profesional que os lleva a las mejores calas.",
      },
      // Location-specific pricing questions
      {
        id: "precio-costa-brava",
        question: "¿Cuánto cuesta alquilar un barco en la Costa Brava?",
        answer:
          "En la Costa Brava puedes alquilar una lancha con licencia desde {licBaja2h}€ las 2 horas en Blanes (gasolina aparte), con la Licencia de Navegación o un título superior. Sin título, la excursión privada con patrón sale desde {excursionBaja2h}€. Los precios varían según la duración, el tipo de barco y la temporada. Julio y agosto son temporada alta con precios más elevados; junio y septiembre ofrecen la mejor relación calidad-precio.",
      },
      {
        id: "blanes-tossa-barco",
        question: "¿Se puede ir a Tossa de Mar en barco desde Blanes?",
        answer:
          "Sí, Tossa de Mar está a 30-45 minutos en barco desde Blanes con una de nuestras lanchas con licencia, o con nuestra excursión privada con patrón. La ruta costera de Blanes a Tossa es espectacular, con calas vírgenes y acantilados.",
      },
      {
        id: "excursion-con-patron",
        question: "¿Cuánto cuesta una excursión en barco con patrón?",
        answer:
          "Nuestras excursiones privadas con patrón profesional parten desde 265€ por 2 horas para hasta 6 personas. El patrón os lleva a las mejores calas, se encarga de toda la navegación y no necesitáis licencia. Es la opción perfecta para familias o grupos que quieren disfrutar sin preocuparse de nada.",
      },
      // Decision-helping questions
      {
        id: "seguro-sin-experiencia",
        question: "¿Es seguro alquilar un barco sin experiencia?",
        answer:
          "Totalmente seguro. Antes de salir a navegar, nuestro equipo te da un briefing de 15 minutos donde te explica el funcionamiento del barco, las normas de navegación y la zona autorizada. Quien pilota tiene al menos la Licencia de Navegación, con prácticas incluidas, y la zona de Blanes tiene aguas tranquilas y protegidas. Si prefieres no llevar el timón, sales con patrón.",
      },
      {
        id: "barco-vs-excursion",
        question: "¿Qué es mejor, alquilar un barco o una excursión con patrón?",
        answer:
          "Depende de lo que busques. Alquilar una lancha con licencia (desde {licBaja2h}€ las 2 horas, con el titulín) te da total libertad para ir a tu ritmo y explorar por tu cuenta. La excursión con patrón (desde {excursionBaja2h}€/2h) es ideal si quieres relajarte completamente, no tienes título o quieres que te lleven a calas más lejanas como Tossa de Mar.",
      },
      {
        id: "mejor-epoca",
        question: "¿Cuál es la mejor época para alquilar un barco en Blanes?",
        answer:
          "Septiembre es el mes estrella: el agua del mar está en su temperatura más cálida (24-25 grados C), los precios son de temporada media, hay menos turistas y las condiciones meteorológicas son excelentes. Junio y la primera quincena de julio también son muy buenas opciones. Julio y agosto tienen el mejor clima pero los precios y la afluencia son más altos.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Tu barco está reservado durante",
    expired: "Tu reserva ha expirado",
    selectAnother: "Selecciona otro horario",
    hurry: "Date prisa",
    expiredSoft:
      "Tu selección puede haber cambiado. Puedes continuar, pero te recomendamos verificar la disponibilidad.",
    verifyButton: "Verificar",
  },

  scarcity: {
    soldOutToday: "Agotado hoy",
    onlyXSlots: "Solo {count} huecos hoy",
    availableToday: "Disponible hoy",
  },


  confirmation: {
    title: "Solicitud de reserva enviada con éxito",
    responseTime: "Respondemos en menos de 2h por WhatsApp",
    summary: "Resumen de tu solicitud",
    labels: {
      boat: "Barco",
      date: "Fecha",
      time: "Hora",
      duration: "Duración",
      people: "Personas",
      price: "Precio",
    },
    copyError: "Error al copiar",
    copyErrorDescription: "No se pudo copiar al portapapeles.",
    copyCode: "Copiar código",
    checklist: "Qué llevar",
    checklistItems: [
      "Protector solar y gorra",
      "Toalla",
      "Agua y snacks",
      "Cámara acuática o funda móvil",
      "Ropa de abrigo (puede refrescar en el mar)",
    ],
    whatsNext: "Próximos pasos",
    whatsNextSteps: [
      "Recibirás confirmación por WhatsApp en menos de 2 horas",
      "24h antes: recordatorio con instrucciones",
      "Día del alquiler: preséntate en Puerto de Blanes",
    ],
    shareTitle: "Comparte tu aventura",
    shareWhatsApp: "Compartir por WhatsApp",
    copyLink: "Copiar enlace",
    shareWhatsAppMessage: "Voy a alquilar un barco en Blanes con Costa Brava Rent a Boat",
    repeatBooking: "¿Quieres repetir?",
    saveDiscount: "Ahorra 10% en tu próxima reserva",
    discountCode: "Usa el código",
    linkCopied: "Enlace copiado",
    close: "Cerrar",
  },
  reciprocity: {
    captainTip: "Consejo del capitán",
    captainTipText:
      "Si es tu primera vez, elige un barco sin licencia de 4h por la mañana. El mar está más calmado y tendrás tiempo de sobra para explorar 2-3 calas.",
    whatToBring: "Qué llevar a bordo",
    sunscreen: "Crema solar biodegradable (protege el mar)",
    towels: "Toallas y ropa de baño",
    waterSnacks: "Agua y snacks",
    sunglasses: "Gafas de sol con correa",
    camera: "Cámara sumergible (GoPro)",
    freeGuideTitle: "Guía gratuita de calas secretas",
    freeGuideSubtitle:
      "Recibe nuestra guía con las 10 mejores calas de la Costa Brava accesibles solo en barco",
    sendFreeGuide: "Enviar guía gratis",
    freeGuideSent: "Guía enviada. Revisa tu email.",
  },
  authority: {
    yearsExperience: "+7 veranos de experiencia",
    fullInsurance: "Seguro incluido",
    foreignLicenseVerified: "Verificamos tu título extranjero",
    happyCustomers: "5000+ clientes satisfechos",
    fleetInsured: "Seguro de RC y accidentes incluido",
    zeroIncidents: "0 incidentes de seguridad",
    certifiedCaptains: "Capitanes certificados",
    officialPort: "Puerto oficial de Blanes",
    registeredBusiness: "Empresa registrada en España",
    maritimeInsurance: "Seguro de RC y accidentes de ocupantes",
    gdprCompliant: "Cumplimiento RGPD",
  },
  returnVisitor: {
    welcomeBack: "Bienvenido de nuevo",
    stillThinking: "¿Sigues pensando en {boat}?",
    continueBooking: "Continua donde lo dejaste",
    checkAvailability: "Ver disponibilidad",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe o ha sido movida",
    backHome: "Volver al inicio",
  },
  cancelBooking: {
    tokenNotFound: "Token de cancelación no encontrado",
  },

  a11y: {
    goToHomePage: "Ir a la página principal de Costa Brava Rent a Boat",
    bookBoatNow: "Reservar barco ahora",
    accessMyAccount: "Acceder a mi cuenta",
    openNavMenu: "Abrir menú de navegación",
    closeNavMenu: "Cerrar menú de navegación",
    mobileNavMenu: "Menú de navegación móvil",
    switchToLightMode: "Cambiar a modo claro",
    switchToDarkMode: "Cambiar a modo oscuro",
    decreasePeople: "Reducir número de personas",
    increasePeople: "Aumentar número de personas",
    remove: "Eliminar",
    bookingForm: "Formulario de reserva",
    goBackToStep: "Volver al paso anterior",
    continueToStep: "Continuar al siguiente paso",
    submitBookingWhatsApp: "Enviar solicitud de reserva por WhatsApp",
    sendingBooking: "Enviando solicitud de reserva…",
    openingWhatsApp: "Abriendo WhatsApp",
    retry: "Reintentar",
    sending: "Enviando…",
    maxPeople: "Máximo {max} personas por reserva.",
    minPeople: "Tiene que venir al menos una persona.",
    filterByLicense: "Filtrar por licencia náutica",
    phonePrefix: "Prefijo de teléfono",
    scrollToTop: "Volver arriba",
    close: "Cerrar",
    callPhone: "Llamar al teléfono",
    sendEmail: "Enviar email a",
    viewOnMap: "Ver ubicación en Google Maps",
    checkWhatsApp: "Consultar disponibilidad por WhatsApp",
    viewBoatDetails: "Ver detalles del barco",
    gridView: "Vista en cuadrícula",
    reviewPrev: "Reseña anterior",
    reviewNext: "Reseña siguiente",
    stepOf: "de",
    adminAccess: "Acceso administración",
  },

  neuro: {
    mostPopular: "Mas popular",
    bestValue: "Mejor valor",
    perHour: "/hora",
  },

  editorialMoment: {
    copy: "Calas que solo existen si llegas en barco.",
    alt: "Vista aérea de una cala escondida de la Costa Brava con aguas turquesas, un barco fondeado junto a un acantilado de pinos y dos bañistas en el agua",
  },

  emotionTags: {
    sunLovers: "Para amantes del sol",
    familyFavorite: "Favorito de familias",
    alwaysAvailable: "Siempre disponible",
    bestPrice: "Mejor precio por persona",
    premiumNoLicense: "Premium sin carnet",
    explorer: "El explorador",
    adrenaline: "Pura adrenalina",
    luxury: "La experiencia de lujo",
    vip: "VIP: Tú solo disfruta",
  },

  valueStack: {
    title: "Incluido en el precio:",
    fuelIncluded: "Combustible incluido",
    insurance: "Seguro de responsabilidad civil con cobertura de accidentes para los ocupantes",
    safetyEquipment: "Equipo de seguridad completo",
    briefing: "Formación de 15 min incluida",
    securePayment: "Reserva segura",
    gpsAndSonar: "GPS y sonda incluidos",
    professionalSkipper: "Patron profesional incluido",
  },

  liveInterest: {
    viewing: "{count} personas mirando este barco ahora mismo",
  },

  adaptiveUrgency: {
    highDemandWeekend: "Alta demanda este fin de semana",
    bookingsToday: "{count} reservas hoy",
    mostBookedWeek: "El más reservado esta semana",
    onlyXSlots: "Solo quedan {count} horas para el {date}",
    limitedAvailability: "Disponibilidad limitada",
  },

  trustEscalation: {
    familiesThisSeason: "100+ familias esta temporada",
    bookingsThisWeek: "{count}+ reservas esta semana",
    officialPort: "Puerto oficial de Blanes",
    googleRating: "4.8 en Google",
    fullInsurance: "Seguro incluido",
    yearsExperience: "5 años de experiencia",
  },

  sensoryHero: {
    morningLine: "Siente la brisa mediterránea en tu piel",
    afternoonLine: "Mañana, este podría ser tu atardecer",
    eveningLine: "Despierta mañana en el agua",
    nightLine: "Mañana, el mar te espera",
    seasonLow: "Temporada tranquila: calas solo para ti",
    seasonMid: "El mejor momento del verano empieza ahora",
    seasonHigh: "Últimas plazas de agosto: no esperes más",
    seasonOff: "La temporada abre en abril",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Ponte a los mandos de una moto de agua en un circuito balizado frente a Blanes. Ideal para probar la adrenalina del jet ski sin necesidad de licencia: briefing de seguridad y chaleco incluidos.",
    "jetski-excursion-monitor":
      "Recorre la Costa Brava en moto de agua acompañado por un monitor titulado, con ruta guiada desde Blanes hacia Tossa de Mar por las calas de Blanes y Lloret. Sin licencia, con briefing, chaleco y combustible del recorrido incluidos.",
    "solar-450":
      "El barco pensado para quienes quieren tomar el sol en el mar. Su solárium acolchado es el más amplio de toda la flota sin licencia: fondea en una cala de agua turquesa cerca de Blanes y relájate como en ningún otro sitio. Sin carnet necesario, te enseñamos a manejarla en 15 minutos. Gasolina, seguro y equipo de seguridad incluidos.",
    "remus-450":
      "El barco más alquilado de Blanes y la primera elección de parejas y familias con niños. Su toldo Bi Mini cubre toda la embarcación para proteger a los peques del sol, y su estabilidad la hace ideal si es vuestra primera vez en el mar. Perfecto para 2-5 personas que buscan una jornada tranquila en calas de agua cristalina. Te enseñamos a manejarlo en 15 minutos. Gasolina, seguro y equipo de seguridad incluidos.",
    "remus-450-ii":
      "Mismo modelo que nuestro barco más popular, con disponibilidad garantizada incluso en pleno agosto. Ideal si la Remus 450 ya está reservada: disfrutas del mismo confort, la misma estabilidad y el toldo Bi Mini que tanto valoran las familias en la Costa Brava. Gasolina, seguro y equipo de seguridad incluidos.",
    "astec-400":
      "La opción más económica para parejas y familias que quieren disfrutar del mar sin gastar de más. Al ser 2-4 personas, el precio por persona es el más bajo de toda la flota. Estable, fácil de manejar y con toldo Bi Mini para proteger a los peques del sol. Fondea en calas tranquilas cerca de Blanes sin necesidad de carnet náutico. Gasolina, seguro y equipo de seguridad incluidos.",
    "astec-480":
      "La experiencia premium sin necesidad de carnet náutico. Con 4,80m de eslora, equipo de música bluetooth, solárium acolchado y el doble de depósito de combustible, es la embarcación sin licencia más completa de Blanes. Navega con tu música favorita hacia las calas más bonitas de la Costa Brava. Gasolina, seguro y equipo de seguridad incluidos.",
    "trimarchi-57s":
      "110cv de diseño italiano para grupos de hasta 7 personas que quieren adrenalina y confort a partes iguales. Solárium doble en proa y popa para tomar el sol, mesa central para comer fondeados en una cala y la potencia para llegar a cualquier rincón entre Blanes y Tossa de Mar en minutos. La embarcación que elige quien quiere sentir la velocidad sin renunciar a nada. Requiere Licencia de Navegación (LN) o superior.",
    "mingolla-brava-19":
      "La lancha ideal para explorar toda la costa: Lloret de Mar en 15 minutos, Tossa de Mar en media hora. Con 80cv, GPS y sonda náutica, llegas a calas que otros barcos no alcanzan. Ducha de agua dulce, bluetooth y arco inox para deportes acuáticos. Todo el equipamiento para recorrer la Costa Brava con total autonomía. Requiere Licencia de Navegación (LN) o superior.",
    "pacific-craft-625":
      "Lo mejor que puedes alquilar en Blanes. 5,90 metros de eslora de matriculación —el «625» es el nombre comercial, no la medida—, motor Yamaha 115cv y espacio de lujo para 7 personas. Solárium doble, mesa para comer fondeados frente a una cala, ducha de agua dulce y mando electrónico. Para quienes no quieren compromisos y buscan la experiencia náutica más completa de la Costa Brava. Requiere Licencia de Navegación (LN) o superior.",
    "excursion-privada":
      "Tú solo disfrutas: nuestro patrón profesional te lleva a calas secretas, cuevas marinas y rincones inaccesibles a pie entre Blanes y Tossa de Mar. Fondearéis en la cala perfecta del día, elegida según viento y corrientes. Ideal para celebraciones, aniversarios o familias que quieren una excursión privada exclusiva por la Costa Brava sin preocuparse de nada.",
  },
  boatTeasers: {
    "jetski-circuito": "Circuito balizado frente a Blanes, con briefing de seguridad y chaleco incluidos.",
    "jetski-excursion-monitor": "Ruta guiada en moto de agua con monitor, de Blanes a Tossa de Mar. Combustible incluido.",
    "solar-450": "El solárium acolchado más amplio de la flota, para fondear en una cala y tomar el sol.",
    "remus-450": "Toldo que cubre todo el barco y mucha estabilidad: ideal para familias con niños.",
    "remus-450-ii": "Mismo modelo que la Remus 450, con toldo y estabilidad, por si la primera está reservada.",
    "astec-400": "Barco sencillo y estable para 2-4 personas, con toldo y el menor precio por persona.",
    "astec-480": "La más completa de su gama: música bluetooth, solárium acolchado y depósito doble.",
    "trimarchi-57s": "110 cv y solárium doble para grupos de hasta 7 personas, con mesa para comer fondeados.",
    "mingolla-brava-19": "80 cv con GPS y sonda: Lloret en 15 minutos y Tossa de Mar en media hora.",
    "pacific-craft-625": "Yamaha 115 cv, solárium doble y espacio para 7 personas. La más completa con licencia.",
    "excursion-privada": "Tú solo disfrutas: patrón profesional, calas y cuevas entre Blanes y Tossa de Mar.",
  },

  rangeFromBlanes: {
    eyebrowHome: "RANGO REAL DE NAVEGACIÓN",
    headlineHome: "Hasta dónde llegas desde Blanes con tu titulación",
    introHome:
      "Con la Licencia de Navegación (LN) o un título superior pilotas nuestras lanchas de 80 a 115 CV y la costa se abre: Lloret en 15 minutos, Cala Canyelles, Tossa de Mar en 30-45 minutos y, en jornada completa, Sant Feliu y Platja d'Aro. Si no tienes titulación, haces la misma ruta con patrón.",
    eyebrowLloret: "PRIMER TRAMO · 25 MIN DE NAVEGACIÓN",
    headlineLloret: "Las 7 calas entre Blanes y Playa de Fenals",
    introLloret:
      "En orden desde el puerto de Blanes. Distancias acumuladas aproximadas a 5 nudos de crucero.",
    sinLicenciaTitle: "Las calas entre Blanes y Fenals (7 paradas)",
    limitLabel: "FIN DEL TRAMO",
    limitBoxTitle: "¿Por qué el tramo termina en Fenals?",
    limitBoxBody:
      "Hasta el 30 de septiembre de 2026, Playa de Fenals era el límite de los barcos sin licencia (2 millas de la costa, 5 nudos, 15 CV). Desde el 1 de octubre ya no se alquilan barcos sin titulación: con la Licencia de Navegación (se saca en 1 día, sin examen) o con patrón, la ruta sigue hacia el norte.",
    noteNorthOfFenals:
      "Nota: la Playa de Lloret (centro), Cala Banys y Cala Canyelles están al norte de Fenals; con el titulín o con patrón también llegas.",
    conLicenciaTitle: "Con Licencia de Navegación (LN): la costa entera",
    conLicenciaIntro:
      "Con Licencia de Navegación (LN) o patrón incluido, la ruta sigue al norte:",
    ext: {
      lloretCenter: "Lloret centro y Cala Banys (pasado Fenals)",
      canyelles: "Cala Canyelles: pequeño puerto náutico",
      morisca: "Cala Morisca: sin acceso por carretera, en barco se llega bien",
      tossa: "Tossa de Mar: Vila Vella medieval desde el mar (30-45 min aprox.)",
      platjaAro: "Sant Feliu de Guíxols, S'Agaró, Platja d'Aro (medio día / día completo)",
    },
    ctaFleet: "Qué es el titulín",
    ctaLicensed: "Barcos con Licencia de Navegación",
    internalLinks:
      '¿Quieres ver todas las rutas? Consulta <a href="/es/alquiler-barcos-blanes" class="underline text-primary hover:text-primary/80">Alquiler de barcos en Blanes</a>, la página de <a href="/es/alquiler-barcos-lloret-de-mar" class="underline text-primary hover:text-primary/80">alquiler de barcos en Lloret de Mar</a>, la extensión con licencia <a href="/es/alquiler-barcos-tossa-de-mar" class="underline text-primary hover:text-primary/80">a Tossa de Mar</a>, todas las <a href="/es/alquiler-barcos-costa-brava" class="underline text-primary hover:text-primary/80">rutas por la Costa Brava</a> y <a href="/es/alquiler-barcos-cerca-barcelona" class="underline text-primary hover:text-primary/80">alquiler de barcos cerca de Barcelona</a>. Precios completos en <a href="/es/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Cuánto cuesta alquilar un barco en Blanes</a>.',
  },

  activitySunset: {
    faqItems: [
      {
        question: "¿A qué hora debo salir para una excursión en barco al atardecer?",
        answer:
          "Recomendamos salir 2 horas antes del atardecer. Así tienes tiempo de navegar por la costa, encontrar una cala bonita y acomodarte antes de la hora dorada. En verano (junio-julio), sal sobre las 19:00-19:30. En primavera y otoño, sobre las 17:30-18:30. Nuestro equipo en el puerto te indicará la hora exacta de la puesta de sol el día de tu salida.",
      },
      {
        question: "¿Necesito licencia de navegación para una excursión al atardecer?",
        answer:
          "Sí: desde el 1 de octubre de 2026, para pilotar hace falta al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen; con ella llevas cualquiera de nuestras lanchas. Si nadie del grupo tiene título, sal con patrón en la excursión privada: el barco lo lleva un profesional y vosotros solo miráis el atardecer.",
      },
      {
        question: "¿Es seguro estar en barco al atardecer y volver con poca luz?",
        answer:
          "Sí. Todos nuestros barcos están equipados con luces de navegación para uso nocturno. El puerto de Blanes está bien iluminado y es fácil de entrar al anochecer. Recomendamos regresar a más tardar 30 minutos después de la puesta de sol, cuando aún hay claridad. Nuestro equipo te informará sobre la ruta de regreso.",
      },
      {
        question: "¿Cuánto cuesta una excursión en barco al atardecer?",
        answer:
          "El precio es por barco, no por persona: una salida de 2 horas en una de nuestras lanchas con licencia o en la excursión privada con patrón se reparte entre todo el grupo. En la página de precios tienes la tarifa de cada barco según la temporada. La gasolina se paga aparte según el consumo.",
      },
    ],
    sunsetTimes: [
      {
        month: "Abril",
        time: "20:15 - 20:30",
        suggestion: "Sal a las 18:30 para disfrutar de la hora dorada completa.",
      },
      {
        month: "Mayo",
        time: "20:45 - 21:00",
        suggestion: "Sal a las 19:00 y pilla el atardecer entero sobre el mar.",
      },
      {
        month: "Junio",
        time: "21:15 - 21:30",
        suggestion: "Sal a las 19:30. Son los atardeceres más largos del año.",
      },
      {
        month: "Julio",
        time: "21:15 - 21:30",
        suggestion: "Sal a las 19:30 para aprovechar las tardes cálidas de verano.",
      },
      {
        month: "Agosto",
        time: "20:45 - 21:00",
        suggestion: "Sal a las 19:00; los días ya empiezan a acortarse.",
      },
      {
        month: "Septiembre",
        time: "20:00 - 20:15",
        suggestion: "Sal a las 18:15 para la luz cálida del otoño temprano.",
      },
      {
        month: "Octubre",
        time: "19:00 - 19:15",
        suggestion: "Sal a las 17:15 para los primeros atardeceres de otoño.",
      },
    ],
    viewpoints: [
      {
        name: "Mirador de Cala Sant Francesc",
        description:
          "Fondea frente a Cala Sant Francesc y mira cómo el sol se esconde tras las colinas de Blanes. Los acantilados reciben la luz dorada de forma espectacular y el agua pasa del ámbar al rosa.",
        distance: "20 minutos desde el puerto",
      },
      {
        name: "Mar abierto frente a Sa Palomera",
        description:
          "Coloca el barco mirando hacia la roca emblemática de Sa Palomera de Blanes. Mientras el sol se pone tras el pueblo, la roca crea una silueta dramática sobre el cielo naranja.",
        distance: "10 minutos desde el puerto",
      },
      {
        name: "Tramo entre Blanes y Lloret",
        description:
          "El litoral entre Blanes y Lloret de Mar ofrece vistas al oeste sin obstáculos. Sin edificios, sin multitudes: solo tú, el mar y un atardecer increíble.",
        distance: "25 minutos desde el puerto",
      },
    ],
    romanticIdeas: [
      {
        title: "Trae un picnic",
        description:
          "Prepara queso, embutidos, aceitunas, pan y una botella de cava o vino. Disfruta del aperitivo flotando en una cala mientras el cielo cambia de color.",
      },
      {
        title: "Música a bordo",
        description:
          "Lleva un altavoz Bluetooth pequeño con una playlist elegida. Jazz suave, guitarra acústica o música electrónica relajada casan perfectamente con la hora dorada.",
      },
      {
        title: "Captura el momento",
        description:
          "La luz de la hora dorada (30-60 minutos antes del atardecer) es la más favorecedora para las fotos. Usa el modo retrato del móvil para resultados espectaculares.",
      },
      {
        title: "Báñate a la hora dorada",
        description:
          "Date un chapuzón justo antes del atardecer. El agua está más cálida al final de la tarde y nadar con luz dorada es una experiencia inolvidable.",
      },
    ],
    // Page sections (headings, descriptions, badges, CTAs, lists)
    heroTitle: "Paseo en Barco al Atardecer desde Blanes",
    heroDescription:
      "Contempla la puesta de sol sobre la Costa Brava desde la cubierta de tu propio barco. Sal del puerto de Blanes, navega entre calas escondidas y disfruta de la luz más mágica del día sobre el Mediterráneo. Con el titulín en una de nuestras lanchas o con patrón en la excursión privada.",
    badgeGoldenHour: "Vistas a la hora dorada",
    badgeDuration: "2 horas recomendadas",
    badgeCouples: "Perfecto para parejas",
    whyTitle: "Por qué una excursión en barco al atardecer desde Blanes",
    whyGoldenHourTitle: "La hora dorada del Mediterráneo",
    whyGoldenHourDesc:
      "Hay algo extraordinario en ver la puesta de sol desde el mar. La luz se vuelve dorada, luego ámbar, luego rosa. Los acantilados de la Costa Brava brillan como si estuvieran en llamas. El agua se convierte en un espejo que refleja todos los colores del cielo. Es el tipo de experiencia que hace unas vacaciones inolvidables.",
    whyPrivateTitle: "Tu propia experiencia privada",
    whyPrivateDesc:
      "A diferencia de los cruceros al atardecer en grupo, el barco es solo vuestro. Elegís dónde fondear, cuánto tiempo quedaros y qué llevar a bordo. No hay guía que os meta prisa, ni otros turistas. Solo vosotros y el Mediterráneo en su momento más bonito.",
    whyAffordableTitle: "Con titulín o con patrón",
    whyAffordableDesc:
      "Con la Licencia de Navegación, que se saca en 1 día sin examen, llevas cualquiera de nuestras lanchas, de hasta 7 plazas. El precio es por barco, no por persona, así que repartido entre el grupo sale a buen precio. Si prefieres no llevar el timón, la excursión privada con patrón os lleva a las mejores vistas.",
    whyTemperatureTitle: "Temperatura perfecta al atardecer",
    whyTemperatureDesc:
      "A última hora de la tarde, el calor del día se ha suavizado. La brisa marina os mantiene cómodos. El agua está en su punto más cálido tras absorber sol todo el día. Es el momento ideal para estar en el agua, ya sea para nadar, flotar o simplemente contemplar cómo cambia el cielo de color.",
    viewpointsTitle: "Las mejores vistas al atardecer desde el mar",
    sunsetTimesTitle: "Horarios de puesta de sol y sugerencias de salida",
    sunsetTimesTableMonth: "Mes",
    sunsetTimesTableTime: "Hora del atardecer",
    sunsetTimesTableDeparture: "Salida recomendada",
    sunsetTimesNote:
      "Los horarios son aproximados y varían unos minutos cada semana. Nuestro equipo en el puerto te confirmará la hora exacta del atardecer y te recomendará la mejor hora de salida.",
    romanticIdeasTitle: "Ideas para hacerlo especial",
    whatToBringTitle: "Qué llevar en tu excursión al atardecer",
    whatToBringEssentials: "Imprescindible",
    whatToBringEssentialItems: [
      "Chaqueta ligera o sudadera (refresca después del atardecer)",
      "Gafas de sol (el sol bajo puede deslumbrar)",
      "Teléfono o cámara para fotos",
      "Bañador si queréis nadar a la hora dorada",
    ],
    whatToBringNice: "Recomendable",
    whatToBringNiceItems: [
      "Picnic o aperitivo: queso, embutidos, aceitunas",
      "Vino, cava o bebidas en una bolsa térmica",
      "Altavoz Bluetooth para música",
      "Toallas si vais a nadar",
    ],
    exploreMore: "Explora más experiencias",
    linkNoLicense: "Barcos con licencia",
    linkSnorkel: "Excursión de snorkel",
    linkPrices: "Precios y tarifas",
    linkBlanes: "Info del puerto de Blanes",
    linkRoutes: "Rutas marítimas",
    faqTitle: "Preguntas frecuentes",
    ctaTitle: "Reserva tu paseo en barco al atardecer desde Blanes",
    ctaDescription:
      "La forma más mágica de terminar un día en la Costa Brava. Salidas desde el puerto de Blanes, de abril a octubre, con el titulín o con patrón.",
    ctaWhatsApp: "Reservar por WhatsApp",
    ctaViewBoats: "Ver barcos disponibles",
    breadcrumbHome: "Inicio",
    breadcrumbSunset: "Paseo en barco al atardecer",
  },

  activitySnorkel: {
    faqItems: [
      {
        question: "¿Puedo alquilar equipo de snorkel con el barco?",
        answer:
          "Sí. Ofrecemos kits de snorkel (máscara, tubo y aletas) por 7,50 € por persona. El equipo se recoge al embarcar y se devuelve al final del alquiler. También puedes traer tu propio equipo sin coste adicional.",
      },
      {
        question: "¿Cuál es la mejor época para hacer snorkel en Blanes?",
        answer:
          "De junio a septiembre la temperatura del agua oscila entre 22 y 26 grados, ideal para snorkel sin neopreno. La mejor visibilidad se da en junio y septiembre, cuando hay menos afluencia y el agua está más calmada. En julio y agosto el agua está más cálida pero puede haber más oleaje en días de viento.",
      },
      {
        question: "¿Es seguro hacer snorkel desde el barco sin experiencia?",
        answer:
          "Totalmente. Antes de salir te damos una formación de seguridad de 15 minutos donde explicamos cómo fondear el barco correctamente. Todos los barcos llevan chalecos salvavidas. Recomendamos snorkel en calas protegidas como Cala Sant Francesc para principiantes.",
      },
      {
        question: "¿Cuántas calas puedo visitar en una salida de snorkel?",
        answer:
          "En 2 horas puedes visitar 1-2 calas con tiempo suficiente para snorkel. En 4 horas puedes hacer una ruta completa de 3-4 calas. Recomendamos un mínimo de 3 horas para disfrutar sin prisas del snorkel y la navegación.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 minutos desde el puerto",
        depth: "2-8 metros",
        highlights:
          "Posidonia oceánica, sargos, obladas, estrellas de mar. Fondo mixto de arena y roca con excelente visibilidad.",
        ideal: "Ideal para principiantes y familias por su agua cristalina y poca corriente.",
      },
      {
        name: "Cala Bona",
        distance: "15 minutos desde el puerto",
        depth: "3-10 metros",
        highlights:
          "Formaciones rocosas, meros juveniles, pulpos, nudibranquios. Paredes sumergidas con mucha vida marina.",
        ideal: "Perfecta para snorkel intermedio. Fondear el barco y explorar la costa rocosa.",
      },
      {
        name: "Cala Treumal",
        distance: "25 minutos desde el puerto",
        depth: "2-6 metros",
        highlights:
          "Praderas de posidonia, caballitos de mar (especie protegida), bancos de castañolas y doncellas.",
        ideal: "La cala más tranquila para snorkel relajado. Agua turquesa y poca afluencia.",
      },
    ],
    recommendedBoats: [
      {
        name: "Excursión privada con patrón (hasta 6 personas)",
        duration: "2-4 horas recomendadas",
        price: "Patrón incluido",
        description:
          "Nuestro patrón os lleva a las calas con mejor visibilidad del día y fondea para que os tiréis al agua directamente. Nadie del grupo necesita título náutico.",
      },
      {
        name: "Barcos con licencia (6-7 personas)",
        duration: "4-6 horas recomendadas",
        price: "Desde 90 €/hora",
        description:
          "Mayor autonomía para visitar múltiples calas en una sola salida. Ideales para grupos que quieren combinar snorkel con navegación a Lloret o Tossa.",
      },
    ],
    depthLabel: "Profundidad:",
    heroTitle: "Excursión de Snorkel en Barco desde Blanes",
    heroDescription:
      "Descubre los fondos marinos de la Costa Brava desde nuestros barcos en el Puerto de Blanes. Navega hasta las mejores calas, fondea y sumérgete en aguas cristalinas con visibilidad de hasta 15 metros. Equipo de snorkel disponible por 7,50 €/persona.",
    badgeSpots: "3 calas de snorkel",
    badgeVisibility: "Visibilidad 10-15m",
    badgeDuration: "2-4 horas recomendadas",
    whyTitle: "Por qué hacer snorkel desde un barco",
    whyAccessTitle: "Acceso a calas inaccesibles",
    whyAccessDesc:
      "Las mejores calas para snorkel en la Costa Brava no tienen acceso por carretera o requieren caminatas largas. Desde el barco llegas directamente, fondeas a pocos metros de la orilla y te tiras al agua. Sin aglomeraciones, sin caminar con el equipo al sol.",
    whyBaseTitle: "Tu propia base flotante",
    whyBaseDesc:
      "El barco es tu punto de referencia en el agua. Puedes dejar toallas, comida y bebida a bordo. Descansas entre inmersiones, te secas al sol en cubierta y cuando quieres, cambias de cala en minutos.",
    whyMultiTitle: "Múltiples spots en una salida",
    whyMultiDesc:
      "En una salida de 3-4 horas puedes visitar 2-3 calas diferentes. Cada una tiene un ecosistema distinto: praderas de posidonia, fondos rocosos, paredes verticales. Es como hacer tres excursiones de snorkel en una sola.",
    whyNoExpTitle: "Con titulín o con patrón",
    whyNoExpDesc:
      "Con el titulín, que se saca en 1 día sin examen, llevas una de nuestras lanchas, y antes de salir te explicamos el barco en 15 minutos. Si nadie del grupo tiene título, la excursión con patrón os lleva a las calas. El snorkel es la actividad acuática más accesible: solo necesitas máscara, tubo y ganas de descubrir.",
    spotsTitle: "Mejores calas para snorkel cerca de Blanes",
    equipmentTitle: "Equipo de snorkel incluido y disponible",
    includedTitle: "Incluido con todos los barcos",
    includedItems: [
      "Chalecos salvavidas para todos los pasajeros",
      "Escalera de baño para subir y bajar al agua",
      "Toldo / bimini para sombra en cubierta",
      "Ancla para fondear en las calas",
    ],
    rentalTitle: "Alquiler adicional: 7,50 €/persona",
    rentalItems: [
      "Máscara de snorkel de calidad",
      "Tubo con válvula anti-entrada de agua",
      "Aletas ajustables (varias tallas disponibles)",
      "También puedes traer tu propio equipo",
    ],
    boatsTitle: "Barcos recomendados para snorkel",
    routeTitle: "Ruta de snorkel recomendada (3 horas)",
    routeSteps: [
      {
        title: "Puerto de Blanes - Salida",
        desc: "Formación de 15 minutos, recogida de equipo de snorkel. Salida hacia el norte por la costa.",
      },
      {
        title: "Cala Bona - Primera parada (45 min)",
        desc: "Fondear y snorkel entre formaciones rocosas. Busca pulpos entre las grietas y observa los bancos de castañolas.",
      },
      {
        title: "Cala Sant Francesc - Segunda parada (45 min)",
        desc: "La joya de la corona. Pradera de posidonia con sargos, obladas y estrellas de mar. Agua cristalina y fondo de arena blanca.",
      },
      {
        title: "Regreso al Puerto de Blanes",
        desc: "Navegación de vuelta disfrutando de las vistas de la costa. Devolución del equipo de snorkel en el puerto.",
      },
    ],
    exploreTitle: "Explora más actividades y servicios",
    linkNoLicense: "Excursión privada con patrón",
    linkLicensed: "Barcos con licencia",
    linkFamilies: "Barcos para familias",
    linkPrices: "Precios y tarifas",
    linkRoutes: "Rutas marítimas",
    ctaTitle: "Reserva tu excursión de snorkel desde Blanes",
    ctaDescription:
      "Elige tu barco, añade el equipo de snorkel y descubre los fondos marinos de la Costa Brava. Salidas desde el Puerto de Blanes de abril a octubre.",
    ctaWhatsApp: "Reservar por WhatsApp",
    ctaViewBoats: "Ver barcos disponibles",
    faqTitle: "Preguntas frecuentes sobre snorkel en barco",
  },

  activityFamilies: {
    faqItems: [
      {
        question: "¿A partir de qué edad pueden subir los niños al barco?",
        answer:
          "No hay edad mínima. Bebés y niños de cualquier edad son bienvenidos. Todos los menores deben llevar chaleco salvavidas homologado durante la navegación. Para bebés recomendamos salidas cortas de 1-2 horas y elegir días con mar en calma.",
      },
      {
        question: "¿Necesito licencia de navegación para alquilar un barco familiar?",
        answer:
          "Sí: desde el 1 de octubre de 2026 la ley exige al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen, para alquilar cualquier barco a motor. Si nadie de la familia tiene título, la excursión privada con patrón es la opción: el barco lo lleva un profesional.",
      },
      {
        question: "¿Qué incluye el precio del alquiler?",
        answer:
          "El precio incluye seguro, chalecos salvavidas para todos (incluidos infantiles) y la explicación del barco antes de salir. La gasolina se paga aparte según el consumo, y el equipo de snorkel es adicional (7,50 €/persona).",
      },
      {
        question: "¿Qué debemos llevar para una salida en barco con niños?",
        answer:
          "Recomendamos llevar: crema solar de alta protección (waterproof), gorras o sombreros, agua abundante, snacks o picnic, toallas, ropa de baño y una muda de ropa seca. Opcional: cámara acuática, juguetes de playa y equipo de snorkel propio.",
      },
    ],
    safetyFeatures: [
      {
        title: "Chalecos salvavidas infantiles",
        description:
          "Todos los barcos llevan chalecos homologados para niños de todas las edades y tallas. Es obligatorio que los menores los lleven puestos durante la navegación.",
      },
      {
        title: "Formación de seguridad completa",
        description:
          "Antes de salir, dedicamos 15 minutos a enseñar el manejo del barco, las zonas de navegación seguras y las normas básicas. Resolvemos todas las dudas antes de zarpar.",
      },
      {
        title: "Barcos estables y espaciosos",
        description:
          "Nuestras lanchas tienen casco de fibra de vidrio y son estables y espaciosas, de 6 o 7 plazas. Si prefieres no llevar el timón, en la excursión privada lo lleva nuestro patrón.",
      },
      {
        title: "Zona de navegación protegida",
        description:
          "La costa entre Blanes y Lloret ofrece calas protegidas del oleaje. Recomendamos calas tranquilas donde los niños pueden bañarse con seguridad.",
      },
    ],
    familyRoutes: [
      {
        name: "Ruta familiar corta (2 horas)",
        stops: ["Puerto de Blanes", "Cala Sant Francesc", "Regreso"],
        description:
          "Ideal para familias con niños pequeños. Navegación corta hasta una cala protegida con agua poco profunda y cristalina. Tiempo para bañarse, hacer snorkel suave y picnic a bordo.",
        price: "2 h, con titulín o con patrón",
        tip: "Perfecta para una primera experiencia en barco con niños. La cala tiene zona de arena y agua tranquila.",
      },
      {
        name: "Ruta familiar completa (4 horas)",
        stops: [
          "Puerto de Blanes",
          "Cala Bona",
          "Cala Sant Francesc",
          "Playa de Fenals",
          "Regreso",
        ],
        description:
          "La experiencia completa para familias. Tres paradas con tiempo suficiente para explorar cada cala. Combina baño, snorkel, picnic y vistas espectaculares de la costa.",
        price: "4 h, con titulín o con patrón",
        tip: "Recomendada para niños a partir de 4 años. Llevar comida, agua, crema solar y gorras.",
      },
    ],
    heroTitle: "Alquiler de Barco para Familias en Costa Brava",
    heroDescription:
      "Una aventura segura y divertida para toda la familia. Lanchas con licencia desde el Puerto de Blanes, que llevas con el titulín, o excursión privada con patrón, con chalecos infantiles y calas protegidas perfectas para niños.",
    badgeNoLicense: "Titulín o patrón",
    badgeKidsVests: "Chalecos infantiles incluidos",
    badgeFuel: "Calas tranquilas para niños",
    whyTitle: "Por qué es perfecto para familias",
    whyMemoriesTitle: "Una experiencia que recordarán siempre",
    whyMemoriesDesc:
      "Alquilar un barco en familia es mucho más que un paseo por el mar. Es descubrir calas escondidas juntos, ver peces bajo el agua, hacer un picnic flotando en aguas turquesas y crear recuerdos que los niños contarán durante años. En la Costa Brava, la costa entre Blanes y Lloret ofrece el escenario perfecto.",
    whyNoStressTitle: "Sin estrés, sin complicaciones",
    whyNoStressDesc:
      "Con el titulín, que se saca en 1 día sin examen, llevas tú el timón, y antes de salir te explicamos el barco en 15 minutos. Si prefieres desconectar del todo, en la excursión privada lo lleva nuestro patrón. Solo necesitas venir con ganas de pasarlo bien.",
    whyCalmCovesTitle: "Calas tranquilas para niños",
    whyCalmCovesDesc:
      "Recomendamos calas protegidas con agua poco profunda y sin oleaje. Cala Sant Francesc tiene fondo de arena ideal para que los niños se bañen con seguridad. Cala Bona ofrece aguas cristalinas perfectas para primeras experiencias de snorkel.",
    whyFlexTitle: "Flexibilidad total",
    whyFlexDesc:
      "Tú decides el ritmo. Si los niños quieren quedarse más tiempo en una cala, sin problema. Si alguien se cansa, volvemos. No hay horarios fijos ni rutas obligatorias. Es vuestro barco, vuestro plan, vuestro día en el mar.",
    safetyTitle: "Seguridad para toda la familia",
    routesTitle: "Itinerarios recomendados para familias",
    stopsLabel: "Paradas:",
    tipLabel: "Consejo:",
    whatToBringTitle: "Qué llevar para un día en barco con niños",
    essentialTitle: "Imprescindible",
    essentialItems: [
      "Crema solar SPF 50+ waterproof",
      "Agua abundante (mínimo 1L por persona)",
      "Gorras o sombreros para el sol",
      "Toallas",
    ],
    recommendedTitle: "Recomendado",
    recommendedItems: [
      "Snacks o picnic preparado",
      "Camisetas UV para niños",
      "Gafas de sol con cordón",
      "Ropa seca para el regreso",
    ],
    optionalTitle: "Opcional",
    optionalItems: [
      "Cámara acuática o funda móvil",
      "Equipo de snorkel propio",
      "Nevera pequeña con hielo",
      "Juguetes de playa hinchables",
    ],
    exploreTitle: "Descubre más sobre nuestros servicios",
    linkNoLicense: "Barcos con licencia",
    linkSnorkel: "Excursión de snorkel",
    linkPrices: "Precios y tarifas",
    linkBlanes: "Puerto de Blanes",
    linkRoutes: "Rutas marítimas",
    ctaTitle: "Reserva un barco para toda la familia",
    ctaDescription:
      "Barcos estables y espaciosos, con el titulín o con patrón. El plan perfecto para un día en familia en la Costa Brava. Salidas desde el Puerto de Blanes de abril a octubre.",
    ctaWhatsApp: "Reservar por WhatsApp",
    ctaViewBoats: "Ver barcos con licencia",
    faqTitle: "Preguntas frecuentes sobre barcos para familias",
  },

  activityFishing: {
    faqItems: [
      {
        question: "¿Los barcos incluyen equipo de pesca?",
        answer:
          "No. Debes traer tu propio equipo de pesca (cañas, carretes, señuelos, cebo). Nuestros barcos proporcionan la plataforma de navegación, pero no incluyen material de pesca. En Blanes hay tiendas náuticas cerca del puerto donde puedes comprar cebo fresco y material básico.",
      },
      {
        question: "¿Necesito licencia de pesca para pescar desde el barco?",
        answer:
          "Sí. Para pesca recreativa en el mar necesitas la licencia de pesca recreativa marítima de la Generalitat de Catalunya. Puedes obtenerla online en gencat.cat por aproximadamente 14 € (validez 2 años). Es diferente de la licencia de navegación: la licencia de pesca es para pescar, la de navegación para conducir el barco.",
      },
      {
        question: "¿Qué barco necesito para pescar en el mar?",
        answer:
          "Para pescar usamos nuestros barcos con licencia, que llevas con la Licencia de Navegación (titulín) o un título superior. Sirven para la pesca a fondo en calas cercanas (lubinas, doradas) y, dentro de lo que permita tu titulación, para salir a aguas más abiertas (serviolas, curricán). Contáctanos por WhatsApp y te asesoramos según tu experiencia.",
      },
      {
        question: "¿Cuáles son las regulaciones de pesca en la Costa Brava?",
        answer:
          "La pesca recreativa en Catalunya tiene límites de captura: máximo 5 kg por persona y día (excepto si una pieza supera ese peso). Hay tallas mínimas por especie (lubina 36 cm, dorada 20 cm). Está prohibido pescar en reservas marinas y zonas de baño. Algunas técnicas como la pesca con arpón requieren licencia específica.",
      },
    ],
    fishSpecies: [
      {
        name: "Lubina (Dicentrarchus labrax)",
        season: "Todo el año, mejor en otoño e invierno",
        where: "Zonas rocosas cerca de la costa, desembocaduras",
        technique: "Spinning con señuelos, curricán",
      },
      {
        name: "Dorada (Sparus aurata)",
        season: "Primavera y verano",
        where: "Fondos de arena y posidonia, cerca de la costa",
        technique: "Pesca a fondo con cebo natural (gusano, gamba)",
      },
      {
        name: "Serviola (Seriola dumerili)",
        season: "Junio a octubre",
        where: "Aguas abiertas, 2-5 millas de la costa",
        technique: "Jigging, curricán con señuelos grandes",
      },
      {
        name: "Dentón (Dentex dentex)",
        season: "Primavera y otoño",
        where: "Fondos rocosos entre 20-60 m de profundidad",
        technique: "Pesca a fondo, jigging ligero",
      },
      {
        name: "Calamares (Loligo vulgaris)",
        season: "Otoño e invierno (septiembre-febrero)",
        where: "Fondos de arena, cerca de praderas de posidonia",
        technique: "Pesca con poteras / jibioneras",
      },
    ],
    recommendedBoats: [
      {
        type: "Barcos con licencia",
        capacity: "6-7 personas",
        autonomy: "Mayor autonomía y rango",
        price: "Desde 90 €/hora (gasolina no incluida)",
        advantages: [
          "Acceso a zonas de pesca más lejanas (5+ millas)",
          "Mayor potencia para curricán y jigging",
          "Espacio amplio para equipo de pesca",
          "Posibilidad de salir con mar más movido",
        ],
        recommendation:
          "Recomendado para pescadores con experiencia que quieran pescar en aguas abiertas.",
      },
    ],
    fishingSpots: [
      {
        name: "Rocas de Sa Palomera",
        distance: "10 minutos del puerto",
        target: "Lubinas, sargos, mojarras",
        description:
          "Las formaciones rocosas frente a Sa Palomera son un clásico para spinning costero. Fondos de 5-15 metros con mucha vida.",
      },
      {
        name: "Zona de Cala Bona - Cala Sant Francesc",
        distance: "15-20 minutos del puerto",
        target: "Doradas, dentones, pulpos",
        description:
          "Fondos mixtos de roca y arena entre 10-25 metros. Excelente para pesca a fondo con cebo natural.",
      },
      {
        name: "Aguas abiertas frente a Blanes",
        distance: "30-45 minutos del puerto",
        target: "Serviolas, bonitos, llampugas",
        description:
          "A 3-5 millas de la costa, profundidades de 40-80 metros. Solo accesible con barcos con licencia. Jigging y curricán.",
      },
    ],
    heroTitle: "Pesca desde Barco en Blanes - Costa Brava",
    heroDescription:
      "Alquila un barco en el Puerto de Blanes y sal a pescar en las aguas de la Costa Brava. Lubinas, doradas, serviolas y más. Barcos con licencia que llevas con el titulín o un título superior. Trae tu equipo y nosotros ponemos el barco.",
    badgeSpecies: "5+ especies objetivo",
    badgeLicense: "Con titulín o superior",
    badgeDuration: "4-6 horas recomendadas",
    whyTitle: "Por qué pescar desde Blanes",
    whyLocationTitle: "Ubicación estratégica",
    whyLocationDesc:
      "Blanes está en el punto donde el litoral cambia de carácter: al sur playas de arena del Maresme, al norte la costa rocosa de la Costa Brava. Esta transición crea una diversidad de hábitats marinos excepcional para la pesca: fondos de arena, praderas de posidonia, formaciones rocosas y aguas abiertas, todo accesible en menos de 30 minutos de navegación.",
    whyPortTitle: "Puerto cómodo y bien equipado",
    whyPortDesc:
      "El Puerto de Blanes tiene aparcamiento gratuito, gasolinera náutica y tiendas donde comprar cebo fresco. Sales del puerto y en 10 minutos ya estás en zonas de pesca productivas. Al volver, puedes limpiar las capturas y comer en los restaurantes del puerto.",
    whyVarietyTitle: "Variedad de especies",
    whyVarietyDesc:
      "Las aguas frente a Blanes albergan una gran diversidad de especies. Cerca de la costa encontrarás lubinas, doradas, sargos y mojarras. Un poco más lejos, en aguas abiertas, serviolas, bonitos y dentones. En otoño e invierno, la pesca de calamares con potera es excelente.",
    whySeasonTitle: "Temporada extendida",
    whySeasonDesc:
      "Aunque la temporada de alquiler de barcos va de abril a octubre, cada mes tiene sus propias oportunidades de pesca. Primavera para doradas, verano para serviolas, otoño para calamares y dentones. Siempre hay algo que pescar en Blanes.",
    speciesTitle: "Especies que puedes pescar en Blanes",
    seasonLabel: "Temporada:",
    whereLabel: "Dónde:",
    techniqueLabel: "Técnica:",
    boatsTitle: "Barcos recomendados para pesca",
    spotsTitle: "Zonas de pesca desde Blanes",
    targetLabel: "Objetivo:",
    regulationsTitle: "Regulaciones y normativa de pesca",
    licenseTitle: "Licencia de pesca obligatoria",
    licenseDesc:
      "Para pescar en el mar desde un barco necesitas la licencia de pesca recreativa marítima de la Generalitat de Catalunya. Puedes obtenerla online en gencat.cat por aproximadamente 14 € con validez de 2 años.",
    catchLimitsTitle: "Límites de captura",
    catchLimitsItems: [
      "Máximo 5 kg por persona y día",
      "Si una pieza supera 5 kg, cuenta como cupo",
      "Máximo 2 cañas por persona",
    ],
    minSizesTitle: "Tallas mínimas principales",
    minSizesItems: [
      "Lubina: 36 cm",
      "Dorada: 20 cm",
      "Dentón: 35 cm",
      "Serviola: 40 cm",
    ],
    prohibitedTitle: "Zonas prohibidas",
    prohibitedDesc:
      "Está prohibido pescar en zonas de baño señalizadas, reservas marinas y dentro de puertos. Respeta siempre las boyas de balizamiento y las zonas protegidas.",
    equipmentTitle: "Equipo de pesca: trae el tuyo",
    whatToBringTitle: "Qué traer",
    whatToBringItems: [
      "Cañas y carretes (spinning, jigging o fondo)",
      "Señuelos, plomos y anzuelos",
      "Cebo fresco (disponible en tiendas del puerto)",
      "Nevera con hielo para las capturas",
      "Alicates de pesca y cuchillo",
    ],
    whereBaitTitle: "Dónde comprar cebo en Blanes",
    whereBaitDesc:
      "Cerca del Puerto de Blanes hay varias tiendas náuticas donde puedes comprar cebo fresco (gusano americano, gusano coreano, gamba) y material de pesca básico. Recomendamos comprar el cebo el mismo día de la salida para máxima frescura.",
    recommendationsTitle: "Recomendaciones",
    recommendationsDesc:
      "Lleva crema solar, agua abundante, gorra y gafas de sol polarizadas (ayudan a ver peces en el agua). Una camiseta de manga larga te protege del sol durante las horas de pesca. No olvides la licencia de pesca impresa o en el móvil.",
    exploreTitle: "Explora más actividades y servicios",
    linkLicensed: "Barcos con licencia",
    linkNoLicense: "Qué es el titulín",
    linkSnorkel: "Excursión de snorkel",
    linkPrices: "Precios y tarifas",
    linkBlanes: "Puerto de Blanes",
    ctaTitle: "Reserva tu barco para pescar en Blanes",
    ctaDescription:
      "Trae tu equipo, nosotros ponemos el barco. Lubinas, doradas, serviolas y más te esperan en las aguas de la Costa Brava. Salidas desde el Puerto de Blanes.",
    ctaWhatsApp: "Reservar por WhatsApp",
    ctaViewBoats: "Ver barcos con licencia",
    faqTitle: "Preguntas frecuentes sobre pesca desde barco",
  },

  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Hola! Me interesa hacer una reserva del {boatName} (desde {price}€). ¿Podrían ayudarme con la disponibilidad y precios? ¡Gracias!",
    bookingWithBoat:
      "Hola! Me interesa hacer una reserva del {boatName}. ¿Podrían ayudarme con la disponibilidad y precios? ¡Gracias!",
    bookingGeneric:
      "Hola! Me gustaría hacer una reserva para alquilar un barco. ¿Podrían ayudarme con la disponibilidad y precios?",
  },

  locationBarcelona: {
    hero: {
      title: "Alquiler de Barcos cerca de Barcelona",
      description:
        "A solo 70 minutos de Barcelona, el Puerto de Blanes te ofrece la mejor experiencia náutica de la Costa Brava. Desde el 1 de octubre de 2026 alquilas con la Licencia de Navegación (se saca en 1 día, sin examen) o sales con patrón.",
      badgeDistance: "70 min desde Barcelona",
      badgeLicense: "Con titulín o con patrón",
      badgeWaters: "Aguas cristalinas",
    },
    whyBlanes: {
      title: "Por qué alquilar en Blanes y no en Barcelona",
      betterPricesTitle: "Mejores precios",
      betterPricesBody:
        "En Blanes los barcos con licencia van en packs desde {licBaja2h} € por 2 horas y la excursión privada con patrón sale desde {excursionBaja2h} €, con IVA, amarre y seguro incluidos. Las calas quedan a minutos del puerto, así que aprovechas cada hora de alquiler.",
      crystalWatersTitle: "Aguas cristalinas",
      crystalWatersBody:
        "La Costa Brava ofrece aguas transparentes y turquesas que no encontrarás en el litoral de Barcelona. Calas escondidas, fondos rocosos para hacer snorkel y paisajes naturales espectaculares.",
      lessTrafficTitle: "Menos tráfico marítimo",
      lessTrafficBody:
        "El puerto de Barcelona tiene un intenso tráfico de ferries, cruceros y embarcaciones comerciales. En Blanes navegas tranquilamente por aguas limpias y sin aglomeraciones.",
      realCostaBravaTitle: "La auténtica Costa Brava",
      realCostaBravaBody:
        "Desde Blanes puedes explorar calas secretas como Cala Sant Francesc, llegar a Lloret de Mar o incluso a Tossa de Mar. Es la puerta de entrada a la Costa Brava real, con acantilados, pinos y aguas color esmeralda.",
    },
    howToGet: {
      title: "Cómo llegar de Barcelona a Blanes",
      carTitle: "En coche",
      carDuration: "<strong>70 minutos</strong> por la AP-7",
      carBody:
        "Toma la autopista AP-7 dirección Girona/Francia. Salida 9 (Blanes). Aparcamiento gratuito junto al puerto.",
      trainTitle: "En tren",
      trainDuration: "<strong>90 minutos</strong> RENFE Rodalies",
      trainBody:
        "Línea R1 desde Barcelona Sants o Passeig de Gràcia hasta Blanes. Trenes cada 30 minutos. Estación a 10 min del puerto.",
      busTitle: "En autobús",
      busDuration: "<strong>80 minutos</strong> desde Estación del Nord",
      busBody:
        "Autobuses directos desde la Estación del Nord de Barcelona. Varias frecuencias diarias en temporada de verano.",
    },
    boats: {
      title: "Nuestros barcos",
      noLicenseTitle: "Excursión con patrón",
      noLicenseBody:
        "Para hasta 6 personas y sin titulación: nuestro patrón pilota y os lleva a las mejores calas entre Blanes y Tossa. El combustible se paga aparte.",
      noLicenseBullet1: "Hasta 6 personas",
      noLicenseBullet2: "Salidas de 2 a 4 horas",
      licensedTitle: "Barcos con licencia",
      licensedBody:
        "3 embarcaciones potentes para hasta 7 personas. Basta la Licencia de Navegación (LN) o un título superior. Mayor autonomía y velocidad para explorar toda la Costa Brava.",
      licensedBullet1: "Hasta 7 personas por barco",
      licensedBullet2: "Jornada completa disponible",
      viewAllCta: "Ver todos los barcos",
    },
    faqTitle: "Preguntas frecuentes",
    faqItems: [
      {
        question: "¿Puedo alquilar un barco sin licencia cerca de Barcelona?",
        answer: "Desde el 1 de octubre de 2026 (RD 1188/2025) ya no: para pilotar un barco a motor de alquiler hace falta titulación. En Blanes, a 70 minutos de Barcelona por la AP-7, tienes dos opciones: alquilar con la Licencia de Navegación (se saca en 1 día, sin examen) o salir con patrón en nuestra excursión privada, que no requiere titulación.",
      },
      {
        question: "¿Cuánto se tarda de Barcelona a Blanes?",
        answer: "En coche por la AP-7 se tarda aproximadamente 70 minutos. En tren RENFE (línea R1 Rodalies) unos 90 minutos desde Barcelona Sants o Passeig de Gràcia. También hay autobuses directos desde la Estación del Nord.",
      },
      {
        question: "¿Cuánto cuesta alquilar un barco en Blanes si vengo de Barcelona?",
        answer: "Los barcos con licencia van en packs desde {licBaja2h} € por 2 horas y la excursión privada con patrón sale desde {excursionBaja2h} €, con IVA, amarre y seguro incluidos; el combustible se paga aparte. Además, las calas de la Costa Brava quedan a minutos del puerto, con aguas más cristalinas y menos tráfico marítimo que en Barcelona.",
      },
    ],
    cta: {
      title: "Escapa de Barcelona y navega por la Costa Brava",
      subtitle:
        "A solo 70 minutos de Barcelona. Con el titulín o con patrón, aguas cristalinas y calas secretas te esperan.",
      reserveButton: "Reservar barco",
      viewPricesButton: "Ver precios",
    },
    blog: {
      title: "Artículos del blog",
      description:
        'Descubre más sobre navegar por la Costa Brava en nuestro <a href="{blogPath}" class="text-primary hover:underline font-medium">blog de navegación</a>.',
    },
  },

  faqPage: {
    schemaName: "Preguntas Frecuentes - Alquiler de Barcos en Blanes",
    schemaDescription:
      "Resuelve todas tus dudas sobre el alquiler de barcos en Blanes, Costa Brava",
    whatsappGenericMessage:
      "Hola, tengo una pregunta sobre el alquiler de barcos. ¿Podrían ayudarme?",
    contactTitle: "¿Más preguntas?",
    contactDesc:
      "Si no has encontrado la respuesta que buscabas, estamos aquí para ayudarte. Nuestro equipo responde rápidamente y estará encantado de resolver cualquier duda.",
    contactWhatsApp: "Preguntar por WhatsApp",
    contactBooking: "Reservar directamente",
    searchPlaceholder: "Busca: fianza, mascotas…",
    searchCount: "{n} respuestas",
    searchCountOne: "1 respuesta",
    searchEmpty: "No hemos encontrado «{q}». Pregúntanoslo y te contestamos por WhatsApp.",
    searchClear: "Borrar la búsqueda",
    categories: {
      all: "Todas",
      reservas: "Reservas y Precios",
      comparativas: "Comparativas y Recomendaciones",
      licencias: "Licencias y Requisitos",
      incluye: "Qué Incluye",
      navegacion: "Navegación y Seguridad",
      practica: "Información Práctica",
      temporada: "Temporada",
    },
    items: {
      precios: {
        question: "¿Cuáles son los precios del alquiler?",
        answer:
          "Nuestros precios varían según la embarcación y duración. Barcos con licencia desde {licBaja2h}€ sin gasolina incluida (2h, 4h, 8h). Excursión privada con patrón desde {excursionBaja2h}€ las 2 horas.",
      },
      reserva: {
        question: "¿Cómo puedo hacer una reserva?",
        answer:
          "Hacer una reserva es muy fácil: 1) Selecciona tu barco favorito, 2) Elige fecha, hora y duración, 3) Completa tus datos y extras, 4) Envía tu solicitud, 5) Te confirmamos disponibilidad por WhatsApp y el pago se gestiona directamente con nosotros (sin pagos online).",
      },
      pago: {
        question: "¿Qué formas de pago aceptan?",
        answer:
          "Aceptamos tarjeta de crédito/débito (Visa, Mastercard), transferencia bancaria, efectivo (solo en puerto, antes de salir) y Bizum (para clientes españoles). Se requiere una paga y señal de 50€ para confirmar la reserva.",
      },
      cancelacion: {
        question: "¿Cuál es la política de cancelación?",
        answer:
          "Cambio de fecha gratuito hasta 7 días antes de la salida (sujeto a disponibilidad). Si cancelamos nosotros por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo contratada puedes además cancelar tú con devolución íntegra (excluido el precio de la propia garantía) si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, aunque la salida fuera posible. Fuera de esos supuestos, las reservas confirmadas con depósito no se devuelven en dinero.",
      },
      sinLicencia: {
        question: "¿Puedo alquilar sin tener licencia náutica?",
        answer:
          "Desde el 1 de octubre de 2026, no: el RD 1188/2025 exige título náutico para alquilar cualquier barco a motor, y hemos retirado nuestros barcos sin licencia. Basta la Licencia de Navegación (titulín), que se saca en 1 día sin examen. Sin título, puedes salir con patrón en la excursión privada.",
      },
      normativa2026: {
        question: "¿Es verdad que en 2026 se acaba el alquiler de barcos sin licencia?",
        answer:
          "Sí, cambió la ley: el RD 1188/2025 exige un título náutico para alquilar cualquier embarcación a motor desde el 1 de octubre de 2026, y desde esa fecha ya no alquilamos barcos sin licencia. Basta la Licencia de Navegación (titulín), que se saca en 1 día sin examen, o cualquier título superior o extranjero equivalente. La excursión con patrón no se ve afectada: ahí el barco lo gobierna un profesional.",
      },
      titulin: {
        question: "¿Qué es el titulín y cómo me lo saco?",
        answer:
          "El titulín es la Licencia de Navegación: el título náutico más rápido de España. Se consigue en un día con 2 horas de teoría y 4 de prácticas en una escuela náutica autorizada, sin examen, y no caduca. Permite llevar barcos de hasta 6 metros, de día y hasta 2 millas de un abrigo: en nuestra flota cubre la Mingolla Brava 19, la Trimarchi 57S y la Pacific Craft 625. Lo expide cualquier escuela náutica autorizada. Nuestra propia escuela, Escola Nàutica Blanes (escolanauticablanes.com), abrirá en el puerto de Blanes: todavía no está autorizada, así que de momento solo tiene lista de espera.",
      },
      licenciasAceptadas: {
        question: "¿Qué licencias aceptan para barcos grandes?",
        answer:
          "Para barcos con licencia basta la Licencia de Navegación (LN), la titulación mínima: cubre toda nuestra flota. También aceptamos PNB (Patrón de Navegación Básica), PER (Patrón de Embarcaciones de Recreo), Capitán de Yate, licencias europeas equivalentes y licencias internacionales homologadas como el ICC. Debes presentar la licencia original el día del alquiler.",
      },
      edadMinima: {
        question: "¿Cuál es la edad mínima para alquilar?",
        answer:
          "El patrón debe tener mínimo 18 años. Los pasajeros no tienen límite de edad (con adulto responsable). Menores de 12 años deben llevar chaleco salvavidas obligatorio. El patrón debe presentar DNI o pasaporte válido.",
      },
      experiencia: {
        question: "¿Necesito experiencia previa navegando?",
        answer:
          "No es necesaria experiencia previa. Proporcionamos explicación completa del funcionamiento, mapa de la zona autorizada, consejos de seguridad, contacto directo para emergencias y embarcaciones fáciles de manejar.",
      },
      queIncluye: {
        question: "¿Qué está incluido en el precio?",
        answer:
          "Incluido: embarcación equipada, chalecos salvavidas, kit de seguridad, ancla y cabo, escalera de baño, instrucciones y mapa, seguro básico y soporte telefónico. La gasolina se paga aparte según el consumo.",
      },
      combustible: {
        question: "¿Tengo que pagar combustible?",
        answer:
          "Ninguno de nuestros barcos incluye el combustible. Las embarcaciones con licencia se entregan con el depósito lleno y al finalizar el alquiler nuestro equipo te acompaña a la gasolinera para llenar de nuevo el depósito. En la excursión privada con patrón el combustible se paga aparte, salvo que se acuerde un precio cerrado antes de reservar.",
      },
      extras: {
        question: "¿Qué extras puedo añadir?",
        answer:
          "Extras disponibles: Paddle Surf (+30€), Gafas de snorkel (+5€), Cámara acuática GoPro (+30€) y Patrón profesional (+100€).",
      },
      queLlevar: {
        question: "¿Qué debo llevar yo?",
        answer:
          "Imprescindible: DNI o pasaporte, licencia náutica (si aplica), protector solar, gorra/sombrero y toallas. Recomendado: comida y bebidas, gafas de sol, calzado antideslizante, ropa de cambio y cámara/móvil en bolsa estanca.",
      },
      porDondeNavegar: {
        question: "¿Por dónde puedo navegar?",
        answer:
          "Zona autorizada: al norte hasta Sant Feliu de Guíxols; al sur, sin límite. Con la Licencia de Navegación se navega hasta 2 millas de la costa. Calas recomendadas: Cala Brava, Cala Sant Francesc, Playa de Lloret.",
      },
      seguridad: {
        question: "¿Qué medidas de seguridad tienen?",
        answer:
          "Chalecos salvavidas homologados para todos, kit de seguridad reglamentario, GPS y plotter en barcos grandes, señalización marítima completa, contacto 24h para emergencias y revisiones diarias de embarcaciones.",
      },
      malTiempo: {
        question: "¿Qué pasa si hace mal tiempo?",
        answer:
          "Si suspendemos nosotros la salida por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. El criterio de suspensión es objetivo: aviso costero oficial de AEMET para la zona en la franja horaria de tu alquiler, viento sostenido o rachas superiores a 20 nudos, o la decisión de nuestro personal por motivos de seguridad. Con la Garantía de mal tiempo decides tú: si la previsión de AEMET publicada la víspera indica aviso costero o viento de 15 nudos o más para tu franja, puedes cancelar hasta la hora de salida con devolución íntegra (excluido el precio de la propia garantía), aunque la salida fuera posible. Sin la garantía, si la salida es posible y prefieres no venir, no hay devolución.",
      },
      emergencia: {
        question: "¿Qué hago en caso de emergencia?",
        answer:
          "Procedimiento de emergencia: 1) Mantén la calma, 2) Llámanos inmediatamente al +34 611 500 372, 3) Encontraremos tu posición gracias a los GPS instalados en nuestros barcos. Números de emergencia incluidos en el briefing.",
      },
      horarios: {
        question: "¿Cuáles son los horarios disponibles?",
        answer:
          "Horarios de alquiler: Media mañana (09:00 - 13:00), Tarde (14:00 - 18:00), Día completo (09:00 - 17:00), Atardecer (18:00 - 21:00). Los horarios pueden variar según temporada y disponibilidad.",
      },
      llegadaPuerto: {
        question: "¿Cuándo debo llegar al puerto?",
        answer:
          "Recomendamos llegar 30 minutos antes de la hora de salida para check-in y verificación de documentos, briefing de seguridad completo, explicación del funcionamiento, entrega de material y mapa, y resolver dudas de última hora.",
      },
      parking: {
        question: "¿Hay parking disponible?",
        answer:
          "Opciones de aparcamiento: Parking Puerto 10€/alquiler (dentro del puerto y delante del barco), Zona azul 1,5€/hora (10 min andando), Parking gratuito (20/30 min andando). En temporada alta recomendamos reservar plaza.",
      },
      equipaje: {
        question: "¿Puedo dejar equipaje en el puerto?",
        answer:
          "Opciones para equipaje: en la embarcación (espacio limitado pero seguro), consignas puerto (5€/día por maleta), hotel/apartamento (recomendamos dejar equipaje grande). Evita llevar objetos de valor.",
      },
      temporada: {
        question: "¿Cuándo está abierta la temporada?",
        answer:
          "Temporada alta: Junio - Septiembre. Temporada media: Abril-Mayo y Octubre. Cerrado: Noviembre - Marzo. La mejor época es mayo-junio y septiembre (menos masificado, buen tiempo).",
      },
      disponibilidad: {
        question: "¿Cómo puedo consultar disponibilidad?",
        answer:
          "Puedes consultar disponibilidad a través de nuestra web (calendario en tiempo real), WhatsApp (respuesta inmediata), teléfono (llamada directa) o email (consultas detalladas).",
      },
      antelacion: {
        question: "¿Con qué antelación debo reservar?",
        answer:
          "Recomendaciones: Temporada alta 1-2 semanas mínimo, fines de semana 3-5 días, entre semana posible reserva del día, grupos grandes máximo antelación posible. En julio-agosto reservar con al menos 2 semanas de antelación.",
      },
      comidaBebida: {
        question: "¿Puedo llevar comida y bebida a bordo?",
        answer:
          "¡Por supuesto! Puedes traer tu propia comida, bebidas y snacks. Tenemos nevera a bordo. Solo pedimos que no se use cristal por seguridad.",
      },
      fianza: {
        question: "¿Qué es la fianza y cuándo se devuelve?",
        answer:
          "La fianza es un depósito de seguridad (200-500€ según el barco) que se paga en el puerto antes de salir y se devuelve íntegramente al regresar si el barco está en buen estado.",
      },
      equipoSeguridad: {
        question: "¿Qué equipamiento de seguridad incluye el barco?",
        answer:
          "Todos nuestros barcos incluyen chalecos salvavidas para todos los pasajeros, botiquín de primeros auxilios, extintor, ancla, y kit de señalización según normativa.",
      },
      descuentos: {
        question: "¿Hay descuentos para grupos o reservas anticipadas?",
        answer:
          "El precio que ves ya es el final: no trabajamos con códigos de descuento. Las salidas de día completo salen mejor de precio por hora que las de medio día, y para grupos grandes te preparamos un presupuesto por WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "¿Hasta dónde puedo navegar desde Blanes?",
        answer:
          "Al norte, hasta Sant Feliu de Guíxols; al sur, sin límite. Te recomendamos las calas de Sa Forcanera, Cala Bona y Cala Sant Francesc.",
      },
      mascotas: {
        question: "¿Puedo llevar mascotas a bordo?",
        answer:
          "Sí, las mascotas son bienvenidas en nuestros barcos. Recomendamos traer agua fresca y una toalla para tu mascota. El animal debe llevar chaleco salvavidas si está disponible.",
      },
      pesca: {
        question: "¿Se puede pescar desde el barco?",
        answer:
          "Sí, puedes pescar desde nuestros barcos. Necesitarás tu propia licencia de pesca recreativa. No proporcionamos equipos de pesca, pero puedes traer los tuyos.",
      },
      diferenciaLicencia: {
        question: "¿Cuál es la diferencia entre barcos sin licencia y con licencia?",
        answer:
          "Hasta el 30 de septiembre de 2026 alquilábamos barcos sin licencia de hasta 15 CV y 4-5 plazas. Desde el 1 de octubre de 2026 la ley exige título para alquilar, así que alquilamos nuestras lanchas con licencia: motores de 80-115 CV, hasta 7 personas y autonomía para llegar a Tossa de Mar, desde {licBaja2h}€ (gasolina no incluida). Basta la Licencia de Navegación, que se saca en 1 día sin examen.",
      },
      precioBlanesVsLloret: {
        question: "¿Es más barato alquilar un barco en Blanes o en Lloret de Mar?",
        answer:
          "Operamos desde el Puerto de Blanes con nuestra propia flota: lanchas con licencia desde {licBaja2h}€ las 2 horas en temporada baja y excursión privada con patrón. Al no depender de intermediarios, ofrecemos precios más competitivos que otras localidades como Lloret de Mar o Tossa de Mar.",
      },
      barcoGrupoGrande: {
        question: "¿Qué barco recomendáis para un grupo grande?",
        answer:
          "Para grupos grandes recomendamos el Pacific Craft 625 (hasta 7 personas, con licencia) o nuestra Excursión Privada con patrón (hasta 6 personas, sin necesidad de licencia). La excursión con patrón es ideal si nadie del grupo tiene licencia náutica, ya que incluye un capitán profesional que os lleva a las mejores calas.",
      },
      precioCostaBrava: {
        question: "¿Cuánto cuesta alquilar un barco en la Costa Brava?",
        answer:
          "En la Costa Brava puedes alquilar una lancha con licencia desde {licBaja2h}€ las 2 horas en Blanes (gasolina aparte), con la Licencia de Navegación o un título superior. Sin título, la excursión privada con patrón sale desde {excursionBaja2h}€. Los precios varían según la duración, el tipo de barco y la temporada. Julio y agosto son temporada alta con precios más elevados; junio y septiembre ofrecen la mejor relación calidad-precio.",
      },
      tossaBarco: {
        question: "¿Se puede ir a Tossa de Mar en barco desde Blanes?",
        answer:
          "Sí, Tossa de Mar está a 30-45 minutos en barco desde Blanes con una de nuestras lanchas con licencia, o con nuestra excursión privada con patrón. La ruta costera de Blanes a Tossa es espectacular, con calas vírgenes y acantilados.",
      },
      excursionPatron: {
        question: "¿Cuánto cuesta una excursión en barco con patrón?",
        answer:
          "Nuestras excursiones privadas con patrón profesional parten desde {excursionBaja2h}€ por 2 horas para hasta 6 personas. El patrón os lleva a las mejores calas, se encarga de toda la navegación y no necesitáis licencia. Es la opción perfecta para familias o grupos que quieren disfrutar sin preocuparse de nada.",
      },
      seguroSinExperiencia: {
        question: "¿Es seguro alquilar un barco sin experiencia?",
        answer:
          "Totalmente seguro. Antes de salir a navegar, nuestro equipo te da un briefing de 15 minutos donde te explica el funcionamiento del barco, las normas de navegación y la zona autorizada. Quien pilota tiene al menos la Licencia de Navegación, con prácticas incluidas, y la zona de Blanes tiene aguas tranquilas y protegidas. Si prefieres no llevar el timón, sales con patrón.",
      },
      barcoVsExcursion: {
        question: "¿Qué es mejor, alquilar un barco o una excursión con patrón?",
        answer:
          "Depende de lo que busques. Alquilar una lancha con licencia (desde {licBaja2h}€ las 2 horas, con el titulín) te da total libertad para ir a tu ritmo y explorar por tu cuenta. La excursión con patrón (desde {excursionBaja2h}€/2h) es ideal si quieres relajarte completamente, no tienes título o quieres que te lleven a calas más lejanas como Tossa de Mar.",
      },
      mejorEpoca: {
        question: "¿Cuál es la mejor época para alquilar un barco en Blanes?",
        answer:
          "Septiembre es el mes estrella: el agua del mar está en su temperatura más cálida (24-25°C), los precios son de temporada media, hay menos turistas y las condiciones meteorológicas son excelentes. Junio y la primera quincena de julio también son muy buenas opciones.",
      },
    },
  },

  pricingPage: {
    heroTitle: "Precios Alquiler de Barcos en Blanes",
    heroSubtitle:
      "Consulta y compara los precios de nuestras lanchas con licencia y de la excursión privada con patrón. Temporada baja, media y alta.",
    fuelBadge: "Gasolina aparte, según consumo",
    fleetCountSuffix: "embarcaciones disponibles",
    portAccessible: "Puerto de Blanes: accesible desde",
    seasonLabels: {
      BAJA: "Abr-Jun, Sep-Oct",
      MEDIA: "Julio",
      ALTA: "Agosto",
    },
    seasonNames: {
      BAJA: "Temporada Baja",
      MEDIA: "Temporada Media",
      ALTA: "Temporada Alta",
    },
    seasonShort: {
      BAJA: "Baja",
      MEDIA: "Media",
      ALTA: "Alta",
    },
    licenseTypes: {
      none: "Sin licencia",
      navegacion: "Lic. Navegación",
      pnb: "PNB requerido",
      per: "PER requerido",
      patron_yate: "Patrón de Yate",
      capitan_yate: "Capitán de Yate",
      captained: "Con patrón",
    },
    licenseFallback: "Con licencia",
    table: {
      boat: "Barco",
      capacity: "Capacidad",
      license: "Licencia",
    },
    fuelIncludedTag: "Gasolina incl.",
    fuelIncludedFull: "Gasolina incluida",
    perHour: "/h",
    perHourLong: "/hora",
    from: "Desde",
    reserveButton: "Reservar",
    reserveSpecificButton: "Reservar {name}",
    peopleSuffix: "personas",
    info: {
      whatIncludesTitle: "¿Qué incluye el precio?",
      fuelIncludedItem: "<strong>Gasolina aparte</strong>, según el consumo real de la salida",
      insurance: "Seguro de responsabilidad civil con cobertura de accidentes para los ocupantes",
      briefing: "Formación de 15 minutos antes de zarpar",
      equipment: "Equipo de snorkel y paddle surf (según disponibilidad)",
      importantTitle: "Información importante",
      minPerHour:
        "Los precios mostrados son el <strong>mínimo por hora</strong>. Según la duración elegida, el precio por hora puede variar.",
      deposit:
        "Se requiere una <strong>fianza</strong> que se devuelve al finalizar el alquiler sin incidencias.",
      freeCancellation:
        "<strong>Cambio de fecha gratuito</strong> con un mínimo de 7 días de antelación.",
      licenseRequired:
        "Los barcos con licencia requieren <strong>Licencia de Navegación o título superior</strong> (PNB/PER) en vigor. La Licencia de Navegación basta para toda nuestra flota con licencia.",
    },
    faqTitle: "Preguntas frecuentes sobre precios",
    faq: {
      q1: "¿Cuánto cuesta alquilar un barco sin licencia en Blanes?",
      a1Template:
        "Desde el 1 de octubre de 2026 ya no alquilamos barcos sin licencia: el RD 1188/2025 exige título náutico para alquilar cualquier barco a motor. Con la Licencia de Navegación (titulín, se saca en 1 día sin examen) alquilas nuestras lanchas desde {licBaja2h} € las 2 horas en temporada baja; sin título, la excursión privada con patrón sale desde {excursionBaja2h} € las 2 horas.",
      q2: "¿La gasolina está incluida en el precio?",
      a2: "No. Ninguno de nuestros barcos incluye la gasolina: se paga aparte según el consumo real de la salida.",
      q3: "¿Hay diferencia de precio entre temporada baja y alta?",
      a3: "Sí. La temporada baja (abril-junio y septiembre-octubre) tiene los mejores precios. La temporada media es julio con precios intermedios, y la temporada alta es agosto con las tarifas más altas. Recomendamos reservar en temporada baja para la mejor relación calidad-precio.",
      q4: "¿Cuánto cuesta alquilar un barco con licencia?",
      a4Template:
        "Los barcos con licencia en Blanes cuestan desde {licBaja2h} €/2h en temporada baja. Basta la Licencia de Navegación (LN) o un título superior. Son barcos más potentes con mayor autonomía para explorar la Costa Brava.",
    },
    cta: {
      title: "Reserva tu barco al mejor precio",
      subtitle: "Elige tu barco, fecha y horario. Te confirmamos en menos de 2 horas.",
      button: "Reservar ahora",
    },
  },

  // Legal pages. Contract-style content kept in es.ts as the canonical
  // Spanish version (fuero jurídico España). Traducciones auto-generadas
  // son informativas — la version en castellano prevalece en caso de
  // discrepancia. El disclaimer se muestra siempre encima del body.
  legalPages: {
    legalDisclaimer:
      "Este texto está disponible en varios idiomas. En caso de discrepancia o ambigüedad en la traducción, la versión en castellano (español) prevalece a todos los efectos jurídicos.",

    privacy: {
      heroTitle: "Política de Privacidad",
      lastUpdated: "Última actualización: diciembre de 2026",
      sections: [
        {
          title: "1. Responsable del tratamiento",
          body: "Identidad: DAMAR COSTA BRAVA S.L. (marca comercial Costa Brava Rent a Boat)\nCIF: B22566327\nDomicilio: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, España\nTeléfono: +34 611 500 372\nEmail de contacto: info@costabravarentaboat.com",
        },
        {
          title: "2. Datos personales que recopilamos",
          body: "Datos que nos facilitas:\n- Reserva o solicitud: nombre y apellidos, teléfono, correo electrónico, idioma, fecha y hora, embarcación, número de personas y extras.\n- Si pides un barco desde tu cuenta de Escola Nàutica Blanes, que es de la misma empresa, esos mismos datos, el título náutico que indicas y tu código de descuento nos llegan desde allí.\n- Tienda y tarjetas regalo: nombre, correo electrónico, teléfono y, si eliges envío a domicilio, la dirección de entrega. Los datos de la tarjeta los trata directamente Stripe; nosotros no los vemos ni los guardamos.\n- Guía gratuita y newsletter: tu correo electrónico e idioma.\n- Junto a tu solicitud de reserva guardamos el origen de la visita (la campaña o web que te trajo).\n- En el puerto, para firmar el contrato: documento de identidad y titulación náutica del patrón.\n\nDatos que se recogen al navegar:\n- Cookies técnicas y de preferencia (idioma, tu elección de cookies).\n- Solo si aceptas las cookies: datos de navegación (dirección IP, navegador, páginas visitadas) e identificadores de cookies de Google Analytics, Google Ads y Meta.\n\nNo recopilamos datos de categorías especiales (salud, origen racial, opiniones políticas, etc.) ni datos de menores de 14 años.",
        },
        {
          title: "3. Finalidad del tratamiento y base jurídica",
          body: "Gestionamos tus datos con las siguientes finalidades y bases jurídicas (RGPD):\n\n- Gestión y confirmación de reservas de embarcaciones: Art. 6.1.b, ejecución de un contrato o medidas precontractuales a tu petición\n- Envío de recordatorios y comunicaciones relativas a la reserva: Art. 6.1.b, ejecución de un contrato\n- Venta y entrega de productos de la tienda y de tarjetas regalo: Art. 6.1.b, ejecución de un contrato\n- Atención al cliente y resolución de incidencias: Art. 6.1.b y 6.1.f, ejecución de contrato / interés legítimo\n- Envío de la guía gratuita y de emails ocasionales con novedades y ofertas: Art. 6.1.a, consentimiento al suscribirte (puedes darte de baja desde cualquier email)\n- Análisis estadístico del tráfico web (Google Analytics): Art. 6.1.a, consentimiento (banner de cookies)\n- Medición de la eficacia de nuestros anuncios (Google Ads y Meta): Art. 6.1.a, consentimiento (banner de cookies). Solo si lo has dado, al enviar una solicitud de reserva comunicamos a Meta tu email y teléfono cifrados con hash (SHA-256), tu IP y tu navegador para saber qué anuncio la generó\n- Cumplimiento de obligaciones legales y fiscales: Art. 6.1.c, obligación legal\n\nNo tomamos decisiones automatizadas con efectos jurídicos sobre ti ni elaboramos perfiles a partir de tus datos de reserva.\n\nPromoción ADIOSPEDRO: si te registras en la página de la promoción tratamos tu nombre, email, móvil y usuario de Instagram para generar tu código, gestionar la promoción y comprobar que los datos son reales cuando canjees el descuento (Art. 6.1.b). Si marcas la casilla correspondiente, también para enviarte novedades y ofertas (Art. 6.1.a). Si aceptas novedades, los emails se envían mediante Resend (EE. UU.), encargado del tratamiento. Conservación: hasta 12 meses después de que termine la promoción; las novedades, hasta que te des de baja.",
        },
        {
          title: "4. Plazos de conservación",
          body: "- Datos de reserva, pedidos de la tienda y tarjetas regalo: 5 años desde la fecha del servicio o la compra (RD 1619/2012, Ley 58/2003 General Tributaria).\n- Comunicaciones por WhatsApp/email: 1 año desde la última comunicación, salvo reclamación en curso.\n- Newsletter: hasta que te des de baja.\n- Datos de análisis web (Google Analytics): 14 meses.\n- Cookies: el plazo de cada una figura en la Política de Cookies.",
        },
        {
          title: "5. Destinatarios y transferencias internacionales",
          body: "Para prestar el servicio, tus datos los tratan por cuenta nuestra estos proveedores (encargados del tratamiento):\n\n- Neon Inc. (EE. UU.): base de datos donde se guardan reservas, pedidos y suscripciones. Transferencia amparada en las Cláusulas Contractuales Tipo de la Comisión Europea.\n- Hetzner Online GmbH (Alemania): alojamiento del servidor web, en centros de datos de la UE.\n- Resend (Resend, Inc., EE. UU.): envío de emails de confirmación, recordatorios y newsletter. Transferencia amparada en las Cláusulas Contractuales Tipo de la Comisión Europea.\n- Twilio Inc. (EE. UU.): avisos internos por WhatsApp al equipo cuando entra una reserva. Transferencia amparada en el Marco de Privacidad de Datos UE-EE. UU. y en las Cláusulas Contractuales Tipo.\n- Stripe Payments Europe Ltd. (Irlanda): cobro con tarjeta de los pedidos de la tienda y las tarjetas regalo. Stripe actúa como encargado para procesar el pago y como responsable independiente para sus propias obligaciones legales (prevención del fraude y normativa financiera).\n\nSolo si aceptas las cookies:\n- Google LLC (EE. UU.): Google Analytics, Google Tag Manager y Google Ads. Transferencia amparada en el Marco de Privacidad de Datos UE-EE. UU.\n- Meta Platforms Ireland Ltd. (Irlanda): Píxel de Meta y API de Conversiones, para medir nuestros anuncios en Facebook e Instagram. Meta puede transferir datos a EE. UU. al amparo del Marco de Privacidad de Datos UE-EE. UU.\n\nOtros destinatarios:\n- WhatsApp (Meta Platforms Ireland Ltd.): canal de comunicación para gestionar reservas, solo si nos escribes por WhatsApp. Esas comunicaciones están sujetas también a la política de privacidad de WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): si eliges recoger un pedido de la tienda en su establecimiento, le facilitamos tu nombre y el número de pedido para entregártelo.\n- Empresa de transporte: si eliges envío a domicilio, tu nombre, dirección y teléfono para la entrega.\n- Administraciones públicas y juzgados, cuando lo exija la ley.\n\nNo vendemos ni cedemos tus datos a terceros con fines comerciales.",
        },
        {
          title: "6. Tus derechos (ARCO+)",
          body: "En virtud de los artículos 15 a 22 del RGPD y la LOPD-GDD, tienes derecho a:\n\n- Acceso: obtener confirmación sobre si tratamos tus datos y, en su caso, una copia.\n- Rectificación: solicitar la corrección de datos inexactos.\n- Supresión (derecho al olvido): pedir la eliminación de tus datos cuando ya no sean necesarios para los fines para los que fueron recogidos, salvo obligación legal de conservación.\n- Oposición: oponerte al tratamiento basado en interés legítimo.\n- Limitación del tratamiento: solicitar que suspendamos el tratamiento mientras se resuelve una reclamación.\n- Portabilidad: recibir tus datos en formato estructurado y legible por máquina.\n- Retirada del consentimiento: puedes retirar en cualquier momento el consentimiento prestado sin que ello afecte a la licitud del tratamiento previo. El de las cookies, desde «Configurar cookies» en el pie de página; el de la newsletter, desde el enlace de baja de cualquier email.\n\nCómo ejercer tus derechos: envía un email a info@costabravarentaboat.com indicando el derecho que deseas ejercer, desde la dirección de correo con la que hiciste la reserva o la suscripción. Solo te pediremos un documento identificativo si tenemos dudas razonables sobre tu identidad (art. 12.6 RGPD). Responderemos en el plazo máximo de 1 mes.\n\nSi consideras que el tratamiento no es conforme al RGPD, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD): www.aepd.es",
        },
        {
          title: "7. Medidas de seguridad",
          body: "Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos contra accesos no autorizados, pérdida o destrucción accidental, conforme al art. 32 RGPD:\n- Transmisión cifrada mediante HTTPS (TLS 1.2+)\n- Acceso restringido a los datos mediante autenticación\n- Cabeceras de seguridad HTTP (Content-Security-Policy, X-Frame-Options, etc.)\n- Limitación de velocidad de peticiones (rate limiting) para prevenir ataques",
        },
        {
          title: "8. Cookies",
          body: "Para información detallada sobre las cookies que utilizamos, consulta nuestra Política de Cookies.",
        },
        {
          title: "9. Lista de espera de Escola Nàutica Blanes",
          body: "Si te apuntas a la lista de espera de Escola Nàutica Blanes, este apartado explica qué hacemos con tus datos. Es el mismo texto que ves junto al formulario.\n\n- Datos: nombre y apellidos, correo electrónico, teléfono (opcional), idioma, código de quien te invita (opcional) y el origen de la visita (la campaña o web que te trajo).\n- Responsable: DAMAR COSTA BRAVA S.L., titular de Costa Brava Rent a Boat y de Escola Nàutica Blanes.\n- Finalidad: Avisarte por correo cuando la escuela tenga la primera convocatoria y darte tu código de invitación; si nos das el teléfono, también comprobar tu descuento de cliente. Nada de publicidad de terceros ni de venta de datos.\n- Base legal: Tu consentimiento (art. 6.1.a del RGPD), que das marcando la casilla. Guardamos la fecha y la hora en que lo diste. Puedes retirarlo cuando quieras y eso no afecta al tratamiento anterior.\n- Conservación: Hasta que te avisemos de la apertura y decidas si te interesa, o hasta que pidas que los borremos. Si el proyecto de escuela no sale adelante, se borran igualmente.\n- Destinatarios: Nadie más, salvo los proveedores técnicos necesarios para que el sitio funcione (alojamiento del servidor y de la base de datos), que actúan como encargados del tratamiento. La lista de espera la guarda el sistema propio de la escuela. A Google Analytics solo llega que alguien se ha apuntado, sin nombre, correo ni teléfono.\n- Tus derechos: Puedes pedir acceso a tus datos, su rectificación, su supresión, la limitación del tratamiento, su portabilidad, y oponerte al tratamiento. Escribe a {schoolEmail} y lo resolvemos. Si tienes cuenta, lo ves y lo borras tú mismo. Si crees que no lo hemos hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
        },
        {
          title: "10. Lista de espera del Boat Club",
          body: "Si te apuntas a la lista de espera del Boat Club, este apartado explica qué hacemos con tus datos.\n\n- Datos: nombre y apellidos, teléfono, correo electrónico (opcional), idioma, si tienes la Licencia de Navegación Básica, el plan que te interesa y el origen de la visita (la campaña o web que te trajo).\n- Responsable: DAMAR COSTA BRAVA S.L., titular de Costa Brava Rent a Boat y del Boat Club.\n- Finalidad: Avisarte cuando abramos plazas y explicarte los planes. Nada de publicidad de terceros ni de venta de datos.\n- Base legal: Tu consentimiento (art. 6.1.a del RGPD), que das al enviar el formulario. Puedes retirarlo cuando quieras y eso no afecta al tratamiento anterior.\n- Conservación: Hasta que abramos plazas y decidas si te interesa, o hasta que pidas que los borremos.\n- Destinatarios: Nadie más, salvo los proveedores técnicos necesarios para que el sitio funcione (alojamiento del servidor y de la base de datos), que actúan como encargados del tratamiento.\n- Medición: Contamos en Google Analytics que alguien se ha apuntado, sin nombre, correo ni teléfono. Si aceptas las cookies de marketing, también se lo comunicamos a Meta con tu correo y tu teléfono cifrados, para medir nuestros anuncios.\n- Tus derechos: Puedes pedir acceso a tus datos, su rectificación, su supresión, la limitación del tratamiento, su portabilidad, y oponerte al tratamiento. Escribe a costabravarentaboat@gmail.com y lo resolvemos. Si crees que no lo hemos hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
        },
        {
          title: "11. Consultas desde asistentes de IA",
          body: "Ofrecemos un conector de solo lectura para que asistentes de IA como Claude o ChatGPT puedan consultar nuestros barcos, precios y disponibilidad, si tú decides usarlo.\n\n- Qué recibimos: los datos de cada consulta (por ejemplo, el barco, la fecha o las palabras que se buscan), la dirección IP y el identificador del servicio del asistente. No recibimos tu conversación, y el conector nunca pide tu nombre, tu correo ni tu teléfono.\n- Finalidad y base legal: Responder a la consulta y proteger el servicio frente a abusos. Interés legítimo (art. 6.1.f del RGPD).\n- Conservación: No guardamos las consultas. La dirección IP se usa solo un momento, para limitar el número de peticiones. Si una consulta falla, puede quedar un registro técnico del error para poder corregirlo.\n- Destinatarios: Nadie más, salvo los proveedores técnicos que alojan el servicio.\n- Reservas: El conector no reserva. Si abres el enlace y envías el formulario de solicitud, se aplican los apartados 2 a 5, y guardamos desde qué asistente llegaste.\n- El asistente: Tu conversación la trata el proveedor del asistente según su propia política de privacidad.",
        },
        {
          title: "12. Cambios en esta política",
          body: "Podemos actualizar esta política de privacidad para reflejar cambios legales o en nuestros servicios. Te notificaremos los cambios relevantes mediante un aviso en la web. La fecha de última actualización siempre aparecerá al inicio de este documento.",
        },
      ],
    },

    cookies: {
      heroTitle: "Política de Cookies",
      lastUpdated: "Última actualización: noviembre de 2026",
      sections: [
        {
          title: "1. Qué son las cookies",
          body: "Una cookie es un pequeño fichero que una web guarda en tu navegador para recordar información sobre tu visita. Esta política explica, conforme al artículo 22.2 de la Ley 34/2002 (LSSI-CE), qué cookies y tecnologías similares (como el almacenamiento local del navegador) usa costabravarentaboat.com, para qué y durante cuánto tiempo.",
        },
        {
          title: "2. Cookies técnicas y de preferencia (siempre activas)",
          body: "Son necesarias para que la web funcione o para recordar lo que tú has elegido. No requieren consentimiento.\n\n- cookieConsent (propia, cookie y almacenamiento local): guarda tu elección en el banner de cookies. Duración: 1 año.\n- costa-brava-language (propia, cookie y almacenamiento local): idioma elegido. Duración: 1 año.\n- theme (propia, almacenamiento local): modo claro u oscuro. Persistente hasta que borres los datos del navegador.\n- cbrb_lastVisit (propia, almacenamiento local): fecha de tu última visita, para mostrarte el aviso de bienvenida al volver. Persistente hasta que borres los datos del navegador.\n- Cookies de sesión del proceso de reserva y del carrito de la tienda (propias): se borran al cerrar el navegador.\n- Cookies de Stripe (terceros, solo en la página de pago): prevención del fraude en el cobro.",
        },
        {
          title: "3. Almacenamiento propio de sesión para medir campañas",
          body: "Datos que se guardan solo en tu navegador mientras dura la visita y se borran al cerrarlo. No se comparten con terceros.\n\n- cb_attribution y cbrab_utm (propias, almacenamiento de sesión): origen de la visita (parámetros utm de la campaña que te trajo). Si envías una solicitud de reserva, se guarda con ella para saber qué campaña funciona.\n- ab_session_id (propia, almacenamiento de sesión): identificador aleatorio para mostrar de forma coherente una misma versión de la página en las pruebas A/B.",
        },
        {
          title: "4. Cookies de análisis (solo con tu consentimiento)",
          body: "Nos permiten contar visitas y saber qué páginas funcionan mejor. Solo se instalan si pulsas «Aceptar todas»; hasta entonces no se carga ningún script de Google.\n\n- _ga (Google Analytics, Google LLC): distingue usuarios únicos. Duración: 2 años.\n- _ga_<ID> (Google Analytics, Google LLC): mantiene el estado de la sesión. Duración: 2 años.",
        },
        {
          title: "5. Cookies publicitarias (solo con tu consentimiento)",
          body: "Sirven para medir qué anuncios de Google, Facebook e Instagram traen reservas. Solo se instalan si pulsas «Aceptar todas».\n\n- _gcl_au y _gcl_aw (Google Ads, Google LLC): atribuyen visitas y reservas a un anuncio de Google. Duración: 90 días.\n- _fbp (Meta Platforms Ireland Ltd.): identifica el navegador para medir los anuncios de Meta. Duración: 90 días.\n- _fbc (Meta Platforms Ireland Ltd.): guarda el clic en un anuncio de Meta. Duración: 90 días.\n- _msclkid (Microsoft Advertising, propia): guarda el clic en un anuncio de Bing. Duración: 90 días.\n\nCon tu consentimiento también usamos la API de Conversiones de Meta, explicada en la Política de Privacidad.",
        },
        {
          title: "6. Cómo aceptar, rechazar o retirar tu consentimiento",
          body: "Al entrar por primera vez verás un banner con dos opciones del mismo peso: «Aceptar todas» y «Solo esenciales». Si eliges «Solo esenciales», solo se usan las cookies técnicas del apartado 2 y el almacenamiento de sesión del apartado 3.\n\nPuedes cambiar de opinión cuando quieras desde el enlace «Configurar cookies» del pie de página: el banner vuelve a aparecer y, si retiras el consentimiento, borramos las cookies de análisis y publicitarias y recargamos la página.\n\nTambién puedes bloquear o borrar las cookies desde la configuración de tu navegador (Chrome, Firefox, Safari o Edge). Si bloqueas las técnicas, parte de la web puede dejar de funcionar.",
        },
        {
          title: "7. Transferencias internacionales",
          body: "Google y Meta pueden tratar datos en Estados Unidos. Esas transferencias están amparadas en el Marco de Privacidad de Datos UE-EE. UU. Más información en la Política de Privacidad.",
        },
        {
          title: "8. Contacto",
          body: "Si tienes dudas sobre esta política, escríbenos a info@costabravarentaboat.com.",
        },
      ],
    },

    // Aviso que solo se muestra fuera del castellano en /condiciones-generales:
    // el clausulado es el espejo del contrato que se firma en el CRM y vive en
    // castellano, que es la version que prevalece. En vez de traducirlo sin
    // validar, se remite al clausulado equivalente de Terminos y Condiciones,
    // que si esta en los 8 idiomas.
    condicionesGeneralesPage: {
      langNoticeBody:
        "El texto del contrato de alquiler está redactado en castellano, que es la versión que prevalece. Puedes leer el clausulado equivalente traducido a tu idioma en {termsLink}.",
      langNoticeLink: "Términos y Condiciones",
    },

    terms: {
      heroTitle: "Términos y Condiciones",
      lastUpdated: "Última actualización: noviembre de 2026",
      sections: [
        {
          title: "1. Identificación del titular",
          body: "Razón social: DAMAR COSTA BRAVA S.L. (que opera bajo la marca comercial Costa Brava Rent a Boat)\nCIF: B22566327\nDomicilio social: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, España\nTeléfono de contacto: +34 611 500 372\nCorreo electrónico: info@costabravarentaboat.com\nActividad: alquiler de embarcaciones de recreo (con titulación náutica o con patrón) y de motos de agua en el Puerto de Blanes, Costa Brava.",
        },
        {
          title: "2. Objeto",
          body: "Las presentes Condiciones Generales regulan la relación contractual entre Costa Brava Rent a Boat (en adelante, el prestador) y cualquier persona que utilice el sitio web costabravarentaboat.com o contrate los servicios de alquiler de embarcaciones (en adelante, el cliente).\n\nLa utilización del sitio web y la formalización de una reserva implican la aceptación plena y sin reservas de las presentes condiciones.",
        },
        {
          title: "3. Proceso de reserva",
          body: "La web captura solicitudes de reserva. El cliente completa un formulario con fecha, barco, duración y datos de contacto. El prestador confirmará manualmente la disponibilidad y enviará un mensaje de confirmación por WhatsApp o correo electrónico.\n\nEn el alquiler de embarcaciones el pago se gestiona de forma presencial en el Puerto de Blanes, en el momento de embarcar: la web no cobra automáticamente el importe del alquiler. Los productos de la tienda y las tarjetas regalo sí se pagan en línea con tarjeta en el momento de la compra, según las secciones 13 a 17.\n\nLa reserva queda firme solo tras la confirmación explícita del prestador.\n\nDerecho de desistimiento: el alquiler de una embarcación o de una moto de agua para una fecha concreta es un servicio de esparcimiento y, conforme al artículo 103.l del Real Decreto Legislativo 1/2007, no está sujeto al derecho de desistimiento de 14 días. Los cambios y cancelaciones se rigen por la sección 7.",
        },
        {
          title: "4. Requisitos para el arrendatario",
          body: "- El patrón debe ser mayor de 18 años y presentar DNI o pasaporte en vigor.\n- El patrón debe presentar la titulación náutica original (Licencia de Navegación, PER, PNB, Capitán de Yate o equivalente europea). Desde el 1 de octubre de 2026 (RD 1188/2025) no se alquilan embarcaciones sin titulación; en la excursión con patrón profesional el cliente no necesita titulación.\n- Los menores de edad deberán ir acompañados de un adulto responsable y llevar chaleco salvavidas obligatorio durante la navegación.",
        },
        {
          title: "5. Fianza y condiciones de pago",
          body: "Antes de zarpar se abona una fianza (500 € en las embarcaciones con titulación) que se devuelve íntegramente al regreso si la embarcación es entregada en el mismo estado en que se recibió. El importe vigente es siempre el que figura en el momento de la reserva y en el contrato que se firma en el puerto.\n\nEl cliente puede contratar de forma voluntaria la Fianza reducida, que rebaja el importe retenido a cambio de un precio cerrado. Es una garantía comercial propia y no un contrato de seguro; su precio no es reembolsable.\n\nEn caso de daños, pérdida de material o incumplimiento de la zona de navegación autorizada, el prestador podrá retener total o parcialmente la fianza para cubrir los costes.",
        },
        {
          title: "6. Zona de navegación y duración",
          body: "Zona autorizada: al norte hasta el puerto de Sant Feliu de Guíxols y, en todo caso, dentro de 2 millas de la costa y de los límites de la titulación del patrón. Navegar fuera de esa zona deja la salida sin cobertura del seguro.\n\nLa velocidad máxima en puertos y en los canales balizados de las playas es de 3 nudos. Debe respetarse la zona de bañistas, fondear fuera de las boyas amarillas, navegar a más de 200 m de playas y acantilados y mantener 100 m de distancia con las boyas de submarinistas.\n\nLas embarcaciones deberán regresar al Puerto de Blanes antes del fin de la franja horaria contratada. Si el check-out se realiza más tarde de la hora estipulada sin aviso se cobrará la tarifa horaria vigente de la embarcación incrementada en un 50 % por cada fracción de 30 minutos de retraso (en las embarcaciones sin tarifa de 1 hora, la tarifa horaria es la mitad del precio de 2 horas de la temporada).",
        },
        {
          title: "7. Política de cancelación",
          body: "- Cambio de fecha gratuito hasta 7 días antes de la salida, sujeto a disponibilidad de la embarcación.\n- Suspensión por mal tiempo decidida por la empresa: el cliente elige entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero de las cantidades abonadas.\n- Criterio objetivo de suspensión: aviso costero oficial de AEMET para la zona de navegación en la franja horaria del alquiler, viento sostenido o rachas superiores a veinte nudos, o la decisión del personal de la empresa por motivos de seguridad.\n- Garantía de mal tiempo contratada: el cliente puede cancelar por su cuenta, hasta la hora de salida, con devolución íntegra de las cantidades abonadas por el alquiler (excluido el importe de la propia garantía, que no es reembolsable) cuando la previsión de AEMET publicada el día anterior para la zona y la franja del alquiler indique aviso costero o viento sostenido o rachas de quince nudos o más, aunque la empresa considere posible la salida.\n- Si la salida no puede realizarse por causa imputable a la empresa (avería u otra), se devuelven las cantidades abonadas.\n- Fuera de los supuestos anteriores, la cancelación por el cliente o la no presentación no da derecho a la devolución de las reservas confirmadas con depósito.\n\nLa Garantía de mal tiempo y la Fianza reducida son garantías comerciales propias de Costa Brava Rent a Boat y no constituyen un contrato de seguro. La decisión sobre suspensión por condiciones meteorológicas corresponde al prestador y se toma con criterios de seguridad. Comunicación por escrito a info@costabravarentaboat.com o WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Obligaciones del cliente",
          body: "El cliente se compromete a:\n- Usar la embarcación conforme a las instrucciones recibidas en el briefing de seguridad.\n- No superar la capacidad máxima autorizada para cada embarcación.\n- No realizar actividades prohibidas (pesca ilegal, acceso a reservas marinas protegidas, consumo de sustancias durante la navegación, etc.).\n- Notificar inmediatamente al prestador cualquier incidencia, avería o accidente.\n- Respetar la normativa de la Capitanía Marítima de Girona y las señalizaciones marítimas.",
        },
        {
          title: "9. Responsabilidad y seguro",
          body: "Todas las embarcaciones cuentan con el seguro de Responsabilidad Civil de suscripción obligatoria para embarcaciones de recreo (RD 607/1999), ampliado con una Responsabilidad Civil voluntaria, que responde de los daños causados a terceros. Cuentan además con cobertura de accidentes para los ocupantes, con asistencia médica e indemnización por fallecimiento o invalidez conforme a los capitales de la póliza de cada embarcación. La cobertura se aplica durante la navegación dentro de la zona autorizada y al número de plazas homologado de cada embarcación: sobrepasarlo deja la salida entera fuera de cobertura.\n\nQuedan excluidas las actividades que conlleven el arrastre de artefactos (bananas, ruedas neumáticas, esquís y similares), de las que responde el arrendatario. Tampoco se cubren los daños derivados de uso negligente, embriaguez, navegación fuera de la zona permitida, condiciones meteorológicas adversas ignoradas tras aviso, o incumplimiento de las instrucciones de seguridad.\n\nAntes de zarpar se informa al cliente del alcance exacto de la póliza; cualquier daño que exceda la cobertura o la fianza corre a cargo del arrendatario.",
        },
        {
          title: "10. Propiedad intelectual",
          body: "Todos los contenidos del sitio web (textos, imágenes, logotipos, marcas, diseño) son propiedad de Costa Brava Rent a Boat o de terceros con licencia. Queda prohibida su reproducción, distribución o modificación sin autorización expresa por escrito.",
        },
        {
          title: "11. Legislación aplicable y jurisdicción",
          body: "Estas condiciones se rigen por la legislación española. Para cualquier controversia son competentes los Juzgados y Tribunales de Blanes, sin perjuicio del fuero que legalmente corresponda al cliente consumidor, que en ningún caso renuncia al de su domicilio.\n\nHay hojas oficiales de reclamación a disposición del cliente consumidor, que también puede acudir a los servicios públicos de consumo (Agència Catalana del Consum).",
        },
        {
          title: "12. Modificaciones",
          body: "Costa Brava Rent a Boat se reserva el derecho a modificar estas condiciones en cualquier momento, publicando la nueva versión en el sitio web. La versión aplicable es la vigente en el momento de la reserva.",
        },
        {
          title: "13. Tienda online: identificación del vendedor",
          body: "Las secciones 13 a 16 regulan exclusivamente la compra de los productos físicos de la sección Tienda de este sitio web (las tarjetas regalo y las actividades de motos de agua se rigen por las secciones 17 y 18) (colección Costa Brava Culture, en colaboración con Laura Cabanas). El vendedor de estos productos es DAMAR COSTA BRAVA S.L., CIF B22566327, con domicilio a efectos de notificaciones en Carrer Esplanada del Port, 17300 Blanes, Girona, España, teléfono +34 611 500 372 y correo electrónico info@costabravarentaboat.com (en adelante, el vendedor). Las secciones 1 a 12 se refieren al servicio de alquiler de embarcaciones y no son de aplicación a las compras de la tienda.",
        },
        {
          title: "14. Tienda online: precios, pago y entrega",
          body: "Todos los precios de la tienda se muestran en euros y con el IVA incluido. El pago se realiza por adelantado a través de la pasarela de pago segura de Stripe; el vendedor no accede a los datos de la tarjeta ni los almacena.\n\nOpciones de entrega:\n- Recogida gratuita en el Puerto de Blanes, coordinando el horario por WhatsApp.\n- Recogida gratuita en la tienda de Laura Cabanas, Carrer del Carme 5, Lloret de Mar.\n- Envío a domicilio en la España peninsular por 4,95 EUR, con entrega estimada de 3 a 7 días laborables desde la confirmación del pago.\n\nSi tras el pago un producto no estuviera disponible, el vendedor lo comunicará al cliente lo antes posible y le reembolsará el importe correspondiente.",
        },
        {
          title: "15. Tienda online: derecho de desistimiento",
          body: "El cliente tiene derecho a desistir de la compra, sin necesidad de indicar el motivo, en un plazo de 14 días naturales desde que recibe o recoge el producto. Para ejercerlo basta una declaración inequívoca dentro de ese plazo, por correo electrónico a info@costabravarentaboat.com o por WhatsApp al +34 611 500 372, indicando el número de pedido. Puede utilizarse este modelo, aunque no es obligatorio: comunico que desisto de mi contrato de venta del siguiente producto [producto], pedido el [fecha] y recibido el [fecha]; nombre, dirección y fecha.\n\nEl producto debe devolverse sin usar y en su estado original en un plazo máximo de 14 días naturales desde la comunicación, entregándolo en cualquiera de los dos puntos de recogida o enviándolo a la dirección que facilite el vendedor; los costes directos de la devolución por envío corren a cargo del cliente. El vendedor reembolsará todos los pagos recibidos, incluidos los gastos de entrega iniciales si los hubo, en un plazo de 14 días naturales desde la comunicación del desistimiento y por el mismo medio de pago de la compra; puede retener el reembolso hasta recibir el producto o una prueba de su devolución.",
        },
        {
          title: "16. Tienda online: garantía legal y reclamaciones",
          body: "Todos los productos de la tienda cuentan con la garantía legal de conformidad de 3 años desde la entrega, conforme al Real Decreto Legislativo 1/2007. Si el producto presenta una falta de conformidad (defecto de fabricación, daño en el transporte u otra discrepancia con lo comprado), el cliente puede exigir su reparación o sustitución sin coste alguno y, si no fueran posibles o resultaran desproporcionadas, la reducción del precio o la resolución de la compra; en estos casos los gastos de devolución corren a cargo del vendedor.\n\nPara cualquier reclamación relacionada con la tienda, el cliente puede dirigirse al vendedor por los canales indicados en la sección 13. Hay hojas de reclamaciones a disposición del consumidor.",
        },
        {
          title: "17. Tarjetas regalo",
          body: "Las tarjetas regalo se compran en línea con tarjeta bancaria y se entregan por correo electrónico con un código único. Son válidas durante 12 meses desde su emisión, canjeables contra cualquier servicio de alquiler sujeto a disponibilidad, y no son fraccionables en varias reservas ni canjeables por dinero.\n\nPuedes desistir de la compra de una tarjeta regalo en un plazo de 14 días naturales desde la compra, sin indicar el motivo, siempre que el código no se haya canjeado: basta con escribir a info@costabravarentaboat.com o por WhatsApp al +34 611 500 372, y te devolveremos el importe por el mismo medio de pago en un máximo de 14 días. Si la tarjeta no llega a utilizarse dentro del plazo de validez, el importe no se reembolsa.",
        },
        {
          title: "18. Motos de agua y otras actividades náuticas",
          body: "Las motos de agua y el eFoil que se ofrecen en este sitio web se prestan en la modalidad de solicitud: la web recoge la petición y el servicio se confirma, contrata y abona directamente en el punto de salida. No requieren titulación náutica y se realizan siempre en circuito acotado o en excursión acompañada por un guía.\n\nEl participante debe ser mayor de 18 años (o menor acompañado de un adulto responsable en las modalidades que lo permitan), seguir en todo momento las instrucciones del guía y utilizar el chaleco salvavidas durante toda la actividad. Las condiciones económicas concretas, la fianza si la hubiera y la política de cancelación aplicables a estas actividades son las que se comunican al cliente en el momento de confirmar la solicitud.",
        },
      ],
    },

    legalNotice: {
      heroTitle: "Aviso Legal",
      lastUpdated: "Última actualización: noviembre de 2026",
      identificationTitle: "1. Datos identificativos del titular",
      labels: {
        legalName: "Razón social",
        taxId: "CIF",
        registry: "Datos registrales",
        address: "Domicilio social",
        phone: "Teléfono",
        email: "Correo electrónico",
        activity: "Actividad",
      },
      activityValue: "Alquiler de embarcaciones de recreo (con titulación náutica o con patrón) y de motos de agua en el Puerto de Blanes (Girona), y venta de productos de la colección propia y tarjetas regalo a través de la tienda en línea.",
      sections: [
        {
          title: "2. Objeto y ámbito de aplicación",
          body: "El presente aviso legal recoge la información que el artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), obliga a poner a disposición de los usuarios del sitio web costabravarentaboat.com.\n\nEl acceso al sitio web atribuye la condición de usuario e implica la aceptación de las condiciones aquí recogidas. Las condiciones contractuales del alquiler y de la tienda se detallan en los Términos y Condiciones y en las Condiciones Generales del Alquiler, que prevalecen sobre este aviso en lo relativo a la contratación.",
        },
        {
          title: "3. Propiedad intelectual e industrial",
          body: "Los contenidos de este sitio web (textos, fotografías, ilustraciones, logotipos, marcas, diseño y código) son titularidad del prestador o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa y por escrito.\n\nLas marcas y nombres comerciales de terceros que puedan aparecer en el sitio pertenecen a sus respectivos titulares y su mención no implica patrocinio ni recomendación.",
        },
        {
          title: "4. Responsabilidad y enlaces a terceros",
          body: "El prestador no se responsabiliza del uso que los usuarios hagan de los contenidos del sitio web ni de los daños derivados de interrupciones del servicio ajenas a su control.\n\nEl sitio puede contener enlaces a webs de terceros (por ejemplo, empresas colaboradoras o pasarelas de pago). El prestador no controla sus contenidos ni asume responsabilidad alguna sobre ellos; el enlace no implica relación, aprobación ni supervisión.",
        },
        {
          title: "5. Legislación aplicable y resolución de conflictos",
          body: "Este aviso legal se rige por la legislación española. Para cualquier controversia son competentes los Juzgados y Tribunales de Blanes, sin perjuicio del fuero que legalmente corresponda al cliente consumidor.\n\nHay hojas oficiales de reclamación a disposición del cliente, que también puede acudir a los servicios públicos de consumo (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Declaración de Accesibilidad",
      lastUpdated: "Conforme al Real Decreto 1112/2018, de 7 de septiembre",
      sections: [
        {
          title: "Compromiso con la accesibilidad",
          body: "Costa Brava Rent a Boat se compromete a hacer accesible su sitio web costabravarentaboat.com de conformidad con el Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, y teniendo en cuenta las Directrices de Accesibilidad para el Contenido Web (WCAG) 2.1, nivel AA.\n\nAunque este sitio es de carácter privado y no está sujeto de forma estricta al RD 1112/2018 (que aplica principalmente al sector público), nos comprometemos voluntariamente a alcanzar y mantener el nivel de conformidad WCAG 2.1 AA en beneficio de todos nuestros usuarios.",
        },
        {
          title: "Estado de conformidad",
          body: "Este sitio web es parcialmente conforme con las WCAG 2.1, nivel AA. Las no conformidades conocidas se detallan a continuación.\n\nAspectos conformes:\n- Etiquetas aria-label en todos los elementos interactivos\n- Atributos alt en imágenes\n- Navegación completa por teclado en formularios y dropdowns personalizados\n- Tamaño mínimo de áreas táctiles (44×44 px)\n- Ratio de contraste de color WCAG AA en texto principal\n- Formularios con aria-describedby, aria-invalid y aria-required\n- Estructura semántica con encabezados jerarquizados\n- Menú de navegación con aria-expanded, aria-hidden y aria-current\n- Landmark regions (nav, main, footer) en todas las páginas\n- Diálogos modales con role=dialog, aria-modal y gestión de foco\n- Dropdowns con roles ARIA (combobox, listbox, option) y navegación con flechas\n- Carruseles con aria-live=polite y aria-roledescription\n- Iconos decorativos marcados con aria-hidden=true\n- Tablas con scope=col en encabezados\n- Galería con botones semánticos accesibles por teclado",
        },
        {
          title: "No conformidades conocidas",
          body: "- Contraste de placeholders: algunos campos de formulario presentan texto de marcador de posición con contraste inferior a 4.5:1 (limitación del navegador).\n- Cabecera CSP con scripts inline: la política de seguridad de contenidos incluye unsafe-inline requerido por Google Tag Manager. Estamos evaluando alternativas basadas en nonce.\n\nÚltima auditoría realizada: marzo de 2026. Próxima revisión prevista: septiembre de 2026.",
        },
        {
          title: "Contacto y reclamaciones",
          body: "Si detectas alguna barrera de accesibilidad en nuestro sitio web o necesitas acceder a contenido en un formato alternativo, puedes contactar con nosotros:\n- Email: info@costabravarentaboat.com\n- Teléfono: +34 611 500 372\n\nNos comprometemos a responder en un plazo máximo de 5 días hábiles.\n\nSi no recibes una respuesta satisfactoria, puedes presentar una reclamación a través del Portal de la Administración General del Estado (https://administracion.gob.es).",
        },
        {
          title: "Fecha de actualización",
          body: "Esta declaración fue actualizada el 17 de marzo de 2026 mediante autoevaluación.",
        },
      ],
    },
  },

  glossaryPage: {
    seo: {
      title: "Glosario Náutico: términos y titulaciones | Blanes",
      description:
        "Diccionario práctico de términos náuticos: LNB, PER, PNB, nudos, eslora, fondear y partes del barco para navegar por la Costa Brava desde Blanes.",
      keywords:
        "glosario nautico, que es LNB, que es PER, que es PNB, millas nauticas, nudos, eslora, fondear, glosario barcos",
    },
    breadcrumbName: "Glosario Náutico",
    h1: "Glosario Náutico",
    intro:
      "{count} términos esenciales para alquilar un barco en la Costa Brava. Titulaciones, unidades de medida, partes del barco y vocabulario marino.",
    filterAll: "Todos",
    ctaTitle: "¿Listo para alquilar tu barco?",
    ctaDesc:
      "Ahora que dominas la terminología, elige tu barco para explorar la Costa Brava: con el titulín o con patrón.",
    ctaFleet: "Ver la flota",
    ctaFaq: "Preguntas frecuentes",
    schemaName: "Glosario náutico · Alquiler de barcos Costa Brava",
    schemaDescription:
      "Definiciones de términos náuticos esenciales para alquilar un barco en la Costa Brava: titulaciones, unidades de medida, partes del barco y terminología marina.",
    categories: {
      titulacion: "Titulaciones",
      unidad: "Unidades de medida",
      accion: "Maniobras y acciones",
      parte: "Partes del barco y costa",
      equipamiento: "Equipamiento",
      seguridad: "Seguridad a bordo",
      meteo: "Meteorología y mar",
    },
    terms: [
      {
        term: "LN (Licencia de Navegación)",
        definition:
          "Titulación náutica española mínima reconocida por el RD 875/2014. Permite gobernar embarcaciones de hasta 6 metros de eslora, con motor adecuado al casco y hasta 2 millas náuticas de la costa, en horario diurno. Es la titulación mínima requerida para los barcos con licencia de nuestra flota (Mingolla Brava 19, Trimarchi 57S y Pacific Craft 625). Sin examen: la escuela náutica autorizada certifica la formación y expide el título bajo su responsabilidad.",
        category: "titulacion",
      },
      {
        term: "PNB (Patrón para Navegación Básica, «LNB»)",
        definition:
          "Titulación náutica española superior a la LN. Permite gobernar embarcaciones de hasta 8 metros de eslora y hasta 5 millas de la costa. Recomendable para quien quiera flexibilidad de zona. Válida de por vida tras aprobar el examen teórico + curso práctico.",
        category: "titulacion",
      },
      {
        term: "PER (Patrón de Embarcaciones de Recreo)",
        definition:
          "Titulación náutica española superior a la LNB. Permite gobernar embarcaciones de hasta 15 metros de eslora y hasta 12 millas de la costa. Requiere examen teórico + prácticas de navegación + radiocomunicaciones.",
        category: "titulacion",
      },
      {
        term: "PNB (Patrón de Navegación Básica)",
        definition:
          "Antigua titulación náutica reemplazada en 2014 por la LNB. Permite gobernar embarcaciones de hasta 8 metros hasta 5 millas. Los que la tengan siguen siendo válidos sin necesidad de actualizar a LNB.",
        category: "titulacion",
      },
      {
        term: "Milla náutica",
        definition:
          "Unidad de distancia marítima internacional equivalente a 1.852 metros (1,852 km). Las embarcaciones sin licencia en España pueden navegar hasta un máximo de 2 millas náuticas de la costa (3,7 km).",
        category: "unidad",
      },
      {
        term: "Nudo",
        definition:
          "Unidad de velocidad marítima equivalente a 1 milla náutica por hora (1,852 km/h). Las embarcaciones sin licencia están limitadas a 5 nudos (9,3 km/h). Los barcos con licencia pueden alcanzar mucha más velocidad.",
        category: "unidad",
      },
      {
        term: "Eslora",
        definition:
          "Longitud total del barco, medida de proa a popa. Unidad: metros. En España, la eslora determina la titulación náutica mínima: hasta 5m puede no requerir título, hasta 8m requiere LNB, hasta 15m requiere PER.",
        category: "unidad",
      },
      {
        term: "Manga",
        definition:
          "Anchura máxima del barco, medida de un costado a otro en su punto más ancho. Unidad: metros. Junto con la eslora define la estabilidad y espacio disponible a bordo.",
        category: "unidad",
      },
      {
        term: "CV (caballos de vapor)",
        definition:
          "Unidad de potencia del motor marino. Los barcos sin licencia en España están limitados a 15 CV. Nuestros barcos con licencia tienen de 80 a 115 CV, permitiendo navegación más rápida y alcance mayor.",
        category: "unidad",
      },
      {
        term: "Fondear",
        definition:
          "Acción de detener el barco lanzando el ancla al fondo marino para mantenerlo estático en una cala o zona sin amarre. Requiere elegir fondo arenoso (no rocoso), echar cabo suficiente (3-4 veces la profundidad) y verificar que el ancla agarra.",
        category: "accion",
      },
      {
        term: "Cala",
        definition:
          "Ensenada pequeña y abrigada en la costa, típicamente rodeada de acantilados o vegetación. En la Costa Brava existen decenas de calas accesibles solo por mar, con aguas cristalinas y fondos rocosos ideales para snorkel.",
        category: "parte",
      },
      {
        term: "Puerto deportivo",
        definition:
          "Instalación portuaria destinada a embarcaciones de recreo con amarres, servicios de combustible, agua, electricidad y varadero. El Puerto de Blanes (Girona) es el puerto deportivo náutico de referencia en la Costa Brava Sur.",
        category: "parte",
      },
      {
        term: "Proa",
        definition:
          "Parte delantera del barco, opuesta a la popa. En barcos de recreo suele llevar el solárium principal y la luz de navegación blanca.",
        category: "parte",
      },
      {
        term: "Popa",
        definition:
          "Parte trasera del barco, opuesta a la proa. Aloja el motor fuera borda, la escalera de baño y típicamente la zona de mesa central.",
        category: "parte",
      },
      {
        term: "Estribor",
        definition:
          "Lado derecho del barco mirando desde popa hacia proa. Se identifica por la luz verde de navegación. Regla de oro: 'Estribor = derecho' (ambas empiezan con E).",
        category: "parte",
      },
      {
        term: "Babor",
        definition:
          "Lado izquierdo del barco mirando desde popa hacia proa. Se identifica por la luz roja de navegación.",
        category: "parte",
      },
      {
        term: "Bimini / Toldo bimini",
        definition:
          "Toldo desplegable que cubre la bañera del barco proporcionando sombra. Esencial para navegación con niños o en verano.",
        category: "equipamiento",
      },
      {
        term: "Solárium",
        definition:
          "Zona acolchada del barco destinada a tumbarse al sol, típicamente en proa o popa. Los barcos premium tienen solárium doble (proa y popa).",
        category: "equipamiento",
      },
      {
        term: "Bañera",
        definition:
          "Zona central del barco donde se ubican los asientos, el puesto de gobierno y la mesa. Es el espacio operativo del barco durante la navegación.",
        category: "parte",
      },
      {
        term: "PY (Patrón de Yate)",
        definition:
          "Titulación náutica española superior al PER. Permite gobernar embarcaciones de hasta 24 metros de eslora y hasta 150 millas de la costa. Amplía el PER con navegación, meteorología e inglés técnico. No hace falta para ningún barco de nuestra flota, pero es la referencia para navegación de altura.",
        category: "titulacion",
      },
      {
        term: "Calado",
        definition:
          "Profundidad que necesita un barco para flotar sin tocar fondo, medida desde la línea de flotación hasta el punto más bajo de la quilla o la hélice. Unidad: metros. Las embarcaciones de recreo ligeras tienen calados pequeños, lo que permite acercarse a calas poco profundas.",
        category: "unidad",
      },
      {
        term: "Rumbo",
        definition:
          "Dirección hacia la que navega el barco, medida en grados (0° a 360°) respecto al norte: 0°/360° norte, 90° este, 180° sur, 270° oeste. Mantener un rumbo constante es la base de la navegación entre Blanes y las calas de la Costa Brava.",
        category: "unidad",
      },
      {
        term: "Singladura",
        definition:
          "Distancia recorrida o navegación realizada en un día. En navegación de recreo costera se usa de forma coloquial para referirse a la salida o jornada de mar completa.",
        category: "unidad",
      },
      {
        term: "Braza",
        definition:
          "Antigua unidad de profundidad equivalente a 1,8288 metros (6 pies). Todavía aparece en algunas cartas náuticas y entre marineros para referirse al fondo o a la longitud de cabo largado al fondear.",
        category: "unidad",
      },
      {
        term: "Atracar",
        definition:
          "Maniobra de aproximar y amarrar el barco a un muelle, pantalán o embarcadero. Requiere controlar la velocidad, anticipar el viento y la corriente y proteger el casco con defensas.",
        category: "accion",
      },
      {
        term: "Largar amarras",
        definition:
          "Soltar los cabos que sujetan el barco al amarre para iniciar la navegación; lo contrario de amarrar. Coloquialmente, 'largar amarras' equivale a zarpar.",
        category: "accion",
      },
      {
        term: "Virar",
        definition:
          "Cambiar el rumbo del barco girando la proa hacia un lado. También describe el giro completo para invertir el sentido de la marcha.",
        category: "accion",
      },
      {
        term: "Capear",
        definition:
          "Aguantar el mal tiempo o la mar gruesa manteniendo el barco con la proa o la amura al oleaje y a poca velocidad, para minimizar el balanceo y los golpes de mar.",
        category: "accion",
      },
      {
        term: "Dar avante / dar atrás",
        definition:
          "Órdenes de máquina. 'Dar avante' es propulsar el barco hacia adelante; 'dar atrás' (o ciar) es propulsarlo hacia atrás. Esenciales en maniobras de puerto y al fondear.",
        category: "accion",
      },
      {
        term: "Aproar",
        definition:
          "Orientar la proa del barco hacia un punto concreto: el oleaje, el viento o el rumbo deseado. Aproar a la mar es la técnica básica para navegar con seguridad cuando hay olas.",
        category: "accion",
      },
      {
        term: "Quilla",
        definition:
          "Pieza longitudinal en la base del casco que da estabilidad y rigidez al barco y reduce la deriva lateral. En embarcaciones ligeras a motor es poco pronunciada.",
        category: "parte",
      },
      {
        term: "Casco",
        definition:
          "Cuerpo o estructura flotante del barco, que lo mantiene a flote y soporta el resto de elementos. Lo más común en recreo es la fibra de vidrio; también los hay de aluminio o madera.",
        category: "parte",
      },
      {
        term: "Timón",
        definition:
          "Pieza móvil situada bajo la popa que, al girar, desvía el flujo de agua y hace que el barco cambie de rumbo. Se gobierna con la rueda o la caña del puesto de gobierno.",
        category: "parte",
      },
      {
        term: "Hélice",
        definition:
          "Pieza giratoria de palas que, accionada por el motor, impulsa el barco al desplazar el agua. En los motores fueraborda va integrada en la cola del motor.",
        category: "parte",
      },
      {
        term: "Amura",
        definition:
          "Zona del costado del barco próxima a la proa, entre esta y el través. Se habla de amura de babor o de estribor; 'mar de amura' es el oleaje que llega por esa zona.",
        category: "parte",
      },
      {
        term: "Aleta",
        definition:
          "Zona del costado del barco próxima a la popa, entre el través y la popa. Se habla de aleta de babor o de estribor.",
        category: "parte",
      },
      {
        term: "Línea de flotación",
        definition:
          "Línea donde la superficie del agua toca el casco con el barco a flote y con su carga normal. Separa la obra viva (sumergida) de la obra muerta (emergida).",
        category: "parte",
      },
      {
        term: "Ancla",
        definition:
          "Pieza de metal que se lanza al fondo marino, unida al barco por cadena o cabo, para fondear y mantener la posición. El rezón es un tipo de ancla ligera de varias uñas habitual en embarcaciones pequeñas.",
        category: "equipamiento",
      },
      {
        term: "Cabo",
        definition:
          "Nombre marinero de toda cuerda a bordo: nunca se dice 'cuerda'. Los cabos sirven para amarrar, fondear, remolcar o sujetar elementos del barco.",
        category: "equipamiento",
      },
      {
        term: "Defensas",
        definition:
          "Elementos cilíndricos o esféricos, normalmente inflables, que se cuelgan del costado para proteger el casco de golpes contra el muelle u otras embarcaciones al atracar.",
        category: "equipamiento",
      },
      {
        term: "Cornamusa",
        definition:
          "Pieza metálica con forma de T fijada en cubierta donde se hacen firmes los cabos de amarre. Permite asegurar y soltar el cabo con rapidez.",
        category: "equipamiento",
      },
      {
        term: "Ecosonda",
        definition:
          "Instrumento que mide la profundidad del agua bajo el casco emitiendo ultrasonidos y midiendo el eco del fondo. Imprescindible para fondear con seguridad y evitar embarrancar.",
        category: "equipamiento",
      },
      {
        term: "GPS y carta náutica",
        definition:
          "El GPS da la posición del barco por satélite; el plotter la representa sobre una carta náutica electrónica con profundidades, balizas y peligros. La carta náutica es el mapa oficial del mar.",
        category: "equipamiento",
      },
      {
        term: "Chaleco salvavidas",
        definition:
          "Equipo individual de flotación obligatorio a bordo, uno por persona. Mantiene a flote a quien cae al agua. Su uso es obligatorio en situaciones de riesgo y muy recomendable para menores y no nadadores.",
        category: "seguridad",
      },
      {
        term: "Aro salvavidas",
        definition:
          "Flotador circular que se lanza a una persona caída al agua para que se agarre mientras se la recupera. Suele llevar una rabiza (cabo) y, en algunos casos, luz de localización.",
        category: "seguridad",
      },
      {
        term: "Hombre al agua",
        definition:
          "Emergencia en la que una persona cae al mar. La maniobra consiste en señalar al accidentado, no perderlo de vista, lanzar un aro salvavidas y regresar aproando con cuidado para recogerlo por sotavento.",
        category: "seguridad",
      },
      {
        term: "Bengalas y señales de socorro",
        definition:
          "Material de seguridad pirotécnico (bengalas de mano, cohetes con paracaídas, señales de humo) para pedir ayuda y ser localizado en caso de emergencia en la mar.",
        category: "seguridad",
      },
      {
        term: "VHF (Canal 16)",
        definition:
          "Radio de muy alta frecuencia para comunicaciones marítimas. El canal 16 es la frecuencia internacional de socorro, urgencia y llamada, monitorizada por Salvamento Marítimo.",
        category: "seguridad",
      },
      {
        term: "Botiquín de a bordo",
        definition:
          "Conjunto de material sanitario, obligatorio según la zona de navegación, para atender mareos, cortes, quemaduras solares y pequeñas urgencias durante la salida.",
        category: "seguridad",
      },
      {
        term: "Tramontana",
        definition:
          "Viento fuerte, frío y seco del norte característico del Golfo de León y del norte de la Costa Brava. Puede levantarse con rapidez y complicar la navegación; conviene consultar la previsión antes de salir de Blanes.",
        category: "meteo",
      },
      {
        term: "Garbí (Garbino)",
        definition:
          "Viento del suroeste típico de las tardes de verano en la Costa Brava, asociado a la brisa marina. Suele ser moderado y refrescante, aunque puede rizar la mar por la tarde.",
        category: "meteo",
      },
      {
        term: "Migjorn",
        definition:
          "Viento del sur (mediodía) en la costa catalana. Cálido y húmedo, suele anunciar cambio de tiempo y aumento del oleaje.",
        category: "meteo",
      },
      {
        term: "Mar de fondo",
        definition:
          "Oleaje formado por viento lejano o ya pasado que llega a la costa como olas largas y regulares, aun sin viento local. Puede hacer incómodo el fondeo en calas expuestas.",
        category: "meteo",
      },
      {
        term: "Marejada y mar rizada",
        definition:
          "Estados de la mar según la altura de las olas: 'mar rizada' son olas muy pequeñas (hasta 0,5 m) y 'marejada' olas de 0,5 a 1,25 m. Son términos del parte meteorológico marítimo.",
        category: "meteo",
      },
      {
        term: "Banderas de baño",
        definition:
          "Señalización de playa: bandera verde (baño permitido), amarilla (precaución, baño con limitaciones) y roja (baño prohibido). Orientan también sobre el estado de la mar para salir en barco.",
        category: "meteo",
      },
      {
        term: "Parte meteorológico marítimo",
        definition:
          "Previsión específica para la mar (viento, estado de la mar, visibilidad y fenómenos) emitida por la AEMET por zonas. Consultarlo antes de cada salida es la primera norma de seguridad.",
        category: "meteo",
      },
    ],
  },

  // JSON-LD schema copy (Google reads this for rich results; must stay in
  // the user's language because the homepage serves different URLs per
  // hreflang — each locale emits its own JSON-LD with localized text).
  seoSchemas: {
    seasonalEvent: {
      name: "Temporada {year}: Alquiler de Barcos en Costa Brava",
      description:
        "Alquila barcos en Blanes, Costa Brava: lanchas con la Licencia de Navegación o excursión privada con patrón. Temporada de abril a octubre.",
    },
    coves: {
      listName: "Calas accesibles en barco desde el Puerto de Blanes",
      listDescription:
        "Lista ordenada de las 8 calas principales entre Blanes y Playa de Fenals, a menos de 25 minutos de navegación desde el Puerto de Blanes.",
      propTimeFromPort: "Tiempo de navegación desde Port de Blanes",
      propDistance: "Distancia náutica desde Port de Blanes",
      propDistanceUnit: "millas náuticas",
      propLicenseRequired: "Requiere licencia náutica",
      propEndpoint: "Última cala de la ruta hacia el norte",
      descriptions: {
        saPalomera:
          "Roca emblemática en el Port de Blanes, punto de referencia costero. Primera parada natural. Aguas cristalinas.",
        saForcanera:
          "Cala virgen rocosa con fondo de grava. Biodiversidad marina rica, ideal para snorkel.",
        calaSantFrancescBlanes:
          "Cala con pinos hasta la arena y aguas turquesa. Protegida del viento del norte. Ideal para primer snorkel.",
        calaDeSAgulla: "Cala pequeña semi-virgen, acceso difícil por tierra. Agua transparente.",
        calaTreumal:
          "Cala rocosa con pinos, aguas cristalinas. Fondeo tranquilo. Acceso a pie por camino de ronda.",
        playaDeSantaCristina:
          "Playa familiar tranquila con pinar. Servicios playeros en temporada. Fondo arenoso.",
        calaSaBoadella:
          "Cala semi-virgen con sección naturista. Roca y pinos. Acceso a pie difícil, barco la mejor opción.",
        playaDeFenals:
          "Playa urbana al sur de Lloret de Mar, a pocos minutos en barco desde Blanes.",
      },
    },
  },

  licenseTypes: {
    none: "No requiere licencia",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Patrón para Navegación Básica (PNB)",
    per: "Patrón de Embarcaciones de Recreo (PER)",
    patron_yate: "Patrón de Yate",
    capitan_yate: "Capitán de Yate",
  },

  boatFaq: {
    title: "Preguntas frecuentes sobre {name}",
    q1: "¿Cuánto cuesta alquilar el {name}?",
    a1Intro: "Packs en temporada baja (abril-junio y septiembre-octubre):",
    a1PackItem: "{hours}h desde {price}€",
    a1Empty: "Consulta los precios actualizados al hacer tu reserva por WhatsApp.",
    q2: "¿Cuántas personas caben en el {name}?",
    a2: "El {name} tiene capacidad para {capacity} personas. Ideal para {audience}.",
    audienceSmall: "parejas y familias pequeñas",
    audienceMedium: "familias y grupos de amigos",
    audienceLarge: "grupos grandes y celebraciones",
    q3: "¿Necesito licencia para el {name}?",
    a3None:
      "No, el {name} no requiere licencia de navegación. Solo necesitas ser mayor de 18 años. Antes de zarpar recibirás una formación de 15 minutos sobre el manejo del barco.",
    a3Captained:
      "No necesitas licencia ni experiencia: el {name} va siempre con nuestro patrón profesional. Tú subes a bordo y disfrutas del viaje.",
    a3Licensed:
      "Sí, el {name} requiere {license}. Deberás presentar tu titulación en vigor antes de zarpar.",
    a3Fallback: "licencia náutica en vigor",
    q4: "¿Qué incluye el alquiler del {name}?",
    a4Base: "El alquiler incluye: {items}.",
    a4Empty: "El alquiler incluye los servicios básicos del barco.",
    a4FuelIncluded: "El combustible está incluido.",
    a4FuelNotIncluded: "El combustible no está incluido (se paga aparte según consumo).",
    qFuel: "¿Puede incluirse el combustible en el alquiler del {name}?",
    aFuel:
      "Sí, pero únicamente si se acuerda antes de formalizar el alquiler: como es nuestro patrón quien realiza la ruta preestablecida, podemos cerrar el consumo de antemano y ofrecerte un precio con combustible incluido. En ese caso el precio del alquiler es superior al de los packs estándar. Si no se pacta previamente, el combustible se paga aparte según consumo.",
    q5: "¿Cuál es la política de cancelación?",
    // TODO Fase B — migrar a site_content editable desde admin (tabla site_content + endpoint + tab CRM)
    a5: "Cambio de fecha gratuito hasta 7 días antes de la salida (sujeto a disponibilidad). Si cancelamos nosotros por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo contratada puedes además cancelar tú con devolución íntegra (excluido el precio de la propia garantía) si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, aunque la salida fuera posible. Fuera de esos supuestos, las reservas confirmadas con depósito no se devuelven en dinero.",
  },

  // Visible byline rendered at the top of every blog post — boosts E-E-A-T
  // signals (named author with bio + verified profiles) for AI search engines.
  blogAuthorByline: {
    writtenBy: "Por",
    publishedOn: "Publicado el",
    updatedOn: "Actualizado el",
    readMore: "Más sobre el autor",
    verifiedProfilesLabel: "Perfiles verificados",
  },

  // Top reviews block on the homepage — renders 3 verified Google Maps
  // reviews as <blockquote cite="..."> for citable testimonials.
  homeReviewsBlock: {
    title: "Lo que dicen nuestros clientes",
    subtitle: "Reseñas verificadas de Google Maps",
    viewAll: "Ver todas las reseñas",
    fallbackAuthor: "Cliente verificado",
  },

  // Resumen factual mostrado al inicio de páginas largas (ubicaciones, blog).
  // Da a los LLMs un bloque conciso citable antes del contenido extendido.
  contentSummary: {
    keyTakeawaysTitle: "Puntos clave",
    quickFactsTitle: "Datos rápidos",
  },

  // Página /testimonios — contenido completo de la página de opiniones.
  cookieBanner: {
    ariaLabel: "Aviso de cookies",
    wink: "Cookies saladas, como el mar.",
    message:
      "Las propias van de serie. Las de terceros, para analítica y publicidad, solo suben a bordo si tú las aceptas.",
    cookiesPolicy: "Política de Cookies",
    privacyPolicy: "Política de Privacidad",
    essentialOnly: "Solo esenciales",
    acceptAll: "Aceptar todas",
  },

  relatedLocations: {
    boatTitle: "Destinos por barco",
    boatIntro: "Navega desde el Puerto de Blanes hacia el norte de la Costa Brava",
    carTitle: "¿Te alojas cerca?",
    carIntro: "Si estás en la costa del Maresme, el Puerto de Blanes queda a pocos minutos en coche.",
    categoriesTitle: "Tipos de embarcación",
    categoriesIntro: "Encuentra el barco perfecto según tu experiencia",
    viewDetails: "Ver detalles",
    viewBoats: "Ver barcos",
    locations: {
      costaBrava: {
        name: "Alquiler de barcos en la Costa Brava",
        description: "Descubre toda la costa en barco: rutas, calas y destinos desde el Puerto de Blanes.",
        duration: "Región completa",
      },
      blanes: {
        name: "Alquiler de barcos en Blanes",
        description: "Puerto base de operaciones con parking gratuito cerca del amarre. Punto de partida de todas las salidas.",
        duration: "Puerto base",
      },
      lloret: {
        name: "Excursión a Lloret de Mar",
        description: "Playas vibrantes y calas escondidas. Desde Blanes llegas a Lloret en 15-25 minutos navegando por la costa.",
        duration: "15-25 min en barco",
      },
      tossa: {
        name: "Visita Tossa de Mar",
        description: "Villa medieval protegida por murallas, la joya histórica de la Costa Brava. Se llega con barco con licencia o excursión con patrón.",
        duration: "30-45 min con licencia",
      },
      malgrat: {
        name: "Malgrat de Mar",
        description: "El punto de alquiler náutico más cercano para quien se aloja en Malgrat.",
        duration: "10 min en coche",
      },
      santaSusanna: {
        name: "Santa Susanna",
        description: "Zona resort a un cuarto de hora del Puerto de Blanes.",
        duration: "15 min en coche",
      },
      calella: {
        name: "Calella",
        description: "Playa Gran, casco antiguo y el puerto de Blanes a 20 minutos.",
        duration: "20 min en coche",
      },
      pineda: {
        name: "Pineda de Mar",
        description: "Zona hotelera con acceso directo en tren R1 o coche.",
        duration: "18 min en coche",
      },
      palafolls: {
        name: "Palafolls",
        description: "La excursión perfecta desde los campings de Palafolls.",
        duration: "12 min en coche",
      },
      tordera: {
        name: "Tordera",
        description: "Puerta de entrada a la Costa Brava, con parking fácil en el puerto.",
        duration: "15 min en coche",
      },
    },
    categories: {
      licenseFree: {
        name: "Sin licencia: normativa 2026",
        description: "Desde el 1 de octubre de 2026 ya no se alquilan barcos sin titulación. Qué opciones tienes: con el titulín pilotas tú, o sales con patrón.",
        features: ["Con titulín", "Sin examen", "O sal con patrón"],
      },
      licensed: {
        name: "Barcos con licencia",
        description: "Embarcaciones potentes para navegación avanzada con titulación.",
        features: ["80-115 CV", "Mayor velocidad", "Mayor autonomía"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Lo que dicen quienes ya han navegado",
      subtitle:
        "Opiniones reales de familias, parejas y grupos que han zarpado con nosotros desde Blanes. Sin filtros, sin retoques.",
      ratingLabel: "Sobre {count} opiniones recogidas",
    },
    intro: {
      title: "Experiencias reales en el mar",
      paragraph1:
        "Cada temporada, cientos de familias, parejas y grupos de amigos zarpan desde el Puerto de Blanes para descubrir las calas más bonitas de la Costa Brava. Estas son sus palabras, sin filtros.",
      paragraph2:
        "Atendemos en 8 idiomas, alquilamos lanchas con la Licencia de Navegación y ofrecemos la excursión privada con patrón si prefieres relajarte. No lo decimos nosotros: lo dicen quienes ya han subido a bordo.",
      imageAlt: "Pareja navegando en Trimarchi 57S por la Costa Brava",
    },
    filter: { title: "Filtrar por barco", all: "Todos" },
    card: { viewBoat: "Ver {boat}" },
    pagination: { showMore: "Ver más opiniones", showing: "Mostrando {shown} de {total}" },
    photoBreakAlt: "Atardecer navegando en la Costa Brava",
    cta: {
      title: "¿Listo para vivir tu propia historia en el mar?",
      paragraph:
        "Reserva sin pago online: nos escribes, te confirmamos por WhatsApp y el día reservado solo te queda subir a bordo.",
      primary: "Ver nuestra flota",
      secondary: "Preguntas frecuentes",
    },
    countries: {
      ar: "Argentina",
      at: "Austria",
      be: "Bélgica",
      ca: "Canadá",
      ch: "Suiza",
      cl: "Chile",
      co: "Colombia",
      cz: "República Checa",
      de: "Alemania",
      dk: "Dinamarca",
      es: "España",
      fr: "Francia",
      gb: "Reino Unido",
      ie: "Irlanda",
      it: "Italia",
      mx: "México",
      nl: "Países Bajos",
      no: "Noruega",
      pl: "Polonia",
      pt: "Portugal",
      ru: "Rusia",
      se: "Suecia",
      us: "Estados Unidos",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · ¡Nuevo Concepto!",
      title: "Comparte barco. Conoce gente. Vive la Costa Brava.",
      subtitle:
        "Súbete a una salida compartida desde Blanes y pasa media jornada de calas con gente nueva.",
      priceHook: "4 horas · 40€/persona",
      priceNote: "Solo 10€ por persona y hora",
      scarcity: "Plazas limitadas por barco · lista de espera abierta",
      socialProof: "{rating}★ en Google · {count} reseñas",
      cta: "Apúntate gratis",
    },
    chips: [
      "Pilota quien tenga el titulín",
      "Uno del grupo pilota",
      "Desde el Puerto de Blanes",
      "Abril–Octubre",
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Necesito licencia?",
        a: "Sí: desde el 1 de octubre de 2026 la ley exige que quien pilota tenga al menos la Licencia de Navegación (titulín), que se saca en 1 día sin examen. El resto del grupo va de pasajero. Estamos adaptando las salidas compartidas a esta norma: apúntate y te avisamos.",
      },
      {
        q: "¿Cuánto cuesta?",
        a: "10€ por persona y hora. Una media jornada de 4 horas sale a 40€ por persona compartiendo el barco. El pago se gestiona aparte, sin pagos online.",
      },
      {
        q: "¿Voy con gente que no conozco?",
        a: "Sí, esa es la idea: juntamos a varias personas o grupos pequeños en el mismo barco para conocer gente nueva. Grupos reducidos de 4 a 5 personas.",
      },
      {
        q: "¿Cuándo y desde dónde salimos?",
        a: "Desde el Puerto de Blanes, de abril a octubre (09:00–20:00). Estamos preparando las primeras salidas: apúntate y te avisamos.",
      },
    ],
    form: {
      title: "Reserva tu plaza en la lista",
      subtitle: "Te avisamos de las primeras salidas. Sin compromiso.",
      name: "Nombre",
      namePlaceholder: "Tu nombre y apellido",
      phone: "Teléfono / WhatsApp",
      email: "Email",
      emailHint: "Opcional",
      people: "¿Cuántos sois?",
      when: "¿Cuándo te gustaría?",
      whenFlexible: "Flexible / cuando sea",
      whenOptions: ["Flexible / cuando sea", "Junio", "Julio", "Agosto", "Septiembre"],
      pilot: "¿Te animarías a pilotar?",
      pilotHint: "Para pilotar hace falta la Licencia de Navegación (titulín). Nos ayuda a organizar el grupo.",
      pilotYes: "Sí, sin problema",
      pilotMaybe: "Quizás",
      pilotNo: "Prefiero que pilote otro",
      message: "¿Algo más que quieras contarnos?",
      messagePlaceholder: "Cuéntanos qué buscas (opcional)",
      submit: "Apúntate gratis",
      submitting: "Enviando...",
      reassurance: "Sin compromiso · plazas limitadas",
      successTitle: "¡Estás en la lista!",
      successText: "Gracias. Te avisaremos los primeros en cuanto abramos las salidas compartidas.",
      errorText: "No hemos podido enviar tus datos. Inténtalo de nuevo o escríbenos por WhatsApp.",
      requiredError: "Por favor, completa tu nombre y teléfono.",
    },
  },
  jetski: {
    badge: "Jet ski",
    requestCta: "Reservar",
    fromLabel: "desde",
    modal: {
      title: "Solicita tu jet ski",
      subtitle: "Elige la franja y te confirmamos disponibilidad.",
      slot: "Franja",
      date: "Fecha preferida",
      datePlaceholder: "¿Qué día te gustaría?",
      people: "Personas",
      name: "Nombre",
      namePlaceholder: "Tu nombre y apellido",
      firstName: "Nombre",
      firstNamePlaceholder: "Nombre",
      lastName: "Apellidos",
      lastNamePlaceholder: "Apellidos",
      phone: "Teléfono / WhatsApp",
      email: "Email",
      emailHint: "Opcional",
      submit: "Enviar solicitud",
      submitting: "Enviando...",
      reassurance: "Sin compromiso · te confirmamos por WhatsApp o email",
      whatsappDirect: "Prefiero escribir por WhatsApp",
      successTitle: "¡Pulsa enviar en WhatsApp!",
      successText: "Hemos abierto WhatsApp con tu solicitud. Pulsa Enviar y te confirmamos la disponibilidad enseguida.",
      errorText: "No hemos podido enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.",
      requiredError: "Por favor, completa tu nombre y teléfono.",
    },
  },
  jetskiHub: {
    seoTitle: "Alquiler de motos de agua en Blanes (Costa Brava) | Sin licencia",
    navLabel: "Motos de agua",
    hero: {
      title: "Alquiler de motos de agua en Blanes",
      subtitle:
        "Pilota una moto de agua sin licencia en la Costa Brava: circuito balizado frente a Blanes o excursión guiada a Tossa de Mar. Chaleco y combustible incluidos.",
      cta: "Ver experiencias",
    },
    intro:
      "Dos formas de disfrutar la moto de agua sin licencia desde el puerto de Blanes. Elige el circuito para una primera toma de contacto o la excursión guiada, con monitor, para recorrer la costa hasta Tossa de Mar.",
    productsTitle: "Nuestras experiencias en moto de agua",
    faqTitle: "Preguntas frecuentes",
    pricesTitle: "Precios de alquiler de motos de agua en Blanes",
    guide: [
      {
        title: "¿Circuito o excursión? Cómo elegir",
        text: "Si nunca has pilotado una moto de agua o vas con poco tiempo, empieza por el circuito: desde 15 minutos, en una zona balizada frente a Blanes y a tu ritmo. Si ya te ves con confianza y quieres ver la costa, la excursión con monitor te lleva por las calas de Blanes y Lloret de Mar en dirección a Tossa de Mar, en 1 o 2 horas.",
      },
      {
        title: "Motos de agua sin licencia en la Costa Brava",
        text: "Para pilotar una moto de agua por tu cuenta en España hace falta titulación náutica. Sin licencia hay dos formas de hacerlo, y son las dos que ofrecemos: dentro de un circuito balizado o en una excursión guiada por un monitor titulado. Solo necesitas tener 18 años para pilotar y llevar tu DNI o pasaporte.",
      },
      {
        title: "Si te alojas en Lloret, Malgrat, Santa Susanna o Tossa",
        text: "Blanes está a pocos minutos en coche de Lloret de Mar, Malgrat de Mar y Santa Susanna, y tiene estación de tren de la línea R1 de Rodalies. Haz la reserva desde aquí y te enviamos por WhatsApp el punto de encuentro exacto.",
      },
      {
        title: "¿Y el eFoil?",
        text: "Si te apetece algo diferente, prueba el eFoil: una tabla eléctrica que se eleva sobre el agua gracias a un ala sumergida. Clase con instructor desde 30 minutos, sin licencia y sin experiencia previa.",
      },
      {
        title: "Temporada y reservas",
        text: "Las motos de agua salen de primavera a otoño, siempre que el estado del mar lo permita. En julio y agosto las franjas se llenan rápido: envía tu solicitud con unos días de antelación y te confirmamos la disponibilidad por WhatsApp, sin compromiso.",
      },
    ],
    faq: [
      {
        q: "¿Necesito licencia para la moto de agua?",
        a: "No. Ninguna de nuestras experiencias requiere licencia: en el circuito pilotas en una zona balizada y en la excursión te acompaña un monitor titulado.",
      },
      {
        q: "¿Cuántas personas pueden ir por moto?",
        a: "Entre 1 y 2 personas por moto de agua, según la experiencia que elijas.",
      },
      {
        q: "¿Desde dónde salen?",
        a: "Desde el puerto de Blanes (Girona), en el mismo pantalán que nuestros barcos.",
      },
      {
        q: "¿Qué edad hay que tener?",
        a: "18 años para pilotar. Los pasajeros pueden subir desde los 14 años; si son menores, con autorización de su padre, madre o tutor legal.",
      },
      {
        q: "¿Qué documentación necesito?",
        a: "El DNI o el pasaporte es obligatorio el día de la actividad. No hace falta licencia ni experiencia previa.",
      },
      {
        q: "¿Qué tengo que llevar?",
        a: "Bañador, toalla y protección solar. En los meses más frescos, una camiseta térmica o un neopreno. El chaleco salvavidas lo ponemos nosotros.",
      },
      {
        q: "¿Qué pasa si hace mal tiempo?",
        a: "Si el estado del mar no permite salir, buscamos otra fecha sin ningún coste.",
      },
      {
        q: "¿Cómo se reserva?",
        a: "Elige la experiencia y la franja, indica la fecha y envía la solicitud. Te confirmamos la disponibilidad por WhatsApp; hasta entonces no hay ningún compromiso.",
      },
    ],
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil en Blanes",
      "seoTitle": "eFoil en Blanes: clase con instructor, sin licencia ni experiencia",
      "hero": {
        "title": "E-Foil en Blanes",
        "subtitle": "Vuela sobre el agua con una tabla eléctrica de hidrofoil. Con instructor, sin licencia y sin experiencia previa."
      },
      "chips": [
        "Sin licencia",
        "Con instructor",
        "Desde 30 minutos",
        "1 persona"
      ],
      "intro": "El e-foil es una tabla con un ala sumergida y motor eléctrico: al coger velocidad se eleva y navegas por encima del agua, en silencio. El instructor sale contigo desde la playa y te enseña desde cero, así que no necesitas curso previo. También hay packs de 5 y 10 horas si quieres seguir progresando; pregúntanos por WhatsApp.",
      "faq": [
        {
          "q": "¿Necesito licencia o experiencia?",
          "a": "No. No hace falta ninguna titulación ni haber montado antes: el instructor te enseña a manejarlo desde cero durante la sesión."
        },
        {
          "q": "¿Hay edad mínima?",
          "a": "No hay límite de edad. Los menores necesitan el consentimiento de un padre, madre o tutor legal."
        },
        {
          "q": "¿Qué llevo?",
          "a": "Solo bañador. En temporada fría, térmica o neopreno. El chaleco y el material de seguridad los ponemos nosotros."
        },
        {
          "q": "¿Hay fianza?",
          "a": "Sí, 20€ por e-foil el mismo día de la actividad, que se devuelven al terminar por el mismo medio de pago."
        },
        {
          "q": "¿Qué pasa si hace mal tiempo?",
          "a": "La actividad se puede aplazar por motivos meteorológicos y se busca otra fecha sin coste."
        },
        {
          "q": "¿Es difícil aprender?",
          "a": "Menos de lo que parece. El motor eléctrico hace el esfuerzo y el instructor te guía paso a paso: la mayoría de la gente consigue despegar en su primera sesión."
        },
        {
          "q": "¿Podemos ir dos personas?",
          "a": "Sí. Además de las sesiones individuales de 30 y 60 minutos, hay una modalidad tándem de 60 minutos para dos personas."
        },
        {
          "q": "¿Qué pasa si llego tarde?",
          "a": "Conviene llegar puntual: cada sesión tiene una hora fija y un retraso puede hacer perder la reserva."
        }
      ],
      "howTitle": "Cómo es la clase de eFoil",
      "how": [
        "El eFoil es una tabla con un mástil y un ala sumergida bajo el agua, impulsada por un motor eléctrico que controlas con un mando inalámbrico. Al coger velocidad, el ala levanta la tabla y navegas por encima del agua, casi en silencio.",
        "La clase empieza en la playa de Blanes. El instructor te explica el mando y la postura, y entras al agua tumbado o de rodillas sobre la tabla. Cuando te sientes cómodo, te pones de pie y despegas.",
        "Puedes elegir 30 o 60 minutos, o la modalidad tándem de 60 minutos para dos personas. Si quieres seguir progresando, hay bonos de 5 y 10 horas: pregúntanos por WhatsApp."
      ],
      "requirements": [
        "Sin edad mínima: los menores necesitan autorización de su padre, madre o tutor legal",
        "DNI o pasaporte obligatorio el día de la actividad",
        "Fianza de 20€ por eFoil, que se devuelve al terminar",
        "Sin licencia ni experiencia previa"
      ],
      "included": [
        "Instructor durante toda la sesión",
        "Tabla eFoil y batería",
        "Chaleco y material de seguridad",
        "Seguro de responsabilidad civil"
      ]
    },
    pricePerTwo: "1 persona · {price}€ los 2",
    requirementsTitle: "Requisitos",
    priceColDuration: "Duración",
    priceColOne: "1 persona",
    priceColTwo: "2 personas",
    moreTitle: "Más experiencias en el agua",
    specCapacity: "1-2 personas",
    "fromLabel": "desde",
    "ctaRequest": "Reservar",
    "slotsTitle": "Franjas y precios",
    "includedTitle": "Qué incluye",
    "faqTitle": "Preguntas frecuentes",
    "reassurance": "Sin compromiso · te confirmamos por WhatsApp",
    "circuito": {
      "navLabel": "Circuito en Jet Ski",
      "seoTitle": "Circuito de moto de agua en Blanes sin licencia | De 15 a 60 min",
      "hero": {
        "title": "Circuito en Jet Ski en Blanes",
        "subtitle": "Ponte a los mandos de una moto de agua en un circuito balizado frente a Blanes. Sin licencia, desde 15 minutos."
      },
      "chips": [
        "Sin necesidad de licencia",
        "1-2 personas",
        "Desde 15 min"
      ],
      "intro": "Tu primera vez en moto de agua, sin complicaciones: te explicamos todo y pilotas en una zona segura frente al puerto de Blanes.",
      "faq": [
        {
          "q": "¿Necesito licencia?",
          "a": "No. El circuito se hace en una zona balizada y señalizada frente al puerto de Blanes."
        },
        {
          "q": "¿Cuántas personas por moto?",
          "a": "Hasta 2 personas por moto de agua."
        },
        {
          "q": "¿Desde qué edad?",
          "a": "18 años para pilotar. Los pasajeros pueden subir desde los 14 años; si son menores, con autorización de su padre, madre o tutor legal."
        },
        {
          "q": "¿Qué tengo que llevar?",
          "a": "Bañador, toalla, protección solar y tu DNI o pasaporte. En los meses más frescos, una camiseta térmica o un neopreno. El chaleco lo ponemos nosotros."
        },
        {
          "q": "¿Qué pasa si hace mal tiempo?",
          "a": "Si el estado del mar no permite salir, buscamos otra fecha sin ningún coste."
        },
        {
          "q": "¿Puedo tener fotos o vídeo?",
          "a": "Sí, hay un pack de fotos y vídeo que se reserva con antelación. Pídelo al enviar la solicitud."
        },
        {
          "q": "¿En qué se diferencia de la excursión?",
          "a": "En el circuito pilotas por libre dentro de una zona balizada frente a Blanes. En la excursión sales a mar abierto en fila detrás de un monitor, recorriendo la costa en dirección a Tossa de Mar."
        }
      ],
      "howTitle": "Cómo es el circuito",
      "how": [
        "Antes de salir, el monitor te da un briefing de seguridad en tierra: cómo se acelera y se frena, cómo se gira y qué señales vas a ver en el agua. Te pones el chaleco homologado y te acompañamos hasta la moto.",
        "El circuito es una zona balizada y señalizada frente a Blanes, pensada para aprender a pilotar sin tráfico de barcos alrededor. Pilotas tú desde el primer minuto, a tu ritmo, con el monitor supervisando desde el agua.",
        "Si es tu primera vez, 15 o 30 minutos bastan para coger confianza. Con 45 o 60 minutos da tiempo a soltarse y disfrutar de la velocidad. Si vais dos, podéis ir juntos en la misma moto."
      ],
      "requirements": [
        "18 años para pilotar la moto de agua",
        "Pasajeros desde 14 años, con autorización de padre, madre o tutor si son menores",
        "DNI o pasaporte obligatorio el día de la actividad",
        "Sin licencia ni experiencia previa"
      ],
      "included": [
        "Chaleco salvavidas homologado",
        "Briefing de seguridad",
        "Circuito balizado supervisado por un monitor",
        "Combustible",
        "Seguro de responsabilidad civil"
      ]
    },
    "excursion": {
      "navLabel": "Excursión en Jet Ski con Monitor",
      "seoTitle": "Excursión en moto de agua de Blanes a Tossa con monitor, sin licencia",
      "hero": {
        "title": "Excursión en Jet Ski de Blanes a Tossa",
        "subtitle": "Recorre la Costa Brava en moto de agua acompañado por un monitor titulado, con ruta guiada desde Blanes hacia Tossa de Mar. Sin licencia."
      },
      "chips": [
        "Sin necesidad de licencia",
        "Guía a Tossa de Mar",
        "Combustible incluido",
        "1-2 personas"
      ],
      "intro": "Una ruta guiada por calas y acantilados de la Costa Brava, con un monitor que va contigo en todo momento. Combustible y seguro incluidos.",
      "faq": [
        {
          "q": "¿Necesito licencia?",
          "a": "No. Vas acompañado por un monitor titulado durante toda la excursión."
        },
        {
          "q": "¿Qué incluye?",
          "a": "Combustible, seguro de responsabilidad civil, monitor/guía, chaleco y briefing de seguridad."
        },
        {
          "q": "¿Cuánto dura?",
          "a": "Hay opción de 1 hora o 2 horas hacia Tossa de Mar."
        },
        {
          "q": "¿Desde qué edad?",
          "a": "18 años para pilotar. Los pasajeros pueden subir desde los 14 años; si son menores, con autorización de su padre, madre o tutor legal."
        },
        {
          "q": "¿Hace falta experiencia?",
          "a": "No. Antes de salir recibes un briefing de seguridad y durante toda la ruta sigues al monitor, que marca el ritmo y el recorrido."
        },
        {
          "q": "¿Qué tengo que llevar?",
          "a": "Bañador, toalla, protección solar y tu DNI o pasaporte. En los meses más frescos, una camiseta térmica o un neopreno."
        },
        {
          "q": "¿Qué pasa si hace mal tiempo?",
          "a": "Si el estado del mar no permite salir, buscamos otra fecha sin ningún coste."
        },
        {
          "q": "¿Puedo tener fotos o vídeo?",
          "a": "Sí, hay un pack de fotos y vídeo que se reserva con antelación. Pídelo al enviar la solicitud."
        }
      ],
      "howTitle": "Cómo es la excursión",
      "how": [
        "Salís en grupo desde Blanes con un monitor titulado que abre la ruta. Las motos navegan en fila detrás de él, manteniendo la distancia de seguridad, y tú pilotas la tuya en todo momento.",
        "La ruta sigue la costa hacia el norte: Sa Palomera, las calas de Blanes, la costa de Lloret de Mar y los acantilados en dirección a Tossa de Mar. Hasta dónde se llega depende de la duración que elijas y del estado del mar: el monitor adapta el recorrido.",
        "Es la forma de ver la Costa Brava desde el agua sin licencia ni experiencia: el briefing previo te explica todo lo necesario para pilotar con seguridad."
      ],
      "requirements": [
        "18 años para pilotar la moto de agua",
        "Pasajeros desde 14 años, con autorización de padre, madre o tutor si son menores",
        "DNI o pasaporte obligatorio el día de la actividad",
        "Sin licencia ni experiencia previa"
      ],
      "included": [
        "Monitor titulado que guía la ruta",
        "Combustible",
        "Seguro de responsabilidad civil",
        "Chaleco salvavidas homologado",
        "Briefing de seguridad"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: 10 % en tu alquiler de barco en Blanes en 2027",
    seoDescription: "Consigue tu código personal ADIOSPEDRO: 10 % sobre el precio del alquiler de tu barco en Blanes para 2027.",
    hero: { title: "Adiós, Pedro. 10 % en tu barco de 2027.", subtitle: "Consigue tu código personal ADIOSPEDRO y pide tu barco en Blanes con un 10 % menos en el alquiler.", cta: "Quiero mi código" },
    facts: ["10 % sobre el alquiler del barco", "Para alquileres en 2027", "Peticiones hasta el 31 de marzo"],
    form: {
      title: "¿Quieres tu código?",
      subtitle: "Rellena tus datos y generamos tu código personal.",
      name: "Tu nombre",
      email: "Tu email",
      phone: "Móvil (WhatsApp)",
      instagram: "Tu usuario de Instagram (@usuario)",
      marketing: "Quiero recibir novedades y ofertas de Costa Brava Rent a Boat por email. Es opcional: el código es tuyo igualmente.",
      privacy: "Los datos deben ser reales: los comprobaremos al canjear el descuento. Usamos tus datos para generar el código y gestionar esta promoción. Responsable: DAMAR COSTA BRAVA S.L. Más información en la",
      privacyLink: "política de privacidad",
      submit: "Conseguir mi código",
      submitting: "Generando...",
      errName: "Escribe tu nombre",
      errEmail: "Revisa el email",
      errPhone: "Introduce un móvil español válido, de 9 dígitos (empieza por 6 o 7).",
      errInstagram: "Introduce tu usuario de Instagram (letras, números, puntos y guiones bajos).",
      errGeneric: "No hemos podido generar tu código. Inténtalo de nuevo en un momento.",
    },
    success: {
      title: "Tu código está listo",
      text: "Cópialo y mándanos un mensaje por WhatsApp para dejarlo registrado. Se aplicará solo al elegir una fecha de 2027.",
      whatsapp: "Avisar a Costa Brava",
      waMessage: "Hola, soy {name}. Acabo de conseguir mi código {code} (10 % para 2027) y quiero dejarlo registrado. Cuando quiera venir, os escribo por aquí.",
      codeLabel: "Tu código",
      copy: "Copiar",
      copied: "Copiado",
      book: "Pedir mi barco con el código",
    },
    stepsTitle: "Gracias Pedro, quiero mi código",
    steps: [
      { t: "Regístrate", d: "Déjanos tu nombre, email, móvil e Instagram y generamos tu código personal." },
      { t: "Comparte y síguenos", d: "Comparte el post en tu historia y sigue a @costabravarentaboat." },
      { t: "Pide tu barco", d: "Usa tu código con el mismo móvil: resta el 10 % al precio del alquiler. Elige una fecha de 2027." },
    ],
    follow: "Seguir en Instagram",
    termsTitle: "Condiciones de la promoción",
    terms: [
      { q: "¿Qué descuento incluye?", a: "10 % sobre el precio del alquiler del barco. No se aplica a extras, coberturas, fianza, tienda ni jet ski." },
      { q: "¿Para qué fechas vale?", a: "Para alquileres con fecha en 2027, pedidos hasta el 31 de marzo de 2027. Cada código se usa una sola vez." },
      { q: "¿Para qué sirve registrarme?", a: "El código es personal: lleva tu móvil (por ejemplo, ADIOSPEDRO-611500372) y solo funciona con ese número. Por eso los datos deben ser reales: los comprobaremos al canjearlo." },
      { q: "¿Se puede combinar con otras ofertas?", a: "Un código por alquiler. No se acumula con tarjetas regalo ni con otras ofertas. Sujeto a disponibilidad." },
      { q: "¿Es una reserva confirmada?", a: "No, es una petición. Te confirmamos disponibilidad y precio final por WhatsApp o por email." },
      { q: "¿Quién trata mis datos?", a: "DAMAR COSTA BRAVA S.L. Usamos tu nombre, email, móvil y usuario de Instagram para generar el código, gestionar la promoción y comprobar tus datos al canjearlo. Solo te escribimos con novedades si marcas la casilla, y puedes darte de baja cuando quieras. Para acceder a tus datos o borrarlos, escríbenos a info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Fuegos de Blanes desde el barco · 25 y 26 de julio | Costa Brava Rent a Boat",
    seoDescription:
      "Vive el 54º Concurso de Fuegos de Blanes desde el mar: excursión en barco de 5 horas el sábado 25 y el domingo 26 de julio por 60€ por persona, con 3 copas de cava o refrescos, pan de coca y tapas. Plazas limitadas.",
    navLabel: "Fuegos de Blanes",
    hero: {
      eyebrow: "Puerto de Blanes · 25 y 26 de julio",
      title: "Los Fuegos de Blanes, desde el mar",
      subtitle:
        "El 54º Concurso Internacional de Fuegos de la Costa Brava, visto desde el barco: el castillo entero sobre Sa Palomera, reflejado en el agua y sin aglomeraciones.",
    },
    chips: ["Sábado 25 de julio", "Domingo 26 de julio", "60€ por persona", "Plazas limitadas"],
    intro:
      "Cada final de julio, Blanes lanza sus castillos de fuegos desde Sa Palomera a las 22:30 y entre 120.000 y 150.000 personas llenan la playa cada noche. Desde el barco lo vives fondeado frente a la roca, con música, ambiente de Fiesta Mayor y el espectáculo entero por delante.",
    detailsTitle: "Cómo funciona",
    details: [
      {
        name: "Salida del Puerto de Blanes",
        description:
          "Excursión de 5 horas: zarpamos por la tarde y volvemos después de los fuegos. La hora exacta de embarque se confirma al reservar.",
      },
      {
        name: "Primera fila desde el agua",
        description:
          "Fondeamos frente a Sa Palomera, donde se lanzan los castillos a las 22:30. Sin colas, sin buscar sitio en la playa.",
      },
      {
        name: "Reserva por WhatsApp",
        description:
          "Escríbenos, dinos qué noche y cuántas plazas, y te confirmamos al momento. El pago se gestiona al confirmar la reserva.",
      },
    ],
    includesTitle: "Qué incluye el ticket",
    includes: [
      "3 copas de cava o refrescos",
      "Pan de coca a bordo",
      "Tapas de la tierra: jamón, fuet y quesos",
      "Música y ambiente a bordo",
    ],
    capacityNote:
      "Barco con capacidad máxima de entre 100 y 120 personas, para garantizar más confort durante estos eventos especiales.",
    programTitle: "Las dos noches",
    program: [
      { day: "Sábado 25 de julio", pyro: "Espectáculo a cargo de Pirotecnia Xaraiva (Ourense)" },
      { day: "Domingo 26 de julio", pyro: "Espectáculo a cargo de Pirotecnia Valenciana (Valencia)" },
    ],
    priceLabel: "60€",
    priceMeta: "por persona · excursión de 5 horas",
    cta: "Reservar por WhatsApp",
    ctaNote: "Respondemos al momento. Plazas limitadas por orden de reserva.",
    whatsappMessage:
      "Hola, quiero reservar plazas para la excursión de los Fuegos de Blanes (25 o 26 de julio).",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿A qué hora empiezan los fuegos?",
        a: "Los castillos se lanzan a las 22:30 desde Sa Palomera cada noche del concurso. El barco ya está fondeado frente a la roca con antelación.",
      },
      {
        q: "¿De dónde sale el barco?",
        a: "Del Puerto de Blanes. Al reservar te confirmamos la hora exacta de embarque y el punto de encuentro en el puerto.",
      },
      {
        q: "¿Qué pasa si hace mal tiempo?",
        a: "Si suspendemos nosotros por mal tiempo, eliges nueva fecha sin coste, un bono válido 12 meses o la devolución del dinero. Con la Garantía de mal tiempo, además, si la víspera AEMET prevé aviso costero o 15 nudos o más, cancelas tú y te devolvemos todo.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Garantías",
    heroTitle: "Si el mar no acompaña, ya está decidido",
    heroSubtitle:
      "Si suspendemos por mal tiempo, eliges tú: nueva fecha sin coste, un bono de 12 meses o el dinero de vuelta. Con la Garantía de mal tiempo decides aunque nosotros saldríamos: si el parte de la víspera da aviso costero o 15 nudos, cancelas y te devolvemos todo. Sin letra pequeña.",
    weatherTitle: "Si el parte no acompaña",
    withoutLabel: "Sin la Garantía",
    withoutBody: "Si suspendemos nosotros, eliges entre nueva fecha sin coste, un bono por el importe abonado válido 12 meses o la devolución íntegra. Si la salida es posible y prefieres no salir por la previsión, no hay devolución: el cambio de fecha es gratis solo hasta 7 días antes.",
    withLabel: "Con la Garantía de mal tiempo",
    withBody: "Además decides tú: si la previsión de AEMET publicada la víspera da aviso costero o viento de 15 nudos o más para tu franja, cancelas hasta la hora de salida y te devolvemos íntegro lo pagado por el alquiler, excluido el precio de la propia garantía.",
    criteriaTitle: "Cuándo suspendemos la salida",
    criteriaMarks: ["AEMET", "20 kn", "La empresa"],
    criteria: [
      "Aviso costero oficial de AEMET para nuestra zona de navegación en la franja horaria de tu alquiler.",
      "Viento sostenido o rachas por encima de 20 nudos.",
      "Decisión de nuestro personal por motivos de seguridad, aunque no se den los dos casos anteriores.",
    ],
    depositTitle: "Fianza reducida",
    depositBody: "La fianza se entrega antes de zarpar y se devuelve íntegra al volver si el barco vuelve como salió. Con esta cobertura dejas menos dinero retenido.",
    colStandard: "Fianza estándar",
    colReduced: "Con la cobertura",
    notInsurance: "La Garantía de mal tiempo y la Fianza reducida son garantías comerciales propias de Costa Brava Rent a Boat y no constituyen un contrato de seguro.",
    ctaTitle: "Elige tus coberturas al reservar",
    ctaLabel: "Reservar y añadir coberturas",
    conditionsLink: "Leer las condiciones generales del alquiler",
  },
  navigationLicensePage: {
    seoTitle: "Licencia de Navegación (Titulín) en Blanes | Qué es y qué permite",
    seoDescription:
      "Qué es la Licencia de Navegación (titulín), qué te permite y qué lanchas llevas con ella. Sin examen. Desde octubre de 2026 la ley la pide para alquilar.",
    navLabel: "Titulín",
    hero: {
      title: "Licencia de Navegación (Titulín) en Blanes",
      subtitle: "Obtén tu licencia en un día, sin examen y sin que caduque nunca.",
    },
    heroBadges: {
      hours: ["horas", "en un solo día"],
      exams: ["exámenes", "y no caduca"],
    },
    paths: {
      title: "El curso, en tres pasos",
      tiles: [
        { imageAlt: "Lancha en el puerto de Blanes, con una boya roja y la costa al fondo" },
        { imageAlt: "Timón y asiento del piloto de una lancha de alquiler, con el puerto de Blanes al fondo" },
        { imageAlt: "Familia a bordo de una lancha de alquiler fondeada en una cala de la Costa Brava" },
      ],
    },
    chips: ["Se saca en 1 día (6 horas)", "Sin examen", "No caduca", "Válida en toda España"],
    newRule: {
      title: "Cambio de ley: qué pasa el 1 de octubre de 2026",
      body:
        "El Real Decreto 1188/2025 modifica la normativa de titulaciones náuticas (RD 875/2014): desde el 1 de octubre de 2026, para alquilar cualquier embarcación a motor hace falta estar en posesión de un título náutico, también en los barcos pequeños que hasta entonces se alquilaban sin licencia. La exención de los barcos de hasta 5 metros y 15 CV queda solo para embarcaciones de uso privado.",
      note:
        "Hasta el 30 de septiembre de 2026 alquilábamos barcos sin licencia; desde el 1 de octubre, ya no. Con la Licencia de Navegación, que se saca en 1 día sin examen, llevas nuestras tres lanchas con licencia; sin título, sales con patrón en la excursión privada.",
    },
    whatIs: {
      title: "¿Qué es la Licencia de Navegación (el titulín)?",
      body:
        "Es el título náutico de iniciación regulado por el RD 875/2014. No tiene examen: lo expiden las escuelas náuticas de recreo y las federaciones de vela y motonáutica tras un curso de un día con 2 horas de teoría y 4 horas de prácticas a bordo. Pueden obtenerlo los mayores de 18 años, y también los jóvenes de 16 o 17 con el consentimiento de sus padres o tutores.",
    },
    allows: {
      title: "¿Qué más te permitirá la Licencia Básica?",
      daylightLabel: "¿Cuándo te permite navegar la Licencia Básica?",
      items: [
        "Gobernar embarcaciones de recreo a motor de hasta 6 metros de eslora",
        "Navegar hasta 2 millas náuticas de un puerto, marina o lugar de abrigo",
        "Navegación diurna, la franja en la que se disfruta la Costa Brava",
        "También te permitirá llevar motos de agua.",
      ],
      limits: {
        label: "¿Qué límites tiene el titulín?",
        title: "Uno de los límites es que no es posible navegar de noche.",
        body: "Para eso existen los títulos superiores (PNB y PER), que ya requieren examen.",
      },
      note:
        "Para esloras mayores, navegación nocturna o alejarse más de la costa existen los títulos superiores (PNB y PER), que ya requieren examen.",
    },
    bento: {
      durationLabel: "Duración del curso",
      durationFigure: "6",
      durationUnit: "horas",
      durationNote: "2 de teoría y 4 de prácticas, en un solo día",
      durationCellsAria: "2 horas de teoría y 4 horas de prácticas",
      validLabel: "Validez",
      validStatement: "Válida en toda España",
      examLabel: "Examen",
      examFigure: "0",
      examUnit: "exámenes",
      examNote: "Sin examen. La licencia física llega en unas 2 semanas",
      expiryLabel: "Caducidad",
      expiryStatement: "No caduca nunca",
      rangeLabel: "¿Hasta dónde llegas?",
      rangeFigure: "2",
      rangeUnit: "millas náuticas",
      rangeNote: "De un puerto o lugar de abrigo.",
      rangeAria: "Recorrido de 2 millas náuticas desde un puerto",
      lengthLabel: "¿Qué eslora puedes llevar?",
      lengthFigure: "6",
      lengthUnit: "m",
      lengthNote: "Embarcaciones de recreo a motor.",
      fleetLabel: "Con el titulín llevas",
      fleetCta: "Ver los barcos",
      photoAlt: "Lancha fondeada en una cala de aguas cristalinas de la Costa Brava",
    },
    course: {
      title: "Cómo se consigue: un curso de 6 horas, sin examen",
      steps: [
        {
          title: "2 horas de teoría",
          description:
            "Normativa básica, límites de navegación, seguridad y balizamiento. En una escuela náutica autorizada o federación.",
        },
        {
          title: "4 horas de prácticas a bordo",
          description:
            "Maniobras, atraques y navegación real en una embarcación de prácticas con instructor.",
        },
        {
          title: "Ya tienes tu licencia",
          description:
            "Al terminar el curso se tramita tu licencia y la física te llega en unas dos semanas aproximadamente. Sin examen y sin caducidad.",
        },
      ],
      note:
        "El curso lo dan escuelas náuticas de recreo autorizadas y federaciones náuticas, no nosotros: tú eliges dónde y cuándo sacártelo. Con el titulín en la mano, reservas la lancha que quieras de nuestra flota con licencia.",
    },
    fleet: {
      title: "¡Con la Licencia Básica, esta flota es tuya!",
      body:
        "La Licencia de Navegación te basta para alquilar nuestras lanchas Mingolla Brava 19, Trimarchi 57S y Pacific Craft 625, con motores de 80, 110 y 115 CV y rumbo libre hasta Tossa de Mar. Desde octubre de 2026 es además el título mínimo que pide la ley para alquilar cualquier barco a motor. Un curso de un día, y navegas por tu cuenta muchos veranos.",
      cta: "Ver los barcos que puedes llevar",
    },
    faqTitle: "Preguntas frecuentes sobre el titulín",
    faq: [
      {
        q: "¿Necesito ya un título para alquilar un barco?",
        a: "Sí. Desde el 1 de octubre de 2026, el RD 1188/2025 exige un título náutico a quien alquila cualquier embarcación a motor, también los barcos de hasta 5 metros y 15 CV que antes se alquilaban sin titulación. La Licencia de Navegación es el más rápido de conseguir: se saca en 1 día, sin examen.",
      },
      {
        q: "¿Cuánto dura el curso y hay examen?",
        a: "Un solo día: 2 horas de teoría y 4 horas de prácticas a bordo. No hay examen; al terminar se tramita la licencia y la física te llega en unas dos semanas aproximadamente.",
      },
      {
        q: "¿Qué puedo llevar con la Licencia de Navegación?",
        a: "Embarcaciones a motor de hasta 6 metros de eslora, navegando de día y hasta 2 millas náuticas de un puerto o lugar de abrigo, además de motos de agua de clase C. En nuestra flota cubre la Mingolla Brava 19, la Trimarchi 57S y la Pacific Craft 625.",
      },
      {
        q: "¿Caduca? ¿Desde qué edad puedo sacármela?",
        a: "No caduca nunca y es válida en toda España. Puedes obtenerla a partir de los 18 años, o con 16 o 17 si tus padres o tutores firman el consentimiento.",
      },
      {
        q: "Tengo un título náutico de otro país, ¿me sirve?",
        a: "Si es equivalente (ICC, Permis Côtier francés, SBF See alemán y otros títulos europeos), sí. Tenemos un verificador online gratuito en la página de barcos con licencia: compruébalo antes de reservar y trae el documento original el día de la salida.",
      },
      {
        q: "¿Y si no quiero sacarme ningún título?",
        a: "Puedes reservar la excursión privada con patrón: un profesional lleva el barco y nadie a bordo necesita titulación, en cualquier fecha de la temporada. Desde el 1 de octubre de 2026 ya no alquilamos barcos sin licencia.",
      },
    ],
    alternative: {
      title: "¿Prefieres no llevar el timón?",
      body:
        "Con la excursión privada con patrón no necesitas ningún título, ni ahora ni con la nueva ley: un patrón profesional os lleva a calas y cuevas entre Blanes y Tossa de Mar mientras vosotros solo disfrutáis.",
      cta: "Ver la excursión con patrón",
      imageAlt: "Proa de la lancha de la excursión privada fondeada en una cala entre Blanes y Tossa de Mar",
    },
    boatClub: {
      text:
        "Con el titulín también podrás navegar con cuota mensual en el Boat Club de Blanes, que tiene la lista de espera abierta.",
      cta: "Conocer el Boat Club de Blanes",
    },
    ctaTitle: "Con el titulín en la mano, la lancha te espera",
    ctaText:
      "Escríbenos por WhatsApp para ver fechas y lanchas disponibles. Si aún no tienes título, la excursión privada con patrón no requiere ninguno.",
    ctaButton: "Escríbenos por WhatsApp",
    whatsappMessage:
      "Hola, ya tengo (o voy a sacarme) la Licencia de Navegación (titulín) y quiero información para alquilar una lancha.",
  },
  // Oficina de reservas en Lloret (tienda de Coast Rent en el Centro Comercial Carabela, desde el
  // 1-feb-2027). La frase la monta CoastrentOfficeNote.tsx y el bodyFallback de seoInjector:
  // "{title}: {Coast Rent, Carabela, Av. Just Marlès 2} ({opensOn|open}). {departures}".
  coastrentOffice: {
    title: "Oficina de reservas en Lloret de Mar",
    opensOn: "abre el 1 de febrero de 2027",
    open: "abierta",
    departures: "Los barcos salen del Puerto de Blanes, a 10 minutos.",
    catalogCta: "Todos los vehículos de Coast Rent",
    paddlePick: "Paddle surf en Lloret de Mar (Coast Rent)",
    postBooking: "¿Y en tierra? Scooter, bici o paddle surf en Lloret de Mar",
  },
  scootersPage: {
    seoTitle: "Alquiler de motos y scooters en Lloret de Mar | Coast Rent",
    seoDescription:
      "Alquila scooters, motos y bicicletas en Lloret de Mar con Coast Rent: scooters desde 45€/día, seguro incluido, reserva sin tarjeta y cancelación gratuita. Combínalo con tu día en barco por la Costa Brava.",
    navLabel: "Scooters",
    hero: {
      title: "Alquiler de scooters y motos en Lloret de Mar",
      subtitle:
        "Recorre la Costa Brava por carretera con Coast Rent: scooters desde 45€/día, motos desde 75€/día y bicicletas desde 15€/día en Lloret de Mar, con seguro incluido, casco y kilometraje ilimitado.",
    },
    chips: ["Scooters desde 45€/día", "Seguro incluido", "Reserva sin tarjeta", "Cancelación gratuita"],
    intro:
      "El mar no es la única forma de descubrir la Costa Brava. Con una moto o un scooter puedes enlazar Lloret de Mar, Tossa de Mar y las carreteras de curvas junto a los acantilados a tu ritmo. Coast Rent, en Lloret de Mar, alquila scooters, motos y bicicletas con recogida en pocos minutos y cancelación gratuita.",
    vehiclesTitle: "Vehículos disponibles",
    vehicles: [
      {
        name: "Scooter 50cc",
        description: "Piaggio Liberty 50, ideal para moverte por Lloret y la costa cercana. Desde 45€/día; vale el carnet AM o el B de coche.",
      },
      {
        name: "Scooter 125cc",
        description: "Kymco Sky Town 125 o MITT Urban 125: el equilibrio perfecto para excursiones por la Costa Brava. Desde 45€/día; carnet B con 3 años de antigüedad o A1.",
      },
      {
        name: "Motos 125cc y 650cc",
        description: "Motron X-Nord 125 desde 75€/día, o CF Moto 650 MT desde 105€/día para rutas largas por la Costa Brava y el interior de Girona (carnet A2 o A).",
      },
      {
        name: "Bicicleta",
        description: "Rockrider sin carnet para pasear por el paseo marítimo de Lloret. Desde 15€/día.",
      },
    ],
    operatedByTitle: "Un servicio de Coast Rent",
    operatedByText:
      "El alquiler de scooters y motos lo opera Coast Rent, empresa local de Lloret de Mar que recomendamos. La reserva, la entrega y la atención al cliente se gestionan directamente en su web, disponible en tu idioma.",
    combineTitle: "Combina mar y carretera",
    combineText:
      "Por la mañana, barco desde el puerto de Blanes, con el titulín o con patrón; por la tarde, scooter hasta Tossa de Mar por una de las carreteras costeras más bonitas de Cataluña. Blanes y Lloret están a 10 minutos: puedes hacer ambas cosas el mismo día.",
    cta: "Ver disponibilidad en coastrent.es",
    ctaNote: "Se abre la web de Coast Rent en una pestaña nueva.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué carnet necesito para alquilar un scooter en Lloret de Mar?",
        a: "Para el scooter de 50cc vale el carnet AM o el B de coche. Para el de 125cc, el carnet B con al menos 3 años de antigüedad o el A1. La moto CF Moto 650 MT requiere carnet A2 o A. La bicicleta no necesita carnet.",
      },
      {
        q: "¿Hay que dejar fianza?",
        a: "Sí. Al recoger el vehículo se deja una fianza de entre 50 y 300€ según el vehículo, que se devuelve íntegra al entregarlo sin daños. Para reservar no hace falta tarjeta ni pago anticipado, y el seguro a terceros está incluido en el precio.",
      },
      {
        q: "¿Puedo cancelar la reserva?",
        a: "Sí, la cancelación es gratuita hasta 24 horas antes de la recogida.",
      },
      {
        q: "¿Puedo combinar el scooter con un día de barco?",
        a: "Sí. Nuestros barcos salen del puerto de Blanes, a unos 10 minutos de Lloret de Mar, así que puedes navegar por la mañana y recorrer la costa en scooter por la tarde, o al revés.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club en Blanes (Costa Brava): navega con cuota mensual",
    seoDescription:
      "Club de navegación en el Puerto de Blanes con cuota mensual. Navega por la Costa Brava con amarre y mantenimiento incluidos. Lista de espera gratuita.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Puerto de Blanes · Costa Brava",
        title: "Boat Club en Blanes. ¡Navega sin comprar barco!",
        subtitle:
          "Club de navegación por suscripción mensual en Blanes. Paga una cuota fija, reserva tus salidas y olvídate del amarre y el mantenimiento.",
      subtitleShort: "Una cuota fija al mes, y te olvidas del amarre y del mantenimiento.",
      feeBadge: ["al mes", "cuota mínima"],
      askShort: "Pregúntanos",
    },
    cta: "Apuntarme a la lista de espera",
    ctaWhatsapp: "Preguntar por WhatsApp",
    ctaNote: "Pre-lanzamiento: apuntarte es gratis y sin compromiso.",
    closeTitle: "Apúntate a la lista de espera del Boat Club en Blanes",
    howTitle: "¿Cómo funciona el Boat Club?",
    howImageAlt: "Pareja a bordo del Trimarchi 57S, uno de los barcos de la flota, navegando en el puerto",
    steps: [
      {
        title: "Eliges plan",
        text: "Eliges el plan que mejor te encaja, te explicamos cómo funciona y firmas por escrito antes de pagar nada.",
      },
      {
        title: "Reservas tu franja",
        text: "Eliges día y franja en el calendario: 3 al día de mayo a agosto y 2 el resto de la temporada, de 4 horas cada una. Puedes juntar dos el mismo día gastando dos reservas. Siempre se vuelve antes de que anochezca.",
      },
      {
        title: "¡Vienes, y a navegar!",
        text: "Zarpas desde el Puerto de Blanes, sin patrón y con tu titulación náutica. Mar, sol y la Costa Brava a tu ritmo. Al volver, check-out del barco y listo hasta tu próxima salida.",
      },
    ],
    includesTitle: "Qué incluye la cuota mensual",
    includes: [
      "Amarre en el Puerto de Blanes, mantenimiento y revisiones del barco",
      "Calendario de reservas del club, con las mismas normas para todos los socios",
      "Last Call: franjas libres en las 48 horas previas, sin gastar ninguna de tus reservas",
      "2 horas de formación práctica en el barco con nuestro equipo al darte de alta, antes de salir por tu cuenta",
      "Descuento al alquilar los demás barcos de Costa Brava Rent a Boat: 50 % en abril, mayo, septiembre y octubre, y 30 % en junio, julio y agosto",
      "Hasta 7 personas a bordo, tú incluido",
    ],
    plansTitle: "Planes y precios del Boat Club",
    plansIntro: "Navega sin comprar un barco",
    plans: [
      {
        name: "Entre Semana",
        price: "220 €",
        per: "al mes",
        summary: "Para navegar de lunes a viernes.",
        features: ["2 reservas a la vez, de lunes a viernes"],
        note: "Fines de semana no incluidos.",
      },
      {
        name: "Semana Completa",
        price: "350 €",
        per: "al mes",
        summary: "Entre semana y fines de semana.",
        features: [
          "3 reservas a la vez, de lunes a viernes",
          "1 franja cada fin de semana, garantizada",
        ],
        note: "Solo 4 plazas con fin de semana en todo el club, entre Semana Completa y Dúo.",
      },
      {
        name: "Dúo",
        price: "490 €",
        per: "al mes",
        summary: "Para dos socios que comparten el plan.",
        features: [
          "3 reservas a la vez, de lunes a viernes",
          "1 franja cada fin de semana para los dos, garantizada",
          "Segundo socio incluido",
        ],
        note: "Solo 4 plazas con fin de semana en todo el club, entre Semana Completa y Dúo.",
      },
    ],
    plansFootnote:
      "Precios previstos para el lanzamiento, IVA incluido, más un alta única de 500 € que no entra en el descuento. El contrato es por temporada, de abril a octubre (7 cuotas). Te lo confirmamos todo por escrito antes de que pagues nada.",
    offSeason: {
      name: "Primavera y Otoño",
      price: "190 €",
      per: "al mes",
      summary: "Para navegar cuando hay menos gente, sin verano.",
      totalLine: "4 cuotas: abril, mayo, septiembre y octubre. {total} la temporada",
      features: [
        "Reservas entre semana",
        "Fines de semana, solo si queda sitio",
      ],
      note: "Hasta 4 plazas, aparte de los 12 socios de verano. No incluye junio, julio ni agosto.",
    },
    weekend: {
      title: "Fines de semana: solo 4 plazas",
      all: "12 socios como máximo en verano",
      some: "4 con fin de semana (Semana Completa y Dúo)",
      rows: [
        { label: "Garantizado", text: "1 franja cada fin de semana, también en junio, julio y agosto" },
        { label: "Si está libre", text: "La otra franja del día también es para ti" },
        { label: "Para reservar", text: "Al menos 24 horas antes. Después, la franja que siga libre se abre al alquiler" },
      ],
      note: "Salvo mal tiempo o avería. Si el barco del club se avería, sales con otro de nuestros barcos con licencia si hay alguno libre; si no, recuperas la salida.",
    },
    signup: {
      title: "Alta de 500 €: cuándo pagas menos",
      rows: [
        { label: "Ya has alquilado con nosotros", text: "Media alta: 250 €" },
        { label: "Alquilaste en 2025 o 2026", text: "Media alta (250 €) y primera cuota a mitad de precio" },
        { label: "Eres socio fundador: formalizas tu plaza antes del 1 de abril de 2027", text: "Media alta (250 €) y la misma cuota en tu segunda temporada" },
        { label: "Pruebas antes el barco del club con un alquiler de 2 horas", text: "Si te haces socio en 30 días, te descontamos del alta lo que pagaste" },
      ],
      note: "La primera cuota a mitad de precio no se suma al descuento del pago único. Las ventajas del alta no se suman entre sí: se aplica la que más te convenga, y la salida de prueba no cuenta como haber alquilado antes.",
    },
    outing: {
      title: "¿Cuánto cuesta cada salida?",
      intro:
        "Cuantas más veces sales, menos pagas por salida. Cuentas de una salida de una franja de 4 horas con las cuotas de la temporada, sin el alta.",
      question: "¿Cuántas veces saldrías en la temporada?",
      rentalRow: "Alquilar el mismo barco 4 horas, desde",
      trips: "{n} salidas",
      perPartner: "por socio",
      rentalRef:
        "Alquilar este mismo barco 4 horas cuesta desde {price}, sin combustible: con pocas salidas, alquilar sigue saliendo mejor.",
      fuelNote: "El combustible va aparte en las dos opciones.",
    },
    proof: {
      title: "Lo lleva el equipo que ya lleva los barcos del puerto",
      text: "Costa Brava Rent a Boat alquila barcos en el Puerto de Blanes y tiene {rating} sobre 5 con {count} reseñas en Google. El club lo gestiona el mismo equipo.",
      link: "Ver las reseñas en Google",
    },
    pricing: {
      payLabel: "Forma de pago",
      payMonthly: "Pago mensual",
      payUpfront: "Pago único",
      paySaving: "Ahorra {amount}",
      monthlyLine: "{months} cuotas de abril a octubre: {total} la temporada",
      upfrontLine: "Por temporada, en un solo pago. Mes a mes serían {total}",
      perPartner: "{amount} por socio al mes",
      signupLine: "+ {amount} de alta, una sola vez, con 2 horas de formación",
      allPlans: "En todos los planes: cuando haces una salida ya puedes reservar otra, con hasta 30 días de antelación.",
      planCta: "Me interesa",
    },
    compareTitle: "¿Boat Club, alquiler o barco propio en Blanes?",
    compareIntro: "No hay una respuesta única: depende de cuántas veces salgas.",
    compare: [
      {
        title: "Alquilar por horas",
        lead: "¿Pocas salidas al año?",
        text: "Pagas solo cuando sales y no te comprometes a nada. Es lo mejor si navegas pocas veces al año, y seguimos alquilando como siempre.",
      },
      {
        title: "Ser socio del club",
        lead: "¿Salir con regularidad?",
        text: "Cuota fija y un cupo de salidas en un barco amarrado en Blanes, sin amarre ni mantenimiento a tu cargo. Tiene sentido si quieres salir con regularidad durante la temporada.",
      },
      {
        title: "Comprar un barco",
        lead: "¿Navegar muchísimo?",
        text: "Es tuyo cuando quieras, pero asumes amarre, seguro, mantenimiento y el valor que pierde cada año. Compensa si navegas muchísimo.",
      },
    ],
    requirementsTitle: "Requisitos para ser socio del Boat Club",
    requirements: [
      "Licencia de Navegación Básica vigente: se navega sin patrón y comprobamos la titulación antes de cada salida.",
      "Cuidar el barco: el combustible de tus salidas corre de tu cuenta, haces el check-out al volver, devuelves las llaves y lo dejas limpio.",
      "Si aún no tienes el título, consulta [[cómo sacarte la Licencia de Navegación]] o escríbenos y te orientamos.",
    ],
    faqTitle: "Preguntas frecuentes sobre el Boat Club en Blanes",
    faq: [
      {
        q: "¿Qué es un boat club?",
        a: "Un club de socios que comparten el uso de un barco. Pagas una cuota mensual, reservas tus salidas y el club se encarga del amarre, el mantenimiento y la gestión de la embarcación.",
      },
      {
        q: "¿Es como comprar parte de un barco?",
        a: "No. Compras acceso, no propiedad. Eres socio del club, no copropietario del barco, y lo que contratas es un cupo de salidas.",
      },
      {
        q: "¿Puedo apuntarme ya y pagar?",
        a: "Hoy solo hay lista de espera. No cobramos nada por apuntarte y no te comprometes a nada. Cuando abramos plazas te escribimos con las condiciones por escrito.",
      },
      {
        q: "¿Necesito titulación?",
        a: "Sí. Se navega sin patrón y hace falta la [[Licencia de Navegación Básica]] vigente. La comprobamos antes de cada salida.",
      },
      {
        q: "¿Cuántos socios habrá por barco?",
        a: "Como máximo 12 en verano, y solo 4 de ellos con plan de fin de semana, para que reservar siga siendo fácil. Aparte hay hasta 4 plazas del plan Primavera y Otoño, sin junio, julio ni agosto.",
      },
      {
        q: "¿Cuánto cuesta el Boat Club en Blanes?",
        a: "Los planes previstos van de 220 a 490 euros al mes durante la temporada de abril a octubre (7 cuotas), IVA incluido, más un alta única de 500 euros. Puedes pagar mes a mes o en un solo pago con un 10 % de descuento sobre las cuotas. Para primavera y otoño hay un plan aparte de 190 euros al mes (4 cuotas). Todo se confirma por escrito antes de pagar.",
      },
      {
        q: "¿Qué tengo que poner yo?",
        a: "El combustible de tus salidas, el check-out al volver, devolver las llaves y dejar el barco limpio. El amarre y el mantenimiento los lleva el club.",
      },
      {
        q: "¿Es mejor que alquilar?",
        a: "Depende de cuántas veces salgas. Si navegas pocas veces al año, alquilar por horas suele salir mejor y lo seguimos haciendo. El club es para quien quiere salir con regularidad.",
      },
      {
        q: "¿Cuántas personas pueden venir conmigo?",
        a: "El barco admite hasta 7 personas a bordo, tú incluido. Es el límite de plazas del barco y no se puede superar.",
      },
      {
        q: "¿Cómo funcionan las reservas de fin de semana?",
        a: "Solo 4 plazas tienen plan de fin de semana (Semana Completa y Dúo), de un máximo de 12 socios en verano. Cada una tiene 1 franja garantizada cada fin de semana, también en junio, julio y agosto. Se reserva con al menos 24 horas de antelación: pasado ese plazo, la franja que siga libre se abre al alquiler. Salvo mal tiempo o avería.",
      },
      {
        q: "¿Qué formación incluye el alta y qué es el Last Call?",
        a: "Antes de salir por tu cuenta haces 2 horas de formación práctica en el barco con nuestro equipo, también si pagas media alta. No es el curso de la licencia: esa ya tienes que tenerla. El Last Call te deja reservar las franjas que siguen libres en las 48 horas previas sin gastar ninguna de tus reservas.",
      },
      {
        q: "¿Y si mi título náutico no es español?",
        a: "Escríbenos con los datos de tu título y lo comprobamos antes de apuntarte. Los títulos de otros países se revisan uno a uno.",
      },
      {
        q: "¿Hay un plan solo para primavera y otoño?",
        a: "Sí: Primavera y Otoño, 190 euros al mes en 4 cuotas (abril, mayo, septiembre y octubre), con reservas entre semana y fines de semana solo si queda sitio. Hay hasta 4 plazas, aparte de los 12 socios de verano, y no incluye junio, julio ni agosto.",
      },
    ],
    waitlist: {
      title: "Lista de espera del Boat Club",
      intro: "Déjanos tus datos y te escribimos cuando abramos plazas. No pagas nada ahora.",
      firstName: "Nombre",
      lastName: "Apellidos",
      phone: "Teléfono",
      email: "Email (opcional)",
      license: "¿Tienes la Licencia de Navegación Básica?",
      licenseYes: "Sí, la tengo",
      licenseNo: "Todavía no",
      planLabel: "Plan que te interesa",
      planAny: "Aún no lo sé",
      submit: "Apuntarme",
      submitting: "Enviando…",
      successTitle: "Estás en la lista",
      successText: "Te hemos apuntado. Te escribiremos por WhatsApp cuando abramos plazas.",
      error: "No hemos podido enviarlo. Revisa nombre y teléfono, o escríbenos por WhatsApp.",
      privacy: "Usamos tus datos solo para avisarte del Boat Club.",
      privacyLink: "Política de privacidad",
      close: "Cerrar",
    },
  },
  activitiesPage: {
    seoTitle: "Qué hacer en Blanes y Lloret de Mar además del barco | Actividades",
    seoDescription:
      "Parasailing, buggies, wakeboard, paddle surf, hinchables y escape room en Blanes, Lloret de Mar y Fenals, desde 15€. Las reserva Activitatum; los barcos y las motos de agua, nosotros.",
    navLabel: "Actividades",
    hero: {
      title: "Qué hacer en Blanes y Lloret además de navegar",
      subtitle:
        "Una salida en barco ocupa media jornada. Blanes y Lloret están a diez minutos, así que el resto del día cabe entero: esto es lo que hay a mano.",
    },
    chips: ["Desde 15€", "Blanes y Lloret", "Reserva instantánea"],
    intro:
      "No alquilamos nada de esto: lo operan empresas de la zona y se reserva en Activitatum, la agencia con la que trabajamos. Lo ponemos aquí porque es la pregunta que más nos hacen al devolver el barco.",
    teaserTitle: "¿Y el resto del día?",
    teaserText:
      "Parasailing, buggies, wakeboard o paddle surf, a diez minutos del puerto. No los alquilamos nosotros: los reserva Activitatum, la agencia de actividades con la que trabajamos.",
    afterBoatTitle: "La tarde después del barco",
    afterBoatIntro:
      "Todo esto sale de la playa de Blanes, a un paseo del puerto donde amarramos. Son sesiones de diez a veinte minutos: caben entre devolver el barco y cenar.",
    landDayTitle: "El día que no toca mar",
    landDayIntro:
      "Planes de media jornada en Lloret, para cuando el viento se lleva la salida o simplemente no apetece repetir.",
    rainyDayTitle: "Y si llueve",
    priceFrom: "desde",
    activities: {
      flyfish: {
        name: "Flyfish",
        note: "El hinchable que levanta el vuelo con el tirón de la lancha. Cinco minutos y no hace falta experiencia.",
      },
      bananaBoat: {
        name: "Banana boat",
        note: "El clásico de arrastre, de cuatro a ocho personas por viaje. En grupo es lo más barato de la playa.",
      },
      paddle: {
        name: "Paddle surf",
        note: "Una hora de tabla por la bahía. Ponerse de pie cuesta unos diez minutos.",
      },
      wakeboard: {
        name: "Wakeboard y esquí acuático",
        note: "Con monitor en la lancha. Quince minutos dan para varios intentos y para levantarse.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Un disco hinchable a remolque que gira hasta que alguien se cae. Se cae todo el mundo.",
      },
      parasailing: {
        name: "Parasailing sobre la bahía de Lloret",
        note: "Doscientos metros de cabo, con despegue y aterrizaje desde la plataforma de la lancha. Se sube y se baja seco.",
      },
      buggy: {
        name: "Buggy por la costa",
        note: "Dos horas de pistas por el interior de Lloret con parada en mirador. Se conduce con el carnet B.",
      },
      holidayPack: {
        name: "Pack Holiday",
        note: "Tres actividades de agua la misma tarde, más barato que contratarlas sueltas.",
      },
      escapeRoom: {
        name: "Escape room en Malgrat de Mar",
        note: "Noventa minutos a cubierto a diez minutos de Blanes. El plan de los días de tramuntana.",
      },
    },
    operatedByTitle: "Lo reserva Activitatum",
    operatedByText:
      "Activitatum es la agencia de actividades con la que trabajamos, del mismo propietario que nosotros. Centraliza el calendario y el pago de los operadores de Blanes, Lloret y Fenals. Lo que va a motor por el agua sigue siendo nuestro: los barcos y las motos de agua se reservan en esta web.",
    cta: "Ver actividades en Blanes",
    ctaSecondary: "Ver actividades en Lloret de Mar",
    ctaNote: "Se abre Activitatum en una pestaña nueva.",
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Las actividades salen del mismo sitio que los barcos?",
        a: "Las de Blanes sí: la playa está al lado del puerto donde amarramos. Las de Lloret de Mar están a unos diez minutos en coche.",
      },
      {
        q: "¿Puedo hacer una actividad el mismo día que alquilo el barco?",
        a: "Es lo habitual. Una salida de media jornada deja la tarde libre, y las actividades de agua duran entre diez minutos y una hora.",
      },
      {
        q: "¿Por qué se reserva en otra web?",
        a: "Porque las operan empresas distintas de la nuestra. Activitatum reúne a los operadores de la zona en un solo calendario, con confirmación inmediata y el pase en el móvil.",
      },
      {
        q: "¿También alquiláis motos de agua allí?",
        a: "No. Las motos de agua y los barcos son nuestros y se reservan aquí, en esta misma web, sin intermediarios.",
      },
    ],
  },
  captainedPage: {
    seoTitle: "Alquiler de Barco con Patrón Costa Brava | Desde Blanes",
    seoDescription:
      "Excursión privada en barco con patrón desde Blanes: calas y cuevas hasta Tossa de Mar, parada para nadar. Hasta 6 personas, desde 265€/2h. {rating}★ en Google.",
    heroTitle: "Alquiler de barco con patrón en la Costa Brava",
    heroSubtitle: "Tu excursión privada desde Blanes hasta Tossa de Mar, sin licencia ni experiencia, desde {price} EUR las 2 horas.",
    heroSecondaryCta: "¿Tienes título? Lanchas sin patrón",
    heroImageAlt: "Barco anclado en una cala de aguas turquesa de la Costa Brava, con bañistas cerca",
    heroDescription:
      "Tú solo disfrutas: nuestro patrón profesional os lleva a calas de aguas claras y cuevas marinas entre Blanes y Tossa de Mar, y fondea en el rincón perfecto del día para que os bañéis. Sin licencia, sin experiencia y sin preocuparte de nada.",
    badgeSkipper: "Patrón profesional incluido",
    badgeCapacity: "Hasta 6 personas",
    badgeNoLicense: "Sin licencia ni experiencia",
    whatIsTitle: "Qué es la excursión privada en barco con patrón",
    whatIsIntro:
      "Es un alquiler de barco en el que el patrón va incluido: reservas el barco entero para tu grupo y un profesional se encarga del gobierno, la ruta y el fondeo. Nadie a bordo necesita titulación náutica y el plan se adapta a vosotros, no a un horario de tour compartido.",
    cardSkipperTitle: "El patrón conoce cada cala",
    cardSkipperDesc:
      "Elige el recorrido y el fondeo del día según el viento y el estado del mar, y os cuenta lo que vais viendo por el camino.",
    cardCovesTitle: "Calas y cuevas inaccesibles a pie",
    cardCovesDesc:
      "Rincones de la costa entre Blanes y Tossa de Mar a los que solo se llega por mar, lejos de las playas llenas.",
    cardSwimTitle: "Parada para nadar",
    cardSwimDesc:
      "Fondeo en una cala de aguas claras con tiempo para bañaros. Podéis añadir equipo de snorkel o una tabla de paddle surf como extra.",
    cardComfortTitle: "Barco equipado para el plan",
    cardComfortDesc:
      "Solárium en proa y popa, toldo bimini, ducha de agua dulce, mesa y altavoces bluetooth para vuestra música.",
    synonymsTitle: "Barco con patrón, excursión privada o paseo en barco: es lo mismo",
    synonymsBody:
      "Alquiler de barco con patrón, excursión privada en barco, paseo en barco privado o boat tour privado son nombres distintos del mismo plan: un barco solo para tu grupo con un profesional al timón. Lo contrario es el alquiler sin patrón, en el que pilotas tú.",
    routeTitle: "La ruta: de Blanes a Tossa de Mar por las calas",
    routeIntro:
      "No hay un recorrido cerrado: el patrón decide la ruta y el fondeo según el mar del día. Este es el itinerario habitual cuando el tiempo acompaña.",
    routeStops: [
      "Puerto de Blanes: embarque y salida con vuestro patrón. Hay parking junto al barco como extra.",
      "Cala Sant Francesc y Santa Cristina: las primeras calas de aguas claras, a pocos minutos del puerto.",
      "Lloret de Mar y Fenals: playas y acantilados vistos desde el mar, zona habitual de fondeo y baño.",
      "Tossa de Mar y sus cuevas marinas: el tramo más salvaje, con la muralla medieval vista desde el agua (30-45 min de navegación desde Blanes).",
    ],
    routeNote:
      "Si hay una cala que os hace ilusión, decídselo al patrón al embarcar: si el mar lo permite, se incluye en la ruta.",
    includedTitle: "Qué incluye el precio",
    includedItems: [
      "Patrón profesional",
      "Amarre en el puerto de Blanes",
      "Limpieza del barco",
      "Seguro de responsabilidad civil con cobertura de accidentes para los ocupantes",
      "IVA",
    ],
    notIncludedTitle: "Qué no incluye",
    notIncludedItems: [
      "Combustible: se abona al final según el consumo real de la salida",
      "Extras opcionales: nevera, equipo de snorkel, paddle surf o parking junto al barco",
    ],
    fuelNote:
      "El combustible no está incluido en el precio. Al volver a puerto se repone lo consumido y se paga según el consumo real de vuestra salida.",
    boatTitle: "El barco: Pacific Craft 625 Open",
    boatIntro:
      "La excursión se hace a bordo de nuestra lancha más grande, una Pacific Craft 625 Open con motor Yamaha de 115 cv: estable, rápida y pensada para pasar el día al sol entre calas.",
    boatCta: "Ver la ficha de la excursión privada",
    specCapacityLabel: "Plazas",
    specEngineLabel: "Motor",
    specLengthLabel: "Eslora",
    specDepositLabel: "Fianza",
    pricingTitle: "Precios de la excursión privada con patrón",
    pricingIntro:
      "El precio es por barco, no por persona: entre 6 sale desde 40€ por cabeza las 2 horas. Temporada de abril a octubre, salidas entre las 9:00 y las 20:00.",
    pricingColDuration: "Duración",
    pricingDurations: ["2 horas", "3 horas", "4 horas"],
    seasonLow: "Abril-junio y septiembre",
    seasonMid: "Julio",
    seasonHigh: "Agosto",
    pricingNote:
      "Fianza de 200€ que se devuelve al terminar la salida. El combustible se paga aparte según consumo.",
    forWhomTitle: "Para quién es esta excursión",
    forWhomItems: [
      {
        title: "Celebraciones y aniversarios",
        text: "Un cumpleaños, una pedida o un aniversario con el barco entero para vosotros. Dinos qué celebráis al reservar y añade la nevera como extra para llevar lo que os apetezca fresco.",
      },
      {
        title: "Familias con niños",
        text: "El patrón se ocupa del barco y tú de los tuyos. Chalecos y equipo de seguridad a bordo, y baño en calas tranquilas y poco profundas.",
      },
      {
        title: "Grupos de amigos",
        text: "Hasta 6 personas con música por bluetooth, solárium doble y paradas para saltar al agua. El plan de día perfecto sin que nadie tenga que quedarse sobrio al timón.",
      },
      {
        title: "Parejas",
        text: "Dos horas al atardecer fondeados frente a la costa, sin más gente a bordo. La versión privada de un paseo en barco por la Costa Brava.",
      },
    ],
    howToTitle: "Cómo reservar tu excursión con patrón",
    howToIntro: "De la solicitud al baño en la primera cala en cinco pasos.",
    howToSteps: [
      {
        title: "Elige día y duración",
        text: "Salidas de 2, 3 o 4 horas, de abril a octubre, entre las 9:00 y las 20:00. Si dudáis, las 3 horas dan para llegar tranquilos a la zona de Tossa con baño incluido.",
      },
      {
        title: "Envía tu solicitud",
        text: "Reserva desde la web o por WhatsApp. Te confirmamos disponibilidad y punto de encuentro, y el pago se hace en persona el día de la salida.",
      },
      {
        title: "Llega al puerto de Blanes",
        text: "Presentaos unos 15 minutos antes con el DNI o pasaporte. La fianza de 200€ se deposita en el puerto y se devuelve al terminar.",
      },
      {
        title: "Navega, fondea y báñate",
        text: "El patrón adapta la ruta al mar del día: calas, cuevas y una parada fondeados para nadar donde el agua esté mejor.",
      },
      {
        title: "Vuelta a puerto",
        text: "De regreso se abona el combustible según el consumo real y se os devuelve la fianza. Solo queda elegir la fecha de la próxima.",
      },
    ],
    vsTitle: "¿Con patrón o pilotando tú?",
    vsIntro:
      "Las dos opciones existen en nuestra flota. La diferencia es quién lleva el barco: en la excursión privada lo lleva nuestro patrón y nadie necesita titulación; al alquilar sin patrón, el patrón eres tú.",
    vsCaptainedTitle: "Con patrón: esta excursión",
    vsCaptainedText:
      "Para quien quiere desconectar del todo, celebra algo o no tiene titulación y quiere llegar hasta las cuevas de Tossa sin límites de potencia.",
    vsSelfDriveTitle: "Sin patrón: pilotas tú",
    vsSelfDriveText:
      "Con la Licencia de Navegación (se saca en 1 día, sin examen) o un título superior puedes alquilar nuestras lanchas de 80-115 cv y marcar tu propia ruta.",
    vsLinkLicensed: "Lanchas sin patrón (con titulación)",
    vsLinkFree: "Qué es el titulín",
    faq: [
      {
        q: "¿Necesito licencia o experiencia para esta excursión?",
        a: "No. El patrón profesional va incluido y se encarga del gobierno del barco, la ruta y el fondeo. Vosotros solo tenéis que subir a bordo y disfrutar.",
      },
      {
        q: "¿Cuántas personas pueden subir?",
        a: "Hasta 6 personas, y el patrón no ocupa ninguna de vuestras plazas. El límite es firme: la póliza del seguro declara los ocupantes del barco y no podemos embarcar a nadie de más.",
      },
      {
        q: "¿Qué incluye el precio?",
        a: "Patrón profesional, amarre, limpieza, IVA y seguro de responsabilidad civil con cobertura de accidentes para los ocupantes. El combustible no está incluido: se abona al final según el consumo real de la salida.",
      },
      {
        q: "¿Cuánto cuesta la excursión privada en barco?",
        a: "Desde 265€ las 2 horas de abril a junio y en septiembre, 285€ en julio y 310€ en agosto. También hay salidas de 3 horas (desde 350€) y 4 horas (desde 420€). El precio es por barco, para hasta 6 personas.",
      },
      {
        q: "¿Qué ruta hacemos y quién la decide?",
        a: "La ruta habitual recorre las calas entre Blanes y Tossa de Mar: Cala Sant Francesc, Santa Cristina, Fenals, Lloret y las cuevas de la zona de Tossa. El patrón elige el recorrido y el fondeo según el viento y el estado del mar, y puede incluir la cala que le pidáis si las condiciones lo permiten.",
      },
      {
        q: "¿Podemos bañarnos y hacer snorkel?",
        a: "Sí. La excursión incluye parada fondeados en una cala para nadar. Si queréis snorkel o paddle surf, se añaden como extra al reservar.",
      },
      {
        q: "¿Qué pasa si hace mal tiempo?",
        a: "Si suspendemos nosotros la salida por mal tiempo, eliges entre una nueva fecha sin coste, un bono por el importe abonado con validez de 12 meses o la devolución íntegra en dinero. Con la Garantía de mal tiempo decides tú: si la víspera AEMET prevé aviso costero o viento de 15 nudos o más para tu franja, cancelas y te devolvemos todo lo pagado por el alquiler, excluido el precio de la garantía.",
      },
      {
        q: "¿En qué se diferencia de alquilar un barco sin patrón?",
        a: "Al alquilar sin patrón pilotas tú, y para eso necesitas al menos la Licencia de Navegación. En la excursión privada el barco lo lleva nuestro patrón: nadie del grupo necesita licencia y todos vais de pasajeros. Es la opción para desconectar del todo o para grupos sin titulación.",
      },
    ],
    linksTitle: "Sigue explorando",
    linksBlanes: "Alquiler de barcos en Blanes",
    linksTossa: "Alquiler de barcos en Tossa de Mar",
    linksPricing: "Todos los precios de la flota",
    linksGarantias: "Garantía de mal tiempo y fianza reducida",
    linksBlogTossa: "La ruta Blanes-Tossa en barco, paso a paso",
    crossLinkLabel: "Excursión privada en barco con patrón",
    ctaTitle: "Reserva tu excursión privada con patrón",
    ctaDescription:
      "Cuéntanos qué día queréis salir y cuántos sois. Te confirmamos disponibilidad enseguida y el pago se hace en persona, sin cobros online.",
    ctaButton: "Reservar por WhatsApp",
  },
  shopPage: {
    gate: {
      title: "Tienda en acceso anticipado",
      subtitle: "Estamos preparando el lanzamiento. Introduce la contraseña para echar un vistazo.",
      placeholder: "Contraseña",
      button: "Entrar",
      error: "Contraseña incorrecta",
    },
    seoTitle: "Tienda: camisetas y tote bags Costa Brava Culture | Costa Brava Rent a Boat",
    seoDescription:
      "Camisetas y tote bags de la colección Costa Brava Culture, diseñadas junto a Laura Cabanas (Lloret de Mar). Edición limitada, pago seguro y recogida gratis en el puerto de Blanes o envío a la España peninsular.",
    navLabel: "Tienda",
    hero: {
      collabBadge: "Colaboración con Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Una colección cápsula diseñada junto a Laura Cabanas, diseñadora de Lloret de Mar: camiseta oversize en dos colores y tote bag, con la ilustración de nuestro barco navegando la costa.",
      limitedNote: "Edición limitada: cuando se acaba, se acaba.",
      credit: "Ilustración de Laura Cabanas. Fotografiado en el puerto de Blanes.",
      meta: "3 piezas",
      cta: "Ver las piezas",
    },
    products: {
      tee: {
        name: "Camiseta Costa Brava Culture",
        description:
          "Camiseta oversize de algodón con los logos de Costa Brava Rent a Boat y Laura Cabanas en el pecho y la ilustración grande en la espalda.",
      },
      tote: {
        name: "Tote bag Costa Brava Culture",
        description:
          "Bolsa de tela azul royal con la ilustración Costa Brava Culture en blanco. Para la playa, la compra o el día de barco.",
      },
    },
    colors: {
      butter: "Amarillo mantequilla",
      navy: "Azul marino",
      royal: "Azul royal",
    },
    colorLabel: "Color",
    sizeLabel: "Talla",
    viewBack: "Ver espalda",
    viewFront: "Ver delante",
    viewEditorial: "En la calle",
    addToCart: "Añadir al carrito",
    outOfStock: "Agotado",
    lowStock: "Últimas unidades",
    unitsLeft: "Quedan {n}",
    alsoIn: "También en {color}",
    selectSizeFirst: "Elige tu talla para continuar",
    fitNote: "Corte oversize unisex. Si la quieres más ajustada, pide una talla menos.",
    trust: {
      pickup: "Recogida gratis en el puerto de Blanes",
      shipping: "Envío a la España peninsular en 3 a 7 días",
      payment: "Pago seguro con tarjeta, Apple Pay o Google Pay",
    },
    pack: {
      title: "Llévate las dos",
      text:
        "Camiseta y tote bag en el mismo pedido: te descontamos el pack en el pago y el envío a domicilio te sale gratis.",
      saving: "Ahorras",
      instead: "en vez de",
      cta: "Elegir camiseta",
    },
    boatCta: {
      title: "El barco no cabe en la bolsa",
      text:
        "La ilustración sale de uno de nuestros barcos del puerto de Blanes, donde alquilamos lanchas por horas y salimos con patrón.",
      cta: "Ver barcos y precios",
    },
    cart: {
      title: "Tu carrito",
      empty: "Tu carrito está vacío. Añade una camiseta o un tote bag para empezar.",
      quantity: "Cantidad",
      remove: "Quitar",
      subtotal: "Subtotal",
      added: "Añadido al carrito",
      discount: "Pack camiseta + tote",
      freeShippingReached: "Envío a domicilio gratis incluido",
      toFreeShipping: "Te faltan {importe} para el envío gratis",
      shippingNote: "Recogida gratis (puerto de Blanes o tienda de Laura Cabanas en Lloret) o envío a la España peninsular (4,95 EUR). Lo eliges en el pago.",
      checkout: "Tramitar pedido",
      checkoutLoading: "Preparando el pago...",
      securePayment: "Pago seguro con tarjeta, Apple Pay o Google Pay",
      itemUnavailable: "Algunos artículos de tu carrito se han agotado y se han marcado. Quítalos para continuar.",
      genericError: "No se ha podido iniciar el pago. Inténtalo de nuevo en unos segundos.",
      legalNote: "Al pagar aceptas las {enlace}.",
      legalNoteLink: "condiciones de venta de la tienda",
    },
    delivery: {
      title: "Entrega",
      pickupTitle: "Recogida en el puerto de Blanes",
      pickupText:
        "Gratis. Te escribimos para coordinar la recogida; si tienes una salida en barco reservada, te lo damos ese mismo día en el puerto.",
      pickupLauraTitle: "Recogida en Laura Cabanas (Lloret de Mar)",
      pickupLauraText:
        "Gratis. Recoge tu pedido en la tienda de Laura Cabanas (Carrer del Carme 5, Lloret de Mar). Te escribimos para confirmar el horario.",
      shippingTitle: "Envío a domicilio",
      shippingText: "Envío a la España peninsular por 4,95 EUR. Lo recibes en 3 a 7 días laborables.",
    },
    designer: {
      title: "Sobre Laura Cabanas",
      text:
        "Laura Cabanas es diseñadora de moda de Lloret de Mar. Esta cápsula nace de un verano compartido en la Costa Brava: su trazo y nuestros barcos, en piezas pensadas para llevar el Mediterráneo puesto.",
      cta: "Visitar lauracabanas.com",
    },
    success: {
      title: "Pedido confirmado",
      text: "Gracias por tu compra. Te hemos enviado el justificante de pago por email y te escribimos para coordinar la entrega.",
      pending: "Confirmando tu pago...",
      cta: "Seguir comprando",
      orderLabel: "Pedido",
      total: "Total pagado",
      discount: "Descuento pack",
    },
    cancelled: {
      title: "Pago cancelado",
      text: "No se ha realizado ningún cargo. Tu carrito sigue guardado por si quieres terminar el pedido.",
    },
    faqTitle: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Cómo funciona la recogida en el puerto de Blanes?",
        a: "Al pagar, elige la opción de recogida (gratis). Te escribiremos para coordinar el momento; si tienes una reserva de barco, te entregamos el pedido el día de tu salida en el mismo puerto.",
      },
      {
        q: "¿Hacéis envíos fuera de España?",
        a: "De momento solo enviamos a la España peninsular (4,95 EUR, entrega en 3 a 7 días laborables). Si estás de vacaciones en la zona, la recogida en el puerto de Blanes es gratuita.",
      },
      {
        q: "¿Cómo es el corte de la camiseta?",
        a: "Es un corte oversize unisex. Si la prefieres más ajustada, te recomendamos pedir una talla menos de la habitual.",
      },
      {
        q: "¿Quién está detrás del diseño?",
        a: "La colección Costa Brava Culture está diseñada junto a Laura Cabanas, diseñadora de moda de Lloret de Mar, en colaboración con Costa Brava Rent a Boat (Blanes).",
      },
    ],
  },
  activitiesSection: {
    title: "Más allá del barco: moto de agua y eFoil",
    subtitle: "Ponte a los mandos de una moto de agua en Blanes o vuela sobre el agua con el eFoil. Sin licencia y sin experiencia previa: te lo explicamos todo antes de salir.",
    subtitleShort: "Moto de agua o eFoil en Blanes.\nSin licencia ni experiencia previa:\nte explicamos todo antes de salir.",
  },
  titulinSection: {
    title: "Qué es el titulín y qué lanchas puedes llevar",
    subtitle: "Título náutico de iniciación: 6 horas de curso en una escuela autorizada, sin examen y para toda la vida. Con él pilotas nuestras tres lanchas con licencia.",
    ctaPrimary: "¿Qué es el titulín?",
    captainedLine: "¿Prefieres no llevar el timón?",
    captainedCta: "Sal con patrón profesional",
  },
  businessLinesSection: {
    title: "Elige cómo quieres navegar",
    subtitle:
      "Por horas, con cuota mensual de socio o aprendiendo para sacarte el título.",
    tiles: [
      {
        name: "Alquiler de barcos",
        status: "Con titulación o patrón\nPor horas desde el puerto de Blanes",
        statusShort: "Con titulación o patrón\nPor horas desde Blanes",
        cta: "Ver la flota",
        imageAlt: "Barco de alquiler fondeado en una cala de la Costa Brava",
      },
      {
        name: "Boat Club",
        status: "Barco compartido desde 220 € al mes\n¡Lista de espera abierta!",
        statusShort: "Barco compartido desde 220 €/mes\n¡Lista de espera abierta!",
        cta: "Ver el Boat Club",
        imageAlt: "Puesto de mando de un barco en el puerto de Blanes",
      },
      {
        name: "Escuela náutica",
        status: "Próximamente en el puerto de Blanes\nTodavía no hay matrícula ni plazas abiertas",
        statusShort: "Próximamente en Blanes\nAún sin matrícula ni plazas",
        cta: "Ver la escuela",
        imageAlt: "Manos al timón de un barco navegando",
      },
    ],
  },
  extrasSection: {
    title: "Extras para tu día en el mar",
    subtitle: "Añádelos a cualquier barco de la flota, al reservar o en el puerto. El mismo precio en todos los barcos.",
    packsTitle: "Packs con descuento",
    packSaving: "En vez de {price} por separado",
  },
};
