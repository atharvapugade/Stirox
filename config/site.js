/**
 * Central site configuration for STIROX Technologies Pvt. Ltd.
 * Official email and corporate address are verified and active across
 * UI, footer, contact page, and JSON-LD structured data.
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
    email: "hr@stirox.in",
    emailVerified: true,
    phone: "+91 9561701860",
    secondaryPhone: "+91 9322299788",
    phones: [
      { display: "+91 9561701860", tel: "+919561701860" },
      { display: "+91 9322299788", tel: "+919322299788" },
    ],
    phoneVerified: true,
    whatsappNumber: "",
    whatsappVerified: false,
    address: {
      line1: "900/6, Bhagyrekha Apartment, Vrundavan Colony",
      line2:
        "Rachanakar Soc., Devkar Panand Road, Behind Kushal (Valvekar) Hospital, Landmark: Yashwant Lawn",
      postalCode: "416007",
      country: "India",
      countryCode: "IN",
      fullFormatted:
        "900/6, Bhagyrekha Apartment, Vrundavan Colony, Rachanakar Soc., Devkar Panand Road, Behind Kushal (Valvekar) Hospital, Landmark: Yashwant Lawn - 416007",
      verified: true,
    },
    businessHours: "Monday – Friday, 9:30 AM – 6:30 PM IST",
    googleMapsEmbedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      "https://maps.google.com/maps?q=Devkar%20Panand%20Road%20Yashwant%20Lawn%20416007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=900%2F6+Bhagyrekha+Apartment+Devkar+Panand+Road+Yashwant+Lawn+416007",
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
