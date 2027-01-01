import type { Translations } from "../lib/translations";

export const ru: Translations = {
  account: {
    signIn: "Войти",
    close: "Закрыть",
    loginTitle: "Вход",
    registerTitle: "Создайте аккаунт",
    registerIntro: "История ваших аренд, скидка 5 % после каждой прогулки и доступ к морской школе и Boat Club в одном месте.",
    email: "Электронная почта",
    password: "Пароль",
    passwordHint: "Не менее 8 символов",
    showPassword: "Показать пароль",
    hidePassword: "Скрыть пароль",
    firstName: "Имя",
    lastName: "Фамилия",
    phonePrefix: "Код страны",
    phone: "Телефон",
    howHeard: "Как вы о нас узнали?",
    howHeardOptions: {
      social: "Социальные сети",
      ai: "ИИ-ассистент (ChatGPT, Gemini...)",
      friend: "Друзья или родственники",
      search: "Поисковая система (Google, Bing...)",
      ad: "Онлайн-реклама",
      press: "Статья в прессе",
      other: "Другое",
    },
    marketingOptIn: "Я хочу получать предложения и новости Costa Brava Rent a Boat по электронной почте. Это необязательно.",
    acceptPrefix: "Я принимаю ",
    termsLabel: "общие условия",
    acceptMid: " и ознакомился с ",
    privacyLabel: "политикой конфиденциальности",
    acceptSuffix: ".",
    submitRegister: "Создать аккаунт",
    submitLogin: "Войти",
    working: "Минутку...",
    haveAccount: "Уже есть аккаунт?",
    noAccount: "Ещё нет аккаунта?",
    goLogin: "Войдите",
    goRegister: "Создайте",
    sendLink: "Получить ссылку для входа по почте",
    linkSent: "Если аккаунт с этой почтой существует, мы отправили вам ссылку для входа.",
    registeredTitle: "Аккаунт создан",
    registeredBody: "Мы отправили вам ссылку для подтверждения почты. Пока вы её не откроете, мы не можем показать ваши аренды и скидку.",
    errInvalid: "Неверная почта или пароль.",
    errExists: "Аккаунт с этой почтой уже существует. Войдите.",
    errGeneric: "Не удалось выполнить действие. Попробуйте ещё раз.",
    errRate: "Слишком много попыток. Повторите через несколько минут.",
    greeting: "Здравствуйте, {name}",
    logout: "Выйти",
    tabs: {
      rentals: "Аренда",
      school: "Морская школа",
      club: "Boat Club",
    },
    signedOutTitle: "Войдите, чтобы увидеть аккаунт",
    signedOutBody: "Войдите или создайте аккаунт, чтобы увидеть аренды, скидку и разделы.",
    verify: {
      title: "Подтвердите почту",
      body: "Мы отправили ссылку на {email}. Пока вы её не откроете, мы не можем показать ваши аренды и скидку.",
      resend: "Отправить ссылку ещё раз",
      sent: "Ссылка отправлена. Проверьте входящие.",
      verifying: "Подтверждаем вашу почту...",
      failed: "Срок действия ссылки истёк или она уже использована. Запросите новую.",
    },
    rentals: {
      balanceTitle: "Ваша доступная скидка",
      balanceRule: "Вы получаете 5 % после каждой завершённой аренды. Скидка не сгорает, можно использовать весь накопленный объём или только его часть, максимум накопления: 25 %.",
      balanceEmpty: "Скидки пока нет: 5 % добавляется после каждой завершённой аренды.",
      redeemTitle: "Использовать скидку",
      redeemAmount: "Какой процент использовать",
      redeemCta: "Создать код на {percent} %",
      redeemHelp: "Вы получите личный одноразовый код. Назовите его при следующем запросе на бронирование.",
      codesTitle: "Ваши коды",
      codeAvailable: "Доступен",
      codeUsed: "Использован",
      copy: "Копировать",
      copied: "Скопировано",
      historyTitle: "История аренд",
      status: {
        completed: "Завершена",
        upcoming: "Предстоит",
        pending: "Ожидает подтверждения",
        cancelled: "Отменена",
      },
      hours: "{n} ч",
      emptyTitle: "Аренд пока нет",
      emptyBody: "Ваша первая прогулка появится здесь, и с неё начнётся накопление скидки.",
      emptyCta: "Забронировать лодку",
      loadError: "Не удалось загрузить историю. Повторите через несколько минут.",
    },
    sister: {
      schoolTitle: "Морская школа",
      schoolBody: "Ваше удостоверение, счета, документы личного дела и код для приглашения друзей.",
      schoolCta: "Открыть мой раздел школы",
      schoolNone: "К этой почте пока не привязан ни один курс. Если вы записались с другой почтой, войдите с ней.",
      schoolMore: "Узнать о курсе",
      clubTitle: "Boat Club",
      clubBody: "Ваш тариф, бронирование выходов, акт выхода и взносы.",
      clubCta: "Открыть мой раздел клуба",
      clubNone: "К этой почте пока не привязано членство в клубе.",
      clubMore: "Узнать о Boat Club",
      opening: "Открываем...",
      unavailable: "Этот раздел пока недоступен отсюда. Повторите позже.",
      error: "Не удалось открыть раздел. Повторите попытку.",
    },
  },
  nav: {
    school: "Морская школа",
    home: "Главная",
    licensedBoats: "Лодки с правами",
    captained: "С капитаном",
    boats: "Лодки",
    allFleet: "Весь флот",
    more: "Ещё",
    fleet: "Флот",
    booking: "Бронирование",
    contact: "Контакты",
    faq: "Часто задаваемые вопросы",
    giftCards: "Подарочные карты",
    viewComponents: "Просмотр компонентов",
    jetski: "Гидроциклы",
    scooters: "Скутеры",
    activities: "Развлечения",
    tienda: "Магазин",
    bookNow: "Проверить наличие",
    myAccount: "Мой Аккаунт",
    skipToContent: "Перейти к содержимому",
    changeLanguage: "Сменить язык",
  },
  photoLightbox: {
    title: "Просмотр изображений",
    close: "Закрыть просмотр",
    previous: "Предыдущее фото",
    next: "Следующее фото",
    altFallback: "Фото морской прогулки на Коста-Брава от {name}",
  },
  hero: {
    title: "Аренда лодок, Boat Club\nи морская школа в Бланесе, Коста-Брава",
    /** Phone-only H1 (under sm): the full `title` stays in the DOM as screen-reader text. */
    titleShort: "Аренда, Boat Club\nи Морская школа",
    subtitle:
      "Арендуйте катер в порту Бланес и управляйте им сами: до 115 л.с., 7 мест и свободный курс до Тосса-де-Мар. Достаточно базовой Licencia de Navegación или эквивалентного иностранного удостоверения, которое мы проверяем онлайн до бронирования. Ещё нет прав? Вы выходите в море с профессиональным капитаном.",
    subtitleLine1:
      "Арендуйте лодку, вступайте в наш Boat Club или получите права на управление судном.",
    subtitleShort: "Арендуйте лодку, вступайте в Boat Club\nили получите права на судно.",
    subtitleLine2:
      "Ещё нет прав? Выходите с капитаном, а с titulín управляете сами.",
    subtitleMobile:
      "\u041A\u0430\u0442\u0435\u0440\u0430 \u0441 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0435\u0439 \u0438\u0437 \u0411\u043B\u0430\u043D\u0435\u0441\u0430. \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u0434\u043E \u0422\u043E\u0441\u0441\u0430-\u0434\u0435-\u041C\u0430\u0440.",
    specsLine:
      "\u0414\u043E 115 \u043B.\u0441. \u00B7 7 \u043C\u0435\u0441\u0442 \u00B7 \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u0434\u043E \u0422\u043E\u0441\u0441\u0430-\u0434\u0435-\u041C\u0430\u0440 \u0438 \u0434\u0430\u043B\u044C\u0448\u0435",
    licenseNote:
      "\u0414\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0439 Licencia de Navegaci\u00F3n. \u0418\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0435 \u0443\u0434\u043E\u0441\u0442\u043E\u0432\u0435\u0440\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043E\u043D\u043B\u0430\u0439\u043D \u0434\u043E \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F.",
    bookNow: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435",
    findYourBoat: "\u0417\u0430\u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",
    /** Phone-only short labels so the two hero buttons fit on one line. */
    findYourBoatShort: "Забронировать",
    ctaTitulinShort: "Получить права",
    ctaTitulin: "Хотите получить права на управление судном?",
    licenseFreeUntil:
      "\u0415\u0449\u0451 \u043D\u0435\u0442 \u043F\u0440\u0430\u0432? \u0414\u043E 30 \u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F \u043C\u043E\u0436\u043D\u043E \u0430\u0440\u0435\u043D\u0434\u043E\u0432\u0430\u0442\u044C \u0431\u0435\u0437 \u043D\u0438\u0445.",
    licenseFreeUntilCta: "\u041B\u043E\u0434\u043A\u0438 \u0431\u0435\u0437 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438",
    imageAlt:
      "\u0410\u0440\u0435\u043D\u0434\u043D\u044B\u0439 \u043A\u0430\u0442\u0435\u0440 \u0432 \u0431\u0438\u0440\u044E\u0437\u043E\u0432\u043E\u0439 \u0432\u043E\u0434\u0435 \u0443 \u0431\u0443\u0445\u0442 \u0411\u043B\u0430\u043D\u0435\u0441\u0430, \u041A\u043E\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0430",
    viewFleet: "\u0412\u0441\u0435 \u043B\u043E\u0434\u043A\u0438",
    trustText: "\u0411\u0435\u0437 \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432 \u2022 \u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0435 \u0446\u0435\u043D\u044B",
    whatsappContact: "WhatsApp +34 611 500 372",
    location: "\u041C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435",
    googleRating: "4.8/5 \u0432 Google",
    reviewsLabel: "\u043E\u0442\u0437\u044B\u0432\u043E\u0432",
    clients: "+5000 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432",
    insured: "\u0417\u0430\u0441\u0442\u0440\u0430\u0445\u043E\u0432\u0430\u043D\u043E",
    experience: "+5 \u043B\u0435\u0442 \u043E\u043F\u044B\u0442\u0430",
    instantConfirmation: "\u041C\u0433\u043D\u043E\u0432\u0435\u043D\u043D\u043E\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435",
    marqueeText:
      "Аренда судов в Бланесе | С лицензией | Titulín | С капитаном",
    askWhatsApp: "\u0421\u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u043D\u0430\u0441 \u0432 WhatsApp",
    testimonialQuote: "\u041D\u0435\u0432\u0435\u0440\u043E\u044F\u0442\u043D\u044B\u0439 \u043E\u043F\u044B\u0442, \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u0435\u0440\u043D\u0451\u043C\u0441\u044F",
    testimonialQuoteShort: "\u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u0435\u0440\u043D\u0451\u043C\u0441\u044F",
    summaryTitle: "Costa Brava Rent a Boat: коротко",
    summaryShort: "Моторные лодки с лицензией или со шкипером из порта Бланес, а также гидроциклы, eFoil и Boat Club. Обслуживание на 8 языках.",
    summaryGeoPostEra: "Costa Brava Rent a Boat ведёт из порта Бланеса три направления: аренду катеров мощностью от 80 до 115 л. с. для владельцев прав и частную прогулку с капитаном, а также гидроциклы и eFoil; Boat Club, общую лодку с ежемесячным взносом от 220 € и открытым листом ожидания; и морскую школу, которая откроется в порту и пока не принимает запись. С 1 октября 2026 года RD 1188/2025 требует морские права для аренды: достаточно Licencia de Navegación, однодневного курса без экзамена, или равноценных иностранных прав, которые мы проверяем онлайн. Обслуживание на 8 языках. Сезон с апреля по октябрь.",
    summaryGeo:
      "Costa Brava Rent a Boat \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043A\u0440\u0443\u043F\u043D\u0435\u0439\u0448\u0438\u043C \u0444\u043B\u043E\u0442\u043E\u043C \u0430\u0440\u0435\u043D\u0434\u044B \u0432 \u043F\u043E\u0440\u0442\u0443 \u0411\u043B\u0430\u043D\u0435\u0441: 9 \u043B\u043E\u0434\u043E\u043A, \u0438\u0437 \u043D\u0438\u0445 3 \u043A\u0430\u0442\u0435\u0440\u0430 \u043E\u0442 80 \u0434\u043E 115 \u043B.\u0441. \u0434\u043B\u044F \u0448\u043A\u0438\u043F\u0435\u0440\u043E\u0432 \u0441 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0435\u0439, 5 \u043B\u043E\u0434\u043E\u043A \u0431\u0435\u0437 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438 (\u0430\u0440\u0435\u043D\u0434\u0430 \u0434\u043E 30 \u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F 2026 \u0433\u043E\u0434\u0430, \u043A\u043E\u0433\u0434\u0430 RD 1188/2025 \u043D\u0430\u0447\u043D\u0451\u0442 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0430 \u043E\u0442 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0430\u0440\u0435\u043D\u0434\u0430\u0442\u043E\u0440\u0430) \u0438 1 \u0447\u0430\u0441\u0442\u043D\u0430\u044F \u044D\u043A\u0441\u043A\u0443\u0440\u0441\u0438\u044F \u0441 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u043E\u043C. \u0414\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E Licencia de Navegaci\u00F3n, \u043E\u0434\u043D\u043E\u0434\u043D\u0435\u0432\u043D\u043E\u0433\u043E titul\u00EDn \u0431\u0435\u0437 \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0430 \u0438\u043B\u0438 \u044D\u043A\u0432\u0438\u0432\u0430\u043B\u0435\u043D\u0442\u043D\u043E\u0433\u043E \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0443\u0434\u043E\u0441\u0442\u043E\u0432\u0435\u0440\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043C\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043E\u043D\u043B\u0430\u0439\u043D. \u041E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u043D\u0430 8 \u044F\u0437\u044B\u043A\u0430\u0445. \u0421\u0435\u0437\u043E\u043D \u0441 \u0430\u043F\u0440\u0435\u043B\u044F \u043F\u043E \u043E\u043A\u0442\u044F\u0431\u0440\u044C. 4.8\u2605 \u0432 Google \u0441 \u0431\u043E\u043B\u0435\u0435 \u0447\u0435\u043C 300 \u043E\u0442\u0437\u044B\u0432\u0430\u043C\u0438.",
  },

  // Facts of the JS-less home body (server/seoInjector.ts, home branch).
  homeSsr: {
    hours: "Открыто ежедневно с 09:00 до 20:00, с апреля по октябрь.",
    coves: "Бухты рядом с портом: Са-Паломера, Са-Форканера, Сант-Франсеск, С'Агулья, Треумаль, Санта-Кристина, Са-Боаделья и Фенальс.",
  },

  lifetimeStats: {
    title: "Сколько мы уже в море",
    subtitle: "Каждая цифра взята из нашего собственного журнала аренды с первого дня работы.",
    seasons: "Сезонов в море",
    seasonsLabel: "С {year} года",
    rentals: "Аренды",
    rentalsLabel: "Завершённые выходы",
    customers: "Клиенты",
    customersLabel: "Уже ходили с нами",
  },

  fleet: {
    title: "Выберите своё морское приключение",
    subtitle:
      "В зависимости от размера группы и желаемого опыта.",
    helpText: "Не знаете, какую выбрать? Поможем за 5 минут",
    callButton: "Звоните +34 611 500 372",
    whatsappHelpPrefill:
      "Здравствуйте! Мне нужна помощь в выборе лучшей лодки для аренды в Бланесе. Не могли бы вы проконсультировать меня по ценам и доступности?",
  },
  boats: {
    viewDetails: "Подробности",
    book: "Узнать цену",
    notAvailable: "Недоступно",
    from: "от",
    upTo: "До",
    people: "чел.",
    hours: "1-8 часов",
    hoursWithLicense: "2-8h",
    hoursTooltip: "Выберите между 2ч, 4ч или 8ч для аренды нашей {boatName}",
    withLicense: "С лицензией",
    navigationLicenseName: "Лицензия на навигацию (LN)",
    withoutLicense: "Лицензия не нужна",
    available: "Доступно",
    occupied: "Занято",
    more: "еще",
    mostPopular: "Самый популярный",
    perPerson: "человек",
    popularDuration: "Самое популярное: 4ч",
    seasonPriceLow: "Цена низкого сезона",
    seasonPriceMid: "Цена среднего сезона",
    weeklyBookings: "{count} бронирований на этой неделе",
    bestForBudget: "Лучшая цена",
    bestForSundeck: "Лучшая палуба",
    bestForFamilies: "Для семей",
    bestForPremium: "Премиум без лицензии",
    bestForPremiumPostEra: "Премиум до 15 л.с.",
    imageAltNoLicensePostEra:
      "Аренда лодки {name} с капитаном в Бланесе, Коста-Брава: {capacity} человек, от {price}€",
    imageAltNoLicense:
      "Аренда лодки {name} без лицензии в Бланес, Коста Брава, {capacity} человек, от {price}€",
    imageAltWithLicense:
      "Аренда лодки {name} с лицензией в Бланес, Коста Брава, {capacity} человек, от {price}€",
  },
  features: {
    title: "Почему Выбрать Costa Brava Rent a Boat",
    subtitle: "Все, что вам нужно для идеального морского отдыха",
    withoutLicense: {
      title: "Что такое Titulín",
      description: "Базовое судоводительское удостоверение: без экзамена и без срока действия. Выдают аккредитованные морские школы.",
    },
    withLicense: {
      title: "\u041A\u0430\u0442\u0435\u0440\u0430 \u0434\u043B\u044F \u0448\u043A\u0438\u043F\u0435\u0440\u043E\u0432 \u0441 \u043F\u0440\u0430\u0432\u0430\u043C\u0438",
      description: "\u0411\u043E\u043B\u044C\u0448\u0435 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438, \u0431\u043E\u043B\u044C\u0448\u0435 \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u043E\u0441\u0442\u0438. \u0418\u0441\u0441\u043B\u0435\u0434\u0443\u0439\u0442\u0435 \u0432\u0441\u044E \u041A\u043E\u0441\u0442\u0430-\u0411\u0440\u0430\u0432\u0443 \u0431\u0435\u0437 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0439.",
    },
    includes: {
      title: "\u041D\u0438\u043A\u0430\u043A\u0438\u0445 \u0446\u0435\u043D\u043E\u0432\u044B\u0445 \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432",
      description: "\u0426\u0435\u043D\u0430, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0432\u044B \u0432\u0438\u0434\u0438\u0442\u0435: \u044D\u0442\u043E \u0442\u043E, \u0447\u0442\u043E \u0432\u044B \u043F\u043B\u0430\u0442\u0438\u0442\u0435. \u0411\u0435\u0437 \u0441\u043A\u0440\u044B\u0442\u044B\u0445 \u043F\u043B\u0430\u0442\u0435\u0436\u0435\u0439 \u0432 \u043F\u043E\u0440\u0442\u0443.",
    },
    security: {
      title: "Максимальная Безопасность",
      description: "Лодки проверяются каждое утро с сертифицированным оборудованием безопасности.",
    },
    capacity: {
      title: "До 7 Человек",
      description: "Лодки для пар, семей или компаний друзей. Выберите подходящую.",
    },
    flexibleHours: {
      title: "Вы Решаете Сколько Времени",
      description: "От 1 часа для пробы до полного дня на 8 часов исследования бухт.",
    },
    location: {
      title: "10 Мин до Лучших Бухт",
      description: "Прямой выход из порта Бланес, ворота Коста-Бравы.",
    },
    personalAttention: {
      title: "Мы Рядом",
      description: "Помощь до, во время и после. Всегда на связи через WhatsApp.",
    },
    whyUs: "Почему Costa Brava Rent a Boat Blanes?",
    whyUsSub: "Понятные цены, никаких сюрпризов и лучшие советы для вашего дня на море.",
    extrasTitle: "Доступные Дополнения",
    extrasSub: "Дополните свои впечатления нашими опциональными услугами.",
    extras: {
      snorkel: {
        name: "Снорклинг",
        description: "Полное снаряжение для снорклинга для исследования морской жизни",
      },
      paddle: {
        name: "Сап-Борд",
        description: "Доска для сап-серфинга для исследования бухт и побережий",
      },
      cooler: {
        name: "Холодильник с Напитками",
        description: "Холодильник со льдом и освежающими напитками для вашего дня на море",
      },
      privateTour: {
        name: "Частная Экскурсия",
        description: "Частный тур с капитаном в комплекте для эксклюзивного опыта",
        price: "От 265€",
      },
      parking: {
        name: "Парковка",
        description: "Парковочное место рядом с портом для удобства",
        price: "10€/день",
      },
    },
    exploreMore: "Откройте наши услуги",
    exploreLinks: {
      licenseFree: "Лодки без лицензии",
      licenseFreePostEra: "Лодки без прав: что меняется в октябре 2026",
      licensed: "Лодки с лицензией",
      navigationLicense: "Licencia de Navegaci\u00F3n (titul\u00EDn)",
      pricing: "Цены и тарифы",
      costaBrava: "Аренда лодок Коста-Брава",
      blog: "Блог о навигации",
    },
  },
  neverSailed: {
    title: "Первый раз на лодке?",
    subtitle: "За 3 шага вы будете плавать по самым красивым бухтам Коста-Бравы",
    step1Title: "Приезжайте в порт Бланес",
    step1Desc: "Мы ждем вас в порту. Парковка доступна поблизости.",
    step2Title: "Обучим вас за 15 минут",
    step2Desc: "Мы научим вас всему необходимому для безопасного плавания.",
    step3Title: "Наслаждайтесь бухтами",
    step3Desc: "Плавайте свободно по лучшим бухтам Коста-Бравы.",
    cta: "Смотреть лодки без лицензии",
    ctaPostEra: "Смотреть катера с titulín",
  },
  contact: {
    title: "Есть вопросы?",
    subtitle: "Отвечаем менее чем за 5 минут в WhatsApp. Без обязательств.",
    name: "Имя",
    email: "Электронная почта",
    phone: "Телефон",
    message: "Сообщение",
    send: "Отправить Сообщение",
    whatsapp: "WhatsApp",
    location: "Порт Бланес, Жирона",
    schedule: "Расписание",
    scheduleTime: "Сезон: Апрель - Октябрь",
    emailLabel: "Электронная почта",
    emailResponse: "Ответ в течение 24ч",
    locationLabel: "Местоположение",
    locationCity: "Коста-Брава, Испания",
    seasonLabel: "Сезон",
    seasonMonths: "Апрель - Октябрь",
    flexibleHours: "Гибкий режим работы",
    consultWhatsApp: "Напишите нам, ответим за 5 мин",
    discoverMore: "Узнать Больше Опций",
    discoverMoreSub: "Исследуйте наши направления и типы судов",
    viewDetails: "Подробнее",
    viewBoats: "Просмотр Лодок",
    navBlanesTitle: "Аренда Лодок Бланес",
    navBlanesBadge: "Главная база",
    navBlanesDesc:
      "Домашний порт со всеми удобствами. Идеальная отправная точка для изучения всей Коста-Бравы.",
    navBlanesTag1: "Безопасная гавань",
    navBlanesTag2: "Бесплатная парковка",
    navBlanesTag3: "Рестораны",
    navLloretTitle: "Экскурсия в Льорет-де-Мар",
    navLloretBadge: "25 мин от Бланес",
    navLloretDesc:
      "Оживлённые пляжи и скрытые бухты. Из Бланес вы доберётесь за 25 минут вдоль побережья.",
    navLloretTag1: "Известные пляжи",
    navLloretTag2: "Дикие бухты",
    navLloretTag3: "Ночная жизнь",
    navTossaTitle: "Посещение Тосса-де-Мар",
    navTossaBadge: "45 мин от Бланес",
    navTossaDesc:
      "Средневековый город с замком и кристально чистой водой. Средиземноморский рай, который нельзя пропустить.",
    navTossaTag1: "Средневековый замок",
    navTossaTag2: "Кристальная вода",
    navTossaTag3: "Живописный посёлок",
    navLicensedTitle: "Лодки С Лицензией",
    navLicensedDesc: "Мощные суда для продвинутого плавания с лицензией.",
    navLicensedTag1: "80-115 л.с.",
    navLicensedTag2: "Более высокая скорость",
    navLicensedTag3: "До Тосса-де-Мар",
    mapTitle: "Мы находимся в порту Бланес",
    mapSubtitle: "Удобный доступ и парковка рядом с яхтенной мариной.",
    viewMap: "Открыть в Google Maps",
  },
  footer: {
    company: "Costa Brava Rent a Boat - Blanes",
    description: "Аренда лодок с лицензией и без лицензии в Бланесе, Коста-Брава.",
    descriptionPostEra: "Аренда лодок с правами в Бланесе, Коста-Брава. С titulín или выход с капитаном.",
    quickLinks: "Быстрые Ссылки",
    contact: "Контакты",
    followUs: "Подписывайтесь",
    rights: "Все права защищены.",
    terms: "Условия использования",
    privacy: "Политика конфиденциальности",
    whatsappInfo: "Информация через WhatsApp",
    operatingSeason: "Рабочий сезон: Апрель - Октябрь",
    callsAndWhatsapp: "Звонки и WhatsApp",
    responseTime: "Ответ в течение 24ч",
    location: "Порт Бланес",
    region: "Жирона, Коста-Брава",
    services: "Услуги",
    hours: "Часы работы",
    businessHours: "9:00 - 20:00 (Высокий сезон)",
    flexibleHours: "Гибкие часы по доступности",
    legal: "Правовая информация",
    call: "Позвонить",
    cancelationPolicy: "Политика отмены",
    newsletterEmailError: "Введите корректный email",
    extrasSnorkel: "Доп. услуги: Снорклинг",
    extrasPaddle: "Доп. услуги: Сап-Борд",
    extrasSeascooter: "Доп. услуги: Сискутер",
    hourlyRental: "Почасовая аренда",
    portParking: "Парковка в порту",
    whatsappMessage: "Здравствуйте, хотел бы получить информацию об аренде лодок",
    information: "Информация",
    blog: "Блог",
    faqLabel: "Часто Задаваемые Вопросы",
    customerReviews: "Отзывы Клиентов",
    cookiesPolicy: "Политика Cookies",
    cookieSettings: "Настройки cookie",
    newsletterLegal: "Подписываясь, вы соглашаетесь получать путеводитель и периодические письма с новостями и предложениями от DAMAR COSTA BRAVA S.L. Отписаться можно из любого письма. Подробнее — в нашей {privacyPolicy}.",
    legalNotice: "Правовая информация",
    rentalConditions: "Условия аренды",
    destinations: "Направления",
    gallery: "Галерея",
    accessibility: "Доступность",
    independentOperator: "Собственный оператор · Порт Бланеса",
    nameDifferentiator:
      "Costa Brava Rent a Boat, независимая компания. Не путать с другими операторами с похожим названием.",
    // GSC 2026-05-17: SEO rich anchor texts para reforzar señal a landings locales
    locationsHeading: "Аренда лодок по локации",
    locations: {
      blanes: "Аренда лодок Бланес",
      lloret: "Аренда лодок Льорет-де-Мар",
      tossa: "Аренда лодок Тосса-де-Мар",
      malgrat: "Аренда лодок Мальграт-де-Мар",
      santaSusanna: "Аренда лодок Санта-Сусанна",
      calella: "Аренда лодок Калелья",
      pinedaDeMar: "Аренда лодок Пинеда-де-Мар",
      palafolls: "Аренда лодок Палафольс",
      tordera: "Аренда лодок Тордера",
      barcelona: "Аренда лодок рядом с Барселоной",
      costaBrava: "Аренда лодок Коста-Брава",
    },
    pricing: "Цены",
    boatsNearBarcelona: "Лодки рядом с Барселоной",
  },
  booking: {
    title: "Оставьте заявку на бронирование",
    modalSubtitle: "Всего 2 минуты. Подтверждение через WhatsApp.",
    specialRateTitle: "Специальная цена на эту дату",
    specialRateBody: "цена с учётом спроса",
    specialRateFooter: "Итоговая сумма на следующем шаге уже её включает.",
    seasonCountdown:
      "Цены сезона 2026 поднимутся 1 июня · осталось {days} дней · подтвердите сегодня",
    selectBoat: "Выбрать Лодку",
    dateTime: "Дата и Время",
    customerDetails: "Данные Клиента",
    payment: "Подтверждение",
    confirmation: "Подтверждение",
    date: "Дата",
    time: "Время",
    duration: "Продолжительность",
    extras: "Дополнительно",
    customerInfo: "Информация о клиенте",
    total: "Итого",
    payNow: "Отправить запрос",
    backToFleet: "Вернуться к Флоту",
    next: "Далее",
    back: "Назад",
    complete: "Завершить",
    selectDuration: "Выбрать продолжительность",
    oneHour: "1 час",
    twoHours: "2 часа",
    threeHours: "3 часа",
    fourHours: "4 часа - Полдня",
    sixHours: "6 часов",
    eightHours: "8 часов - Полный день",
    searchAvailability: "Проверить Доступность",
    searchShort: "Проверить",
    dateRequired: "Дата обязательна",
    dateRequiredDesc: "Пожалуйста, выберите дату",
    boatRequired: "Лодка обязательна",
    boatRequiredDesc: "Пожалуйста, выберите лодку",
    durationRequired: "Продолжительность обязательна",
    durationRequiredDesc: "Пожалуйста, выберите продолжительность",
    connectionError: "Ошибка подключения",
    connectionErrorDesc: "Не удалось подключиться к серверу",
    verifying: "Проверка доступности...",
    verifyingShort: "Проверка...",
    selectDate: "Выберите дату",
    selectYourBoat: "Выберите вашу лодку",
    continue: "Продолжить",
    customerData: "Данные клиента",
    continueToPayment: "Проверить заявку",
    stripePaymentSecure:
      "Мы подтвердим наличие через WhatsApp в течение 2 часов. Без обязательств до этого момента.",
    firstName: "Имя",
    lastName: "Фамилия",
    phone: "Телефон",
    emailLabel: "Email",
    numberOfPeople: "Количество",
    preferredTime: "Время начала",
    selectTime: "Выбрать...",
    boat: "Лодка",
    withLicense: "С лицензией",
    withoutLicense: "Лицензия не нужна",
    select: "Выбрать...",
    pricesUpdateByDate: "Цены обновляются в зависимости от даты",
    sendBookingRequest: "Запросить через WhatsApp",
    needHelp: "Нужна помощь?",
    people: "человек",
    firstNameRequired: "Обязательное поле: Имя",
    firstNameRequiredDesc: "Пожалуйста, введите ваше имя",
    lastNameRequired: "Обязательное поле: Фамилия",
    lastNameRequiredDesc: "Пожалуйста, введите вашу фамилию",
    phoneRequired: "Обязательное поле: Телефон",
    phoneRequiredDesc: "Пожалуйста, введите ваш номер телефона",
    emailRequired: "Обязательное поле: Email",
    emailRequiredDesc: "Пожалуйста, введите ваш email",
    emailInvalid: "Неверный email",
    emailInvalidDesc: "Пожалуйста, введите корректный email",
    peopleRequired: "Обязательное поле: Количество",
    peopleRequiredDesc: "Пожалуйста, укажите количество человек",
    timeRequired: "Обязательное поле: Время",
    timeRequiredDesc: "Пожалуйста, выберите время начала",
    extrasDetails: {
      parking: { name: "Парковка в порту", description: "Парковка в порту и перед лодкой" },
      cooler: { name: "Холодильник", description: "Холодильник для хранения холодных напитков" },
      snorkel: {
        name: "Снаряжение для снорклинга",
        description: "Полный комплект снаряжения для снорклинга",
      },
      paddle: { name: "Сап-борд", description: "Доска для сап-серфинга" },
      seascooter: { name: "Сискутер", description: "Подводный скутер" },
    },
    summaryTitle: "Сводка бронирования",
    summaryDate: "Дата:",
    summarySchedule: "Расписание:",
    summaryBoat: "Лодка:",
    summaryBasePrice: "Базовая цена:",
    summaryTotal: "Итого:",
    close: "Закрыть",
    pay: "Отправить",
    sendRequest: "Запросить бронирование",
    error: "Ошибка",
    missingFields: "Пожалуйста, заполните все обязательные поля.",
    missingPersonalData: "Пожалуйста, заполните все обязательные личные данные.",
    boatNotFound: "Лодка не найдена",
    bookingError: "Ошибка при создании бронирования",
    paymentError: "Ошибка при отправке запроса",
    noPaymentSession: "Не удалось создать запрос",
    bookingCreated: "Бронирование создано",
    redirectingPayment: "Отправка вашего запроса на бронирование...",
    acceptTerms: "Я принимаю условия пользования и политику конфиденциальности",
    termsAndConditions: "условия пользования",
    privacyPolicy: "политика конфиденциальности",
    boatType: "Тип лодки",
    allBoats: "Все",
    optional: "необязательно",
    nationality: "Национальность",
    searchNationality: "Поиск национальности",
    person: "человек",
    deposit: "Залог",
    subtotal: "Промежуточный итог",
    season: "Сезон",
    getQuote: "Получить расчёт",
    creatingQuote: "Создание расчёта...",
    quoteDescription:
      "Получите окончательную цену с сезонными тарифами и создайте временную бронь на 30 минут.",
    quoteCreated: "Расчёт создан.",
    quoteTimeLimit: "У вас есть 30 минут, чтобы подтвердить запрос.",
    processingPayment: "Отправка запроса...",
    estimatedPriceNote:
      "*Ориентировочная цена. Окончательная цена будет рассчитана по сезонным тарифам.",
    scheduleAndDuration: "Расписание и продолжительность",
    startTime: "Время начала",
    iAcceptThe: "Я принимаю",
    andThe: "и",
    extrasSection: {
      title: "Дополнения и Пакеты",
      packs: "Пакеты со скидкой",
      individual: "Отдельные дополнения",
      included: "Включает",
      savings: "Вы экономите",
      noPack: "Без пакета",
      selected: "выбрано",
      packSelected: "Пакет выбран",
    },
    coveragesMoreInfo: "Как это работает",
    coverages: {
      title: "Дополнительные гарантии",
      weatherName: "Гарантия на случай непогоды",
      weatherDesc: "Решаете вы: если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов, вы отменяете и получаете всё обратно.",
      depositName: "Сниженный залог",
      depositDesc: "Вы оставляете залог {amount}€{standard} в день выхода.",
      stepTitle: "Если море против",
      stepSubtitle: "Вы сами решаете, как защитить свою бронь.",
      withoutLabel: "Без гарантии",
      withoutBody: "Если выход отменяем мы из-за непогоды, вы выбираете: новая дата бесплатно, ваучер на 12 месяцев или возврат деньгами. Если вы решите не выходить, а мы выходим, возврата нет.",
      withLabel: "С гарантией",
      withBody: "Плюс решаете вы: если прогноз накануне даёт прибрежное предупреждение или ветер от 15 узлов, вы отменяете и получаете всё обратно.",
      triggerAemetMark: "AEMET",
      triggerAemet: "Официальное штормовое предупреждение для района на ваше время выхода.",
      triggerWindMark: "20 узлов",
      triggerWind: "Устойчивый ветер или порывы выше, либо решение компании по соображениям безопасности.",
      standardSuffix: " вместо {std}",
      noneCta: "Продолжить без гарантий",
      criteriaShort: "Мы отменяем при предупреждении AEMET, ветре свыше 20 узлов или ради безопасности; с гарантией вы можете отменить уже при прогнозе от 15 узлов.",
      warnTitle: "Продолжить без гарантии на случай непогоды?",
      warnBody:
        "Если выход отменим мы из-за непогоды, вы всё равно выбираете новую дату, ваучер или возврат деньгами. Но без гарантии вы не сможете сами отменить с возвратом, если прогноз плохой, а мы выходим.",
      warnAdd: "Добавить за {price}€",
      warnContinue: "Продолжить без гарантии",
    },
    confirmTitle: "Подтвердить бронирование",
    confirmSubtitle: "Проверьте детали. Подтвердим через WhatsApp в течение 2 часов.",
    summaryClient: "Клиент",
    estimatedTotal: "Примерная сумма",
    basePrice: "Базовая цена",
    discountApplied: "Скидка применена",
    priceConfirmedWhatsApp: "Окончательная цена подтверждается в WhatsApp",
    timeSuffix: "h",
    timeSlotReservedSuffix: " · Занято",
    timeSlotMaxDurationSuffix: " · доступно только {n}ч",
    errors: {
      codeValidation: {
        title: "Не удалось проверить код",
        description: "Мы не смогли проверить промокод. Попробуйте ещё раз.",
      },
      inquirySave: {
        title: "Не удалось сохранить заявку",
        description: "Ваше сообщение в WhatsApp отправлено, но мы не смогли его сохранить.",
      },
    },
    requestSent: {
      title: "Заявка отправлена через WhatsApp",
      description: "Откройте WhatsApp, чтобы подтвердить бронирование.",
    },
    gdprConsent:
      "Я прочитал(а) и принимаю {privacyPolicy} и {termsAndConditions}. Мои данные будут обработаны для управления моим бронированием (GDPR ст. 6.1.b).",
    gdprPassive:
      "Отправляя этот запрос, вы принимаете нашу {privacyPolicy}, {termsAndConditions} и {siteTerms}.",
    errorGeneric: "Произошла непредвиденная ошибка",
    errorPayment: "Ошибка при отправке запроса",
    backToHome: "Вернуться на главную",
    gdprPrivacyLink: "Политику конфиденциальности",
    gdprTermsLink: "Общие условия аренды",
    gdprSiteTermsLink: "Условия и положения",
    stepExperience: "Впечатление",
    stepPersonalize: "Персонализация",
    stepPay: "Подтверждение",
    stepCounter: "Шаг {current} из {total}",
    chooseBoatFirst: "Выберите лодку, чтобы выбрать время",
    chooseTimeFirst: "Сначала выберите дату и лодку",
    quoteConfirmedTitle: "Почти готово. Одно сообщение — и отплываем.",
    quoteConfirmedNote: "Придержим лодку, как только прочитаем ваше сообщение.",
    whatsappFlowTitle: "Переводим вас в WhatsApp — всё уже готово",
    whatsappFlowBody:
      "Нажмите Отправить, и мы ответим, как только прочитаем сообщение. Подтвердим доступность, а оплату оформим в день аренды.",
    openingWhatsapp: "Открываем WhatsApp…",
    requestViaWhatsapp: "Запросить через WhatsApp",
    whatsappFooterNote: "Просто нажмите Отправить. Без обязательств до нашего подтверждения.",
  },
  faq: {
    title: "Часто Задаваемые Вопросы",
    subtitle: "Найдите ответы на все ваши вопросы об аренде лодок в Бланесе, Коста-Брава.",
    askQuestion: "Задать Вопрос",
    bookNow: "Забронировать Сейчас",
    moreQuestions: "Еще Вопросы?",
    pricing: {
      title: "Бронирование и Цены",
      questions: {
        prices: "Какие цены на аренду?",
        howToBook: "Как я могу забронировать?",
        payment: "Какие способы оплаты вы принимаете?",
        cancellation: "Какова политика отмены?",
      },
    },
    licenses: {
      title: "Лицензии и Требования",
      questions: {
        withoutLicense: "Могу ли я арендовать без лицензии на лодку?",
        withLicense: "Какие лицензии вы принимаете для больших лодок?",
        minAge: "Каков минимальный возраст для аренды?",
        experience: "Нужен ли мне предыдущий опыт плавания?",
      },
    },
    includes: {
      title: "Что Включено в Аренду",
      questions: {
        included: "Что включено в цену?",
        fuel: "Нужно ли доплачивать за топливо?",
        extras: "Какие дополнения я могу добавить?",
        bring: "Что мне нужно принести?",
      },
    },
    navigation: {
      title: "Навигация и Безопасность",
      questions: {
        zone: "Где я могу плавать?",
        safety: "Какие меры безопасности у вас есть?",
        weather: "Что происходит при плохой погоде?",
        emergency: "Что делать в случае чрезвычайной ситуации?",
      },
    },
    practical: {
      title: "Практическая Информация",
      questions: {
        schedule: "Какие доступны расписания?",
        arrival: "Когда мне следует прибыть в порт?",
        parking: "Есть ли парковка?",
        luggage: "Могу ли я оставить багаж в порту?",
      },
    },
    season: {
      title: "Сезон и Доступность",
      questions: {
        when: "Когда открыт сезон?",
        availability: "Как я могу проверить доступность?",
        advance: "За сколько времени нужно бронировать?",
      },
    },
  },
  common: {
    loading: "Загрузка...",
    error: "Ошибка",
    success: "Успешно",
    yes: "Да",
    no: "Нет",
    close: "Закрыть",
    cancel: "Отменить",
    confirm: "Подтвердить",
    save: "Сохранить",
    edit: "Редактировать",
    delete: "Удалить",
    search: "Поиск",
    filter: "Фильтр",
    sort: "Сортировать",
    showMore: "Показать больше",
    showLess: "Показать меньше",
  },
  breadcrumbs: {
    home: "Главная",
    boats: "Лодки",
    fleet: "Флот",
    locations: "Места",
    categories: "Категории",
    legal: "Правовая информация",
    faq: "FAQ",
    categoryLicenseFree: "Лодки без Лицензии",
    categoryLicensed: "Лодки с Лицензией",
    locationBlanes: "Бланес",
    locationLloret: "Льорет-де-Мар",
    locationTossa: "Тосса-де-Мар",
    locationMalgrat: "Аренда лодок Малграт-де-Мар",
    locationSantaSusanna: "Аренда лодок Санта-Сусанна",
    locationCalella: "Аренда лодок Калелья",
    privacyPolicy: "Политика Конфиденциальности",
    termsConditions: "Условия и Положения",
    cookiesPolicy: "Политика Cookies",
    gallery: "Галерея",
    blog: "Блог",
    about: "О Нас",
    giftCards: "Подарочные Карты",
    routes: "Маршруты",
    testimonios: "Отзывы",
  },
  relatedBoats: {
    title: "Вам также может понравиться",
    viewDetails: "Подробности",
    from: "от",
  },
  availability: {
    title: "Доступность",
    available: "Доступно",
    partial: "Частично",
    booked: "Забронировано",
    offSeason: "Вне сезона",
    slotsFor: "Время на",
    noSlots: "Нет доступных временных слотов на эту дату",
    selectDay: "Выберите день, чтобы увидеть доступные временные слоты",
    book: "Забронировать",
  },
  gallery: {
    title: "Фотогалерея",
    subtitle: "Фотографии наших клиентов на Коста-Брава",
    sharePhoto: "Поделитесь фото",
    noPhotos: "Фотографий пока нет.",
    submitTitle: "Поделитесь своим фото",
    photo: "Фото",
    yourName: "Ваше имя",
    caption: "Описание (необязательно)",
    boat: "Лодка",
    tripDate: "Дата",
    submit: "Отправить фото",
    choosePhoto: "Выберите фото",
    changePhoto: "Изменить фото",
    uploading: "Загрузка...",
    onlyImages: "Можно загрузить только изображение",
    tooBig: "Размер изображения не должен превышать 10 МБ",
    uploadError: "Не удалось загрузить фото. Попробуйте ещё раз.",
    photoRequired: "Сначала выберите фото",
    chooseBoat: "Выберите лодку",
    sending: "Отправка...",
    sent: "Фото отправлено",
    sentText: "Мы проверим его перед публикацией.",
    sendError: "Не удалось отправить фото. Попробуйте ещё раз.",
  },
  giftCardBanner: {
    title: "Подарите уникальный опыт на море",
    subtitle: "Подарочные карты от 50 €. Идеальный подарок для любого случая.",
    cta: "Купить подарочную карту",
  },
  boatClubPromo: {
    eyebrow: "Новый способ выходить в море",
    title: "Costa Brava Boat Club",
    subtitle: "Ваша лодка круглый год без покупки. Ежемесячный абонемент, ограниченное число мест на лодку и онлайн-бронирование, когда захотите выйти в море.",
    perk1: "Ходите под парусом круглый год",
    perk2: "Ограниченное число мест на лодку",
    perk3: "Бронируйте онлайн в личном кабинете",
    priceFrom: "от",
    priceAmount: "200 €",
    pricePer: "в месяц",
    cta: "Узнать о клубе",
    dismiss: "Не сейчас",
  },
  codeValidation: {
    haveCode: "Есть подарочная карта, код скидки, код друга или код ученика?",
    phoneMismatch: "Этот код привязан к другому телефону: используйте номер, с которым вы регистрировались",
    notApplicable: "Этот код действует только для лодок с правами",
    dateNotApplicable: "Этот код недействителен для выбранной даты: он действует для аренды в 2027 году",
    enterCode: "Введите ваш код",
    validate: "Проверить",
    validGiftCard: "Действительная подарочная карта",
    validDiscount: "Действительный код скидки",
    invalidCode: "Недействительный или просроченный код",
    value: "Стоимость",
    discount: "Скидка",
    applied: "Применено",
    apply: "Применить",
    notFound: "Такого кода нет, проверьте написание",
    expired: "Срок действия кода истёк",
    consumed: "Этот код уже использован",
    cancelled: "Этот код отменён",
    inactive: "Этот код пока не активен",
    serverError: "Сейчас не удалось проверить код: попробуйте ещё раз",
    validReferral: "Код друга принят",
    referralPerk: "Вы получаете Premium Pack бесплатно (30€). Подтвердим в WhatsApp.",
  },
  giftCards: {
    title: "Подарочные карты",
    subtitle: "Подарите незабываемый морской опыт на Коста-Браве",
    selectAmount: "Выберите сумму",
    customAmount: "Произвольная сумма",
    details: "Ваши данные",
    yourName: "Ваше имя",
    yourEmail: "Ваш email",
    yourNameRequired: "Ваше имя обязательно",
    yourEmailRequired: "Ваш email обязателен",
    recipientInfo: "Данные получателя",
    recipientName: "Имя получателя",
    recipientEmail: "Email получателя",
    recipientNameRequired: "Имя получателя обязательно",
    recipientEmailRequired: "Email получателя обязателен",
    message: "Личное сообщение (необязательно)",
    messagePlaceholder: "Напишите сообщение для получателя...",
    total: "Итого",
    validOneYear: "Действительна 1 год",
    allBoats: "Можно использовать на всех лодках",
    buy: "Запросить подарочную карту",
    processing: "Отправляем заявку...",
    purchaseSuccess: "Заявка получена",
    purchaseSuccessDesc:
      "Мы напишем вам на email с инструкциями по оплате. Как только оплата подтвердится, отправим карту получателю. Без онлайн-оплаты.",
    code: "Код карты",
    forRecipient: "Для",
    backHome: "На главную",
    buyAnother: "Запросить ещё одну",
    whyTitle: "Почему стоит подарить морскую прогулку?",
    whyP1:
      "Оригинальный подарок, который не забывается. Пройти на лодке вдоль бухт Коста-Бравы, открыть скрытые пляжи и насладиться Средиземным морем — это уникальный опыт, который превосходит любой материальный подарок.",
    whyP2:
      "Наши подарочные карты действительны для любой из наших {count} лодок: катеров для владельцев прав и частной экскурсии с капитаном. Получатель сам выбирает лодку, дату и длительность в течение всего сезона (с апреля по октябрь).",
    whyP3:
      "Идеальна на день рождения, годовщину, девичник или мальчишник, или просто чтобы удивить близкого человека. Море — всегда лучший подарок.",
    viewFleet: "Смотреть флот",
    ctaTitle: "Море — всегда лучший подарок",
    faqTitle: "Часто задаваемые вопросы о подарочных картах",
    faqItems: [
      {
        question: "Как долго действует подарочная карта?",
        answer:
          "Подарочная карта действительна 1 год с даты покупки. Её можно использовать в любое время в течение навигационного сезона (с апреля по октябрь).",
      },
      {
        question: "Может ли получатель выбрать лодку?",
        answer:
          "Да, получатель может выбрать любое судно из нашего флота при наличии свободных дат. Если стоимости карты не хватает на всю сумму, разницу можно доплатить.",
      },
      {
        question: "Как использовать подарочную карту?",
        answer:
          "Получатель получит уникальный код по электронной почте. Чтобы воспользоваться картой, достаточно связаться с нами через WhatsApp по номеру +34 611 500 372 или по электронной почте, указав код и желаемую дату.",
      },
    ],
    ctaSubtitle:
      "Удивите близкого человека незабываемой прогулкой на лодке по бухтам Коста-Бравы.",
  },
  boatDetail: {
    retiredTitle: "Эта лодка больше не сдаётся",
    retiredBody: "С 1 октября 2026 года для аренды любой моторной лодки по закону нужны права, а эта лодка была из нашего флота без лицензии. С базовыми правами вы управляете нашими катерами, а если не хотите стоять у штурвала, выходите в море с капитаном.",
    retiredCta: "Смотреть доступный флот",
    notFound: "Лодка не найдена",
    loadError: "Не удалось загрузить лодку. Подождите немного и попробуйте снова.",
    backToFleet: "Вернуться к флоту",
    description: "Описание",
    fuelIncluded: "Топливо включено!",
    whatsappPrefill:
      "Здравствуйте, меня интересует {boatName}. Не могли бы вы дать мне больше информации?",
    locationSuffix: "Бланес, Коста-Брава",
    seasonLow: "Низкий",
    seasonMid: "Средний",
    seasonHigh: "Высокий",
    priceIncludes: "В стоимость входит:",
    pricesForDay: "Цены на {day}",
    backToSeasonPrices: "Посмотреть сезонные цены",
    specialRateIncrease: "Специальный тариф",
    specialRateDiscount: "Применена скидка",
    loadingPrices: "Загрузка цен…",
    noPricesForDate: "Тариф для этой даты не настроен",
    occupiedHoursForDay: "С {ranges} уже забронировано",
    checkAvailability: "Выберите дату и увидите цены",
    selectDateTitle: "Ваш день, ваша цена",
    selectDateBody: "Выберите день. Покажем свободные слоты и реальную цену.",
    heroChipsLabel: "Доверие и гарантии",
    heroChipReviews: "{rating} · {count} отзывов в Google",
    heroChipFuelInsurance: "Топливо и страховка включены",
    heroChipInsurance: "Страховка включена",
    heroChipWeather: "Если море неспокойное: новая дата или возврат",
    recommendedBadge: "Рекомендовано",
    viewsToday: "просмотров этой лодки сегодня",
    viewCustomerGallery: "Смотреть галерею фото клиентов",
    fuelIncludedShort: "Топливо включено",
    fuelNotIncludedNote: "Топливо не включено (по расходу)",
    mainFeatures: "Основные характеристики",
    noFeatures: "Характеристики недоступны",
    technicalSpecs: "Технические характеристики",
    specModel: "Модель:",
    specLength: "Длина:",
    specBeam: "Ширина:",
    specEngine: "Двигатель:",
    specFuel: "Топливо:",
    specCapacity: "Вместимость:",
    specDeposit: "Залог:",
    equipmentIncluded: "Оборудование включено",
    noEquipment: "Оборудование недоступно",
    licenseFreeAdvantages: "Преимущества лодок без лицензии",
    totalAccessibility: "Полная доступность",
    noLicenseNeeded: "Не нужна лицензия или квалификация",
    quickLearning: "Быстрое обучение (15 минут)",
    lowerCost: "Более низкая стоимость аренды",
    perfectBeginners: "Идеально для начинающих",
    guaranteedFun: "Гарантированное удовольствие",
    accessCoves: "Доступ к бухтам и пляжам с моря",
    idealFamilies: "Идеально для семей с детьми",
    safeCoastalNavigation: "Безопасная прибрежная зона навигации",
    immediateAvailability: "Немедленная доступность",
    availableExtras: "Доступные дополнения",
    extrasNote:
      "Вы можете добавить любые дополнения при оформлении онлайн-бронирования или непосредственно в порту перед отплытием.",
    importantInfo: "Важная информация",
    essentialDoc: "Обязательно: Иметь при себе действующее удостоверение личности или паспорт",
    essentialDocLicense: " и оригинал лицензии на судовождение",
    licenseRequired: "Требуется лицензия на судовождение",
    noLicenseRequired: "Лицензия на судовождение не требуется",
    idealForGroups: "Идеально для семей и групп до {capacity} человек",
    perfectExplore: "Идеально для исследования бухт Коста-Бравы",
    fuelInsuranceIncluded: "Топливо, страховка и оборудование безопасности включены",
    fuelNotIncluded: "Топливо НЕ включено, страховка и оборудование безопасности включены",
    conditions: "Условия:",
    rentalConditions: "общие условия аренды",
    beforeBooking: "перед бронированием.",
    whatToBringTitle: "Что взять с собой при аренде лодки на Коста-Браве",
    whatToBringItems: [
      "Водостойкий солнцезащитный крем (SPF 50+ рекомендуется)",
      "Солнцезащитные очки с ремешком",
      "Удобная одежда и нескользящая обувь (белая подошва)",
      "Полотенце и купальник",
      "Вода и легкие закуски на время поездки",
      "Кепка или шляпа для защиты от солнца",
    ],
    whatToBringTip:
      "Прибудьте в порт Бланес за 15 минут до отплытия для инструктажа по безопасности.",
    imageAria: "Изображение",
    ssrPricesTitle: "Цены по сезонам",
    ssrPricesIntro: "Тарифы в евро в зависимости от продолжительности аренды, НДС включён.",
    ssrMaxDuration: "Максимальная продолжительность аренды: {hours} ч.",
    ssrInsurance: "Страховка: на каждом судне действует обязательная страховка гражданской ответственности (RD 607/1999), дополненная добровольной ответственностью за вред третьим лицам, и страхование от несчастных случаев для пассажиров по полису каждого судна. Страхование от несчастных случаев действует для утверждённого числа мест: превышение лишает покрытия весь выход в море.",
    ssrBookingNote: "Бронирование по запросу: мы подтверждаем наличие мест в WhatsApp, а оплата производится лично в порту Бланес, без онлайн-платежей.",
  },
  wizard: {
    stepBoat: "Лодка",
    stepTrip: "Экскурсия",
    stepExtras: "Доп. услуги",
    stepYourData: "Ваши данные",
    stepConfirm: "Подтвердить",
    estimatedTime: "~2 мин",
    chooseYourBoat: "Какая лодка вам подходит?",
    haveNauticalLicense: "Есть ли у вас права?",
    withoutLicense: "Нет, у меня их нет",
    withLicense: "Да, у меня есть",
    selectABoat: "Выберите лодку",
    selectDate: "Выберите дату",
    yourTrip: "Ваша экскурсия",
    howLongHowMany: "Сколько времени хотите наслаждаться?",
    duration: "Длительность",
    departureTime: "Время отправления",
    selectTime: "Выберите время",
    numberOfPeople: "Количество людей",
    maxCapacityError: "Эта лодка вмещает максимум {max} человек",
    yourData: "Ваши данные",
    confirmViaWhatsApp: "Подтверждение через WhatsApp в течение 2 часов",
    firstName: "Имя",
    lastName: "Фамилия",
    fullName: "Полное имя",
    phone: "Телефон",
    searchCountry: "Поиск страны...",
    email: "Email",
    emailHelper: "Пришлём резюме сюда, если укажете",
    date: "Дата",
    durationMinPeakSeason: "Мин. {duration} в августе (высокий сезон)",
    durationMinWeekend: "Мин. {duration} по выходным",
    mostPopular: "Самый популярный",
    suggestedDate: "Ближайшая доступная суббота",
    missingFieldsTitle: "Проверьте выделенные поля",
    missingFieldsDesc: "Не хватает данных. Посмотрите на поля, выделенные красным.",
  },
  bookingWizard: {
    steps: {
      whenWho: "Когда отплываешь?",
      whenWhoShort: "Когда?",
      yourBoat: "Твоя лодка",
      departureDuration: "Время и длительность",
      upgradeYourDay: "Сделай день лучше",
      coverages: "Гарантии",
      yourDetails: "Подтвердить",
    },
    hints: {
      pricesNextStep: "На следующем шаге вы увидите реальные цены на выбранную дату.",
      boatNotAvailableForDate: "Нет доступных мест на {date}. Попробуйте другой день или другую лодку.",
      capacityExceeded: "Эта лодка вмещает не более {max} человек. Выберите другую лодку или уменьшите группу.",
      noOnlinePayment: "Без онлайн-оплаты, подтвердим через WhatsApp",
      submitReassurance: "Ответим в течение 2 часов. Без онлайн-оплаты, без обязательств.",
    },
    boatStatus: {
      partial: "Осталось мало часов",
      booked: "Занято в этот день",
      changeDate: "Изменить дату",
      seeOtherBoat: "Посмотреть другую лодку",
    },
    multiBoat: {
      title: "Ваши лодки",
      subtitle: "Для {n} человек нам понадобится 2 лодки",
      recommended: "Рекомендовано",
      combinedCapacity: "{n} чел. итого",
      noCombinations: "Нет доступных комбинаций для этой группы.",
      chooseManually: "Выбрать лодки вручную",
    },
    fuel: {
      included: "Топливо включено",
      notIncluded: "Топливо не включено",
    },
    restoreBanner: {
      message: "Продолжаем с того места, где остановились",
      startOver: "Начать заново",
    },
    exitIntent: {
      title: "Ваше бронирование сохранено",
      description: "Подтвердим в WhatsApp?",
      cta: "Написать в WhatsApp",
      whatsappMessage: "Здравствуйте, я хотел забронировать лодку в Бланесе. Помогите подтвердить доступность?",
    },
    boatReq: {
      captained: "Со шкипером, права не нужны",
      licensed: "С лицензией на навигацию",
    },
    licenseVerifier: {
      title: "Проверка морской лицензии",
      subtitle: "За 30 секунд узнайте, подходит ли ваша лицензия для аренды лодки в Испании.",
      panelEyebrow: "Проверка лицензии · 30 с",
      compactCta: "Проверьте права за 30 с",
      panelHelper: "Проверьте, подходит ли ваша лицензия для аренды в Испании.",
      discoverCta: "Подходит ли ваша лицензия? Проверьте за 1 минуту",
      countryLabel: "Страна, выдавшая лицензию",
      countryPlaceholder: "Выберите страну",
      countrySearchPlaceholder: "Поиск страны...",
      countryNotFound: "Страны не найдены.",
      licenseTypeLabel: "Тип лицензии",
      licenseTypeOptions: {
        pnb: "Patrón para Navegación Básica (PNB)",
        per: "Patrón de Embarcaciones de Recreo (PER)",
        patron_yate: "Patrón de Yate",
        capitan_yate: "Capitán de Yate",
        national: "Национальная морская лицензия",
        icc_only: "У меня только ICC (International Certificate of Competence)",
        other: "Другое",
      },
      hasIccLabel: "У вас есть ICC (International Certificate of Competence)?",
      hasIccYes: "Да",
      hasIccNo: "Нет",
      verify: "Проверить",
      skip: "Проверю позже",
      change: "Изменить",
      result: {
        valid: "Ваша лицензия действительна в Испании",
        probablyValid: "Скорее всего действительна",
        needsIcc: "Вам нужен ICC",
        notRecognized: "Ваша лицензия напрямую не признаётся",
        insufficient: "Ваша лицензия ниже минимального уровня",
        inlandOnly: "Ваше удостоверение только для внутренних вод",
      },
      resultDesc: {
        valid: "Ваша национальная лицензия действительна в Испании с теми полномочиями, которые она даёт в стране выдачи.",
        probablyValid: "Возьмите оригинал ICC в день аренды. Мы попросим его перед выходом в море.",
        needsIcc: "Ваша страна выдаёт ICC. Получите его в национальной федерации до поездки.",
        notRecognized: "Ваша национальная лицензия напрямую не признаётся в Испании. Напишите нам в WhatsApp и обсудим варианты.",
        insufficient: "Ваша лицензия ниже испанского удостоверения Licencia de Navegación (LN), минимального для нашего флота с лицензией. Рассмотрите получение LN или более высокой квалификации.",
        inlandOnly: "Ваше удостоверение разрешает плавание по рекам и озёрам, но не по морю, поэтому для наших лодок оно не подходит. С Licencia de Navegación (однодневный курс без экзамена) вы сможете ими управлять, или можно выйти в море с капитаном на частной экскурсии.",
      },
      pill: {
        valid: "Действительна",
        probablyValid: "Скорее всего действительна",
        needsIcc: "Нужен ICC",
        notRecognized: "Не признана",
        insufficient: "Недостаточно",
        inlandOnly: "Только внутренние воды",
        unknown: "Не проверена",
      },
      equivalentTo: "Соответствует {level} в испанской системе",
      meetsFleet: "Подходит для нашего флота с лицензией.",
      insufficientForFleet: "Недостаточно для нашего флота. Нужен PER или выше.",
      ctaContinue: "Продолжить",
      ctaContinueAnyway: "Всё равно продолжить",
      ctaSwitchToUnlicensed: "Посмотреть лодки без лицензии",
      ctaWhatsApp: "Связаться через WhatsApp",
      whatsappTemplate: "Здравствуйте, у меня морская лицензия из {country}, и я хочу подтвердить, подходит ли она для аренды.",
      offlineHint: "Нет подключения к интернету. WhatsApp всё равно откроется и отправит сообщение, как только вы снова окажетесь онлайн.",
      disclaimer: "Ориентировочная информация на основе Королевского декрета 875/2014. Окончательное разрешение зависит от Морской капитании.",
      disclaimerLink: "Посмотреть норму",
    },
    slotConflict: {
      title: "{time} больше недоступно",
      subtitle: "Предлагаем ближайшие варианты:",
      noAlternatives: "На этот день свободного времени не осталось. Измените дату или напишите нам в WhatsApp.",
      changeDate: "Изменить дату",
      checking: "Проверяем доступность…",
      toastTitle: "Выберите альтернативу",
      toastDesc: "Ваше предпочтительное время больше недоступно.",
    },
  },
  validation: {
    required: "Не хватает данных",
    invalidEmail: "Проверьте email, нет @ или .com",
    invalidPhone: "Только цифры, без пробелов и дефисов",
    futureDate: "Выберите будущую дату",
    minPeople: "Минимум 1 человек",
    addName: "Укажите имя",
    addPhone: "Укажите телефон",
    pickDate: "Выберите дату",
    pickTime: "Выберите время",
    pickDuration: "Выберите длительность",
    pickBoat: "Выберите лодку",
    addPeople: "Сколько вас будет?",
  },
  reviews: {
    googleReviews: "в Google",
    opinions: "отзывов",
    title: "Тысячи семей уже это пережили",
    subtitle: "Реальный опыт клиентов, которые возвращаются каждое лето",
    viewAll: "Посмотреть все отзывы",
    boatReviewsTitle: "Отзывы клиентов",
    reviewCount: "отзывов",
  },
  destinations: {
    fromBlanes: "Направления из Бланес",
    fromBlanesSub: "Исследуйте самые живописные места Коста-Бравы с нашей домашней базы в Бланес",
    boatTypes: "Типы Судов",
    boatTypesSub:
      "Выберите тип лодки, который лучше всего соответствует вашему опыту и потребностям",
    viewDetails: "Подробнее",
    viewBoats: "Просмотр Лодок",
    tossaName: "Посещение Тосса-де-Мар",
    tossaDesc:
      "Средневековая деревня, окружённая стенами. Красивейшая историческая жемчужина Коста-Бравы.",
    tossaDuration: "1ч плавания",
    tossaH1: "Вила Велья",
    tossaH2: "Средневековая история",
    tossaH3: "Кристальная вода",
    licenseFree: "Лодки Без Лицензии",
    licenseFreeDesc:
      "Суда мощностью до 15 л.с., не требующие морских прав. Идеально для начинающих и семей.",
    licenseFreeFeat1: "До 15 л.с.",
    licenseFreeFeat2: "4-5 человек",
    licenseFreeFeat3: "Простое управление",
  },
  homepageLocations: {
    sectionTitle: "Аренда лодок на Коста Брава",
    sectionSubtitle: "Отправляйтесь из порта Бланес к лучшим направлениям побережья",
    sailTo: "Направления на лодке",
    nearbyTowns: "Ближайшие города",
    blanes: "Аренда лодки Бланес",
    blanesDesc: "Базовый порт, все лодки отправляются отсюда",
    costaBrava: "Аренда лодки Коста Брава",
    costaBravaDesc: "Исследуйте лучшие бухты Коста Бравы",
    lloret: "Аренда лодки Льорет-де-Мар",
    lloretDesc: "25 мин плавания, пляжи и скрытые бухты",
    tossa: "Аренда лодки Тосса-де-Мар",
    tossaDesc: "30-45 мин плавания с лицензией, средневековый город-крепость",
    malgrat: "Лодки рядом с Мальграт-де-Мар",
    malgratDesc: "10 мин на машине до порта Бланес",
    santaSusanna: "Лодки рядом с Санта-Сусанна",
    santaSusannaDesc: "15 мин на машине до порта Бланес",
    calella: "Лодки рядом с Калельей",
    calellaDesc: "20 мин на машине до порта Бланес",
    pineda: "Лодки рядом с Пинеда-де-Мар",
    pinedaDesc: "18 мин на машине, прямое ж/д сообщение",
    palafolls: "Лодки рядом с Палафольс",
    palafollsDesc: "12 мин на машине, идеально из кемпингов",
    tordera: "Лодки рядом с Тордера",
    torderaDesc: "15 мин на машине, ворота Коста Бравы",
    barcelona: "Аренда лодки рядом с Барселоной",
    barcelonaDesc: "1ч на машине, ближайшая Коста Брава",
  },
  categoryLicenseFree: {
    synonymsTitle: "Катер, лодка или судно? Это одно и то же",
    synonymsBody: "Как бы вы это ни искали: аренда катера на Коста-Браве, аренда судна без прав или лодка напрокат в Бланесе. Наши 4 лодки без лицензии — это прогулочные катера до 5 метров и 15 л.с., которыми может управлять любой взрослый без судоводительских прав. Та же лодка и та же цена от 85€/ч с топливом, как ни назови.",
    heroTitle: "Лодки без лицензии в Бланес",
    // Post-era copy (RD 1188/2025): the page picks these with eraCopy() from 2026-10-01.
    postEraHeroTitle: "Лодки без прав в Бланесе: с 1 октября 2026 года мы их больше не сдаём",
    postEraHeroDescription: "С 1 октября 2026 года для аренды любой моторной лодки по закону нужны права, поэтому мы убрали из аренды наши небольшие лодки без лицензии. С titulín, однодневным курсом без экзамена, вы управляете нашими катерами; а если не хотите стоять у штурвала, выходите в море с капитаном.",
    postEraBadge: "Titulín или капитан",
    postEraCtaButton: "Смотреть катера с titulín",
    postEraNoticeTitle: "Что меняется 1 октября 2026 года",
    postEraNoticeBody: "До 30 сентября 2026 года мы сдавали небольшие лодки без каких-либо прав. С 1 октября закон требует от арендатора как минимум Licencia de Navegación, и эти лодки больше не сдаются. С ней вы управляете любой лодкой до 6 метров в пределах 2 морских миль от берега, включая три наших катера, для которых нужны права. Без прав альтернатива: частная экскурсия с капитаном.",
    postEraNoticeLink: "Что такое titulín и какие катера он разрешает",
    postEraFaqCarnetAnswer: "Да. С 1 октября 2026 года (Королевский указ 1188/2025) для аренды любой моторной лодки нужны судоводительские права, поэтому мы больше не сдаём лодки без прав. Минимум: Licencia de Navegación (titulín), однодневный курс, 2 часа теории и 4 часа практики, без экзамена и без срока действия, выдаётся авторизованными морскими школами. С ней вы управляете тремя нашими катерами, для которых нужны права. Без прав можно выйти в море с капитаном на частной экскурсии.",
    heroDescription:
      "4 лодки без лицензии от 85€/ч в порту Бланес, топливо включено. До 5 человек, без лицензии и без подготовки, без предыдущего опыта. 15-минутный инструктаж по безопасности, и вперёд, к бухтам Коста-Бравы: Са-Паломера, Сант-Франсеск, Кала-Треумал, Санта-Кристина и Са-Боаделла до пляжа Фенальс (Льорет-де-Мар).",
    badgeNoLicense: "Лицензия не требуется",
    badgePower: "До 15 л.с.",
    badgeCapacity: "4-7 человек",
    whatAreTitle: "Что такое лодки без лицензии?",
    freeNavigation: "Свободное плавание",
    freeNavigationDesc:
      "Лодки без лицензии, это судна мощностью до 15 л.с. (11 кВт), которыми можно управлять без официальных судоводительских прав. Идеальны для тех, кто хочет наслаждаться морем без лишних формальностей.",
    easyToHandle: "Простое управление",
    easyToHandleDesc:
      "Эти суда созданы интуитивно понятными и безопасными. С простыми органами управления и гарантированной устойчивостью любой может научиться управлять ими за несколько минут.",
    safeLimits: "Безопасные ограничения",
    safeLimitsDesc:
      "По закону они могут ходить только в пределах 2 морских миль от берега и в защищённых водах. Это гарантирует, что вы всегда будете в безопасной зоне и сможете легко вернуться в порт.",
    completeEquipment: "Полное оснащение",
    completeEquipmentDesc:
      "Все наши лодки включают обязательное спасательное оборудование, спасательные жилеты, огнетушитель, а также такие дополнения, как холодильник, тент от солнца, снаряжение для снорклинга и рация.",
    fleetTitle: "Наш флот без лицензии",
    advantagesTitle: "Преимущества лодок без лицензии",
    totalAccessibility: "Полная доступность",
    noLicenseNeeded: "Не нужна лицензия или сертификат",
    quickLearning: "Быстрое обучение (15 минут)",
    lowerCost: "Более низкая стоимость аренды",
    perfectBeginners: "Идеально для новичков",
    guaranteedFun: "Гарантированное удовольствие",
    accessCoves: "Доступ к бухтам и пляжам с моря",
    idealFamilies: "Идеально для семей с детьми",
    safeCoastalNavigation: "Плавание в безопасной прибрежной зоне",
    immediateAvailability: "Моментальная доступность",
    safetyTitle: "Безопасность и требования",
    minRequirements: "Минимальные требования",
    minAge: "Минимальный возраст: 18 лет (рулевой)",
    validId: "Действующий документ, удостоверяющий личность",
    deposit: "Залог: 200€ (возвращается)",
    safetyBriefing: "Инструктаж по безопасности (15 мин)",
    safetyIncluded: "Безопасность включена",
    lifeJackets: "Спасательные жилеты для всех",
    fireExtinguisher: "Огнетушитель и аварийное оборудование",
    vhfRadio: "Рация VHF для связи",
    civilLiability: "Страхование гражданской ответственности",
    ctaTitle: "Готовы к первому приключению без лицензии?",
    ctaDescription:
      "Арендуйте лодку без лицензии и откройте свободу плавания по Коста-Браве без лишних формальностей. Идеально для новичков и семей!",
    ctaButton: "Забронировать лодку без лицензии",
    regulationTitle: "Правила судоходства без лицензии в Испании",
    regulationIntro:
      "В Испании Королевский указ 875/2014 регулирует морские квалификации и устанавливает, что суда с двигателями мощностью до 11,26 кВт (15 л.с.) могут управляться без какой-либо лицензии или квалификации. Это правило позволяет любому лицу старше 18 лет законно арендовать и управлять лодкой без лицензии.",
    regulationRequirements:
      "Требования просты: быть не моложе 18 лет, пройти инструктаж по безопасности перед отплытием (у нас всегда включен), иметь спасательные жилеты для всех пассажиров и соблюдать установленные границы навигации. Никакого предыдущего опыта или специальной подготовки не требуется.",
    regulationAllowed:
      "На лодке без лицензии вы можете свободно плавать вдоль побережья Бланеса, якориться в бухтах и на пляжах, заниматься снорклингом, загорать на воде и исследовать скалы Коста-Бравы. Все это в радиусе 2 морских миль от берега и при благоприятных погодных условиях.",
    regulationNotAllowed:
      "Лодки без лицензии не могут ходить ночью, удаляться более чем на 2 морские мили от берега и перевозить больше пассажиров, чем указано в технических характеристиках лодки. Эти ограничения существуют для обеспечения безопасности всех мореплавателей.",
    regulationFuelIncluded:
      "На наших лодках без лицензии топливо включено в стоимость аренды. Вам не нужно беспокоиться о заправке или дополнительных расходах на топливо. Указанная цена является окончательной.",
    comparisonTitle: "Детальное сравнение наших лодок без лицензии",
    comparisonIntro:
      "У нас 4 лодки без лицензии в порту Бланес, каждая со своим характером. Ознакомьтесь с таблицей, чтобы найти ту, которая лучше всего подходит для ваших планов.",
    comparisonBoatName: "Лодка",
    comparisonCapacity: "Вместимость",
    comparisonEngine: "Двигатель",
    comparisonBestFor: "Идеально для",
    comparisonPriceLow: "Цена 2ч (низкий)",
    comparisonPriceHigh: "Цена 2ч (высокий)",
    comparisonSolar450: "Загорать на просторной палубе",
    comparisonRemus450: "Семьи и пары (самая популярная)",
    comparisonAstec400: "Пары, лучшая цена на человека",
    comparisonAstec480: "Премиум с bluetooth",
    testimonialsTitle: "Что говорят наши клиенты",
    testimonial1Name: "Семья Гарсия, Мадрид",
    testimonial1Text:
      "Мы арендовали Remus 450 на день с детьми. Нас научили управлять за 10 минут, и мы стали на якорь в красивой бухте для снорклинга. Малыши не переставали прыгать в воду. Обязательно вернемся.",
    testimonial1Context: "Семья с 2 детьми, аренда на 4 часа в июле",
    testimonial2Name: "Лаура и Марк, Барселона",
    testimonial2Text:
      "Мы вышли на закате на Solar 450, и это было незабываемо. Видеть Коста-Браву в золотистых тонах с моря, без шума мотора, на якоре перед скалами... Романтично и очень легко управлять.",
    testimonial2Context: "Пара, аренда на 2 часа на закате в сентябре",
    testimonial3Name: "Группа Хавьера, Сарагоса",
    testimonial3Text:
      "Нас было 4 друга, и мы взяли Astec 480 с bluetooth. Мы исследовали несколько бухт от Бланеса на юг, включили музыку и останавливались купаться в кристально чистой воде. Лучший план лета, без сомнений.",
    testimonial3Context: "Группа из 4 друзей, аренда на 6 часов в августе",
    testimonial4Name: "Сара, Лондон",
    testimonial4Text:
      "Я нервничала, потому что никогда не управляла лодкой, но команда Costa Brava Rent a Boat терпеливо все объяснила. Через 15 минут я уже плыла сама. Ощущение свободы на Средиземном море несравнимо.",
    testimonial4Context: "Туристка, первый раз на лодке, аренда на 3 часа в июне",
    faqSpeedQuestion: "Какую скорость развивают лодки без лицензии?",
    faqSpeedAnswer:
      "Лодки без лицензии с двигателем 15 л.с. развивают максимальную скорость около 12-15 узлов (примерно 22-28 км/ч). Это комфортная и безопасная скорость для прибрежного плавания, якорной стоянки в бухтах и неспешного наслаждения пейзажем.",
    faqChildrenQuestion: "Можно ли брать детей на лодку без лицензии?",
    faqChildrenAnswer:
      "Да, дети любого возраста могут быть на борту. Водитель должен быть не моложе 18 лет, но пассажиры могут быть любого возраста. Все наши лодки оснащены спасательными жилетами всех размеров, включая детские. Многие семьи выбирают наши лодки без лицензии именно за их устойчивость и безопасность.",
    faqDistanceQuestion: "На какое расстояние можно уплыть без лицензии из Бланеса?",
    faqDistanceAnswer:
      "Правила разрешают навигацию на расстояние до 2 морских миль (3,7 км) от побережья. Из порта Бланес это позволяет исследовать многочисленные бухты на север (в сторону Льорет-де-Мар) и на юг (в сторону Мальграт-де-Мар). За 2-3 часа можно посетить несколько бухт, остановиться для снорклинга и без спешки вернуться в порт.",
    faqCarnetQuestion: "Нужны ли права для аренды лодки?",
    faqCarnetAnswer:
      "Нет, никакие права или морские сертификаты не нужны для наших лодок без лицензии до 15 л.с. Достаточно быть совершеннолетним (18+), иметь действительный документ и пройти наш 15-минутный инструктаж по безопасности перед отплытием. Никаких курсов, экзаменов и предварительных формальностей. Многие клиенты ищут нас как \"аренда лодки без прав\" или \"без сертификата\", это тот же продукт.",
    faqExperienceQuestion: "А если я никогда не управлял лодкой?",
    faqExperienceAnswer:
      "Это самый частый случай среди наших клиентов. Лодки без лицензии разработаны именно для людей без предыдущего опыта: интуитивное управление, маломощный мотор (15 л.с.), движение на 5 узлах (крейсерская скорость) и защищённая прибрежная зона. На 15-минутном инструктаже мы учим, как маневрировать в гавани, бросать якорь, пользоваться УКВ-радио и возвращаться к стоянке. На сегодняшний день ни у одного клиента не было трудностей с лодкой после инструктажа.",
    faqGroupSizeQuestion: "Сколько человек помещается в лодку без лицензии?",
    faqGroupSizeAnswer:
      "Наши 4 лодки без лицензии вмещают от 4 до 5 человек (взрослые и дети считаются одинаково). Remus 450 идеальна для пар или небольших семей, а Solar 450, Remus 450 II и Astec 480 вмещают до 5 человек. Если вам нужно 6 или 7 мест, посмотрите лодки с лицензией (Mingolla Brava 19, Trimarchi 57S, Pacific Craft 625) или нашу Частную экскурсию со шкипером. Цена — за лодку, а не за человека, поэтому чем больше людей, тем дешевле на каждого.",
    faqWhichBoatQuestion: "Какой лодкой я могу управлять без лицензии?",
    faqWhichBoatAnswer:
      "В Испании вы можете без каких-либо прав управлять судном длиной до 5 метров с двигателем до 15 л.с. (11 кВт) согласно Королевскому указу 875/2014. Наши 4 лодки без лицензии (Solar 450, Remus 450, Remus 450 II и Astec 480) соответствуют этому пределу: до 5 человек, топливо включено и без прав. Нужно только быть старше 18 лет и пройти 15-минутный инструктаж перед отплытием.",
    faqPriceQuestion: "Сколько стоит аренда лодки без лицензии на час?",
    faqPriceAnswer:
      "Цены начинаются от 85€/час с включённым топливом. Мы работаем по временным интервалам: 1 час от 85€, 2 часа от 135€ и полдня (4 часа) от 180€ в низкий сезон. В высокий сезон и по выходным тарифы выше. Никаких комиссий платформы и доплат за топливо: цена, которую вы бронируете, — окончательная.",
    faqWeatherQuestion: "Что если будет плохая погода?",
    faqWeatherAnswer:
      "Если мы отменяем выход из-за непогоды, вы выбираете: новая дата без доплат, ваучер на уплаченную сумму сроком на 12 месяцев или полный возврат деньгами. Критерий объективный: официальное прибрежное предупреждение AEMET для района на время вашей аренды, устойчивый ветер или порывы свыше 20 узлов либо решение нашего персонала по соображениям безопасности. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов, даже если мы бы вышли.",
    howToTitle: "Как арендовать лодку без лицензии в Бланесе (5 шагов)",
    howToIntro:
      "Арендовать лодку без лицензии в порту Бланес проще, чем кажется. Вот 5 шагов процесса — от бронирования до возврата — чтобы вы точно знали, чего ожидать в день выхода.",
    howToStep1Title: "1. Выберите лодку и время",
    howToStep1Text:
      "Ознакомьтесь с нашим флотом без лицензии (Solar 450, Remus 450, Remus 450 II и Astec 480) и выберите лодку, подходящую для вашей группы. Бронируйте через WhatsApp (+34 611 500 372) или с сайта, указав дату, время и количество человек. Подтверждаем доступность в течение 2 часов.",
    howToStep2Title: "2. Прибудьте в порт Бланес за 30 мин до выхода",
    howToStep2Text:
      "Наша база находится в порту Бланес (Жирона), доступна на машине из Барселоны (1 ч), Льорет-де-Мар (15 мин) или Тосса-де-Мар (30 мин). Бесплатная парковка в портовой зоне. Возьмите удостоверение личности или паспорт водителя (старше 18 лет) и залог 200€ (карта или наличные, возвращается полностью).",
    howToStep3Title: "3. Инструктаж по безопасности (15 минут)",
    howToStep3Text:
      "Перед отплытием наша местная команда учит вас управлять лодкой в гавани: запускать и останавливать двигатель, маневрировать на малой скорости, бросать якорь в бухте, пользоваться УКВ-радио и возвращаться к стоянке. Отвечаем на все вопросы. Предыдущий опыт не нужен: инструктаж рассчитан на новичков.",
    howToStep4Title: "4. Плывите по бухтам Коста-Бравы",
    howToStep4Text:
      "Выходите из порта Бланес с включённым топливом и свободным маршрутом в пределах 2 морских миль. Самые популярные бухты: Са-Паломера, Сант-Франсеск, Кала-Треумал, Санта-Кристина и Са-Боаделла, вплоть до пляжа Фенальс (Льорет-де-Мар). Вставайте на якорь где угодно, купайтесь, ныряйте с маской и возвращайтесь в своём темпе.",
    howToStep5Title: "5. Верните лодку и получите залог",
    howToStep5Text:
      "Вернитесь в порт Бланес в согласованное время. Наша команда осматривает лодку (5 мин) и, если всё в порядке, сразу возвращает залог 200€. Никаких лишних процедур, никаких скрытых комиссий. Цена, по которой вы бронировали, — окончательная.",
    howToDurationLabel: "Продолжительность процесса",
    howToDurationValue: "Бронирование 5 мин · инструктаж 15 мин · свободное плавание",
    howToCostLabel: "Цена от",
    howToCostValue: "85€/ч с включённым топливом",
    vsMarketplacesTitle: "Почему бронировать напрямую в Бланесе, а не через маркетплейс",
    vsMarketplacesIntro:
      "Некоторые маркетплейсы рекламируют лодки без лицензии на Коста-Браве от 55€/день. Звучит дёшево, но цена, которую вы видите, — не та, которую платите. Вот что меняется при прямом бронировании у нас по сравнению с платформой-посредником.",
    vsMarketplacesCol1: "Бронирование здесь (напрямую)",
    vsMarketplacesCol2: "Маркетплейсы-посредники",
    vsMarketplacesRow1Label: "Топливо",
    vsMarketplacesRow1Direct: "Включено в цену",
    vsMarketplacesRow1Market: "Оплачивается отдельно (обычно +25–50€)",
    vsMarketplacesRow2Label: "Комиссия платформы",
    vsMarketplacesRow2Direct: "0€: платите напрямую оператору",
    vsMarketplacesRow2Market: "5–15% от суммы",
    vsMarketplacesRow3Label: "Инструктаж по безопасности",
    vsMarketplacesRow3Direct: "Местная команда на 8 языках (es/en/fr/de/ca/nl/it/ru)",
    vsMarketplacesRow3Market: "Зависит от оператора, обычно только испанский",
    vsMarketplacesRow4Label: "Поддержка в день выхода",
    vsMarketplacesRow4Direct: "Прямой WhatsApp с командой в порту",
    vsMarketplacesRow4Market: "Поддержка по email маркетплейса, не оператора",
    vsMarketplacesRow5Label: "Отмена",
    vsMarketplacesRow5Direct: "Бесплатная смена даты при сроке от 7 дней",
    vsMarketplacesRow5Market: "Политика маркетплейса + тариф оператора",
    vsMarketplacesConclusion:
      "Итоговая цена через маркетплейс обычно на 20–35% выше заявленной, если прибавить топливо, комиссию и дополнения. Наши 85€/ч уже включают всё: топливо, оборудование, инструктаж, страхование гражданской ответственности и поддержку в порту.",
  },
  categoryLicensed: {
    heroTitle: "Аренда катеров без шкипера в Бланесе",
    heroSubtitle: "За штурвалом до Тосса-де-Мар с вашей Licencia de Navegación, от {price} EUR за 2 часа.",
    heroSecondaryCta: "Нет прав? Экскурсия с капитаном",
    heroImageAlt: "Катер в бирюзовой воде у крепостных стен Тосса-де-Мар",
    heroDescription:
      "Три катера с лицензией мощностью от 80 до 115 л.с. в порту Бланес. Вы за штурвалом с испанским удостоверением Licencia de Navegación (LN) или эквивалентными иностранными правами, которые мы проверяем онлайн до вашего выхода в море. От 175 EUR за 2 часа.",
    badgeLicense: "Достаточно Licencia de Navegación",
    badgePower: "80-115 л.с.",
    badgeCapacity: "6-7 человек",
    whatAreTitle: "Что такое катер с лицензией?",
    advancedNavigation: "Больше мощности, больше радиус",
    advancedNavigationDesc:
      "На наших катерах стоят моторы от 80 до 115 л.с. против 15 л.с. у лодки для начинающих. Это даёт настоящую крейсерскую скорость и доступ к бухтам, до которых маленькая лодка просто не дойдёт.",
    greaterFreedom: "Курс выбираете вы",
    greaterFreedomDesc:
      "Без шкипера на борту план составляете вы сами, в пределах зоны, которую разрешают ваши права: выйти пораньше и встать на якорь почти в одиночестве в Санта-Кристине, пообедать напротив Фенальса или к середине утра оказаться в Тоссе.",
    professionalEquipment: "Полное оснащение",
    professionalEquipmentDesc:
      "Сертифицированное спасательное оборудование, тент от солнца, душ и трап для купания. Каждый катер проверяется между выходами, а перед отплытием мы разбираем с вами управление на техническом инструктаже.",
    superiorPerformance: "Рассчитаны на целый день",
    superiorPerformanceDesc:
      "6 и 7 мест и запас хода на весь день: это выбор компаний и семей, которым нужен настоящий маршрут, по часам, на полдня или на полный день.",
    synonymsTitle: "Катер, моторная лодка или судно с лицензией? Это одно и то же",
    synonymsBody:
      "На Коста-Браве их называют всеми тремя словами: катер, моторная лодка или судно с лицензией. Это моторные суда мощностью более 15 л.с., для которых нужны судоводительские права. А аренда без шкипера означает ровно то, что и звучит: наёмного шкипера на борту нет, потому что шкипер, это вы.",
    routeTitle: "От Бланеса до Тоссы за штурвалом: маршрут",
    routeIntro:
      "Вы выходите из порта Бланес и через четверть часа оказываетесь напротив Льорет-де-Мар. Дальше побережье открывается чередой бухт до залива Тосса-де-Мар с крепостью над морем: 30-45 минут пути на любом из наших катеров.",
    routeStopLloret: "Льорет-де-Мар и пляж Фенальс: в 15 минутах от порта",
    routeStopSantaCristina:
      "Кала-Санта-Кристина и Кала-Треумал: спокойная якорная стоянка между Бланесом и Льоретом",
    routeStopCanyelles: "Кала-Каньельес: последняя остановка перед участком скал в сторону Тоссы",
    routeStopTossa: "Тосса-де-Мар: залив со средневековой крепостью, 30-45 минут за штурвалом",
    requirementsTitle: "Требования и удостоверения",
    acceptedLicenses: "Принимаемые удостоверения",
    licenciaNavegacion:
      "Licencia de Navegación (LN): минимальное удостоверение, его достаточно для всего нашего флота",
    per: "PER (Patrón de Embarcaciones de Recreo)",
    pnb: "PNB (Patrón de Navegación Básica)",
    yachtCaptain: "Capitán de Yate (капитан яхты)",
    icc: "ICC (международный сертификат)",
    euEquivalent: "Эквивалентные удостоверения ЕС",
    verifierLead: "Права выданы в другой стране? Проверьте их здесь за 30 секунд:",
    additionalRequirements: "Дополнительные требования",
    minAge: "Минимальный возраст: 18 лет",
    validId: "Действующий документ, удостоверяющий личность",
    validLicense: "Действующее судоводительское удостоверение (привезите оригинал)",
    deposit: "Залог: 500€ (возвращается)",
    technicalBriefing: "Технический инструктаж включён",
    fleetTitle: "Наш флот с лицензией",
    comparisonTitle: "Какой катер выбрать? Быстрое сравнение",
    comparisonIntro:
      "Все три выходят из порта Бланес и управляются с удостоверением Licencia de Navegación. Отличаются мощность, число мест и характер: таблица сводит это вместе с ценой за 2 часа по сезонам.",
    comparisonBoatName: "Катер",
    comparisonCapacity: "Мест",
    comparisonEngine: "Двигатель",
    comparisonBestFor: "Идеально для",
    comparisonPriceLow: "2 ч, низкий сезон",
    comparisonPriceHigh: "2 ч, август",
    comparisonMingolla: "Первый катер: манёвренный, простой и самый доступный по цене",
    comparisonTrimarchi: "Итальянский спортивный характер для динамичных маршрутов",
    comparisonPacific: "Компании до 7 человек: самый большой и устойчивый из трёх",
    regulationTitle: "Что говорит законодательство",
    regulationIntro:
      "С момента вступления в силу королевского указа RD 875/2014 для управления прогулочным судном мощностью более 15 л.с. нужны официальные судоводительские права. Все три наших катера превышают этот порог, поэтому для аренды без шкипера потребуется действующее удостоверение: с Licencia de Navegación вам уже доступен весь наш флот.",
    regulationForeign:
      "Если ваши права выданы в другой стране ЕЭЗ, действует европейский принцип взаимного признания; международный сертификат ICC мы тоже принимаем. Привезите оригинал в день выхода вместе с документом, удостоверяющим личность.",
    regulationFuelDeposit:
      "Топливо не включено: оно оплачивается отдельно по фактическому расходу. Залог составляет 500 EUR и возвращается по окончании аренды, если судно вернулось в том же состоянии, в каком вышло.",
    howToTitle: "Как арендовать катер без шкипера в Бланесе",
    howToIntro:
      "От первого сообщения до выхода в море пять шагов, и ни на одном не нужна онлайн-оплата: вы бронируете, проверяете свои права и платите в порту в день выхода.",
    howToStep1Title: "Выберите катер и время",
    howToStep1Text:
      "Сравните три катера в таблице и решите, на сколько часов выходите: 2 часа, полдня или полный день. Напишите нам в WhatsApp или забронируйте на сайте.",
    howToStep2Title: "Проверьте свои права",
    howToStep2Text:
      "Воспользуйтесь онлайн-проверкой на этой странице: выбираете страну и тип удостоверения и сразу видите, подходит ли оно. Испанская Licencia de Navegación покрывает весь флот.",
    howToStep3Title: "Приезжайте в порт Бланес",
    howToStep3Text:
      "В день выхода привезите оригинал удостоверения, документ, удостоверяющий личность, и залог 500 EUR. Аренда оплачивается в порту, без онлайн-платежей.",
    howToStep4Title: "Инструктаж и курс на Тоссу",
    howToStep4Text:
      "За несколько минут мы разберём с вами судно и зону плавания, и вы выходите за штурвалом: Льорет в 15 минутах, Тосса-де-Мар в 30-45.",
    howToStep5Title: "Верните катер и заберите залог",
    howToStep5Text:
      "Возвращайтесь в согласованное время, мы рассчитаем топливо по фактическому расходу и сразу вернём залог, если всё в порядке.",
    vsMarketplacesTitle: "Бронировать напрямую или через платформу",
    vsMarketplacesIntro:
      "Наши катера есть и на порталах аренды. Судно и порт те же самые; меняется то, с кем вы общаетесь до выхода и во время него.",
    vsMarketplacesCol1: "Напрямую у нас",
    vsMarketplacesCol2: "Через платформу",
    vsMarketplacesRow1Label: "С кем вы общаетесь",
    vsMarketplacesRow1Direct:
      "С владельцами судов в WhatsApp, от первого сообщения до передачи катера",
    vsMarketplacesRow1Market: "С чатом портала и его сроками ответа",
    vsMarketplacesRow2Label: "Ваши иностранные права",
    vsMarketplacesRow2Direct: "Проверяем онлайн ещё до бронирования",
    vsMarketplacesRow2Market: "Проверяются в день выхода уже в порту",
    vsMarketplacesRow3Label: "Гарантия на случай непогоды",
    vsMarketplacesRow3Direct: "Опция: отменяете сами с полным возвратом, если прогноз накануне плохой",
    vsMarketplacesRow3Market: "По условиям конкретного портала",
    vsMarketplacesRow4Label: "Перенос даты",
    vsMarketplacesRow4Direct:
      "Бесплатно, если предупредить не позднее чем за 7 дней, напрямую с нами",
    vsMarketplacesRow4Market: "Оформляется через посредника",
    vsMarketplacesConclusion:
      "То же судно и тот же порт: при прямом бронировании вы говорите с теми, кто передаст вам катер, права проверяются ещё до приезда, и можно добавить Гарантию на случай непогоды.",
    faqSinPatronQuestion: "Можно ли арендовать судно без шкипера на Коста-Браве?",
    faqSinPatronAnswer:
      "Да. Все три наших катера сдаются без шкипера: шкипер, это вы, с действующей Licencia de Navegación или любым более высоким удостоверением. А если вы предпочитаете не вставать за штурвал, у нас есть частная экскурсия с профессиональным шкипером.",
    faqTossaQuestion: "Смогу ли я сам дойти из Бланеса до Тосса-де-Мар?",
    faqTossaAnswer:
      "Да. Из порта Бланеса до залива Тосса-де-Мар можно дойти за 30-45 минут на любом из наших катеров с лицензией.",
    faqLanchaQuestion: "Какие катера можно арендовать в Бланесе и на сколько человек?",
    faqLanchaAnswer:
      "Три катера мощностью от 80 до 115 л.с.: Mingolla Brava 19 на 6 человек, Trimarchi 57S на 7 и Pacific Craft 625 на 7. Все выходят из порта Бланес по часам, на полдня или на полный день.",
    faqTitulacionQuestion:
      "Какое минимальное удостоверение нужно? Достаточно ли Licencia de Navegación?",
    faqTitulacionAnswer:
      "Да, Licencia de Navegación (в Испании её называют titulín) достаточно для всего нашего флота с лицензией. Подойдут также PNB, PER и любое более высокое удостоверение, а также эквиваленты из стран ЕС.",
    faqForeignLicenseQuestion: "Подойдут ли мои иностранные права (Permis Cotier, SBF See, ICC)?",
    faqForeignLicenseAnswer:
      "Да, мы принимаем эквивалентные иностранные удостоверения: французский Permis Cotier, немецкий SBF See, международный ICC и аналоги из стран ЕЭЗ. Проверьте своё в онлайн-сервисе на этой странице и привезите оригинал в день выхода.",
    faqPriceQuestion: "Сколько стоит аренда катера по часам в Бланесе?",
    faqPriceAnswer:
      "От 175 EUR за 2 часа в низкий сезон и от 210 EUR в августе, в зависимости от катера. Для полудня и полного дня действуют свои сезонные тарифы: подробности в таблице сравнения на этой странице и на странице цен. Топливо оплачивается отдельно.",
    faqFuelQuestion: "Входит ли топливо в стоимость на судах с лицензией?",
    faqFuelAnswer:
      "Нет. На катерах с лицензией топливо оплачивается отдельно, по фактическому расходу за выход. Страхование и спасательное оборудование включены всегда.",
    faqDepositQuestion: "Как работает залог в 500 евро?",
    faqDepositAnswer:
      "Он вносится в день выхода и возвращается полностью, когда катер сдаётся в том же состоянии, в каком вышел. Есть и дополнительная опция уменьшенного залога, если вы предпочитаете заморозить меньшую сумму.",
    faqWeatherQuestion: "Что будет, если в день аренды испортится погода?",
    faqWeatherAnswer:
      "Дату можно поменять бесплатно не позднее чем за 7 дней до выхода. Если мы отменяем выход из-за непогоды, вы выбираете новую дату, ваучер на 12 месяцев или возврат деньгами. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом, если прогноз накануне даёт прибрежное предупреждение или ветер от 15 узлов.",
    faqCrossLinkLabel: "Смотреть катера с лицензией",
    crossLinkFromFree: "Есть права? Катера от 80 до 115 л.с. до самой Тоссы",
    linksTitle: "Продолжайте изучать",
    linksBlanes: "Порт Бланес: точка отправления",
    linksTossa: "Аренда лодки в Тосса-де-Мар",
    linksBlogTossa: "Маршрут из Бланеса в Тоссу шаг за шагом",
    linksPricing: "Цены по сезонам и длительности",
    linksNoLicense: "Нет прав? Выходите в море с капитаном",
    linksSkipper: "Предпочитаете шкипера? Частная экскурсия с капитаном",
    ctaTitle: "Права есть? Катер ждёт вас в Бланесе",
    ctaDescription:
      "Напишите дату, количество часов и сколько вас будет, и мы сразу подтвердим доступность. Без онлайн-оплаты: бронируете в WhatsApp, платите в порту.",
    ctaButton: "Забронировать катер",
  },
  blogPage: {
    title: "Блог о мореплавании",
    subtitle:
      "Путеводители, советы и направления, чтобы максимально насладиться вашим морским опытом на Коста-Браве",
    breadcrumbHome: "Главная",
    breadcrumbBlog: "Блог",
    article: "статья",
    articles: "статей",
    inCategory: "в категории",
    filterPlaceholder: "Фильтр по категории",
    allCategories: "Все категории",
    searchPlaceholder: "Поиск статей",
    noArticles: "В этой категории нет статей",
    errorTitle: "Ошибка при загрузке статей",
    errorDescription: "Не удалось загрузить статьи блога. Пожалуйста, попробуйте позже.",
    retry: "Повторить",
    prevPage: "Предыдущая страница",
    nextPage: "Следующая страница",
    goToPage: "Перейти на страницу",
    featuredArticle: "Рекомендуемое",
    readMore: "Читать статью",
    minRead: "мин чтения",
    ctaBanner: "Уже знаете какую лодку хотите? Бронируйте от 75\u20AC/ч",
    ctaBannerButton: "Забронировать",
  },

  // Único superviviente del popup de salida, borrado en jul-2026 junto con el
  // código de descuento que anunciaba y que no existía en la base de datos:
  // este texto lo usa el botón del quiz de FleetSection.
  exitIntent: {
    quizCta: "Найти мою лодку",
  },
  socialProof: {
    googleReviews: "в Google",
    happyCustomers: "довольных клиентов",
    since2020: "С 2020 года в Бланесе",
  },

  comparison: {
    title: "\u0415\u0441\u0442\u044C \u043B\u0438 \u0443 \u0432\u0430\u0441 \u043F\u0440\u0430\u0432\u0430 \u043D\u0430 \u043B\u043E\u0434\u043A\u0443?",
    subtitle: "\u0422\u0440\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u0430 \u0432\u044B\u0439\u0442\u0438 \u0432 \u043C\u043E\u0440\u0435 \u0438\u0437 \u043F\u043E\u0440\u0442\u0430 \u0411\u043B\u0430\u043D\u0435\u0441 \u2014 \u0441 \u043F\u0440\u0430\u0432\u0430\u043C\u0438 \u0438\u043B\u0438 \u0431\u0435\u0437.",
    withLicense: "\u0414\u0430, \u0435\u0441\u0442\u044C",
    withLicenseDesc: "\u0412\u044B \u0437\u0430 \u0448\u0442\u0443\u0440\u0432\u0430\u043B\u043E\u043C. \u0411\u043E\u043B\u044C\u0448\u0435 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438, \u0431\u043E\u043B\u044C\u0448\u0435 \u0434\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0443\u0440\u0441 \u0434\u043E \u0422\u043E\u0441\u0441\u0430-\u0434\u0435-\u041C\u0430\u0440.",
    licenseRequired: "\u0414\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0431\u0430\u0437\u043E\u0432\u043E\u0439 Licencia de Navegaci\u00F3n",
    licenseFeature1: "\u041C\u043E\u0449\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u0434\u043E {maxHP} \u043B.\u0441.",
    licenseFeature2: "\u0414\u043E 7 \u043C\u0435\u0441\u0442 \u0438 \u0431\u043E\u043B\u044C\u0448\u0430\u044F \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u043E\u0441\u0442\u044C",
    licenseFeature3: "\u0422\u043E\u0441\u0441\u0430-\u0434\u0435-\u041C\u0430\u0440 \u0437\u0430 30-45 \u043C\u0438\u043D\u0443\u0442",
    licenseFeature4: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0435 \u043F\u0440\u0430\u0432\u0430 \u043E\u043D\u043B\u0430\u0439\u043D",
    titulin: "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442, \u0445\u043E\u0447\u0443 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C",
    titulinDesc:
      "Titulín — базовое судоводительское удостоверение. С ним вы управляете нашими катерами с лицензией, а выдают его аккредитованные морские школы.",
    titulinBadge: "Получают за 1 день, без экзамена",
    titulinFeature1: "2 \u0447\u0430\u0441\u0430 \u0442\u0435\u043E\u0440\u0438\u0438 \u0438 4 \u043D\u0430 \u0431\u043E\u0440\u0442\u0443",
    titulinFeature2: "Без экзамена, физические права примерно через 2 недели",
    titulinFeature3: "\u041D\u0435 \u0438\u0441\u0442\u0435\u043A\u0430\u044E\u0442, \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u043F\u043E \u0432\u0441\u0435\u0439 \u0418\u0441\u043F\u0430\u043D\u0438\u0438",
    titulinFeature4: "Покрывает наши три катера с лицензией",
    titulinCta: "\u041A\u0430\u043A \u044D\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442",
    captained: "\u041D\u0435\u0442, \u0438 \u044F \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u044E \u043D\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C",
    captainedDesc:
      "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u043E\u0442\u0432\u0435\u0437\u0451\u0442 \u0432\u0430\u0441 \u043A \u0431\u0443\u0445\u0442\u0430\u043C \u0438 \u043C\u043E\u0440\u0441\u043A\u0438\u043C \u043F\u0435\u0449\u0435\u0440\u0430\u043C \u043C\u0435\u0436\u0434\u0443 \u0411\u043B\u0430\u043D\u0435\u0441\u043E\u043C \u0438 \u0422\u043E\u0441\u0441\u0430, \u043F\u043E\u043A\u0430 \u0432\u044B \u043E\u0442\u0434\u044B\u0445\u0430\u0435\u0442\u0435.",
    captainedBadge: "\u0411\u0435\u0437 \u043F\u0440\u0430\u0432 \u0438 \u043E\u043F\u044B\u0442\u0430",
    captainedFeature1: "\u041F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u043D\u0430 \u0431\u043E\u0440\u0442\u0443",
    captainedFeature2: "\u041D\u0438\u043A\u043E\u043C\u0443 \u043D\u0430 \u0431\u043E\u0440\u0442\u0443 \u043D\u0435 \u043D\u0443\u0436\u043D\u044B \u043F\u0440\u0430\u0432\u0430",
    captainedFeature3: "\u0414\u043E 6 \u0447\u0435\u043B\u043E\u0432\u0435\u043A, \u0441 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u043E\u0439 \u043D\u0430 \u043A\u0443\u043F\u0430\u043D\u0438\u0435",
    captainedFeature4: "\u041D\u043E\u0432\u044B\u0439 \u0437\u0430\u043A\u043E\u043D \u0435\u0451 \u043D\u0435 \u0437\u0430\u0442\u0440\u0430\u0433\u0438\u0432\u0430\u0435\u0442",
    captainedCta: "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u043A\u0441\u043A\u0443\u0440\u0441\u0438\u044E",
    licenseFreeBannerTitle: "\u0415\u0449\u0451 \u043D\u0435\u0442 \u043F\u0440\u0430\u0432? \u0414\u043E 30 \u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F 2026 \u0433\u043E\u0434\u0430",
    licenseFreeBannerBody:
      "RD 1188/2025 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u0440\u0430\u0432\u0430 \u043E\u0442 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0430\u0440\u0435\u043D\u0434\u0430\u0442\u043E\u0440\u0430 \u0441 1 \u043E\u043A\u0442\u044F\u0431\u0440\u044F 2026 \u0433\u043E\u0434\u0430. \u0414\u043E \u044D\u0442\u043E\u0433\u043E \u043D\u0430\u0448\u0438 \u043B\u043E\u0434\u043A\u0438 \u0431\u0435\u0437 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438 \u0441\u0434\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043A \u0432\u0441\u0435\u0433\u0434\u0430, \u0442\u043E\u043F\u043B\u0438\u0432\u043E \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E.",
    licenseFreeBannerCta: "\u041B\u043E\u0434\u043A\u0438 \u0431\u0435\u0437 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438",
    fromPrice: "От",
    compare: "Сравнить лодки",
    tableCapacity: "Вместимость",
    tableLicense: "Лицензия",
    tableEngine: "Двигатель",
    tableDuration: "Продолжительность",
    tablePriceFrom: "Цена от",
    tablePricePerPerson: "Цена/чел. от",
    tableRating: "Рейтинг",
    tableFuelIncluded: "Топливо включено",
    tableYes: "Да",
    tableNo: "Нет",
    viewBoats: "Посмотреть лодки",
    viewAll: "Посмотреть все",
  },

  socialProofToast: {
    booked: "Забронировал(а)",
    forPeople: "для {n} человек",
    from: "из",
    minutesAgo: "{n} мин. назад",
    hoursAgo: "{n}ч назад",
    daysAgo: "{n} дн. назад",
    recently: "Недавно",
  },

  pricing: {
    save: "Экономия",
    highSeason: "Высокий сезон",
    depositLabel: "Залог",
    depositRefundable: "возвращаемый",
    payAtPort: "Оплачивается и возвращается в порту",
  },

  priceSummary: {
    base: "Базовая",
    extras: "Доп. услуги",
    discount: "Скидка",
    total: "Итого",
    seeDetails: "Подробнее",
  },

  recommendation: {
    howManyPeople: "Сколько вас человек?",
    people: "человек",
    recommendedForYou: "Рекомендовано для вас",
    bestFor: "Идеально для {n} человек",
    all: "Все",
    licenseFilter: "Лицензия",
    withoutLicense: "Лицензия не нужна",
    withLicense: "Лицензия обязательна",
  },

  boatQuiz: {
    dialogTitle: "Тест: найдите свою лодку",
    title: "Найдите свою идеальную лодку",
    subtitle: "Ответьте на 3 вопроса, и мы порекомендуем идеальную лодку",
    q1: "Сколько вас человек?",
    q1options: ["2 человека", "3-4 человека", "5 человек", "6+ человек"],
    q2: "Сколько времени вы хотите плавать?",
    q2options: ["1-2 часа", "3-4 часа (полдня)", "6-8 часов (целый день)"],
    q3: "Какой у вас бюджет?",
    q3options: ["Экономный", "Средний (100-200€)", "Без ограничений"],
    result: "Ваша идеальная лодка...",
    bestMatch: "Лучший выбор",
    alsoConsider: "Также рассмотрите",
    bookNow: "Забронировать",
    viewDetails: "Подробнее",
    back: "Назад",
    restart: "Начать заново",
    people: "человек",
    noMatchTitle: "Точное совпадение не найдено",
    noMatchCta: "Напишите нам в WhatsApp",
    reasons: {
      "astec-400": "Идеально для пар. Лучшая цена за человека во всём флоте.",
      "solar-450": "Большой солярий для загара. Идеально для отдыха в бухтах.",
      "remus-450": "Устойчивая и простая в управлении. Отлично для семей.",
      "remus-450-ii":
        "Сестра Remus 450, готова, когда первая забронирована. Та же устойчивость, тот же план.",
      "astec-480": "Премиум-вариант без лицензии. Bluetooth и больше места.",
      "mingolla-brava-19": "Просторная для групп. Душ и обеденный стол на борту.",
      "trimarchi-57s": "Мощная и быстрая. Доходит до Тосса-де-Мар за 30 минут.",
      "pacific-craft-625": "Самая большая, роскошная и оснащённая. Для непревзойдённого отдыха.",
      "excursion-privada":
        "Целый день без забот. Профессиональный шкипер, тайные бухты и максимальный комфорт.",
    },
  },

  reviewSummary: {
    title: "Сводка бронирования",
    modify: "Изменить",
    modifyShort: "Изменить",
    schedule: "Время",
  },

  endowment: {
    yourTripIn: "Ваша поездка на {boat}",
    customizeExperience: "Настройте ваш опыт",
    confirmYourBooking: "Подтвердите ваше бронирование",
    yourPrice: "Ваша цена",
    yourTrip: "Ваша поездка",
    yourExperience: "Ваш опыт",
    confirmStep: "Подтвердить",
    yourBoat: "Ваш {boat}",
  },

  homeHowTo: {
    name: "Как арендовать лодку в Бланесе, Коста-Брава",
    description: "Пошаговое руководство по аренде лодки в Бланесе: проверьте удостоверение, выберите лодку и забронируйте.",
    steps: [
      { name: "Проверьте удостоверение", text: "Licencia de Navegación достаточно для всего флота с правами, а равноценные иностранные удостоверения (ICC, Permis Côtier, SBF See) мы бесплатно проверяем онлайн перед бронированием. Без удостоверения забронируйте частную экскурсию со шкипером, для неё оно не нужно." },
      { name: "Выберите лодку", text: "Катера мощностью 80-115 л.с., которыми вы управляете сами, или частная экскурсия с профессиональным шкипером. Топливо оплачивается отдельно." },
      { name: "Выберите дату и время", text: "Выберите дату, время начала и продолжительность. Доступно с апреля по октябрь, 09:00-20:00." },
      { name: "Подтвердите бронирование", text: "Бронируйте через WhatsApp (+34 611 500 372) или на сайте. Если управляете сами, возьмите оригинал удостоверения в день выхода." },
      { name: "Инструктаж и в путь", text: "Инструктаж по безопасности в порту Бланеса, затем свободный маршрут к бухтам и до Тосса-де-Мар." },
    ],
  },
  faqPreview: {
    title: "Часто задаваемые вопросы",
    subtitle: "Ответы, которые вы ищете, без мелкого шрифта",
    viewAll: "Посмотреть все часто задаваемые вопросы",
    items: [
      {
        id: "normativa2026",
        question: "\u041F\u0440\u0430\u0432\u0434\u0430 \u043B\u0438, \u0447\u0442\u043E \u0432 2026 \u0433\u043E\u0434\u0443 \u0430\u0440\u0435\u043D\u0434\u0430 \u043B\u043E\u0434\u043E\u043A \u0431\u0435\u0437 \u043B\u0438\u0446\u0435\u043D\u0437\u0438\u0438 \u0437\u0430\u043A\u0430\u043D\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F?",
        answer:
          "Да, закон изменился: RD 1188/2025 с 1 октября 2026 года требует морское удостоверение для аренды любого моторного судна, и с этой даты мы больше не сдаём лодки без лицензии. Достаточно Licencia de Navegación (titulín), однодневного курса без экзамена, или любого более высокого либо равноценного иностранного удостоверения. Экскурсии с капитаном это не касается: там судном управляет профессионал.",
      },
      {
        id: "titulin",
        question: "\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 titul\u00EDn \u0438 \u043A\u0430\u043A \u0435\u0433\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C?",
        answer:
          "Titulín: это Licencia de Navegación, самое быстрое морское удостоверение в Испании. Получается за один день: 2 часа теории и 4 часа практики на борту, без экзамена, и не истекает. Позволяет управлять судами до 6 метров, днём и до 2 миль от укрытия: в нашем флоте это Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625.",
      },
      {
        id: "precios",
        question: "Каковы цены на аренду?",
        answer:
          "Лодки с лицензией от {licBaja2h}€ за 2 часа в низкий сезон, без топлива (2ч, 4ч, 8ч). Частная экскурсия с капитаном от {excursionBaja2h}€ за 2 часа. Цены зависят от сезона (июль/август) и лодки.",
      },
      {
        id: "sin-licencia",
        question: "\u041C\u043E\u0433\u0443 \u043B\u0438 \u044F \u0430\u0440\u0435\u043D\u0434\u043E\u0432\u0430\u0442\u044C \u043B\u043E\u0434\u043A\u0443 \u0431\u0435\u0437 \u043C\u043E\u0440\u0441\u043A\u0438\u0445 \u043F\u0440\u0430\u0432?",
        answer:
          "С 1 октября 2026 года нет: RD 1188/2025 требует удостоверение от каждого арендатора моторной лодки. Licencia de Navegación (titulín) получается за один день, без экзамена, в лицензированной морской школе. Если вы не хотите получать права, экскурсия с капитаном их не требует.",
      },
      {
        id: "incluye",
        question: "Что входит в стоимость?",
        answer:
          "Все аренды включают: оборудованную лодку, спасательные жилеты, набор безопасности, якорь, лестницу для купания, инструкции по управлению и базовую страховку. Топливо оплачивается отдельно по расходу.",
      },
      {
        id: "cancelacion",
        question: "Какова политика отмены?",
        answer:
          "Бесплатный перенос даты за 7 дней до выхода (при наличии мест). Если мы отменяем выход из-за непогоды, вы выбираете между новой датой без доплат, ваучером на уплаченную сумму сроком на 12 месяцев и полным возвратом деньгами. С оформленной Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если накануне AEMET прогнозирует прибрежное предупреждение или ветер от 15 узлов на ваш интервал, даже если выход был бы возможен. Вне этих случаев подтверждённые бронирования с предоплатой деньгами не возвращаются.",
      },
      {
        id: "mal-tiempo",
        question: "Что будет при плохой погоде?",
        answer:
          "Если мы отменяем выход из-за непогоды, вы выбираете: новая дата без доплат, ваучер на уплаченную сумму сроком на 12 месяцев или полный возврат деньгами. Критерий объективный: официальное прибрежное предупреждение AEMET для района на время вашей аренды, устойчивый ветер или порывы свыше 20 узлов либо решение нашего персонала по соображениям безопасности. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов, даже если мы бы вышли.",
      },
      {
        id: "experiencia",
        question: "Нужен ли предыдущий опыт?",
        answer:
          "Никакого опыта, кроме titulín, в который входит практика, не нужно. Перед выходом мы проводим полный инструктаж по лодке (10-15 мин), а если вы не хотите стоять у штурвала, выходите в море с капитаном.",
      },
      {
        id: "comida-bebida",
        question: "Можно ли брать еду и напитки?",
        answer:
          "Конечно! Вы можете взять свою еду, напитки и закуски. На борту есть холодильник. Мы только просим не использовать стеклянную посуду в целях безопасности.",
      },
      {
        id: "fianza",
        question: "Что такое залог и когда он возвращается?",
        answer:
          "Залог, это гарантийный депозит (200-500€ в зависимости от лодки), который вносится в порту перед выходом и полностью возвращается по возвращении, если лодка в хорошем состоянии.",
      },
      {
        id: "equipamiento-seguridad",
        question: "Какое оборудование безопасности включено?",
        answer:
          "Все наши лодки оснащены спасательными жилетами для всех пассажиров, аптечкой первой помощи, огнетушителем, якорем и сигнальным набором согласно нормативам.",
      },
      {
        id: "descuentos",
        question: "Есть ли скидки для групп или раннего бронирования?",
        answer:
          "Цена, которую вы видите, окончательная: мы не используем промокоды. Аренда на целый день выходит дешевле в пересчёте на час, чем на полдня, а для больших групп мы подготовим расчёт в WhatsApp.",
      },
      {
        id: "hasta-donde",
        question: "Как далеко можно заплыть?",
        answer:
          "На север до Сан-Фелиу-де-Гишольс, на юг без ограничений. Рекомендуем бухты Са Форканера, Кала Бона и Кала Сан Франсеск.",
      },
    ],
  },


  holdCountdown: {
    reserved: "Ваша лодка забронирована на",
    expired: "Ваша бронь истекла",
    selectAnother: "Пожалуйста, выберите другое время",
    hurry: "Поторопитесь",
    expiredSoft:
      "Ваш выбор мог измениться. Вы можете продолжить, но мы рекомендуем проверить доступность.",
    verifyButton: "Проверить",
  },

  scarcity: {
    soldOutToday: "Распродано сегодня",
    onlyXSlots: "Только {count} мест сегодня",
    availableToday: "Доступно сегодня",
  },


  confirmation: {
    title: "Запрос на бронирование успешно отправлен",
    responseTime: "Отвечаем в WhatsApp за 2 часа",
    summary: "Сводка вашего запроса",
    labels: {
      boat: "Лодка",
      date: "Дата",
      time: "Время",
      duration: "Длительность",
      people: "Человек",
      price: "Цена",
    },
    copyError: "Ошибка копирования",
    copyErrorDescription: "Не удалось скопировать в буфер обмена.",
    copyCode: "Скопировать код",
    checklist: "Что взять с собой",
    checklistItems: [
      "Солнцезащитный крем и кепку",
      "Полотенце",
      "Воду и закуски",
      "Водонепроницаемую камеру или чехол для телефона",
      "Теплую одежду (в море может быть прохладно)",
    ],
    whatsNext: "Следующие шаги",
    whatsNextSteps: [
      "Вы получите подтверждение через WhatsApp в течение 2 часов",
      "За 24 часа: напоминание с инструкциями",
      "В день аренды: прибудьте в Puerto de Blanes",
    ],
    shareTitle: "Поделитесь своим приключением",
    shareWhatsApp: "Поделиться в WhatsApp",
    copyLink: "Копировать ссылку",
    shareWhatsAppMessage: "Я арендую лодку в Бланесе в Costa Brava Rent a Boat",
    repeatBooking: "Хотите повторить?",
    saveDiscount: "Сэкономьте 10% на следующем бронировании",
    discountCode: "Используйте код",
    linkCopied: "Ссылка скопирована",
    close: "Закрыть",
  },
  authority: {
    foreignLicenseVerified: "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0432\u0430\u0448\u0435 \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u043E\u0435 \u0443\u0434\u043E\u0441\u0442\u043E\u0432\u0435\u0440\u0435\u043D\u0438\u0435",
    yearsExperience: "7+ сезонов опыта",
    fullInsurance: "Страховка включена",
    happyCustomers: "5000+ довольных клиентов",
    fleetInsured: "Страхование ответственности и от несчастных случаев включено",
    zeroIncidents: "0 инцидентов безопасности",
    certifiedCaptains: "Сертифицированные капитаны",
    officialPort: "Официальный порт Бланес",
    registeredBusiness: "Зарегистрированная компания в Испании",
    maritimeInsurance: "Страхование ответственности и от несчастных случаев для пассажиров",
    gdprCompliant: "Соответствие GDPR",
  },
  reciprocity: {
    captainTip: "Совет капитана",
    captainTipText:
      "Если вы в первый раз, выберите лодку без лицензии на 4 часа утром. Море спокойнее, и у вас будет достаточно времени, чтобы исследовать 2-3 бухты.",
    whatToBring: "Что взять на борт",
    sunscreen: "Биоразлагаемый солнцезащитный крем (защитите море)",
    towels: "Полотенца и купальники",
    waterSnacks: "Вода и закуски",
    sunglasses: "Солнцезащитные очки с ремешком",
    camera: "Водонепроницаемая камера (GoPro)",
    freeGuideTitle: "Бесплатный гид по секретным бухтам",
    freeGuideSubtitle:
      "Получите наш гид с 10 лучшими бухтами Коста-Бравы, доступными только на лодке",
    sendFreeGuide: "Отправить бесплатный гид",
    freeGuideSent: "Гид отправлен! Проверьте вашу почту.",
  },
  notFound: {
    title: "Страница не найдена",
    description: "Страница, которую вы ищете, не существует или была перемещена",
    backHome: "Вернуться на главную",
  },
  cancelBooking: {
    tokenNotFound: "Токен отмены не найден",
  },

  a11y: {
    goToHomePage: "Перейти на главную страницу Costa Brava Rent a Boat",
    bookBoatNow: "Забронировать лодку сейчас",
    accessMyAccount: "Войти в мой аккаунт",
    openNavMenu: "Открыть меню навигации",
    closeNavMenu: "Закрыть меню навигации",
    mobileNavMenu: "Мобильное меню навигации",
    switchToLightMode: "Переключить на светлую тему",
    switchToDarkMode: "Переключить на тёмную тему",
    decreasePeople: "Уменьшить количество людей",
    increasePeople: "Увеличить количество людей",
    remove: "Удалить",
    bookingForm: "Форма бронирования",
    goBackToStep: "Вернуться к предыдущему шагу",
    continueToStep: "Перейти к следующему шагу",
    submitBookingWhatsApp: "Отправить запрос на бронирование через WhatsApp",
    sendingBooking: "Отправка запроса на бронирование…",
    openingWhatsApp: "Открываем WhatsApp",
    retry: "Повторить",
    sending: "Отправка…",
    maxPeople: "Не более {max} человек на одно бронирование.",
    minPeople: "Нужен хотя бы один человек.",
    filterByLicense: "Фильтр по лицензии на управление",
    phonePrefix: "Телефонный код",
    scrollToTop: "Наверх",
    close: "Закрыть",
    callPhone: "Позвонить по номеру",
    sendEmail: "Отправить email на",
    viewOnMap: "Посмотреть на Google Maps",
    checkWhatsApp: "Проверить наличие через WhatsApp",
    viewBoatDetails: "Посмотреть детали лодки",
    gridView: "Вид сеткой",
    reviewPrev: "Предыдущий отзыв",
    reviewNext: "Следующий отзыв",
    stepOf: "из",
    adminAccess: "Доступ администратора",
  },

  boatDescriptions: {
    "jetski-circuito":
      "Встаньте за руль гидроцикла на размеченной трассе у Бланеса. Идеальный способ попробовать адреналин джет-ски без лицензии: инструктаж по безопасности и спасательный жилет включены.",
    "jetski-excursion-monitor":
      "Пройдите Коста-Браву на гидроцикле в сопровождении дипломированного инструктора по маршруту из Бланеса в сторону Тосса-де-Мар вдоль бухт Бланеса и Льорета. Без лицензии, с инструктажем, жилетом и топливом на весь маршрут.",
    "solar-450":
      "Создана для любителей солнца. Мягкий солярий, самый просторный во всем флоте без лицензии: встаньте на якорь в бирюзовой бухте у Бланеса и отдыхайте как нигде больше. Лицензия не нужна, научим управлять за 15 минут. Топливо, страховка и спасательное оборудование включены.",
    "remus-450":
      "Самая популярная лодка Бланеса и первый выбор пар и семей с детьми. Тент Bi Mini закрывает всю лодку, защищая малышей от солнца, а устойчивость делает её идеальной для первого выхода в море. Рассчитана на 2-5 человек для спокойного дня в бухтах с кристально чистой водой. Научим управлять за 15 минут. Топливо, страховка и спасательное оборудование включены.",
    "remus-450-ii":
      "Та же модель, что и наша самая популярная лодка, с гарантированной доступностью даже в разгар августа. Идеальна, когда Remus 450 уже забронирована: тот же комфорт, та же устойчивость и тент Bi Mini, который так ценят семьи на Коста-Браве. Топливо, страховка и спасательное оборудование включены.",
    "astec-400":
      "Самый доступный вариант для пар и семей, которые хотят насладиться морем без лишних затрат. При 2-4 пассажирах цена на человека, самая низкая во всём флоте. Устойчивая, лёгкая в управлении, с тентом Bi Mini для защиты детей. Якоритесь в тихих бухтах у Бланеса, лицензия не требуется. Топливо, страховка и спасательное оборудование включены.",
    "astec-480":
      "Премиум-опыт без лицензии. 4,80 м, Bluetooth-колонки, мягкий солярий и двойной топливный бак, самая укомплектованная лодка без лицензии в Бланесе. Плывите к красивейшим бухтам Коста-Бравы под любимую музыку. Топливо, страховка и спасательное оборудование включены.",
    "trimarchi-57s":
      "110 л.с. итальянского дизайна для групп до 7 человек, которым нужны адреналин и комфорт в равных долях. Двойной солярий на носу и корме, стол для обеда на якоре в бухте и мощность, чтобы за минуты добраться до любой точки между Бланесом и Тосса-де-Мар. Лодка для тех, кто хочет скорости без компромиссов. Требуется испанское удостоверение Licencia de Navegación (LN) или выше.",
    "mingolla-brava-19":
      "Идеальный катер для изучения всего побережья: Ллорет-де-Мар за 15 минут, Тосса-де-Мар за полчаса. 80 л.с., GPS и эхолот позволяют добраться до бухт, недоступных другим лодкам. Пресноводный душ, Bluetooth и дуга из нержавеющей стали для водного спорта. Всё необходимое для путешествия по Коста-Браве. Требуется испанское удостоверение Licencia de Navegación (LN) или выше.",
    "pacific-craft-625":
      "Лучшее, что можно арендовать в Бланесе. 5,90 м по регистрации («625» — коммерческое название, а не размер), двигатель Yamaha 115 л.с. и роскошное пространство для 7 человек. Двойной солярий, обеденный стол на якоре, пресноводный душ и электронное управление. Для тех, кто не идёт на компромиссы и ищет самый полный морской опыт на Коста-Браве. Требуется Licencia de Navegación (LN) или выше.",
    "excursion-privada":
      "Вы просто наслаждаетесь, наш профессиональный шкипер отвезёт вас к секретным бухтам, морским пещерам и местам, недоступным пешком, между Бланесом и Тосса-де-Мар. Вы встанете на якорь в идеальной бухте дня, выбранной с учётом ветра и течений. Идеально для торжеств, юбилеев или семей, мечтающих об эксклюзивной частной экскурсии по Коста-Браве без забот.",
  },
  boatTeasers: {
    "jetski-circuito": "Размеченная трасса напротив Бланеса, инструктаж и жилет включены.",
    "jetski-excursion-monitor": "Маршрут на гидроцикле с инструктором из Бланеса в Тосса-де-Мар. Топливо включено.",
    "solar-450": "Самая большая мягкая солнечная палуба в флоте: встаньте на якорь в бухте и загорайте.",
    "remus-450": "Тент над всей лодкой и отличная устойчивость: идеально для семей с детьми.",
    "remus-450-ii": "Та же модель, что и Remus 450, с тентом и устойчивостью, если первая занята.",
    "astec-400": "Простая и устойчивая лодка на 2-4 человека, с тентом и самой низкой ценой на человека.",
    "astec-480": "Самая оснащённая в своём классе: bluetooth-музыка, мягкая палуба и двойной бак.",
    "trimarchi-57s": "110 л.с. и двойная солнечная палуба для группы до 7 человек, со столом для обеда на якоре.",
    "mingolla-brava-19": "80 л.с. с GPS и эхолотом: до Льорета 15 минут, до Тосса-де-Мар полчаса.",
    "pacific-craft-625": "Yamaha 115 л.с., двойная палуба и место для 7 человек. Самая оснащённая с правами.",
    "excursion-privada": "Вам остаётся наслаждаться: профессиональный шкипер, бухты и морские пещеры между Бланесом и Тоссой.",
  },

  // TODO: pro-translate — функциональный перевод, вычитать перед использованием в RU-heavy рынках
  rangeFromBlanes: {
    eyebrowHome: "РЕАЛЬНАЯ ДАЛЬНОСТЬ НАВИГАЦИИ",
    headlineHome:
      "\u041A\u0430\u043A \u0434\u0430\u043B\u0435\u043A\u043E \u0432\u044B \u0443\u0439\u0434\u0451\u0442\u0435 \u0438\u0437 \u0411\u043B\u0430\u043D\u0435\u0441\u0430 \u0441 \u043F\u0440\u0430\u0432\u0430\u043C\u0438",
    introHome:
      "С Licencia de Navegación (LN) или более высоким удостоверением вы управляете нашими лодками мощностью 80-115 л.с., и побережье открывается: Льорет за 15 минут, Кала-Каньельес, Тосса-де-Мар за 30-45 минут, а за полный день Сант-Фелиу и Платжа-д'Аро. Без прав тот же маршрут можно пройти с капитаном.",
    eyebrowLloret: "ПЕРВЫЙ УЧАСТОК · 25 МИН ПЛАВАНИЯ",
    headlineLloret: "7 бухт между Бланесом и Playa de Fenals",
    introLloret:
      "По порядку от порта Бланес. Суммарные расстояния на крейсерской скорости 5 узлов.",
    sinLicenciaTitle:
      "Бухты между Бланесом и Феналсом (7 остановок)",
    limitLabel: "КОНЕЦ УЧАСТКА",
    limitBoxTitle: "Почему участок заканчивается у Феналса?",
    limitBoxBody:
      "До 30 сентября 2026 года пляж Феналс был границей для лодок без прав (2 мили от берега, 5 узлов, 15 л.с.). С 1 октября лодки без прав больше не сдаются: с Licencia de Navegación (получают за 1 день, без экзамена) или с капитаном маршрут продолжается на север.",
    noteNorthOfFenals:
      "Примечание: пляж Льорета (центр), Кала-Баньс и Кала-Каньельес находятся к северу от Феналса; с titulín или с капитаном вы доберётесь и туда.",
    conLicenciaTitle:
      "\u0421 Licencia de Navegaci\u00F3n (LN): \u0432\u0441\u0451 \u043F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435",
    conLicenciaIntro:
      "\u0421 Licencia de Navegaci\u00F3n (LN) \u0438\u043B\u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u043E\u043C \u043D\u0430 \u0431\u043E\u0440\u0442\u0443 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0435\u0432\u0435\u0440:",
    ext: {
      lloretCenter: "Центр Льорет-де-Мар и Cala Banys (за Fenals)",
      canyelles: "Cala Canyelles, небольшая марина",
      morisca: "Cala Morisca: проезда по дороге нет, на лодке добраться легко",
      tossa: "Тосса-де-Мар, средневековая Vila Vella с моря (~30-45 мин)",
      platjaAro: "Сант-Фелиу-де-Гишольс, S'Agaró, Плайя-д'Аро (полдня / целый день)",
    },
    ctaFleet:
      "Что такое titulín",
    ctaLicensed: "Лодки с Licencia de Navegación",
    internalLinks:
      'Хотите увидеть все маршруты? Смотрите <a href="/ru/arenda-lodki-blanes" class="underline text-primary hover:text-primary/80">аренду лодок в Бланесе</a>, <a href="/ru/arenda-lodki-lloret-de-mar" class="underline text-primary hover:text-primary/80">аренду лодок в Льорет-де-Мар</a>, расширение с лицензией <a href="/ru/arenda-lodki-tossa-de-mar" class="underline text-primary hover:text-primary/80">до Тосса-де-Мар</a>, все <a href="/ru/arenda-lodki-costa-brava" class="underline text-primary hover:text-primary/80">маршруты по Коста-Браве</a> и <a href="/ru/arenda-lodki-ryadom-s-barcelonoi" class="underline text-primary hover:text-primary/80">аренду лодок рядом с Барселоной</a>. Полные цены в <a href="/ru/blog/cuanto-cuesta-alquilar-barco-blanes-precios" class="underline text-primary hover:text-primary/80">Сколько стоит аренда лодки в Бланесе</a>.',
  },

  editorialMoment: {
    copy: "Бухты, которые существуют, только если приплыть на лодке.",
    alt: "Вид с высоты птичьего полёта на скрытую бухту Коста-Бравы с бирюзовой водой, лодкой на якоре у заросшего соснами утёса и двумя купающимися в воде",
  },

  emotionTags: {
    sunLovers: "Для любителей солнца",
    familyFavorite: "Любимый семейный",
    alwaysAvailable: "Всегда доступен",
    bestPrice: "Лучшая цена за человека",
    premiumNoLicense: "Премиум без лицензии",
    explorer: "Исследователь",
    adrenaline: "Чистый адреналин",
    luxury: "Роскошный опыт",
    vip: "VIP: просто наслаждайтесь",
  },
  bookingTrust: {
    customers: "5000+ клиентов",
    rating: "4.8 Google",
    confirmation: "Ответ в течение 2 часов",
    securePayment: "Безопасное бронирование",
    insuranceIncluded: "Страховка включена",
    replyTime: "Отвечаем в WhatsApp за 2 часа",
  },
  returnVisitor: {
    welcomeBack: "С возвращением",
    stillThinking: "Всё ещё думаете о {boat}?",
    continueBooking: "Продолжите с того места, где остановились",
    checkAvailability: "Проверить наличие",
  },
  neuro: {
    mostPopular: "Самое популярное",
    bestValue: "Лучшее предложение",
    perHour: "/час",
  },
  valueStack: {
    title: "Включено в стоимость:",
    fuelIncluded: "Топливо включено",
    insurance: "Страхование гражданской ответственности с покрытием несчастных случаев для пассажиров",
    safetyEquipment: "Полный комплект оборудования безопасности",
    briefing: "15-минутный инструктаж включён",
    securePayment: "Безопасное бронирование",
    gpsAndSonar: "GPS и эхолот включены",
    professionalSkipper: "Профессиональный шкипер включён",
  },
  liveInterest: {
    viewing: "{count} человек смотрят эту лодку прямо сейчас",
  },
  adaptiveUrgency: {
    highDemandWeekend: "Высокий спрос в эти выходные",
    bookingsToday: "{count} бронирований сегодня",
    mostBookedWeek: "Самая бронируемая на этой неделе",
    onlyXSlots: "Осталось только {count} часов на {date}",
    limitedAvailability: "Ограниченная доступность",
  },
  trustEscalation: {
    familiesThisSeason: "100+ семей в этом сезоне",
    bookingsThisWeek: "{count}+ бронирований на этой неделе",
    officialPort: "Официальный порт Бланеса",
    googleRating: "4.8 на Google",
    fullInsurance: "Страховка включена",
    yearsExperience: "5 лет опыта",
  },
  sensoryHero: {
    morningLine: "Почувствуй средиземноморский бриз на своей коже",
    afternoonLine: "Завтра это может быть твой закат",
    eveningLine: "Проснись завтра на воде",
    nightLine: "Завтра море ждёт тебя",
    seasonLow: "Спокойный сезон, бухты только для тебя",
    seasonMid: "Лучшее время лета начинается сейчас",
    seasonHigh: "Последние места в августе, не жди больше",
    seasonOff: "Сезон открывается в апреле",
  },
  pricingPage: {
    heroTitle: "Цены на аренду лодок в Бланесе",
    heroSubtitle:
      "Смотрите и сравнивайте цены на наши катера для владельцев прав и на частную экскурсию с капитаном. Низкий, средний и высокий сезоны.",
    fuelBadge: "Топливо отдельно, по расходу",
    fleetCountSuffix: "судов в наличии",
    portAccessible: "Порт Бланес: доступен из",
    seasonLabels: {
      BAJA: "Апр-Июн, Сен-Окт",
      MEDIA: "Июль",
      ALTA: "Август",
    },
    seasonNames: {
      BAJA: "Низкий сезон",
      MEDIA: "Средний сезон",
      ALTA: "Высокий сезон",
    },
    seasonShort: {
      BAJA: "Низкий",
      MEDIA: "Средний",
      ALTA: "Высокий",
    },
    licenseTypes: {
      none: "Без лицензии",
      navegacion: "Лиц. навигации",
      pnb: "Требуется PNB",
      per: "Требуется PER",
      patron_yate: "Патрон де Яте",
      capitan_yate: "Капитан де Яте",
      captained: "С капитаном",
    },
    licenseFallback: "С лицензией",
    table: {
      boat: "Лодка",
      capacity: "Вместимость",
      license: "Лицензия",
    },
    fuelIncludedTag: "Топливо вкл.",
    fuelIncludedFull: "Топливо включено",
    perHour: "/ч",
    perHourLong: "/час",
    from: "От",
    reserveButton: "Забронировать",
    reserveSpecificButton: "Забронировать {name}",
    peopleSuffix: "человек",
    info: {
      whatIncludesTitle: "Что входит в цену?",
      fuelIncludedItem: "<strong>Топливо отдельно</strong>, по фактическому расходу за выход",
      insurance: "Страхование гражданской ответственности с покрытием несчастных случаев для пассажиров",
      briefing: "15-минутный инструктаж перед отплытием",
      equipment: "Снаряжение для снорклинга и SUP-доска (при наличии)",
      importantTitle: "Важная информация",
      minPerHour:
        "Указанные цены, это <strong>минимальная цена за час</strong>. В зависимости от выбранной продолжительности цена за час может меняться.",
      deposit:
        "Требуется <strong>залог</strong>, который возвращается по окончании аренды при отсутствии происшествий.",
      freeCancellation:
        "<strong>Бесплатное изменение даты</strong> при уведомлении не менее чем за 7 дней.",
      licenseRequired:
        "Для лодок с лицензией требуется действующая <strong>Licencia de Navegación или более высокая квалификация</strong> (PNB/PER). Испанской Licencia de Navegación достаточно для всего нашего лицензионного флота.",
    },
    faqTitle: "Частые вопросы о ценах",
    faq: {
      q1: "Сколько стоит арендовать лодку без лицензии в Бланесе?",
      a1Template:
        "С 1 октября 2026 года мы больше не сдаём лодки без лицензии: RD 1188/2025 требует морское удостоверение для аренды любой моторной лодки. С Licencia de Navegación (titulín, однодневный курс без экзамена) вы арендуете наши катера от {licBaja2h} € за 2 часа в низкий сезон; без прав частная экскурсия с капитаном стоит от {excursionBaja2h} € за 2 часа.",
      q2: "Топливо включено в цену?",
      a2: "Нет. Ни в одну из наших лодок топливо не включено: оно оплачивается отдельно по фактическому расходу за выход.",
      q3: "Есть ли разница в цене между низким и высоким сезоном?",
      a3: "Да. Низкий сезон (апрель-июнь и сентябрь-октябрь) предлагает лучшие цены. Средний сезон, это июль с промежуточными ценами, а высокий сезон, август с самыми высокими тарифами. Рекомендуем бронировать в низкий сезон для лучшего соотношения цены и качества.",
      q4: "Сколько стоит арендовать лодку с лицензией?",
      a4Template:
        "Лодки с лицензией в Бланесе стоят от {licBaja2h} €/2ч в низкий сезон. Достаточно Licencia de Navegación (LN) или более высокой квалификации. Это более мощные лодки с большей автономностью для изучения Коста-Брава.",
    },
    cta: {
      title: "Забронируйте лодку по лучшей цене",
      subtitle: "Выберите лодку, дату и время. Подтверждаем в течение 2 часов.",
      button: "Забронировать сейчас",
    },
  },
  locationBarcelona: {
    hero: {
      title: "Аренда лодок рядом с Барселоной",
      description:
        "Всего в 70 минутах от Барселоны порт Бланеса предлагает лучший морской отдых на Коста-Браве. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
      badgeDistance: "70 мин от Барселоны",
      badgeLicense: "С titulín или с капитаном",
      badgeWaters: "Кристально чистая вода",
    },
    whyBlanes: {
      title: "Почему стоит арендовать лодку в Бланесе, а не в Барселоне",
      betterPricesTitle: "Выгоднее цены",
      betterPricesBody:
        "В Бланесе лодки с правами сдаются пакетами от {licBaja2h} € за 2 часа, а частная экскурсия с капитаном от {excursionBaja2h} €, с НДС, стоянкой и страховкой. Бухты в нескольких минутах от порта, поэтому вы используете каждый час аренды.",
      crystalWatersTitle: "Кристально чистая вода",
      crystalWatersBody:
        "Коста-Брава предлагает прозрачную бирюзовую воду, которую вы не найдёте на побережье Барселоны. Скрытые бухты, скалистое дно для снорклинга и впечатляющие природные пейзажи.",
      lessTrafficTitle: "Меньше морского трафика",
      lessTrafficBody:
        "В порту Барселоны интенсивное движение паромов, круизных лайнеров и коммерческих судов. В Бланесе вы спокойно плаваете по чистой воде без скопления людей.",
      realCostaBravaTitle: "Настоящая Коста-Брава",
      realCostaBravaBody:
        "Из Бланеса вы можете исследовать секретные бухты, такие как Кала-Сант-Франсеск, доплыть до Льорет-де-Мар или даже до Тосса-де-Мар. Это ворота на настоящую Коста-Браву со скалами, соснами и изумрудной водой.",
    },
    howToGet: {
      title: "Как добраться из Барселоны в Бланес",
      carTitle: "На машине",
      carDuration: "<strong>70 минут</strong> по трассе AP-7",
      carBody:
        "Двигайтесь по автомагистрали AP-7 в направлении Жирона/Франция. Съезд 9 (Бланес). Бесплатная парковка рядом с портом.",
      trainTitle: "На поезде",
      trainDuration: "<strong>90 минут</strong> RENFE Rodalies",
      trainBody:
        "Линия R1 от Barcelona Sants или Passeig de Gràcia до Бланеса. Поезда каждые 30 минут. Станция в 10 минутах от порта.",
      busTitle: "На автобусе",
      busDuration: "<strong>80 минут</strong> от Estación del Nord",
      busBody:
        "Прямые автобусы от автовокзала Estación del Nord в Барселоне. Несколько рейсов в день в летний сезон.",
    },
    boats: {
      title: "Наши лодки",
      noLicenseTitle: "Экскурсия с капитаном",
      noLicenseBody:
        "До 6 человек, без прав: наш капитан управляет лодкой и везёт вас в лучшие бухты между Бланесом и Тоссой. Топливо оплачивается отдельно.",
      noLicenseBullet1: "До 6 человек",
      noLicenseBullet2: "Выходы от 2 до 4 часов",
      licensedTitle: "Лодки с лицензией",
      licensedBody:
        "3 мощные лодки до 7 человек. Достаточно Licencia de Navegación (LN) или более высокой квалификации. Больше автономности и скорости для исследования всей Коста-Бравы.",
      licensedBullet1: "До 7 человек на лодку",
      licensedBullet2: "Доступна аренда на весь день",
      viewAllCta: "Посмотреть все лодки",
    },
    faqTitle: "Частые вопросы",
    faqItems: [
      {
        question: "Можно ли арендовать лодку без прав рядом с Барселоной?",
        answer: "С 1 октября 2026 года (RD 1188/2025) уже нет: для управления арендованной моторной лодкой нужны права. В Бланесе, в 70 минутах от Барселоны по AP-7, есть два варианта: аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном на нашей частной экскурсии, для которой права не нужны.",
      },
      {
        question: "Сколько ехать из Барселоны в Бланес?",
        answer: "На машине по AP-7 около 70 минут. На поезде RENFE (линия R1 Rodalies) около 90 минут от Barcelona Sants или Passeig de Gràcia. Есть и прямые автобусы от Estació del Nord.",
      },
      {
        question: "Сколько стоит аренда лодки в Бланесе, если я еду из Барселоны?",
        answer: "Лодки с правами сдаются пакетами от {licBaja2h} € за 2 часа, частная экскурсия с капитаном от {excursionBaja2h} €, с НДС, стоянкой и страховкой; топливо оплачивается отдельно. К тому же бухты Коста-Бравы в нескольких минутах от порта, вода чище, а судов меньше, чем в Барселоне.",
      },
    ],
    cta: {
      title: "Сбегите из Барселоны и отправьтесь в плавание по Коста-Браве",
      subtitle:
        "Всего в 70 минутах от Барселоны. С titulín или с капитаном вас ждут кристально чистая вода и тайные бухты.",
      reserveButton: "Забронировать лодку",
      viewPricesButton: "Посмотреть цены",
    },
    blog: {
      title: "Статьи из блога",
      description:
        'Узнайте больше о плавании по Коста-Браве в нашем <a href="{blogPath}" class="text-primary hover:underline font-medium">блоге о мореплавании</a>.',
    },
  },
  whatsappMessages: {
    bookingWithBoatAndPrice:
      "Здравствуйте! Меня интересует бронирование {boatName} (от {price}€). Не могли бы вы помочь мне с доступностью и ценами? Спасибо!",
    bookingWithBoat:
      "Здравствуйте! Меня интересует бронирование {boatName}. Не могли бы вы помочь мне с доступностью и ценами? Спасибо!",
    bookingGeneric:
      "Здравствуйте! Я хотел бы забронировать лодку. Не могли бы вы помочь мне с доступностью и ценами?",
  },
  seoSchemas: {
    seasonalEvent: {
      name: "Сезон {year}: Аренда лодок на Коста-Брава",
      description: "Аренда лодок в Бланесе, Коста-Брава: катера с Licencia de Navegación или частная экскурсия с капитаном. Сезон с апреля по октябрь.",
    },
    coves: {
      listName: "Бухты, доступные на лодке из порта Бланеса",
      listDescription:
        "Упорядоченный список 8 основных бухт между Бланесом и пляжем Фенальс, менее чем в 25 минутах хода от порта Бланеса.",
      propTimeFromPort: "Время в пути от порта Бланес",
      propDistance: "Морское расстояние от порта Бланес",
      propDistanceUnit: "морских миль",
      propLicenseRequired: "Требуется лицензия судоводителя",
      propEndpoint: "Самая северная бухта маршрута",
      descriptions: {
        saPalomera:
          "Знаковая скала в порту Бланес, прибрежный ориентир. Первая естественная остановка. Кристально чистая вода.",
        saForcanera:
          "Дикая скалистая бухта с галечным дном. Богатое морское биоразнообразие, идеально для снорклинга.",
        calaSantFrancescBlanes:
          "Бухта с соснами до самого песка и бирюзовой водой. Защищена от северного ветра. Идеальна для первого снорклинга.",
        calaDeSAgulla: "Небольшая полудикая бухта, труднодоступная с суши. Прозрачная вода.",
        calaTreumal:
          "Скалистая бухта с соснами, кристально чистая вода. Спокойная стоянка. Пеший доступ по прибрежной тропе.",
        playaDeSantaCristina:
          "Спокойный семейный пляж с сосновым бором. Пляжные услуги в сезон. Песчаное дно.",
        calaSaBoadella:
          "Полудикая бухта с нудистской зоной. Скалы и сосны. Трудный пеший доступ, лучше на лодке.",
        playaDeFenals:
          "Городской пляж на юге Льорет-де-Мар, в нескольких минутах на лодке от Бланеса.",
      },
    },
  },
  licenseTypes: {
    none: "Не требуется лицензия",
    navegacion: "Licencia de Navegación (LN)",
    pnb: "Шкипер базового плавания (PNB)",
    per: "Шкипер прогулочных судов (PER)",
    patron_yate: "Шкипер яхты",
    capitan_yate: "Капитан яхты",
  },
  boatFaq: {
    title: "Часто задаваемые вопросы о {name}",
    q1: "Сколько стоит аренда {name}?",
    a1Intro: "Пакеты в низкий сезон (апрель-июнь и сентябрь-октябрь):",
    a1PackItem: "{hours}ч от {price}€",
    a1Empty: "Уточните актуальные цены при бронировании через WhatsApp.",
    q2: "Сколько человек помещается на {name}?",
    a2: "{name} вмещает {capacity} человек. Идеально подходит для {audience}.",
    audienceSmall: "пар и небольших семей",
    audienceMedium: "семей и компаний друзей",
    audienceLarge: "больших компаний и торжеств",
    q3: "Нужны ли права для управления {name}?",
    a3None:
      "Нет, для управления {name} не требуется лицензия. Необходимо только быть старше 18 лет. Перед отплытием вы получите 15-минутный инструктаж по управлению лодкой.",
    a3Captained:
      "Лицензия и опыт не нужны: {name} всегда выходит в море с нашим профессиональным капитаном. Вы просто поднимаетесь на борт и наслаждаетесь поездкой.",
    a3Licensed:
      "Да, для управления {name} требуется {license}. Вам необходимо предъявить действующее удостоверение перед отплытием.",
    a3Fallback: "действующая лицензия на управление судном",
    q4: "Что включено в аренду {name}?",
    a4Base: "В аренду включено: {items}.",
    a4Empty: "В аренду включены базовые услуги.",
    a4FuelIncluded: "Топливо включено в стоимость.",
    a4FuelNotIncluded: "Топливо не включено в стоимость (оплачивается отдельно по факту расхода).",
    qFuel: "Можно ли включить топливо в аренду {name}?",
    aFuel:
      "Да, но только если это согласовано до оформления аренды: поскольку по заранее установленному маршруту судном управляет наш капитан, мы можем заранее рассчитать расход и предложить цену с включённым топливом. В этом случае стоимость аренды будет выше стандартных пакетов. Без предварительной договорённости топливо оплачивается отдельно по факту расхода.",
    q5: "Каковы условия отмены бронирования?",
    a5: "Бесплатный перенос даты за 7 дней до выхода (при наличии мест). Если мы отменяем выход из-за непогоды, вы выбираете между новой датой без доплат, ваучером на уплаченную сумму сроком на 12 месяцев и полным возвратом деньгами. С оформленной Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если накануне AEMET прогнозирует прибрежное предупреждение или ветер от 15 узлов на ваш интервал, даже если выход был бы возможен. Вне этих случаев подтверждённые бронирования с предоплатой деньгами не возвращаются.",
  },
  activitySunset: {
    faqItems: [
      {
        question: "В какое время лучше выходить на прогулку на лодке на закате?",
        answer:
          "Рекомендуем выходить за 2 часа до заката. Так у вас будет время поплавать вдоль побережья, найти красивую бухту и устроиться перед золотым часом. Летом (июнь-июль) выходите около 19:00-19:30. Весной и осенью, около 17:30-18:30. Наша команда в порту подскажет вам точное время заката в день вашей прогулки.",
      },
      {
        question: "Нужны ли права на управление лодкой для прогулки на закате?",
        answer:
          "Да: с 1 октября 2026 года для управления нужна как минимум Licencia de Navegación (titulín), однодневный курс без экзамена; с ней вы управляете любым из наших катеров. Если ни у кого в группе нет прав, выходите в море с капитаном на частной экскурсии: лодкой управляет профессионал, а вы просто любуетесь закатом.",
      },
      {
        question: "Безопасно ли находиться на лодке на закате и возвращаться в сумерках?",
        answer:
          "Да. Все наши лодки оснащены навигационными огнями для использования в темное время суток. Порт Бланес хорошо освещен, и в него легко зайти в сумерках. Рекомендуем вернуться не позднее чем через 30 минут после заката, пока еще светло. Наша команда проинформирует вас о маршруте возвращения.",
      },
      {
        question: "Сколько стоит прогулка на лодке на закате?",
        answer:
          "Цена указана за лодку, а не за человека: 2-часовой выход на одном из наших катеров с лицензией или на частной экскурсии с капитаном делится на всю группу. На странице цен есть тариф каждой лодки по сезонам. Топливо оплачивается отдельно по расходу.",
      },
    ],
    sunsetTimes: [
      {
        month: "Апрель",
        time: "20:15 - 20:30",
        suggestion: "Выходите в 18:30, чтобы насладиться золотым часом полностью.",
      },
      {
        month: "Май",
        time: "20:45 - 21:00",
        suggestion: "Выходите в 19:00 и застаньте весь закат над морем.",
      },
      {
        month: "Июнь",
        time: "21:15 - 21:30",
        suggestion: "Выходите в 19:30, это самые длинные закаты года.",
      },
      {
        month: "Июль",
        time: "21:15 - 21:30",
        suggestion: "Выходите в 19:30, чтобы насладиться тёплыми летними вечерами.",
      },
      {
        month: "Август",
        time: "20:45 - 21:00",
        suggestion: "Выходите в 19:00; дни уже начинают укорачиваться.",
      },
      {
        month: "Сентябрь",
        time: "20:00 - 20:15",
        suggestion: "Выходите в 18:15 ради тёплого света ранней осени.",
      },
      {
        month: "Октябрь",
        time: "19:00 - 19:15",
        suggestion: "Выходите в 17:15 к первым осенним закатам.",
      },
    ],
    viewpoints: [
      {
        name: "Смотровая площадка Кала-Сант-Франсеск",
        description:
          "Встаньте на якорь напротив Кала-Сант-Франсеск и наблюдайте, как солнце скрывается за холмами Бланеса. Скалы освещаются золотым светом невероятно красиво, а вода меняет цвет от янтарного до розового.",
        distance: "20 минут от порта",
      },
      {
        name: "Открытое море напротив Са-Паломера",
        description:
          "Направьте лодку к легендарной скале Са-Паломера в Бланесе. Когда солнце садится за городом, скала создаёт драматичный силуэт на фоне оранжевого неба.",
        distance: "10 минут от порта",
      },
      {
        name: "Участок между Бланесом и Льоретом",
        description:
          "Побережье между Бланесом и Льорет-де-Мар открывает беспрепятственный вид на запад. Никаких зданий, никаких толп, только вы, море и невероятный закат.",
        distance: "25 минут от порта",
      },
    ],
    romanticIdeas: [
      {
        title: "Возьмите пикник",
        description:
          "Приготовьте сыр, колбасы, оливки, хлеб и бутылку кавы или вина. Наслаждайтесь закусками, покачиваясь в бухте, пока небо меняет цвета.",
      },
      {
        title: "Музыка на борту",
        description:
          "Возьмите небольшую Bluetooth-колонку с подготовленным плейлистом. Мягкий джаз, акустическая гитара или расслабляющая электроника идеально дополняют золотой час.",
      },
      {
        title: "Запечатлейте момент",
        description:
          "Свет золотого часа (за 30-60 минут до заката) самый выигрышный для фотографий. Используйте портретный режим телефона для потрясающих результатов.",
      },
      {
        title: "Искупайтесь в золотой час",
        description:
          "Окунитесь прямо перед закатом. Вода теплее всего в конце дня, а плавать в золотом свете, незабываемое впечатление.",
      },
    ],
    heroTitle: "Морская прогулка на закате из Бланеса",
    heroDescription:
      "Любуйтесь закатом над Коста-Бравой с палубы собственной лодки. Выходите из порта Бланеса, плывите между скрытыми бухтами и наслаждайтесь самым волшебным светом дня над Средиземным морем. С titulín на одном из наших катеров или с капитаном на частной экскурсии.",
    badgeGoldenHour: "Вид на золотой час",
    badgeDuration: "Рекомендуется 2 часа",
    badgeCouples: "Идеально для пар",
    whyTitle: "Почему стоит выйти на закате из Бланеса",
    whyGoldenHourTitle: "Золотой час над Средиземным морем",
    whyGoldenHourDesc:
      "Есть что-то особенное в том, чтобы наблюдать закат с моря. Свет становится золотым, затем янтарным, затем розовым. Скалы Коста-Бравы сияют, словно в огне. Вода превращается в зеркало, отражающее все цвета неба. Это тот опыт, который делает отпуск незабываемым.",
    whyPrivateTitle: "Ваш личный приватный опыт",
    whyPrivateDesc:
      "В отличие от групповых закатных круизов, лодка принадлежит только вам. Вы сами выбираете, где встать на якорь, сколько времени провести и что взять с собой. Никаких гидов, никаких других туристов. Только вы и Средиземное море в самый красивый момент дня.",
    whyAffordableTitle: "С titulín или с капитаном",
    whyAffordableDesc:
      "С Licencia de Navegación, однодневным курсом без экзамена, вы управляете любым из наших катеров вместимостью до 7 человек. Цена указана за лодку, а не за человека, поэтому в складчину с группой выходит выгодно. Если вы не хотите стоять у штурвала, частная экскурсия с капитаном доставит вас к лучшим видам.",
    whyTemperatureTitle: "Идеальная температура на закате",
    whyTemperatureDesc:
      "Ближе к вечеру дневная жара спадает. Морской бриз создаёт комфортные условия. Вода прогрета за день сильнее всего. Это идеальное время для купания, плавания или просто созерцания того, как небо меняет цвет.",
    viewpointsTitle: "Лучшие виды на закат с моря",
    sunsetTimesTitle: "Время заката и рекомендуемый выход",
    sunsetTimesTableMonth: "Месяц",
    sunsetTimesTableTime: "Время заката",
    sunsetTimesTableDeparture: "Рекомендуемый выход",
    sunsetTimesNote:
      "Время указано приблизительно и меняется на несколько минут каждую неделю. Наша команда в порту подтвердит точное время заката и порекомендует лучший час для выхода.",
    romanticIdeasTitle: "Идеи, чтобы сделать это особенным",
    whatToBringTitle: "Что взять на вечернюю прогулку",
    whatToBringEssentials: "Обязательно",
    whatToBringEssentialItems: [
      "Лёгкая куртка или толстовка (после заката холодает)",
      "Солнцезащитные очки (низкое солнце может слепить)",
      "Телефон или камера для фото",
      "Купальник, если хотите поплавать в золотой час",
    ],
    whatToBringNice: "Рекомендуется",
    whatToBringNiceItems: [
      "Пикник: сыр, колбасы, оливки",
      "Вино, кава или напитки в термосумке",
      "Bluetooth-колонка для музыки",
      "Полотенца, если собираетесь купаться",
    ],
    exploreMore: "Откройте другие впечатления",
    linkNoLicense: "Лодки с лицензией",
    linkSnorkel: "Экскурсия со снорклингом",
    linkPrices: "Цены и тарифы",
    linkBlanes: "Информация о порте Бланес",
    linkRoutes: "Морские маршруты",
    faqTitle: "Часто задаваемые вопросы",
    ctaTitle: "Забронируйте морскую прогулку на закате из Бланеса",
    ctaDescription:
      "Самый волшебный способ завершить день на Коста-Браве. Выходы из порта Бланеса с апреля по октябрь, с titulín или с капитаном.",
    ctaWhatsApp: "Забронировать через WhatsApp",
    ctaViewBoats: "Посмотреть доступные лодки",
    breadcrumbHome: "Главная",
    breadcrumbSunset: "Морская прогулка на закате",
  },
  activitySnorkel: {
    faqItems: [
      {
        question: "Могу ли я арендовать снаряжение для снорклинга вместе с лодкой?",
        answer:
          "Да. Мы предлагаем комплекты для снорклинга (маска, трубка и ласты) по цене 7,50 € с человека. Снаряжение выдаётся при посадке и возвращается в конце аренды. Вы также можете взять собственное снаряжение без дополнительной платы.",
      },
      {
        question: "Когда лучше всего заниматься снорклингом в Бланесе?",
        answer:
          "С июня по сентябрь температура воды составляет от 22 до 26 градусов, идеально для снорклинга без гидрокостюма. Лучшая видимость, в июне и сентябре, когда меньше людей и вода спокойнее. В июле и августе вода теплее, но в ветреные дни может быть больше волн.",
      },
      {
        question: "Безопасно ли заниматься снорклингом с лодки без опыта?",
        answer:
          "Абсолютно. Перед выходом мы проводим 15-минутный инструктаж по безопасности, где объясняем, как правильно поставить лодку на якорь. Все лодки оснащены спасательными жилетами. Для новичков рекомендуем снорклинг в защищённых бухтах, таких как Кала Сант Франсеск.",
      },
      {
        question: "Сколько бухт можно посетить за один выход для снорклинга?",
        answer:
          "За 2 часа можно посетить 1-2 бухты с достаточным временем для снорклинга. За 4 часа можно пройти полный маршрут из 3-4 бухт. Рекомендуем минимум 3 часа, чтобы спокойно насладиться снорклингом и прогулкой на лодке.",
      },
    ],
    spots: [
      {
        name: "Cala Sant Francesc",
        distance: "20 минут от порта",
        depth: "2-8 метров",
        highlights:
          "Посидония океаническая, морские караси, облады, морские звёзды. Смешанное песчано-каменистое дно с отличной видимостью.",
        ideal: "Идеально для новичков и семей благодаря кристально чистой воде и слабому течению.",
      },
      {
        name: "Cala Bona",
        distance: "15 минут от порта",
        depth: "3-10 метров",
        highlights:
          "Скальные образования, молодые груперы, осьминоги, голожаберные моллюски. Подводные стены с богатой морской жизнью.",
        ideal:
          "Отлично подходит для снорклинга среднего уровня. Бросайте якорь и исследуйте скалистое побережье.",
      },
      {
        name: "Cala Treumal",
        distance: "25 минут от порта",
        depth: "2-6 метров",
        highlights: "Луга посидонии, морские коньки (охраняемый вид), стаи ласточек и радужников.",
        ideal: "Самая спокойная бухта для неспешного снорклинга. Бирюзовая вода и мало людей.",
      },
    ],
    recommendedBoats: [
      {
        name: "Частная экскурсия с капитаном (до 6 человек)",
        duration: "Рекомендуется 2-4 часа",
        price: "Капитан включён",
        description:
          "Наш капитан отвезёт вас в бухты с лучшей видимостью в этот день и встанет на якорь, чтобы вы могли прыгать в воду прямо с лодки. Никому из группы права не нужны.",
      },
      {
        name: "Лодки с лицензией (6-7 человек)",
        duration: "Рекомендуется 4-6 часов",
        price: "От 90 €/час",
        description:
          "Больший запас хода для посещения нескольких бухт за одну поездку. Идеальны для групп, желающих совместить снорклинг с прогулкой в Льорет или Тосса.",
      },
    ],
    depthLabel: "Глубина:",
    heroTitle: "Снорклинг-экскурсия на лодке из Бланеса",
    heroDescription:
      "Откройте для себя морское дно Коста-Бравы с наших лодок в порту Бланеса. Доплывите до лучших бухт, бросьте якорь и погрузитесь в кристально чистую воду с видимостью до 15 метров. Снаряжение для снорклинга доступно за 7,50 €/чел.",
    badgeSpots: "3 бухты для снорклинга",
    badgeVisibility: "Видимость 10-15 м",
    badgeDuration: "Рекомендуется 2-4 часа",
    whyTitle: "Почему стоит заниматься снорклингом с лодки",
    whyAccessTitle: "Доступ к недоступным бухтам",
    whyAccessDesc:
      "К лучшим бухтам для снорклинга на Коста-Браве нет автомобильного доступа или требуются долгие пешие переходы. С лодки вы добираетесь напрямую, бросаете якорь в нескольких метрах от берега и прыгаете в воду. Без толп, без ходьбы со снаряжением под солнцем.",
    whyBaseTitle: "Ваша собственная плавучая база",
    whyBaseDesc:
      "Лодка — это ваша точка опоры в воде. Вы можете оставить полотенца, еду и напитки на борту. Отдыхаете между погружениями, сохнете на солнце на палубе и в любой момент за несколько минут меняете бухту.",
    whyMultiTitle: "Несколько мест за один выход",
    whyMultiDesc:
      "За выход на 3-4 часа вы можете посетить 2-3 разные бухты. У каждой своя экосистема: луга посидонии, скалистое дно, вертикальные стены. Это как три снорклинг-экскурсии в одной.",
    whyNoExpTitle: "С titulín или с капитаном",
    whyNoExpDesc:
      "С titulín, однодневным курсом без экзамена, вы управляете одним из наших катеров, а перед выходом мы за 15 минут объясним вам лодку. Если ни у кого в группе нет прав, экскурсия с капитаном доставит вас в бухты. Снорклинг это самое доступное водное занятие: нужны только маска, трубка и желание открывать новое.",
    spotsTitle: "Лучшие бухты для снорклинга рядом с Бланесом",
    equipmentTitle: "Снаряжение для снорклинга включено и доступно",
    includedTitle: "Включено в каждую лодку",
    includedItems: [
      "Спасательные жилеты для всех пассажиров",
      "Лестница для входа и выхода из воды",
      "Тент / бимини для тени на палубе",
      "Якорь для стоянки в бухтах",
    ],
    rentalTitle: "Дополнительная аренда: 7,50 €/чел.",
    rentalItems: [
      "Качественная маска для снорклинга",
      "Трубка с клапаном против попадания воды",
      "Регулируемые ласты (доступны разные размеры)",
      "Вы также можете взять собственное снаряжение",
    ],
    boatsTitle: "Рекомендуемые лодки для снорклинга",
    routeTitle: "Рекомендуемый маршрут снорклинга (3 часа)",
    routeSteps: [
      {
        title: "Порт Бланеса — Отправление",
        desc: "15-минутный инструктаж, получение снаряжения для снорклинга. Отправление на север вдоль побережья.",
      },
      {
        title: "Кала-Бона — Первая остановка (45 мин)",
        desc: "Бросить якорь и заняться снорклингом среди скальных образований. Ищите осьминогов в расщелинах и наблюдайте за стайками рыб.",
      },
      {
        title: "Кала-Сант-Франсеск — Вторая остановка (45 мин)",
        desc: "Жемчужина короны. Луг посидонии с морскими карасями, обладами и морскими звёздами. Кристально чистая вода и белое песчаное дно.",
      },
      {
        title: "Возвращение в порт Бланеса",
        desc: "Обратный путь с видами на побережье. Возврат снаряжения для снорклинга в порту.",
      },
    ],
    exploreTitle: "Откройте больше активностей и услуг",
    linkNoLicense: "Частная экскурсия с капитаном",
    linkLicensed: "Лодки с лицензией",
    linkFamilies: "Лодки для семей",
    linkPrices: "Цены и тарифы",
    linkRoutes: "Морские маршруты",
    ctaTitle: "Забронируйте снорклинг-экскурсию из Бланеса",
    ctaDescription:
      "Выберите лодку, добавьте снаряжение для снорклинга и откройте для себя морское дно Коста-Бравы. Отправления из порта Бланеса с апреля по октябрь.",
    ctaWhatsApp: "Забронировать через WhatsApp",
    ctaViewBoats: "Посмотреть доступные лодки",
    faqTitle: "Часто задаваемые вопросы о снорклинге на лодке",
  },
  activityFamilies: {
    faqItems: [
      {
        question: "С какого возраста дети могут подниматься на борт?",
        answer:
          "Минимального возраста нет. Младенцы и дети любого возраста приглашаются. Все несовершеннолетние должны носить сертифицированный спасательный жилет во время плавания. Для младенцев рекомендуем короткие выходы на 1-2 часа и выбирать дни со спокойным морем.",
      },
      {
        question: "Нужны ли права на управление лодкой для аренды семейной лодки?",
        answer:
          "Да: с 1 октября 2026 года закон требует как минимум Licencia de Navegación (titulín), однодневный курс без экзамена, для аренды любой моторной лодки. Если ни у кого в семье нет прав, вариант один: частная экскурсия с капитаном, лодкой управляет профессионал.",
      },
      {
        question: "Что включено в стоимость аренды?",
        answer:
          "В цену входят страховка, спасательные жилеты для всех (включая детские) и инструктаж по лодке перед выходом. Топливо оплачивается отдельно по расходу, а снаряжение для снорклинга стоит дополнительно (7,50 €/человек).",
      },
      {
        question: "Что нужно взять с собой для выхода на лодке с детьми?",
        answer:
          "Рекомендуем взять: солнцезащитный крем с высокой степенью защиты (водостойкий), кепки или шляпы, много воды, закуски или пикник, полотенца, купальные костюмы и комплект сухой одежды. По желанию: водонепроницаемая камера, пляжные игрушки и собственное оборудование для снорклинга.",
      },
    ],
    safetyFeatures: [
      {
        title: "Детские спасательные жилеты",
        description:
          "На всех лодках есть сертифицированные жилеты для детей любого возраста и размера. Детям обязательно носить их во время плавания.",
      },
      {
        title: "Полный инструктаж по безопасности",
        description:
          "Перед выходом в море мы уделяем 15 минут обучению управлению лодкой, безопасным зонам плавания и основным правилам. Отвечаем на все вопросы перед отплытием.",
      },
      {
        title: "Устойчивые и просторные лодки",
        description:
          "Наши катера имеют корпус из стекловолокна, они устойчивые и просторные, на 6 или 7 мест. Если вы не хотите стоять у штурвала, на частной экскурсии лодку ведёт наш капитан.",
      },
      {
        title: "Защищённая зона плавания",
        description:
          "Побережье между Бланесом и Льоретом предлагает бухты, защищённые от волн. Мы рекомендуем спокойные бухты, где дети могут безопасно купаться.",
      },
    ],
    familyRoutes: [
      {
        name: "Короткий семейный маршрут (2 часа)",
        stops: ["Порт Бланес", "Бухта Сан-Франсеск", "Возвращение"],
        description:
          "Идеально для семей с маленькими детьми. Короткая прогулка до защищённой бухты с неглубокой и кристально чистой водой. Время для купания, лёгкого снорклинга и пикника на борту.",
        price: "2 ч, с titulín или с капитаном",
        tip: "Идеально подходит для первого опыта на лодке с детьми. В бухте есть песчаная зона и спокойная вода.",
      },
      {
        name: "Полный семейный маршрут (4 часа)",
        stops: ["Порт Бланес", "Бухта Бона", "Бухта Сан-Франсеск", "Пляж Феналс", "Возвращение"],
        description:
          "Полноценное приключение для всей семьи. Три остановки с достаточным временем для изучения каждой бухты. Сочетает купание, снорклинг, пикник и захватывающие виды на побережье.",
        price: "4 ч, с titulín или с капитаном",
        tip: "Рекомендуется для детей от 4 лет. Возьмите с собой еду, воду, солнцезащитный крем и головные уборы.",
      },
    ],
    heroTitle: "Аренда лодки для семей на Коста-Браве",
    heroDescription:
      "Безопасное и весёлое приключение для всей семьи. Катера с лицензией из порта Бланеса, которыми вы управляете с titulín, или частная экскурсия с капитаном, с детскими спасательными жилетами и защищёнными бухтами, идеальными для детей.",
    badgeNoLicense: "Titulín или капитан",
    badgeKidsVests: "Детские жилеты включены",
    badgeFuel: "Спокойные бухты для детей",
    whyTitle: "Почему это идеально для семей",
    whyMemoriesTitle: "Впечатления, которые запомнятся навсегда",
    whyMemoriesDesc:
      "Арендовать лодку всей семьёй — это гораздо больше, чем просто прогулка по морю. Это вместе открывать скрытые бухты, наблюдать за рыбами под водой, устраивать пикник на плаву в бирюзовых водах и создавать воспоминания, о которых дети будут рассказывать годами. На Коста-Браве побережье между Бланесом и Льоретом предлагает идеальные условия.",
    whyNoStressTitle: "Без стресса, без сложностей",
    whyNoStressDesc:
      "С titulín, однодневным курсом без экзамена, за штурвалом вы сами, а перед выходом мы за 15 минут объясним вам лодку. Если хотите полностью отключиться, на частной экскурсии лодку ведёт наш капитан. Просто приезжайте с желанием хорошо провести время.",
    whyCalmCovesTitle: "Спокойные бухты для детей",
    whyCalmCovesDesc:
      "Рекомендуем защищённые бухты с мелководьем без волн. Кала-Сант-Франсеск имеет песчаное дно, идеальное для безопасного купания детей. Кала-Бона предлагает кристально чистую воду, прекрасную для первого опыта снорклинга.",
    whyFlexTitle: "Полная гибкость",
    whyFlexDesc:
      "Вы сами задаёте темп. Если дети хотят подольше побыть в бухте — не проблема. Если кто-то устал — возвращаемся. Никакого фиксированного расписания, никаких обязательных маршрутов. Это ваша лодка, ваш план, ваш день на море.",
    safetyTitle: "Безопасность для всей семьи",
    routesTitle: "Рекомендуемые семейные маршруты",
    stopsLabel: "Остановки:",
    tipLabel: "Совет:",
    whatToBringTitle: "Что взять для дня на лодке с детьми",
    essentialTitle: "Обязательно",
    essentialItems: [
      "Солнцезащитный крем SPF 50+ водостойкий",
      "Много воды (минимум 1 л на человека)",
      "Кепки или шляпы от солнца",
      "Полотенца",
    ],
    recommendedTitle: "Рекомендуется",
    recommendedItems: [
      "Закуски или готовый пикник",
      "UV-футболки для детей",
      "Солнцезащитные очки с ремешком",
      "Сухая одежда для возвращения",
    ],
    optionalTitle: "По желанию",
    optionalItems: [
      "Водонепроницаемая камера или чехол для телефона",
      "Собственное снаряжение для снорклинга",
      "Маленький холодильник со льдом",
      "Надувные пляжные игрушки",
    ],
    exploreTitle: "Узнайте больше о наших услугах",
    linkNoLicense: "Лодки с лицензией",
    linkSnorkel: "Экскурсия со снорклингом",
    linkPrices: "Цены и тарифы",
    linkBlanes: "Порт Бланес",
    linkRoutes: "Морские маршруты",
    ctaTitle: "Забронируйте лодку для всей семьи",
    ctaDescription:
      "Устойчивые и просторные лодки, с titulín или с капитаном. Идеальный план для семейного дня на Коста-Браве. Выходы из порта Бланеса с апреля по октябрь.",
    ctaWhatsApp: "Забронировать через WhatsApp",
    ctaViewBoats: "Посмотреть лодки с лицензией",
    faqTitle: "Часто задаваемые вопросы о семейных лодках",
  },
  activityFishing: {
    faqItems: [
      {
        question: "Лодки включают рыболовное снаряжение?",
        answer:
          "Нет. Вы должны взять своё собственное рыболовное снаряжение (удочки, катушки, приманки, наживку). Наши лодки предоставляют только плавсредство, но не включают рыболовные принадлежности. В Бланесе есть магазины морского снаряжения рядом с портом, где можно купить свежую наживку и базовые принадлежности.",
      },
      {
        question: "Нужна ли лицензия для рыбалки с лодки?",
        answer:
          "Да. Для любительской рыбалки в море необходима лицензия на морскую любительскую рыбалку Женералитата Каталонии. Её можно получить онлайн на gencat.cat примерно за 14 € (действительна 2 года). Это не то же самое, что лицензия на управление судном: лицензия на рыбалку нужна для ловли рыбы, а судоводительская, для управления лодкой.",
      },
      {
        question: "Какая лодка нужна для морской рыбалки?",
        answer:
          "Для рыбалки мы используем наши лодки с лицензией, которыми вы управляете с Licencia de Navegación (titulín) или более высокими правами. Они подходят для донной ловли в ближайших бухтах (лаврак, дорада) и, в пределах, которые позволяют ваши права, для выхода в более открытые воды (сериола, троллинг). Свяжитесь с нами через WhatsApp, и мы посоветуем в зависимости от вашего опыта.",
      },
      {
        question: "Какие правила рыбалки действуют на Коста-Брава?",
        answer:
          "Любительская рыбалка в Каталонии имеет ограничения по улову: максимум 5 кг на человека в день (за исключением случаев, когда один экземпляр превышает этот вес). Существуют минимальные размеры по видам (окунь 36 см, дорада 20 см). Запрещено ловить рыбу в морских заповедниках и зонах купания. Некоторые методы, такие как подводная охота, требуют специальной лицензии.",
      },
    ],
    fishSpecies: [
      {
        name: "Лаврак (Dicentrarchus labrax)",
        season: "Круглый год, лучше осенью и зимой",
        where: "Скалистые зоны у побережья, устья рек",
        technique: "Спиннинг с приманками, троллинг",
      },
      {
        name: "Дорада (Sparus aurata)",
        season: "Весна и лето",
        where: "Песчаное дно и заросли посидонии, у побережья",
        technique: "Донная ловля на натуральную наживку (червь, креветка)",
      },
      {
        name: "Сериола (Seriola dumerili)",
        season: "С июня по октябрь",
        where: "Открытое море, 2-5 миль от берега",
        technique: "Джиггинг, троллинг с крупными приманками",
      },
      {
        name: "Дентекс (Dentex dentex)",
        season: "Весна и осень",
        where: "Скалистое дно на глубине 20-60 м",
        technique: "Донная ловля, лёгкий джиггинг",
      },
      {
        name: "Кальмары (Loligo vulgaris)",
        season: "Осень и зима (сентябрь-февраль)",
        where: "Песчаное дно, рядом с лугами посидонии",
        technique: "Ловля на кальмарницы",
      },
    ],
    recommendedBoats: [
      {
        type: "Лодки с лицензией",
        capacity: "6-7 человек",
        autonomy: "Больший запас хода и радиус действия",
        price: "От 90 €/час (топливо не включено)",
        advantages: [
          "Доступ к удалённым местам лова (5+ миль)",
          "Большая мощность для троллинга и джиггинга",
          "Просторное место для рыболовного снаряжения",
          "Возможность выхода при более волнистом море",
        ],
        recommendation: "Рекомендуется для опытных рыболовов, желающих рыбачить в открытом море.",
      },
    ],
    fishingSpots: [
      {
        name: "Скалы Са Паломера",
        distance: "10 минут от порта",
        target: "Лаврак, сарги, морские караси",
        description:
          "Скальные образования напротив Са Паломера, классическое место для прибрежного спиннинга. Глубина 5-15 метров с богатой жизнью.",
      },
      {
        name: "Зона Кала Бона - Кала Сан Франсеск",
        distance: "15-20 минут от порта",
        target: "Дорада, дентексы, осьминоги",
        description:
          "Смешанное дно из камней и песка на глубине 10-25 метров. Отличное место для донной ловли на натуральную наживку.",
      },
      {
        name: "Открытое море напротив Бланеса",
        distance: "30-45 минут от порта",
        target: "Сериола, пеламида, корифена",
        description:
          "На расстоянии 3-5 миль от берега, глубины 40-80 метров. Доступно только для лодок с лицензией. Джиггинг и троллинг.",
      },
    ],
    heroTitle: "Рыбалка с лодки в Бланесе — Коста-Брава",
    heroDescription:
      "Арендуйте лодку в порту Бланеса и отправляйтесь ловить рыбу в водах Коста-Бравы. Лаврак, дорада, сериола и другие виды. Лодки с лицензией, которыми вы управляете с titulín или более высокими правами. Берите своё снаряжение, лодку обеспечиваем мы.",
    badgeSpecies: "5+ целевых видов",
    badgeLicense: "С titulín или выше",
    badgeDuration: "Рекомендуется 4–6 часов",
    whyTitle: "Почему рыбачить из Бланеса",
    whyLocationTitle: "Стратегическое расположение",
    whyLocationDesc:
      "Бланес находится в точке, где береговая линия меняет характер: на юге — песчаные пляжи Маресме, на севере — скалистое побережье Коста-Бравы. Этот переход создаёт исключительное разнообразие морских биотопов для рыбалки: песчаное дно, луга посидонии, скальные формации и открытые воды — всё доступно менее чем за 30 минут плавания.",
    whyPortTitle: "Удобный и хорошо оборудованный порт",
    whyPortDesc:
      "Порт Бланес располагает бесплатной парковкой, морской заправочной станцией и магазинами, где можно купить свежую наживку. Выходишь из порта — и уже через 10 минут оказываешься в продуктивных рыбацких местах. По возвращении можно почистить улов и поесть в ресторанах порта.",
    whyVarietyTitle: "Разнообразие видов",
    whyVarietyDesc:
      "Воды у Бланеса богаты разнообразными видами рыбы. Вблизи берега водятся лаврак, дорада, сарги и морские карасиуносы. Чуть дальше, в открытом море, встречаются сериола, пеламида и дентекс. Осенью и зимой отлично ловится кальмар на специальные приманки.",
    whySeasonTitle: "Продлённый сезон",
    whySeasonDesc:
      "Хотя сезон аренды лодок длится с апреля по октябрь, каждый месяц предлагает свои возможности для рыбалки. Весна — для дорады, лето — для сериолы, осень — для кальмаров и дентексов. В Бланесе всегда есть что поймать.",
    speciesTitle: "Виды рыб, которых можно поймать в Бланесе",
    seasonLabel: "Сезон:",
    whereLabel: "Где:",
    techniqueLabel: "Техника:",
    boatsTitle: "Рекомендуемые лодки для рыбалки",
    spotsTitle: "Рыбацкие места у Бланеса",
    targetLabel: "Цель:",
    regulationsTitle: "Правила и нормативы рыбалки",
    licenseTitle: "Обязательная лицензия на рыбалку",
    licenseDesc:
      "Для морской рыбалки с лодки необходима лицензия на любительскую морскую рыбалку Женералитата Каталонии. Получить её можно онлайн на gencat.cat примерно за 14 €, срок действия 2 года.",
    catchLimitsTitle: "Лимиты вылова",
    catchLimitsItems: [
      "Максимум 5 кг на человека в день",
      "Если один экземпляр превышает 5 кг, он засчитывается как квота",
      "Максимум 2 удочки на человека",
    ],
    minSizesTitle: "Основные минимальные размеры",
    minSizesItems: [
      "Лаврак: 36 см",
      "Дорада: 20 см",
      "Дентекс: 35 см",
      "Сериола: 40 см",
    ],
    prohibitedTitle: "Запретные зоны",
    prohibitedDesc:
      "Ловля рыбы запрещена в обозначенных зонах купания, морских заповедниках и в пределах портов. Всегда соблюдайте ограничительные буи и охраняемые зоны.",
    equipmentTitle: "Рыболовное снаряжение: берите своё",
    whatToBringTitle: "Что взять с собой",
    whatToBringItems: [
      "Удочки и катушки (спиннинг, джиг или донная ловля)",
      "Приманки, грузила и крючки",
      "Свежая наживка (продаётся в магазинах порта)",
      "Холодильник со льдом для улова",
      "Рыболовные плоскогубцы и нож",
    ],
    whereBaitTitle: "Где купить наживку в Бланесе",
    whereBaitDesc:
      "Рядом с портом Бланес есть несколько морских магазинов, где можно купить свежую наживку (американского и корейского червя, креветку) и базовые рыболовные принадлежности. Рекомендуем покупать наживку в день выхода для максимальной свежести.",
    recommendationsTitle: "Рекомендации",
    recommendationsDesc:
      "Возьмите солнцезащитный крем, много воды, кепку и поляризованные солнцезащитные очки (помогают видеть рыбу в воде). Футболка с длинным рукавом защитит от солнца во время рыбалки. Не забудьте лицензию на рыбалку в распечатанном виде или на телефоне.",
    exploreTitle: "Откройте другие виды активности и услуги",
    linkLicensed: "Лодки с лицензией",
    linkNoLicense: "Что такое titulín",
    linkSnorkel: "Экскурсия со снорклингом",
    linkPrices: "Цены и тарифы",
    linkBlanes: "Порт Бланес",
    ctaTitle: "Забронируйте лодку для рыбалки в Бланесе",
    ctaDescription:
      "Берите снаряжение — лодку обеспечим мы. Лаврак, дорада, сериола и другие виды ждут вас в водах Коста-Бравы. Выходы из порта Бланес.",
    ctaWhatsApp: "Забронировать через WhatsApp",
    ctaViewBoats: "Посмотреть лодки с лицензией",
    faqTitle: "Часто задаваемые вопросы о рыбалке с лодки",
  },
  faqPage: {
    schemaName: "Часто задаваемые вопросы - Аренда лодок в Бланесе",
    schemaDescription: "Решите все ваши вопросы об аренде лодок в Бланесе, Коста-Брава",
    whatsappGenericMessage: "Здравствуйте, у меня вопрос по аренде лодок. Не могли бы вы помочь?",
    contactTitle: "Остались вопросы?",
    contactDesc:
      "Если вы не нашли нужный ответ, мы всегда готовы помочь. Наша команда быстро отвечает и с удовольствием разъяснит любые сомнения.",
    contactWhatsApp: "Задать вопрос в WhatsApp",
    contactBooking: "Забронировать напрямую",
    searchPlaceholder: "Поиск: залог, парковка…",
    searchCount: "Ответов: {n}",
    searchCountOne: "Ответов: 1",
    searchEmpty: "Ничего не нашли по запросу «{q}». Спросите нас, ответим в WhatsApp.",
    searchClear: "Очистить поиск",
    categories: {
      all: "Все",
      reservas: "Бронирование и цены",
      comparativas: "Сравнения и рекомендации",
      licencias: "Лицензии и требования",
      incluye: "Что входит в стоимость",
      navegacion: "Навигация и безопасность",
      practica: "Практическая информация",
      temporada: "Сезон",
    },
    items: {
      precios: {
        question: "Какие цены на аренду?",
        answer:
          "Наши цены зависят от судна и длительности. Лодки с лицензией от {licBaja2h}€ без топлива (2ч, 4ч, 8ч). Частная экскурсия с капитаном от {excursionBaja2h}€ за 2 часа.",
      },
      reserva: {
        question: "Как я могу забронировать?",
        answer:
          "Забронировать очень просто: 1) Выберите понравившуюся лодку, 2) Выберите дату, время и продолжительность, 3) Заполните свои данные и дополнительные опции, 4) Отправьте заявку, 5) Мы подтвердим наличие по WhatsApp, а оплата производится напрямую с нами (без онлайн-платежей).",
      },
      pago: {
        question: "Какие способы оплаты вы принимаете?",
        answer:
          "Мы принимаем кредитные/дебетовые карты (Visa, Mastercard), банковский перевод, наличные (только в порту, перед выходом) и Bizum (для испанских клиентов). Для подтверждения бронирования требуется предоплата 50€.",
      },
      cancelacion: {
        question: "Какова политика отмены?",
        answer:
          "Бесплатный перенос даты за 7 дней до выхода (при наличии мест). Если мы отменяем выход из-за непогоды, вы выбираете между новой датой без доплат, ваучером на уплаченную сумму сроком на 12 месяцев и полным возвратом деньгами. С оформленной Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если накануне AEMET прогнозирует прибрежное предупреждение или ветер от 15 узлов на ваш интервал, даже если выход был бы возможен. Вне этих случаев подтверждённые бронирования с предоплатой деньгами не возвращаются.",
      },
      sinLicencia: {
        question: "\u041C\u043E\u0433\u0443 \u043B\u0438 \u044F \u0430\u0440\u0435\u043D\u0434\u043E\u0432\u0430\u0442\u044C \u043B\u043E\u0434\u043A\u0443 \u0431\u0435\u0437 \u043C\u043E\u0440\u0441\u043A\u0438\u0445 \u043F\u0440\u0430\u0432?",
        answer:
          "С 1 октября 2026 года нет: RD 1188/2025 требует морское удостоверение для аренды любой моторной лодки, и мы убрали из аренды наши лодки без лицензии. Достаточно Licencia de Navegación (titulín), однодневного курса без экзамена. Без прав можно выйти в море с капитаном на частной экскурсии.",
      },
      normativa2026: {
        question: "Правда ли, что в 2026 году закончится аренда лодок без прав?",
        answer:
          "Да, закон изменился: Королевский указ 1188/2025 с 1 октября 2026 года требует судоводительские права для аренды любой моторной лодки, и с этой даты мы больше не сдаём лодки без прав. Достаточно Licencia de Navegación (titulín), однодневного курса без экзамена, либо любых более высоких или равноценных иностранных прав. Экскурсии с капитаном это не касается: там судном управляет профессионал.",
      },
      titulin: {
        question: "Что такое titulín и как его получить?",
        answer:
          "Titulín — это Licencia de Navegación: самые быстрые судоводительские права Испании. Их получают за один день: 2 часа теории и 4 часа практики в лицензированной морской школе, без экзамена, и они бессрочные. Разрешают суда до 6 метров, днём и до 2 миль от укрытия: в нашем флоте это Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625.",
      },
      licenciasAceptadas: {
        question: "Какие лицензии вы принимаете для больших лодок?",
        answer:
          "Для лодок с лицензией достаточно Licencia de Navegación (LN), минимального судоводительского удостоверения: оно покрывает весь наш флот. Мы также принимаем PNB (Patrón de Navegación Básica), PER (Patrón de Embarcaciones de Recreo), Capitán de Yate, эквивалентные европейские лицензии и признанные международные, такие как ICC. Необходимо предъявить оригинал лицензии в день аренды.",
      },
      edadMinima: {
        question: "Каков минимальный возраст для аренды?",
        answer:
          "Капитану должно быть минимум 18 лет. Пассажиры без ограничения по возрасту (с ответственным взрослым). Дети до 12 лет должны носить спасательный жилет обязательно. Капитан должен предъявить действительный паспорт или удостоверение личности.",
      },
      experiencia: {
        question: "Нужен ли мне опыт управления судном?",
        answer:
          "Опыт не требуется. Мы предоставляем полное объяснение управления, карту разрешенной зоны, рекомендации по безопасности, прямой контакт для экстренных случаев и лодки, простые в управлении.",
      },
      queIncluye: {
        question: "Что включено в стоимость?",
        answer:
          "Включено: оборудованное судно, спасательные жилеты, комплект безопасности, якорь и трос, купальная лестница, инструкции и карта, базовая страховка и телефонная поддержка. Топливо оплачивается отдельно по расходу.",
      },
      combustible: {
        question: "Нужно ли мне платить за топливо?",
        answer:
          "Ни в одну из наших лодок топливо не включено. Лодки с лицензией выдаются с полным баком, а по окончании аренды наша команда сопровождает вас на заправку, чтобы снова заполнить бак. На частной экскурсии с капитаном топливо оплачивается отдельно, если только до бронирования не согласована фиксированная цена.",
      },
      extras: {
        question: "Какие дополнительные опции я могу добавить?",
        answer:
          "Доступные опции: SUP-борд (+25€), Маска для снорклинга (+5€), Подводная камера GoPro (+30€) и Профессиональный капитан (+100€).",
      },
      queLlevar: {
        question: "Что мне нужно взять с собой?",
        answer:
          "Обязательно: паспорт или удостоверение личности, лицензия на управление судном (если требуется), солнцезащитный крем, кепка/шляпа и полотенца. Рекомендуется: еда и напитки, солнцезащитные очки, нескользящая обувь, сменная одежда и камера/телефон в водонепроницаемом чехле.",
      },
      porDondeNavegar: {
        question: "По каким маршрутам я могу плавать?",
        answer:
          "Разрешённая зона: на север до Сан-Фелиу-де-Гишольс; на юг без ограничений. С Licencia de Navegación можно отходить до 2 миль от берега. Рекомендуемые бухты: Кала-Брава, Кала-Сан-Франсеск, пляж Льорета.",
      },
      seguridad: {
        question: "Какие меры безопасности у вас есть?",
        answer:
          "Сертифицированные спасательные жилеты для всех, комплект безопасности согласно нормам, GPS и плоттер на больших лодках, полная морская сигнализация, контакт 24ч для экстренных случаев и ежедневные проверки судов.",
      },
      malTiempo: {
        question: "Что будет, если погода плохая?",
        answer:
          "Если мы отменяем выход из-за непогоды, вы выбираете: новая дата без доплат, ваучер на уплаченную сумму сроком на 12 месяцев или полный возврат деньгами. Критерий объективный: официальное прибрежное предупреждение AEMET для района на время вашей аренды, устойчивый ветер или порывы свыше 20 узлов либо решение нашего персонала по соображениям безопасности. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов, даже если мы бы вышли.",
      },
      emergencia: {
        question: "Что делать в случае чрезвычайной ситуации?",
        answer:
          "Порядок действий при ЧП: 1) Сохраняйте спокойствие, 2) Немедленно звоните нам по телефону +34 611 500 372, 3) Мы определим ваше местоположение благодаря GPS, установленным на наших лодках. Номера экстренных служб включены в инструктаж.",
      },
      horarios: {
        question: "Какое время аренды доступно?",
        answer:
          "Время аренды: Первая половина дня (09:00 - 13:00), Вторая половина дня (14:00 - 18:00), Полный день (09:00 - 17:00), Закат (18:00 - 21:00). Время может меняться в зависимости от сезона и наличия.",
      },
      llegadaPuerto: {
        question: "Когда мне нужно прибыть в порт?",
        answer:
          "Рекомендуем прибыть за 30 минут до времени отправления для регистрации и проверки документов, полного инструктажа по безопасности, объяснения управления, выдачи материалов и карты, и ответов на последние вопросы.",
      },
      parking: {
        question: "Есть ли парковка?",
        answer:
          "Варианты парковки: Парковка в порту 10€/аренда (внутри порта, перед лодкой), Синяя зона 1,5€/час (10 мин пешком), Бесплатная парковка (20/30 мин пешком). В высокий сезон рекомендуем бронировать место.",
      },
      equipaje: {
        question: "Могу ли я оставить багаж в порту?",
        answer:
          "Варианты для багажа: на судне (ограниченное место, но безопасно), камеры хранения в порту (5€/день за чемодан), отель/апартаменты (рекомендуем оставлять крупный багаж). Избегайте брать с собой ценные вещи.",
      },
      temporada: {
        question: "Когда открыт сезон?",
        answer:
          "Высокий сезон: Июнь - Сентябрь. Средний сезон: Апрель-Май и Октябрь. Закрыто: Ноябрь - Март. Лучшее время - май-июнь и сентябрь (меньше людей, хорошая погода).",
      },
      disponibilidad: {
        question: "Как я могу проверить наличие?",
        answer:
          "Вы можете проверить наличие через наш сайт (календарь в режиме реального времени), WhatsApp (немедленный ответ), телефон (прямой звонок) или email (подробные запросы).",
      },
      antelacion: {
        question: "За сколько заранее нужно бронировать?",
        answer:
          "Рекомендации: Высокий сезон минимум 1-2 недели, выходные 3-5 дней, будни возможна бронь в тот же день, большие группы максимально заранее. В июле-августе бронируйте минимум за 2 недели.",
      },
      comidaBebida: {
        question: "Можно ли брать еду и напитки на борт?",
        answer:
          "Конечно! Вы можете взять свою еду, напитки и закуски. На борту есть холодильник. Просим только не использовать стекло из соображений безопасности.",
      },
      fianza: {
        question: "Что такое залог и когда его возвращают?",
        answer:
          "Залог - это гарантийный депозит (200-500€ в зависимости от лодки), который оплачивается в порту перед выходом и возвращается полностью при возврате, если лодка в хорошем состоянии.",
      },
      equipoSeguridad: {
        question: "Какое оборудование безопасности включает лодка?",
        answer:
          "Все наши лодки включают спасательные жилеты для всех пассажиров, аптечку первой помощи, огнетушитель, якорь и комплект сигнализации согласно нормам.",
      },
      descuentos: {
        question: "Есть ли скидки для групп или при раннем бронировании?",
        answer:
          "Цена, которую вы видите, окончательная: мы не используем промокоды. Аренда на целый день выходит дешевле в пересчёте на час, чем на полдня, а для больших групп мы подготовим расчёт в WhatsApp.",
      },
      hastaDondeNavegar: {
        question: "Как далеко я могу уплыть от Бланеса?",
        answer:
          "На север до Сан-Фелиу-де-Гишольс, на юг без ограничений. Рекомендуем бухты Са-Форканера, Кала-Бона и Кала-Сан-Франсеск.",
      },
      mascotas: {
        question: "Можно ли брать домашних животных на борт?",
        answer:
          "Да, домашние животные приветствуются на наших лодках. Рекомендуем взять свежую воду и полотенце для вашего питомца. Животное должно носить спасательный жилет, если он доступен.",
      },
      pesca: {
        question: "Можно ли рыбачить с лодки?",
        answer:
          "Да, вы можете рыбачить с наших лодок. Вам понадобится собственная лицензия на любительскую рыбалку. Мы не предоставляем рыболовное снаряжение, но вы можете взять свое.",
      },
      diferenciaLicencia: {
        question: "В чем разница между лодками без лицензии и с лицензией?",
        answer:
          "До 30 сентября 2026 года мы сдавали лодки без лицензии мощностью до 15 л.с. на 4-5 мест. С 1 октября 2026 года для аренды по закону нужны права, поэтому мы сдаём наши катера для владельцев прав: моторы 80-115 л.с., до 7 человек и запас хода до Тосса-де-Мар, от {licBaja2h}€ (топливо не включено). Достаточно Licencia de Navegación, однодневного курса без экзамена.",
      },
      precioBlanesVsLloret: {
        question: "Дешевле ли арендовать лодку в Бланесе или в Льорет-де-Мар?",
        answer:
          "Мы работаем из порта Бланеса с собственным флотом: катера с лицензией от {licBaja2h}€ за 2 часа в низкий сезон и частная экскурсия с капитаном. Без посредников мы предлагаем более конкурентные цены, чем в других городах, например в Льорет-де-Мар или Тосса-де-Мар.",
      },
      barcoGrupoGrande: {
        question: "Какую лодку вы рекомендуете для большой группы?",
        answer:
          "Для больших групп рекомендуем Pacific Craft 625 (до 7 человек, с лицензией) или нашу Частную экскурсию со шкипером (до 6 человек, без необходимости лицензии). Экскурсия со шкипером идеальна, если ни у кого в группе нет лицензии на управление судном, так как включает профессионального капитана, который отвезёт вас в лучшие бухты.",
      },
      precioCostaBrava: {
        question: "Сколько стоит арендовать лодку на Коста-Брава?",
        answer:
          "На Коста-Браве можно арендовать катер с лицензией от {licBaja2h}€ за 2 часа в Бланесе (топливо отдельно), с Licencia de Navegación или более высокими правами. Без прав частная экскурсия с капитаном стоит от {excursionBaja2h}€. Цены зависят от длительности, типа лодки и сезона. Июль и август это высокий сезон с более высокими ценами; июнь и сентябрь дают лучшее соотношение цены и качества.",
      },
      tossaBarco: {
        question: "Можно ли добраться на лодке в Тосса-де-Мар из Бланеса?",
        answer:
          "Да, Тосса-де-Мар находится в 30-45 минутах на лодке от Бланеса на одном из наших катеров с лицензией или на нашей частной экскурсии с капитаном. Прибрежный маршрут от Бланеса до Тоссы впечатляет дикими бухтами и скалами.",
      },
      excursionPatron: {
        question: "Сколько стоит экскурсия на лодке с капитаном?",
        answer:
          "Наши частные экскурсии с профессиональным капитаном начинаются от {excursionBaja2h}€ за 2 часа для до 6 человек. Капитан отвезет вас в лучшие бухты, позаботится обо всем управлении, и лицензия не требуется. Это идеальный вариант для семей или групп, которые хотят наслаждаться без забот.",
      },
      seguroSinExperiencia: {
        question: "Безопасно ли арендовать лодку без опыта?",
        answer:
          "Абсолютно безопасно. Перед выходом в море наша команда проводит 15-минутный инструктаж, где объясняет управление лодкой, правила навигации и разрешённую зону. У того, кто управляет, есть как минимум Licencia de Navegación с практикой, а в районе Бланеса спокойные и защищённые воды. Если вы не хотите стоять у штурвала, выходите в море с капитаном.",
      },
      barcoVsExcursion: {
        question: "Что лучше, арендовать лодку или экскурсию с капитаном?",
        answer:
          "Зависит от того, что вы ищете. Аренда катера с лицензией (от {licBaja2h}€ за 2 часа, с titulín) даёт полную свободу двигаться в своём темпе и исследовать самостоятельно. Экскурсия с капитаном (от {excursionBaja2h}€/2ч) идеальна, если вы хотите полностью расслабиться, у вас нет прав или вы хотите добраться до более дальних бухт, таких как Тосса-де-Мар.",
      },
      mejorEpoca: {
        question: "Какое лучшее время для аренды лодки в Бланесе?",
        answer:
          "Сентябрь - звездный месяц: вода в море достигает самой теплой температуры (24-25°C), цены среднего сезона, меньше туристов и отличные погодные условия. Июнь и первая половина июля также очень хорошие варианты.",
      },
    },
  },
  blogDetail: {
    breadcrumbHome: "Главная",
    breadcrumbBlog: "Блог",
    backToBlog: "Вернуться в блог",
    relatedArticles: "Похожие статьи",
    readMore: "Читать далее",
    notFoundTitle: "Статья не найдена",
    notFoundDescription: "Статья, которую вы ищете, не существует или была удалена.",
    shareArticle: "Поделиться статьёй",
    copyLink: "Скопировать ссылку",
    linkCopied: "Скопировано!",
    share: "Поделиться",
    minRead: "мин чтения",
    previousArticle: "Предыдущая статья",
    nextArticle: "Следующая статья",
    newsletterTitle: "Бесплатный гид по секретным бухтам",
    newsletterSubtitle: "Получите наш гид по лучшим бухтам, доступным только на лодке",
    newsletterPlaceholder: "Ваш email",
    newsletterButton: "Отправить",
    newsletterSuccess: "Гид отправлен! Проверьте вашу почту.",
    newsletterError: "Ошибка отправки. Попробуйте снова.",
    tableOfContents: "Содержание",
    ctaTitle: "Готовы к приключению?",
    ctaSubtitle: "Арендуйте катер с titulín или выходите в море с капитаном из порта Бланеса",
    ctaBookNow: "Забронировать",
    ctaWhatsApp: "Спросить в WhatsApp",
    relatedDestinationsTitle: "Связанные направления",
    relatedBlanesName: "Бланес",
    relatedBlanesDesc: "Базовый порт. Катера с лицензией и экскурсия с капитаном.",
    relatedLloretName: "Льорет-де-Мар",
    relatedLloretDesc: "Бухты и пляжи в 25 минутах на лодке от Бланеса.",
    relatedTossaName: "Тосса-де-Мар",
    relatedTossaDesc: "Средневековая Вила Велья и лучшие бухты Коста-Бравы.",
  },
  legalPages: {
    legalDisclaimer:
      "Данный текст доступен на нескольких языках. В случае расхождений или неясностей в переводе юридическую силу имеет версия на испанском (кастильском) языке.",
    privacy: {
      heroTitle: "Политика конфиденциальности",
      lastUpdated: "Последнее обновление: декабрь 2026 г.",
      sections: [
        {
          title: "1. Контролер обработки данных",
          body: "Владелец: DAMAR COSTA BRAVA S.L. (коммерческая марка Costa Brava Rent a Boat)\nНалоговый номер (CIF): B22566327\nАдрес: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Испания\nТелефон: +34 611 500 372\nКонтактная почта: info@costabravarentaboat.com",
        },
        {
          title: "2. Персональные данные, которые мы собираем",
          body: "Данные, которые вы нам предоставляете:\n- Бронирование или заявка: имя и фамилия, телефон, адрес электронной почты, язык, дата и время, судно, количество человек и дополнительные услуги.\n- Если вы запрашиваете судно из своего аккаунта Escola Nàutica Blanes, принадлежащей той же компании, эти же данные, указанное вами удостоверение на управление судном и ваш код скидки поступают к нам оттуда.\n- Магазин и подарочные карты: имя, адрес электронной почты, телефон и, если вы выбираете доставку на дом, адрес доставки. Данные банковской карты обрабатывает непосредственно Stripe; мы их не видим и не храним.\n- Бесплатный гид и рассылка: ваш адрес электронной почты и язык.\n- Вместе с вашей заявкой на бронирование мы сохраняем источник визита (кампанию или сайт, с которого вы к нам пришли).\n- В порту, при подписании договора: документ, удостоверяющий личность, и судоводительские права капитана.\n\nДанные, собираемые при посещении сайта:\n- Технические файлы cookie и файлы настроек (язык, ваш выбор в отношении cookie).\n- Только если вы принимаете cookie: данные о навигации (IP-адрес, браузер, посещённые страницы) и идентификаторы файлов cookie Google Analytics, Google Ads и Meta.\n\nМы не собираем данные особых категорий (здоровье, расовое происхождение, политические взгляды и т. д.) и данные детей младше 14 лет.",
        },
        {
          title: "3. Цель обработки и правовое основание",
          body: "Мы обрабатываем ваши данные для следующих целей и на следующих правовых основаниях (GDPR):\n\n- Управление и подтверждение бронирования судов: ст. 6.1.b, исполнение договора или преддоговорные меры по вашему запросу\n- Отправка напоминаний и сообщений, связанных с бронированием: ст. 6.1.b, исполнение договора\n- Продажа и доставка товаров магазина и подарочных карт: ст. 6.1.b, исполнение договора\n- Обслуживание клиентов и решение проблем: ст. 6.1.b и 6.1.f, исполнение договора / законный интерес\n- Отправка бесплатного гида и периодических писем с новостями и предложениями: ст. 6.1.a, согласие при подписке (отписаться можно из любого письма)\n- Статистический анализ веб-трафика (Google Analytics): ст. 6.1.a, согласие (баннер cookie)\n- Измерение эффективности нашей рекламы (Google Ads и Meta): ст. 6.1.a, согласие (баннер cookie). Только если вы его дали, при отправке заявки на бронирование мы передаём Meta ваши адрес электронной почты и телефон в хешированном виде (SHA-256), ваш IP-адрес и браузер, чтобы узнать, какое объявление привело к заявке\n- Соблюдение законодательных и налоговых обязательств: ст. 6.1.c, законодательное обязательство\n\nМы не принимаем автоматизированных решений, влекущих для вас юридические последствия, и не создаём профили на основе данных о вашем бронировании.\n\nАкция ADIOSPEDRO: если вы регистрируетесь на странице акции, мы обрабатываем ваше имя, email, мобильный номер и ник в Instagram, чтобы создать код, провести акцию и проверить достоверность данных при использовании скидки (ст. 6.1.b). Если вы отметите соответствующую галочку, также чтобы присылать новости и предложения (ст. 6.1.a). Если вы согласитесь на новости, письма отправляются через Resend (США), обработчик данных. Срок хранения: до 12 месяцев после окончания акции; новости и предложения до отписки.",
        },
        {
          title: "4. Сроки хранения",
          body: "- Данные бронирования, заказы магазина и подарочные карты: 5 лет с даты оказания услуги или покупки (RD 1619/2012, Закон 58/2003 Общий налоговый закон).\n- Переписка в WhatsApp/email: 1 год с последнего сообщения, за исключением текущих претензий.\n- Рассылка: до тех пор, пока вы не отпишетесь.\n- Данные веб-аналитики (Google Analytics): 14 месяцев.\n- Файлы cookie: срок хранения каждого указан в Политике Cookies.",
        },
        {
          title: "5. Получатели и международные передачи",
          body: "Для оказания услуги ваши данные обрабатывают от нашего имени следующие поставщики (обработчики данных):\n\n- Neon Inc. (США): база данных, в которой хранятся бронирования, заказы и подписки. Передача осуществляется на основе Типовых договорных положений Европейской комиссии.\n- Hetzner Online GmbH (Германия): хостинг веб-сервера в центрах обработки данных в ЕС.\n- Resend (Resend, Inc., США): отправка писем с подтверждениями, напоминаниями и рассылкой. Передача осуществляется на основе Типовых договорных положений Европейской комиссии.\n- Twilio Inc. (США): внутренние уведомления команде в WhatsApp о поступлении бронирования. Передача осуществляется в рамках Механизма защиты данных ЕС—США и на основе Типовых договорных положений.\n- Stripe Payments Europe Ltd. (Ирландия): оплата картой заказов магазина и подарочных карт. Stripe выступает обработчиком при проведении платежа и самостоятельным контролером в отношении собственных юридических обязательств (предотвращение мошенничества и финансовое регулирование).\n\nТолько если вы принимаете cookie:\n- Google LLC (США): Google Analytics, Google Tag Manager и Google Ads. Передача осуществляется в рамках Механизма защиты данных ЕС—США.\n- Meta Platforms Ireland Ltd. (Ирландия): пиксель Meta и Conversions API, для измерения эффективности нашей рекламы в Facebook и Instagram. Meta может передавать данные в США в рамках Механизма защиты данных ЕС—США.\n\nДругие получатели:\n- WhatsApp (Meta Platforms Ireland Ltd.): канал связи для управления бронированием, только если вы пишете нам в WhatsApp. Эта переписка также регулируется политикой конфиденциальности WhatsApp.\n- Laura Cabanas (Carrer del Carme 5, Lloret de Mar): если вы решите забрать заказ из магазина в её заведении, мы передадим ей ваше имя и номер заказа, чтобы она могла вам его выдать.\n- Транспортная компания: если вы выбираете доставку на дом — ваше имя, адрес и телефон для доставки.\n- Государственные органы и суды, когда этого требует закон.\n\nМы не продаём и не передаём ваши данные третьим лицам в коммерческих целях.",
        },
        {
          title: "6. Ваши права (ARCO+)",
          body: "В соответствии со статьями 15–22 GDPR и LOPD-GDD вы имеете право на:\n\n- Доступ: получить подтверждение того, обрабатываем ли мы ваши данные, и при необходимости их копию.\n- Исправление: потребовать исправления неточных данных.\n- Удаление (право на забвение): потребовать удаления ваших данных, когда они больше не нужны для целей, ради которых были собраны, за исключением случаев, когда закон обязывает их хранить.\n- Возражение: возразить против обработки, основанной на законном интересе.\n- Ограничение обработки: потребовать приостановить обработку на время рассмотрения жалобы.\n- Переносимость: получить ваши данные в структурированном машиночитаемом формате.\n- Отзыв согласия: вы можете в любой момент отозвать данное согласие, что не влияет на законность обработки до отзыва. Согласие на cookie — через «Настройки cookie» в нижней части страницы; согласие на рассылку — по ссылке для отписки в любом письме.\n\nКак воспользоваться своими правами: отправьте письмо на info@costabravarentaboat.com, указав право, которым хотите воспользоваться, с того адреса электронной почты, с которого вы делали бронирование или подписку. Документ, удостоверяющий личность, мы попросим только при обоснованных сомнениях в вашей личности (ст. 12.6 GDPR). Мы ответим в срок не более 1 месяца.\n\nЕсли вы считаете, что обработка не соответствует GDPR, вы вправе подать жалобу в Испанское агентство по защите данных (AEPD): www.aepd.es",
        },
        {
          title: "7. Меры безопасности",
          body: "Мы применяем соответствующие технические и организационные меры для защиты ваших данных от несанкционированного доступа, потери или случайного уничтожения в соответствии со ст. 32 GDPR:\n- Зашифрованная передача через HTTPS (TLS 1.2+)\n- Ограниченный доступ к данным с помощью аутентификации\n- Заголовки безопасности HTTP (Content-Security-Policy, X-Frame-Options и т. д.)\n- Ограничение частоты запросов (rate limiting) для предотвращения атак",
        },
        {
          title: "8. Файлы cookie",
          body: "Для получения подробной информации об используемых нами файлах cookie ознакомьтесь с нашей Политикой использования файлов cookie.",
        },
        {
          title: "9. Список ожидания Escola Nàutica Blanes",
          body: "Если вы записываетесь в список ожидания Escola Nàutica Blanes, в этом разделе объясняется, что мы делаем с вашими данными. Это тот же текст, который вы видите рядом с формой.\n\n- Данные: имя и фамилия, адрес электронной почты, телефон (по желанию), язык, код пригласившего вас человека (по желанию) и источник визита (кампания или сайт, которые привели вас к нам).\n- Контролер обработки: DAMAR COSTA BRAVA S.L., владелец Costa Brava Rent a Boat и Escola Nàutica Blanes.\n- Цель: Уведомить вас по электронной почте, когда у школы появится первый набор, и выдать вам ваш пригласительный код; если вы укажете телефон, также проверить вашу клиентскую скидку. Никакой рекламы третьих лиц и продажи данных.\n- Правовое основание: Ваше согласие (ст. 6.1.a GDPR), которое вы даёте, отметив флажок. Мы сохраняем дату и время, когда вы его дали. Вы можете отозвать его в любой момент, это не влияет на предыдущую обработку.\n- Срок хранения: Пока мы не сообщим вам об открытии и вы не решите, интересно ли вам, либо пока вы не попросите удалить данные. Если проект школы не состоится, данные всё равно будут удалены.\n- Получатели: Никто, кроме технических поставщиков, необходимых для работы сайта (хостинг сервера и базы данных), которые действуют как обработчики. Список ожидания хранится в собственной системе школы. В Google Analytics попадает только факт, что кто-то записался, без имени, почты и телефона.\n- Ваши права: Вы можете запросить доступ к своим данным, их исправление, удаление, ограничение обработки, переносимость и возразить против обработки. Напишите на {schoolEmail}, и мы решим вопрос. Если у вас есть аккаунт, вы сами видите и удаляете свои данные. Если вы считаете, что мы поступили неправильно, вы можете подать жалобу в Испанское агентство по защите данных (aepd.es).",
        },
        {
          title: "10. Список ожидания Boat Club",
          body: "Если вы записываетесь в список ожидания Boat Club, в этом разделе объясняется, что мы делаем с вашими данными.\n\n- Данные: имя и фамилия, телефон, адрес электронной почты (по желанию), язык, есть ли у вас базовая навигационная лицензия, интересующий вас план и источник визита (кампания или сайт, которые привели вас к нам).\n- Контролер обработки: DAMAR COSTA BRAVA S.L., владелец Costa Brava Rent a Boat и Boat Club.\n- Цель: Уведомить вас, когда мы откроем места, и рассказать о планах. Никакой рекламы третьих лиц и продажи данных.\n- Правовое основание: Ваше согласие (ст. 6.1.a GDPR), которое вы даёте, отправляя форму. Вы можете отозвать его в любой момент, это не влияет на предыдущую обработку.\n- Срок хранения: Пока мы не откроем места и вы не решите, интересно ли вам, либо пока вы не попросите удалить данные.\n- Получатели: Никто, кроме технических поставщиков, необходимых для работы сайта (хостинг сервера и базы данных), которые действуют как обработчики.\n- Измерение: В Google Analytics мы учитываем только то, что кто-то записался, без имени, почты и телефона. Если вы принимаете маркетинговые файлы cookie, мы также сообщаем об этом Meta с зашифрованными адресом вашей почты и номером телефона, чтобы измерять эффективность нашей рекламы.\n- Ваши права: Вы можете запросить доступ к своим данным, их исправление, удаление, ограничение обработки, переносимость и возразить против обработки. Напишите на costabravarentaboat@gmail.com, и мы решим вопрос. Если вы считаете, что мы поступили неправильно, вы можете подать жалобу в Испанское агентство по защите данных (aepd.es).",
        },
        {
          title: "11. Запросы от ИИ-ассистентов",
          body: "Мы предлагаем коннектор только для чтения, чтобы ИИ-ассистенты, такие как Claude или ChatGPT, могли узнавать о наших лодках, ценах и наличии мест, если вы решите им воспользоваться.\n\n- Что мы получаем: данные каждого запроса (например, лодку, дату или слова для поиска), IP-адрес и идентификатор сервиса ассистента. Мы не получаем вашу переписку, и коннектор никогда не запрашивает ваше имя, электронную почту или телефон.\n- Цель и правовое основание: Ответ на запрос и защита сервиса от злоупотреблений. Законный интерес (ст. 6.1.f GDPR).\n- Срок хранения: Мы не храним запросы. IP-адрес используется лишь кратковременно, чтобы ограничить число обращений. Если запрос завершился ошибкой, может сохраниться техническая запись об ошибке, чтобы мы могли её исправить.\n- Получатели: Никто, кроме технических поставщиков, на чьих серверах размещён сервис.\n- Бронирование: Коннектор ничего не бронирует. Если вы откроете ссылку и отправите форму заявки, действуют разделы 2-5, и мы сохраняем, от какого ассистента вы пришли.\n- Ассистент: Вашу переписку обрабатывает поставщик ассистента в соответствии с собственной политикой конфиденциальности.",
        },
        {
          title: "12. Изменения в этой политике",
          body: "Мы можем обновлять данную политику конфиденциальности для отражения законодательных изменений или изменений в наших услугах. Мы уведомим вас о существенных изменениях с помощью объявления на сайте. Дата последнего обновления всегда указывается в начале этого документа.",
        },
      ],
    },
    cookies: {
      heroTitle: "Политика использования файлов cookie",
      lastUpdated: "Последнее обновление: ноябрь 2026 г.",
      sections: [
        {
          title: "1. Что такое файлы cookie",
          body: "Файл cookie — это небольшой файл, который сайт сохраняет в вашем браузере, чтобы запомнить информацию о вашем визите. Настоящая политика в соответствии со статьёй 22.2 Закона 34/2002 (LSSI-CE) объясняет, какие файлы cookie и аналогичные технологии (например, локальное хранилище браузера) использует costabravarentaboat.com, для чего и как долго.",
        },
        {
          title: "2. Технические файлы cookie и файлы настроек (всегда активны)",
          body: "Они необходимы для работы сайта или чтобы запомнить ваш выбор. Согласия не требуют.\n\n- cookieConsent (собственный, cookie и локальное хранилище): сохраняет ваш выбор в баннере cookie. Срок: 1 год.\n- costa-brava-language (собственный, cookie и локальное хранилище): выбранный язык. Срок: 1 год.\n- theme (собственный, локальное хранилище): светлая или тёмная тема. Хранится, пока вы не очистите данные браузера.\n- cbrb_lastVisit (собственный, локальное хранилище): дата вашего последнего визита, чтобы показать приветствие при возвращении. Хранится, пока вы не очистите данные браузера.\n- Сеансовые файлы cookie процесса бронирования и корзины магазина (собственные): удаляются при закрытии браузера.\n- Файлы cookie Stripe (сторонние, только на странице оплаты): предотвращение мошенничества при оплате.",
        },
        {
          title: "3. Собственное сеансовое хранилище для оценки кампаний",
          body: "Данные, которые сохраняются только в вашем браузере на время визита и удаляются при его закрытии. Третьим лицам не передаются.\n\n- cb_attribution и cbrab_utm (собственные, сеансовое хранилище): источник визита (utm-параметры кампании, с которой вы пришли). Если вы отправляете заявку на бронирование, они сохраняются вместе с ней, чтобы понять, какая кампания работает.\n- ab_session_id (собственный, сеансовое хранилище): случайный идентификатор, чтобы в A/B-тестах последовательно показывать одну и ту же версию страницы.",
        },
        {
          title: "4. Аналитические файлы cookie (только с вашего согласия)",
          body: "Позволяют подсчитывать посещения и понимать, какие страницы работают лучше. Устанавливаются, только если вы нажмёте «Принять все»; до этого ни один скрипт Google не загружается.\n\n- _ga (Google Analytics, Google LLC): различает уникальных пользователей. Срок: 2 года.\n- _ga_<ID> (Google Analytics, Google LLC): сохраняет состояние сеанса. Срок: 2 года.",
        },
        {
          title: "5. Рекламные файлы cookie (только с вашего согласия)",
          body: "Служат для оценки того, какие объявления в Google, Facebook и Instagram приносят бронирования. Устанавливаются, только если вы нажмёте «Принять все».\n\n- _gcl_au и _gcl_aw (Google Ads, Google LLC): связывают визиты и бронирования с объявлением Google. Срок: 90 дней.\n- _fbp (Meta Platforms Ireland Ltd.): идентифицирует браузер для оценки рекламы Meta. Срок: 90 дней.\n- _fbc (Meta Platforms Ireland Ltd.): сохраняет клик по объявлению Meta. Срок: 90 дней.\n- _msclkid (Microsoft Advertising, собственный): сохраняет клик по объявлению Bing. Срок: 90 дней.\n\nС вашего согласия мы также используем Conversions API от Meta, описанный в Политике Конфиденциальности.",
        },
        {
          title: "6. Как принять, отклонить или отозвать согласие",
          body: "При первом посещении вы увидите баннер с двумя равнозначными вариантами: «Принять все» и «Только необходимые». Если вы выберете «Только необходимые», используются только технические файлы cookie из раздела 2 и сеансовое хранилище из раздела 3.\n\nВы можете в любой момент изменить решение по ссылке «Настройки cookie» в нижней части страницы: баннер появится снова, и если вы отзовёте согласие, мы удалим аналитические и рекламные файлы cookie и перезагрузим страницу.\n\nВы также можете заблокировать или удалить файлы cookie в настройках браузера (Chrome, Firefox, Safari или Edge). Если заблокировать технические файлы cookie, часть сайта может перестать работать.",
        },
        {
          title: "7. Международные передачи",
          body: "Google и Meta могут обрабатывать данные в США. Такие передачи осуществляются в рамках Механизма защиты данных ЕС—США. Подробнее — в Политике Конфиденциальности.",
        },
        {
          title: "8. Контакты",
          body: "Если у вас есть вопросы об этой политике, напишите нам на info@costabravarentaboat.com.",
        },
      ],
    },
    condicionesGeneralesPage: {
      langNoticeBody:
        "Текст договора аренды составлен на испанском языке, и именно эта версия имеет преимущественную силу. Эквивалентные условия на вашем языке вы можете прочитать в разделе {termsLink}.",
      langNoticeLink: "Условия и положения",
    },

    terms: {
      heroTitle: "Условия и положения",
      lastUpdated: "Последнее обновление: ноябрь 2026 г.",
      sections: [
        {
          title: "1. Идентификация владельца",
          body: "Наименование компании: DAMAR COSTA BRAVA S.L. (работает под коммерческой маркой Costa Brava Rent a Boat)\nНалоговый номер (CIF): B22566327\nЮридический адрес: Carrer Delícia, 1, 17310 Lloret de Mar, Girona, Испания\nКонтактный телефон: +34 611 500 372\nЭлектронная почта: info@costabravarentaboat.com\nВид деятельности: аренда прогулочных судов (при наличии судоводительских прав или с капитаном) и гидроциклов в порту Бланеса, Коста-Брава.",
        },
        {
          title: "2. Предмет",
          body: "Настоящие Общие условия регулируют договорные отношения между Costa Brava Rent a Boat (далее, арендодатель) и любым лицом, использующим веб-сайт costabravarentaboat.com или заказывающим услуги аренды судов (далее, клиент).\n\nИспользование веб-сайта и оформление бронирования означает полное и безоговорочное принятие настоящих условий.",
        },
        {
          title: "3. Процесс бронирования",
          body: "Сайт принимает заявки на бронирование. Клиент заполняет форму с указанием даты, судна, продолжительности и контактных данных. Поставщик услуг вручную подтверждает наличие свободных мест и отправляет подтверждение через WhatsApp или по электронной почте.\n\nПри аренде судов оплата производится лично в порту Бланеса в момент посадки: сайт не списывает стоимость аренды автоматически. Товары магазина и подарочные карты, напротив, оплачиваются онлайн картой в момент покупки, согласно разделам с 13 по 17.\n\nБронирование становится окончательным только после явного подтверждения со стороны поставщика услуг.\n\nПраво на отказ: аренда судна или гидроцикла на конкретную дату является услугой в сфере досуга и в соответствии со статьёй 103.l испанского Королевского законодательного декрета 1/2007 не подпадает под 14-дневное право на отказ. Изменения и отмены регулируются разделом 7.",
        },
        {
          title: "4. Требования к арендатору",
          body: "- Капитан должен быть старше 18 лет и предъявить действующий DNI или паспорт.\n- Капитан должен предъявить оригинал судоводительских прав (Licencia de Navegación, PER, PNB, Capitán de Yate или европейский эквивалент). С 1 октября 2026 г. (RD 1188/2025) суда без прав в аренду не сдаются; на экскурсии с профессиональным капитаном клиенту права не нужны.\n- Несовершеннолетние должны сопровождаться ответственным взрослым и обязаны носить спасательный жилет во время плавания.",
        },
        {
          title: "5. Залог и условия оплаты",
          body: "Перед выходом в море вносится залог (500 € за суда, требующие прав), который полностью возвращается по возвращении, если судно сдано в том же состоянии, в каком было получено. Действующая сумма всегда указана в момент бронирования и в договоре, подписываемом в порту.\n\nКлиент может добровольно оформить Уменьшенный залог, снижающий удерживаемую сумму за фиксированную плату. Это собственная коммерческая гарантия, а не договор страхования; её стоимость не возвращается.\n\nВ случае повреждений, утраты снаряжения или нарушения разрешённой зоны плавания поставщик услуг вправе удержать залог полностью или частично для покрытия расходов.",
        },
        {
          title: "6. Зона плавания и продолжительность",
          body: "Разрешённая зона: на север до порта Сант-Фелиу-де-Гишольс и в любом случае в пределах двух миль от берега и в рамках судоводительских прав капитана. При выходе за пределы этой зоны прогулка не покрывается страховкой.\n\nМаксимальная скорость в портах и в обозначенных буями каналах у пляжей составляет 3 узла. Необходимо соблюдать зону купания, вставать на якорь за жёлтыми буями, держаться далее 200 м от пляжей и скал и сохранять 100 м дистанции до буёв с флагом аквалангистов.\n\nСуда должны вернуться в порт Бланеса до окончания забронированного интервала. Если возврат происходит позже установленного времени без предупреждения, за каждые полные или неполные 30 минут опоздания взимается действующая почасовая ставка лодки, увеличенная на 50 % (для лодок без цены за 1 час почасовой ставкой считается половина цены за 2 часа в соответствующем сезоне).",
        },
        {
          title: "7. Политика отмены",
          body: "- Бесплатный перенос даты за 7 дней до выхода, при наличии свободной лодки.\n- Отмена выхода компанией из-за непогоды: клиент выбирает новую дату без доплат, ваучер на уплаченную сумму сроком на 12 месяцев или полный возврат уплаченных сумм деньгами.\n- Объективный критерий отмены: официальное прибрежное предупреждение AEMET для района плавания во время аренды, устойчивый ветер или порывы свыше двадцати узлов либо решение персонала компании по соображениям безопасности.\n- Оформленная Гарантия на случай непогоды: клиент может сам отменить аренду до времени выхода с полным возвратом уплаченных за аренду сумм (за вычетом стоимости самой гарантии, которая возврату не подлежит), если прогноз AEMET, опубликованный накануне для района и интервала аренды, даёт прибрежное предупреждение либо устойчивый ветер или порывы от пятнадцати узлов, даже если компания считает выход возможным.\n- Если выход невозможен по вине компании (поломка и т. п.), уплаченные суммы возвращаются.\n- Вне перечисленных случаев отмена клиентом или неявка не дают права на возврат подтверждённых бронирований с предоплатой.\n\nГарантия на случай непогоды и Сниженный залог являются собственными коммерческими гарантиями Costa Brava Rent a Boat и не являются договором страхования. Решение об отмене выхода из-за погодных условий принимает компания по соображениям безопасности, без ущерба для права клиента по Гарантии на случай непогоды. Письменное уведомление на info@costabravarentaboat.com или WhatsApp +34 611 500 372.",
        },
        {
          title: "8. Обязанности клиента",
          body: "Клиент обязуется:\n- Использовать судно в соответствии с инструкциями, полученными во время инструктажа по безопасности.\n- Не превышать максимальную разрешённую вместимость для каждого судна.\n- Не заниматься запрещённой деятельностью (незаконная рыбалка, доступ в охраняемые морские заповедники, употребление веществ во время плавания и т. д.).\n- Немедленно уведомлять арендодателя о любых происшествиях, неисправностях или авариях.\n- Соблюдать правила Морской капитанской службы Жироны и морские знаки.",
        },
        {
          title: "9. Ответственность и страхование",
          body: "Все суда имеют обязательное страхование гражданской ответственности для прогулочных судов (Королевский указ 607/1999), дополненное добровольным страхованием, которое покрывает ущерб, причинённый третьим лицам. Кроме того, действует страхование от несчастных случаев для находящихся на борту: медицинская помощь и выплата в случае смерти или инвалидности согласно суммам полиса каждого судна. Покрытие действует во время навигации в разрешённой зоне и в пределах сертифицированного числа мест на каждом судне: его превышение оставляет весь выход без покрытия.\n\nИсключаются виды деятельности, связанные с буксировкой приспособлений (бананы, надувные круги, лыжи и подобное), за которые отвечает арендатор. Также не покрывается ущерб, вызванный небрежным использованием, состоянием опьянения, плаванием вне разрешённой зоны, игнорированием неблагоприятных погодных условий после предупреждения или несоблюдением инструкций по безопасности.\n\nПеред выходом в море клиента информируют о точном объёме полиса; любой ущерб, превышающий покрытие или залог, несёт арендатор.",
        },
        {
          title: "10. Интеллектуальная собственность",
          body: "Всё содержимое веб-сайта (тексты, изображения, логотипы, товарные знаки, дизайн) является собственностью Costa Brava Rent a Boat или третьих лиц по лицензии. Запрещается его воспроизведение, распространение или изменение без явного письменного разрешения.",
        },
        {
          title: "11. Применимое законодательство и юрисдикция",
          body: "Настоящие условия регулируются законодательством Испании. Компетентными по любым спорам являются суды Бланеса, без ущерба для подсудности, которая по закону полагается клиенту-потребителю и от которой он ни в коем случае не отказывается.\n\nВ распоряжении клиента-потребителя официальные бланки жалоб; он также может обратиться в государственные службы защиты прав потребителей (Agència Catalana del Consum).",
        },
        {
          title: "12. Изменения",
          body: "Costa Brava Rent a Boat оставляет за собой право изменять эти условия в любое время, публикуя новую версию на веб-сайте. Применяется версия, действующая на момент бронирования.",
        },
        {
          title: "13. Интернет-магазин: идентификация продавца",
          body: "Разделы с 13 по 16 регулируют исключительно покупку физических товаров в разделе Магазин этого веб-сайта (подарочные карты и активности на гидроциклах регулируются разделами 17 и 18) (коллекция Costa Brava Culture, в сотрудничестве с Laura Cabanas). Продавцом этих товаров является DAMAR COSTA BRAVA S.L., налоговый номер (CIF) B22566327, адрес для уведомлений: Carrer Esplanada del Port, 17300 Бланес, Жирона, Испания, телефон +34 611 500 372, электронная почта info@costabravarentaboat.com (далее продавец). Разделы с 1 по 12 относятся к услуге аренды судов и не применяются к покупкам в магазине.",
        },
        {
          title: "14. Интернет-магазин: цены, оплата и доставка",
          body: "Все цены магазина указаны в евро и включают НДС. Оплата производится заранее через защищённый платёжный сервис Stripe; продавец не имеет доступа к данным карты и не хранит их.\n\nВарианты получения:\n- Бесплатный самовывоз в порту Бланеса, время согласовывается по WhatsApp.\n- Бесплатный самовывоз в магазине Laura Cabanas, Carrer del Carme 5, Льорет-де-Мар.\n- Доставка на дом по материковой Испании за 4,95 EUR, ориентировочный срок от 3 до 7 рабочих дней с момента подтверждения оплаты.\n\nЕсли после оплаты товар окажется недоступен, продавец сообщит об этом клиенту как можно скорее и вернёт соответствующую сумму.",
        },
        {
          title: "15. Интернет-магазин: право на отказ от покупки",
          body: "Клиент имеет право отказаться от покупки без объяснения причин в течение 14 календарных дней с момента получения или самовывоза товара. Для этого достаточно однозначного заявления в указанный срок по электронной почте info@costabravarentaboat.com или по WhatsApp на номер +34 611 500 372 с указанием номера заказа. Можно использовать следующий образец, хотя он не обязателен: настоящим сообщаю об отказе от договора купли-продажи следующего товара [товар], заказанного [дата] и полученного [дата]; имя, адрес и дата.\n\nТовар должен быть возвращён неиспользованным и в первоначальном состоянии не позднее 14 календарных дней с момента уведомления, путём передачи в один из двух пунктов самовывоза или отправки по адресу, указанному продавцом; прямые расходы на возврат почтой несёт клиент. Продавец вернёт все полученные платежи, включая первоначальные расходы на доставку, если они были, в течение 14 календарных дней с момента уведомления об отказе тем же способом оплаты, что и при покупке; возврат средств может быть задержан до получения товара или доказательства его отправки.",
        },
        {
          title: "16. Интернет-магазин: законная гарантия и претензии",
          body: "Все товары магазина имеют законную гарантию соответствия сроком 3 года с момента доставки в соответствии с испанским Королевским законодательным декретом 1/2007. Если товар имеет несоответствие (производственный дефект, повреждение при транспортировке или иное расхождение с купленным), клиент может потребовать его бесплатный ремонт или замену, а если это невозможно или несоразмерно, снижение цены или расторжение покупки; в этих случаях расходы на возврат несёт продавец.\n\nПо любым претензиям, связанным с магазином, клиент может обратиться к продавцу по каналам, указанным в разделе 13. Для потребителей доступны бланки претензий.",
        },
        {
          title: "17. Подарочные карты",
          body: "Подарочные карты приобретаются онлайн банковской картой и доставляются по электронной почте с уникальным кодом. Они действительны 12 месяцев с момента выпуска, могут быть использованы для любой услуги аренды при наличии свободных мест, не делятся между несколькими бронированиями и не обмениваются на деньги.\n\nВы можете отказаться от покупки подарочной карты в течение 14 календарных дней с момента покупки без объяснения причин, если код не был использован: достаточно написать на info@costabravarentaboat.com или в WhatsApp на номер +34 611 500 372, и мы вернём сумму тем же способом оплаты не позднее чем через 14 дней. Если карта не будет использована в течение срока действия, сумма не возвращается.",
        },
        {
          title: "18. Гидроциклы и другие водные активности",
          body: "Гидроциклы и eFoil, предлагаемые на этом сайте, предоставляются по заявке: сайт принимает запрос, а услуга подтверждается, оформляется и оплачивается непосредственно в точке старта. Они не требуют судоводительских прав и всегда проводятся на огороженной трассе или на экскурсии в сопровождении инструктора.\n\nУчастник должен быть старше 18 лет (либо несовершеннолетним в сопровождении ответственного взрослого в тех форматах, где это допускается), постоянно следовать указаниям инструктора и использовать спасательный жилет на протяжении всей активности. Конкретные финансовые условия, залог при его наличии и правила отмены для этих активностей сообщаются клиенту в момент подтверждения заявки.",
        },
      ],
    },
    legalNotice: {
      heroTitle: "Правовая информация",
      lastUpdated: "Последнее обновление: ноябрь 2026 г.",
      identificationTitle: "1. Идентификационные данные владельца",
      labels: {
        legalName: "Наименование компании",
        taxId: "Налоговый номер (CIF)",
        registry: "Регистрационные данные",
        address: "Юридический адрес",
        phone: "Телефон",
        email: "Электронная почта",
        activity: "Вид деятельности",
      },
      activityValue: "Аренда прогулочных судов (при наличии судоводительских прав или с капитаном) и гидроциклов в порту Бланеса (Жирона), а также продажа товаров собственной коллекции и подарочных карт через интернет-магазин.",
      sections: [
        {
          title: "2. Предмет и сфера применения",
          body: "Настоящая правовая информация содержит сведения, которые статья 10 испанского закона 34/2002 об услугах информационного общества и электронной торговле (LSSI-CE) обязывает предоставлять пользователям сайта costabravarentaboat.com.\n\nДоступ к сайту придаёт статус пользователя и означает принятие изложенных здесь условий. Договорные условия аренды и магазина изложены в Условиях использования и в Общих условиях аренды, которые имеют преимущественную силу над настоящим документом во всём, что касается заключения договора.",
        },
        {
          title: "3. Интеллектуальная и промышленная собственность",
          body: "Содержимое этого сайта (тексты, фотографии, иллюстрации, логотипы, товарные знаки, дизайн и код) принадлежит поставщику услуг или третьим лицам, разрешившим его использование. Запрещается его воспроизведение, распространение, публичное сообщение или переработка без прямого письменного разрешения.\n\nТоварные знаки и коммерческие обозначения третьих лиц, которые могут появляться на сайте, принадлежат их владельцам, и их упоминание не означает спонсорства или рекомендации.",
        },
        {
          title: "4. Ответственность и ссылки на сторонние ресурсы",
          body: "Поставщик услуг не несёт ответственности за то, как пользователи используют содержимое сайта, а также за ущерб от перерывов в работе сервиса, находящихся вне его контроля.\n\nСайт может содержать ссылки на сторонние сайты (например, компаний-партнёров или платёжных систем). Поставщик услуг не контролирует их содержимое и не несёт за него ответственности; ссылка не означает наличия отношений, одобрения или надзора.",
        },
        {
          title: "5. Применимое право и разрешение споров",
          body: "Настоящая правовая информация регулируется испанским законодательством. Компетентными по любым спорам являются суды Бланеса, без ущерба для подсудности, которая по закону полагается клиенту-потребителю.\n\nКлиентам доступны официальные бланки жалоб; они также могут обратиться в государственные службы защиты прав потребителей (Agència Catalana del Consum).",
        },
      ],
    },

    accessibility: {
      heroTitle: "Заявление о доступности",
      lastUpdated: "В соответствии с Королевским указом 1112/2018 от 7 сентября",
      sections: [
        {
          title: "Обязательство по обеспечению доступности",
          body: "Costa Brava Rent a Boat обязуется сделать свой веб-сайт costabravarentaboat.com доступным в соответствии с Королевским указом 1112/2018 от 7 сентября о доступности веб-сайтов и мобильных приложений государственного сектора, с учётом Руководства по доступности веб-контента (WCAG) 2.1, уровень AA.\n\nХотя данный сайт является частным и не подпадает строго под действие RD 1112/2018 (который применяется главным образом к государственному сектору), мы добровольно обязуемся достигнуть и поддерживать уровень соответствия WCAG 2.1 AA в интересах всех наших пользователей.",
        },
        {
          title: "Статус соответствия",
          body: "Данный веб-сайт частично соответствует WCAG 2.1, уровень AA. Известные несоответствия перечислены ниже.\n\nСоответствующие аспекты:\n- Метки aria-label на всех интерактивных элементах\n- Атрибуты alt на изображениях\n- Полная навигация с клавиатуры в формах и пользовательских выпадающих списках\n- Минимальный размер сенсорных областей (44×44 px)\n- Соотношение контрастности цвета WCAG AA в основном тексте\n- Формы с aria-describedby, aria-invalid и aria-required\n- Семантическая структура с иерархическими заголовками\n- Меню навигации с aria-expanded, aria-hidden и aria-current\n- Landmark-регионы (nav, main, footer) на всех страницах\n- Модальные диалоги с role=dialog, aria-modal и управлением фокусом\n- Выпадающие списки с ролями ARIA (combobox, listbox, option) и навигацией стрелками\n- Карусели с aria-live=polite и aria-roledescription\n- Декоративные значки с aria-hidden=true\n- Таблицы с scope=col в заголовках\n- Галерея с семантическими кнопками, доступными с клавиатуры",
        },
        {
          title: "Известные несоответствия",
          body: "- Контрастность заполнителей: некоторые поля форм содержат текст-заполнитель с контрастностью ниже 4.5:1 (ограничение браузера).\n- Заголовок CSP с встроенными скриптами: политика безопасности содержимого включает unsafe-inline, требуемый Google Tag Manager. Мы оцениваем альтернативы на основе nonce.\n\nПоследний аудит проведён: март 2026 г. Следующая проверка запланирована на: сентябрь 2026 г.",
        },
        {
          title: "Контакты и жалобы",
          body: "Если вы обнаружили барьеры доступности на нашем веб-сайте или вам нужен доступ к содержимому в альтернативном формате, вы можете связаться с нами:\n- Email: info@costabravarentaboat.com\n- Телефон: +34 611 500 372\n\nМы обязуемся ответить в течение максимум 5 рабочих дней.\n\nЕсли вы не получили удовлетворительный ответ, вы можете подать жалобу через Портал государственной администрации (https://administracion.gob.es).",
        },
        {
          title: "Дата обновления",
          body: "Данное заявление было обновлено 17 марта 2026 г. посредством самооценки.",
        },
      ],
    },
  },

  blogAuthorByline: {
    writtenBy: "Автор",
    publishedOn: "Опубликовано",
    updatedOn: "Обновлено",
    readMore: "Подробнее об авторе",
    verifiedProfilesLabel: "Подтверждённые профили",
  },

  homeReviewsBlock: {
    title: "Что говорят наши клиенты",
    subtitle: "Проверенные отзывы Google Maps",
    viewAll: "Посмотреть все отзывы",
    fallbackAuthor: "Проверенный клиент",
  },

  contentSummary: {
    keyTakeawaysTitle: "Ключевые моменты",
    quickFactsTitle: "Быстрые факты",
  },

  cookieBanner: {
    ariaLabel: "Уведомление о файлах cookie",
    wink: "Солёные куки, как море.",
    message:
      "Собственные cookie идут в комплекте. Сторонние, для аналитики и рекламы, поднимаются на борт только с вашего согласия.",
    cookiesPolicy: "Политика использования файлов cookie",
    privacyPolicy: "Политика конфиденциальности",
    essentialOnly: "Только необходимые",
    acceptAll: "Принять все",
  },

  relatedLocations: {
    boatTitle: "Направления на лодке",
    boatIntro: "Плывите из порта Бланеса на север Коста-Бравы",
    carTitle: "Остановились неподалёку?",
    carIntro: "Если вы на побережье Маресме, порт Бланеса всего в нескольких минутах езды на машине.",
    categoriesTitle: "Типы лодок",
    categoriesIntro: "Найдите идеальную лодку под свой опыт",
    viewDetails: "Подробнее",
    viewBoats: "Смотреть лодки",
    locations: {
      costaBrava: {
        name: "Аренда лодок на Коста-Браве",
        description: "Откройте всё побережье на лодке: маршруты, бухты и направления из порта Бланеса.",
        duration: "Весь регион",
      },
      blanes: {
        name: "Аренда лодок в Бланесе",
        description: "Базовый порт с бесплатной парковкой рядом со стоянкой. Отправная точка всех выходов в море.",
        duration: "Базовый порт",
      },
      lloret: {
        name: "Поездка в Льорет-де-Мар",
        description: "Оживлённые пляжи и скрытые бухты. Из Бланеса до Льорета 15-25 минут вдоль побережья.",
        duration: "15-25 мин на лодке",
      },
      tossa: {
        name: "Посетите Тоссу-де-Мар",
        description: "Средневековый городок за крепостными стенами, историческая жемчужина Коста-Бравы. Добраться можно на лодке с лицензией или на экскурсии с капитаном.",
        duration: "30-45 мин с лицензией",
      },
      malgrat: {
        name: "Мальграт-де-Мар",
        description: "Ближайший пункт аренды лодок для тех, кто остановился в Мальграте.",
        duration: "10 мин на машине",
      },
      santaSusanna: {
        name: "Санта-Сусанна",
        description: "Курортная зона в четверти часа от порта Бланеса.",
        duration: "15 мин на машине",
      },
      calella: {
        name: "Калелья",
        description: "Пляж Гран, старый город и порт Бланеса в 20 минутах.",
        duration: "20 мин на машине",
      },
      pineda: {
        name: "Пинеда-де-Мар",
        description: "Отельная зона с прямым сообщением на поезде R1 или на машине.",
        duration: "18 мин на машине",
      },
      palafolls: {
        name: "Палафольс",
        description: "Идеальная вылазка из кемпингов Палафольса.",
        duration: "12 мин на машине",
      },
      tordera: {
        name: "Тордера",
        description: "Ворота Коста-Бравы с удобной парковкой в порту.",
        duration: "15 мин на машине",
      },
    },
    categories: {
      licenseFree: {
        name: "Без прав: правила 2026",
        description: "С 1 октября 2026 года лодки без прав больше не сдаются. Ваши варианты: управлять самому с titulín или выйти с капитаном.",
        features: ["С titulín", "Без экзамена", "Или с капитаном"],
      },
      licensed: {
        name: "Лодки с лицензией",
        description: "Мощные суда для продвинутого плавания с судоводительским удостоверением.",
        features: ["80-115 л.с.", "Выше скорость", "Больше автономность"],
      },
    },
  },

  testimonios: {
    hero: {
      title: "Что говорят те, кто уже выходил с нами в море",
      subtitle:
        "Реальные отзывы семей, пар и компаний, которые уже выходили с нами из Бланеса. Без фильтров, без правок.",
      ratingLabel: "По {count} собранным отзывам",
    },
    intro: {
      title: "Реальные впечатления в море",
      paragraph1:
        "Каждый сезон сотни семей, пар и компаний друзей выходят из порта Бланес, чтобы открыть для себя самые красивые бухты Коста-Бравы. Это их слова, без фильтров.",
      paragraph2:
        "Мы говорим на 8 языках, сдаём катера для владельцев Licencia de Navegación и предлагаем частную экскурсию с капитаном, если вы хотите просто отдохнуть. Это не наши слова: это говорят те, кто уже был на борту.",
      imageAlt: "Пара плывёт на Trimarchi 57S вдоль Коста-Бравы",
    },
    filter: { title: "Фильтр по лодке", all: "Все" },
    card: { viewBoat: "Подробнее: {boat}" },
    pagination: { showMore: "Показать ещё отзывы", showing: "Показано {shown} из {total}" },
    photoBreakAlt: "Закат во время прогулки вдоль Коста-Бравы",
    cta: {
      title: "Готовы прожить свою историю в море?",
      paragraph:
        "Бронируйте без онлайн-оплаты: вы пишете нам, мы подтверждаем по WhatsApp, а в назначенный день остаётся только подняться на борт.",
      primary: "Посмотреть наш флот",
      secondary: "Частые вопросы",
    },
    countries: {
      ar: "Аргентина",
      at: "Австрия",
      be: "Бельгия",
      ca: "Канада",
      ch: "Швейцария",
      cl: "Чили",
      co: "Колумбия",
      cz: "Чехия",
      de: "Германия",
      dk: "Дания",
      es: "Испания",
      fr: "Франция",
      gb: "Великобритания",
      ie: "Ирландия",
      it: "Италия",
      mx: "Мексика",
      nl: "Нидерланды",
      no: "Норвегия",
      pl: "Польша",
      pt: "Португалия",
      ru: "Россия",
      se: "Швеция",
      us: "США",
    },
  },
  sharedSailing: {
    navLabel: "Social Boat",
    hero: {
      badge: "Social Boat · Новая концепция!",
      title: "Разделите лодку. Знакомьтесь. Живите Коста-Брава.",
      subtitle:
        "Присоединяйтесь к совместному выходу из Бланеса и проведите полдня среди бухт с новыми людьми.",
      priceHook: "4 часа · 40€/человека",
      priceNote: "Всего 10€ с человека в час",
      scarcity: "Мест на лодку ограничено · лист ожидания открыт",
      socialProof: "{rating}★ в Google · {count} отзывов",
      cta: "Записаться бесплатно",
    },
    chips: [
      "Управляет тот, у кого есть titulín",
      "Один из группы управляет",
      "Из порта Бланеса",
      "Апрель–Октябрь",
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Нужна ли лицензия?",
        a: "Да: с 1 октября 2026 года закон требует, чтобы у того, кто управляет лодкой, была как минимум Licencia de Navegación (titulín), однодневный курс без экзамена. Остальные в группе идут пассажирами. Мы адаптируем совместные выходы к этому правилу: запишитесь, и мы вам сообщим.",
      },
      {
        q: "Сколько стоит?",
        a: "10€ с человека в час. Полдня (4 часа) выходит 40€ с человека при совместной аренде лодки. Оплата оформляется отдельно, без онлайн-платежей.",
      },
      {
        q: "Я буду с незнакомыми людьми?",
        a: "Да, в этом и смысл: мы объединяем несколько человек или небольшие группы на одной лодке, чтобы знакомиться. Небольшие группы по 4–5 человек.",
      },
      {
        q: "Когда и откуда отправляемся?",
        a: "Из порта Бланеса, с апреля по октябрь (09:00–20:00). Мы готовим первые выходы: запишитесь, и мы сообщим.",
      },
    ],
    form: {
      title: "Забронируйте место в списке",
      subtitle: "Сообщим о первых выходах. Без обязательств.",
      name: "Имя",
      namePlaceholder: "Ваши имя и фамилия",
      phone: "Телефон / WhatsApp",
      email: "Эл. почта",
      emailHint: "Необязательно",
      people: "Сколько вас человек?",
      when: "Когда вы хотели бы выйти?",
      whenFlexible: "Гибко / в любое время",
      whenOptions: ["Гибко / в любое время", "Июнь", "Июль", "Август", "Сентябрь"],
      pilot: "Готовы ли вы сами управлять лодкой?",
      pilotHint: "Чтобы управлять лодкой, нужна Licencia de Navegación (titulín). Это помогает нам организовать группу.",
      pilotYes: "Да, без проблем",
      pilotMaybe: "Возможно",
      pilotNo: "Предпочитаю, чтобы управлял кто-то другой",
      message: "Хотите рассказать что-то ещё?",
      messagePlaceholder: "Расскажите, что вы ищете (необязательно)",
      submit: "Записаться бесплатно",
      submitting: "Отправка...",
      reassurance: "Без обязательств · мест ограничено",
      successTitle: "Вы в списке!",
      successText: "Спасибо. Вы узнаете первыми, как только мы откроем совместные выходы.",
      errorText: "Не удалось отправить ваши данные. Попробуйте снова или напишите нам в WhatsApp.",
      requiredError: "Пожалуйста, заполните имя и телефон.",
    },
  },
  routes: {
    title: 'Рекомендуемые Маршруты',
    subtitle: 'Откройте лучшие лодочные маршруты из порта Бланес',
    bookBoat: 'Забронировать лодку',
    introText: 'Из порта Бланес, ворот на Коста-Браву, у вас есть прямой доступ к одним из самых впечатляющих прибрежных маршрутов Средиземноморья. Каждый маршрут рассчитан на разный уровень подготовки и продолжительность, от часовых прогулок до экскурсий на целый день. Изучите наши',
    introFleetLink: 'доступные лодки',
    introSuffix: 'чтобы найти идеальную лодку для вашего маршрута.',
    lloretTitle: 'Льорет-де-Мар на лодке',
    lloretDesc: 'Золотые пляжи, скрытые бухты и ночная жизнь. Всего 25 мин на лодке из Бланеса.',
    tossaTitle: 'Тосса-де-Мар на лодке',
    tossaDesc: 'Средневековая Вила-Велья, впечатляющие скалы и самые нетронутые бухты Коста-Бравы.',
    pricesTitle: 'Цены и тарифы',
    pricesDesc: "Сезонные цены на наши катера для владельцев прав и на частную экскурсию с капитаном.",
    guide: {
      heading: 'Гид по навигации вдоль Коста-Брава из Бланеса',
      geographyTitle: 'Побережье: от Бланеса до Тосса-де-Мар',
      geographyBody: 'Порт Бланеса отмечает начало Коста-Брава. Направляясь на север, скала Са-Паломера сменяется чередой бухт с бирюзовой водой: Кала-Сан-Франсеск, Санта-Кристина и Кала-Треумаль — перед тем как достичь Льорет-де-Мар (около 25 минут на лодке), а далее Кала-Боаделья и дикие бухты Тосса-де-Мар со средневековым Вила-Велья, возвышающимся над морем. На лодке с лицензией маршрут Бланес–Тосса занимает около 30-45 минут спокойного плавания вдоль берега.',
      seaTitle: 'Морские условия и ветры',
      seaBody: "Южный участок Коста-Бравы летом, как правило, удобен для плавания. Утром море обычно спокойное; днём может подняться гарби, юго-западный бриз, который слегка рябит поверхность. Ветер, за которым нужно следить, это трамонтана, сильный северный ветер, способный быстро усилиться: всегда проверяйте морской прогноз погоды перед выходом. На наших катерах, которыми вы управляете с Licencia de Navegación, вы безопасно обойдёте все эти бухты.",
      calasTitle: 'Бухты и снорклинг',
      calasBody: 'Бухты между Бланесом и Тосса имеют скалистое дно и кристально чистую воду, идеальную для якорной стоянки и снорклинга. Кала-Бона, Кала-Треумаль и Санта-Кристина предлагают защищённые воды; в Льорете — Кала-Боаделья; а ближе к Тосса — Кала-Льевадо, Кала-Хиверола и Кала-Пола, многие из которых доступны только с моря. Помните: бросайте якорь на песчаном дне (никогда на лугах посидонии, которые охраняются) и травите достаточно троса, чтобы якорь зацепился.',
      seasonTitle: 'Лучшее время для навигации',
      seasonBody: 'Навигационный сезон длится с апреля по октябрь, время выходов — с 09:00 до 20:00. Июль и август предлагают самое тёплое и стабильное море, идеальное для купания и снорклинга; июнь и сентябрь отлично подходят тем, кто ищет менее многолюдные бухты и золотой свет. Вне сезона мы не работаем. В летние месяцы рекомендуем бронировать заранее: наличие лодок и временных слотов ограничено.',
    },
  },
  lastUpdated: {
    label: 'Последнее обновление',
  },
  relatedContent: {
    sectionTitle: "Вам также может понравиться",
    learnMore: "Подробнее",
    types: {
      blog: "Блог",
      actividad: "Активность",
      ubicacion: "Локация",
      guia: "Гид",
    },
    items: {
      locationBlanes: [
        { title: "Вся Коста-Брава на лодке", description: "Маршруты, бухты и направления из порта Бланеса" },
        { title: "10 лучших бухт Бланеса на лодке", description: "Откройте красивейшие бухты, доступные только с моря" },
        { title: "Снорклинг-тур на лодке", description: "Лучшие бухты для снорклинга рядом с Бланесом" },
        { title: "Аренда гидроцикла без лицензии", description: "Трасса и экскурсия на гидроцикле из Бланеса" },
        { title: "Маршруты на лодке из Бланеса", description: "5 маршрутов с интерактивными картами" },
      ],
      locationLloret: [
        { title: "Лучшие бухты Коста-Бравы на лодке", description: "10 самых живописных бухт между Бланесом и Тоссой" },
        { title: "Прогулка на лодке на закате", description: "Закат на борту лодки" },
        { title: "Лодки с лицензией", description: "Доплывите до Льорета и Тоссы сами, с titulín" },
        { title: "Аренда скутеров в Льорет-де-Мар", description: "Исследуйте Коста-Браву по дороге, скутеры от 45€/день со страховкой" },
        { title: "Гидроциклы рядом с Льоретом", description: "Трасса и экскурсия с инструктором на гидроцикле из Бланеса, без прав" },
      ],
      locationTossa: [
        { title: "Другие направления на Коста-Браве", description: "Все маршруты и бухты Коста-Бравы на лодке" },
        { title: "Лучшие бухты Коста-Бравы на лодке", description: "10 самых живописных бухт между Бланесом и Тоссой" },
        { title: "Лодки с лицензией", description: "До Тоссы за 30 минут на наших мощных лодках" },
        { title: "Рыбалка с лодки", description: "Спортивная рыбалка в водах Коста-Бравы" },
        { title: "Экскурсия на гидроцикле в Тоссу", description: "Гид-маршрут на гидроцикле из Бланеса в Тоссу-де-Мар" },
      ],
      locationCostaBrava: [
        { title: "Аренда лодок в Бланесе", description: "Базовый порт с бесплатной парковкой и всеми услугами" },
        { title: "Поездка в Льорет-де-Мар", description: "Живописные пляжи и бухты в 25 минутах на лодке" },
        { title: "Плавание до Тоссы-де-Мар", description: "Средневековая Вила-Велья и прозрачные бухты за 30-45 мин с лицензией" },
        { title: "Лучшие бухты Коста-Бравы на лодке", description: "10 самых живописных бухт между Бланесом и Тоссой" },
      ],
      activitySnorkel: [
        { title: "Лучшие бухты Бланеса на лодке", description: "Бухты с прозрачной водой — идеально для снорклинга" },
        { title: "Лодки с лицензией", description: "Бухты для снорклинга от Бланеса до Тоссы, с titulín" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
        { title: "Трасса на гидроцикле", description: "Адреналин на гидроцикле без лицензии у Бланеса" },
      ],
      activityFamilies: [
        { title: "Что взять с собой на лодку", description: "Полный чек-лист для дня в море" },
        { title: "Снорклинг-тур", description: "Идеальное занятие для детей" },
        { title: "Цены на аренду лодок", description: "Тарифы по сезонам" },
      ],
      activitySunset: [
        { title: "Маршруты на лодке из Бланеса", description: "5 маршрутов с интерактивными картами" },
        { title: "Лучшие бухты Коста-Бравы на лодке", description: "10 самых живописных бухт между Бланесом и Тоссой" },
        { title: "Лодки с лицензией", description: "Золотой час с собственного катера, с titulín" },
      ],
      activityFishing: [
        { title: "Лодки с лицензией", description: "Мощные лодки для рыбных мест" },
        { title: "Маршруты на лодке из Бланеса", description: "Лучшие зоны для рыбалки" },
        { title: "Аренда лодок Коста-Брава", description: "8 лодок в Бланесе" },
        { title: "Экскурсия на гидроцикле", description: "Гид-маршрут на гидроцикле из Бланеса в Тоссу-де-Мар" },
      ],
      categoryLicenseFree: [
        { title: "Лодка без лицензии или с лицензией", description: "Полное сравнительное руководство" },
        { title: "Лодки для семей", description: "Семейный день с titulín или с капитаном" },
        { title: "Что взять на борт", description: "Чек-лист для дня в море" },
        { title: "Аренда гидроцикла без лицензии", description: "Трасса и экскурсия на гидроцикле из Бланеса" },
      ],
      categoryLicensed: [
        { title: "Лодка без лицензии или с лицензией", description: "Полное сравнительное руководство" },
        { title: "Рыбалка с лодки", description: "Лодки с лицензией для рыбалки" },
        { title: "Поездка в Тоссу-де-Мар", description: "30 минут пути на лодке с лицензией" },
        { title: "Маршрут на лодке из Бланеса в Тоссу", description: "Время, бухты и советы, как пройти его самому за штурвалом" },
        { title: "Частная экскурсия со шкипером", description: "Без прав и без штурвала: шкипер отвезёт вас в Тоссу" },
        { title: "Boat Club в Бланесе", description: "Ходите по морю за ежемесячный взнос. Лист ожидания открыт" },
      ],
      jetskiHub: [
        { title: "Трасса на гидроцикле", description: "Управляйте гидроциклом без лицензии на контролируемой трассе у Бланеса" },
        { title: "Гид-экскурсия в Тоссу на гидроцикле", description: "Маршрут из Бланеса в Тоссу-де-Мар с инструктором" },
        { title: "eFoil в Бланесе", description: "Полёт над водой на электрической доске, с инструктором и без прав" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
      ],
      jetskiCircuito: [
        { title: "Аренда гидроцикла в Бланесе", description: "Все форматы катания на гидроцикле без лицензии" },
        { title: "Гид-экскурсия в Тоссу на гидроцикле", description: "Маршрут из Бланеса в Тоссу-де-Мар с инструктором" },
        { title: "eFoil в Бланесе", description: "Полёт над водой на электрической доске, с инструктором и без прав" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
      ],
      jetskiExcursion: [
        { title: "Аренда гидроцикла в Бланесе", description: "Все форматы катания на гидроцикле без лицензии" },
        { title: "Трасса на гидроцикле без лицензии", description: "Первое знакомство на контролируемой трассе у Бланеса" },
        { title: "Поездка в Тоссу-де-Мар", description: "Откройте Вила-Велью и её прозрачные бухты" },
        { title: "eFoil в Бланесе", description: "Полёт над водой на электрической доске, с инструктором и без прав" },
      ],
      efoilBlanes: [
        { title: "Аренда гидроцикла в Бланесе", description: "Все форматы катания на гидроцикле без лицензии" },
        { title: "Трасса на гидроцикле", description: "Управляйте гидроциклом без лицензии на контролируемой трассе у Бланеса" },
        { title: "Гид-экскурсия в Тоссу на гидроцикле", description: "Маршрут из Бланеса в Тоссу-де-Мар с инструктором" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
      ],
      locationMalgrat: [
        { title: "Аренда гидроцикла в Бланесе", description: "Трасса и экскурсия с инструктором на гидроцикле, в нескольких минутах от Мальграта" },
        { title: "Трасса на гидроцикле", description: "Управляйте гидроциклом без лицензии на контролируемой трассе у Бланеса" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
      ],
      locationSantaSusanna: [
        { title: "Аренда гидроцикла в Бланесе", description: "Трасса и экскурсия с инструктором на гидроцикле, в нескольких минутах от Санта-Сусанны" },
        { title: "Трасса на гидроцикле", description: "Управляйте гидроциклом без лицензии на контролируемой трассе у Бланеса" },
        { title: "Аренда лодок Бланес", description: "Всё об аренде лодки в порту Бланеса" },
      ],
      scooters: [
        { title: "Аренда лодок в Льорет-де-Мар", description: "Живописные пляжи и бухты из порта Бланеса" },
        { title: "Лодки с лицензией", description: "Управляйте с titulín, однодневным курсом без экзамена" },
        { title: "Аренда гидроцикла без лицензии", description: "Трасса и экскурсия на гидроцикле с гидом из Бланеса" },
        { title: "Поездка в Тоссу-де-Мар", description: "Откройте Вила-Велью и её прозрачные бухты" },
      ],
      boatClub: [
        { title: "Аренда лодок в Бланесе", description: "Всё об аренде лодки в порту Бланеса" },
        { title: "Лодки с правами", description: "Управляйте лодкой сами с правами" },
        { title: "Аренда лодки со шкипером", description: "Частная экскурсия со шкипером из порта Бланеса" },
        { title: "Права на лодку (Titulín)", description: "Что это и какие лодки позволяет водить" },
      ],
    },
  },
  occasionMatrix: {
    pages: {
      snorkel__locationBlanes: {
        seoTitle: 'Снорклинг на лодке из Бланеса: лучшие бухты | Costa Brava Rent a Boat',
        seoDescription: "Снорклинг с лодки из Бланеса в Кала Сант Франсеск, Са Форканера или Кала Треумаль. С 1 октября 2026 года: с titulín на наших катерах или с капитаном на частной экскурсии.",
        h1: 'Снорклинг на лодке из Бланеса',
        intro: "От порта Бланеса всего за несколько минут вы доберётесь до бухт с кристально чистой водой и скалистым дном, идеальных для снорклинга. С titulín вы берёте один из наших катеров, сами выбираете бухту, бросаете якорь и заходите в воду в своём ритме; без прав вы выходите в море с капитаном на частной экскурсии.",
        spotsTitle: 'Лучшие бухты для снорклинга рядом с Бланесом',
        spots: [
          {
            name: 'Кала Сант Франсеск (Кала Бона)',
            description: 'Защищённая сосновыми деревьями бухта у выхода из Бланеса, спокойная вода и боковые скалы, полные жизни: лучшее первое место для семейного снорклинга.',
          },
          {
            name: 'Са Форканера',
            description: 'Небольшая бухта под скалами ботанического сада Маримутра, глубокая и прозрачная вода, идеальна для плавания над скалистым дном.',
          },
          {
            name: 'Кала Треумаль',
            description: 'На границе Бланеса и Льорета, каменистое и песчаное дно привлекает рыб; хорошая якорная стоянка, защищённая от гарби.',
          },
          {
            name: 'Пунта-де-Санта-Анна',
            description: 'Рядом с замком Сан Жоан скалистые стены уходят в море с отличной видимостью для наблюдения за средиземноморской фауной.',
          },
        ],
        boatsTitle: 'Какую лодку выбрать для снорклинга',
        boatsIntro: "С 1 октября 2026 года аренда возможна с Licencia de Navegación (однодневный курс без экзамена) или выход в море с капитаном. С titulín вы управляете одним из трёх наших катеров для владельцев прав, на 6 или 7 мест; на частной экскурсии с капитаном, до 6 человек, права никому из группы не нужны.",
        practicalTitle: 'Практическая информация',
        practicalBody: "Сезон с апреля по октябрь, выходы с 09:00 до 20:00 из порта Бланеса. Все эти бухты находятся в нескольких минутах от порта. Возьмите маску и трубку, солнцезащитный крем и воду. Помните: бросайте якорь на песке, никогда на лугах посидонии.",
        faqTitle: 'Частые вопросы',
        faq: [
          {
            q: 'Нужна ли лицензия для снорклинга на лодке из Бланеса?',
            a: "Да: с 1 октября 2026 года для управления нужна как минимум Licencia de Navegación (titulín), однодневный курс без экзамена. Если ни у кого в группе нет прав, частная экскурсия с капитаном доставит вас в бухты.",
          },
          {
            q: 'Входит ли в стоимость снаряжение для снорклинга?',
            a: "Рекомендуем взять свои маску и трубку, чтобы размер был удобным. Учтите, что топливо не включено: оно оплачивается отдельно по расходу.",
          },
        ],
        ctaTitle: 'Забронируйте выход для снорклинга в Бланесе',
        ctaText: "Выберите дату и лодку, с titulín или с капитаном, и подготовьте лучший день снорклинга в бухтах Бланеса.",
      },
      snorkel__locationLloret: {
        seoTitle: 'Снорклинг на лодке в Льорет-де-Мар: бухты Боаделья и Баньс | Costa Brava Rent a Boat',
        seoDescription: 'Откройте лучшие бухты для снорклинга в Льорет-де-Мар на лодке из Бланеса: Кала Боаделья, Кала Баньс, Кала дельс Фрарес. Лодка с лицензией, около 25 минут плавания.',
        h1: 'Снорклинг на лодке в Льорет-де-Мар',
        intro: 'Льорет-де-Мар скрывает одни из лучших бухт с чистейшей водой на южной Коста Браве, многие доступны только с моря. Выходя из Бланеса, примерно за 25 минут вы доберётесь до его скалистых уголков и сможете исследовать их во время снорклинга без пляжных толп.',
        spotsTitle: 'Лучшие бухты для снорклинга в Льорет-де-Мар',
        spots: [
          {
            name: 'Кала Боаделья',
            description: 'Одна из красивейших бухт Льорета; её южный край, скалистый и с чистой водой, позволяет увидеть рыб, едва опустив голову в воду.',
          },
          {
            name: 'Кала Баньс',
            description: 'Скалистая впадина с тёмными утёсами и глубокой водой, классическое место для скального снорклинга с хорошей видимостью.',
          },
          {
            name: 'Кала дельс Фрарес',
            description: 'Небольшая галечная бухта в окружении вертикальных стен, убежище средиземноморской фауны — идеальна для неспешного плавания.',
          },
          {
            name: 'Санта Кристина',
            description: 'Широкая песчаная бухта со скалистыми краями; боковые участки предлагают лёгкий и безопасный снорклинг, идеальный для новичков.',
          },
        ],
        boatsTitle: 'Какую лодку выбрать, чтобы добраться до Льорета',
        boatsIntro: "Чтобы добраться до бухт Льорета, вам нужна одна из наших лодок с лицензией, которой вы управляете с titulín, или частная экскурсия с капитаном. Путь из Бланеса занимает около 25 минут, и вы можете посетить несколько бухт за один выход.",
        practicalTitle: 'Практическая информация',
        practicalBody: 'Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Путь до бухт Льорета — около 25 минут спокойного плавания вдоль берега. Возьмите маску и трубку, солнцезащитный крем и воду. Бросайте якорь на песке, никогда на лугах посидонии.',
        faqTitle: 'Частые вопросы',
        faq: [
          {
            q: 'Сколько времени занимает путь от Бланеса до бухт Льорета на лодке?',
            a: 'Около 25 минут спокойного плавания вдоль побережья, в зависимости от бухты и состояния моря.',
          },
          {
            q: 'Какие бухты Льорета лучше для снорклинга?',
            a: 'Кала Боаделья, Кала Баньс и Кала дельс Фрарес выделяются скалистым дном и прозрачностью воды.',
          },
        ],
        ctaTitle: 'Забронируйте выход для снорклинга в Льорет-де-Мар',
        ctaText: 'Выберите дату и лодку с лицензией и откройте бухты для снорклинга в Льорете, выходя из Бланеса.',
      },
      snorkel__locationTossa: {
        seoTitle: 'Снорклинг на лодке в Тосса-де-Мар: девственные бухты и защищённые воды | Costa Brava Rent a Boat',
        seoDescription: 'Займитесь снорклингом в чистых водах Тосса-де-Мар: Ла Мар Менуда, Кала Хиверола, Кала Пола. Выход на лодке с лицензией из Бланеса, 30-45 минут плавания.',
        h1: 'Снорклинг на лодке в Тосса-де-Мар',
        intro: 'Тосса-де-Мар — одно из лучших мест для снорклинга на Коста Браве: часть его побережья защищена, со скалистым дном и лугами, полными жизни. От Бланеса около 30-45 минут плавания на лодке с лицензией до самых диких бухт.',
        spotsTitle: 'Лучшие бухты для снорклинга в Тосса-де-Мар',
        spots: [
          {
            name: 'Ла Мар Менуда',
            description: 'Рядом со старым городом, бухта с защищёнными водами и скалистым дном, очень ценимая дайверами и любителями снорклинга за богатство фауны.',
          },
          {
            name: 'Кала Хиверола',
            description: 'Глубокая бухта, зажатая между горами, с особенно чистой водой и скалистыми стенами — идеальна для плавания с наблюдением за рыбами.',
          },
          {
            name: 'Кала Пола',
            description: 'Охраняемая природная зона к северу от Тоссы, со скалисто-песчаным дном и отличной прозрачностью.',
          },
          {
            name: 'Кала Футадера',
            description: 'Дикая бухта без автомобильного доступа, только морем или тропой; чистые и спокойные воды, эксклюзивное место для снорклинга.',
          },
        ],
        boatsTitle: 'Какую лодку выбрать, чтобы добраться до Тоссы',
        boatsIntro: "До Тоссы 30-45 минут из Бланеса на одной из наших лодок с лицензией, которой вы управляете с titulín, или на частной экскурсии с капитаном. Так можно провести день, исследуя несколько бухт.",
        practicalTitle: 'Практическая информация',
        practicalBody: 'Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Плавание до Тоссы занимает 30-45 минут; поэтому лучше бронировать на 4 часа или больше, чтобы насладиться местом без спешки. Возьмите маску и трубку, солнцезащитный крем и воду. Соблюдайте охраняемые зоны и бросайте якорь только на песке.',
        faqTitle: 'Частые вопросы',
        faq: [
          {
            q: 'Можно ли добраться от Бланеса до Тоссы на лодке без лицензии?',
            a: "Нет. С 1 октября 2026 года для аренды нужна как минимум Licencia de Navegación (titulín); с ней вы доберётесь до Тоссы за 30-45 минут из Бланеса. Без прав можно отправиться с капитаном на частной экскурсии.",
          },
          {
            q: 'Почему Тосса хороша для снорклинга?',
            a: 'Часть её побережья защищена, со скалистым дном и хорошо сохранившимися лугами; такие бухты, как Ла Мар Менуда или Хиверола, предлагают отличную видимость.',
          },
        ],
        ctaTitle: 'Забронируйте выход для снорклинга в Тосса-де-Мар',
        ctaText: 'Выберите дату и лодку с лицензией и посвятите день охраняемым бухтам Тоссы, выходя из Бланеса.',
      },
      snorkel__locationCostaBrava: {
        seoTitle: 'Снорклинг на лодке по Коста Браве: лучшие бухты из Бланеса | Costa Brava Rent a Boat',
        seoDescription: "Исследуйте на лодке лучшие бухты для снорклинга южной Коста-Бравы, от Бланеса до Тосса-де-Мар: с titulín на наших катерах или с капитаном на частной экскурсии.",
        h1: 'Снорклинг на лодке по Коста Браве',
        intro: 'Южный участок Коста Бравы, от Бланеса до Тосса-де-Мар, насчитывает десятки бухт со скалистым дном и прозрачной водой — идеальных для снорклинга. От порта Бланеса вы можете выбрать короткий выход к ближайшим бухтам или целодневное путешествие вдоль побережья.',
        spotsTitle: 'Обязательные к посещению бухты для снорклинга на южной Коста Браве',
        spots: [
          {
            name: 'Кала Сант Франсеск (Бланес)',
            description: "Самая доступная, защищённая и семейная бухта: идеальная отправная точка в нескольких минутах от порта.",
          },
          {
            name: 'Кала Боаделья (Льорет)',
            description: 'Скалистый уголок с чистой водой, одно из лучших мест для снорклинга на среднем участке побережья.',
          },
          {
            name: 'Кала Хиверола (Тосса)',
            description: 'Глубокая бухта с кристально чистой водой между гор, уже на северной оконечности маршрута.',
          },
          {
            name: 'Кала Пола (Тосса)',
            description: 'Охраняемая природная зона со скалисто-песчаным дном, награда для тех, кто проделал весь путь.',
          },
        ],
        boatsTitle: 'Какую лодку выбрать в зависимости от дальности маршрута',
        boatsIntro: "С 1 октября 2026 года аренда возможна с Licencia de Navegación (однодневный курс без экзамена) или выход в море с капитаном. Наши катера для владельцев прав позволяют за день посетить бухты Бланеса, Льорета и Тоссы; на частной экскурсии маршрут прокладывает наш капитан.",
        practicalTitle: 'Практическая информация',
        practicalBody: "Сезон с апреля по октябрь, выходы с 09:00 до 20:00 из порта Бланеса. На лодке с лицензией до Льорета около 25 минут, до Тоссы 30-45 минут. Возьмите маску и трубку, солнцезащитный крем и воду. Всегда бросайте якорь на песке, никогда на посидонии.",
        faqTitle: 'Частые вопросы',
        faq: [
          {
            q: 'Какой участок Коста Бравы можно пройти за один выход?',
            a: "На лодке с лицензией или на частной экскурсии с капитаном можно за день посетить бухты Бланеса, Льорета и Тоссы.",
          },
          {
            q: 'Какое лучшее время для снорклинга?',
            a: 'С июня по сентябрь море теплее и прозрачнее; июль и август предлагают лучшие условия, а июнь или сентябрь — более спокойные бухты.',
          },
        ],
        ctaTitle: 'Забронируйте маршрут для снорклинга по Коста Браве',
        ctaText: 'Выберите лодку в зависимости от дальности маршрута и откройте лучшие бухты побережья, выходя из Бланеса.',
      },
      families__locationBlanes: {
        seoTitle: "Аренда лодки для семьи в Бланесе | Costa Brava Rent a Boat",
        seoDescription:
          "Семейный день на лодке из Бланеса: тихие бухты, мелководье и просторные, устойчивые лодки до 7 мест. С titulín или с капитаном на частной экскурсии.",
        h1: "Аренда лодки для семьи в Бланесе",
        intro:
          "Семейный день на лодке из порта Бланеса один из лучших планов на Коста-Браве: защищённые бухты в нескольких минутах хода, спокойная вода, где дети купаются без волнения, и просторные, устойчивые лодки. С titulín за штурвалом вы сами; с капитаном вам остаётся только наслаждаться.",
        spotsTitle: "Лучшие бухты для семейного отдыха рядом с Бланесом",
        spots: [
          { name: "Cala Sant Francesc (Cala Bona)", description: "Песчаная бухта, защищённая соснами, со спокойной и мелкой водой у берега: любимица семей с маленькими детьми." },
          { name: "Cala Treumal", description: "Небольшая песчано-скалистая бухта между Бланесом и Льоретом, защищённая от ветра, идеальная для якорной стоянки и купания без волн." },
          { name: "Bahía de Blanes и Sa Palomera", description: "Большой пляж Бланеса рядом со скалой Sa Palomera, с услугами поблизости и открытой, но спокойной водой для первого купания недалеко от порта." },
        ],
        boatsTitle: "Какую лодку выбрать для семьи",
        boatsIntro:
          "Для семей мы рекомендуем просторные и устойчивые лодки на 6 или 7 мест. С 1 октября 2026 года аренда возможна с Licencia de Navegación (однодневный курс без экзамена), или вы выходите в море с капитаном на частной экскурсии, где права никому из группы не нужны.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, выходы с 09:00 до 20:00 из порта Бланеса. У нас есть спасательные жилеты всех размеров, включая детские. Возьмите солнцезащитный крем, кепку, воду и перекус. Ближайшие к Бланесу бухты находятся в нескольких минутах от порта.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Безопасно ли выходить на лодке с детьми?", a: "Да. У нас есть детские спасательные жилеты, ближайшие бухты спокойные и мелкие, а перед выходом мы объясняем управление и правила безопасности." },
          { q: "Нужна ли лицензия для семейного выхода из Бланеса?", a: "Да: с 1 октября 2026 года тому, кто управляет лодкой, нужна как минимум Licencia de Navegación (titulín), однодневный курс без экзамена. Если ни у кого в семье нет прав, вариант один: частная экскурсия с капитаном, лодкой управляет наш капитан." },
        ],
        ctaTitle: "Забронируйте семейный день на лодке в Бланесе",
        ctaText: "Выберите дату и лодку и насладитесь днём в море с близкими, выходя из порта Бланеса.",
      },
      families__locationLloret: {
        seoTitle: "Аренда лодки для семьи в Льорет-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Семейный день на лодке в Льорет-де-Мар с выходом из Бланеса (~25 мин на лодке с лицензией): песчаные пляжи, тихие бухты и просторные лодки вместимостью до 7 человек.",
        h1: "Аренда лодки для семьи в Льорет-де-Мар",
        intro:
          "Льорет-де-Мар сочетает широкие песчаные пляжи и защищённые бухты, идеальные для семейного дня. Выходя из Бланеса, вы добираетесь примерно за 25 минут спокойного плавания и обходите его пляжи со свободой бросить якорь там, где захотите.",
        spotsTitle: "Лучшие пляжи и бухты для семей в Льорете",
        spots: [
          { name: "Santa Cristina", description: "Широкий пляж с мелким песком, спокойной водой и услугами поблизости, один из самых удобных в этой зоне для отдыха с детьми." },
          { name: "Cala Boadella", description: "Песчано-скалистая бухта, окружённая соснами, с чистой водой и защищёнными зонами, идеальными для семейного купания." },
          { name: "Platja de Fenals", description: "Широкий и защищённый пляж с пологим спуском, идеальный для якорной стоянки рядом и проведения дня с малышами." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Льорета с семьёй",
        boatsIntro:
          "Льорет находится за пределами 2 миль, поэтому добраться туда можно на одной из наших лодок с лицензией. Они просторные и устойчивые (Pacific Craft 625 вмещает до 7 человек) и преодолевают путь из Бланеса примерно за 25 минут.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Путь до Льорета занимает около 25 минут. У нас есть жилеты всех размеров; возьмите солнцезащитный крем, кепку, воду и перекус.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Сколько времени занимает путь из Бланеса в Льорет на лодке?", a: "Около 25 минут спокойного плавания вдоль побережья на лодке с лицензией." },
          { q: "Какой пляж в Льорете лучше для детей?", a: "Santa Cristina и Fenals — благодаря песку, спокойной воде и услугам поблизости." },
        ],
        ctaTitle: "Забронируйте семейный день на лодке в Льорете",
        ctaText: "Выберите дату и лодку с лицензией и насладитесь пляжами Льорета всей семьёй, выходя из Бланеса.",
      },
      families__locationTossa: {
        seoTitle: "Аренда лодки для семьи в Тосса-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Семейный день на лодке в Тосса-де-Мар из Бланеса (30-45 минут на лодке с лицензией): Platja Gran, защищённые бухты и просторные лодки вместимостью до 7 человек.",
        h1: "Аренда лодки для семьи в Тосса-де-Мар",
        intro:
          "Тосса-де-Мар дарит семьям незабываемую открытку: средневековый Vila Vella над морем и бухты с чистой водой. Из Бланеса это около 30-45 минут плавания на лодке с лицензией, идеально для целодневной экскурсии.",
        spotsTitle: "Лучшие пляжи и бухты для семей в Тоссе",
        spots: [
          { name: "Platja Gran de Tossa", description: "Главный пляж, песчаный и у подножия замка; спокойная вода и все услуги для комфортного дня с детьми." },
          { name: "La Mar Menuda", description: "Защищённая бухта рядом со старым городом, со спокойной водой, идеальная для якорной стоянки и семейного купания." },
          { name: "Cala Llevadó", description: "Природный уголок из сосен и кристально чистой воды; более тихая бухта для тех, кто хочет уйти от суеты." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Тоссы с семьёй",
        boatsIntro:
          "До Тоссы 30-45 минут из Бланеса на одной из наших лодок с лицензией, просторных и вместимостью до 7 человек, которыми вы управляете с titulín; можно также отправиться с капитаном на частной экскурсии. Стоит бронировать полдня или больше.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Плавание до Тоссы занимает 30-45 минут. У нас есть жилеты всех размеров; возьмите солнцезащитный крем, кепку, воду и еду на день.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Можно ли добраться до Тоссы с семьёй на лодке без лицензии?", a: "Нет. С 1 октября 2026 года для аренды нужна как минимум Licencia de Navegación (titulín); с ней вы доберётесь до Тоссы за 30-45 минут из Бланеса. Без прав можно отправиться с капитаном на частной экскурсии." },
          { q: "Хороший ли это план на целый день?", a: "Да: из-за расстояния идеально забронировать полдня или целый день и сочетать Platja Gran с какой-нибудь ближайшей бухтой." },
        ],
        ctaTitle: "Забронируйте семейный день на лодке в Тоссе",
        ctaText: "Выберите дату и лодку с лицензией и проведите семейный день в Тосса-де-Мар, выходя из Бланеса.",
      },
      families__locationCostaBrava: {
        seoTitle: "Аренда лодки для семьи на Коста Браве | Costa Brava Rent a Boat",
        seoDescription:
          "Семейный день на лодке по южной Коста-Браве из Бланеса: тихие бухты и песчаные пляжи от Бланеса до Тоссы, с titulín на наших катерах или с капитаном на частной экскурсии.",
        h1: "Аренда лодки для семьи по Коста Браве",
        intro:
          "Южная Коста Брава, от Бланеса до Тосса-де-Мар, создана для семейного отдыха: защищённые бухты, песчаные пляжи и спокойная вода. Из порта Бланеса вы выбираете между коротким выходом к ближайшим бухтам или днём, исследуя побережье.",
        spotsTitle: "Обязательные семейные бухты и пляжи",
        spots: [
          { name: "Cala Sant Francesc (Blanes)", description: "Самая доступная и защищённая бухта, в нескольких минутах от порта: идеальный план, чтобы начать с детьми." },
          { name: "Santa Cristina (Lloret)", description: "Большой песчаный пляж с услугами и спокойной водой, на среднем участке побережья." },
          { name: "Platja Gran de Tossa", description: "Песок у подножия средневекового Vila Vella, награда для тех, кто проделал весь путь на лодке с лицензией." },
        ],
        boatsTitle: "Какую лодку выбрать в зависимости от дальности маршрута",
        boatsIntro:
          "С 1 октября 2026 года аренда возможна с Licencia de Navegación (однодневный курс без экзамена) или выход в море с капитаном. Наши катера для владельцев прав, просторные и вместимостью до 7 человек, доходят до Льорета и Тоссы; частная экскурсия с капитаном рассчитана на группу до 6 человек.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, выходы с 09:00 до 20:00 из порта Бланеса. На лодке с лицензией до Льорета около 25 минут, до Тоссы 30-45 минут. У нас есть жилеты всех размеров.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Какой участок мы можем пройти с семьёй за один день?", a: "На лодке с лицензией или на частной экскурсии с капитаном: бухты Бланеса, Льорета и Тоссы за один день." },
          { q: "Какое лучшее время для отдыха с детьми?", a: "С июня по сентябрь, когда море теплее и спокойнее; июль и август предлагают лучшие условия для купания." },
        ],
        ctaTitle: "Забронируйте семейный день на лодке по Коста Браве",
        ctaText: "Выберите лодку в зависимости от дальности маршрута и насладитесь побережьем всей семьёй, выходя из Бланеса.",
      },
      sunset__locationBlanes: {
        seoTitle: "Прогулка на лодке на закате в Бланесе | Costa Brava Rent a Boat",
        seoDescription:
          "Выйдите в море поздним вечером из Бланеса и наслаждайтесь золотым светом над побережьем, скалой Sa Palomera и бухтой. Спокойная прогулка на лодке, с titulín или с капитаном.",
        h1: "Прогулка на лодке на закате в Бланесе",
        intro:
          "Поздним вечером, когда свет становится золотым, побережье Бланеса показывает своё самое красивое лицо с моря. Спокойная прогулка на лодке из порта Бланеса, чтобы увидеть, как скала Sa Palomera и утёсы загораются последними лучами.",
        spotsTitle: "Лучшие уголки для заката рядом с Бланесом",
        spots: [
          { name: "Sa Palomera", description: "Скала, отмечающая начало Коста Бравы; при низком свете её силуэт и бухта Бланеса окрашиваются в тёплые тона." },
          { name: "Acantilados de Marimurtra", description: "Скалистые стены под Ботаническим садом, особенно фотогеничные, когда солнце касается побережья." },
          { name: "Bahía de Blanes", description: "Спокойная вода напротив городка, идеальная для якорной стоянки, тоста и наблюдения за тем, как зажигаются огни порта." },
        ],
        boatsTitle: "Какую лодку выбрать для заката",
        boatsIntro:
          "Для заката мы рекомендуем короткий и спокойный выход рядом с Бланесом. С 1 октября 2026 года вы арендуете один из наших катеров с Licencia de Navegación (однодневный курс без экзамена) или выходите в море с капитаном на частной экскурсии.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, с выходами до 20:00 из порта Бланеса; поздний вечерний промежуток дарит лучший свет. На Коста Браве солнце садится за побережьем, поэтому вы насладитесь золотым светом и освещёнными утёсами больше, чем закатом над водой. Возьмите лёгкую куртку: к вечеру свежеет.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "В котором часу выход на закате?", a: "Мы работаем до 20:00; последний вечерний промежуток дарит золотой свет. Мы рекомендуем бронировать 1 или 2 часа в конце дня." },
          { q: "Нужна ли мне лицензия?", a: "Да: с 1 октября 2026 года нужна как минимум Licencia de Navegación (titulín), однодневный курс без экзамена. Без прав можно выйти в море с капитаном на частной экскурсии." },
        ],
        ctaTitle: "Забронируйте прогулку на закате в Бланесе",
        ctaText: "Выберите дату и лодку и насладитесь золотым часом в море, выходя из порта Бланеса.",
      },
      sunset__locationLloret: {
        seoTitle: "Прогулка на лодке на закате в Льорет-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Закат на лодке в Льорет-де-Мар с выходом из Бланеса (~25 мин на лодке с лицензией): золотой свет над утёсами Cala Banys и замком Льорета.",
        h1: "Прогулка на лодке на закате в Льорет-де-Мар",
        intro:
          "Побережье Льорет-де-Мар с его утёсами и замком над морем становится впечатляющим поздним вечером. Выходя из Бланеса примерно за 25 минут на лодке с лицензией, вы успеваете к лучшему свету дня.",
        spotsTitle: "Лучшие уголки для заката в Льорете",
        spots: [
          { name: "Cala Banys", description: "Тёмные утёсы и скалистые уголки, которые при низком свете создают один из самых драматичных видов в этой зоне." },
          { name: "Castell d'en Plaja", description: "Культовый замок над пляжем Льорета, прекрасный с моря, когда он освещается на закате." },
          { name: "Santa Cristina", description: "Широкая и защищённая бухта, идеальная для спокойной якорной стоянки и наблюдения за тем, как золотой свет заливает сосны." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Льорета на закате",
        boatsIntro:
          "Льорет находится за пределами 2 миль, поэтому прогулка совершается на одной из наших лодок с лицензией, удобных и с хорошим солярием. Они преодолевают путь из Бланеса примерно за 25 минут.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, с выходами до 20:00 из порта Бланеса. На Коста Браве солнце садится за побережьем: вы насладитесь золотым светом над утёсами и замком больше, чем закатом над морем. Возьмите лёгкую куртку на обратный путь.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Сколько времени занимает путь из Бланеса в Льорет на закате?", a: "Около 25 минут на лодке с лицензией; стоит выйти с запасом, чтобы воспользоваться лучшим светом." },
          { q: "Виден ли закат над морем?", a: "На этом побережье солнце садится за сушей, а не над водой; красива именно золотая подсветка утёсов и замка." },
        ],
        ctaTitle: "Забронируйте прогулку на закате в Льорете",
        ctaText: "Выберите дату и лодку с лицензией и проживите золотой час на побережье Льорета, выходя из Бланеса.",
      },
      sunset__locationTossa: {
        seoTitle: "Прогулка на лодке на закате в Тосса-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Закат на лодке в Тосса-де-Мар из Бланеса (30-45 минут на лодке с лицензией): освещённый средневековый Vila Vella и золотой свет над бухтами.",
        h1: "Прогулка на лодке на закате в Тосса-де-Мар",
        intro:
          "Мало какие виды Коста Бравы сравнятся с Vila Vella в Тосса-де-Мар, освещённым на закате и увиденным с моря. Из Бланеса это около 30-45 минут плавания на лодке с лицензией до этой уникальной декорации.",
        spotsTitle: "Лучшие уголки для заката в Тоссе",
        spots: [
          { name: "Vila Vella", description: "Средневековые стены над морем, которые загораются тёплыми тонами на закате: самый культовый вид Тоссы." },
          { name: "La Mar Menuda", description: "Защищённая бухта рядом со старым городом, идеальная для якорной стоянки и созерцания побережья при низком свете." },
          { name: "Cala Giverola", description: "Глубокая бухта между гор, со спокойной водой, идеальная для безмятежной стоянки перед возвращением." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Тоссы на закате",
        boatsIntro:
          "Для прогулки до Тоссы мы используем наши лодки с лицензией, удобные и с хорошим солярием, которыми вы управляете с titulín; можно также отправиться с капитаном на частной экскурсии. Путь из Бланеса занимает 30-45 минут.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, с выходами до 20:00 из порта Бланеса. Из-за расстояния (30-45 мин) планируйте выход так, чтобы воспользоваться последним светом и спокойно вернуться. На этом побережье солнце садится за сушей: впечатляет именно освещённый Vila Vella. Возьмите лёгкую куртку.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Хватит ли времени съездить в Тоссу и обратно на закате?", a: "Да, при планировании: это 30-45 минут в одну сторону, поэтому стоит забронировать несколько часов и выйти с запасом." },
          { q: "Что делает закат в Тоссе особенным?", a: "Средневековый Vila Vella над морем, который освещается на закате и уникально виден с лодки." },
        ],
        ctaTitle: "Забронируйте прогулку на закате в Тоссе",
        ctaText: "Выберите дату и лодку с лицензией и созерцайте освещённый Vila Vella с моря, выходя из Бланеса.",
      },
      sunset__locationCostaBrava: {
        seoTitle: "Прогулка на лодке на закате по Коста Браве | Costa Brava Rent a Boat",
        seoDescription:
          "Закат на лодке по южной Коста-Браве из Бланеса: золотой свет над утёсами, бухтами и Vila Vella Тоссы. С titulín на наших катерах или с капитаном на частной экскурсии.",
        h1: "Прогулка на лодке на закате по Коста Браве",
        intro:
          "Южная Коста Брава, от Бланеса до Тоссы, предлагает поздним вечером череду утёсов, бухт и городков, загорающихся золотым светом. Из порта Бланеса вы выбираете между короткой прогулкой рядом или более длинным выходом вдоль побережья.",
        spotsTitle: "Лучшие уголки побережья на закате",
        spots: [
          { name: "Sa Palomera (Blanes)", description: "Скала, с которой начинается Коста-Брава, в нескольких минутах от порта: самый простой план для золотого часа." },
          { name: "Cala Banys (Lloret)", description: "Драматичные утёсы, которые выделяются при низком свете, на среднем участке побережья." },
          { name: "Vila Vella (Tossa)", description: "Освещённые средневековые стены над морем, награда за весь путь на лодке с лицензией." },
        ],
        boatsTitle: "Какую лодку выбрать в зависимости от дальности маршрута",
        boatsIntro:
          "С 1 октября 2026 года аренда возможна с Licencia de Navegación (однодневный курс без экзамена) или выход в море с капитаном. На наших катерах для владельцев прав вы пройдёте участок до Льорета и Тоссы; на частной экскурсии прогулку проводит наш капитан.",
        practicalTitle: "Практическая информация",
        practicalBody:
          "Сезон с апреля по октябрь, выходы до 20:00 из порта Бланеса. На этом побережье солнце садится за сушей: вы насладитесь золотым светом и освещёнными городками и утёсами. На лодке с лицензией можно дойти до Льорета или Тоссы. Возьмите лёгкую куртку.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Где виден лучший закат с лодки?", a: "Рядом с Бланесом — Sa Palomera; на полном маршруте самым впечатляющим является освещённый Vila Vella в Тоссе." },
          { q: "Нужна ли мне лодка с лицензией?", a: "Да: с 1 октября 2026 года всеми нашими арендными лодками управляют как минимум с Licencia de Navegación (titulín). Если у вас нет прав, выходите в море с капитаном на частной экскурсии." },
        ],
        ctaTitle: "Забронируйте прогулку на закате по Коста Браве",
        ctaText: "Выберите лодку в зависимости от дальности маршрута и поймайте золотой час, выходя из Бланеса.",
      },
      fishing__locationBlanes: {
        seoTitle: "Аренда лодки для рыбалки в Бланесе | Costa Brava Rent a Boat",
        seoDescription:
          "Выйдите на рыбалку на лодке из Бланеса на наших судах с лицензией. Воды и скалистое дно напротив побережья. Нужна лицензия на любительскую рыбалку; мы вас проинформируем.",
        h1: "Аренда лодки для рыбалки в Бланесе",
        intro:
          "Выход на рыбалку на лодке из порта Бланеса — отличный способ насладиться морем Коста Бравы. Мы сдаём вам в аренду судно с лицензией, на котором можно подойти к водам и дну рядом с побережьем для дня любительской рыбалки.",
        spotsTitle: "Зоны рыбалки рядом с Бланесом",
        spots: [
          { name: "Aguas frente a Sa Palomera", description: "Окрестности скалы, со скалистым дном, где обычна рыбалка у скал недалеко от порта." },
          { name: "Fondos rocosos de la costa de Blanes", description: "Участки скал и песка напротив берега, доступные для спокойного выхода на полдня." },
          { name: "Zona exterior de la bahía", description: "Несколько более глубокие воды для тех, кто хочет попытать удачу за пределами укрытия бухты, всегда в рамках правил." },
        ],
        boatsTitle: "Какую лодку выбрать для рыбалки",
        boatsIntro:
          "Для рыбалки мы используем наши лодки с лицензией, которыми вы управляете с titulín: у них есть запас хода и дальность, чтобы перемещаться между зонами рыбалки и комфортно провести день.",
        practicalTitle: "Практическая информация и правила",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Для рыбалки нужна лицензия на любительскую рыбалку Каталонии, что является ответственностью клиента. Соблюдайте минимальные размеры, охраняемые виды и регулируемые зоны. Рыболовные снасти не включены.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Нужна ли лицензия для рыбалки с лодки?", a: "Да. Любительская рыбалка в Каталонии требует лицензии, которую оформляет и предоставляет клиент. Аренда лодки её не включает." },
          { q: "Есть ли на лодке рыболовные снасти?", a: "Нет, рыболовные снасти не включены; мы сдаём вам в аренду судно с лицензией для вашего выхода." },
        ],
        ctaTitle: "Забронируйте выход на рыбалку в Бланесе",
        ctaText: "Выберите дату и лодку с лицензией и подготовьте свой день любительской рыбалки, выходя из порта Бланеса.",
      },
      fishing__locationLloret: {
        seoTitle: "Аренда лодки для рыбалки в Льорет-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Любительская рыбалка на лодке в Льорет-де-Мар из Бланеса (~25 мин на лодке с лицензией). Скалистое дно напротив побережья. Лицензия на рыбалку — за счёт клиента.",
        h1: "Аренда лодки для рыбалки в Льорет-де-Мар",
        intro:
          "Побережье Льорет-де-Мар, с его утёсами и скалистым дном, предлагает хорошие зоны для любительской рыбалки. Выходя из Бланеса на лодке с лицензией, вы добираетесь примерно за 25 минут и располагаете запасом хода, чтобы перемещаться между точками.",
        spotsTitle: "Зоны рыбалки рядом с Льоретом",
        spots: [
          { name: "Fondos de Cala Banys", description: "Участок утёсов и скал, где обычна рыбалка у скал, напротив побережья Льорета." },
          { name: "Aguas de Fenals", description: "Несколько более открытая зона рядом с мысом Fenals, чтобы попробовать разные техники за день." },
          { name: "Litoral entre Lloret y Tossa", description: "Скалистое и малозастроенное побережье с интересным дном, всегда с уважением к регулируемым зонам." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Льорета на рыбалку",
        boatsIntro:
          "Льорет находится за пределами 2 миль, поэтому добраться туда можно на одной из наших лодок с лицензией, с запасом хода, чтобы перемещаться между зонами рыбалки. Путь из Бланеса занимает около 25 минут.",
        practicalTitle: "Практическая информация и правила",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Нужна лицензия на любительскую рыбалку Каталонии (за счёт клиента). Соблюдайте минимальные размеры, охраняемые виды и регулируемые зоны. Рыболовные снасти не включены.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Сколько времени занимает путь из Бланеса в Льорет на лодке?", a: "Около 25 минут на лодке с лицензией, которые мы используем для рыболовных выходов." },
          { q: "Нужна ли лицензия на рыбалку?", a: "Да, лицензию на любительскую рыбалку Каталонии предоставляет клиент; аренда лодки её не включает." },
        ],
        ctaTitle: "Забронируйте выход на рыбалку в Льорете",
        ctaText: "Выберите дату и лодку с лицензией и подготовьте свой день рыбалки напротив Льорета, выходя из Бланеса.",
      },
      fishing__locationTossa: {
        seoTitle: "Аренда лодки для рыбалки в Тосса-де-Мар | Costa Brava Rent a Boat",
        seoDescription:
          "Любительская рыбалка на лодке рядом с Тосса-де-Мар из Бланеса (30-45 минут на лодке с лицензией). Внимание: часть побережья — охраняемый заповедник, где рыбалка ограничена.",
        h1: "Аренда лодки для рыбалки в Тосса-де-Мар",
        intro:
          "Воды Тосса-де-Мар известны своим богатством, во многом благодаря их охране. Из Бланеса это около 30-45 минут на лодке с лицензией, но стоит чётко помнить, что часть этого побережья — охраняемая зона с ограниченной рыбалкой.",
        spotsTitle: "Зоны рыбалки и охраняемые территории в Тоссе",
        spots: [
          { name: "Aguas exteriores a la reserva", description: "Любительская рыбалка возможна только за пределами охраняемых зон; узнайте о действующих границах перед забросом снастей." },
          { name: "Litoral entre Lloret y Tossa", description: "Участки скал за пределами охраняемой зоны, где рыбалка у скал разрешена с лицензией." },
          { name: "Reserva marina de Tossa (protegida)", description: "Полоса его побережья охраняется, и рыбалка ограничена или запрещена: всегда уважайте её." },
        ],
        boatsTitle: "Какую лодку выбрать, чтобы добраться до Тоссы",
        boatsIntro:
          "Путешествие в Тоссу совершается на одной из наших лодок с лицензией, с запасом хода на целый день. Путь из Бланеса занимает 30-45 минут.",
        practicalTitle: "Практическая информация и правила",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Часть побережья Тоссы — охраняемая зона, где рыбалка ограничена: соблюдайте её границы. Нужна лицензия на любительскую рыбалку Каталонии (за счёт клиента), и вы должны соблюдать размеры и виды. Рыболовные снасти не включены.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Можно ли рыбачить в Тосса-де-Мар?", a: "Только за пределами охраняемых зон и с лицензией на любительскую рыбалку. Часть побережья — заповедник, где рыбалка ограничена или запрещена." },
          { q: "Можно ли добраться на лодке без лицензии?", a: "Нет. С 1 октября 2026 года для аренды нужна как минимум Licencia de Navegación (titulín); с ней вы доберётесь за 30-45 минут из Бланеса." },
        ],
        ctaTitle: "Забронируйте выход на рыбалку рядом с Тоссой",
        ctaText: "Выберите дату и лодку с лицензией, уважайте охраняемые зоны и подготовьте свой день рыбалки, выходя из Бланеса.",
      },
      fishing__locationCostaBrava: {
        seoTitle: "Аренда лодки для рыбалки на Коста Браве | Costa Brava Rent a Boat",
        seoDescription:
          "Любительская рыбалка на лодке по южной Коста Браве из Бланеса. Лодки с лицензией, чтобы перемещаться между зонами. Лицензия на рыбалку — за счёт клиента; уважайте охраняемые территории.",
        h1: "Аренда лодки для рыбалки по Коста Браве",
        intro:
          "Южная Коста Брава, от Бланеса до Тоссы, чередует скалистое дно, мысы и открытые воды, что делает её хорошим направлением для любительской рыбалки. Из порта Бланеса мы сдаём вам в аренду лодку с лицензией, чтобы перемещаться между разными зонами.",
        spotsTitle: "Зоны рыбалки на южной Коста Браве",
        spots: [
          { name: "Aguas frente a Blanes", description: "Скалистое дно рядом с портом, самая простая отправная точка для выхода на полдня." },
          { name: "Litoral de Lloret", description: "Утёсы и скалы вокруг Cala Banys и Fenals, с хорошими зонами рыбалки у скал." },
          { name: "Costa de Tossa (с охраняемым заповедником)", description: "Богатые воды, но с охраняемой полосой, где рыбалка ограничена: рыбачьте только за её пределами." },
        ],
        boatsTitle: "Какую лодку выбрать для рыбалки вдоль побережья",
        boatsIntro:
          "Для рыбалки мы используем лодки с лицензией, с запасом хода, необходимым, чтобы пройти побережье между зонами. Достаточно Licencia de Navegación (titulín), однодневного курса без экзамена.",
        practicalTitle: "Практическая информация и правила",
        practicalBody:
          "Сезон с апреля по октябрь, выход с 09:00 до 20:00 из порта Бланеса. Нужна лицензия на любительскую рыбалку Каталонии (за счёт клиента). Соблюдайте минимальные размеры, охраняемые виды и, особенно, регулируемые зоны, такие как заповедник Тоссы. Рыболовные снасти не включены.",
        faqTitle: "Частые вопросы",
        faq: [
          { q: "Что мне нужно, чтобы рыбачить с лодки?", a: "Лицензия на любительскую рыбалку Каталонии, которую предоставляет клиент, и соблюдение правил о размерах, видах и охраняемых зонах." },
          { q: "Где можно рыбачить на южной Коста Браве?", a: "На скалистом дне напротив Бланеса и Льорета, всегда за пределами охраняемых территорий, таких как часть побережья Тоссы." },
        ],
        ctaTitle: "Забронируйте выход на рыбалку по Коста Браве",
        ctaText: "Выберите лодку с лицензией, соблюдайте правила и охраняемые зоны и подготовьте свой день рыбалки, выходя из Бланеса.",
      },
    },
  },
  glossaryPage: {
    seo: {
      title: 'Морской глоссарий, Аренда лодок Коста-Брава | Costa Brava Rent a Boat',
      description: 'Глоссарий основных морских терминов: LNB, PER, PNB, узлы, морские мили, длина корпуса, постановка на якорь, бухты и части лодки. Практический словарь для аренды лодки в Бланесе.',
      keywords: 'морской глоссарий, что такое LNB, что такое PER, что такое PNB, морские мили, узлы, длина корпуса, постановка на якорь, глоссарий лодок',
    },
    breadcrumbName: 'Морской глоссарий',
    h1: 'Морской глоссарий',
    intro: '{count} основных терминов для аренды лодки на Коста-Брава. Лицензии, единицы измерения, части лодки и морская терминология.',
    filterAll: 'Все',
    ctaTitle: 'Готовы арендовать лодку?',
    ctaDesc: "Теперь, когда вы владеете терминологией, выберите лодку, чтобы исследовать Коста-Браву: с titulín или с капитаном.",
    ctaFleet: 'Посмотреть флот',
    ctaFaq: 'Часто задаваемые вопросы',
    schemaName: 'Морской глоссарий, Аренда лодок Коста-Брава',
    schemaDescription: 'Определения основных морских терминов для аренды лодки на Коста-Брава: лицензии, единицы измерения, части лодки и морская терминология.',
    categories: {
      titulacion: 'Лицензии',
      unidad: 'Единицы измерения',
      accion: 'Действия',
      parte: 'Части лодки и побережья',
      equipamiento: 'Оборудование',
      seguridad: 'Безопасность на борту',
      meteo: 'Метеорология и море',
    },
    terms: [
      {
        term: 'LN (Licencia de Navegación)',
        definition: 'Минимальная испанская лицензия судоводителя, признанная королевским декретом RD 875/2014. Позволяет управлять судами длиной до 6 метров с соответствующим мотором на расстоянии до 2 морских миль от берега в дневное время. Это минимальная лицензия, требуемая для лодок нашего флота (Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625). Без экзамена: аккредитованная школа удостоверяет обучение и выдаёт документ под свою ответственность.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón para Navegación Básica, «LNB»)',
        definition: 'Испанская лицензия судоводителя более высокого уровня, чем LN. Позволяет управлять судами длиной до 8 метров на расстоянии до 5 миль от берега. Рекомендуется для тех, кто хочет большую гибкость по зоне плавания. Действует пожизненно после сдачи теоретического экзамена + практического курса.',
        category: 'titulacion',
      },
      {
        term: 'PER (Patrón de Embarcaciones de Recreo)',
        definition: 'Испанская лицензия судоводителя более высокого уровня, чем LNB. Позволяет управлять судами длиной до 15 метров на расстоянии до 12 миль от берега. Требует теоретического экзамена + практики судовождения + радиосвязи.',
        category: 'titulacion',
      },
      {
        term: 'PNB (Patrón de Navegación Básica)',
        definition: 'Старая лицензия судоводителя, замененная в 2014 году на LNB. Позволяла управлять судами длиной до 8 метров на расстоянии до 5 миль. Те, у кого она есть, могут продолжать пользоваться ею без необходимости обновления на LNB.',
        category: 'titulacion',
      },
      {
        term: 'Milla náutica',
        definition: 'Международная единица измерения морских расстояний, равная 1852 метрам (1,852 км). Суда без лицензии в Испании могут плавать на расстоянии до 2 морских миль от берега (3,7 км).',
        category: 'unidad',
      },
      {
        term: 'Nudo',
        definition: 'Единица морской скорости, равная 1 морской миле в час (1,852 км/ч). Суда без лицензии ограничены скоростью 5 узлов (9,3 км/ч). Лодки с лицензией могут развивать гораздо большую скорость.',
        category: 'unidad',
      },
      {
        term: 'Eslora',
        definition: 'Общая длина лодки, измеряемая от носа до кормы. Единица измерения: метры. В Испании длина определяет минимальную требуемую лицензию: до 5 м может не требоваться лицензия, до 8 м требуется LNB, до 15 м требуется PER.',
        category: 'unidad',
      },
      {
        term: 'Manga',
        definition: 'Максимальная ширина лодки, измеряемая от борта до борта в самой широкой точке. Единица измерения: метры. Вместе с длиной определяет устойчивость и доступное пространство на борту.',
        category: 'unidad',
      },
      {
        term: 'CV (caballos de vapor)',
        definition: 'Единица мощности судового двигателя (лошадиные силы). Лодки без лицензии в Испании ограничены 15 л.с. Лодки с лицензией обычно имеют 40-150 л.с., что позволяет более быстрое плавание и больший радиус действия.',
        category: 'unidad',
      },
      {
        term: 'Fondear',
        definition: 'Действие по остановке лодки путем опускания якоря на морское дно для удержания её в неподвижном положении в бухте или зоне без причала. Требуется выбрать песчаное дно (не каменистое), отдать достаточно троса (в 3-4 раза больше глубины) и убедиться, что якорь держит.',
        category: 'accion',
      },
      {
        term: 'Cala',
        definition: 'Небольшая защищенная бухта на побережье, обычно окруженная скалами или растительностью. На Коста-Брава есть десятки бухт, доступных только с моря, с кристально чистой водой и каменистым дном, идеальным для снорклинга.',
        category: 'parte',
      },
      {
        term: 'Puerto deportivo',
        definition: 'Портовое сооружение для прогулочных судов с причалами, услугами заправки топливом, водой, электричеством и верфью. Порт Бланеса (Жирона) — основной порт для яхт на южной Коста-Брава.',
        category: 'parte',
      },
      {
        term: 'Proa',
        definition: 'Передняя часть лодки, противоположная корме. На прогулочных лодках обычно располагается основная зона для загара и белый навигационный огонь.',
        category: 'parte',
      },
      {
        term: 'Popa',
        definition: 'Задняя часть лодки, противоположная носу. Размещает подвесной мотор, купальную лестницу и обычно зону с центральным столом.',
        category: 'parte',
      },
      {
        term: 'Estribor',
        definition: 'Правая сторона лодки при взгляде с кормы к носу. Обозначается зеленым навигационным огнем. Золотое правило: \'Estribor = правый\' (оба начинаются с E в испанском).',
        category: 'parte',
      },
      {
        term: 'Babor',
        definition: 'Левая сторона лодки при взгляде с кормы к носу. Обозначается красным навигационным огнем.',
        category: 'parte',
      },
      {
        term: 'Bimini / Toldo bimini',
        definition: "Складной тент, который закрывает кокпит лодки и даёт тень. Необходим для плавания с детьми или летом.",
        category: 'equipamiento',
      },
      {
        term: 'Solárium',
        definition: 'Мягкая зона лодки для принятия солнечных ванн, обычно на носу или корме. Лодки премиум-класса имеют двойной солярий (нос и корма).',
        category: 'equipamiento',
      },
      {
        term: 'Bañera',
        definition: 'Центральная зона лодки, где расположены сиденья, пост управления и стол. Это рабочее пространство лодки во время плавания.',
        category: 'parte',
      },
      {
        term: 'PY (Patrón de Yate)',
        definition: 'Испанская лицензия судоводителя более высокого уровня, чем PER. Позволяет управлять судами длиной до 24 метров на расстоянии до 150 миль от берега. Расширяет PER навигацией, метеорологией и техническим английским. Не требуется ни для одной лодки нашего флота, но является эталоном для дальнего плавания.',
        category: 'titulacion',
      },
      {
        term: 'Calado',
        definition: 'Глубина, необходимая лодке для плавания без касания дна, измеряемая от ватерлинии до самой нижней точки киля или винта. Единица измерения: метры. Легкие прогулочные суда имеют небольшую осадку, что позволяет приближаться к мелким бухтам.',
        category: 'unidad',
      },
      {
        term: 'Rumbo',
        definition: 'Направление, в котором идет лодка, измеряемое в градусах (0° до 360°) относительно севера: 0°/360° север, 90° восток, 180° юг, 270° запад. Поддержание постоянного курса — основа навигации между Бланесом и бухтами Коста-Брава.',
        category: 'unidad',
      },
      {
        term: 'Singladura',
        definition: 'Расстояние, пройденное или навигация, выполненная за один день. В прибрежном прогулочном плавании используется разговорно для обозначения выхода в море или полного дневного путешествия.',
        category: 'unidad',
      },
      {
        term: 'Braza',
        definition: 'Старая единица измерения глубины, равная 1,8288 метра (6 футов). До сих пор встречается на некоторых морских картах и среди моряков для обозначения глубины или длины троса при постановке на якорь.',
        category: 'unidad',
      },
      {
        term: 'Atracar',
        definition: 'Маневр приближения и швартовки лодки к причалу, пирсу или пристани. Требует контроля скорости, учета ветра и течения и защиты корпуса кранцами.',
        category: 'accion',
      },
      {
        term: 'Largar amarras',
        definition: 'Отдать швартовы, которые удерживают лодку у причала, чтобы начать плавание; противоположность швартовке. В разговорной речи \'отдать швартовы\' означает отчалить.',
        category: 'accion',
      },
      {
        term: 'Virar',
        definition: 'Изменить курс лодки, поворачивая нос в сторону. Также описывает полный разворот для изменения направления движения.',
        category: 'accion',
      },
      {
        term: 'Capear',
        definition: 'Выдержать плохую погоду или сильное волнение, удерживая лодку носом или скулой к волнам на малой скорости, чтобы минимизировать качку и удары волн.',
        category: 'accion',
      },
      {
        term: 'Dar avante / dar atrás',
        definition: 'Команды управления двигателем. \'Дать вперед\' — двигать лодку вперед; \'дать назад\' (или табанить) — двигать её назад. Необходимы при маневрах в порту и при постановке на якорь.',
        category: 'accion',
      },
      {
        term: 'Aproar',
        definition: 'Направить нос лодки на конкретную точку: волны, ветер или желаемый курс. Держать нос к волнам — базовая техника безопасного плавания при волнении.',
        category: 'accion',
      },
      {
        term: 'Quilla',
        definition: 'Продольный элемент в основании корпуса, придающий лодке устойчивость и жесткость и уменьшающий боковой дрейф. На легких моторных лодках мало выражен.',
        category: 'parte',
      },
      {
        term: 'Casco',
        definition: 'Корпус или плавучая конструкция лодки, которая удерживает её на плаву и поддерживает остальные элементы. Наиболее распространен в прогулочных судах стеклопластик; также бывают алюминиевые или деревянные.',
        category: 'parte',
      },
      {
        term: 'Timón',
        definition: 'Подвижная часть под кормой, которая при повороте отклоняет поток воды и заставляет лодку менять курс. Управляется рулем или румпелем с поста управления.',
        category: 'parte',
      },
      {
        term: 'Hélice',
        definition: 'Вращающаяся деталь с лопастями, которая, приводимая в действие двигателем, толкает лодку, перемещая воду. В подвесных моторах интегрирована в редуктор мотора.',
        category: 'parte',
      },
      {
        term: 'Amura',
        definition: 'Область борта лодки рядом с носом, между носом и миделем. Говорят о левой или правой скуле; \'волна со скулы\' — это волнение, приходящее с этой области.',
        category: 'parte',
      },
      {
        term: 'Aleta',
        definition: 'Область борта лодки рядом с кормой, между миделем и кормой. Говорят о левой или правой раковине.',
        category: 'parte',
      },
      {
        term: 'Línea de flotación',
        definition: 'Линия, где поверхность воды касается корпуса при нормальной загрузке лодки на плаву. Разделяет подводную часть (погруженную) от надводной (надводный борт).',
        category: 'parte',
      },
      {
        term: 'Ancla',
        definition: 'Металлический предмет, опускаемый на морское дно, соединенный с лодкой цепью или тросом, для постановки на якорь и удержания позиции. Кошка — тип легкого якоря с несколькими лапами, обычный на небольших судах.',
        category: 'equipamiento',
      },
      {
        term: 'Cabo',
        definition: 'Морское название любой веревки на борту: никогда не говорят \'веревка\'. Тросы служат для швартовки, постановки на якорь, буксировки или крепления элементов лодки.',
        category: 'equipamiento',
      },
      {
        term: 'Defensas',
        definition: 'Цилиндрические или сферические элементы, обычно надувные, которые подвешиваются с борта для защиты корпуса от ударов о причал или другие суда при швартовке.',
        category: 'equipamiento',
      },
      {
        term: 'Cornamusa',
        definition: 'Металлическая деталь Т-образной формы, закрепленная на палубе, на которой крепят швартовы. Позволяет быстро закрепить и отдать трос.',
        category: 'equipamiento',
      },
      {
        term: 'Ecosonda',
        definition: 'Прибор, измеряющий глубину воды под корпусом путем излучения ультразвука и измерения эха от дна. Необходим для безопасной постановки на якорь и избежания посадки на мель.',
        category: 'equipamiento',
      },
      {
        term: 'GPS y carta náutica',
        definition: 'GPS определяет положение лодки по спутнику; картплоттер отображает его на электронной морской карте с глубинами, буями и опасностями. Морская карта — официальная карта моря.',
        category: 'equipamiento',
      },
      {
        term: 'Chaleco salvavidas',
        definition: 'Индивидуальное спасательное средство, обязательное на борту, по одному на человека. Удерживает на плаву упавшего за борт. Его использование обязательно в опасных ситуациях и настоятельно рекомендуется для детей и не умеющих плавать.',
        category: 'seguridad',
      },
      {
        term: 'Aro salvavidas',
        definition: 'Круглый спасательный круг, который бросают человеку, упавшему за борт, чтобы он схватился, пока его поднимают. Обычно имеет линь (трос) и, в некоторых случаях, свет для обнаружения.',
        category: 'seguridad',
      },
      {
        term: 'Hombre al agua',
        definition: 'Чрезвычайная ситуация, когда человек падает за борт. Маневр состоит в обозначении пострадавшего, не терять его из виду, бросить спасательный круг и вернуться носом осторожно, чтобы поднять его с подветренной стороны.',
        category: 'seguridad',
      },
      {
        term: 'Bengalas y señales de socorro',
        definition: 'Пиротехнические средства безопасности (ручные фальшфейеры, ракеты с парашютом, дымовые сигналы) для вызова помощи и обнаружения в случае чрезвычайной ситуации на море.',
        category: 'seguridad',
      },
      {
        term: 'VHF (Canal 16)',
        definition: 'УКВ радио для морской связи. Канал 16 — международная частота бедствия, срочности и вызова, контролируемая морской спасательной службой.',
        category: 'seguridad',
      },
      {
        term: 'Botiquín de a bordo',
        definition: 'Набор медицинских материалов, обязательный в зависимости от зоны плавания, для оказания помощи при морской болезни, порезах, солнечных ожогах и небольших неотложных состояниях во время выхода.',
        category: 'seguridad',
      },
      {
        term: 'Tramontana',
        definition: 'Сильный, холодный и сухой северный ветер, характерный для Лионского залива и севера Коста-Брава. Может подняться быстро и осложнить навигацию; желательно проверить прогноз перед выходом из Бланеса.',
        category: 'meteo',
      },
      {
        term: 'Garbí (Garbino)',
        definition: 'Юго-западный ветер, типичный для летних послеполуденных часов на Коста-Брава, связанный с морским бризом. Обычно умеренный и освежающий, хотя может поднять волнение во второй половине дня.',
        category: 'meteo',
      },
      {
        term: 'Migjorn',
        definition: 'Южный ветер (полуденный) на каталонском побережье. Теплый и влажный, обычно предвещает изменение погоды и усиление волнения.',
        category: 'meteo',
      },
      {
        term: 'Mar de fondo',
        definition: 'Волнение, образованное далеким или уже прошедшим ветром, которое доходит до берега в виде длинных и равномерных волн, даже при отсутствии местного ветра. Может сделать стоянку в открытых бухтах неудобной.',
        category: 'meteo',
      },
      {
        term: 'Marejada y mar rizada',
        definition: 'Состояния моря по высоте волн: \'рябь\' — очень маленькие волны (до 0,5 м), \'волнение\' — волны от 0,5 до 1,25 м. Это термины из морского метеопрогноза.',
        category: 'meteo',
      },
      {
        term: 'Banderas de baño',
        definition: 'Пляжная сигнализация: зеленый флаг (купание разрешено), желтый (осторожно, купание с ограничениями) и красный (купание запрещено). Также ориентируют о состоянии моря для выхода на лодке.',
        category: 'meteo',
      },
      {
        term: 'Parte meteorológico marítimo',
        definition: 'Специальный прогноз для моря (ветер, состояние моря, видимость и явления), выпускаемый AEMET по зонам. Проверка его перед каждым выходом — первое правило безопасности.',
        category: 'meteo',
      },
    ],
  },
  jetski: {
    badge: 'Гидроцикл',
    requestCta: 'Забронировать',
    fromLabel: 'от',
    modal: {
      title: 'Запросите гидроцикл',
      subtitle: 'Выберите время, и мы подтвердим наличие.',
      slot: 'Время',
      date: 'Предпочтительная дата',
      datePlaceholder: 'Какой день вас интересует?',
      people: 'Человек',
      name: 'Имя',
      namePlaceholder: 'Ваше имя и фамилия',
      firstName: 'Имя',
      firstNamePlaceholder: 'Имя',
      lastName: 'Фамилия',
      lastNamePlaceholder: 'Фамилия',
      phone: 'Телефон / WhatsApp',
      email: 'Email',
      emailHint: 'Необязательно',
      submit: 'Отправить запрос',
      submitting: 'Отправка...',
      reassurance: 'Без обязательств · подтвердим через WhatsApp или email',
      whatsappDirect: 'Я предпочитаю написать в WhatsApp',
      successTitle: 'Нажмите отправить в WhatsApp!',
      successText: 'Мы открыли WhatsApp с вашим запросом. Нажмите «Отправить», и мы быстро подтвердим доступность.',
      errorText: 'Не удалось отправить ваш запрос. Попробуйте снова или напишите нам в WhatsApp.',
      requiredError: 'Пожалуйста, укажите ваше имя и телефон.',
    },
  },
  jetskiHub: {
    "seoTitle": "Аренда гидроцикла в Бланесе (Коста-Брава) | Без прав",
    "navLabel": "Гидроциклы",
    "hero": {
      "title": "Аренда гидроциклов в Бланесе",
      "subtitle": "Управляйте гидроциклом без лицензии на Коста-Браве: размеченный круг у Бланеса или экскурсия с гидом в Тосса-де-Мар. Спасательный жилет и топливо включены.",
      "cta": "Смотреть варианты",
    },
    "intro": "Два способа насладиться гидроциклом без лицензии из порта Бланеса. Выберите круг для первого знакомства или экскурсию с гидом, с инструктором, чтобы пройти вдоль побережья до Тосса-де-Мар.",
    "productsTitle": "Наши впечатления на гидроцикле",
    "faqTitle": "Частые вопросы",
    "pricesTitle": "Цены на аренду гидроцикла в Бланесе",
    "guide": [
      {
        "title": "Трасса или экскурсия? Как выбрать",
        "text": "Если вы никогда не управляли гидроциклом или у вас мало времени, начните с трассы: от 15 минут, в размеченной зоне у Бланеса и в своём темпе. Если вы уже чувствуете себя уверенно и хотите увидеть побережье, экскурсия с инструктором проведёт вас вдоль бухт Бланеса и Льорет-де-Мар в сторону Тосса-де-Мар за 1 или 2 часа."
      },
      {
        "title": "Гидроциклы без прав на Коста-Браве",
        "text": "Чтобы самостоятельно управлять гидроциклом в Испании, нужны морские права. Без прав есть два способа, и именно их мы предлагаем: на размеченной трассе или на экскурсии с дипломированным инструктором. Для управления достаточно быть старше 18 лет и иметь при себе удостоверение личности или паспорт."
      },
      {
        "title": "Если вы живёте в Льорете, Мальграте, Санта-Сусанне или Тоссе",
        "text": "Бланес находится в нескольких минутах езды на машине от Льорет-де-Мар, Мальграт-де-Мар и Санта-Сусанны, и здесь есть станция линии R1 пригородных поездов Rodalies. Забронируйте здесь, и мы пришлём точное место встречи в WhatsApp."
      },
      {
        "title": "А eFoil?",
        "text": "Хочется чего-то нового? Попробуйте eFoil: электрическую доску, которая поднимается над водой благодаря подводному крылу. Урок с инструктором от 30 минут, без прав и без опыта."
      },
      {
        "title": "Сезон и бронирование",
        "text": "Гидроциклы выходят в море с весны до осени, если позволяет состояние моря. В июле и августе слоты быстро заканчиваются: отправьте заявку за несколько дней, и мы подтвердим наличие мест в WhatsApp, без обязательств."
      }
    ],
    "faq": [
      {
        "q": "Нужна ли лицензия для гидроцикла?",
        "a": "Нет. Ни для одного из наших форматов не нужна лицензия: на трассе вы катаетесь в размеченной зоне, а в экскурсии вас сопровождает квалифицированный инструктор."
      },
      {
        "q": "Сколько человек может ехать на одном гидроцикле?",
        "a": "От 1 до 2 человек на гидроцикл, в зависимости от выбранного впечатления."
      },
      {
        "q": "Откуда отправляются?",
        "a": "Из порта Бланеса (Жирона), от того же причала, что и наши лодки."
      },
      {
        "q": "Со скольких лет можно?",
        "a": "Управлять можно с 18 лет. Пассажиры допускаются с 14 лет; несовершеннолетним нужно разрешение отца, матери или законного опекуна."
      },
      {
        "q": "Какие документы нужны?",
        "a": "В день активности обязательно удостоверение личности или паспорт. Права и опыт не нужны."
      },
      {
        "q": "Что взять с собой?",
        "a": "Купальник, полотенце и солнцезащитный крем. В прохладные месяцы термофутболку или гидрокостюм. Спасательный жилет даём мы."
      },
      {
        "q": "А если плохая погода?",
        "a": "Если состояние моря не позволяет выйти, мы бесплатно подберём другую дату."
      },
      {
        "q": "Как забронировать?",
        "a": "Выберите формат и слот, укажите дату и отправьте заявку. Мы подтвердим наличие мест в WhatsApp; до этого момента вы ничем не обязаны."
      }
    ]
  },
  jetskiLanding: {
    efoil: {
      "navLabel": "E-Foil в Бланесе",
      "seoTitle": "eFoil в Бланесе: урок с инструктором, без прав",
      "hero": {
        "title": "E-Foil в Бланесе",
        "subtitle": "Летите над водой на электрической доске с подводным крылом. С инструктором, без лицензии и без опыта."
      },
      "chips": [
        "Без лицензии",
        "Инструктор включён",
        "От 30 минут",
        "1 человек"
      ],
      "intro": "E-foil — это доска с подводным крылом и электромотором: набрав скорость, она поднимается, и вы бесшумно скользите над водой. Инструктор выходит с вами с пляжа и учит с нуля, предварительный курс не нужен. Есть также пакеты на 5 и 10 часов; спросите нас в WhatsApp.",
      "faq": [
        {
          "q": "Нужна ли лицензия или опыт?",
          "a": "Нет. Ни прав, ни предыдущих занятий не требуется: инструктор учит с нуля прямо на занятии."
        },
        {
          "q": "Есть ли минимальный возраст?",
          "a": "Ограничений по возрасту нет. Несовершеннолетним нужно согласие родителя или опекуна."
        },
        {
          "q": "Что взять с собой?",
          "a": "Только купальник. В холодный сезон — термофутболку или гидрокостюм. Жилет и снаряжение безопасности даём мы."
        },
        {
          "q": "Есть ли залог?",
          "a": "Да, 20€ за e-foil в день активности; возвращается по окончании тем же способом оплаты."
        },
        {
          "q": "А если испортится погода?",
          "a": "Активность можно перенести по погодным причинам, и мы бесплатно подберём другую дату."
        },
        {
          "q": "Сложно ли научиться?",
          "a": "Проще, чем кажется. Всю работу делает электромотор, а инструктор ведёт вас шаг за шагом: большинство взлетает уже на первом занятии."
        },
        {
          "q": "Можно ли вдвоём?",
          "a": "Да. Кроме индивидуальных занятий на 30 и 60 минут, есть тандем на 60 минут для двух человек."
        },
        {
          "q": "Что, если я опоздаю?",
          "a": "Лучше приходить вовремя: у каждого занятия фиксированное время, и из-за опоздания бронь может сгореть."
        }
      ],
      "howTitle": "Как проходит урок eFoil",
      "how": [
        "eFoil это доска с мачтой и подводным крылом, которую двигает электромотор; им вы управляете беспроводным пультом. Когда доска набирает скорость, крыло поднимает её, и вы скользите над водой почти бесшумно.",
        "Урок начинается на пляже Бланеса. Инструктор объясняет, как работает пульт и как стоять, и вы заходите в воду лёжа или на коленях на доске. Когда почувствуете уверенность, встаёте и взлетаете.",
        "Можно выбрать 30 или 60 минут либо тандем на 60 минут для двух человек. Если хотите прогрессировать дальше, есть пакеты на 5 и 10 часов: спросите нас в WhatsApp."
      ],
      "requirements": [
        "Без минимального возраста: несовершеннолетним нужно разрешение отца, матери или законного опекуна",
        "Удостоверение личности или паспорт обязательно в день активности",
        "Залог 20€ за eFoil, возвращается по окончании",
        "Без прав и без опыта"
      ],
      "included": [
        "Инструктор на протяжении всего занятия",
        "Доска eFoil и аккумулятор",
        "Жилет и снаряжение безопасности",
        "Страхование гражданской ответственности"
      ]
    },
    pricePerTwo: "1 человек · {price}€ за двоих",
    requirementsTitle: "Требования",
    priceColDuration: "Длительность",
    priceColOne: "1 человек",
    priceColTwo: "2 человека",
    moreTitle: "Другие развлечения на воде",
    specCapacity: "1-2 человека",
    "fromLabel": "от",
    "ctaRequest": "Забронировать",
    "slotsTitle": "Слоты и цены",
    "includedTitle": "Что включено",
    "faqTitle": "Частые вопросы",
    "reassurance": "Без обязательств · подтвердим в WhatsApp",
    "circuito": {
      "navLabel": "Круг на гидроцикле",
      "seoTitle": "Гидроцикл в Бланесе по трассе без прав | 15-60 мин",
      "hero": {
        "title": "Круг на гидроцикле в Бланесе",
        "subtitle": "Сядьте за руль гидроцикла на размеченной трассе у Бланеса. Без лицензии, от 15 минут."
      },
      "chips": [
        "Лицензия не нужна",
        "1-2 человека",
        "От 15 мин"
      ],
      "intro": "Ваш первый раз на гидроцикле — без хлопот: мы всё объясним, и вы катаетесь в безопасной зоне у порта Бланеса.",
      "faq": [
        {
          "q": "Нужна ли лицензия?",
          "a": "Нет. Трасса проходит в размеченной и обозначенной зоне у порта Бланеса."
        },
        {
          "q": "Сколько человек на гидроцикле?",
          "a": "До 2 человек на гидроцикл."
        },
        {
          "q": "Минимальный возраст?",
          "a": "Управлять можно с 18 лет. Пассажиры допускаются с 14 лет; несовершеннолетним нужно разрешение отца, матери или законного опекуна."
        },
        {
          "q": "Что взять с собой?",
          "a": "Купальник, полотенце, солнцезащитный крем и удостоверение личности или паспорт. В прохладные месяцы термофутболку или гидрокостюм. Жилет даём мы."
        },
        {
          "q": "А если плохая погода?",
          "a": "Если состояние моря не позволяет выйти, мы бесплатно подберём другую дату."
        },
        {
          "q": "Можно ли получить фото или видео?",
          "a": "Да, есть пакет фото и видео, который бронируется заранее. Укажите его в заявке."
        },
        {
          "q": "Чем трасса отличается от экскурсии?",
          "a": "На трассе вы катаетесь свободно в размеченной зоне у Бланеса. На экскурсии вы выходите в открытое море колонной за инструктором и идёте вдоль побережья в сторону Тосса-де-Мар."
        }
      ],
      "howTitle": "Как проходит катание на трассе",
      "how": [
        "Перед выходом инструктор проводит инструктаж по безопасности на берегу: как разгоняться и тормозить, как поворачивать и какие сигналы вы увидите на воде. Вы надеваете сертифицированный жилет, и мы провожаем вас до гидроцикла.",
        "Трасса это размеченная и обозначенная зона у Бланеса, где можно учиться управлять без движения лодок вокруг. Вы управляете сами с первой минуты, в своём темпе, а инструктор следит за вами с воды.",
        "Если это ваш первый раз, 15 или 30 минут хватит, чтобы освоиться. За 45 или 60 минут успеете раскрепоститься и насладиться скоростью. Если вас двое, можно ехать вместе на одном гидроцикле."
      ],
      "requirements": [
        "18 лет для управления гидроциклом",
        "Пассажиры с 14 лет, несовершеннолетние с разрешением отца, матери или опекуна",
        "Удостоверение личности или паспорт обязательно в день активности",
        "Без прав и без опыта"
      ],
      "included": [
        "Сертифицированный спасательный жилет",
        "Инструктаж по безопасности",
        "Размеченная трасса под присмотром инструктора",
        "Топливо",
        "Страхование гражданской ответственности"
      ]
    },
    "excursion": {
      "navLabel": "Экскурсия на гидроцикле с инструктором",
      "seoTitle": "Экскурсия на гидроцикле из Бланеса в Тоссу с инструктором",
      "hero": {
        "title": "Экскурсия на гидроцикле из Бланеса в Тоссу",
        "subtitle": "Исследуйте Коста-Браву на гидроцикле в сопровождении квалифицированного инструктора по маршруту из Бланеса в Тосса-де-Мар. Без лицензии."
      },
      "chips": [
        "Лицензия не нужна",
        "Гид до Тоссы",
        "Топливо включено",
        "1-2 человека"
      ],
      "intro": "Сопровождаемый маршрут вдоль бухт и скал Коста-Бравы, с инструктором рядом всё время. Топливо и страховка включены.",
      "faq": [
        {
          "q": "Нужна ли лицензия?",
          "a": "Нет. Вас сопровождает квалифицированный инструктор на протяжении всей экскурсии."
        },
        {
          "q": "Что включено?",
          "a": "Топливо, страхование гражданской ответственности, инструктор/гид, жилет и инструктаж по безопасности."
        },
        {
          "q": "Сколько длится?",
          "a": "Есть вариант на 1 час или 2 часа в сторону Тосса-де-Мар."
        },
        {
          "q": "Минимальный возраст?",
          "a": "Управлять можно с 18 лет. Пассажиры допускаются с 14 лет; несовершеннолетним нужно разрешение отца, матери или законного опекуна."
        },
        {
          "q": "Нужен ли опыт?",
          "a": "Нет. Перед выходом вы проходите инструктаж по безопасности, а на всём маршруте следуете за инструктором, который задаёт темп и направление."
        },
        {
          "q": "Что взять с собой?",
          "a": "Купальник, полотенце, солнцезащитный крем и удостоверение личности или паспорт. В прохладные месяцы термофутболку или гидрокостюм."
        },
        {
          "q": "А если плохая погода?",
          "a": "Если состояние моря не позволяет выйти, мы бесплатно подберём другую дату."
        },
        {
          "q": "Можно ли получить фото или видео?",
          "a": "Да, есть пакет фото и видео, который бронируется заранее. Укажите его в заявке."
        }
      ],
      "howTitle": "Как проходит экскурсия",
      "how": [
        "Вы выходите группой из Бланеса с дипломированным инструктором во главе. Гидроциклы идут колонной за ним, соблюдая безопасную дистанцию, и своим гидроциклом вы всё время управляете сами.",
        "Маршрут идёт вдоль побережья на север: Са-Паломера, бухты Бланеса, побережье Льорет-де-Мар и скалы в сторону Тосса-де-Мар. Докуда вы доберётесь, зависит от выбранной длительности и состояния моря: инструктор подстраивает маршрут.",
        "Это способ увидеть Коста-Браву с воды без прав и без опыта: на инструктаже перед выходом вам объяснят всё, что нужно для безопасного управления."
      ],
      "requirements": [
        "18 лет для управления гидроциклом",
        "Пассажиры с 14 лет, несовершеннолетние с разрешением отца, матери или опекуна",
        "Удостоверение личности или паспорт обязательно в день активности",
        "Без прав и без опыта"
      ],
      "included": [
        "Дипломированный инструктор, который ведёт маршрут",
        "Топливо",
        "Страхование гражданской ответственности",
        "Сертифицированный спасательный жилет",
        "Инструктаж по безопасности"
      ]
    }
  },
  adiosPedroPage: {
    seoTitle: "ADIOSPEDRO: скидка 10 % на аренду лодки в Бланесе в 2027 году",
    seoDescription: "Получите персональный код ADIOSPEDRO: 10 % от стоимости аренды лодки в Бланесе на 2027 год.",
    hero: { title: "Прощай, Педро. Скидка 10 % на лодку в 2027 году.", subtitle: "Получите персональный код ADIOSPEDRO и закажите лодку в Бланесе со скидкой 10 % на аренду.", cta: "Хочу свой код" },
    facts: ["Скидка 10 % на аренду лодки", "Для аренды в 2027 году", "Заявки до 31 марта"],
    form: {
      title: "Хотите свой код?",
      subtitle: "Заполните данные, и мы создадим ваш персональный код.",
      name: "Ваше имя",
      email: "Ваш email",
      phone: "Мобильный (WhatsApp)",
      instagram: "Ваш ник в Instagram (@ник)",
      marketing: "Хочу получать новости и предложения Costa Brava Rent a Boat по email. Это необязательно: код ваш в любом случае.",
      privacy: "Данные должны быть настоящими: мы проверим их при использовании скидки. Мы используем ваши данные, чтобы создать код и провести эту акцию. Ответственный: DAMAR COSTA BRAVA S.L. Подробнее в",
      privacyLink: "политике конфиденциальности",
      submit: "Получить код",
      submitting: "Создаём...",
      errName: "Введите имя",
      errEmail: "Проверьте email",
      errPhone: "Введите действительный испанский мобильный: 9 цифр, начинается с 6 или 7.",
      errInstagram: "Введите ник в Instagram (буквы, цифры, точки и подчёркивания).",
      errGeneric: "Не удалось создать ваш код. Попробуйте ещё раз через минуту.",
    },
    success: {
      title: "Ваш код готов",
      text: "Скопируйте его и напишите нам в WhatsApp, чтобы он был зарегистрирован. Он применится сам при выборе даты в 2027 году.",
      whatsapp: "Сообщить Costa Brava",
      waMessage: "Здравствуйте, я {name}. Я только что получил(а) код {code} (10 % на 2027 год) и хочу его зарегистрировать. Когда захочу приехать, напишу вам здесь.",
      codeLabel: "Ваш код",
      copy: "Копировать",
      copied: "Скопировано",
      book: "Запросить лодку с кодом",
    },
    stepsTitle: "Спасибо, Педро, хочу свой код",
    steps: [
      { t: "Зарегистрируйтесь", d: "Оставьте имя, email, мобильный и Instagram, и мы создадим ваш персональный код." },
      { t: "Поделитесь и подпишитесь", d: "Поделитесь публикацией в истории Instagram и подпишитесь на @costabravarentaboat." },
      { t: "Запросите лодку", d: "Используйте код с тем же мобильным: он вычитает 10 % из стоимости аренды. Выберите дату в 2027 году." },
    ],
    follow: "Подписаться в Instagram",
    termsTitle: "Условия акции",
    terms: [
      { q: "Какая скидка включена?", a: "10 % на стоимость аренды лодки. Не распространяется на допы, покрытия, залог, магазин и гидроцикл." },
      { q: "На какие даты действует?", a: "Для аренды с датой в 2027 году, заявки до 31 марта 2027 года. Каждый код можно использовать один раз." },
      { q: "Зачем нужна регистрация?", a: "Код персональный: он содержит ваш мобильный (например, ADIOSPEDRO-611500372) и работает только с этим номером. Поэтому данные должны быть настоящими: мы проверим их при использовании кода." },
      { q: "Можно ли сочетать с другими предложениями?", a: "Один код на аренду. Не суммируется с подарочными картами и другими предложениями. При наличии свободных дат." },
      { q: "Это подтверждённое бронирование?", a: "Нет, это заявка. Мы подтверждаем наличие и итоговую цену по WhatsApp или email." },
      { q: "Кто обрабатывает мои данные?", a: "DAMAR COSTA BRAVA S.L. Мы используем имя, email, мобильный и ник в Instagram, чтобы создать код, провести акцию и проверить данные при использовании. Новости мы присылаем, только если вы отметите галочку, и отписаться можно в любой момент. Чтобы получить доступ к данным или удалить их, напишите на info@costabravarentaboat.com." },
    ],
  },
  fuegosBlanesPage: {
    seoTitle: "Фейерверк Бланеса с борта катера · 25 и 26 июля | Costa Brava Rent a Boat",
    seoDescription:
      "Посмотрите 54-й конкурс фейерверков Бланеса с моря: 5-часовая морская прогулка в субботу 25 и воскресенье 26 июля за 60€ с человека, с 3 бокалами кавы или напитками, хлебом кока и тапас. Количество мест ограничено.",
    navLabel: "Фейерверк Бланеса",
    hero: {
      eyebrow: "Порт Бланеса · 25 и 26 июля",
      title: "Фейерверк Бланеса с моря",
      subtitle:
        "54-й Международный конкурс фейерверков Коста-Бравы с борта катера: всё шоу над Са-Паломерой, отражённое в воде и вдали от толпы.",
    },
    chips: ["Суббота, 25 июля", "Воскресенье, 26 июля", "60€ с человека", "Мест мало"],
    intro:
      "Каждый год в конце июля Бланес запускает фейерверки со скалы Са-Паломера в 22:30, и каждый вечер пляж заполняют от 120 000 до 150 000 зрителей. С катера вы смотрите шоу, стоя на якоре напротив скалы, с музыкой, праздничной атмосферой и всем зрелищем перед глазами.",
    detailsTitle: "Как это работает",
    details: [
      {
        name: "Выход из порта Бланеса",
        description:
          "Прогулка на 5 часов: отходим во второй половине дня и возвращаемся после фейерверка. Точное время посадки подтверждается при бронировании.",
      },
      {
        name: "Первый ряд с воды",
        description:
          "Мы встаём на якорь напротив Са-Паломеры, откуда в 22:30 запускают фейерверки. Без очередей и поиска места на пляже.",
      },
      {
        name: "Бронирование через WhatsApp",
        description:
          "Напишите нам, укажите вечер и количество мест, и мы сразу подтвердим. Оплата согласовывается при подтверждении брони.",
      },
    ],
    includesTitle: "Что входит в билет",
    includes: [
      "3 бокала кавы или напитки",
      "Хлеб кока на борту",
      "Местные тапас: хамон, фует и сыры",
      "Музыка и атмосфера на борту",
    ],
    capacityNote:
      "Судно вмещает максимум от 100 до 120 человек, чтобы обеспечить больше комфорта во время этих особенных мероприятий.",
    programTitle: "Два вечера",
    program: [
      { day: "Суббота, 25 июля", pyro: "Шоу Pirotecnia Xaraiva (Оуренсе)" },
      { day: "Воскресенье, 26 июля", pyro: "Шоу Pirotecnia Valenciana (Валенсия)" },
    ],
    priceLabel: "60€",
    priceMeta: "с человека · прогулка 5 часов",
    cta: "Забронировать в WhatsApp",
    ctaNote: "Отвечаем сразу. Мест мало, бронирование в порядке очереди.",
    whatsappMessage:
      "Здравствуйте! Хочу забронировать места на морскую прогулку на фейерверк Бланеса (25 или 26 июля).",
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Во сколько начинается фейерверк?",
        a: "Фейерверки запускают в 22:30 со скалы Са-Паломера каждый вечер конкурса. Катер заранее стоит на якоре напротив скалы.",
      },
      {
        q: "Откуда отходит катер?",
        a: "Из порта Бланеса. При бронировании мы подтверждаем точное время посадки и место встречи в порту.",
      },
      {
        q: "Что будет при плохой погоде?",
        a: "Если мы отменяем выход из-за непогоды, вы выбираете новую дату, ваучер на 12 месяцев или возврат деньгами. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом, если прогноз накануне даёт прибрежное предупреждение или ветер от 15 узлов.",
      },
    ],
  },
  garantiasPage: {
    navLabel: "Гарантии",
    heroTitle: "Если море против, ответ уже известен",
    heroSubtitle:
      "Если мы отменяем выход из-за непогоды, вы выбираете: новая дата, ваучер на 12 месяцев или возврат денег. С Гарантией на случай непогоды решаете и вы: если прогноз накануне даёт прибрежное предупреждение или ветер от 15 узлов, вы отменяете и получаете всё обратно. Без мелкого шрифта.",
    weatherTitle: "Если прогноз неблагоприятный",
    withoutLabel: "Без гарантии",
    withoutBody: "Если мы отменяем выход из-за непогоды, вы выбираете: новая дата бесплатно, ваучер на уплаченную сумму сроком на 12 месяцев или полный возврат деньгами. Если вы решите не выходить, а мы выходим, возврата нет: бесплатный перенос даты возможен только не позднее чем за 7 дней.",
    withLabel: "С Гарантией на случай непогоды",
    withBody: "Плюс решаете вы: если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов на ваш интервал, вы отменяете до времени выхода и получаете всё обратно, за вычетом стоимости самой гарантии.",
    criteriaTitle: "Когда мы отменяем выход",
    criteriaMarks: ["AEMET", "20 kn", "Компания"],
    criteria: [
      "Официальное прибрежное предупреждение AEMET для нашего района плавания во время вашей аренды.",
      "Устойчивый ветер или порывы свыше 20 узлов.",
      "Решение нашего персонала по соображениям безопасности, даже если два предыдущих случая не наступили.",
    ],
    depositTitle: "Сниженный залог",
    depositBody: "Залог вносится перед выходом и возвращается полностью, если лодка вернулась в том же состоянии. С этой гарантией замораживается меньше денег.",
    colStandard: "Стандартный залог",
    colReduced: "С гарантией",
    notInsurance: "Гарантия на случай непогоды и Сниженный залог являются собственными коммерческими гарантиями Costa Brava Rent a Boat и не являются договором страхования.",
    ctaTitle: "Выберите гарантии при бронировании",
    ctaLabel: "Забронировать и добавить гарантии",
    conditionsLink: "Читать общие условия аренды",
  },
  navigationLicensePage: {
    seoTitle: "Испанские права на лодку (Titulín) в Бланесе | Что разрешают",
    seoDescription:
      "Что такое Licencia de Navegación (titulín), что она разрешает и какие катера можно водить с ней. Без экзамена. С октября 2026 года закон требует её для аренды.",
    navLabel: "Права на лодку",
    hero: {
      title: "Licencia de Navegación (titulín)",
      subtitle: "Получите права за один день, без экзамена, и они никогда не истекают.",
    },
    heroBadges: {
      hours: ["часов", "за один день"],
      exams: ["экзаменов", "бессрочно"],
    },
    paths: {
      title: "Курс в три шага",
      tiles: [
        { imageAlt: "Лодка в порту Бланеса, с красным буем и берегом вдали" },
        { imageAlt: "Штурвал и кресло рулевого арендной лодки, на фоне порта Бланеса" },
        { imageAlt: "Семья на борту арендной лодки на якоре в бухте Коста-Бравы" },
      ],
    },
    chips: ["Получают за 1 день (6 часов)", "Без экзамена", "Бессрочные", "Действуют по всей Испании"],
    newRule: {
      title: "Изменение закона: что произойдёт 1 октября 2026 года",
      body:
        "Королевский указ 1188/2025 меняет испанские правила судоводительских званий (RD 875/2014): с 1 октября 2026 года для аренды любой моторной лодки нужны права, в том числе для маленьких лодок, которые до этого сдавались без прав. Исключение для лодок до 5 метров и 15 л.с. остаётся только для судов частного пользования.",
      note:
        "До 30 сентября 2026 года мы сдавали лодки без прав; с 1 октября больше нет. С Licencia de Navegación, однодневным курсом без экзамена, вы управляете тремя нашими катерами для владельцев прав; без прав вы выходите в море с капитаном на частной экскурсии.",
    },
    whatIs: {
      title: "Что такое Licencia de Navegación (titulín)?",
      body:
        "Это начальные судоводительские права Испании, регулируемые RD 875/2014. Экзамена нет: их выдают лицензированные морские школы и федерации парусного и водно-моторного спорта после однодневного курса с 2 часами теории и 4 часами практики на борту. Получить можно с 18 лет, а также в 16-17 лет с согласия родителей или опекунов.",
    },
    allows: {
      title: "Что ещё позволит Базовая лицензия?",
      daylightLabel: "Когда можно выходить в море с Базовой лицензией?",
      items: [
        "Управлять прогулочными моторными судами длиной до 6 метров",
        "Ходить на расстоянии до 2 морских миль от порта, марины или укрытия",
        "Дневное плавание, когда Коста-Брава особенно хороша",
        "Также вы сможете управлять гидроциклами.",
      ],
      limits: {
        label: "Какие у titulín ограничения?",
        title: "Одно из ограничений: ночью плавать нельзя.",
        body: "Для этого есть более высокие категории (PNB и PER), которые требуют экзамена.",
      },
      note:
        "Для более длинных судов, ночного плавания или большего удаления от берега существуют старшие испанские звания (PNB и PER), для которых уже нужен экзамен.",
    },
    bento: {
      durationLabel: "Длительность курса",
      durationFigure: "6",
      durationUnit: "часов",
      durationNote: "2 теории и 4 практики за один день",
      durationCellsAria: "2 часа теории и 4 часа практики",
      validLabel: "Срок действия",
      validStatement: "Действует по всей Испании",
      examLabel: "Экзамен",
      examFigure: "0",
      examUnit: "экзаменов",
      examNote: "Без экзамена. Физические права приходят примерно через 2 недели",
      expiryLabel: "Истечение",
      expiryStatement: "Не истекает никогда",
      rangeLabel: "Как далеко вы можете зайти?",
      rangeFigure: "2",
      rangeUnit: "морские мили",
      rangeNote: "От порта или укрытия.",
      rangeAria: "Маршрут в 2 морские мили от порта",
      lengthLabel: "Какой длины лодкой можно управлять?",
      lengthFigure: "6",
      lengthUnit: "м",
      lengthNote: "Моторные прогулочные суда.",
      fleetLabel: "С titulín вы управляете",
      fleetCta: "Смотреть лодки",
      photoAlt: "Лодка на якоре в бухте с прозрачной водой на Коста-Браве",
    },
    course: {
      title: "Как получить: курс 6 часов, без экзамена",
      steps: [
        {
          title: "2 часа теории",
          description:
            "Основные правила, пределы плавания, безопасность и навигационные знаки. В лицензированной морской школе или федерации.",
        },
        {
          title: "4 часа практики на борту",
          description:
            "Манёвры, швартовка и реальное плавание на учебной лодке с инструктором.",
        },
        {
          title: "Права уже у вас",
          description:
            "После курса оформляется ваше удостоверение, и физические права приходят примерно через две недели. Без экзамена и без срока действия.",
        },
      ],
      note:
        "Курс проводят авторизованные яхтенные школы и федерации, а не мы: вы сами выбираете, где и когда его пройти. С titulín на руках вы бронируете любой катер нашего флота с лицензией.",
    },
    fleet: {
      title: "С Базовой лицензией этот флот ваш!",
      body:
        "Licencia de Navegación достаточно, чтобы арендовать наши катера Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625 с моторами 80, 110 и 115 л.с. и свободным курсом до Тосса-де-Мар. С октября 2026 года это ещё и минимальные права, которые закон требует для аренды любой моторной лодки. Один день курса, и много летних сезонов за штурвалом.",
      cta: "Посмотреть лодки, которыми вы сможете управлять",
    },
    faqTitle: "Частые вопросы о titulín",
    faq: [
      {
        q: "Нужны ли мне права для аренды лодки уже сейчас?",
        a: "Да. С 1 октября 2026 года RD 1188/2025 требует судоводительские права от каждого, кто арендует моторную лодку, в том числе лодки до 5 метров и 15 л.с., которые раньше сдавались без прав. Licencia de Navegación получить быстрее всего: однодневный курс без экзамена.",
      },
      {
        q: "Сколько длится курс и есть ли экзамен?",
        a: "Один день: 2 часа теории и 4 часа практики на борту. Экзамена нет; после курса оформляется удостоверение, а физические права приходят примерно через две недели.",
      },
      {
        q: "Чем я смогу управлять с Licencia de Navegación?",
        a: "Моторными судами длиной до 6 метров, днём и на расстоянии до 2 морских миль от порта или укрытия, а также гидроциклами класса C. В нашем флоте она покрывает Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625.",
      },
      {
        q: "Истекают ли права? С какого возраста их можно получить?",
        a: "Они бессрочные и действуют по всей Испании. Получить их можно с 18 лет, или в 16-17 лет, если родители или опекуны подпишут согласие.",
      },
      {
        q: "У меня есть права другой страны, подойдут ли они?",
        a: "Если они эквивалентны (ICC, французский Permis Côtier, немецкий SBF See и другие европейские звания), да. На странице лодок с правами есть бесплатная онлайн-проверка: проверьте до бронирования и возьмите оригинал документа в день выхода.",
      },
      {
        q: "А если я вообще не хочу получать права?",
        a: "Вы можете забронировать частную экскурсию с капитаном: судном управляет профессионал, и никому на борту права не нужны, в любую дату сезона. С 1 октября 2026 года мы больше не сдаём лодки без прав.",
      },
    ],
    alternative: {
      title: "Предпочитаете не вставать за штурвал?",
      body:
        "На частной экскурсии со шкипером права не нужны ни сейчас, ни по новому закону: профессиональный шкипер отвезёт вас к бухтам и морским пещерам между Бланесом и Тосса-де-Мар, а вы будете просто наслаждаться.",
      cta: "Посмотреть экскурсию со шкипером",
      imageAlt: "Нос лодки для частной экскурсии на якоре в бухте между Бланесом и Тосса-де-Мар",
    },
    boatClub: {
      text:
        "С титулином вы также сможете ходить под парусом по ежемесячному взносу в Boat Club в Бланесе: лист ожидания открыт.",
      cta: "Узнать о Boat Club в Бланесе",
    },
    ctaTitle: "С titulín на руках катер вас ждёт",
    ctaText:
      "Напишите нам в WhatsApp, чтобы узнать свободные даты и катера. Если у вас ещё нет прав, частная экскурсия с капитаном их не требует.",
    ctaButton: "Написать в WhatsApp",
    whatsappMessage:
      "Здравствуйте! У меня есть (или скоро будет) Licencia de Navegación (titulín), хочу узнать об аренде лодки.",
  },
  activitiesPage: {
    seoTitle: "Чем заняться в Бланесе и Льорет-де-Мар кроме лодки | Активности",
    seoDescription: "Парасейлинг, багги, вейкборд, сапсёрфинг, водные аттракционы и квест в Бланесе, Льорет-де-Мар и Фенальсе, от 15 EUR. Бронирование через Activitatum; лодки и гидроциклы наши.",
    navLabel: "Развлечения",
    hero: {
      title: "Чем заняться в Бланесе и Льорете кроме морской прогулки",
      subtitle: "Выход в море занимает полдня. Бланес и Льорет в десяти минутах друг от друга, так что остаток дня помещается целиком: вот что есть под рукой.",
    },
    chips: [
      "От 15 EUR",
      "Бланес и Льорет",
      "Мгновенное бронирование",
    ],
    intro: "Ничего из этого мы не сдаём сами: этим занимаются местные компании, а бронирование идёт через Activitatum, агентство, с которым мы работаем. Мы пишем об этом здесь, потому что это самый частый вопрос при возврате лодки.",
    teaserTitle: "А остальная часть дня?",
    teaserText: "Парасейлинг, багги, вейкборд или сапсёрфинг в десяти минутах от порта. Мы их не сдаём: этим занимается Activitatum, агентство активностей, с которым мы работаем.",
    afterBoatTitle: "Вторая половина дня после лодки",
    afterBoatIntro: "Всё это стартует с пляжа Бланеса, в двух шагах от порта, где мы швартуемся. Занятия длятся от десяти до двадцати минут: помещаются между возвратом лодки и ужином.",
    landDayTitle: "День без моря",
    landDayIntro: "Планы на полдня в Льорете, когда ветер отменяет выход в море или просто не хочется повторять.",
    rainyDayTitle: "А если дождь",
    priceFrom: "от",
    activities: {
      flyfish: {
        name: "Флайфиш",
        note: "Надувной аттракцион, который взлетает от рывка катера. Пять минут, опыт не нужен.",
      },
      bananaBoat: {
        name: "Банан",
        note: "Классика на буксире, от четырёх до восьми человек за заезд. В группе это самое дешёвое на пляже.",
      },
      paddle: {
        name: "Сапсёрфинг",
        note: "Час на доске по бухте. Встать на ноги получается минут за десять.",
      },
      wakeboard: {
        name: "Вейкборд и водные лыжи",
        note: "С инструктором в катере. Пятнадцати минут хватает на несколько попыток и на то, чтобы встать.",
      },
      crazyUfo: {
        name: "Crazy UFO",
        note: "Надувной диск на буксире, который крутится, пока кто-нибудь не свалится. Сваливаются все.",
      },
      parasailing: {
        name: "Парасейлинг над бухтой Льорета",
        note: "Двести метров троса, взлёт и посадка с платформы катера. Поднимаетесь и спускаетесь сухими.",
      },
      buggy: {
        name: "Багги вдоль побережья",
        note: "Два часа по грунтовкам в глубине Льорета с остановкой на смотровой площадке. Достаточно категории B.",
      },
      holidayPack: {
        name: "Holiday Pack",
        note: "Три водные активности за один день, дешевле, чем брать их по отдельности.",
      },
      escapeRoom: {
        name: "Квест в Мальграт-де-Мар",
        note: "Девяносто минут под крышей, в десяти минутах от Бланеса. План на дни с трамонтаной.",
      },
    },
    operatedByTitle: "Бронирование через Activitatum",
    operatedByText: "Activitatum — агентство активностей, с которым мы работаем, у него тот же владелец, что и у нас. Оно объединяет расписание и оплату операторов Бланеса, Льорета и Фенальса. Всё, что ходит по воде под мотором, остаётся за нами: лодки и гидроциклы бронируются на этом сайте.",
    cta: "Смотреть активности в Бланесе",
    ctaSecondary: "Смотреть активности в Льорет-де-Мар",
    ctaNote: "Activitatum откроется в новой вкладке.",
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Активности стартуют оттуда же, откуда лодки?",
        a: "В Бланесе да: пляж рядом с портом, где мы швартуемся. Те, что в Льорет-де-Мар, примерно в десяти минутах на машине.",
      },
      {
        q: "Можно заняться чем-то в тот же день, когда я арендую лодку?",
        a: "Так обычно и делают. Выход на полдня оставляет вторую половину свободной, а водные активности длятся от десяти минут до часа.",
      },
      {
        q: "Почему бронирование на другом сайте?",
        a: "Потому что их проводят другие компании. Activitatum собирает местных операторов в одном расписании, с мгновенным подтверждением и билетом в телефоне.",
      },
      {
        q: "Вы сдаёте там и гидроциклы?",
        a: "Нет. Гидроциклы и лодки наши, и бронируются здесь, на этом сайте, без посредников.",
      },
    ],
  },
  coastrentOffice: {
    title: "Офис бронирования в Льорет-де-Мар",
    opensOn: "открывается 1 февраля 2027 года",
    open: "открыт",
    departures: "Лодки отправляются из порта Бланеса, в 10 минутах.",
    catalogCta: "Все транспортные средства Coast Rent",
    paddlePick: "Сапсёрфинг в Льорет-де-Мар (Coast Rent)",
    postBooking: "А на суше? Скутер, велосипед или сапборд в Льорет-де-Мар",
  },
  scootersPage: {
    seoTitle: "Аренда мотоциклов и скутеров в Льорет-де-Мар | Coast Rent",
    seoDescription:
      "Арендуйте скутеры, мотоциклы и велосипеды в Льорет-де-Мар с Coast Rent: скутеры от 45€/день, страховка включена, бронирование без карты и бесплатная отмена. Совместите с днём на лодке по Коста-Браве.",
    navLabel: "Скутеры",
    hero: {
      title: "Аренда скутеров и мотоциклов в Льорет-де-Мар",
      subtitle:
        "Исследуйте Коста-Браву по дороге с Coast Rent: скутеры от 45€/день, мотоциклы от 75€/день и велосипеды от 15€/день в Льорет-де-Мар, страховка, шлем и неограниченный пробег включены.",
    },
    chips: ["Скутеры от 45€/день", "Страховка включена", "Бронь без карты", "Бесплатная отмена"],
    intro:
      "Море — не единственный способ открыть Коста-Браву. На мотоцикле или скутере вы сможете объединить Льорет-де-Мар, Тоссу-де-Мар и серпантины вдоль скал в своём ритме. Coast Rent в Льорет-де-Мар сдаёт в аренду скутеры, мотоциклы и велосипеды: получение за несколько минут и бесплатная отмена.",
    vehiclesTitle: "Доступные транспортные средства",
    vehicles: [
      {
        name: "Скутер 50cc",
        description: "Piaggio Liberty 50 — идеально для поездок по Льорету и ближайшему побережью. От 45€/день; подойдут права AM или B.",
      },
      {
        name: "Скутер 125cc",
        description: "Kymco Sky Town 125 или MITT Urban 125 — оптимальный выбор для поездок по Коста-Браве. От 45€/день; права B со стажем от 3 лет или A1.",
      },
      {
        name: "Мотоциклы 125cc и 650cc",
        description: "Motron X-Nord 125 от 75€/день или CF Moto 650 MT от 105€/день для дальних маршрутов по Коста-Браве и внутренним районам Жироны (права A2 или A).",
      },
      {
        name: "Велосипед",
        description: "Rockrider без прав — для прогулок по набережной Льорета. От 15€/день.",
      },
    ],
    operatedByTitle: "Сервис Coast Rent",
    operatedByText:
      "Аренду скутеров и мотоциклов осуществляет Coast Rent — местная компания из Льорет-де-Мар, которую мы рекомендуем. Бронирование, выдача и поддержка клиентов проходят напрямую на их сайте, доступном на вашем языке.",
    combineTitle: "Совместите море и дорогу",
    combineText:
      "Утром лодка из порта Бланеса, с titulín или с капитаном; после обеда скутер до Тосса-де-Мар по одной из самых красивых прибрежных дорог Каталонии. Бланес и Льорет в 10 минутах друг от друга: можно успеть и то, и другое за один день.",
    cta: "Проверить наличие на coastrent.es",
    ctaNote: "Сайт Coast Rent откроется в новой вкладке.",
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Какие права нужны, чтобы арендовать скутер в Льорет-де-Мар?",
        a: "Для скутера 50cc достаточно прав категории AM или автомобильных прав (B). Для 125cc нужны права B со стажем не менее 3 лет или A1. Для CF Moto 650 MT нужны права A2 или A. Для велосипеда права не требуются.",
      },
      {
        q: "Нужно ли оставлять залог?",
        a: "Да. При получении транспорта оставляется залог от 50 до 300€ в зависимости от модели; он возвращается полностью, если вы вернёте транспорт без повреждений. Для бронирования не нужны ни карта, ни предоплата, а страхование гражданской ответственности включено в цену.",
      },
      {
        q: "Могу ли я отменить бронирование?",
        a: "Да, отмена бесплатна не позднее чем за 24 часа до получения.",
      },
      {
        q: "Можно ли совместить скутер с днём на лодке?",
        a: "Да. Наши лодки выходят из порта Бланеса, примерно в 10 минутах от Льорет-де-Мар: утром можно выйти в море, а после обеда проехать по побережью на скутере — или наоборот.",
      },
    ],
  },
  boatClubPage: {
    seoTitle: "Boat Club в Бланесе (Коста-Брава): лодка за ежемесячный взнос",
    seoDescription:
      "Клуб в порту Бланеса с ежемесячным взносом. Выходите в море вдоль Коста-Бравы, причал и обслуживание включены. Бесплатный лист ожидания.",
    navLabel: "Boat Club",
    hero: {
      eyebrow: "Порт Бланеса · Коста-Брава",
        title: "Boat Club в Бланесе. Выходите в море без покупки лодки!",
        subtitle:
          "Клуб с ежемесячной подпиской в Бланесе. Платите фиксированный взнос, бронируйте выходы и забудьте о причале и обслуживании.",
      subtitleShort: "Один фиксированный взнос в месяц, без забот о причале и обслуживании.",
      feeBadge: ["в месяц", "минимум"],
      askShort: "Спросить",
    },
    cta: "Записаться в лист ожидания",
    ctaWhatsapp: "Спросить в WhatsApp",
    ctaNote: "Предзапуск: запись бесплатна и ни к чему не обязывает.",
    closeTitle: "Запишитесь в лист ожидания Boat Club в Бланесе",
    howTitle: "Как работает Boat Club?",
    howImageAlt: "Пара на борту Trimarchi 57S, одной из лодок флота, на ходу в порту",
    steps: [
      {
        title: "Вы выбираете тариф",
        text: "Вы выбираете подходящий тариф, мы объясняем, как всё работает, и вы подписываете договор письменно до любой оплаты.",
      },
      {
        title: "Вы бронируете свой слот",
        text: "Вы выбираете день и слот в календаре: 3 в день с мая по август и 2 в остальное время сезона, по 4 часа каждый. Можно взять два слота в один день, потратив две брони. Возвращаться нужно всегда до темноты.",
      },
      {
        title: "Вы приходите, и вперёд в море!",
        text: "Вы выходите в море из порта Бланеса, без шкипера и со своим удостоверением. Море, солнце и Коста-Брава в вашем темпе. По возвращении check-out лодки, и до следующего выхода всё готово.",
      },
    ],
    includesTitle: "Что входит в ежемесячный взнос",
    includes: [
      "Стоянка в порту Бланеса, обслуживание и проверки лодки",
      "Календарь бронирования клуба с одинаковыми правилами для всех участников",
      "Last Call: свободные слоты за 48 часов до выхода, без траты ваших броней",
      "2 часа практического обучения на лодке с нашей командой при вступлении, до самостоятельных выходов",
      "Скидка на аренду остальных лодок Costa Brava Rent a Boat: 50 % в апреле, мае, сентябре и октябре и 30 % в июне, июле и августе",
      "До 7 человек на борту, включая вас",
    ],
    plansTitle: "Тарифы и цены Boat Club",
    plansIntro: "Выходите в море без покупки катера",
    plans: [
      {
        name: "Будни",
        price: "220 €",
        per: "в месяц",
        summary: "Для выходов с понедельника по пятницу.",
        features: [
          "2 брони одновременно, с понедельника по пятницу",
        ],
        note: "Выходные не включены.",
      },
      {
        name: "Вся неделя",
        price: "350 €",
        per: "в месяц",
        summary: "В будни и в выходные.",
        features: [
          "3 брони одновременно, с понедельника по пятницу",
          "1 гарантированный слот каждые выходные",
        ],
        note: "Всего 4 места с выходными на весь клуб, на тарифы «Вся неделя» и Duo.",
      },
      {
        name: "Duo",
        price: "490 €",
        per: "в месяц",
        summary: "Для двух участников, которые делят тариф.",
        features: [
          "3 брони одновременно, с понедельника по пятницу",
          "1 гарантированный слот каждые выходные на двоих",
          "Второй участник включён",
        ],
        note: "Всего 4 места с выходными на весь клуб, на тарифы «Вся неделя» и Duo.",
      },
    ],
    plansFootnote:
      "Цены, планируемые к запуску, с НДС, плюс единоразовый вступительный взнос 500 €, на который скидка не распространяется. Договор заключается на один сезон, с апреля по октябрь (7 ежемесячных взносов). Мы подтвердим всё письменно до того, как вы что-либо оплатите.",
    offSeason: {
      name: "Весна и осень",
      price: "190 €",
      per: "в месяц",
      summary: "Для выходов, когда людей меньше, без лета.",
      totalLine: "4 взноса: апрель, май, сентябрь и октябрь. {total} за сезон",
      features: [
        "Бронирование в будни",
        "Выходные только при наличии мест",
      ],
      note: "До 4 мест, помимо 12 летних участников. Июнь, июль и август не включены.",
    },
    weekend: {
      title: "Выходные: всего 4 места",
      all: "Не более 12 участников летом",
      some: "4 с выходными (Вся неделя и Duo)",
      rows: [
        { label: "Гарантировано", text: "1 слот каждые выходные, в том числе в июне, июле и августе" },
        { label: "Если свободен", text: "Второй слот дня тоже ваш" },
        { label: "Для брони", text: "Не позднее чем за 24 часа. Затем слот, который остался свободным, открывается для аренды" },
      ],
      note: "Кроме случаев плохой погоды или поломки. Если лодка клуба сломается, вы выйдете на другой нашей лодке с лицензией, если есть свободная; если нет, выход можно перенести.",
    },
    signup: {
      title: "Вступительный взнос 500 €: когда вы платите меньше",
      rows: [
        { label: "Вы уже арендовали у нас лодку", text: "Половина вступительного взноса: 250 €" },
        { label: "Вы арендовали в 2025 или 2026 году", text: "Половина вступительного взноса (250 €) и первый ежемесячный взнос за полцены" },
        { label: "Вы участник-основатель: оформляете место до 1 апреля 2027 года", text: "Половина вступительного взноса (250 €) и тот же ежемесячный взнос во втором сезоне" },
        { label: "Вы сначала пробуете лодку клуба, арендовав её на 2 часа", text: "Если вы вступите в клуб в течение 30 дней, мы вычтем уплаченную сумму из вступительного взноса" },
      ],
      note: "Первый взнос за полцены не суммируется со скидкой за единый платёж. Льготы на вступительный взнос не суммируются: действует самая выгодная для вас, а пробный выход не считается прежней арендой.",
    },
    outing: {
      title: "Сколько стоит каждый выход?",
      intro:
        "Чем чаще вы выходите, тем меньше платите за выход. Расчёт для выхода на один слот в 4 часа по взносам сезона, без вступительного взноса.",
      question: "Сколько раз вы выходили бы в море за сезон?",
      rentalRow: "Аренда этой же лодки на 4 часа, от",
      trips: "Выходов: {n}",
      perPartner: "на участника",
      rentalRef:
        "Аренда этой же лодки на 4 часа стоит от {price}, без топлива: при небольшом числе выходов аренда по-прежнему выгоднее.",
      fuelNote: "Топливо оплачивается отдельно в обоих вариантах.",
    },
    proof: {
      title: "Клуб ведёт команда, которая уже обслуживает лодки порта",
      text: "Costa Brava Rent a Boat сдаёт лодки в аренду в порту Бланеса, её рейтинг в Google: {rating} из 5 по {count} отзывам. Клубом занимается та же команда.",
      link: "Смотреть отзывы в Google",
    },
    pricing: {
      payLabel: "Способ оплаты",
      payMonthly: "Помесячно",
      payUpfront: "Единым платежом",
      paySaving: "Экономия {amount}",
      monthlyLine: "{months} взносов с апреля по октябрь: {total} за сезон",
      upfrontLine: "За сезон, одним платежом. Помесячно вышло бы {total}",
      perPartner: "{amount} с участника в месяц",
      signupLine: "+ {amount} вступительный взнос, один раз, с 2 часами обучения",
      allPlans: "Во всех тарифах: после выхода в море можно сразу забронировать следующий, не более чем за 30 дней.",
      planCta: "Мне интересно",
    },
    compareTitle: "Boat Club, аренда или собственная лодка в Бланесе?",
    compareIntro: "Единого ответа нет: всё зависит от того, как часто вы выходите в море.",
    compare: [
      {
        title: "Аренда на часы",
        lead: "Несколько выходов в год?",
        text: "Вы платите только тогда, когда выходите, и ни к чему не обязаны. Это лучший вариант, если вы выходите в море несколько раз в год, а мы по-прежнему сдаём лодки в аренду.",
      },
      {
        title: "Стать участником клуба",
        lead: "Регулярные выходы?",
        text: "Фиксированный взнос и лимит выходов на лодке у причала в Бланесе, без расходов на стоянку и обслуживание. Имеет смысл, если вы хотите выходить регулярно в течение сезона.",
      },
      {
        title: "Купить лодку",
        lead: "Очень частые выходы?",
        text: "Она ваша, когда захотите, но вы берёте на себя стоянку, страховку, обслуживание и потерю стоимости с каждым годом. Это окупается, если вы выходите в море очень часто.",
      },
    ],
    requirementsTitle: "Требования к участникам Boat Club",
    requirements: [
      "Действующая Licencia de Navegación Básica (LNB, базовое испанское удостоверение на управление судном): выходы без шкипера, и мы проверяем удостоверение перед каждым выходом.",
      "Бережное отношение к лодке: топливо для ваших выходов за ваш счёт, по возвращении вы проходите check-out, сдаёте ключи и оставляете лодку чистой.",
      "Если у вас ещё нет удостоверения, узнайте, [[как получить лицензию на управление лодкой]], или напишите нам, и мы подскажем.",
    ],
    faqTitle: "Частые вопросы о Boat Club в Бланесе",
    faq: [
      {
        q: "Что такое boat club?",
        a: "Клуб участников, которые совместно пользуются лодкой. Вы платите ежемесячный взнос, бронируете свои выходы, а клуб занимается стоянкой, обслуживанием и управлением лодкой.",
      },
      {
        q: "Это то же самое, что купить долю в лодке?",
        a: "Нет. Вы покупаете доступ, а не собственность. Вы участник клуба, а не совладелец лодки, и оформляете вы лимит выходов.",
      },
      {
        q: "Можно записаться и оплатить уже сейчас?",
        a: "Сейчас есть только лист ожидания. За запись мы ничего не берём, и вы ни к чему не обязаны. Когда мы откроем места, мы напишем вам с условиями в письменном виде.",
      },
      {
        q: "Нужно ли удостоверение?",
        a: "Да. Выходы без шкипера, нужна действующая [[Licencia de Navegación Básica (LNB)]]. Мы проверяем её перед каждым выходом.",
      },
      {
        q: "Сколько участников будет на одну лодку?",
        a: "Не более 12 летом, и только 4 из них с тарифом на выходные, чтобы бронировать по-прежнему было легко. Отдельно есть до 4 мест по тарифу «Весна и осень», без июня, июля и августа.",
      },
      {
        q: "Сколько стоит Boat Club в Бланесе?",
        a: "Предполагаемые тарифы составляют от 220 до 490 евро в месяц в течение сезона с апреля по октябрь (7 ежемесячных взносов) с НДС, плюс единоразовый вступительный взнос 500 евро. Можно платить помесячно или единым платежом со скидкой 10 % на взносы. Для весны и осени есть отдельный тариф за 190 евро в месяц (4 взноса). Всё подтверждается письменно до оплаты.",
      },
      {
        q: "Что должен обеспечить я?",
        a: "Топливо для ваших выходов, check-out по возвращении, сдачу ключей и чистую лодку. Стоянку и обслуживание берёт на себя клуб.",
      },
      {
        q: "Это лучше аренды?",
        a: "Зависит от того, как часто вы выходите. Если вы выходите в море несколько раз в год, аренда на часы обычно выгоднее, и мы продолжаем её предлагать. Клуб для тех, кто хочет выходить регулярно.",
      },
      {
        q: "Сколько человек может поехать со мной?",
        a: "На борту может быть до 7 человек, включая вас. Это предел вместимости лодки, и превысить его нельзя.",
      },
      {
        q: "Как работают бронирования на выходные?",
        a: "Только 4 места имеют тариф на выходные (Вся неделя и Duo) из максимум 12 участников летом. У каждого есть 1 гарантированный слот каждые выходные, в том числе в июне, июле и августе. Бронировать нужно не позднее чем за 24 часа: после этого срока слот, который остался свободным, открывается для аренды. Кроме случаев плохой погоды или поломки.",
      },
      {
        q: "Какое обучение входит во вступительный взнос и что такое Last Call?",
        a: "Перед самостоятельными выходами вы проходите 2 часа практического обучения на лодке с нашей командой, даже если вы платите половину вступительного взноса. Это не курс на получение удостоверения: оно уже должно у вас быть. Last Call позволяет бронировать слоты, которые остаются свободными за 48 часов до выхода, не тратя ваши брони.",
      },
      {
        q: "А если моё удостоверение не испанское?",
        a: "Напишите нам с данными вашего удостоверения, и мы проверим его до записи. Удостоверения других стран проверяются по одному.",
      },
      {
        q: "Есть ли тариф только на весну и осень?",
        a: "Да: «Весна и осень», 190 евро в месяц за 4 взноса (апрель, май, сентябрь и октябрь), с бронированием в будни и на выходных только при наличии мест. Есть до 4 мест, помимо 12 летних участников, июнь, июль и август не включены.",
      },
    ],
    waitlist: {
      title: "Лист ожидания Boat Club",
      intro:
        "Оставьте свои данные, и мы напишем вам, когда откроем места. Сейчас вы ничего не платите.",
      firstName: "Имя",
      lastName: "Фамилия",
      phone: "Телефон",
      email: "Email (необязательно)",
      license: "Есть ли у вас Licencia de Navegación Básica (LNB)?",
      licenseYes: "Да, есть",
      licenseNo: "Пока нет",
      planLabel: "Интересующий вас тариф",
      planAny: "Пока не знаю",
      submit: "Записаться",
      submitting: "Отправка…",
      successTitle: "Вы в списке",
      successText: "Мы вас записали. Мы напишем вам в WhatsApp, когда откроем места.",
      error: "Не удалось отправить. Проверьте имя и телефон или напишите нам в WhatsApp.",
      privacy: "Мы используем ваши данные только для того, чтобы сообщить вам о Boat Club.",
      privacyLink: "Политика конфиденциальности",
      close: "Закрыть",
    },
  },
  captainedPage: {
    seoTitle: "Аренда Лодки с Капитаном на Коста-Браве | Из Бланеса",
    seoDescription:
      "Частная экскурсия с капитаном из Бланеса: бухты и морские пещеры до Тосса-де-Мар, остановка для купания. До 6 человек, от 265€ за 2 ч. {rating}★ в Google.",
    heroTitle: "Аренда лодки с капитаном на Коста-Браве",
    heroSubtitle: "Ваша частная экскурсия из Бланеса в Тосса-де-Мар, без лицензии и опыта, от {price} EUR за 2 часа.",
    heroSecondaryCta: "Есть права? Катера без шкипера",
    heroImageAlt: "Лодка на якоре в бирюзовой бухте Коста-Бравы, рядом плавают люди",
    heroDescription:
      "Вы просто отдыхаете: наш профессиональный капитан отвезёт вас к бухтам с прозрачной водой и морским пещерам между Бланесом и Тосса-де-Мар и встанет на якорь в лучшем месте дня, чтобы вы искупались. Без лицензии, без опыта и без единой заботы.",
    badgeSkipper: "Профессиональный капитан включён",
    badgeCapacity: "До 6 человек",
    badgeNoLicense: "Без лицензии и без опыта",
    whatIsTitle: "Что такое частная экскурсия на лодке с капитаном",
    whatIsIntro:
      "Это аренда лодки, в которую входит капитан: вы бронируете всю лодку для своей компании, а профессионал берёт на себя управление, маршрут и постановку на якорь. Судоводительские права не нужны никому на борту, и план подстраивается под вас, а не под расписание группового тура.",
    cardSkipperTitle: "Капитан знает каждую бухту",
    cardSkipperDesc:
      "Он выбирает маршрут и якорную стоянку дня по ветру и состоянию моря и рассказывает о том, что вы видите по пути.",
    cardCovesTitle: "Бухты и пещеры, недоступные пешком",
    cardCovesDesc:
      "Уголки побережья между Бланесом и Тосса-де-Мар, куда можно попасть только с моря, вдали от переполненных пляжей.",
    cardSwimTitle: "Остановка для купания",
    cardSwimDesc:
      "Стоянка на якоре в бухте с прозрачной водой и время, чтобы искупаться. Снаряжение для снорклинга или SUP-доску можно добавить как дополнение.",
    cardComfortTitle: "Лодка, оснащённая под этот план",
    cardComfortDesc:
      "Солярий на носу и корме, тент-бимини, душ с пресной водой, стол и Bluetooth-колонки для вашей музыки.",
    synonymsTitle: "Лодка с капитаном, частная экскурсия или морская прогулка: это одно и то же",
    synonymsBody:
      "Аренда лодки с капитаном, частная экскурсия на лодке, частная морская прогулка или приватный морской тур: разные названия одного и того же плана, лодка только для вашей компании и профессионал за штурвалом. Обратный вариант: аренда без шкипера, когда за штурвалом вы.",
    routeTitle: "Маршрут: от Бланеса до Тосса-де-Мар по бухтам",
    routeIntro:
      "Жёсткого маршрута нет: капитан выбирает путь и якорную стоянку по морю того дня. Так выглядит обычный маршрут, когда погода благоприятствует.",
    routeStops: [
      "Порт Бланеса: посадка и выход в море с вашим капитаном. Парковку рядом с лодкой можно добавить как дополнение.",
      "Кала-Сант-Франсеск и Санта-Кристина: первые бухты с прозрачной водой, в нескольких минутах от порта.",
      "Льорет-де-Мар и Фенальс: пляжи и скалы с моря, привычная зона для стоянки и купания.",
      "Тосса-де-Мар и её морские пещеры: самый дикий участок, со средневековой крепостью, видной с воды (30-45 мин хода от Бланеса).",
    ],
    routeNote:
      "Если есть бухта, о которой вы мечтаете, скажите об этом капитану при посадке: если море позволит, она войдёт в маршрут.",
    includedTitle: "Что входит в цену",
    includedItems: [
      "Профессиональный капитан",
      "Швартовка в порту Бланеса",
      "Уборка лодки",
      "Страхование гражданской ответственности с покрытием несчастных случаев для пассажиров",
      "НДС",
    ],
    notIncludedTitle: "Что не входит",
    notIncludedItems: [
      "Топливо: оплачивается в конце по фактическому расходу за выход",
      "Дополнительные опции: холодильник, снаряжение для снорклинга, SUP-доска или парковка рядом с лодкой",
    ],
    fuelNote:
      "Топливо не входит в цену. По возвращении в порт израсходованное дозаправляется и оплачивается по фактическому расходу вашего выхода.",
    boatTitle: "Лодка: Pacific Craft 625 Open",
    boatIntro:
      "Экскурсия проходит на борту нашего самого большого катера, Pacific Craft 625 Open с двигателем Yamaha 115 л.с.: устойчивый, быстрый и созданный для того, чтобы провести день на солнце среди бухт.",
    boatCta: "Смотреть карточку частной экскурсии",
    specCapacityLabel: "Мест",
    specEngineLabel: "Двигатель",
    specLengthLabel: "Длина",
    specDepositLabel: "Залог",
    pricingTitle: "Цены на частную экскурсию с капитаном",
    pricingIntro:
      "Цена указана за лодку, а не за человека: на шестерых это от 45€ с человека за 2 часа. Сезон с апреля по октябрь, выходы с 9:00 до 20:00.",
    pricingColDuration: "Продолжительность",
    pricingDurations: ["2 часа", "3 часа", "4 часа"],
    seasonLow: "Апрель-июнь и сентябрь",
    seasonMid: "Июль",
    seasonHigh: "Август",
    pricingNote:
      "Залог 200€, который возвращается по окончании выхода. Топливо оплачивается отдельно по расходу.",
    forWhomTitle: "Кому подойдёт эта экскурсия",
    forWhomItems: [
      {
        title: "Торжества и юбилеи",
        text: "День рождения, предложение руки или годовщина, и вся лодка только для вас. Скажите нам при бронировании, что вы отмечаете, и добавьте холодильник как дополнение, чтобы взять с собой всё желаемое охлаждённым.",
      },
      {
        title: "Семьи с детьми",
        text: "Капитан занимается лодкой, а вы, своими. Спасательные жилеты и оборудование безопасности на борту, купание в спокойных и неглубоких бухтах.",
      },
      {
        title: "Компании друзей",
        text: "До 6 человек, музыка по Bluetooth, двойной солярий и остановки, чтобы прыгнуть в воду. Идеальный план на день, и никому не нужно оставаться трезвым за штурвалом.",
      },
      {
        title: "Пары",
        text: "Два часа на закате на якоре напротив побережья, и никого лишнего на борту. Приватная версия морской прогулки по Коста-Браве.",
      },
    ],
    howToTitle: "Как забронировать экскурсию с капитаном",
    howToIntro: "От заявки до купания в первой бухте пять шагов.",
    howToSteps: [
      {
        title: "Выберите день и продолжительность",
        text: "Выходы на 2, 3 или 4 часа, с апреля по октябрь, с 9:00 до 20:00. Если сомневаетесь, 3 часов хватает, чтобы спокойно дойти до района Тоссы и искупаться.",
      },
      {
        title: "Отправьте заявку",
        text: "Бронируйте на сайте или через WhatsApp. Мы подтверждаем наличие и место встречи, а оплата производится лично в день выхода.",
      },
      {
        title: "Приезжайте в порт Бланеса",
        text: "Подойдите примерно за 15 минут с паспортом или удостоверением личности. Залог 200€ вносится в порту и возвращается по окончании.",
      },
      {
        title: "Плывите, вставайте на якорь и купайтесь",
        text: "Капитан подстраивает маршрут под море того дня: бухты, пещеры и остановка на якоре для купания там, где вода лучше.",
      },
      {
        title: "Возвращение в порт",
        text: "По возвращении оплачивается топливо по фактическому расходу, и вам возвращают залог. Остаётся только выбрать дату следующего выхода.",
      },
    ],
    vsTitle: "С капитаном или за штурвалом сами?",
    vsIntro:
      "Оба варианта есть в нашем флоте. Разница в том, кто ведёт лодку: в частной экскурсии её ведёт наш капитан и права не нужны никому; при аренде без шкипера шкипер, это вы.",
    vsCaptainedTitle: "С капитаном: эта экскурсия",
    vsCaptainedText:
      "Для тех, кто хочет отключиться от всего, что-то отмечает или не имеет прав, но хочет дойти до пещер Тоссы без ограничений по мощности.",
    vsSelfDriveTitle: "Без капитана (за штурвалом вы)",
    vsSelfDriveText:
      "С Licencia de Navegación (однодневный курс без экзамена) или более высокими правами вы можете арендовать наши катера от 80 до 115 л.с. и проложить собственный маршрут.",
    vsLinkLicensed: "Катера без шкипера (с правами)",
    vsLinkFree: "Что такое titulín",
    faq: [
      {
        q: "Нужна ли лицензия или опыт для этой экскурсии?",
        a: "Нет. Профессиональный капитан входит в стоимость и берёт на себя управление лодкой, маршрут и постановку на якорь. Вам остаётся только подняться на борт и наслаждаться.",
      },
      {
        q: "Сколько человек может подняться на борт?",
        a: "До 6 человек, и капитан не занимает ни одного из ваших мест. Ограничение жёсткое: страховой полис указывает число пассажиров лодки, и взять на борт кого-то сверх мы не можем.",
      },
      {
        q: "Что входит в цену?",
        a: "Профессиональный капитан, швартовка, уборка, НДС и страхование гражданской ответственности с покрытием несчастных случаев для пассажиров. Топливо не входит: оно оплачивается в конце по фактическому расходу за выход.",
      },
      {
        q: "Сколько стоит частная экскурсия на лодке?",
        a: "От 265€ за 2 часа с апреля по июнь и в сентябре, 285€ в июле и 310€ в августе. Также есть выходы на 3 часа (от 350€) и на 4 часа (от 420€). Цена указана за лодку, до 6 человек.",
      },
      {
        q: "Какой маршрут мы пройдём и кто его выбирает?",
        a: "Обычный маршрут проходит по бухтам между Бланесом и Тосса-де-Мар: Кала-Сант-Франсеск, Санта-Кристина, Фенальс, Льорет и пещеры в районе Тоссы. Капитан выбирает путь и якорную стоянку по ветру и состоянию моря и может включить бухту, о которой вы попросите, если условия позволяют.",
      },
      {
        q: "Можно ли купаться и заниматься снорклингом?",
        a: "Да. В экскурсию входит остановка на якоре в бухте для купания. Если хотите снорклинг или SUP-доску, они добавляются как дополнение при бронировании.",
      },
      {
        q: "Что будет, если испортится погода?",
        a: "Если мы отменяем выход из-за непогоды, вы выбираете новую дату, ваучер на уплаченную сумму сроком на 12 месяцев или возврат деньгами. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом, если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов.",
      },
      {
        q: "Чем это отличается от аренды лодки без шкипера?",
        a: "При аренде без капитана за штурвалом вы сами, и для этого нужна как минимум Licencia de Navegación. На частной экскурсии лодку ведёт наш капитан: никому из вашей компании права не нужны, и все идут пассажирами. Это вариант для тех, кто хочет полностью отключиться, или для компаний без прав.",
      },
    ],
    linksTitle: "Продолжайте изучать",
    linksBlanes: "Аренда лодок в Бланесе",
    linksTossa: "Аренда лодок в Тосса-де-Мар",
    linksPricing: "Все цены на флот",
    linksGarantias: "Гарантия на случай непогоды и Сниженный залог",
    linksBlogTossa: "Маршрут Бланес-Тосса на лодке, шаг за шагом",
    crossLinkLabel: "Частная экскурсия на лодке с капитаном",
    ctaTitle: "Забронируйте частную экскурсию с капитаном",
    ctaDescription:
      "Расскажите, в какой день хотите выйти в море и сколько вас. Мы сразу подтвердим наличие, а оплата производится лично, без онлайн-платежей.",
    ctaButton: "Забронировать через WhatsApp",
  },
  shopPage: {
    gate: {
      title: 'Magazin v rannem dostupe',
      subtitle: 'My gotovim zapusk. Vvedite parol, chtoby vzglyanut.',
      placeholder: 'Parol',
      button: 'Voyti',
      error: 'Nevernyy parol',
    },
    seoTitle: "Магазин: футболки и сумки-шопперы Costa Brava Culture | Costa Brava Rent a Boat",
    seoDescription:
      "Футболки и сумки-шопперы из коллекции Costa Brava Culture, созданной вместе с Лаурой Кабанас (Льорет-де-Мар). Лимитированная серия, безопасная оплата, бесплатный самовывоз из порта Бланеса или доставка по материковой Испании.",
    navLabel: "Магазин",
    hero: {
      collabBadge: "Коллаборация с Laura Cabanas",
      title: "Costa Brava Culture",
      subtitle:
        "Капсульная коллекция, созданная вместе с Лаурой Кабанас, дизайнером из Льорет-де-Мар: футболка оверсайз в двух цветах и сумка-шоппер с иллюстрацией нашей лодки у побережья.",
      limitedNote: "Лимитированная серия: что закончилось, то закончилось.",
      credit: "Иллюстрация Лауры Кабанас. Снято в порту Бланеса.",
      meta: "3 вещи",
      cta: "Смотреть вещи",
    },
    products: {
      tee: {
        name: "Футболка Costa Brava Culture",
        description:
          "Хлопковая футболка оверсайз с логотипами Costa Brava Rent a Boat и Laura Cabanas на груди и большой иллюстрацией на спине.",
      },
      tote: {
        name: "Сумка-шоппер Costa Brava Culture",
        description:
          "Тканевая сумка ярко-синего цвета с белой иллюстрацией Costa Brava Culture. Для пляжа, покупок или дня на лодке.",
      },
    },
    colors: {
      butter: "Сливочно-жёлтый",
      navy: "Тёмно-синий",
      royal: "Ярко-синий",
    },
    colorLabel: "Цвет",
    sizeLabel: "Размер",
    viewBack: "Посмотреть спинку",
    viewFront: "Посмотреть перед",
    viewEditorial: "На улице",
    addToCart: "Добавить в корзину",
    outOfStock: "Распродано",
    lowStock: "Последние штуки",
    unitsLeft: "Осталось {n}",
    alsoIn: "Также в цвете {color}",
    selectSizeFirst: "Выберите размер, чтобы продолжить",
    fitNote: "Унисекс, свободный крой oversize. Если хотите посадку плотнее, берите на размер меньше.",
    trust: {
      pickup: "Бесплатный самовывоз из порта Бланеса",
      shipping: "Доставка по материковой Испании за 3–7 дней",
      payment: "Безопасная оплата картой, Apple Pay или Google Pay",
    },
    pack: {
      title: "Возьмите обе вещи",
      text: "Футболка и сумка-шоппер в одном заказе: мы вычтём стоимость набора при оплате, а доставка на дом будет бесплатной.",
      saving: "Вы экономите",
      instead: "вместо",
      cta: "Выбрать футболку",
    },
    boatCta: {
      title: "Лодка в сумку не поместится",
      text: "Иллюстрация нарисована с одной из наших лодок в порту Бланеса, где мы сдаём катера почасово и выходим в море с капитаном.",
      cta: "Посмотреть лодки и цены",
    },
    cart: {
      title: "Ваша корзина",
      empty: "Ваша корзина пуста. Добавьте футболку или шоппер, чтобы начать.",
      quantity: "Количество",
      remove: "Убрать",
      subtotal: "Промежуточный итог",
      added: "Добавлено в корзину",
      discount: "Набор: футболка + шоппер",
      freeShippingReached: "Бесплатная доставка на дом включена",
      toFreeShipping: "До бесплатной доставки не хватает {importe}",
      shippingNote: "Бесплатный самовывоз из порта Бланеса или доставка по материковой Испании (4,95 EUR). Вы выбираете при оплате.",
      checkout: "Оформить заказ",
      checkoutLoading: "Подготовка оплаты...",
      securePayment: "Безопасная оплата картой, Apple Pay или Google Pay",
      itemUnavailable: "Некоторые товары в корзине закончились и отмечены. Уберите их, чтобы продолжить.",
      genericError: "Не удалось начать оплату. Попробуйте ещё раз через несколько секунд.",
      legalNote: "Оплачивая заказ, вы принимаете {enlace}.",
      legalNoteLink: "условия продажи магазина",
    },
    delivery: {
      title: "Доставка",
      pickupTitle: "Самовывоз из порта Бланеса",
      pickupText:
        "Бесплатно. Мы напишем вам, чтобы согласовать время; если у вас забронирована морская прогулка, отдадим заказ в тот же день в порту.",
      pickupLauraTitle: 'Samovyvoz v Laura Cabanas (Lloret de Mar)',
      pickupLauraText:
        'Besplatno. Zaberite zakaz v magazine Laura Cabanas v Carrer del Carme 5, Lloret de Mar. Chasy raboty i adres podtverdim pri oformlenii zakaza.',
      shippingTitle: "Доставка на дом",
      shippingText: "Доставка по материковой Испании за 4,95 EUR. Получение в течение 3-7 рабочих дней.",
    },
    designer: {
      title: "О Лауре Кабанас",
      text:
        "Лаура Кабанас - фэшн-дизайнер из Льорет-де-Мар. Эта капсула родилась из лета, проведённого на Коста-Брава: её рисунок и наши лодки в вещах, созданных, чтобы носить Средиземное море с собой.",
      cta: "Посетить lauracabanas.com",
    },
    success: {
      title: "Заказ подтверждён",
      text: "Спасибо за покупку. Мы отправили вам квитанцию об оплате по электронной почте и напишем, чтобы согласовать доставку.",
      pending: "Подтверждаем вашу оплату...",
      cta: "Продолжить покупки",
      orderLabel: "Заказ",
      total: "Итого оплачено",
      discount: "Скидка за набор",
    },
    cancelled: {
      title: "Оплата отменена",
      text: "Списание не произведено. Ваша корзина сохранена на случай, если вы захотите завершить заказ.",
    },
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Как работает самовывоз из порта Бланеса?",
        a: "При оплате выберите вариант самовывоза (бесплатно). Мы напишем вам, чтобы согласовать время; если у вас есть бронь лодки, отдадим заказ в день вашей прогулки в том же порту.",
      },
      {
        q: "Доставляете ли вы за пределы Испании?",
        a: "Пока мы доставляем только по материковой Испании (4,95 EUR, доставка за 3-7 рабочих дней). Если вы отдыхаете в наших краях, самовывоз из порта Бланеса бесплатный.",
      },
      {
        q: "Какой у футболки крой?",
        a: "Это унисекс-крой оверсайз. Если хотите посадку плотнее, рекомендуем взять на размер меньше привычного.",
      },
      {
        q: "Кто стоит за дизайном?",
        a: "Коллекция Costa Brava Culture создана вместе с Лаурой Кабанас, фэшн-дизайнером из Льорет-де-Мар, в коллаборации с Costa Brava Rent a Boat (Бланес).",
      },
    ],
  },
  popularBoatsSection: {
    badges: {
      captain: 'С капитаном',
      licensed: 'С лицензией',
      noLicense: 'Без лицензии',
    },
    pages: {
      barcelona: {
        title: 'Лодки для поездки из Барселоны',
        description: 'В 1 часе на машине или поезде R1 порт Бланеса — ближайшее место для аренды лодки на Коста-Браве: лодки с Licencia de Navegación или частная экскурсия с капитаном.',
      },
      lloret: {
        title: 'Популярные лодки для маршрута в Льорет-де-Мар',
        description: 'Лодки, которые чаще всего берут для маршрута в Льорет: с Licencia de Navegación вы доходите до пляжа Льорета и дальше, а с капитаном права не нужны. До 7 человек в зависимости от лодки.',
      },
      blanes: {
        title: 'Популярные лодки в порту Бланес',
        description: 'Весь флот выходит из одного порта Бланеса: лодки на 6-7 человек с Licencia de Navegación и частная экскурсия с капитаном. Это самые бронируемые.',
      },
      malgrat: {
        title: 'Популярные лодки для аренды из порта Бланес',
        description: "В 10 минутах от Мальграт-де-Мар. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      santaSusanna: {
        title: 'Популярные лодки для аренды из порта Бланес',
        description: "В 15 минутах от Санта-Сусанны. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      calella: {
        title: 'Популярные лодки для аренды из порта Бланес',
        description: "В 20 минутах от Калельи. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      pineda: {
        title: 'Популярные лодки для аренды в порту Бланеса',
        description: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      palafolls: {
        title: 'Популярные лодки для аренды в порту Бланеса',
        description: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      tordera: {
        title: 'Популярные лодки для аренды в порту Бланеса',
        description: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Эти лодки доставят вас в Льорет и Тосса-де-Мар.",
      },
      tossa: {
        title: 'Лодки для маршрута в Тоссу-де-Мар',
        description: 'Эти лодки доходят до Тосса-де-Мар: с Licencia de Navegación, которую получают за 1-дневный курс без экзамена, или наша частная экскурсия с капитаном, для которой права не нужны.',
      },
    },
  },
  locationTemplate: {
    destCostaBrava: 'Коста-Брава',
    destLloret: 'Льорет-де-Мар - 25 мин',
    destTossa: 'Тосса-де-Мар - 45 мин',
    destBlanesCoves: 'Бухты Бланеса',
    whyRentImgAlt: 'Друзья наслаждаются днем на лодке с снорклингом на Коста-Браве',
    coastBreakImgAlt: 'Лодка на якоре в бухте с кристально чистой водой на Коста-Браве',
  },
  locationPages: {
    blanes: {
      faqItems: [
        {
          question: 'Нужна ли лицензия для аренды лодки в Бланесе?',
          answer: "Да. С 1 октября 2026 года (RD 1188/2025) для управления любой арендованной моторной лодкой нужны права. Достаточно Licencia de Navegación, так называемого titulín: получают за 1 день без экзамена. Если прав нет, бронируйте частную экскурсию с капитаном: он управляет, вы отдыхаете.",
        },
        {
          question: 'Сколько стоит арендовать лодку в порту Бланеса?',
          answer: 'Лодки с Licencia de Navegación сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} € в низкий сезон (апрель-июнь, сентябрь-октябрь), частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). НДС, стоянка, уборка и страховка включены; топливо оплачивается отдельно.',
        },
        {
          question: 'Куда можно отправиться на лодке из Бланеса?',
          answer: 'Из порта Бланеса вы можете посетить Кала-Брава (15 мин), Кала-Сан-Франсеск (20 мин), Льорет-де-Мар (30 мин) и Тосса-де-Мар (45 мин). Лодки с лицензией имеют больший запас хода для более удалённых направлений.',
        },
        {
          question: 'Есть ли парковка рядом с портом Бланеса?',
          answer: 'Да. Рядом с портом Бланеса есть бесплатная парковка. В портовой зоне также есть рестораны, магазины морского снаряжения и заправка.',
        },
        {
          question: 'Какое лучшее время для аренды лодки в Бланесе?',
          answer: 'Сезон длится с апреля по октябрь. Июнь и сентябрь предлагают лучшие цены и меньше людей. Август, высокий сезон с лучшими морскими условиями, но более высокими ценами.',
        },
        {
          question: 'Можно ли арендовать лодку в Бланесе в тот же день?',
          answer: 'Да, мы принимаем бронирования в последний момент при наличии мест. Свяжитесь через WhatsApp по номеру +34 611 500 372, чтобы проверить доступность в тот же день.',
        },
        {
          question: 'Безопасно ли выходить в море из Бланеса, если это мой первый раз?',
          answer: 'Да. На частной экскурсии с капитаном на борту находится профессионал. Если управляете вы, то с Licencia de Navegación, и перед выходом мы объясним устройство лодки, постановку на якорь и оборудование безопасности. На каждой лодке есть спасательные жилеты и аварийное снаряжение.',
        },
        {
          question: 'Как добраться до порта Бланес?',
          answer: 'Порт Бланес находится в 60 км от Барселоны (1 час на машине по A-2/C-32/AP-7, съезд 9 в направлении Бланес), 35 км от Жироны (40 мин по AP-7 съезд 9) и 100 км от французской границы. На поезде линия R1 Rodalies от Барселона-Сантс (1 час 30 мин до станции Бланес, затем 10 мин на автобусе L2 или такси до порта). Ближайший аэропорт: Жирона-Коста-Брава (35 км, 30 мин).',
        },
        {
          question: 'Есть ли магазины или рестораны в порту Бланес?',
          answer: 'Да. В портовой зоне Бланеса несколько ресторанов с террасой у моря (специализация, блюда из риса и свежая рыба), небольшой супермаркет, морской магазин, заправка, общественные туалеты и душ. Пляж центра Бланеса находится прямо рядом с портом. После прогулки на лодке можно поесть в порту или подняться в старый город Бланес (10 мин пешком).',
        },
      ],
      hero: {
        title: 'Аренда лодок в Бланесе',
        subtitle: "Аренда лодок прямо в порту Бланеса. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном: лодки на 6-7 человек и частная экскурсия до 6. Бесплатная парковка в 100 м от причала. Отсюда вы идёте к Са-Паломере (5 мин), Кала-Сант-Франсеск (8 мин), Кала-Треумаль (15 мин), Льорет-де-Мар (15-25 мин) и Тосса-де-Мар (30-45 мин).",
        badgePort: 'Порт Бланес',
        badgeCapacity: 'До 7 человек',
        badgeDuration: 'От 2 до 8 часов',
        imageAlt: 'Бухта с бирюзовой водой рядом с портом Бланес, откуда отправляется наш флот',
      },
      sections: {
        whyBlanesTitle: 'Почему стоит выбрать Бланес для аренды лодки?',
        strategicLocation: 'Стратегическое расположение',
        strategicLocationDesc: 'Бланес, южные ворота Коста-Бравы с прямым доступом к самым живописным бухтам. Из порта Бланес можно отправиться на север к Льорет-де-Мар или на юг, исследуя побережье до Мальграт-де-Мар.',
        safePorts: 'Безопасный и оборудованный порт',
        safePortsDesc: 'Порт Бланес предлагает все удобства: парковку, рестораны, морские магазины, заправку и сервисы. Идеальная отправная точка для вашего морского приключения.',
        accessibleCoves: 'Доступные бухты',
        accessibleCovesDesc: 'Из Бланес легко добраться до Кала-Брава, Кала-Сант-Франсеск, пляжей Льорет и множества нетронутых бухт. Короткие расстояния, больше времени для отдыха.',
        allLevels: 'Для любого уровня подготовки',
        allLevelsDesc: 'Независимо от вашего опыта, Бланес предлагает спокойные воды для новичков и захватывающие маршруты для опытных мореплавателей.',
        destinationsTitle: 'Основные направления из Бланес',
        calaBrava: 'Кала-Брава',
        calaBravaTime: '15 минут на лодке',
        calaBravaDesc: 'Нетронутая бухта с кристально чистой водой. Идеальна для снорклинга и отдыха.',
        lloretDeMar: 'Льорет-де-Мар',
        lloretTime: '25 минут на лодке',
        lloretDesc: 'Оживлённые пляжи с пляжными барами и водными видами спорта.',
        calaSantFrancesc: 'Кала-Сант-Франсеск',
        calaSantFrancescTime: '10 минут на лодке',
        calaSantFrancescDesc: 'Защищённая бухта, идеальная для семей с маленькими детьми.',
        servicesTitle: 'Услуги в порту Бланес',
        portAmenities: 'Удобства порта',
        freeParking: 'Бесплатная парковка',
        fuelStation: 'Морская заправочная станция',
        restaurants: 'Рестораны и кафе',
        nauticalShops: 'Морские магазины',
        howToGet: 'Как добраться',
        fromBarcelona: 'Из Барселоны: AP-7 в направлении Жироны, съезд на Бланес (60 мин)',
        fromGirona: 'Из Жироны: N-II в направлении Бланес (45 мин)',
        fromFrance: 'Из Франции: AP-7 в направлении Барселоны, съезд на Бланес',
        publicTransport: 'Общественный транспорт: поезд RENFE линия R1 до Бланес',
        ctaTitle: 'Готовы отправиться в путь из Бланес?',
        ctaDescription: 'Забронируйте лодку и откройте для себя самые красивые бухты Коста-Бравы',
        ctaButton: 'Забронировать из Бланес',
        mapTitle: 'Расположение, Порт Бланес',
        fleetTitle: 'Наш флот в порту Бланес',
        fleetIntro: 'Наш флот стоит в порту Бланеса и готов к выходу с апреля по октябрь. С 1 октября 2026 года аренда только с правами: 3 лодки с правами (Mingolla Brava 19, Trimarchi 57S и Pacific Craft 625, на 6-7 человек), которыми вы управляете с Licencia de Navegación, и частная экскурсия с капитаном для тех, кто не хочет стоять за штурвалом. Все лодки ежедневно проверяются и застрахованы по гражданской ответственности.',
        fleetNoLicense: 'Без лицензии',
        fleetLicense: 'С лицензией',
        fleetFrom: 'От',
        fleetViewDetails: 'Подробнее',
        guideTitle: 'Полное руководство: аренда лодки в Бланес',
        guideRequirementsTitle: 'Требования для аренды лодки',
        guideRequirementsText: "С 1 октября 2026 года (RD 1188/2025) для управления арендованной моторной лодкой нужны права на судовождение. Достаточно Licencia de Navegación (titulín: получают за 1 день без экзамена); также действуют PNB, PER или европейские аналоги. Кроме того, вам должно быть больше 18 лет и нужно предъявить удостоверение личности или паспорт. Перед выходом мы объясним устройство лодки, постановку на якорь и оборудование безопасности. Если прав нет, для частной экскурсии с капитаном они не нужны.",
        guideSeasonTitle: 'Сезон и расписание',
        guideSeasonText: 'Навигационный сезон в Бланес длится с апреля по октябрь. Мы предлагаем три временных слота: утро (9:00-13:00), день (14:00-18:00) и полный день (9:00-18:00). Июнь и сентябрь идеальны: приятные температуры, спокойное море и меньше людей.',
        guideIncludedTitle: 'Что включено',
        guideIncludedText: 'В аренду входят НДС, стоянка, уборка, страховка гражданской ответственности, сертифицированное оборудование безопасности (спасательные жилеты, огнетушитель, фальшфейеры) и трап для купания. Топливо не включено ни на одной лодке: оно оплачивается отдельно по фактическому расходу.',
        guideBookingTitle: 'Как забронировать',
        guideBookingText: 'Вы можете забронировать через наш сайт (подтверждаем по WhatsApp в течение 2 часов), через WhatsApp по номеру +34 611 500 372 на испанском, английском и каталанском, или непосредственно в порту Бланес при наличии мест.',
        pricingTitle: 'Цены на аренду лодок в Бланес 2026',
        pricingIntro: 'Наши тарифы варьируются в зависимости от сезона и продолжительности аренды. Все цены включают НДС, швартовку и уборку.',
        pricingSeasons: 'Низкий сезон: апрель-июнь и сентябрь-октябрь. Средний сезон: июль. Высокий сезон: август. По выходным применяется надбавка 15%.',
        pricingBoatCol: 'Лодка',
        pricingCapacityCol: 'Вместимость',
        pricingLowCol: 'Низкий сезон (2ч)',
        pricingHighCol: 'Высокий сезон (2ч)',
        pricingFuelNote: '* Топливо не включено ни на одной лодке и оплачивается отдельно.',
        pricingFullDetails: 'Посмотреть все тарифы и продолжительность',
        experiencesTitle: 'Популярные впечатления из Бланес',
        expSnorkelTitle: 'Снорклинг в Кала Брава',
        expSnorkelDesc: 'Плывите 15 минут до Кала Брава и исследуйте морское дно. Кристально чистая вода с видимостью до 15 метров. Аренда снаряжения для снорклинга за 7,50 €.',
        expSunsetTitle: 'Прогулка на закате',
        expSunsetDesc: 'Забронируйте последний вечерний слот и наслаждайтесь закатом с лодки. Золотой свет на скалах Коста-Бравы, незабываемое зрелище.',
        expTossaTitle: 'Экскурсия в Тосса-де-Мар',
        expTossaDesc: 'С titulín или с капитаном пройдите 30-45 минут на север до Вила-Вельи в Тосса-де-Мар мимо скрытых бухт и эффектных скал. Встаньте на якорь у средневековых стен и искупайтесь в бирюзовой воде.',
        expFishingTitle: 'Спортивная рыбалка',
        expFishingDesc: 'Воды напротив Бланес богаты дорадой, сибасом и морским карасём. Выходите рано, становитесь на якорь над скалистым дном между Бланес и Льорет и наслаждайтесь рыбалкой.',
        nearbyTownsTitle: 'Близлежащие города к порту Бланеса',
        nearbyTownsIntro: 'Туристы, остановившиеся на побережье Маресме, могут легко добраться до порта Бланеса:',
        nearbyTownsMalgratTime: '10 мин',
        nearbyTownsSantaSusannaTime: '15 мин',
        nearbyTownsCalellaTime: '20 мин на машине',
        nearbyTownsConjunction: 'и',
        nearbyTownsTransport: 'Также доступно на поезде RENFE линия R1.',
        crossLinksTitle: 'Наши услуги из Бланеса',
        crossLinkCostaBrava: 'Исследуйте всё побережье Коста-Брава на лодке',
        crossLinkLicenseFree: 'Без прав: что меняется с 1 октября',
        crossLinkLicensed: 'Лодки с лицензией в Бланесе',
        crossLinkPricing: 'Цены и тарифы по сезонам',
        crossLinkLloret: 'Морская прогулка в Льорет-де-Мар',
        crossLinkTossa: 'Плавание в Тосса-де-Мар',
        mapIframeTitle: 'Карта местоположения - Порт Бланеса',
      },
      schema: {
        name: 'Аренда лодок в Бланесе, Коста-Брава',
        description: 'Аренда лодок в Бланесе с Licencia de Navegación или с капитаном. Порт Бланеса, Коста-Брава. Лодки до 7 человек.',
      },
    },
    lloret: {
      faqItems: [
        {
          question: 'Нужна ли лицензия или опыт, чтобы добраться до Льорета на лодке?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. С titulín вы сами дойдёте до пляжа Льорета примерно за 15-25 минут; на частной экскурсии с капитаном не нужны ни права, ни опыт.",
        },
        {
          question: 'Как далеко можно дойти на лодке из Бланеса в сторону Льорета?',
          answer: 'С Licencia de Navegación вам доступно всё побережье Льорета: 7 бухт между Бланесом и пляжем Феналс, центральный пляж Льорета, Кала-Баньс и Кала-Каньельес, а дальше можно идти до Тосса-де-Мар. До 30 сентября 2026 года лодки без прав должны были оставаться у Феналса; такого варианта больше нет.',
        },
        {
          question: 'Сколько стоит аренда лодки для поездки в Льорет?',
          answer: 'Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} € (низкий сезон), частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.',
        },
        {
          question: 'Можно ли дойти до Тосса-де-Мар через Льорет?',
          answer: 'Да. Тосса находится примерно в 4-5 милях к северу от Феналса. Из Бланеса вы дойдёте за 30-45 минут на лодке с Licencia de Navegación (LN) или, без прав, на частной экскурсии с капитаном.',
        },
        {
          question: 'Что будет, если море штормит?',
          answer: 'Если прогноз показывает >20 узлов устойчивого ветра или предупреждение о волнах >1,5 м, мы не выходим, а вы выбираете: новая дата бесплатно, ваучер на 12 месяцев или возврат деньгами. Участок Бланес–Феналс защищён от Трамонтаны самим побережьем, поэтому это один из самых безопасных для новичков даже при северном ветре.',
        },
        {
          question: 'Как добраться из Льорет-де-Мар в порт Бланеса?',
          answer: 'На машине 10 минут по дороге GI-682 (бесплатная парковка в 100 м от порта). На автобусе линия Льорет-Бланес занимает около 20 минут. Такси стоит около 15-18 евро. В самом Льорете нет базы аренды: все выходы в море начинаются из порта Бланеса.',
        },
        {
          question: 'Какие бухты я увижу на маршруте к Льорету?',
          answer: 'Выйдя из порта Бланеса, вы пройдёте Кала-Сант-Франсеск, Са-Форканеру, пляж Санта-Кристина, Кала-Треумаль и Кала-Са-Боаделья, прежде чем дойти до пляжа Феналс. Это самые фотографируемые бухты южной Коста-Бравы, а за Феналсом маршрут продолжается до центрального пляжа Льорета.',
        },
      ],
      hero: {
        title: 'Аренда лодок в Льорет-де-Мар: маршрут из Бланеса с правами или капитаном',
        subtitle: "От порта Бланеса до пляжа Льорета, с семью нетронутыми бухтами Коста-Бравы по пути. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
        badgeFrom: 'Из порта Бланес',
        badgeTime: '15-25 мин плавания',
        badgeCapacity: 'До 7 человек на лодку',
      },
      sections: {
        whyLloretTitle: 'Почему стоит посетить Льорет-де-Мар на лодке?',
        uniquePerspective: 'Уникальный ракурс',
        uniquePerspectiveDesc: 'Вид на Льорет-де-Мар с моря открывает совершенно иную перспективу. Полюбуйтесь знаменитыми утёсами, скрытыми бухтами и легендарной скульптурой «Женщина-мореплавательница» прямо с воды.',
        spectacularBeaches: 'Великолепные пляжи',
        spectacularBeachesDesc: 'В Льорет находятся одни из лучших пляжей Коста-Бравы: Плайя-де-Льорет, Кала-Боаделья, Санта-Кристина и Кала-Тремаль. Каждый, со своим особым очарованием.',
        vibrantAtmosphere: 'Яркая атмосфера',
        vibrantAtmosphereDesc: 'Льорет-де-Мар славится оживлённой атмосферой, пляжными барами, ресторанами с видом на море и широким выбором развлечений. Подходит для самых разных путешественников.',
        easyAccess: 'Удобный доступ на лодке',
        easyAccessDesc: 'Всего 25 минут на лодке от Бланес до Льорет. Можно встать на якорь у главных пляжей или исследовать более уединённые бухты по пути.',
        beachesTitle: 'Основные пляжи и бухты Льорет-де-Мар',
        playaLloret: 'Плайя-де-Льорет',
        playaLloretSub: 'Главный пляж, 1,5 км',
        playaLloretDesc: 'Главный пляж Льорет со всеми услугами, ресторанами и оживлённой атмосферой.',
        calaBoadella: 'Кала-Боаделья',
        calaBoadellaSub: 'Нудистский пляж',
        calaBoadellaDesc: 'Тихая нудистская бухта к югу от Льорет, идеальная для тех, кто ищет уединение.',
        santaCristina: 'Санта-Кристина',
        santaCristinaSub: 'Семейный пляж',
        santaCristinaDesc: 'Прекрасный семейный пляж с часовнями и отличными видами. Менее многолюдный, чем главный.',
        whatToDoTitle: 'Чем заняться в Льорет-де-Мар',
        entertainment: 'Развлечения и досуг',
        nightlife: 'Клубы и ночная жизнь',
        restaurantsSea: 'Рестораны на берегу моря',
        waterSports: 'Водные виды спорта',
        santaClotildeMirador: 'Смотровая площадка Санта-Клотильде',
        pointsOfInterest: 'Достопримечательности',
        mujerMarinera: 'Скульптура «Женщина-мореплавательница»',
        castilloSantJoan: 'Замок Сант-Жоан',
        jardinesSantaClotilde: 'Сады Санта-Клотильде',
        sportsMarina: 'Спортивный порт',
        navigationTipsTitle: 'Советы по навигации до Льорет',
        recommendedRoute: 'Рекомендованный маршрут',
        recommendedRouteDesc: 'Из порта Бланес направляйтесь на север вдоль побережья. Вы пройдёте мимо Кала-Сант-Франсеск и С\'Абанель, прежде чем достигнете Льорет. Всегда держите берег в поле зрения.',
        bestTimes: 'Лучшее время',
        bestTimesDesc: 'Утром (9:00-12:00), чтобы избежать толп. Во второй половине дня (16:00-19:00), чтобы насладиться более оживлённой атмосферой. Избегайте выходных в высокий сезон, если ищете спокойствие.',
        whereToAnchor: 'Где встать на якорь',
        whereToAnchorDesc: 'Плайя-де-Льорет: обозначенная зона для прогулочных судов (со знаками). Кала-Боаделья: свободная стоянка, но с уважением к купающимся. Санта-Кристина: якорная стоянка в южной части пляжа.',
        safety: 'Безопасность',
        safetyDesc: 'В районе Льорет может быть более интенсивное морское движение. Соблюдайте безопасную дистанцию от других судов. Уважайте зоны купания и сигнальные буи.',
        ctaTitle: 'Готовы к экскурсии в Льорет-де-Мар?',
        ctaDescription: 'Забронируйте лодку из порта Бланес и откройте для себя лучшие пляжи Льорет-де-Мар с полной свободой и комфортом.',
        ctaButton: 'Забронировать экскурсию в Льорет',
        crossLinkingText: 'Мы также предлагаем услуги для туристов, проживающих в <a href="{malgratPath}" class="text-primary hover:underline font-medium">Мальграт-де-Мар</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Санта-Сусанна</a> и <a href="{calellaPath}" class="text-primary hover:underline font-medium">Калелья</a>. Из этих городков побережья Маресме до порта Бланес можно добраться на машине за 10-20 минут.',
        relatedTitle: 'Связанные услуги и направления',
        relatedLicenseFree: 'Без прав: что меняется с 1 октября',
        relatedPricing: 'Посмотреть цены по сезонам',
        relatedTossa: 'Продолжите маршрут до Тосса-де-Мар',
        relatedCostaBrava: 'Аренда лодок на побережье Коста-Брава',
      },
    },
    tossa: {
      faqItems: [
        {
          question: 'Можно ли дойти до Тосса-де-Мар на лодке из Бланеса?',
          answer: 'Да. С Licencia de Navegación (LN), то есть titulín за 1 день без экзамена, вы сами доведёте одну из наших лодок до Тоссы за 30-45 минут. Если прав нет, бронируйте частную экскурсию с капитаном. С 1 октября 2026 года лодки без прав больше не сдаются.',
        },
        {
          question: 'Сколько времени занимает путь на лодке из Бланеса до Тоссы?',
          answer: 'От 30 до 45 минут из порта Бланеса. 7 миль живописного побережья со скалами и девственными бухтами.',
        },
        {
          question: 'Сколько стоит частная экскурсия с капитаном в Тоссу?',
          answer: 'Pacific Craft 625 с профессиональным шкипером, максимум 4 ч, до 6 человек (плюс шкипер). От {excursionBaja4h} € за 4 часа в низкий сезон (апрель-июнь, сентябрь-закрытие). Включены НДС, шкипер, причал, уборка и страховка. Топливо оплачивается отдельно.',
        },
        {
          question: 'Сколько стоит аренда до Тоссы с Licencia de Navegación (LN)?',
          answer: 'Фиксированные пакеты 2 ч / 4 ч / 8 ч, без шкипера. От {licBaja2h} € (2 ч низкий сезон) на лодках с лицензией. 3 сезонных тарифа. Залог 500 €. НДС, причал, уборка и страховка включены; топливо оплачивается отдельно.',
        },
        {
          question: 'Могу ли я высадиться в городе Тосса с лодки?',
          answer: 'В Тоссе нет общественного туристического причала. Можно бросить якорь в близлежащих бухтах, таких как Кала-Льевадо, Мар-ден-Роч или Кала-Пола.',
        },
        {
          question: 'Стоит ли ехать в Тоссу на лодке, если у меня нет лицензии?',
          answer: 'Да, через частную экскурсию с капитаном (Pacific Craft 625, 4 ч, от {excursionBaja4h} €). Единственный вариант без необходимости лицензии.',
        },
      ],
      hero: {
        title: 'Морские прогулки в Тосса-де-Мар',
        subtitle: 'Откройте для себя красивейший средневековый город Коста-Бравы с отплытием из порта Бланес. 30-45 мин морского пути до знаменитой Вила Велья в Тосса-де-Мар.',
        badgeFrom: 'Из порта Бланес',
        badgeTime: '30-45 мин плавания',
        badgeCapacity: '4-7 человек',
      },
      sections: {
        whyTossaTitle: 'Почему стоит посетить Тосса-де-Мар на лодке?',
        jewelCostaBrava: 'Жемчужина Коста-Бравы',
        jewelCostaBravaDesc: 'Тосса-де-Мар считается одним из самых красивых городков Испании. Знаменитая Вила-Велья (старый город) с укреплениями XII века уникальна для всей Коста-Бравы и открывает потрясающий вид с моря.',
        historicHeritage: 'Историческое наследие',
        historicHeritageDesc: 'Средневековые стены, окружающие Вила-Велья, являются Национальным историко-художественным памятником. С моря открывается лучший вид на эту крепость XIII века, защищавшую побережье от пиратов и захватчиков.',
        paradisiacalCoves: 'Райские бухты',
        paradisiacalCovesDesc: 'В Тосса находятся одни из самых нетронутых и кристально чистых бухт Коста-Бравы: Кала-Пола, Кала-Бона, Кала-д\'эс-Кодолар. Многие доступны только с моря, идеально для уединённого отдыха на якоре.',
        panoramicNavigation: 'Панорамное плавание',
        panoramicNavigationDesc: '30-45 мин плавания вдоль побережья позволит увидеть утёсы, потайные бухты и силуэт Тоссы, растущий на горизонте, пока не откроется во всём своём величии. Незабываемые впечатления.',
        attractionsTitle: 'Главные достопримечательности Тосса-де-Мар',
        vilaVella: 'Вила-Велья',
        vilaVellaSub: 'XII век, Национальное наследие',
        vilaVellaDesc: 'Средневековый укреплённый город с крепостными стенами, башнями и мощёными улочками. Потрясающий вид с моря.',
        playaGrande: 'Плайя-Гранде',
        playaGrandeSub: 'Главный пляж',
        playaGrandeDesc: 'Просторный пляж с золотистым песком, защищённый средневековыми стенами. Идеален для якорной стоянки поблизости.',
        virginCoves: 'Нетронутые бухты',
        virginCovesSub: 'Доступны только с моря',
        virginCovesDesc: 'Кала-Пола, Кала-Бона, Эс-Кодолар. Кристально чистая вода и абсолютная тишина.',
        whatToDoTitle: 'Чем заняться в Тосса-де-Мар',
        cultureHistory: 'Культура и история',
        exploreVilaVella: 'Исследовать средневековую Вила-Велья',
        climbWalls: 'Подняться на крепостные стены и башни',
        municipalMuseum: 'Муниципальный музей',
        tossaLighthouse: 'Маяк Тоссы',
        natureRelax: 'Природа и отдых',
        diveCrystalWaters: 'Дайвинг в кристально чистых водах',
        anchorSecretCoves: 'Якорная стоянка в потайных бухтах',
        coastalPaths: 'Прибрежные тропы',
        sunsetFromSea: 'Закаты с моря',
        navigationTipsTitle: 'Советы по навигации до Тоссы',
        recommendedRoute: 'Рекомендованный маршрут',
        recommendedRouteDesc: 'Из порта Бланес направляйтесь на север мимо Льорет-де-Мар. Продолжайте вдоль побережья, пока не увидите средневековые башни Тоссы. Силуэт Вила-Велья безошибочно узнаваем издалека.',
        bestSeason: 'Лучший сезон',
        bestSeasonDesc: 'С мая по октябрь. Июнь и сентябрь, лучший баланс: хорошая погода, спокойное море и меньше туристов. Избегайте августа, если ищете уединение.',
        anchoringZones: 'Зоны стоянки',
        anchoringZonesDesc: 'Плайя-Гранде: обозначенная зона для прогулочных судов. Кала-Пола: свободная стоянка в кристально чистых водах. Эс-Кодолар: нетронутая бухта, идеальная для отдыха на целый день. Соблюдайте дистанцию от обозначенных зон купания.',
        safeNavigation: 'Безопасное плавание',
        safeNavigationDesc: 'Плавание до Тоссы требует подготовки. Проверяйте погоду, берите достаточно топлива и воды. Соблюдайте скоростные ограничения в прибрежных зонах и всегда держите берег в поле зрения.',
        ctaTitle: 'Готовы открыть для себя Тосса-де-Мар?',
        ctaDescription: 'Забронируйте лодку из порта Бланес и испытайте уникальные ощущения, прибыть морским путём в самый красивый средневековый городок Коста-Бравы.',
        ctaButton: 'Забронировать экскурсию в Тоссу',
        warningTitle: 'Два способа добраться из Бланеса до Тоссы',
        warningBody: 'С 1 октября 2026 года лодки без прав больше не сдаются. Чтобы добраться из Бланеса до Тоссы, есть два варианта: (1) самостоятельная аренда с Licencia de Navegación (пакеты 2 ч / 4 ч / 8 ч от {licBaja2h} € на Mingolla Brava 19, Trimarchi 57S или Pacific Craft 625, НДС, стоянка, уборка и страховка включены; топливо и залог 500 € отдельно) или (2) <a href="/es/barco/excursion-privada" class="underline font-medium text-foreground hover:text-primary">Частная экскурсия с капитаном</a> (Pacific Craft 625 + капитан, максимум 4 ч, до 6 чел., от {excursionBaja4h} € за 4 часа с НДС, капитаном, стоянкой, уборкой и страховкой; топливо отдельно). Если прав ещё нет, Licencia de Navegación получают за 1-дневный курс без экзамена.',
        crossLinkingText: 'Мы также предлагаем услуги для туристов, остановившихся в <a href="{malgratPath}" class="text-primary hover:underline font-medium">Мальграт-де-Мар</a>, <a href="{santaSusannaPath}" class="text-primary hover:underline font-medium">Санта-Сусанна</a> и <a href="{calellaPath}" class="text-primary hover:underline font-medium">Калелья</a>. Из этих городков побережья Маресме до порта Бланес можно добраться на машине за 10-20 минут.',
        relatedTitle: 'Связанные услуги и направления',
        relatedCostaBrava: 'Другие направления на Коста-Брава',
        relatedLicensed: 'Лодки с лицензией для поездки в Тосса',
        relatedPricing: 'Посмотреть цены и сезоны',
        relatedLloret: 'Промежуточный маршрут: Льорет-де-Мар на лодке',
        relatedBlanes: 'Порт отправления: Бланес',
      },
    },
    malgrat: {
      hero: {
        title: 'Аренда лодок рядом с Малграт-де-Мар',
        subtitle: 'Отдыхаете в Малграт-де-Мар? Порт Бланес всего в 10 минутах на машине. Арендуйте лодку и откройте для себя самые красивые бухты Коста-Бравы.',
        badgeDistance: '8 км от Бланеса',
        badgeTime: '10 мин на машине',
        badgeBeach: 'Семейный пляж',
        imageAlt: 'Бухта Коста-Брава со скалами и соснами, в 25 минутах на лодке от порта Бланес',
      },
      sections: {
        whyRentTitle: 'Почему арендовать лодку из Бланеса?',
        closestPort: 'Ближайший Порт',
        closestPortDesc: 'Бланес — ближайший порт к Мальграт-де-Мар, всего 10 минут по N-II. Лодки с правами и экскурсия с капитаном, готовые к выходу со всеми удобствами.',
        varietyBoats: 'С правами или с капитаном',
        varietyBoatsDesc: "Лодки на 6-7 человек, которыми вы управляете с Licencia de Navegación (получают за 1 день, без экзамена), или частная экскурсия с капитаном до 6 человек.",
        fuelIncluded: 'Понятные цены',
        fuelIncludedDesc: 'Пакеты на 2, 4 или 8 часов с НДС, стоянкой, уборкой и страховкой. Топливо оплачивается отдельно по фактическому расходу.',
        noExperience: 'Нет прав? Выходите с капитаном',
        noExperienceDesc: 'Если вы никогда не выходили в море, выбирайте частную экскурсию с капитаном: вы наслаждаетесь бухтами, он управляет. А чтобы встать за штурвал, titulín получают за 1 день без экзамена.',
        townAttractionsTitle: 'Что Посмотреть в Малграт-де-Мар',
        attraction1: 'Пляж Малграт',
        attraction1Desc: 'Большой песчаный пляж с золотистым песком и всеми удобствами. Идеально для семей.',
        attraction2: 'Парк Франсеск Масиа',
        attraction2Desc: 'Большой городской парк с садами и детскими площадками. Идеальное место для прогулок.',
        attraction3: 'Морская Набережная',
        attraction3Desc: 'Набережная вдоль моря с ресторанами и видами на Средиземное море.',
        howToGetTitle: 'Как Добраться до Порта Бланес',
        byCar: 'На Машине',
        byCarDesc: 'Из Малграт по N-II в направлении Бланеса. 8 км, примерно 10 минут.',
        byTaxi: 'На Такси',
        byTaxiDesc: 'Такси из Малграт до порта Бланес: около 12-15 €, 10 минут.',
        byPublicTransport: 'Общественным Транспортом',
        byPublicTransportDesc: 'Поезд RENFE линия R1 из Малграт в Бланес (5 мин., каждые 30 мин.). От станции 15 мин. пешком.',
        parkingAtBlanes: 'Парковка в Бланесе',
        parkingAtBlanesDesc: 'Бесплатная парковка рядом с портом Бланес. Летом приезжайте пораньше.',
        boatDestinationsTitle: 'Куда Поплыть из Бланеса',
        boatDestinationsDesc: 'Отправьтесь в Льорет-де-Мар (25 мин.) и Тосса-де-Мар (30-45 мин), открывая бухты Кала-Сант-Франсеск и Кала-Брава.',
        ctaTitle: 'Из Малграт? Ваша Лодка Ждёт в Бланесе',
        ctaDescription: 'Всего 10 минут на машине. Забронируйте и откройте для себя Коста-Браву.',
        ctaButton: 'Забронировать лодку из Бланеса',
      },
      faqItems: [
        {
          question: 'На каком расстоянии находится Малграт-де-Мар от порта Бланеса?',
          answer: 'Малграт-де-Мар находится всего в 8 км от порта Бланеса, примерно 10 минут на машине по трассе N-II. Также можно доехать на поезде RENFE линии R1 всего за 5 минут.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Нужна ли лицензия на судовождение?',
          answer: "Да. С 1 октября 2026 года (RD 1188/2025) для управления любой арендованной моторной лодкой нужны права. Достаточно Licencia de Navegación, так называемого titulín: получают за 1 день без экзамена. Если прав нет, бронируйте частную экскурсию с капитаном: он управляет, вы отдыхаете.",
        },
        {
          question: 'Есть ли парковка в порту Бланеса?',
          answer: 'Да, рядом с портом Бланеса есть бесплатная парковка. В высокий сезон рекомендуем приезжать рано, чтобы гарантировать место, или рассмотрите вариант с поездом/такси.',
        },
        {
          question: 'Могу ли я арендовать лодку непосредственно из Малграт-де-Мар?',
          answer: 'Нет. В Малграт-де-Мар нет яхтенной гавани или пункта проката моторных лодок. Ближайшая морская гавань к Малграту, порт Бланеса (8 км, 10 мин на машине или 5 мин на поезде R1). Все наши лодки отправляются и возвращаются в порт Бланеса.',
        },
        {
          question: 'Каких бухт можно достичь на лодке из Бланеса, если я остановился в Малграте?',
          answer: 'Из Бланеса примерно за 25 минут вдоль берега вы пройдёте 7 бухт: Са-Форканера, Кала-Сант-Франсеск, Кала-де-с\'Агулья, Кала-Треумаль, пляж Санта-Кристина, Кала-Са-Боаделья и пляж Феналс (к югу от Льорета). На лодке с Licencia de Navegación (LN) или на частной экскурсии с капитаном можно продолжить до центра Льорета и Тосса-де-Мар (30-45 мин).',
        },
        {
          question: 'Есть ли трансфер из отелей Малграта в порт Бланеса?',
          answer: 'Мы не предоставляем прямой трансфер, но дорога очень короткая: 5 минут на поезде R1 (Малграт → Бланес) или 10 минут на машине/такси (стоимость примерно 12-15 €). Станция Бланеса находится в 10 минутах ходьбы от порта. Также есть местный автобус L23.',
        },
      ],
    },
    santaSusanna: {
      faqItems: [
        {
          question: 'На каком расстоянии находится Санта-Сусанна от порта Бланеса?',
          answer: 'Санта-Сусанна находится в 12 км от порта Бланеса, примерно 15 минут на машине по трассе N-II. Также можно доехать на поезде RENFE линии R1 всего за 10 минут.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса, если я в Санта-Сусанне?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Нужна ли лицензия на судовождение для аренды лодки?',
          answer: "Да. С 1 октября 2026 года (RD 1188/2025) для управления любой арендованной моторной лодкой нужны права. Достаточно Licencia de Navegación, так называемого titulín: получают за 1 день без экзамена. Если прав нет, бронируйте частную экскурсию с капитаном: он управляет, вы отдыхаете.",
        },
        {
          question: 'Легко ли добраться на общественном транспорте из Санта-Сусанны?',
          answer: 'Да, линия R1 RENFE соединяет Санта-Сусанну с Бланесом всего за 10 минут. Поезда отправляются каждые 30 минут в высокий сезон. Станция Бланеса находится в 10 минутах ходьбы от порта.',
        },
        {
          question: 'Есть ли прокат лодок непосредственно в Санта-Сусанне?',
          answer: 'Нет. В Санта-Сусанне есть широкий пляж, но нет яхтенной гавани или проката моторных лодок. Ближайший морской порт, порт Бланеса (12 км, 15 мин на машине или 10 мин на поезде R1). Это самый удобный пункт проката, если вы остановились в Санта-Сусанне.',
        },
        {
          question: 'Какая лучшая морская экскурсия, если я остановился в Санта-Сусанне?',
          answer: 'Из Бланеса рекомендуем: (a) частная экскурсия с капитаном на 4 ч до Тоссы и Кала-Бона (от {excursionBaja4h} €, идеально без прав и опыта); (b) лодка с Licencia de Navegación (LN) на 4 ч, чтобы постоять в 2-3 бухтах между Бланесом и Льоретом или дойти до Тоссы (от 255 € / 4 ч). Если ни у кого в группе нет прав, titulín получают за 1-дневный курс без экзамена.',
        },
        {
          question: 'Могу ли я совершить морскую прогулку на закате из Санта-Сусанны?',
          answer: 'Да, это очень популярно. Из Бланеса можно выйти на закате (18:30-21:00 в зависимости от месяца) на лодке с Licencia de Navegación в пакете на 2 часа, от {licBaja2h} €, или на частной экскурсии с капитаном. Вы пройдёте 7 бухт в золотом свете. Из Санта-Сусанны 15 мин на машине или 10 мин на поезде. Летом бронируйте заранее.',
        },
        {
          question: 'Могу ли я совершить прогулку на лодке из Санта-Сусанны, не управляя ею сам?',
          answer: 'Да. Бронируйте частную экскурсию с капитаном: прогулка на лодке из порта Бланеса от 2 до 4 часов для компании до 6 человек, с остановками для купания и снорклинга. Права не нужны. Идеально, если вы путешествуете семьёй и хотите просто отдыхать.',
        },
      ],
      hero: {
        title: 'Аренда лодок рядом с Санта-Сусанна',
        subtitle: 'Отдыхаете в Санта-Сусанне? Порт Бланеса всего в 15 минутах по дороге. Арендуйте лодку с titulín или выходите с капитаном и откройте для себя Коста-Браву.',
        badgeDistance: '12 км от Бланеса',
        badgeTime: '15 мин на машине',
        badgeBeach: 'Курортная зона',
        imageAlt: 'Скалистое побережье с бирюзовой водой на Коста-Брава, доступное на лодке из Бланеса',
      },
      sections: {
        whyRentTitle: 'Почему арендовать лодку из Бланеса?',
        closestPort: 'Ближайший Порт',
        closestPortDesc: 'Порт Бланеса — ближайший пункт проката лодок для Санта-Сусанны. Всего 15 минут по дороге, лодки с правами и экскурсия с капитаном готовы к вашему приключению.',
        varietyBoats: 'Лодки для всех',
        varietyBoatsDesc: 'С Licencia de Navegación вы управляете лодками на 6-7 человек; без прав выходите с капитаном на частную экскурсию (до 6 человек).',
        fuelIncluded: 'Без скрытых расходов',
        fuelIncludedDesc: 'НДС, стоянка, уборка, страховка, спасательные жилеты и оборудование безопасности включены. Топливо оплачивается отдельно по расходу.',
        noExperience: 'Впервые? Не проблема',
        noExperienceDesc: 'Если вы никогда не выходили в море, выбирайте частную экскурсию с капитаном: вы наслаждаетесь бухтами, он управляет. А чтобы встать за штурвал, titulín получают за 1 день без экзамена.',
        townAttractionsTitle: 'Что Посмотреть в Санта-Сусанна',
        attraction1: 'Пляж Санта-Сусанна',
        attraction1Desc: 'Длинный песчаный пляж со спокойной мелкой водой. Идеально для семей с детьми.',
        attraction2: 'Кастель де Кан Ратес',
        attraction2Desc: 'Историческая оборонительная башня XVI века, сегодня культурный центр с выставками и мероприятиями.',
        attraction3: 'Курортная и Спа Зона',
        attraction3Desc: 'Санта-Сусанна славится своими гостиничными комплексами со спа, бассейнами и развлечениями для всей семьи.',
        howToGetTitle: 'Как Добраться до Порта Бланес',
        byCar: 'На Машине',
        byCarDesc: 'Из Санта-Сусанна по N-II на север в направлении Бланеса. 12 км, примерно 15 минут.',
        byTaxi: 'На Такси',
        byTaxiDesc: 'Такси из Санта-Сусанна до порта Бланес: около 18-22 €, 15 минут.',
        byPublicTransport: 'Общественным Транспортом',
        byPublicTransportDesc: 'Поезд RENFE линия R1 из Санта-Сусанна в Бланес (10 мин., каждые 30 мин.). От станции 15 мин. пешком.',
        parkingAtBlanes: 'Парковка в Бланесе',
        parkingAtBlanesDesc: 'Бесплатная парковка рядом с портом Бланес. Летом приезжайте пораньше.',
        boatDestinationsTitle: 'Куда Поплыть из Бланеса',
        boatDestinationsDesc: 'Отправьтесь в Льорет-де-Мар (25 мин.) и Тосса-де-Мар (30-45 мин), открывая бухты Кала-Сант-Франсеск и Кала-Брава.',
        ctaTitle: 'Из Санта-Сусанна? До Приключения Всего 15 Минут',
        ctaDescription: 'Порт Бланеса ждёт вас. Бронируйте с titulín или с капитаном и откройте Коста-Браву с моря.',
        ctaButton: 'Забронировать лодку из Бланеса',
      },
    },
    calella: {
      faqItems: [
        {
          question: 'На каком расстоянии находится Калелья от порта Бланеса?',
          answer: 'Калелья находится в 17 км от порта Бланеса, примерно 20 минут на машине по трассе N-II. Также можно доехать на поезде RENFE линии R1 всего за 15 минут.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса, если я в Калелье?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Нужен ли предварительный опыт для аренды лодки?',
          answer: "Опыт не нужен. На частной экскурсии с капитаном вы не управляете лодкой. Чтобы встать за штурвал, нужна Licencia de Navegación (получают за 1 день, без экзамена), а перед выходом мы объясним устройство лодки, постановку на якорь и правила безопасности.",
        },
        {
          question: 'Могу ли я добраться из Калельи и обратно на общественном транспорте?',
          answer: 'Да, линия R1 RENFE соединяет Калелью с Бланесом за 15 минут. Поезда отправляются каждые 30 минут в сезон. Станция Бланеса находится примерно в 10 минутах ходьбы от порта.',
        },
        {
          question: 'Есть ли прокат лодок непосредственно в Калелье?',
          answer: 'Калелья, самый крупный город на этом участке, но в нём нет яхтенной гавани с прокатом моторных лодок. Ближайшие морские порты, Бланес (17 км к северу, лучший флот на участке) и Аренис-де-Мар (15 км к югу, более высокие цены). Рекомендуем Бланес для лучшего соотношения цены и качества и прямого сообщения по R1 за 15 минут.',
        },
        {
          question: 'Могу ли я совершить морскую экскурсию из Калельи в Тосса-де-Мар?',
          answer: 'Не напрямую из Калельи (там нет проката). Из Бланеса да: на лодке с Licencia de Navegación (LN) вы дойдёте до Тоссы за 30-45 мин (от {licBaja2h} €/2 ч) или на нашей 4-часовой частной экскурсии с капитаном до Тоссы с Кала-Бона и Вила-Вельей (от {excursionBaja4h} € до 6 человек плюс капитан), для которой права не нужны.',
        },
        {
          question: 'Сколько стоит поезд R1 из Калельи в Бланес?',
          answer: 'Разовый билет R1 Калелья → Бланес стоит примерно 3 € (тариф ATM зона 4-5). С картой T-Casual на 10 поездок выгоднее. Время в пути: 15 минут. Частота: каждые 30 минут в сезон. От станции Бланеса до порта 10 минут пешком или 3 мин на такси.',
        },
      ],
      hero: {
        title: 'Аренда лодок рядом с Калелья',
        subtitle: 'Остановились в Калелье? Всего 20 минут на машине до порта Бланес. Арендуйте лодку для незабываемых впечатлений.',
        badgeDistance: '17 км от Бланеса',
        badgeTime: '20 мин на машине',
        badgeBeach: 'Плайя Гран',
        imageAlt: 'Уединенная бухта Коста-Брава с прозрачной водой на маршруте из Бланеса',
      },
      sections: {
        whyRentTitle: 'Почему арендовать лодку из Бланеса?',
        closestPort: 'Ближайший Порт',
        closestPortDesc: 'Бланес — самый доступный порт из Калельи. 20 минут по C-32 или N-II, лодки с правами, экскурсия с капитаном и профессиональный сервис.',
        varietyBoats: 'Весь флот',
        varietyBoatsDesc: "Лодки для владельцев Licencia de Navegación (получают за 1 день, без экзамена) и частная экскурсия с капитаном для тех, кто не хочет управлять сам.",
        fuelIncluded: 'Понятная цена',
        fuelIncludedDesc: 'НДС, стоянка, уборка, спасательные жилеты и оборудование безопасности включены. Топливо оплачивается отдельно.',
        noExperience: 'Для любого уровня',
        noExperienceDesc: 'Если вы никогда не выходили в море, выбирайте частную экскурсию с капитаном: вы наслаждаетесь бухтами, он управляет. А чтобы встать за штурвал, titulín получают за 1 день без экзамена.',
        townAttractionsTitle: 'Что Посмотреть в Калелье',
        attraction1: 'Плайя Гран де Калелья',
        attraction1Desc: 'Главный пляж Калельи: длинная полоса золотистого песка с ресторанами, барами и всеми удобствами.',
        attraction2: 'Маяк Калельи',
        attraction2Desc: 'Исторический маяк на холме с захватывающими панорамными видами на Средиземное море.',
        attraction3: 'Парк Далмау и Старый Город',
        attraction3Desc: 'Великолепный лесной парк с тенистыми тропинками и очаровательный исторический центр Калельи со средневековыми улочками.',
        howToGetTitle: 'Как Добраться до Порта Бланес',
        byCar: 'На Машине',
        byCarDesc: 'Из Калельи по N-II на север в направлении Бланеса. 17 км, примерно 20 минут.',
        byTaxi: 'На Такси',
        byTaxiDesc: 'Такси из Калельи до порта Бланес: около 25-30 €, 20 минут.',
        byPublicTransport: 'Общественным Транспортом',
        byPublicTransportDesc: 'Поезд RENFE линия R1 из Калельи в Бланес (15 мин., каждые 30 мин.). От станции 15 мин. пешком.',
        parkingAtBlanes: 'Парковка в Бланесе',
        parkingAtBlanesDesc: 'Бесплатная парковка рядом с портом Бланес. Летом приезжайте пораньше.',
        boatDestinationsTitle: 'Куда Поплыть из Бланеса',
        boatDestinationsDesc: 'Отправьтесь в Льорет-де-Мар (25 мин.) и Тосса-де-Мар (30-45 мин), открывая бухты Кала-Сант-Франсеск и Кала-Брава.',
        ctaTitle: 'Из Калельи? Ваше Приключение Начинается в Бланесе',
        ctaDescription: 'В 20 минутах по дороге от порта Бланеса. С titulín или с капитаном откройте Коста-Браву.',
        ctaButton: 'Забронировать лодку из Бланеса',
      },
    },
    costaBrava: {
      hero: {
        title: 'Аренда лодок на Коста Брава',
        subtitle: "Откройте для себя лучшие бухты и пляжи Коста-Бравы на борту наших лодок. Выход из порта Бланеса, в самом сердце каталонского побережья. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
        badgePort: 'Порт Бланес',
        badgeCapacity: 'До 7 человек',
        badgeLicense: 'С titulín или с капитаном',
      },
      sections: {
        introP1: 'Коста Брава, одно из самых впечатляющих морских направлений Средиземноморья. Более 200 километров побережья между Бланесом и французской границей предлагают уникальное сочетание скал, бухт с кристально чистой водой и средневековых деревень.',
        introP2: "Costa Brava Rent a Boat — самая простая аренда лодок на Коста-Браве: выберите лодку в порту Бланеса и плывите в своём темпе. Чтобы управлять самому, достаточно Licencia de Navegación (получают за 1 день, без экзамена); если прав нет, выходите с нашим капитаном. Перед выходом мы объясним устройство лодки и дадим всё необходимое для идеального дня в море.",
        introP3: 'В цену входят НДС, стоянка, уборка, страховка гражданской ответственности и оборудование безопасности; топливо оплачивается отдельно по расходу. Никаких скрытых расходов. Бронируйте сегодня и узнайте, почему тысячи семей каждое лето выбирают Коста-Браву для морских приключений.',
        whyChooseTitle: 'Почему стоит выбрать Коста Браву для аренды лодки',
        covesTitle: 'Бухты и пляжи, недоступные по суше',
        covesDesc: 'Коста Брава скрывает десятки бухт, доступных только на лодке. Из Бланеса за 15-45 минут вы доберетесь до нетронутых пляжей с бирюзовой водой.',
        calmWatersTitle: 'Спокойные защищенные воды',
        calmWatersDesc: 'Ориентация побережья и многочисленные бухты создают идеальные условия для плавания, даже для новичков.',
        accessibleTitle: 'Доступно из Барселоны и Жироны',
        accessibleDesc: 'Наш порт в Бланесе находится всего в 70 минутах от Барселоны и 35 минутах от Жироны по автостраде. Бесплатная парковка у порта.',
        allLevelsTitle: 'Для всех уровней подготовки',
        allLevelsDesc: 'Никогда не выходили в море или вы опытный шкипер, у нас есть вариант для вас: частная экскурсия с капитаном, если не хотите управлять сами, и лодки мощностью 80-115 л.с. для владельцев Licencia de Navegación, чтобы уйти дальше.',
        navigationGuideTitle: 'Навигационный гид по Коста Браве',
        routeBlanesLloret: 'Бланес - Льорет-де-Мар: 15-30 мин, легко',
        routeBlanesLloretDesc: 'Один из самых популярных маршрутов на Коста Браве. Идеально для полудневной экскурсии с остановкой в Кала Треумал.',
        routeBlanesTossa: 'Бланес - Тосса-де-Мар: 30-45 мин, средне, с правами или капитаном',
        routeBlanesTossaDesc: 'Самый эффектный маршрут всего побережья. Мимо Льорет-де-Мар и его бухт вы дойдёте до знаменитой Вила-Вельи в Тосса-де-Мар, средневековой крепости над Средиземным морем. Маршрут проходят на лодке с Licencia de Navegación или на частной экскурсии с капитаном.',
        routeBlaneSantFeliu: 'Бланес - Сант Фелиу де Гишольс: 1,5 ч, продвинутый, лицензия обязательна',
        routeBlaneSantFeliuDesc: 'Плавание в открытом море, требующее планирования и внимания к погодным условиям.',
        routeBlaneCalaBrava: 'Бланес - Кала-Брава: 15 мин, легко',
        routeBlaneCalaBravaDesc: 'Идеальная короткая вылазка для семей и начинающих. Всего 15 минут от порта Бланес до этой нетронутой бухты.',
        boatTypesTitle: 'Типы лодок для Коста Бравы',
        noLicenseTitle: 'Экскурсия с капитаном',
        noLicensePower: 'Профессиональный капитан на борту',
        noLicenseCapacity: 'До 6 человек на борту',
        noLicenseNavigation: 'Права не нужны',
        noLicenseFuel: 'Топливо не включено ни на одной лодке',
        noLicensePrice: 'Выходы от 2 до 4 часов',
        noLicenseDesc: 'Частная экскурсия с капитаном — вариант для семей и компаний, которые хотят увидеть бухты, не управляя лодкой: капитан выбирает бухту дня по ветру, а вы просто отдыхаете. Выход из порта Бланеса на Pacific Craft 625, до 6 человек плюс капитан. НДС, капитан, стоянка, уборка и страховка включены; топливо оплачивается отдельно.',
        licensedTitle: 'Лодки с лицензией',
        licensedPower: 'От 80 до 115 л.с.',
        licensedCapacity: 'До 7 человек на борту',
        licensedNavigation: 'Плавание в открытом море без ограничений',
        licensedFuel: 'Топливо НЕ включено (отдельный депозит)',
        licensedPrice: 'Пакеты на 2, 4 и 8 часов',
        licensedDesc: 'Для квалифицированных яхтсменов, желающих исследовать дальше непосредственного побережья. Больше мощности, дальности и вместимости. Топливо оплачивается отдельно. Достаточно Licencia de Navegación (LN); также принимаются PNB, PER и европейские эквиваленты.',
        bestCovesTitle: 'Лучшие бухты Коста Бравы на лодке',
        calaBravaName: 'Кала Брава',
        calaBravaDesc: 'Скрытая жемчужина всего в 15 минутах на лодке от Бланеса. Интенсивно бирюзовая вода и впечатляющее морское дно для снорклинга.',
        calaSantFrancescName: 'Кала Сан Франсеск',
        calaSantFrancescDesc: 'Между Бланесом и Льорет-де-Мар, эта бухта с мелким песком и прозрачной водой идеальна для семей.',
        calaTreumalName: 'Кала Треумал',
        calaTreumalDesc: 'На границе между Бланесом и Льоретом, Кала Треумал сочетает субтропическую растительность с кристально чистой средиземноморской водой.',
        calaBBoadellaName: 'Кала Боаделла',
        calaBBoadellaDesc: 'Считается самой красивой бухтой Льорет-де-Мар. Золотой песчаный пляж, защищенный лесистыми скалами.',
        platjaPalomeraName: 'Плажа де Са Паломера',
        platjaPalomeraDesc: 'Самый знаковый пляж Бланеса, отмечающий официальное начало Коста Бравы.',
        pricingTitle: 'Цены аренды лодок Коста Брава 2026',
        ctaTitle: 'Забронируйте лодку на Коста Браве',
        ctaDescription: 'Выберите лодку, дату и время: с titulín или с капитаном. Страховка и оборудование безопасности включены. Бронируйте через WhatsApp: подтверждаем менее чем за 2 часа.',
        ctaButton: 'Забронировать через WhatsApp',
        crossLinkEnglish: 'This page in English: Boat Rental Costa Brava',
      },
      faq: {
        experienceQ: 'Нужен ли мне опыт для аренды лодки на Коста Браве?',
        experienceA: "Нет, опыт не нужен. На частной экскурсии с капитаном вы не управляете лодкой. Чтобы встать за штурвал, достаточно Licencia de Navegación (получают за 1 день, без экзамена) и возраста от 18 лет; перед выходом мы покажем, как маневрировать, вставать на якорь и пользоваться оборудованием безопасности. Наши сотрудники на связи по телефону всё время плавания.",
        distanceQ: 'Как далеко можно уйти из Бланеса?',
        distanceA: 'С Licencia de Navegación, днём и вблизи берега, из Бланеса вы дойдёте до Кала-Брава (15 мин), Кала-Сант-Франсеск (20 мин), Льорет-де-Мар (30 мин), Кала-Треумаль и Тосса-де-Мар (30-45 мин), а за полный день до Сант-Фелиу-де-Гишольс. На частной экскурсии с капитаном маршрут проходят без прав.',
        weatherQ: 'Что происходит при плохой погоде в день моего бронирования?',
        weatherA: 'Безопасность, наш приоритет. Если мы отменяем выход из-за непогоды, вы выбираете между новой датой без доплат, ваучером на уплаченную сумму сроком на 12 месяцев и полным возвратом деньгами. С Гарантией на случай непогоды вы также можете отменить сами с полным возвратом (за вычетом стоимости гарантии), если прогноз AEMET накануне даёт прибрежное предупреждение или ветер от 15 узлов.',
        petsQ: 'Можно ли взять домашних животных на лодку?',
        petsA: 'Да, домашние животные приветствуются на всех наших лодках. Рекомендуем взять свежую воду, полотенце и подходящую солнцезащиту для вашего питомца.',
      },
    },
    tordera: {
      faqItems: [
        {
          question: 'На каком расстоянии находится Тордера от порта Бланеса?',
          answer: 'Тордера находится всего в 10 км от порта Бланеса, примерно 15 минут на машине по трассе C-32 или местной дороге. Также можно доехать на поезде RENFE линии R1 всего за 8 минут от станции Бланеса.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса, если я живу в Тордере?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Нужна ли лицензия на судовождение?',
          answer: "Да. С 1 октября 2026 года (RD 1188/2025) для управления любой арендованной моторной лодкой нужны права. Достаточно Licencia de Navegación, так называемого titulín: получают за 1 день без экзамена. Если прав нет, бронируйте частную экскурсию с капитаном: он управляет, вы отдыхаете.",
        },
        {
          question: 'Есть ли парковка в порту Бланеса?',
          answer: 'Да, рядом с портом Бланеса есть бесплатная парковка. Из Тордеры можно парковаться без проблем, так как это менее туристическая зона по сравнению с другими прибрежными точками, места обычно есть даже в высокий сезон.',
        },
      ],
      seo: {
        title: "Аренда Лодки Тордера | Порт Бланес 15 мин | Права или Капитан",
        description: "Отдыхаете в Тордере? Порт Бланеса в 15 мин. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
        ogTitle: 'Аренда лодки Тордера | Дельта Тордеры на лодке',
        ogDescription: 'Из Тордеры до порта Бланеса за 15 мин. С titulín или с капитаном.',
      },
      schema: {
        name: 'Аренда лодок рядом с Тордерой',
        description: 'Аренда лодок в порту Бланеса, всего в 15 минутах по дороге от Тордеры. С Licencia de Navegación или с капитаном.',
      },
      breadcrumbName: 'Аренда лодок Тордера',
      sections: {
        heroTitle: 'Аренда лодок рядом с Тордерой',
        heroSubtitle: 'Тордера, это жилой муниципалитет в глубине материка, который служит воротами на Коста-Браву. Всего в 15 минутах езды от порта Бланес или в 8 минутах на поезде, это идеальная отправная точка для морских прогулок. С удобной парковкой в порту и без прибрежных толп, плавание из Бланеса, лучший вариант для жителей и гостей Тордеры.',
        heroBadgeCar: '10 км / 15 мин на машине',
        heroBadgeTransport: 'RENFE R1: 8 мин',
        heroBadgeExtra: 'Удобная парковка',
        whyTitle: 'Почему стоит арендовать лодку в Бланесе, если вы в Тордере?',
        whyCard1Title: 'Ближайший порт',
        whyCard1Desc: 'Порт Бланес находится всего в 10 км от Тордеры, что делает его ближайшим и самым доступным местом аренды лодок. Будь вы местный житель или проездом, за 15 минут вы будете плыть по кристально чистым водам Коста-Бравы. Дорога прямая и без сложностей.',
        whyCard2Title: 'С правами или с капитаном',
        whyCard2Desc: "С Licencia de Navegación (получают за 1 день, без экзамена) вы управляете нашими лодками на 6-7 человек. Если ни у кого в группе нет прав, частная экскурсия с капитаном берёт до 6 человек.",
        whyCard3Title: 'Понятные цены без сюрпризов',
        whyCard3Desc: 'Пакеты на 2, 4 или 8 часов с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно по фактическому расходу.',
        whyCard4Title: 'Опыт не требуется',
        whyCard4Desc: 'На частной экскурсии с капитаном не нужны ни опыт, ни права. Если управляете вы, перед выходом мы объясним устройство лодки, основные правила судовождения и лучшие места для посещения.',
        townTitle: 'Тордера: ворота на Коста-Браву',
        townIntro: 'Тордера, спокойный и хорошо связанный муниципалитет, расположенный в долине реки Тордера. Его стратегическое положение между материком и побережьем делает его отличной базой для изучения Коста-Бравы. Многие жители Тордеры пользуются близостью к порту Бланес, чтобы наслаждаться мореплаванием без толп крупных прибрежных городов.',
        townCard1Title: 'Материк и природа',
        townCard1Desc: 'Жилой муниципалитет в окружении природы, с природными парками Монтнегре и Корредор поблизости. Совместите горные походы с морской прогулкой.',
        townCard2Title: 'В минутах от побережья',
        townCard2Desc: 'Хотя Тордера находится в глубине материка, отсюда есть быстрый доступ как к Маресме, так и к Коста-Браве. Порт Бланес, ваша прямая связь со Средиземным морем.',
        townCard3Title: 'Хорошее сообщение',
        townCard3Desc: 'С железнодорожной станцией RENFE (линия R1), автострадой C-32 и хорошими местными дорогами добраться до порта Бланес из Тордеры быстро и удобно любым транспортом.',
        howTitle: 'Как добраться из Тордеры до порта Бланес',
        howCarTitle: 'На машине (15 минут)',
        howCarDesc: 'Из Тордеры езжайте по дороге в направлении Бланеса (GI-600 или C-32). 10 км прямого пути до порта Бланес. Парковка в районе порта бесплатная и обычно есть места, особенно если приехать утром.',
        howTaxiTitle: 'На такси',
        howTaxiDesc: 'Такси из Тордеры до порта Бланес стоит примерно 15-20 €. Это быстрый и удобный вариант туда и обратно.',
        howTransportTitle: 'На поезде RENFE (8 минут)',
        howTransportDesc: 'Линия R1 Rodalies de RENFE соединяет Тордеру с Бланесом всего за 8 минут. Это самый быстрый и экономичный вариант. Поезда ходят каждые 30 минут в сезон. От станции Бланес до порта 10-15 минут пешком по набережной.',
        howParkingTitle: 'Парковка в Бланесе',
        howParkingDesc: 'Рядом с портом Бланес есть бесплатная парковка. Жители Тордеры имеют преимущество раннего прибытия с материка, поэтому найти место обычно легче, чем тем, кто приезжает из более дальних прибрежных городов.',
        destsTitle: 'Что можно увидеть на лодке из Бланеса?',
        destsIntro: 'Из порта Бланес вы можете плыть на север по впечатляющему побережью Коста-Бравы. Откройте для себя бухты с бирюзовой водой, спрятанные между скалами, пляжи, доступные только с моря, и очаровательные города, такие как Льорет-де-Мар и исторический Тосса-де-Мар с её средневековой крепостью.',
        destLloret: 'Льорет-де-Мар - 25 мин',
        destTossa: 'Тосса-де-Мар - 30-45 мин',
        destBlanes: 'Бухты Бланеса',
        pricingTitle: 'Цены на аренду лодок',
        pricingIntro: 'Прозрачные цены с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно.',
        pricingNoLicTitle: 'Частная экскурсия с капитаном',
        pricingNoLicFrom: 'От {excursionBaja2h} € / 2 часа',
        pricingNoLicCapacity: 'Вместимость: до 6 человек, без прав',
        pricingLicTitle: 'Лодки с лицензией',
        pricingLicFrom: 'От {licBaja2h} € / 2 часа',
        pricingLicEngines: 'Моторы от 80 до 115 л.с.',
        pricingLicCapacity: 'Вместимость: до 7 человек',
        pricingButton: 'Все цены и лодки',
        ctaTitle: 'Забронируйте лодку из Тордеры',
        ctaDesc: 'За 15 минут на машине или 8 минут на поезде вы будете в порту Бланес готовы к отплытию. Свяжитесь с нами через WhatsApp, чтобы забронировать лодку и открыть для себя Коста-Браву с воды.',
        ctaButton: 'Забронировать через WhatsApp',
        faqTitle: 'Частые вопросы об аренде лодки из Тордеры',
      },
    },
    palafolls: {
      faqItems: [
        {
          question: 'На каком расстоянии находится Палафольс от порта Бланеса?',
          answer: 'Палафольс находится всего в 8 км от порта Бланеса, примерно 12 минут на машине. Это один из ближайших муниципалитетов к порту, что делает его идеальным местом для морской экскурсии по Коста-Брава.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса, если я в Палафольсе?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Могу ли я легко добраться из кемпинга в Палафольсе до порта Бланеса?',
          answer: 'Да, из кемпингов в районе Палафольса (таких как La Masía или Neptuno) вы доберётесь до порта Бланеса примерно за 10-15 минут на машине. Есть автобусные линии, соединяющие оба населённых пункта, хотя машина, самый удобный вариант.',
        },
        {
          question: 'Нужен ли опыт для аренды лодки?',
          answer: "Опыт не нужен. На частной экскурсии с капитаном вы не управляете лодкой. Чтобы встать за штурвал, нужна Licencia de Navegación (получают за 1 день, без экзамена), а перед выходом мы объясним устройство лодки, постановку на якорь и правила безопасности.",
        },
      ],
      seo: {
        title: "Аренда Лодки Палафольс | Порт Бланес 12 мин | Права или Капитан",
        description: "Отдыхаете в Палафольсе? Порт Бланеса в 12 мин. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
        ogTitle: 'Аренда лодки Палафольс | 12 мин до порта Бланес',
        ogDescription: 'Из Палафольса до порта Бланеса за 12 мин. С titulín или с капитаном.',
      },
      schema: {
        name: 'Аренда лодок рядом с Палафольсом',
        description: 'Аренда лодок в порту Бланеса, всего в 12 минутах по дороге от Палафольса. С Licencia de Navegación или с капитаном.',
      },
      breadcrumbName: 'Аренда лодок Палафольс',
      sections: {
        heroTitle: 'Аренда лодок рядом с Палафольсом',
        heroSubtitle: 'Палафольс — городок в глубине Маресме, известный кемпингами и природными курортами. Всего в 12 минутах по дороге от порта Бланеса, это идеальная отправная точка для морской прогулки по Коста-Браве. С titulín или с капитаном это отличное занятие для семей из кемпингов, которые ищут что-то новое.',
        heroBadgeCar: '8 км / 12 мин на машине',
        heroBadgeTransport: 'Очень близко к Бланесу',
        heroBadgeExtra: 'Зона кемпингов',
        whyTitle: 'Почему стоит арендовать лодку в Бланесе, если вы в Палафольсе?',
        whyCard1Title: 'В 12 минутах от порта',
        whyCard1Desc: 'Палафольс, один из ближайших муниципалитетов к порту Бланес. Всего 8 км расстояния, вы можете выехать из кемпинга утром, провести несколько часов в плавании по Коста-Браве и вернуться к обеду. Идеальная экскурсия для особенного дня отпуска.',
        whyCard2Title: 'Идеально для отдыхающих на кемпинге',
        whyCard2Desc: 'Если вы остановились в одном из кемпингов Палафольса, таких как La Masía, Neptuno, или в бунгало этой зоны, аренда лодки, это звёздная активность, которая сделает ваш отпуск уникальным. Многие семьи из близлежащих кемпингов посещают нас каждый сезон.',
        whyCard3Title: 'Понятные цены без сюрпризов',
        whyCard3Desc: 'Пакеты на 2, 4 или 8 часов с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно по фактическому расходу.',
        whyCard4Title: 'Опыт не требуется',
        whyCard4Desc: 'На частной экскурсии с капитаном не нужны ни опыт, ни права. Если управляете вы, перед выходом мы объясним устройство лодки, основные правила судовождения и лучшие места для посещения.',
        townTitle: 'Палафольс: кемпинги, природа и море',
        townIntro: 'Палафольс сочетает спокойствие материкового города с близостью к морю. Широкий выбор кемпингов и сельских отелей привлекает тысячи европейских семей каждое лето. Дополните свой отдых прогулкой по самым красивым бухтам Коста-Бравы.',
        townCard1Title: 'Зона кемпингов',
        townCard1Desc: 'Кемпинги La Masía, Neptuno и другие туристические комплексы зоны привлекают семьи со всей Европы. Прогулка на лодке, идеальная активность для завершения отпуска.',
        townCard2Title: 'В минутах от моря',
        townCard2Desc: 'Хотя Палафольс, муниципалитет в глубине материка, пляжи Бланеса и Мальграта менее чем в 10 минутах. Порт Бланес, ваши ворота к Коста-Браве по морю.',
        townCard3Title: 'Природа и замок',
        townCard3Desc: 'Замок Палафольса и тропы зоны предлагают спокойные прогулки. Совместите материковую природу с волнением плавания по кристальным водам.',
        howTitle: 'Как добраться из Палафольса до порта Бланес',
        howCarTitle: 'На машине (12 минут)',
        howCarDesc: 'Из Палафольса езжайте по BV-6001 в направлении Бланеса. Всего 8 км до порта Бланес. Путь быстрый и простой, с хорошими указателями. От кемпингов зоны маршрут ещё более прямой.',
        howTaxiTitle: 'На такси',
        howTaxiDesc: 'Такси из Палафольса до порта Бланес стоит примерно 12-18 €. Это удобный вариант, если у вас нет собственной машины.',
        howTransportTitle: 'На автобусе',
        howTransportDesc: 'В Палафольсе нет железнодорожной станции, но есть автобусные линии, соединяющие с Бланесом. Поездка занимает около 20 минут. Уточните расписание местных линий в высокий сезон, так как частота увеличивается летом.',
        howParkingTitle: 'Парковка в Бланесе',
        howParkingDesc: 'Рядом с портом Бланес есть бесплатная парковка. В высокий сезон (июль-август) рекомендуем приезжать рано, чтобы гарантировать место.',
        destsTitle: 'Что можно увидеть на лодке из Бланеса?',
        destsIntro: 'Из порта Бланес вы можете плыть на север, исследуя впечатляющее побережье Коста-Бравы. Скрытые бухты с бирюзовой водой, скалы, покрытые соснами, и впечатляющий силуэт Тоссы-де-Мар на горизонте. Всё это в вашем распоряжении с лодки.',
        destLloret: 'Льорет-де-Мар - 25 мин',
        destTossa: 'Тосса-де-Мар - 30-45 мин',
        destBlanes: 'Бухты Бланеса',
        pricingTitle: 'Цены на аренду лодок',
        pricingIntro: 'Прозрачные цены с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно.',
        pricingNoLicTitle: 'Частная экскурсия с капитаном',
        pricingNoLicFrom: 'От {excursionBaja2h} € / 2 часа',
        pricingNoLicCapacity: 'Вместимость: до 6 человек, без прав',
        pricingLicTitle: 'Лодки с лицензией',
        pricingLicFrom: 'От {licBaja2h} € / 2 часа',
        pricingLicEngines: 'Моторы от 80 до 115 л.с.',
        pricingLicCapacity: 'Вместимость: до 7 человек',
        pricingButton: 'Все цены и лодки',
        ctaTitle: 'Забронируйте лодку из Палафольса',
        ctaDesc: 'За 12 минут вы будете в порту Бланес готовы к отплытию. Идеальная экскурсия из вашего кемпинга. Свяжитесь с нами через WhatsApp для бронирования.',
        ctaButton: 'Забронировать через WhatsApp',
        faqTitle: 'Частые вопросы об аренде лодки из Палафольса',
      },
    },
    pineda: {
      faqItems: [
        {
          question: 'На каком расстоянии находится Пинеда-де-Мар от порта Бланеса?',
          answer: 'Пинеда-де-Мар находится в 15 км от порта Бланеса, примерно 18 минут на машине по трассе N-II. Также можно доехать на поезде RENFE линии R1 всего за 12 минут от станции Бланеса.',
        },
        {
          question: 'Сколько стоит арендовать лодку из Бланеса, если я в Пинеда-де-Мар?',
          answer: "С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном. Лодки с правами сдаются пакетами на 2, 4 или 8 часов от {licBaja2h} €, частная экскурсия с капитаном от {excursionBaja2h} € (2 часа). Топливо оплачивается отдельно.",
        },
        {
          question: 'Нужна ли лицензия на судовождение для аренды лодки?',
          answer: "Да. С 1 октября 2026 года (RD 1188/2025) для управления любой арендованной моторной лодкой нужны права. Достаточно Licencia de Navegación, так называемого titulín: получают за 1 день без экзамена. Если прав нет, бронируйте частную экскурсию с капитаном: он управляет, вы отдыхаете.",
        },
        {
          question: 'Могу ли я добраться из Пинеда-де-Мар в Бланес на общественном транспорте?',
          answer: 'Да, линия R1 RENFE соединяет Пинеда-де-Мар с Бланесом за 12 минут. Поезда отправляются каждые 30 минут в сезон. Станция Бланеса находится примерно в 10 минутах ходьбы от порта.',
        },
        {
          question: 'Есть ли аренда лодок в самой Пинеде-де-Мар?',
          answer: 'Нет, в Пинеде-де-Мар нет марины с арендой лодок. Ближайший порт для всего Альт-Маресме (Малграт, Санта-Сусанна, Пинеда и Калелья): порт Бланеса, в 18 минутах на машине или 12 минутах на поезде R1.',
        },
        {
          question: 'Какие бухты можно посетить, отправляясь из Бланеса?',
          answer: 'На лодке с Licencia de Navegación или на частной экскурсии с капитаном вы посетите Кала-Сант-Франсеск, Са-Форканеру, пляж Санта-Кристина, Кала-Са-Боаделья и пляж Феналс (к югу от Льорета), а дальше можно дойти до Тосса-де-Мар.',
        },
        {
          question: 'Могу ли я совершить прогулку на лодке, не управляя ею сам?',
          answer: 'Да. Если вы не хотите управлять лодкой, забронируйте частную экскурсию с капитаном: выходы из порта Бланеса от 2 до 8 часов, до 6 человек, с остановками для купания и снорклинга в бухтах. Никаких прав не требуется.',
        },
      ],
      seo: {
        title: "Аренда Лодки Пинеда-де-Мар | Порт Бланес 18 мин | Права или Капитан",
        description: "Отдыхаете в Пинеда-де-Мар? Порт Бланеса в 18 мин. С 1 октября 2026 года аренда с Licencia de Navegación (получают за 1 день, без экзамена) или выход с капитаном.",
        ogTitle: 'Аренда лодки Пинеда-де-Мар | 18 мин до порта Бланес',
        ogDescription: 'Из Пинеда-де-Мар до порта Бланеса за 18 мин. С titulín или с капитаном.',
      },
      schema: {
        name: 'Аренда лодок рядом с Пинедой-де-Мар',
        description: 'Аренда лодок в порту Бланеса, всего в 18 минутах по дороге от Пинеда-де-Мар. С Licencia de Navegación или с капитаном.',
      },
      breadcrumbName: 'Аренда лодок Пинеда-де-Мар',
      sections: {
        heroTitle: 'Аренда лодок рядом с Пинедой-де-Мар',
        heroSubtitle: "Пинеда-де-Мар — одно из главных туристических направлений побережья Маресме с десятками отелей и курортов «всё включено». Порт Бланеса всего в 18 минутах по дороге или 12 минутах на поезде — ближайший пункт проката лодок. Откройте Коста-Браву с Licencia de Navegación (получают за 1 день, без экзамена) или с капитаном.",
        heroBadgeCar: '15 км / 18 мин на машине',
        heroBadgeTransport: 'RENFE R1: 12 мин',
        heroBadgeExtra: 'Побережье Маресме',
        heroImageAlt: 'Бирюзовые воды Коста-Брава в 18 минутах от Пинеда-де-Мар, отправление из порта Бланес',
        whyTitle: 'Почему стоит арендовать лодку в Бланесе, если вы в Пинеде-де-Мар?',
        whyCard1Title: 'Ближайший порт с арендой лодок',
        whyCard1Desc: 'В Пинеде-де-Мар нет пристани для яхт или службы аренды лодок. Порт Бланес, ближайшее место, где вы можете арендовать лодку, всего в 15 км по дороге N-II. Если вы остановились в одном из многих отелей Пинеды, менее чем за 20 минут вы будете плыть по кристальным водам Коста-Бравы.',
        whyCard2Title: 'С правами или с капитаном',
        whyCard2Desc: "С Licencia de Navegación (получают за 1 день, без экзамена) вы управляете нашими лодками на 6-7 человек. Если ни у кого в группе нет прав, частная экскурсия с капитаном берёт до 6 человек.",
        whyCard3Title: 'Понятные цены без сюрпризов',
        whyCard3Desc: 'Пакеты на 2, 4 или 8 часов с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно по фактическому расходу.',
        whyCard4Title: 'Опыт не требуется',
        whyCard4Desc: 'На частной экскурсии с капитаном не нужны ни опыт, ни права. Если управляете вы, перед выходом мы объясним устройство лодки, основные правила судовождения и лучшие места для посещения.',
        townTitle: 'Пинеда-де-Мар: активности для гостей отелей',
        townIntro: 'Пинеда-де-Мар известна широким предложением отелей, с множеством гостиниц и курортов, привлекающих семьи со всей Европы. Если ищете необычную активность на отдыхе, аренда лодки и изучение Коста-Бравы с воды, незабываемый опыт, прекрасно дополняющий ваш пляжный отдых.',
        townCard1Title: 'Отельная зона высшего уровня',
        townCard1Desc: 'Десятки отелей и курортов всё включено на первой линии пляжа. Убежите на пару часов для морского опыта, который сделает ваш отпуск уникальным.',
        townCard2Title: 'Пляж Пинеды',
        townCard2Desc: 'Более 1 км золотистого песчаного пляжа со всеми удобствами. После прогулки вернитесь в отель отдохнуть у моря.',
        townCard3Title: 'Идеально для семей',
        townCard3Desc: 'Пинеда — семейное направление в полном смысле слова. Частная экскурсия с капитаном идеальна для семейной прогулки вдоль побережья: капитан управляет, а вы отдыхаете.',
        howTitle: 'Как добраться из Пинеды-де-Мар до порта Бланес',
        howCarTitle: 'На машине (18 минут)',
        howCarDesc: 'Езжайте по N-II на север в направлении Бланеса. 15 км удобного и прямого пути. Из большинства отелей Пинеды-де-Мар вы доберётесь до порта Бланес примерно за 18 минут. Дорога идёт вдоль побережья и очень приятна.',
        howTaxiTitle: 'На такси',
        howTaxiDesc: 'Такси из Пинеды-де-Мар до порта Бланес стоит примерно 20-25 €. Хороший вариант, если у вас нет машины или не хотите беспокоиться о парковке.',
        howTransportTitle: 'На поезде RENFE (12 минут)',
        howTransportDesc: 'Линия R1 Rodalies de RENFE соединяет Пинеду-де-Мар с Бланесом всего за 12 минут. Поезда ходят каждые 30 минут в высокий сезон. От станции Бланес до порта около 10-15 минут пешком по набережной.',
        howParkingTitle: 'Парковка в Бланесе',
        howParkingDesc: 'Рядом с портом Бланес есть бесплатная парковка. В высокий сезон (июль-август) рекомендуем приезжать рано или рассмотреть поезд как удобную и быструю альтернативу.',
        destsTitle: 'Что можно увидеть на лодке из Бланеса?',
        destsIntro: 'Из порта Бланеса можно идти на север вдоль живописного побережья Коста-Бравы. Откройте для себя скрытые бухты, впечатляющие скалы и средневековые города, такие как Тосса-де-Мар. С Licencia de Navegación или с капитаном вы доберётесь до самых красивых бухт и даже до Тоссы.',
        destLloret: 'Льорет-де-Мар - 25 мин',
        destTossa: 'Тосса-де-Мар - 30-45 мин',
        destBlanes: 'Бухты Бланеса',
        pricingTitle: 'Цены на аренду лодок',
        pricingIntro: 'Прозрачные цены с НДС, стоянкой, уборкой и страховкой. Топливо на всех лодках оплачивается отдельно.',
        pricingNoLicTitle: 'Частная экскурсия с капитаном',
        pricingNoLicFrom: 'От {excursionBaja2h} € / 2 часа',
        pricingNoLicCapacity: 'Вместимость: до 6 человек, без прав',
        pricingLicTitle: 'Лодки с лицензией',
        pricingLicFrom: 'От {licBaja2h} € / 2 часа',
        pricingLicEngines: 'Моторы от 80 до 115 л.с.',
        pricingLicCapacity: 'Вместимость: до 7 человек',
        pricingButton: 'Все цены и лодки',
        ctaTitle: 'Забронируйте лодку из Пинеды-де-Мар',
        ctaDesc: 'За 18 минут вы будете в порту Бланес готовы к отплытию. Свяжитесь с нами через WhatsApp, чтобы забронировать лодку и пережить уникальный опыт на Коста-Браве.',
        ctaButton: 'Забронировать через WhatsApp',
        faqTitle: 'Частые вопросы об аренде лодки из Пинеды-де-Мар',
      },
    },
    newsletter: {
      title: 'Бесплатный гид по секретным бухтам',
      subtitle: 'Получите наш гид с 10 лучшими бухтами Коста-Бравы, доступными только на лодке',
      placeholder: 'Ваш email',
      button: 'Отправить бесплатный гид',
      success: 'Гид отправлен! Проверьте вашу почту.',
      error: 'Ошибка отправки. Попробуйте ещё раз.',
    },
  },
  activitiesSection: {
    title: "Не только лодки: гидроцикл и eFoil",
    subtitle: "Садитесь за руль гидроцикла в Бланесе или парите над водой на eFoil. Без прав и без опыта: мы всё объясним перед выходом.",
    subtitleShort: "Гидроцикл или eFoil в Бланесе.\nБез прав и без опыта:\nвсё объясним перед выходом.",
  },
  titulinSection: {
    title: "Что такое titulín и какие катера можно водить",
    subtitle: "Базовое судоводительское удостоверение: 6 часов в аккредитованной школе, без экзамена и бессрочно. С ним вы управляете нашими тремя катерами с лицензией.",
    ctaPrimary: "Что такое titulín?",
    captainedLine: "Не хотите стоять у штурвала?",
    captainedCta: "Выйти в море с профессиональным капитаном",
  },
  businessLinesSection: {
    title: "Выберите, как выходить в море",
    subtitle:
      "Почасово, с ежемесячным взносом участника или с обучением для получения прав.",
    tiles: [
      {
        name: "Аренда лодок",
        status: "С правами или со шкипером\nПочасово из порта Бланеса",
        statusShort: "С правами или со шкипером\nПочасово из Бланеса",
        cta: "Смотреть флот",
        imageAlt: "Арендная лодка на якоре в бухте Коста-Бравы",
      },
      {
        name: "Boat Club",
        status: "Общая лодка от 220 € в месяц\nСписок ожидания открыт!",
        statusShort: "Общая лодка от 220 €/мес.\nСписок ожидания открыт!",
        cta: "Узнать о Boat Club",
        imageAlt: "Пост управления лодкой в порту Бланеса",
      },
      {
        name: "Морская школа",
        status: "Скоро в порту Бланеса\nПока нет ни записи, ни свободных мест",
        statusShort: "Скоро в Бланесе\nЗаписи пока нет",
        cta: "Смотреть школу",
        imageAlt: "Руки на штурвале идущей лодки",
      },
    ],
  },
  extrasSection: {
    title: "Дополнения для вашего дня в море",
    subtitle: "Добавьте их к любой лодке флота при бронировании или в порту. Одинаковая цена на всех лодках.",
    packsTitle: "Выгодные пакеты",
    packSaving: "Вместо {price} по отдельности",
  },
};
