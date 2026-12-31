import type { Language } from "../client/src/hooks/use-language";

export interface RoutePoint {
  lat: number;
  lng: number;
  name?: string;
}

export interface BoatRoute {
  id: string;
  coordinates: RoutePoint[];
  color: string;
  distance: string;
  estimatedTime: string;
  difficulty: "easy" | "moderate" | "advanced";
  highlights: string[];
  descriptions: Record<Language, {
    name: string;
    description: string;
    highlights: string[];
  }>;
}

export const BLANES_PORT: RoutePoint = {
  lat: 41.67367,
  lng: 2.79852,
  name: "Puerto de Blanes",
};

// Traced over the water against the OpenStreetMap coastline (guard: routesData.test.ts). Orientative, not for navigation.
const track = (points: Array<[lat: number, lng: number]>): RoutePoint[] =>
  points.map(([lat, lng]) => ({ lat, lng }));

export const boatRoutes: BoatRoute[] = [
  {
    id: "sa-palomera",
    // Port, across the bay to Sa Palomera
    // prettier-ignore
    coordinates: track([
      [41.67367, 2.79852], [41.67329, 2.79802], [41.6731, 2.79741], [41.6726, 2.79371], [41.67117, 2.79281],
    ]),
    color: "#22c55e",
    distance: "1 km",
    estimatedTime: "15 min",
    difficulty: "easy",
    highlights: ["Sa Palomera", "Playa de Blanes"],
    descriptions: {
      es: {
        name: "Blanes - Sa Palomera",
        description: "Ruta corta ideal para principiantes. Navega desde el puerto hasta la iconica roca de Sa Palomera, simbolo de la Costa Brava. Perfecta para familias con ninos.",
        highlights: ["Roca de Sa Palomera", "Playa de Blanes", "Vistas al paseo maritimo"],
      },
      ca: {
        name: "Blanes - Sa Palomera",
        description: "Ruta curta ideal per a principiants. Navega des del port fins a la iconica roca de Sa Palomera, simbol de la Costa Brava. Perfecta per a families amb nens.",
        highlights: ["Roca de Sa Palomera", "Platja de Blanes", "Vistes al passeig maritim"],
      },
      en: {
        name: "Blanes - Sa Palomera",
        description: "Short route ideal for beginners. Sail from the port to the iconic Sa Palomera rock, symbol of Costa Brava. Perfect for families with children.",
        highlights: ["Sa Palomera Rock", "Blanes Beach", "Promenade views"],
      },
      fr: {
        name: "Blanes - Sa Palomera",
        description: "Route courte ideale pour les debutants. Naviguez du port jusqu'au rocher iconique de Sa Palomera, symbole de la Costa Brava. Parfait pour les familles.",
        highlights: ["Rocher Sa Palomera", "Plage de Blanes", "Vues sur la promenade"],
      },
      de: {
        name: "Blanes - Sa Palomera",
        description: "Kurze Route ideal für Anfänger. Segeln Sie vom Hafen zum ikonischen Sa Palomera Felsen, dem Symbol der Costa Brava. Perfekt für Familien mit Kindern.",
        highlights: ["Sa Palomera Felsen", "Strand von Blanes", "Blick auf die Promenade"],
      },
      nl: {
        name: "Blanes - Sa Palomera",
        description: "Korte route ideaal voor beginners. Vaar van de haven naar de iconische Sa Palomera rots, symbool van de Costa Brava. Perfect voor families met kinderen.",
        highlights: ["Sa Palomera Rots", "Strand van Blanes", "Uitzicht op de boulevard"],
      },
      it: {
        name: "Blanes - Sa Palomera",
        description: "Percorso breve ideale per principianti. Naviga dal porto all'iconica roccia di Sa Palomera, simbolo della Costa Brava. Perfetto per famiglie con bambini.",
        highlights: ["Roccia Sa Palomera", "Spiaggia di Blanes", "Vista sul lungomare"],
      },
      ru: {
        name: "Бланес - Са Паломера",
        description: "Короткий маршрут, идеальный для начинающих. Плывите от порта до знаменитой скалы Са Паломера, символа Коста-Бравы. Идеально для семей с детьми.",
        highlights: ["Скала Са Паломера", "Пляж Бланес", "Вид на набережную"],
      },
    },
  },
  {
    id: "cala-sant-francesc",
    // Port, round the breakwater, NE to the cove
    // prettier-ignore
    coordinates: track([
      [41.67367, 2.79852], [41.67308, 2.79753], [41.67273, 2.79496], [41.67234, 2.79458], [41.67206, 2.79459],
      [41.67153, 2.7951], [41.67005, 2.79722], [41.66979, 2.79836], [41.66979, 2.80038], [41.66994, 2.80116],
      [41.67043, 2.80213], [41.67083, 2.8039], [41.6731, 2.80757], [41.6766, 2.81224], [41.67716, 2.81182],
      [41.67785, 2.81075], [41.67819, 2.80969], [41.67839, 2.80809],
    ]),
    color: "#3b82f6",
    distance: "3 km",
    estimatedTime: "30 min",
    difficulty: "easy",
    highlights: ["Cala Sant Francesc", "Jardín Botánico Marimurtra"],
    descriptions: {
      es: {
        name: "Blanes - Cala Sant Francesc",
        description: "Navega hasta una de las calas mas bonitas de Blanes. Aguas cristalinas rodeadas de pinos. Ideal para snorkel y bano. Cerca del famoso Jardin Botanico Marimurtra.",
        highlights: ["Cala Sant Francesc", "Jardin Botanico Marimurtra", "Aguas cristalinas", "Zona de snorkel"],
      },
      ca: {
        name: "Blanes - Cala Sant Francesc",
        description: "Navega fins a una de les cales mes boniques de Blanes. Aigues cristallines envoltades de pins. Ideal per a snorkel i bany. A prop del famis Jardi Botanic Marimurtra.",
        highlights: ["Cala Sant Francesc", "Jardi Botanic Marimurtra", "Aigues cristallines", "Zona de snorkel"],
      },
      en: {
        name: "Blanes - Cala Sant Francesc",
        description: "Sail to one of the most beautiful coves in Blanes. Crystal clear waters surrounded by pine trees. Ideal for snorkeling and swimming. Near the famous Marimurtra Botanical Garden.",
        highlights: ["Cala Sant Francesc", "Marimurtra Botanical Garden", "Crystal clear waters", "Snorkeling area"],
      },
      fr: {
        name: "Blanes - Cala Sant Francesc",
        description: "Naviguez vers l'une des plus belles criques de Blanes. Eaux cristallines entourees de pins. Ideal pour le snorkeling et la baignade. Pres du celebre Jardin Botanique Marimurtra.",
        highlights: ["Cala Sant Francesc", "Jardin Botanique Marimurtra", "Eaux cristallines", "Zone de snorkeling"],
      },
      de: {
        name: "Blanes - Cala Sant Francesc",
        description: "Segeln Sie zu einer der schönsten Buchten von Blanes. Kristallklares Wasser umgeben von Pinien. Ideal zum Schnorcheln und Schwimmen. Nahe dem berühmten Botanischen Garten Marimurtra.",
        highlights: ["Cala Sant Francesc", "Botanischer Garten Marimurtra", "Kristallklares Wasser", "Schnorchelgebiet"],
      },
      nl: {
        name: "Blanes - Cala Sant Francesc",
        description: "Vaar naar een van de mooiste baaien van Blanes. Kristalhelder water omringd door pijnbomen. Ideaal voor snorkelen en zwemmen. Dichtbij de beroemde Botanische Tuin Marimurtra.",
        highlights: ["Cala Sant Francesc", "Botanische Tuin Marimurtra", "Kristalhelder water", "Snorkelgebied"],
      },
      it: {
        name: "Blanes - Cala Sant Francesc",
        description: "Naviga verso una delle calette piu belle di Blanes. Acque cristalline circondate da pini. Ideale per snorkeling e nuoto. Vicino al famoso Giardino Botanico Marimurtra.",
        highlights: ["Cala Sant Francesc", "Giardino Botanico Marimurtra", "Acque cristalline", "Zona snorkeling"],
      },
      ru: {
        name: "Бланес - Кала Сан Франческ",
        description: "Плывите к одной из самых красивых бухт Бланеса. Кристально чистые воды в окружении сосен. Идеально для снорклинга и купания. Рядом со знаменитым Ботаническим садом Маримуртра.",
        highlights: ["Кала Сан Франческ", "Ботанический сад Маримуртра", "Кристально чистая вода", "Зона снорклинга"],
      },
    },
  },
  {
    id: "blanes-lloret",
    // About 250 m offshore
    // prettier-ignore
    coordinates: track([
      [41.67367, 2.79852], [41.67314, 2.79772], [41.67277, 2.79509], [41.6724, 2.79461], [41.67206, 2.79459],
      [41.67169, 2.79492], [41.67014, 2.79704], [41.66981, 2.7981], [41.66979, 2.80038], [41.66994, 2.80116],
      [41.67043, 2.80213], [41.67074, 2.80359], [41.67428, 2.80906], [41.67934, 2.81596], [41.68187, 2.8189],
      [41.68284, 2.81964], [41.68373, 2.81988], [41.68484, 2.82086], [41.68697, 2.82387], [41.68772, 2.82577],
      [41.68832, 2.82932], [41.68899, 2.83085], [41.68992, 2.83231], [41.69037, 2.83363], [41.69065, 2.8353],
      [41.69082, 2.83956], [41.69103, 2.84069], [41.69176, 2.84296], [41.69368, 2.8464], [41.69756, 2.85157],
    ]),
    color: "#f59e0b",
    distance: "6.5 km",
    estimatedTime: "45 min",
    difficulty: "easy",
    highlights: ["Lloret de Mar", "Platja de Fenals", "Cala Boadella"],
    descriptions: {
      es: {
        name: "Blanes - Lloret de Mar",
        description: "Ruta clasica por la costa. Navega desde Blanes hasta Lloret de Mar pasando por calas escondidas. Descubre Fenals y Cala Boadella, dos playas imprescindibles.",
        highlights: ["Lloret de Mar", "Platja de Fenals", "Cala Boadella", "Calas escondidas"],
      },
      ca: {
        name: "Blanes - Lloret de Mar",
        description: "Ruta classica per la costa. Navega des de Blanes fins a Lloret de Mar passant per cales amagades. Descobreix Fenals i Cala Boadella, dues platges imprescindibles.",
        highlights: ["Lloret de Mar", "Platja de Fenals", "Cala Boadella", "Cales amagades"],
      },
      en: {
        name: "Blanes - Lloret de Mar",
        description: "Classic coastal route. Sail from Blanes to Lloret de Mar passing by hidden coves. Discover Fenals and Cala Boadella, two must-visit beaches.",
        highlights: ["Lloret de Mar", "Fenals Beach", "Cala Boadella", "Hidden coves"],
      },
      fr: {
        name: "Blanes - Lloret de Mar",
        description: "Route cotiere classique. Naviguez de Blanes a Lloret de Mar en passant par des criques cachees. Decouvrez Fenals et Cala Boadella, deux plages incontournables.",
        highlights: ["Lloret de Mar", "Plage de Fenals", "Cala Boadella", "Criques cachees"],
      },
      de: {
        name: "Blanes - Lloret de Mar",
        description: "Klassische Küstenroute. Segeln Sie von Blanes nach Lloret de Mar vorbei an versteckten Buchten. Entdecken Sie Fenals und Cala Boadella, zwei Strände die man gesehen haben muss.",
        highlights: ["Lloret de Mar", "Strand Fenals", "Cala Boadella", "Versteckte Buchten"],
      },
      nl: {
        name: "Blanes - Lloret de Mar",
        description: "Klassieke kustroute. Vaar van Blanes naar Lloret de Mar langs verborgen baaien. Ontdek Fenals en Cala Boadella, twee stranden die u moet bezoeken.",
        highlights: ["Lloret de Mar", "Fenals Strand", "Cala Boadella", "Verborgen baaien"],
      },
      it: {
        name: "Blanes - Lloret de Mar",
        description: "Percorso costiero classico. Naviga da Blanes a Lloret de Mar passando per calette nascoste. Scopri Fenals e Cala Boadella, due spiagge imperdibili.",
        highlights: ["Lloret de Mar", "Spiaggia Fenals", "Cala Boadella", "Calette nascoste"],
      },
      ru: {
        name: "Бланес - Льорет-де-Мар",
        description: "Классический прибрежный маршрут. Плывите из Бланеса в Льорет-де-Мар мимо скрытых бухт. Откройте для себя Феналс и Кала Боаделья, два обязательных пляжа.",
        highlights: ["Льорет-де-Мар", "Пляж Феналс", "Кала Боаделья", "Скрытые бухты"],
      },
    },
  },
  {
    id: "blanes-tossa",
    // About 250 m offshore
    // prettier-ignore
    coordinates: track([
      [41.67367, 2.79852], [41.67314, 2.79772], [41.67277, 2.79509], [41.6724, 2.79461], [41.67206, 2.79459],
      [41.67169, 2.79492], [41.67014, 2.79704], [41.66981, 2.7981], [41.66979, 2.80038], [41.66994, 2.80116],
      [41.67043, 2.80213], [41.67074, 2.80359], [41.67428, 2.80906], [41.67934, 2.81596], [41.68187, 2.8189],
      [41.68284, 2.81964], [41.68373, 2.81988], [41.68484, 2.82086], [41.68697, 2.82387], [41.68772, 2.82577],
      [41.68832, 2.82932], [41.68899, 2.83085], [41.68992, 2.83231], [41.69037, 2.83363], [41.69072, 2.83625],
      [41.6908, 2.83952], [41.69149, 2.84263], [41.69236, 2.84454], [41.69581, 2.84976], [41.69653, 2.85145],
      [41.69689, 2.85364], [41.69706, 2.85717], [41.69698, 2.85853], [41.69663, 2.85968], [41.69651, 2.86133],
      [41.69661, 2.86828], [41.69688, 2.86997], [41.69745, 2.87124], [41.69764, 2.87258], [41.69828, 2.87387],
      [41.69863, 2.87813], [41.69894, 2.87934], [41.69953, 2.88064], [41.69979, 2.88189], [41.69983, 2.88434],
      [41.69972, 2.88528], [41.69936, 2.88645], [41.69938, 2.8885], [41.70074, 2.89205], [41.70125, 2.89552],
      [41.70164, 2.89702], [41.70216, 2.89789], [41.70282, 2.89959], [41.70482, 2.90253], [41.70561, 2.90458],
      [41.70587, 2.90614], [41.70592, 2.90786], [41.70583, 2.91074], [41.70554, 2.91192], [41.70559, 2.91292],
      [41.70656, 2.9149], [41.70851, 2.91792], [41.70956, 2.92023], [41.7099, 2.9217], [41.71001, 2.92379],
      [41.71033, 2.92574], [41.71194, 2.92975], [41.7126, 2.93341], [41.71342, 2.93534], [41.71439, 2.93664],
      [41.71532, 2.93749], [41.71618, 2.93783], [41.71694, 2.93776], [41.71772, 2.93735], [41.71822, 2.93662],
      [41.71846, 2.9357], [41.71848, 2.93422],
    ]),
    color: "#ef4444",
    distance: "15 km",
    estimatedTime: "30-45 min",
    difficulty: "moderate",
    highlights: ["Tossa de Mar", "Vila Vella", "Cala Giverola"],
    descriptions: {
      es: {
        name: "Blanes - Tossa de Mar",
        description: "Ruta espectacular hasta el pueblo medieval de Tossa de Mar. Navega por acantilados y calas virgenes hasta llegar a la Vila Vella, patrimonio historico de la Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (murallas medievales)", "Cala Giverola", "Acantilados y cuevas"],
      },
      ca: {
        name: "Blanes - Tossa de Mar",
        description: "Ruta espectacular fins al poble medieval de Tossa de Mar. Navega per penya-segats i cales verges fins arribar a la Vila Vella, patrimoni historic de la Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (muralles medievals)", "Cala Giverola", "Penya-segats i coves"],
      },
      en: {
        name: "Blanes - Tossa de Mar",
        description: "Spectacular route to the medieval town of Tossa de Mar. Sail along cliffs and pristine coves to reach the Vila Vella, historic heritage of Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (medieval walls)", "Cala Giverola", "Cliffs and caves"],
      },
      fr: {
        name: "Blanes - Tossa de Mar",
        description: "Route spectaculaire jusqu'au village medieval de Tossa de Mar. Naviguez le long des falaises et criques vierges jusqu'a la Vila Vella, patrimoine historique de la Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (murailles medievales)", "Cala Giverola", "Falaises et grottes"],
      },
      de: {
        name: "Blanes - Tossa de Mar",
        description: "Spektakuläre Route zur mittelalterlichen Stadt Tossa de Mar. Segeln Sie entlang von Klippen und unberührten Buchten zur Vila Vella, dem historischen Erbe der Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (mittelalterliche Mauern)", "Cala Giverola", "Klippen und Höhlen"],
      },
      nl: {
        name: "Blanes - Tossa de Mar",
        description: "Spectaculaire route naar het middeleeuwse stadje Tossa de Mar. Vaar langs kliffen en ongerepte baaien naar de Vila Vella, historisch erfgoed van de Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (middeleeuwse muren)", "Cala Giverola", "Kliffen en grotten"],
      },
      it: {
        name: "Blanes - Tossa de Mar",
        description: "Percorso spettacolare verso il borgo medievale di Tossa de Mar. Naviga lungo scogliere e calette incontaminate fino alla Vila Vella, patrimonio storico della Costa Brava.",
        highlights: ["Tossa de Mar", "Vila Vella (mura medievali)", "Cala Giverola", "Scogliere e grotte"],
      },
      ru: {
        name: "Бланес - Тосса-де-Мар",
        description: "Захватывающий маршрут до средневекового города Тосса-де-Мар. Плывите вдоль скал и нетронутых бухт до Вила-Велья, исторического наследия Коста-Бравы.",
        highlights: ["Тосса-де-Мар", "Вила-Велья (средневековые стены)", "Кала Хиверола", "Скалы и пещеры"],
      },
    },
  },
  {
    id: "costa-brava-tour",
    // Out as blanes-tossa, back about 800 m offshore
    // prettier-ignore
    coordinates: track([
      [41.67367, 2.79852], [41.67314, 2.79772], [41.67277, 2.79509], [41.6724, 2.79461], [41.67206, 2.79459],
      [41.67169, 2.79492], [41.67014, 2.79704], [41.66981, 2.7981], [41.66979, 2.80038], [41.66994, 2.80116],
      [41.67043, 2.80213], [41.67074, 2.80359], [41.67428, 2.80906], [41.67934, 2.81596], [41.68187, 2.8189],
      [41.68284, 2.81964], [41.68373, 2.81988], [41.68484, 2.82086], [41.68697, 2.82387], [41.68772, 2.82577],
      [41.68832, 2.82932], [41.68899, 2.83085], [41.68992, 2.83231], [41.69037, 2.83363], [41.69072, 2.83625],
      [41.6908, 2.83952], [41.69149, 2.84263], [41.69236, 2.84454], [41.69581, 2.84976], [41.69653, 2.85145],
      [41.69689, 2.85364], [41.69706, 2.85717], [41.69698, 2.85853], [41.69663, 2.85968], [41.69651, 2.86133],
      [41.69661, 2.86828], [41.69688, 2.86997], [41.69745, 2.87124], [41.69764, 2.87258], [41.69828, 2.87387],
      [41.69863, 2.87813], [41.69894, 2.87934], [41.69953, 2.88064], [41.69979, 2.88189], [41.6998, 2.88471],
      [41.69932, 2.88703], [41.69945, 2.88885], [41.70061, 2.89158], [41.70134, 2.89599], [41.70164, 2.89702],
      [41.70223, 2.89806], [41.70265, 2.89927], [41.70482, 2.90253], [41.7054, 2.90386], [41.70577, 2.90534],
      [41.70592, 2.90698], [41.70586, 2.91037], [41.70556, 2.91174], [41.70559, 2.91292], [41.70656, 2.9149],
      [41.70851, 2.91792], [41.70956, 2.92023], [41.7099, 2.9217], [41.71001, 2.92379], [41.71033, 2.92574],
      [41.71194, 2.92975], [41.71232, 2.93136], [41.71249, 2.93291], [41.71294, 2.93439], [41.71439, 2.93664],
      [41.7159, 2.93777], [41.71671, 2.9378], [41.71755, 2.93749], [41.71801, 2.93701], [41.71838, 2.93618],
      [41.71794, 2.93602], [41.71794, 2.93714], [41.71775, 2.93795], [41.71623, 2.94049], [41.71594, 2.94138],
      [41.71581, 2.94261], [41.71531, 2.94329], [41.71441, 2.94269], [41.71277, 2.94081], [41.70825, 2.93457],
      [41.70802, 2.93365], [41.70773, 2.9303], [41.70722, 2.92855], [41.70565, 2.92481], [41.70529, 2.92295],
      [41.70512, 2.92057], [41.70483, 2.91949], [41.70436, 2.91849], [41.70272, 2.91605], [41.7012, 2.91295],
      [41.70092, 2.91044], [41.70093, 2.9062], [41.7006, 2.90347], [41.70013, 2.90208], [41.6985, 2.89952],
      [41.69809, 2.89799], [41.69709, 2.89622], [41.69682, 2.895], [41.69656, 2.89184], [41.69608, 2.8904],
      [41.69539, 2.88901], [41.69491, 2.88699], [41.69462, 2.87995], [41.69411, 2.87735], [41.69392, 2.87363],
      [41.69331, 2.87207], [41.69315, 2.87089], [41.69276, 2.87002], [41.69241, 2.86772], [41.69197, 2.86612],
      [41.69169, 2.8552], [41.69116, 2.85081], [41.69051, 2.84872], [41.68815, 2.8451], [41.68783, 2.84413],
      [41.68681, 2.84251], [41.68643, 2.84157], [41.68603, 2.83896], [41.68585, 2.83375], [41.68547, 2.83195],
      [41.68316, 2.82785], [41.67107, 2.81136], [41.6692, 2.80832], [41.66706, 2.80528], [41.6663, 2.80354],
      [41.66605, 2.8017], [41.66514, 2.79964], [41.66503, 2.79884], [41.66514, 2.79781], [41.66543, 2.79712],
      [41.66594, 2.79653], [41.66708, 2.79615], [41.6689, 2.796], [41.67034, 2.79592], [41.67196, 2.79555],
      [41.6727, 2.79565], [41.67308, 2.79753], [41.67367, 2.79852],
    ]),
    color: "#8b5cf6",
    distance: "30 km",
    estimatedTime: "4-6h",
    difficulty: "advanced",
    highlights: ["Tour completo", "Tossa de Mar", "Lloret de Mar", "Calas virgenes"],
    descriptions: {
      es: {
        name: "Tour Costa Brava Completo",
        description: "La experiencia definitiva. Ida y vuelta desde Blanes hasta Tossa de Mar, explorando todas las calas y pueblos de la costa. Requiere dia completo y experiencia de navegacion.",
        highlights: ["Tour completo ida y vuelta", "Todas las calas de la costa", "Tossa de Mar y Lloret", "Paradas para bano y snorkel"],
      },
      ca: {
        name: "Tour Costa Brava Complet",
        description: "L'experiencia definitiva. Anada i tornada des de Blanes fins a Tossa de Mar, explorant totes les cales i pobles de la costa. Requereix dia complet i experiencia de navegacio.",
        highlights: ["Tour complet anada i tornada", "Totes les cales de la costa", "Tossa de Mar i Lloret", "Parades per a bany i snorkel"],
      },
      en: {
        name: "Full Costa Brava Tour",
        description: "The ultimate experience. Round trip from Blanes to Tossa de Mar, exploring all coves and coastal towns. Requires a full day and sailing experience.",
        highlights: ["Full round trip tour", "All coastal coves", "Tossa de Mar and Lloret", "Swimming and snorkeling stops"],
      },
      fr: {
        name: "Tour Costa Brava Complet",
        description: "L'experience ultime. Aller-retour de Blanes a Tossa de Mar, en explorant toutes les criques et villages de la cote. Necessite une journee complete et de l'experience de navigation.",
        highlights: ["Tour complet aller-retour", "Toutes les criques de la cote", "Tossa de Mar et Lloret", "Arrets baignade et snorkeling"],
      },
      de: {
        name: "Vollständige Costa Brava Tour",
        description: "Das ultimative Erlebnis. Hin- und Rückfahrt von Blanes nach Tossa de Mar, alle Buchten und Küstenorte erkunden. Erfordert einen ganzen Tag und Segelerfahrung.",
        highlights: ["Vollständige Hin- und Rücktour", "Alle Küstenbuchten", "Tossa de Mar und Lloret", "Schwimm- und Schnorchelpausen"],
      },
      nl: {
        name: "Volledige Costa Brava Tour",
        description: "De ultieme ervaring. Rondreis van Blanes naar Tossa de Mar, alle baaien en kustplaatsen verkennen. Vereist een volle dag en vaarervaring.",
        highlights: ["Volledige rondreis", "Alle kustbaaien", "Tossa de Mar en Lloret", "Zwem- en snorkelstops"],
      },
      it: {
        name: "Tour Costa Brava Completo",
        description: "L'esperienza definitiva. Andata e ritorno da Blanes a Tossa de Mar, esplorando tutte le calette e i paesi costieri. Richiede una giornata intera e esperienza di navigazione.",
        highlights: ["Tour completo andata e ritorno", "Tutte le calette della costa", "Tossa de Mar e Lloret", "Soste per bagno e snorkeling"],
      },
      ru: {
        name: "Полный тур по Коста-Браве",
        description: "Незабываемый опыт. Круговой маршрут из Бланеса в Тосса-де-Мар с исследованием всех бухт и прибрежных городков. Требуется целый день и опыт навигации.",
        highlights: ["Полный круговой тур", "Все прибрежные бухты", "Тосса-де-Мар и Льорет", "Остановки для купания и снорклинга"],
      },
    },
  },
];
