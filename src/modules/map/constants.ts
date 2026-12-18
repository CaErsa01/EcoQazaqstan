import type { PlaceCategory } from "@/domain/types";
import type { LatLng, MapLayerId } from "./types";

/** Geographic center of Kazakhstan — the map covers the whole country. */
export const TURKESTAN_CENTER: LatLng = { lat: 48.2, lng: 66.9 };

export const TURKESTAN_DEFAULT_ZOOM = 5;

/** Country bounds so every ecoregion stays on the map. */
export const TURKESTAN_BOUNDS = {
  north: 55.5,
  south: 40.5,
  east: 87.5,
  west: 46.4,
};

export const TOURISM_RADIUS_KM = 2200;

export const CATEGORY_TO_LAYER: Record<PlaceCategory, MapLayerId> = {
  sacred: "historical",
  historical: "historical",
  museum: "historical",
  nature: "historical",
  hotel: "stay",
  restaurant: "food",
  market: "food",
  transport: "transport",
  event: "events",
};

export const LAYER_LABELS: Record<MapLayerId, { kk: string; ru: string; en: string }> = {
  historical: { kk: "Табиғат", ru: "Природа", en: "Nature" },
  food: { kk: "Тамақ", ru: "Еда", en: "Food" },
  stay: { kk: "Қонақ үй", ru: "Проживание", en: "Stay" },
  transport: { kk: "Көлік", ru: "Транспорт", en: "Transport" },
  events: { kk: "Іс-шара", ru: "События", en: "Events" },
  services: { kk: "Қызмет", ru: "Сервисы", en: "Services" },
};

export const MARKER_COLORS: Record<MapLayerId, string> = {
  historical: "#C69C55",
  food: "#E74C3C",
  stay: "#3498DB",
  transport: "#7F8C8D",
  events: "#9B59B6",
  services: "#0D7377",
};

export const DEFAULT_LAYERS: Record<MapLayerId, boolean> = {
  historical: true,
  food: true,
  stay: true,
  transport: true,
  events: true,
  services: true,
};
