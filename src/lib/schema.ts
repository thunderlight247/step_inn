import { business } from "@/data/business";

/** GroceryStore / LocalBusiness JSON-LD for Step Inn. */
export function buildLocalBusinessSchema(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["GroceryStore", "LocalBusiness"],
    "@id": `${siteUrl}/#store`,
    name: business.legalName,
    alternateName: business.name,
    description: business.description,
    url: siteUrl,
    image: `${siteUrl}/images/store/storefront.jpg`,
    telephone: business.phones.map((p) => p.tel),
    email: business.email,
    priceRange: "₵",
    currenciesAccepted: "GHS",
    paymentAccepted: "Cash, Mobile Money (MTN MoMo, Telecel Cash, ATMoney), NFC Mobile Payments",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.street}, ${business.address.landmark} (${business.address.floor})`,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.countryCode,
    },
    hasMap: business.mapsUrl,
    sameAs: [business.facebook],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "12:00",
        closes: "22:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: business.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    amenityFeature: business.services.map((service) => ({
      "@type": "LocationFeatureSpecification",
      name: service,
      value: true,
    })),
    department: {
      "@type": "Store",
      name: `${business.name} Electronics`,
      description: business.branchNote,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Near New Lorry Terminal, Off Nkrankwanta Road",
        addressLocality: business.address.locality,
        addressCountry: business.address.countryCode,
      },
    },
  };
}
