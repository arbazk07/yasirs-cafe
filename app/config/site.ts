export const SITE_CONFIG = {
  brandName: "Yasir's Cafe",
  tagline: "Fresh chai. Hot paratha. Made for your everyday cravings.",
  currency: "AED",
  phoneDisplay: import.meta.env.VITE_PHONE_DISPLAY || "+971-50-000-0000",
  phoneHref: import.meta.env.VITE_PHONE_HREF || "+971500000000",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "971500000000",
  email: import.meta.env.VITE_CONTACT_EMAIL || "hello@yasirscafe.com",
  addressLines: ["123 Sheikh Zayed Road", "Trade Centre District", "Dubai, UAE"],
  city: "Dubai, UAE",
  mapsDirectionsUrl:
    import.meta.env.VITE_MAPS_URL ||
    "https://www.google.com/maps/search/?api=1&query=Trade+Centre+Dubai+UAE",
  mapsEmbedUrl:
    import.meta.env.VITE_MAPS_EMBED_URL ||
    "https://www.openstreetmap.org/export/embed.html?bbox=55.2650%2C25.2050%2C55.2950%2C25.2300&layer=mapnik&marker=25.2175%2C55.2800",
  hours: [
    { days: "Monday - Thursday", time: "8:00 AM - 12:00 AM" },
    { days: "Friday - Saturday", time: "8:00 AM - 2:00 AM" },
    { days: "Sunday", time: "8:00 AM - 12:00 AM" },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(amount: number): string {
  return `${SITE_CONFIG.currency} ${amount.toFixed(amount % 1 === 0 ? 0 : 2)}`;
}

export const RESTAURANT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE_CONFIG.brandName,
  description: SITE_CONFIG.tagline,
  servesCuisine: ["Pakistani", "Tea", "Cafe", "Paratha"],
  telephone: SITE_CONFIG.phoneDisplay,
  email: SITE_CONFIG.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.addressLines[0],
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
};
