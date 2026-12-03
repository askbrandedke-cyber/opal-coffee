import { DAYS, siteConfig, siteUrl, socialLinks } from "@/content/site";

/**
 * schema.org CafeOrCoffeeShop. Only verified facts are emitted:
 * no ratings, no reviews, and hours/phone only once they are set in content/site.ts.
 */
export function localBusinessJsonLd() {
  const url = siteUrl();
  const { location: l } = siteConfig;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["CafeOrCoffeeShop", "Restaurant"],
    "@id": `${url}/#cafe`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    url,
    image: [`${url}/opengraph-image`, `${url}/images/opal/food/steak-and-eggs.webp`, `${url}/images/opal/offers/chicken-cheese-burger-combo.webp`],
    servesCuisine: ["Coffee", "Halal", "Breakfast", "Kenyan", "Pizza", "Burgers", "Cakes & pastries"],
    paymentAccepted: "M-Pesa, Visa, Mastercard",
    logo: `${url}/images/opal/branding/logo.png`,
    priceRange: "KES 50 – 3,800",
    hasMenu: `${url}/menu`,
    currenciesAccepted: siteConfig.currency,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.streetAddress,
      addressLocality: l.locality,
      addressRegion: l.region,
      addressCountry: l.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: l.lat, longitude: l.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lng}`,
    menu: `${url}/menu`,
  };
  if (siteConfig.phone) data.telephone = siteConfig.phone;
  if (siteConfig.email) data.email = siteConfig.email;
  if (socialLinks.length) data.sameAs = socialLinks.map((s) => s.url);
  const spec = DAYS.flatMap((d) => {
    const h = siteConfig.hours[d];
    return h && h !== "closed" ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: `https://schema.org/${d}`, opens: h.open, closes: h.close }] : [];
  });
  if (spec.length) data.openingHoursSpecification = spec;
  return data;
}
