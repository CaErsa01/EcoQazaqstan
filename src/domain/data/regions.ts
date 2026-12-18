import type { LocalizedString } from "@/domain/types";

export type EcoRegion = {
  id: string;
  name: LocalizedString;
  highlights: LocalizedString;
  image: string;
};

const L = (kk: string, ru: string, en: string): LocalizedString => ({ kk, ru, en });

/** Equal ecoregions from the cluster brief. None of them is the site's subject. */
export const ECO_REGIONS: EcoRegion[] = [
  {
    id: "almaty-zhetisu",
    name: L("Алматы және Жетісу", "Алматы и Жетысу", "Almaty & Zhetisu"),
    highlights: L(
      "Көлсай, Шарын, Алтынемел, Іле Алатауы",
      "Кольсай, Чарын, Алтын-Эмель, Иле-Алатау",
      "Kolsai, Charyn, Altyn-Emel, Ile-Alatau"
    ),
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "akmola",
    name: L("Ақмола", "Акмола", "Akmola"),
    highlights: L(
      "Бурабай ұлттық паркі",
      "Национальный парк Бурабай",
      "Burabay National Park"
    ),
    image:
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "east",
    name: L("Шығыс Қазақстан және Абай", "Восточный Казахстан и Абай", "East Kazakhstan & Abai"),
    highlights: L(
      "Катонқарағай, Марқакөл, Батыс Алтай",
      "Катон-Карагай, Маркаколь, Западный Алтай",
      "Katon-Karagay, Markakol, West Altai"
    ),
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mangystau",
    name: L("Маңғыстау", "Мангистау", "Mangystau"),
    highlights: L(
      "Бозжыра, Үстірт, Шерқала, Торыш",
      "Бозжыра, Устюрт, Шеркала, Торыш",
      "Bozjyra, Ustyurt, Sherkala, Torysh"
    ),
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "turkestan-nature",
    name: L("Түркістан облысы", "Туркестанская область", "Turkestan Region"),
    highlights: L(
      "Ақсу-Жабағылы, Сайрам-Өгем, Машат",
      "Аксу-Жабаглы, Сайрам-Угам, Машат",
      "Aksu-Zhabagly, Sairam-Ugam, Mashat"
    ),
    image:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=800&q=80",
  },
];
