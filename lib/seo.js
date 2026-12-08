import { siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";

/**
 * Generates consistent Next.js metadata with canonical URL, OpenGraph, and Twitter cards.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  keywords = [],
  publishedTime,
}) {
  const canonicalUrl = `${siteConfig.siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.companyName,
      type,
      locale: "en_IN",
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

function getPostalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
    addressLocality: siteConfig.contact.address.city,
    addressRegion: siteConfig.contact.address.state,
    postalCode: siteConfig.contact.address.postalCode,
    addressCountry: siteConfig.contact.address.countryCode,
  };
}

function getAreaServedSchema() {
  return [
    {
      "@type": "City",
      name: "Kolhapur",
      containedInPlace: {
        "@type": "State",
        name: "Maharashtra",
      },
    },
    {
      "@type": "State",
      name: "Maharashtra",
    },
    {
      "@type": "Country",
      name: "India",
    },
  ];
}

/**
 * Linked Knowledge Graph: Organization + ProfessionalService + WebSite
 * Grounded strictly in verified registration (December 2026), Kolhapur address,
 * verified email, and verified phone numbers.
 */
export function getOrganizationSchema() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  const telephones = siteConfig.contact.phones.map((p) => p.display);

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.siteUrl}/#organization`,
    name: siteConfig.companyName,
    legalName: siteConfig.companyName,
    alternateName: [
      "STIROX",
      "STIROX Technologies",
      "STIROX Technologies Kolhapur",
    ],
    url: siteConfig.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.siteUrl}${siteConfig.logo.primary}`,
    },
    image: `${siteConfig.siteUrl}${siteConfig.logo.primary}`,
    description: siteConfig.description,
    foundingDate: siteConfig.foundingDate,
    foundingLocation: {
      "@type": "Place",
      name: "Kolhapur, Maharashtra, India",
    },
    email: siteConfig.contact.email,
    telephone: telephones[0],
    address: getPostalAddressSchema(),
    areaServed: getAreaServedSchema(),
    knowsAbout: [
      "Software Development",
      "Custom Software Development",
      "Website Design and Development",
      "Web Application Development",
      "Mobile Application Development",
      "Artificial Intelligence and Machine Learning",
      "Business Process Automation",
      "ERP and CRM Development",
      "E-Commerce Solutions",
      "Cloud Solutions and DevOps",
      "UI/UX Design",
      "IT Consulting",
      "Technical SEO and Digital Marketing",
      "Data Analytics and Business Intelligence",
      "API Development and System Integration",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "STIROX Technologies IT & Software Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: `${siteConfig.siteUrl}/services/${service.slug}`,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.contact.email,
      telephone: telephones,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Marathi", "Hindi"],
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    name: siteConfig.companyName,
    alternateName: "STIROX Technologies Kolhapur",
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.href}`,
    })),
  };
}

export function getServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription || service.shortDescription,
    serviceType: service.title,
    category: service.category,
    provider: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    areaServed: getAreaServedSchema(),
    url: `${siteConfig.siteUrl}/services/${service.slug}`,
  };
}

export function getFaqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    publisher: {
      "@id": `${siteConfig.siteUrl}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/insights/${article.slug}`,
    },
  };
}
