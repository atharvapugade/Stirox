/**
 * Central site configuration for STIROX Technologies Pvt. Ltd.
 * Official registration details (December 2026, Kolhapur, Maharashtra),
 * email, phone numbers, and corporate address are verified and active across
 * UI, footer, contact page, llms.txt, and JSON-LD structured data.
 */
export const siteConfig = {
  companyName: "STIROX Technologies Pvt. Ltd.",
  shortName: "STIROX",
  tagline: "Engineering Digital Possibilities. Empowering Business Growth.",
  foundingDate: "2026-12",
  registeredLabel: "Registered December 2026",
  description:
    "STIROX Technologies Pvt. Ltd. is an IT and software development company registered in December 2026 in Kolhapur, Maharashtra, India, delivering custom software, website and mobile app development, AI/ML solutions, ERP/CRM systems, cloud engineering, and IT consulting.",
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
      city: "Kolhapur",
      state: "Maharashtra",
      stateCode: "MH",
      postalCode: "416007",
      country: "India",
      countryCode: "IN",
      fullFormatted:
        "900/6, Bhagyrekha Apartment, Vrundavan Colony, Rachanakar Soc., Devkar Panand Road, Behind Kushal (Valvekar) Hospital, Landmark: Yashwant Lawn, Kolhapur, Maharashtra 416007, India",
      verified: true,
    },
    areaServed: ["Kolhapur", "Maharashtra", "India", "Worldwide"],
    businessHours: "Monday – Friday, 9:30 AM – 6:30 PM IST",
    googleMapsEmbedUrl:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
      "https://maps.google.com/maps?q=Devkar%20Panand%20Road%20Yashwant%20Lawn%20Kolhapur%20416007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=900%2F6+Bhagyrekha+Apartment+Devkar+Panand+Road+Yashwant+Lawn+Kolhapur+416007",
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
