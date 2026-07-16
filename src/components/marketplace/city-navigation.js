export const cityNavigationCities = [
  { name: "New York", slug: "new-york" },
  { name: "Los Angeles", slug: "los-angeles" },
  { name: "Chicago", slug: "chicago" },
  { name: "Miami", slug: "miami" },
];

export const cityNavigationCategories = [
  { name: "Hair Salon", slug: "hair-salon", label: "Hair Salons" },
  { name: "Nail Salon", slug: "nail-salon", label: "Nail Salons" },
  { name: "Spa & Massage", slug: "spa-massage", label: "Spas & Massage" },
  { name: "Barber", slug: "barber", label: "Barbers" },
  {
    name: "Facial & Skincare",
    slug: "facial-skincare",
    label: "Facials & Skincare",
  },
  { name: "Makeup Artist", slug: "makeup-artist", label: "Makeup Artists" },
];

export const slugToTitle = (value = "") =>
  String(value)
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

export const getCityBySlug = (slug) =>
  cityNavigationCities.find((city) => city.slug === slug) || {
    name: slugToTitle(slug),
    slug,
  };

export const getCategoryBySlug = (slug) =>
  cityNavigationCategories.find((category) => category.slug === slug) || {
    name: slugToTitle(slug),
    slug,
    label: slugToTitle(slug),
  };
