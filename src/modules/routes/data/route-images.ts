const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const ROUTE_IMAGE_FALLBACK = img("photo-1469474968028-56623f02e42e");

export const ROUTE_COVER_IMAGES: Record<string, string> = {
  "route-kolsai": img("photo-1464822759023-fed622ff2c3b"),
  "route-charyn": img("photo-1509316785289-025f5b846b35"),
  "route-ile-bike": img("photo-1483728642387-6c3bdd6c93e5"),
  "route-burabay-family": img("photo-1441974231531-c6227db76b6e"),
  "route-birds": img("photo-1444464666168-49d633b86797"),
  "route-winter": img("photo-1483664852095-d6cc6870702d"),
  "route-east": img("photo-1501785888041-af3ef285b470"),
  "route-mangystau": img("photo-1473580044384-7ba9967e16a0"),
  "route-aksu": img("photo-1432405972618-c60b0225b8f9"),
  "route-premium": img("photo-1439066615861-d1af74d74000"),
};
