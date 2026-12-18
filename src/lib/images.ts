import { PLACES } from "@/domain/data/places";

/** Local Turkestan photos — one unique image per homepage card */
const H = (file: string) => `/images/home/${file}`;

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1800&q=80";

/** Service cards on the homepage (7 with photos) */
export const FEATURE_IMAGES: Record<string, string> = {
  map: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80",
  routes: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  booking: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  ai: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
};

/** Destination row on the homepage (5 cards) */
export const PLACE_IMAGES: Record<string, string> = {
  yasawi: H("01-yasawi.jpg"),
  hazret: H("10-hazret-crop.jpg"),
  arystan: H("04-arystan.jpg"),
  otyrar: H("05-otyrar-air.jpg"),
  karavan: H("07-karavan.jpg"),
  museum: H("01-yasawi.jpg"),
  bazaar: H("07-karavan.jpg"),
  "hotel-yassawi": H("02-yasawi-alt.jpg"),
  "restaurant-dastarkhan": H("04-arystan.jpg"),
  station: H("05-otyrar-air.jpg"),
  "turkestan-airport": H("06-otyrar-ground.jpg"),
  "nauryz-fest": H("03-rabiya.jpg"),
};

export function placeImageUrl(placeId: string): string {
  const place = PLACES.find((item) => item.id === placeId);
  if (place?.images[0]) return place.images[0];
  return PLACE_IMAGES[placeId] ?? H("08-silkroad.jpg");
}

export function featureImage(id: string): string {
  return FEATURE_IMAGES[id] ?? H("08-silkroad.jpg");
}
