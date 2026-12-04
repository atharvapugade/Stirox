import { CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { expertisePillars } from "@/lib/data/expertise";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { TechExpertiseSection } from "@/components/sections/TechExpertiseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `Our Expertise | ${siteConfig.companyName}`,
  description:
    "STIROX Technologies capabilities across enterprise software, digital transformation, AI solutions, system integrations, and scalable cloud architecture.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <section className="pt-24 pb-12 sm:pt-36 sm:pb-20 border-b border-line bg-subtle-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] bg-radial-soft"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Our Expertise", href: "/expertise" },
            ]}
          />
          <Reveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle mb-3">
              Technical Depth
            </p>
            <h1 className="font-display text-[1.9rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              Capabilities Built for Reliable Scale
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Full-lifecycle engineering uniting web, mobile, enterprise systems, applied AI, and cloud architecture.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {expertisePillars.map((pillar, idx) => (
              <StaggerItem key={pillar.id}>
                <div className="h-full rounded-2xl border border-line bg-alabaster/70 p-7 flex flex-col justify-between transition-all hover:bg-white hover:shadow-[0_12px_30px_rgba(11,14,20,0.05)]">
                  <div>
                    <span className="font-mono text-xs text-accent">
                      /0{idx + 1}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-semibold text-ink">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-line space-y-2">
                    {pillar.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <TechExpertiseSection />
      <ProcessSection />
      <CtaSection />
    </>
  );
}
