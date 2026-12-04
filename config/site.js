/**
 * Central site configuration for STIROX Technologies Pvt. Ltd.
 * Update the contact, address, and social fields here once official
 * company details are finalized. Placeholders are marked clearly and
 * intentionally excluded from structured JSON-LD schema until verified.
 */
export const siteConfig = {
  companyName: "STIROX Technologies Pvt. Ltd.",
  shortName: "STIROX",
  tagline: "Engineering Digital Possibilities. Empowering Business Growth.",
  description:
    "STIROX Technologies Pvt. Ltd. is a modern IT and software engineering partner delivering custom software, web and mobile applications, AI solutions, cloud architecture, and digital transformation across industries.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://stiroxtechnologies.com",
  logo: {
    light: "/logo/stirox-logo-light.png",
    dark: "/logo/stirox-logo-dark.png",
    primary: "/logo/stirox-logo-dark.png",
    mark: "/logo/stirox-mark-dark.png",
    markLight: "/logo/stirox-mark-light.png",
    alt: "STIROX Technologies Pvt. Ltd.",
    width: 517,
    height: 186,
    markWidth: 153,
    markHeight: 186,
    isPlaceholder: false,
  },
  contact: {
    email: "contact@stiroxtechnologies.com",
    emailVerified: false,
    emailPlaceholderLabel:
      "Official email pending configuration (Placeholder: contact@stiroxtechnologies.com)",
    phone: "+91 (000) 000-0000",
    phoneVerified: false,
    phonePlaceholderLabel: "Official phone number to be updated",
    whatsappNumber: "",
    whatsappVerified: false,
    address: {
      line1: "Corporate Office Address — To Be Updated",
      city: "City",
      state: "State",
      country: "India",
      postalCode: "",
      verified: false,
    },
    businessHours: "Monday – Friday, 9:30 AM – 6:30 PM IST (Configurable)",
    googleMapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
  },
  social: {
    linkedin: "",
    twitter: "",
    github: "",
    instagram: "",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Industries", href: "/industries" },
    { label: "Our Expertise", href: "/expertise" },
    { label: "Insights", href: "/insights" },
    { label: "Contact Us", href: "/contact" },
  ],
};
