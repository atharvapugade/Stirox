import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechMarqueeSection } from "@/components/sections/TechMarqueeSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ServicesGridSection } from "@/components/sections/ServicesGridSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TechExpertiseSection } from "@/components/sections/TechExpertiseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { InnovationSection } from "@/components/sections/InnovationSection";
import { FaqGeoSection } from "@/components/sections/FaqGeoSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `${siteConfig.companyName} | IT & Software Development Company in Kolhapur`,
  description:
    "STIROX Technologies Pvt. Ltd. is an IT and software development company registered in December 2026 in Kolhapur, Maharashtra, offering custom software, web and mobile app development, AI/ML solutions, ERP/CRM, cloud engineering, and IT consulting.",
  path: "/",
  keywords: [
    "STIROX",
    "STIROX Technologies",
    "STIROX Technologies Pvt Ltd",
    "STIROX Kolhapur",
    "IT Company in Kolhapur",
    "Software Development Company in Kolhapur",
    "Web Development Company in Kolhapur",
    "Mobile App Development Kolhapur",
    "AI Development Services Kolhapur",
    "IT Consulting Services Maharashtra",
    "Custom Software Development Services",
    "Digital Transformation Services",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechMarqueeSection />
      <CompanyIntroSection />
      <ServicesGridSection />
      <IndustriesSection />
      <WhyChooseSection />
      <TechExpertiseSection />
      <ProcessSection />
      <InnovationSection />
      <FaqGeoSection />
      <CtaSection />
    </>
  );
}
