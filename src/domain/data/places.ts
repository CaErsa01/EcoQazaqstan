import type {
  Place,
  AudioTrack,
  TouristRoute,
  BookingListing,
  QrContent,
  OfficialInfo,
  LocalizedString,
  Locale,
} from "@/domain/types";

const L = (kk: string, ru: string, en: string): LocalizedString => ({ kk, ru, en });

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

const RULE = L(
  "Белгіленген соқпақтан шықпаңыз, қоқысты өзіңізбен алып кетіңіз, жануарларды үркітпеңіз.",
  "Не сходите с тропы, уносите мусор с собой и не пугайте животных.",
  "Stay on the marked trail, pack out waste, and do not disturb wildlife."
);

export const PLACES: Place[] = [
  {
    id: "kolsai",
    name: L("Көлсай көлдері", "Озёра Кольсай", "Kolsai Lakes"),
    description: L(
      "Алматы облысы. Тау көлдері, жаяу және фототур. " + RULE.kk,
      "Алматинская область. Горные озёра, пешие и фототуры. " + RULE.ru,
      "Almaty Region. Alpine lakes for hiking and photography. " + RULE.en
    ),
    category: "nature",
    latitude: 42.988,
    longitude: 78.32,
    images: [img("photo-1464822759023-fed622ff2c3b")],
    rating: 4.9,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "kolsai",
    audioGuide: ["kolsai-intro"],
  },
  {
    id: "kaindy",
    name: L("Қайыңды көлі", "Озеро Каинды", "Kaindy Lake"),
    description: L(
      "Жетісу. Су астындағы орман. Топ санын шектеп, жағалауды таптамаңыз.",
      "Жетысу. Затопленный лес. Ограничивайте группу и не вытаптывайте берег.",
      "Zhetisu. Submerged forest. Keep groups small and stay off the shoreline."
    ),
    category: "nature",
    latitude: 42.984,
    longitude: 78.466,
    images: [img("photo-1439066615861-d1af74d74000")],
    rating: 4.9,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "kaindy",
    audioGuide: ["kaindy-intro"],
  },
  {
    id: "charyn",
    name: L("Шарын шатқалы", "Чарынский каньон", "Charyn Canyon"),
    description: L(
      "Алматы облысы. Геологиялық және фототур. Каньон ернеуіне жақындамаңыз.",
      "Алматинская область. Геология и фототур. Не подходите к кромке каньона.",
      "Almaty Region. Geology and photo walks. Stay back from the canyon rim."
    ),
    category: "nature",
    latitude: 43.351,
    longitude: 79.081,
    images: [img("photo-1509316785289-025f5b846b35")],
    rating: 4.8,
    openingHours: L("08:00–19:00", "08:00–19:00", "08:00–19:00"),
    qrCode: "charyn",
    audioGuide: ["charyn-intro"],
  },
  {
    id: "altyn-emel",
    name: L("Алтынемел", "Алтын-Эмель", "Altyn-Emel"),
    description: L(
      "Жетісу. Әншіқұм, Ақтау. Шөлейт ландшафт және сирек жануарларды бақылау.",
      "Жетысу. Поющий бархан, Актау. Пустынные ландшафты и наблюдение за редкими животными.",
      "Zhetisu. Singing Dune and Aktau. Desert landscapes and wildlife watching."
    ),
    category: "nature",
    latitude: 43.848,
    longitude: 78.527,
    images: [img("photo-1469854523086-cc02fe5d8800")],
    rating: 4.7,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "altyn-emel",
    audioGuide: [],
  },
  {
    id: "ile-alatau",
    name: L("Іле Алатауы", "Иле-Алатау", "Ile-Alatau"),
    description: L(
      "Алматы маңы. Үлкен Алматы көлі, жаяу және веломаршрут. Қаладан бір күндік шығу.",
      "Рядом с Алматы. Большое Алматинское озеро, пешие и веломаршруты.",
      "Near Almaty. Big Almaty Lake, day hikes and cycling."
    ),
    category: "nature",
    latitude: 43.052,
    longitude: 76.985,
    images: [img("photo-1483728642387-6c3bdd6c93e5")],
    rating: 4.8,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "ile-alatau",
    audioGuide: [],
  },
  {
    id: "alakol",
    name: L("Алакөл", "Алаколь", "Alakol"),
    description: L(
      "Жетісу. Көл жағасы және құстарды бақылау. Ұя салатын жерге жақындамаңыз.",
      "Жетысу. Берег озера и наблюдение за птицами. Не подходите к местам гнездования.",
      "Zhetisu. Lake shore and birding. Stay away from nesting sites."
    ),
    category: "nature",
    latitude: 46.147,
    longitude: 81.858,
    images: [img("photo-1501785888041-af3ef285b470")],
    rating: 4.6,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: "alakol",
    audioGuide: [],
  },
  {
    id: "burabay",
    name: L("Бурабай", "Бурабай", "Burabay"),
    description: L(
      "Ақмола. Орманды-көлді саябақ: жаяу, вело, құс бақылау және қысқы серуен.",
      "Акмола. Лесоозёрный парк: пешие, вело, бердвотчинг и зимние прогулки.",
      "Akmola. Forest-and-lake park: hikes, cycling, birding, and winter walks."
    ),
    category: "nature",
    latitude: 53.083,
    longitude: 70.3,
    images: [img("photo-1441974231531-c6227db76b6e")],
    rating: 4.8,
    openingHours: L("08:00–19:00", "08:00–19:00", "08:00–19:00"),
    qrCode: "burabay",
    audioGuide: ["burabay-intro"],
  },
  {
    id: "okzhetpes",
    name: L("Оқжетпес", "Окжетпес", "Okzhetpes"),
    description: L(
      "Бурабай. Жеңіл жаяу бағыт, отбасы мен танымдық топқа ыңғайлы.",
      "Бурабай. Лёгкий пеший маршрут для семей и учебных групп.",
      "Burabay. An easy walk suited to families and school groups."
    ),
    category: "nature",
    latitude: 53.091,
    longitude: 70.228,
    images: [img("photo-1470071459604-3b5ec3a7fe05")],
    rating: 4.7,
    openingHours: L("08:00–19:00", "08:00–19:00", "08:00–19:00"),
    qrCode: "okzhetpes",
    audioGuide: [],
  },
  {
    id: "katon",
    name: L("Катонқарағай", "Катон-Карагай", "Katon-Karagay"),
    description: L(
      "Шығыс Қазақстан. Алтай ормандары мен жайлау. Көп күндік жаяу тур.",
      "Восточный Казахстан. Алтайские леса и джайляу. Многодневные походы.",
      "East Kazakhstan. Altai forest and summer pastures. Multi-day hiking."
    ),
    category: "nature",
    latitude: 49.172,
    longitude: 85.615,
    images: [img("photo-1469474968028-56623f02e42e")],
    rating: 4.8,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: "katon",
    audioGuide: [],
  },
  {
    id: "markakol",
    name: L("Марқакөл", "Маркаколь", "Markakol"),
    description: L(
      "Абай облысы. Тау көлі және құстар. Қайық пен балық аулау ережесін сақтаңыз.",
      "Область Абай. Горное озеро и птицы. Соблюдайте правила для лодок и рыбалки.",
      "Abai Region. Mountain lake and birds. Follow boat and fishing rules."
    ),
    category: "nature",
    latitude: 48.751,
    longitude: 85.768,
    images: [img("photo-1500530855697-b586d89ba3ee")],
    rating: 4.7,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: "markakol",
    audioGuide: [],
  },
  {
    id: "rakhman",
    name: L("Рахман қайнары", "Рахмановские ключи", "Rakhman Springs"),
    description: L(
      "Шығыс Қазақстан. Тау бұлақтары, қысқа танымдық серуен.",
      "Восточный Казахстан. Горные источники и короткая познавательная прогулка.",
      "East Kazakhstan. Mountain springs and a short nature walk."
    ),
    category: "nature",
    latitude: 50.15,
    longitude: 83.52,
    images: [img("photo-1447752875215-b2761acb3c5d")],
    rating: 4.5,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "bozjyra",
    name: L("Бозжыра", "Бозжыра", "Bozjyra"),
    description: L(
      "Маңғыстау. Бор жынысты шатқал. Жолсыз жүру топырақты бұзады.",
      "Мангистау. Меловой каньон. Движение вне дороги разрушает почву.",
      "Mangystau. Chalk canyon. Driving off-track damages the ground."
    ),
    category: "nature",
    latitude: 43.416,
    longitude: 54.068,
    images: [img("photo-1473580044384-7ba9967e16a0")],
    rating: 4.8,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "bozjyra",
    audioGuide: ["bozjyra-intro"],
  },
  {
    id: "ustyurt",
    name: L("Үстірт қорығы", "Устюртский заповедник", "Ustyurt Reserve"),
    description: L(
      "Маңғыстау. Үстірттің шеті. Кіру қорық режимімен шектеледі.",
      "Мангистау. Чинк Устюрта. Вход ограничен режимом заповедника.",
      "Mangystau. The Ustyurt escarpment. Entry follows reserve rules."
    ),
    category: "nature",
    latitude: 43.3,
    longitude: 54.6,
    images: [img("photo-1473580044384-7ba9967e16a0")],
    rating: 4.6,
    openingHours: L("рұқсатпен", "по разрешению", "by permit"),
    qrCode: "ustyurt",
    audioGuide: [],
  },
  {
    id: "sherkala",
    name: L("Шерқала", "Шеркала", "Sherkala"),
    description: L(
      "Маңғыстау. Жеке тұрған тау. Айналасындағы соқпақпен жүріңіз.",
      "Мангистау. Одиночная гора. Ходите по тропе вокруг неё.",
      "Mangystau. A standalone mountain. Walk the path around it."
    ),
    category: "nature",
    latitude: 44.256,
    longitude: 52.001,
    images: [img("photo-1469854523086-cc02fe5d8800")],
    rating: 4.7,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "sherkala",
    audioGuide: [],
  },
  {
    id: "torysh",
    name: L("Торыш", "Торыш", "Torysh"),
    description: L(
      "Маңғыстау. Шар тастар алқабы. Тастарды жылжытпаңыз және үстіне шықпаңыз.",
      "Мангистау. Долина шаров. Не двигайте камни и не забирайтесь на них.",
      "Mangystau. Valley of stone spheres. Do not move or climb the stones."
    ),
    category: "nature",
    latitude: 44.166,
    longitude: 51.983,
    images: [img("photo-1509316785289-025f5b846b35")],
    rating: 4.6,
    openingHours: L("08:00–18:00", "08:00–18:00", "08:00–18:00"),
    qrCode: "torysh",
    audioGuide: [],
  },
  {
    id: "aksu",
    name: L("Ақсу-Жабағылы", "Аксу-Жабаглы", "Aksu-Zhabagly"),
    description: L(
      "Түркістан облысы. Ең ежелгі қорық. Танымдық соқпақ және сирек өсімдіктер.",
      "Туркестанская область. Старейший заповедник. Учебная тропа и редкие растения.",
      "Turkestan Region. The oldest reserve. A learning trail and rare plants."
    ),
    category: "nature",
    latitude: 42.437,
    longitude: 70.478,
    images: [img("photo-1441974231531-c6227db76b6e")],
    rating: 4.8,
    openingHours: L("09:00–17:00", "09:00–17:00", "09:00–17:00"),
    qrCode: "aksu",
    audioGuide: ["aksu-intro"],
  },
  {
    id: "sayram",
    name: L("Сайрам-Өгем", "Сайрам-Угам", "Sairam-Ugam"),
    description: L(
      "Түркістан облысы. Өгем таулары, жаяу және танымдық тур.",
      "Туркестанская область. Горы Угам, пешие и познавательные туры.",
      "Turkestan Region. The Ugam mountains, hikes and nature lessons."
    ),
    category: "nature",
    latitude: 42.2,
    longitude: 70.4,
    images: [img("photo-1464822759023-fed622ff2c3b")],
    rating: 4.6,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: "sayram",
    audioGuide: [],
  },
  {
    id: "mashat",
    name: L("Машат шатқалы", "Ущелье Машат", "Mashat Canyon"),
    description: L(
      "Түркістан облысы. Сарқырамалар мен шатқал. Су маңында абай болыңыз.",
      "Туркестанская область. Водопады и ущелье. Будьте осторожны у воды.",
      "Turkestan Region. Waterfalls and a canyon. Take care near the water."
    ),
    category: "nature",
    latitude: 42.35,
    longitude: 70.25,
    images: [img("photo-1432405972618-c60b0225b8f9")],
    rating: 4.5,
    openingHours: L("маусымдық", "сезонно", "seasonal"),
    qrCode: "mashat",
    audioGuide: [],
  },
  {
    id: "stay-kolsai",
    name: L("Саты қонақ үйі", "Гостевой дом в Саты", "Saty guesthouse"),
    description: L(
      "Көлсай маңы. Жергілікті отбасы, таңғы ас, гидпен келісу.",
      "У Кольсая. Местная семья, завтрак, можно договориться о гиде.",
      "Near Kolsai. A local family stay with breakfast and guide arrangements."
    ),
    category: "hotel",
    latitude: 43.07,
    longitude: 78.4,
    images: [img("photo-1566073771259-6a8506099945")],
    rating: 4.6,
    openingHours: L("24/7", "24/7", "24/7"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "stay-burabay",
    name: L("Бурабай қонақ үйі", "Гостевой дом Бурабай", "Burabay guesthouse"),
    description: L(
      "Көл маңындағы шағын қонақ үй. Қысқы және жазғы маусым.",
      "Небольшой дом у озера. Зимний и летний сезон.",
      "A small lakeside guesthouse for winter and summer."
    ),
    category: "hotel",
    latitude: 53.08,
    longitude: 70.31,
    images: [img("photo-1551882547-ff40c63fe5fa")],
    rating: 4.5,
    openingHours: L("24/7", "24/7", "24/7"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "stay-zhabagly",
    name: L("Жабағылы қонақ үйі", "Гостевой дом Жабаглы", "Zhabagly guesthouse"),
    description: L(
      "Ақсу-Жабағылы қақпасы. Кешкі ас және қорыққа рұқсат туралы кеңес.",
      "У ворот Аксу-Жабаглы. Ужин и консультация по пропуску в заповедник.",
      "At the Aksu-Zhabagly gate. Dinner and advice on reserve permits."
    ),
    category: "hotel",
    latitude: 42.44,
    longitude: 70.48,
    images: [img("photo-1566073771259-6a8506099945")],
    rating: 4.6,
    openingHours: L("24/7", "24/7", "24/7"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "food-burabay",
    name: L("Бурабай дастарханы", "Дастархан Бурабая", "Burabay table"),
    description: L(
      "Жергілікті ас: бауырсақ, қымыз, балық. Этно-гастрономиялық аялдама.",
      "Местная кухня: баурсаки, кумыс, рыба. Этно-гастрономическая остановка.",
      "Local food: baursak, kumis, and fish. An ethno-gastronomy stop."
    ),
    category: "restaurant",
    latitude: 53.085,
    longitude: 70.312,
    images: [img("photo-1555939594-58d7cb561ad1")],
    rating: 4.4,
    openingHours: L("10:00–21:00", "10:00–21:00", "10:00–21:00"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "food-zhabagly",
    name: L("Жабағылы дастарханы", "Дастархан Жабаглы", "Zhabagly table"),
    description: L(
      "Қорық маңындағы ұлттық ас және қолөнер.",
      "Национальная кухня и ремёсла у заповедника.",
      "National dishes and crafts beside the reserve."
    ),
    category: "restaurant",
    latitude: 42.438,
    longitude: 70.482,
    images: [img("photo-1555939594-58d7cb561ad1")],
    rating: 4.5,
    openingHours: L("10:00–21:00", "10:00–21:00", "10:00–21:00"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "airport-ala",
    name: L("Алматы әуежайы", "Аэропорт Алматы", "Almaty Airport"),
    description: L(
      "Алматы және Жетісу бағыттарына әуе қақпасы.",
      "Воздушные ворота Алматы и Жетысу.",
      "Air gateway for Almaty and Zhetisu."
    ),
    category: "transport",
    latitude: 43.352,
    longitude: 77.04,
    images: [img("photo-1436491865332-7a61a109cc05")],
    rating: 4.3,
    openingHours: L("24/7", "24/7", "24/7"),
    qrCode: null,
    audioGuide: [],
  },
  {
    id: "airport-nqz",
    name: L("Астана әуежайы", "Аэропорт Астаны", "Astana Airport"),
    description: L(
      "Бурабай бағытына ең ыңғайлы әуе қақпасы.",
      "Самый удобный воздушный вход для поездки в Бурабай.",
      "The practical air gateway for Burabay."
    ),
    category: "transport",
    latitude: 51.022,
    longitude: 71.467,
    images: [img("photo-1436491865332-7a61a109cc05")],
    rating: 4.4,
    openingHours: L("24/7", "24/7", "24/7"),
    qrCode: null,
    audioGuide: [],
  },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: "kolsai-intro",
    placeId: "kolsai",
    type: "intro",
    title: L("Көлсай", "Кольсай", "Kolsai"),
    durationSec: 180,
    transcript: L(
      "Көлсай — Іле Алатауының шығысындағы үш көл. Соқпақта қалыңыз.",
      "Кольсай — три озера на востоке Иле-Алатау. Оставайтесь на тропе.",
      "Kolsai is three lakes in the eastern Ile-Alatau. Stay on the trail."
    ),
    locale: "kk",
  },
  {
    id: "kaindy-intro",
    placeId: "kaindy",
    type: "intro",
    title: L("Қайыңды", "Каинды", "Kaindy"),
    durationSec: 150,
    transcript: L(
      "Қайыңды — су басқан шыршалы көл. Жағалауды аяңыз.",
      "Каинды — затопленный еловый лес. Берегите берег.",
      "Kaindy is a flooded spruce lake. Protect the shore."
    ),
    locale: "kk",
  },
  {
    id: "charyn-intro",
    placeId: "charyn",
    type: "intro",
    title: L("Шарын", "Чарын", "Charyn"),
    durationSec: 160,
    transcript: L(
      "Шарын — шөгінді жыныстан тұратын шатқал. Ернеуден аулақ жүріңіз.",
      "Чарын — каньон из осадочных пород. Держитесь дальше от кромки.",
      "Charyn is a sedimentary canyon. Keep away from the rim."
    ),
    locale: "ru",
  },
  {
    id: "burabay-intro",
    placeId: "burabay",
    type: "intro",
    title: L("Бурабай", "Бурабай", "Burabay"),
    durationSec: 170,
    transcript: L(
      "Бурабай — қарағайлы орман мен көлдер. Қоқысты арнайы орынға салыңыз.",
      "Бурабай — сосновый лес и озёра. Складывайте мусор в отведённые места.",
      "Burabay is pine forest and lakes. Use the waste points."
    ),
    locale: "kk",
  },
  {
    id: "bozjyra-intro",
    placeId: "bozjyra",
    type: "intro",
    title: L("Бозжыра", "Бозжыра", "Bozjyra"),
    durationSec: 140,
    transcript: L(
      "Бозжыра — бор шатқалы. Тек белгіленген жолмен жүріңіз.",
      "Бозжыра — меловой каньон. Двигайтесь только по отмеченной дороге.",
      "Bozjyra is a chalk canyon. Use only the marked track."
    ),
    locale: "kk",
  },
  {
    id: "aksu-intro",
    placeId: "aksu",
    type: "intro",
    title: L("Ақсу-Жабағылы", "Аксу-Жабаглы", "Aksu-Zhabagly"),
    durationSec: 190,
    transcript: L(
      "Ақсу-Жабағылы — 1926 жылдан бергі қорық. Өсімдік жұлуға болмайды.",
      "Аксу-Жабаглы — заповедник с 1926 года. Не срывайте растения.",
      "Aksu-Zhabagly has been a reserve since 1926. Do not pick plants."
    ),
    locale: "en",
  },
];

export const TOURIST_ROUTES: TouristRoute[] = [
  {
    id: "route-kolsai",
    preset: "1-day",
    title: L("Көлсай және Қайыңды", "Кольсай и Каинды", "Kolsai and Kaindy"),
    description: L(
      "Алматы және Жетісу. Бір күндік көл маршруты, гидпен.",
      "Алматы и Жетысу. Однодневный озёрный маршрут с гидом.",
      "Almaty and Zhetisu. A one-day lake route with a guide."
    ),
    durationHours: 10,
    totalWalkKm: 8,
    difficulty: "moderate",
    tags: ["hike", "photo", "popular", "almaty"],
    stops: [
      { placeId: "kolsai", order: 1, durationMin: 180, transportMode: "walk" },
      { placeId: "kaindy", order: 2, durationMin: 120, transportMode: "car" },
    ],
  },
  {
    id: "route-charyn",
    preset: "1-day",
    title: L("Шарын шатқалы", "Чарынский каньон", "Charyn Canyon"),
    description: L(
      "Алматы облысы. Жеңіл геологиялық серуен.",
      "Алматинская область. Лёгкая геологическая прогулка.",
      "Almaty Region. An easy geology walk."
    ),
    durationHours: 8,
    totalWalkKm: 6,
    difficulty: "easy",
    tags: ["hike", "photo", "almaty"],
    stops: [{ placeId: "charyn", order: 1, durationMin: 180, transportMode: "walk" }],
  },
  {
    id: "route-ile-bike",
    preset: "budget",
    title: L("Іле Алатауы — вело", "Иле-Алатау — вело", "Ile-Alatau by bike"),
    description: L(
      "Алматы маңындағы бюджеттік бір күн. Велосипед тек келісілген жолда.",
      "Бюджетный день у Алматы. Велосипед только по согласованной дороге.",
      "A low-cost day near Almaty. Cycle only on the agreed track."
    ),
    durationHours: 6,
    totalWalkKm: 18,
    difficulty: "moderate",
    tags: ["bike", "budget", "almaty"],
    stops: [{ placeId: "ile-alatau", order: 1, durationMin: 240, transportMode: "walk" }],
  },
  {
    id: "route-burabay-family",
    preset: "family",
    title: L("Бурабай отбасымен", "Бурабай с семьёй", "Burabay with family"),
    description: L(
      "Ақмола. Жеңіл соқпақ, көл және жергілікті ас.",
      "Акмола. Лёгкая тропа, озеро и местная еда.",
      "Akmola. An easy trail, the lake, and a local meal."
    ),
    durationHours: 6,
    totalWalkKm: 5,
    difficulty: "easy",
    tags: ["family", "hike", "gastro", "akmola"],
    stops: [
      { placeId: "burabay", order: 1, durationMin: 90, transportMode: "walk" },
      { placeId: "okzhetpes", order: 2, durationMin: 90, transportMode: "walk" },
      { placeId: "food-burabay", order: 3, durationMin: 60, transportMode: "walk" },
    ],
  },
  {
    id: "route-birds",
    preset: "religious",
    title: L("Бурабайда құс бақылау", "Бёрдвотчинг в Бурабае", "Birding at Burabay"),
    description: L(
      "Ақмола. Тыныш бақылау. Ұяға жақындауға және қатты дыбысқа болмайды.",
      "Акмола. Тихое наблюдение. Нельзя подходить к гнёздам и шуметь.",
      "Akmola. Quiet watching. No approaching nests and no loud noise."
    ),
    durationHours: 4,
    totalWalkKm: 3,
    difficulty: "easy",
    tags: ["birds", "religious", "akmola"],
    stops: [{ placeId: "burabay", order: 1, durationMin: 150, transportMode: "walk" }],
  },
  {
    id: "route-winter",
    preset: "night",
    title: L("Бурабай қыста", "Бурабай зимой", "Burabay in winter"),
    description: L(
      "Ақмола. Қарлы орман. Ауа райы нашарласа маршрут тоқтайды.",
      "Акмола. Заснеженный лес. При плохой погоде маршрут останавливают.",
      "Akmola. A snowy forest walk. The route stops if the weather turns."
    ),
    durationHours: 3,
    totalWalkKm: 3,
    difficulty: "moderate",
    tags: ["winter", "akmola"],
    stops: [
      { placeId: "burabay", order: 1, durationMin: 120, transportMode: "walk" },
      { placeId: "stay-burabay", order: 2, durationMin: 60, transportMode: "walk" },
    ],
  },
  {
    id: "route-east",
    preset: "2-day",
    title: L("Катонқарағай және Марқакөл", "Катон-Карагай и Маркаколь", "Katon-Karagay and Markakol"),
    description: L(
      "Шығыс Қазақстан және Абай. Екі күндік Алтай маршруты.",
      "Восточный Казахстан и Абай. Двухдневный алтайский маршрут.",
      "East Kazakhstan and Abai. A two-day Altai route."
    ),
    durationHours: 16,
    totalWalkKm: 12,
    difficulty: "hard",
    tags: ["hike", "east"],
    stops: [
      { placeId: "katon", order: 1, durationMin: 300, transportMode: "car" },
      { placeId: "markakol", order: 2, durationMin: 240, transportMode: "car" },
    ],
  },
  {
    id: "route-mangystau",
    preset: "historical",
    title: L("Маңғыстау ландшафты", "Ландшафты Мангистау", "Mangystau landscapes"),
    description: L(
      "Бозжыра, Шерқала, Торыш. Танымдық геологиялық тур.",
      "Бозжыра, Шеркала, Торыш. Познавательный геологический тур.",
      "Bozjyra, Sherkala, and Torysh. A learning geology tour."
    ),
    durationHours: 12,
    totalWalkKm: 6,
    difficulty: "moderate",
    tags: ["historical", "photo", "mangystau"],
    stops: [
      { placeId: "bozjyra", order: 1, durationMin: 120, transportMode: "car" },
      { placeId: "sherkala", order: 2, durationMin: 90, transportMode: "car" },
      { placeId: "torysh", order: 3, durationMin: 90, transportMode: "car" },
    ],
  },
  {
    id: "route-aksu",
    preset: "family",
    title: L("Ақсу-Жабағылы сабағы", "Урок в Аксу-Жабаглы", "A lesson at Aksu-Zhabagly"),
    description: L(
      "Түркістан облысы. Мектеп пен отбасыға арналған танымдық маршрут және дастархан.",
      "Туркестанская область. Познавательный маршрут для школы и семьи, затем дастархан.",
      "Turkestan Region. A learning route for schools and families, then a local meal."
    ),
    durationHours: 7,
    totalWalkKm: 4,
    difficulty: "easy",
    tags: ["family", "education", "gastro", "turkestan"],
    stops: [
      { placeId: "aksu", order: 1, durationMin: 150, transportMode: "walk" },
      { placeId: "mashat", order: 2, durationMin: 90, transportMode: "car" },
      { placeId: "food-zhabagly", order: 3, durationMin: 60, transportMode: "car" },
    ],
  },
];

export const BOOKING_LISTINGS: BookingListing[] = [
  {
    id: "stay-kolsai-book",
    type: "hotel",
    name: L("Саты қонақ үйі", "Гостевой дом в Саты", "Saty guesthouse"),
    description: L("Көлсай маңы, таңғы ас", "У Кольсая, завтрак", "Near Kolsai, breakfast"),
    pricePerNight: 18000,
    rating: 4.6,
    reviewCount: 86,
    location: L("Алматы облысы, Саты", "Алматинская область, Саты", "Almaty Region, Saty"),
    lat: 43.07,
    lng: 78.4,
    images: [img("photo-1566073771259-6a8506099945")],
    amenities: [L("Таңғы ас", "Завтрак", "Breakfast")],
    cancellationPolicy: L("48 сағат бұрын", "За 48 часов", "48 hours before"),
    includedServices: [L("Таңғы ас", "Завтрак", "Breakfast")],
    availability: generateAvailability(14),
  },
  {
    id: "stay-burabay-book",
    type: "hotel",
    name: L("Бурабай қонақ үйі", "Гостевой дом Бурабай", "Burabay guesthouse"),
    description: L("Көл жағасы", "У озера", "By the lake"),
    pricePerNight: 22000,
    rating: 4.5,
    reviewCount: 140,
    location: L("Ақмола, Бурабай", "Акмола, Бурабай", "Akmola, Burabay"),
    lat: 53.08,
    lng: 70.31,
    images: [img("photo-1551882547-ff40c63fe5fa")],
    amenities: [L("Тұрақ", "Парковка", "Parking")],
    cancellationPolicy: L("48 сағат бұрын", "За 48 часов", "48 hours before"),
    includedServices: [],
    availability: generateAvailability(14),
  },
  {
    id: "exc-kolsai",
    type: "excursion",
    name: L("Көлсай гидпен", "Кольсай с гидом", "Kolsai with a guide"),
    description: L("Шағын топ, экоереже", "Малая группа, экоправила", "Small group, eco-rules"),
    pricePerPerson: 25000,
    durationHours: 10,
    rating: 4.9,
    reviewCount: 210,
    location: L("Алматы облысы", "Алматинская область", "Almaty Region"),
    lat: 42.988,
    lng: 78.32,
    images: [img("photo-1464822759023-fed622ff2c3b")],
    amenities: [],
    cancellationPolicy: L("24 сағат", "24 часа", "24 hours"),
    includedServices: [L("Гид", "Гид", "Guide")],
    availability: generateAvailability(21),
  },
  {
    id: "guide-kk",
    type: "guide",
    name: L("Қазақша экогид", "Экогид на казахском", "Kazakh-speaking eco-guide"),
    description: L("Кез келген өңір, шағын топ", "Любой регион, малая группа", "Any region, small group"),
    pricePerPerson: 20000,
    durationHours: 8,
    rating: 4.8,
    reviewCount: 64,
    location: L("Қазақстан", "Казахстан", "Kazakhstan"),
    lat: 48.2,
    lng: 66.9,
    images: [img("photo-1526778548025-fa2faacdce40")],
    amenities: [],
    cancellationPolicy: L("24 сағат", "24 часа", "24 hours"),
    includedServices: [L("Экоереже нұсқаулығы", "Инструктаж по экоправилам", "Eco-rules briefing")],
    availability: generateAvailability(21),
  },
];

function generateAvailability(days: number) {
  const out: { date: string; slots: number }[] = [];
  const base = new Date();
  for (let i = 0; i < days; i++) {
    const d = new Date(base);
    d.setDate(d.getDate() + i);
    out.push({
      date: d.toISOString().split("T")[0],
      slots: (i % 6) + 3,
    });
  }
  return out;
}

const QR_HISTORY: Record<string, LocalizedString> = {
  kolsai: L(
    "Көлсай көлдері ұлттық паркі Алматы облысында. Төменгі, орта және жоғарғы көлге белгіленген соқпақпен шығады.",
    "Национальный парк «Көлсай көлдері» в Алматинской области. К озёрам ведут отмеченные тропы.",
    "Kolsai Lakes National Park is in Almaty Region. Marked trails lead to the lower, middle, and upper lakes."
  ),
  kaindy: L(
    "Қайыңды — 1911 жылғы жер сілкінісінен кейін пайда болған көл. Жағалаудағы топырақты аялаңыз.",
    "Каинды возникло после землетрясения 1911 года. Берегите почву на берегу.",
    "Kaindy formed after the 1911 earthquake. Protect the soil on the shore."
  ),
  charyn: L(
    "Шарын шатқалы шөгінді жыныстан қаланған. Ең танымал бөлігі — Аңшықтар алқабы.",
    "Чарынский каньон сложен осадочными породами. Самая известная часть — Долина замков.",
    "Charyn Canyon is cut into sedimentary rock. The best-known section is the Valley of Castles."
  ),
  burabay: L(
    "Бурабай — Ақмоладағы ұлттық парк. Орман, көл және жартас бір маршрутта кездеседі.",
    "Бурабай — национальный парк в Акмолинской области. Лес, озеро и скалы на одном маршруте.",
    "Burabay is a national park in Akmola. Forest, lake, and rock sit on one route."
  ),
  bozjyra: L(
    "Бозжыра — Маңғыстаудағы бор шатқал. Көлік тек белгіленген ізбен жүреді.",
    "Бозжыра — меловой каньон в Мангистау. Транспорт идёт только по отмеченному следу.",
    "Bozjyra is a chalk canyon in Mangystau. Vehicles stay on the marked track."
  ),
  aksu: L(
    "Ақсу-Жабағылы 1926 жылы құрылған. Қорыққа кіру рұқсат пен гид тәртібімен өтеді.",
    "Аксу-Жабаглы создан в 1926 году. Вход по разрешению и с соблюдением правил гида.",
    "Aksu-Zhabagly was founded in 1926. Entry is by permit and with the guide's rules."
  ),
};

export const QR_CONTENT: Record<string, QrContent> = Object.fromEntries(
  PLACES.filter((p) => p.qrCode).map((p) => [
    p.id,
    {
      placeId: p.id,
      summary: p.description,
      history: QR_HISTORY[p.id] ?? p.description,
      gallery: p.images,
      audioGuide: p.audioGuide,
    },
  ])
);

export const OFFICIAL_INFO: OfficialInfo[] = [
  {
    id: "rules",
    category: "safety",
    title: L("Экоереже", "Экоправила", "Eco-rules"),
    body: L(
      "Соқпақтан шықпаңыз. Қоқысты алып кетіңіз. Өсімдік жұлып, тас жылжытпаңыз. Жануарды тамақтандырмаңыз.",
      "Не сходите с тропы. Уносите мусор. Не рвите растения и не двигайте камни. Не кормите животных.",
      "Stay on the trail. Pack out waste. Do not pick plants or move stones. Do not feed animals."
    ),
    source: L("Экотуризм кластері", "Экотуристический кластер", "Ecotourism cluster"),
    lastUpdated: "2026-05-01",
  },
  {
    id: "season",
    category: "weather",
    title: L("Маусым", "Сезон", "Season"),
    body: L(
      "Тау көлдері: мамыр–қыркүйек. Бурабай: жыл бойы, қыста бөлек маршрут. Маңғыстау: көктем мен күз ыңғайлы.",
      "Горные озёра: май–сентябрь. Бурабай: круглый год, зимой отдельный маршрут. Мангистау удобнее весной и осенью.",
      "Mountain lakes: May–September. Burabay: year-round, with a separate winter route. Mangystau is easier in spring and autumn."
    ),
    source: L("Ұлттық парктер", "Национальные парки", "National parks"),
    lastUpdated: "2026-05-01",
  },
  {
    id: "safety",
    category: "safety",
    title: L("Қауіпсіздік", "Безопасность", "Safety"),
    body: L(
      "Жедел көмек: 112. Тауда ауа райы тез өзгереді. Топ жетекшісінде байланыс және дәрі қобдишасы болуы керек.",
      "Экстренная помощь: 112. В горах погода меняется быстро. У ведущего должны быть связь и аптечка.",
      "Emergency: 112. Mountain weather changes quickly. The lead guide needs a phone and a first-aid kit."
    ),
    source: L("Төтенше жағдайлар", "Чрезвычайные службы", "Emergency services"),
    lastUpdated: "2026-05-20",
  },
  {
    id: "transport",
    category: "transport",
    title: L("Қалай жетуге болады", "Как добраться", "How to get there"),
    body: L(
      "Алматы және Жетісу — Алматы әуежайы. Бурабай — Астана әуежайы, одан әрі көлік. Маңғыстау — Ақтау. Оңтүстік қорықтар — Шымкент немесе Түркістан.",
      "Алматы и Жетысу — аэропорт Алматы. Бурабай — аэропорт Астаны, далее трансфер. Мангистау — Актау. Южные заповедники — Шымкент или Туркестан.",
      "Almaty and Zhetisu use Almaty Airport. Burabay uses Astana Airport plus a transfer. Mangystau uses Aktau. The southern reserves use Shymkent or Turkestan."
    ),
    source: L("Көлік", "Транспорт", "Transport"),
    lastUpdated: "2026-04-15",
  },
];

export const DEFAULT_REVIEWS: {
  id: string;
  placeId: string;
  author: string;
  rating: number;
  text: string;
  helpful: number;
  createdAt: string;
  verified?: boolean;
}[] = [];

export function getPlaceById(id: string) {
  return PLACES.find((p) => p.id === id);
}

export function getLocalized(obj: LocalizedString, locale: Locale): string {
  return obj[locale] ?? obj.kk;
}
