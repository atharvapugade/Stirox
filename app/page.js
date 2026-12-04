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
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `${siteConfig.companyName} | Software Development, AI & Digital Transformation`,
  description:
    "STIROX Technologies Pvt. Ltd. is a modern IT startup delivering custom software development, web & mobile applications, AI solutions, cloud engineering, and digital transformation across industries.",
  path: "/",
  keywords: [
    "Software Development Company",
    "Custom Software Development Services",
    "Website Development Company",
    "Mobile App Development Company",
    "AI Development Services",
    "IT Consulting Services",
    "Enterprise Software Solutions",
    "Digital Transformation Services",
    "STIROX Technologies",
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
      <CtaSection />
    </>
  );
}
