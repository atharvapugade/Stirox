import { siteConfig } from "@/config/site";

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
      locale: "en_US",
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

/**
 * Organization JSON-LD schema.
 * Strictly omits unverified contact points, addresses, ratings, or social links.
 */
export function getOrganizationSchema() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    alternateName: siteConfig.shortName,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}${siteConfig.logo.primary}`,
    description: siteConfig.description,
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(siteConfig.contact.address.verified
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: `${siteConfig.contact.address.line1}, ${siteConfig.contact.address.line2}`,
            postalCode: siteConfig.contact.address.postalCode,
            addressCountry: siteConfig.contact.address.countryCode,
          },
        }
      : {}),
    ...(siteConfig.contact.emailVerified
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: siteConfig.contact.email,
            ...(siteConfig.contact.phoneVerified
              ? {
                  telephone: siteConfig.contact.phones.map((p) => p.display),
                }
              : {}),
          },
        }
      : {}),
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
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
    provider: {
      "@type": "Organization",
      name: siteConfig.companyName,
      url: siteConfig.siteUrl,
    },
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
      "@type": "Organization",
      name: siteConfig.companyName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}${siteConfig.logo.light}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.siteUrl}/insights/${article.slug}`,
    },
  };
}
