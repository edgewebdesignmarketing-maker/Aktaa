/** Facts about the practice. Everything on the site reads from here and from content.ts. */
export const site = {
  /** Set to true at launch, with the final domain in `url`. Until then search engines are told to stay out. */
  live: false,
  url: "https://ordination-aktaa.vercel.app",
  name: "Ordination Dr. Ghazwan Aktaa",
  /** Non-breaking spaces keep the name on one line. */
  doctor: "Dr.\u00a0Ghazwan\u00a0Aktaa",
  h1: "Zahnarzt in Wien Wieden",
  street: "Wiedner Hauptstraße 64/2",
  postalCode: "1040",
  city: "Wien",
  phone: "01\u00a05866292",
  phoneHref: "tel:+4315866292",
  email: "info@draktaa.at",
  /** From the Google Business Profile. Update both together. */
  rating: { value: 4.3, count: 163 },
  hours: [
    { days: "Mo bis Fr", time: "9 bis 18 Uhr" },
    { days: "Samstag", time: "10 bis 12 Uhr" },
  ],
};

/** Google lists the practice under this spelling. */
const mapsQuery = encodeURIComponent("Ordination Dr.Aktaa Ghazwan, Wiedner Hauptstraße 64, 1040 Wien");
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const profileUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

const day = (name: string) => `https://schema.org/${name}`;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  alternateName: "Ordination Dr. Aktaa Ghazwan",
  url: site.url,
  image: `${site.url}/images/empfang.webp`,
  telephone: "+43 1 5866292",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    postalCode: site.postalCode,
    addressLocality: site.city,
    addressCountry: "AT",
  },
  areaServed: "1040 Wien",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day),
      opens: "09:00",
      closes: "18:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: day("Saturday"), opens: "10:00", closes: "12:00" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
  },
};
