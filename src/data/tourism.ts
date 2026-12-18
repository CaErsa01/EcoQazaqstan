export type MapPin = {
  id: string;
  name: Record<"kk" | "ru" | "en", string>;
  lat: number;
  lng: number;
  type: "sacred" | "museum" | "nature" | "market";
};

export const MAP_PINS: MapPin[] = [
  {
    id: "kolsai",
    name: { kk: "Көлсай көлдері", ru: "Озёра Кольсай", en: "Kolsai Lakes" },
    lat: 42.988,
    lng: 78.32,
    type: "nature",
  },
  {
    id: "charyn",
    name: { kk: "Шарын шатқалы", ru: "Чарынский каньон", en: "Charyn Canyon" },
    lat: 43.351,
    lng: 79.081,
    type: "nature",
  },
  {
    id: "burabay",
    name: { kk: "Бурабай", ru: "Бурабай", en: "Burabay" },
    lat: 53.083,
    lng: 70.3,
    type: "nature",
  },
  {
    id: "katon",
    name: { kk: "Катонқарағай", ru: "Катон-Карагай", en: "Katon-Karagay" },
    lat: 49.172,
    lng: 85.615,
    type: "nature",
  },
  {
    id: "bozjyra",
    name: { kk: "Бозжыра", ru: "Бозжыра", en: "Bozjyra" },
    lat: 43.416,
    lng: 54.068,
    type: "nature",
  },
  {
    id: "aksu",
    name: { kk: "Ақсу-Жабағылы", ru: "Аксу-Жабаглы", en: "Aksu-Zhabagly" },
    lat: 42.437,
    lng: 70.478,
    type: "nature",
  },
];

export const ROUTES = [
  {
    id: "kolsai",
    duration: { kk: "1 күн", ru: "1 день", en: "1 day" },
    title: {
      kk: "Көлсай және Қайыңды",
      ru: "Кольсай и Каинды",
      en: "Kolsai and Kaindy",
    },
    stops: ["kolsai"],
    type: "nature" as const,
  },
  {
    id: "burabay",
    duration: { kk: "1 күн", ru: "1 день", en: "1 day" },
    title: {
      kk: "Бурабай отбасымен",
      ru: "Бурабай с семьёй",
      en: "Burabay with family",
    },
    stops: ["burabay"],
    type: "nature" as const,
  },
  {
    id: "mangystau",
    duration: { kk: "1 күн", ru: "1 день", en: "1 day" },
    title: {
      kk: "Маңғыстау ландшафты",
      ru: "Ландшафты Мангистау",
      en: "Mangystau landscapes",
    },
    stops: ["bozjyra"],
    type: "nature" as const,
  },
];

export const DESTINATIONS = [
  {
    id: "yasawi",
    image:
      "https://images.unsplash.com/photo-1587974922339-957f8180e1da?w=800&q=80",
    tag: "UNESCO",
  },
  {
    id: "karavan",
    image:
      "https://images.unsplash.com/photo-1590073242678-70eeabfc5585?w=800&q=80",
    tag: "History",
  },
  {
    id: "otyrar",
    image:
      "https://images.unsplash.com/photo-1564760055776-d263ef8f40a7?w=800&q=80",
    tag: "Archaeology",
  },
  {
    id: "arystan",
    image:
      "https://images.unsplash.com/photo-1580418821901-f9271fd8dad8?w=800&q=80",
    tag: "Pilgrimage",
  },
];

export const HOTELS = [
  {
    id: "yassawi",
    stars: 4,
    price: 18000,
    rating: 4.8,
  },
  {
    id: "plaza",
    stars: 3,
    price: 12000,
    rating: 4.5,
  },
  {
    id: "silk",
    stars: 3,
    price: 8500,
    rating: 4.6,
  },
];

export const EXCURSIONS = [
  { id: "classic", price: 15000, duration: 4 },
  { id: "full", price: 35000, duration: 16 },
  { id: "vip", price: 52000, duration: 24 },
];

export const QR_OBJECTS = [
  { id: "yasawi", hours: "09:00–19:00" },
  { id: "hazret", hours: "05:00–22:00" },
  { id: "museum", hours: "10:00–18:00" },
];

export const AUDIO_TRACKS = [
  { id: "kolsai", duration: "3:00" },
  { id: "burabay", duration: "2:50" },
  { id: "bozjyra", duration: "2:20" },
  { id: "aksu", duration: "3:10" },
];

export const EVENTS = [
  {
    id: "1",
    date: "2026-06-15",
    title: { kk: "Наурыз фестивалі", ru: "Фестиваль Наурыз", en: "Nauryz Festival" },
  },
  {
    id: "2",
    date: "2026-07-20",
    title: {
      kk: "Жібек жолы форумы",
      ru: "Форум Шёлкового пути",
      en: "Silk Road Forum",
    },
  },
  {
    id: "3",
    date: "2026-08-10",
    title: {
      kk: "Сәулет фестивалі",
      ru: "Фестиваль архитектуры",
      en: "Architecture Festival",
    },
  },
];

export const OFFERS = [
  {
    id: "1",
    discount: 20,
    title: {
      kk: "2 күндік тур — 20% жеңілдік",
      ru: "2-дневный тур — скидка 20%",
      en: "2-day tour — 20% off",
    },
  },
  {
    id: "2",
    discount: 15,
    title: {
      kk: "Қонақ үй + экскурсия пакеті",
      ru: "Пакет отель + экскурсия",
      en: "Hotel + excursion bundle",
    },
  },
];

export const STATS = [
  { key: "visitors", value: 1200000, suffix: "+" },
  { key: "sites", value: 12, suffix: "" },
  { key: "rating", value: 4.9, suffix: "", decimals: 1 },
  { key: "guides", value: 45, suffix: "+" },
];
