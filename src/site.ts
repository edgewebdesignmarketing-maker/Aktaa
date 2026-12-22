/** Everything specific to this practice. Swap this file (and the tokens in styles.css) for the next lead. */
export const site = {
  name: "Ordination Dr. Aktaa Ghazwan",
  /** Non-breaking spaces keep the name on one line. */
  doctor: "Dr.\u00a0Aktaa\u00a0Ghazwan",
  h1: ["Zahnarzt in", "Wien Wieden"],
  street: "Wiedner Hauptstraße 64",
  postalCode: "1040",
  city: "Wien",
  phone: "01 5866292",
  phoneHref: "tel:+4315866292",
  /** From the Google Business Profile. Update both together. */
  rating: { value: 4.3, count: 163 },
  /** The profile screenshot only shows "closes 6 pm" for one day. */
  hours: "[Öffnungszeiten Mo–Fr]",
  title: "Zahnarzt 1040 Wien | Ordination Dr. Aktaa Ghazwan",
  description:
    "Zahnarzt in Wien Wieden: Ordination Dr. Aktaa Ghazwan, Wiedner Hauptstraße 64, 1040 Wien. Jetzt anrufen und Termin vereinbaren: 01 5866292.",
};

const mapsQuery = encodeURIComponent(
  `Ordination Dr.Aktaa Ghazwan, ${site.street}, ${site.postalCode} ${site.city}`,
);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const profileUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  telephone: "+43 1 5866292",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "AT",
  },
  areaServed: "1040 Wien",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
  },
};
