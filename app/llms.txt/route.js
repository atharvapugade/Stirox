import { siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { techCategories } from "@/lib/data/expertise";

export async function GET() {
  const baseUrl = siteConfig.siteUrl;
  const phones = siteConfig.contact.phones.map((p) => p.display).join(", ");

  const body = `# ${siteConfig.companyName}

> ${siteConfig.description}

## Company Identity & Verified Facts
- **Legal Name:** ${siteConfig.companyName}
- **Short Name:** ${siteConfig.shortName}
- **Registration:** December 2026 (Kolhapur, Maharashtra, India)
- **Headquarters:** ${siteConfig.contact.address.fullFormatted}
- **Service Coverage:** Kolhapur, Maharashtra, India, and global clients
- **Official Email:** ${siteConfig.contact.email}
- **Contact Numbers:** ${phones}
- **Website:** ${baseUrl}

## Core Pages
- [Home](${baseUrl}/): Overview of STIROX Technologies, services, industries, technology stack, and process.
- [About Us](${baseUrl}/about): Company profile, registration in December 2026 in Kolhapur, vision, mission, and core values.
- [Services](${baseUrl}/services): Complete catalog of IT, software engineering, AI, cloud, and digital services.
- [Industries](${baseUrl}/industries): Sector-specific digital transformation across 13 industries.
- [Our Expertise](${baseUrl}/expertise): Technical capabilities, stack expertise, and 7-step delivery lifecycle.
- [Insights](${baseUrl}/insights): Engineering, AI, and digital transformation articles.
- [Contact Us](${baseUrl}/contact): Direct inquiry form, Kolhapur office address, email, and phone numbers.

## IT & Software Development Services in Kolhapur & Globally
${services
  .map(
    (s) =>
      `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.shortDescription}`
  )
  .join("\n")}

## Industries Served
${industries
  .map(
    (i) =>
      `- [${i.title}](${baseUrl}/industries/${i.slug}): ${i.shortDescription}`
  )
  .join("\n")}

## Technology Stack
${techCategories.map((c) => `- **${c.title}:** ${c.items.join(", ")}`).join("\n")}

## Full Context
- [Complete AI Knowledge Dossier (llms-full.txt)](${baseUrl}/llms-full.txt)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
