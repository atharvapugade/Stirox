import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { insights } from "@/lib/data/insights";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { InsightsFilterGrid } from "@/components/sections/InsightsFilterGrid";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `Insights & Technology Perspectives | ${siteConfig.companyName}`,
  description:
    "Engineering guides, AI adoption strategies, software architecture frameworks, and digital transformation perspectives from STIROX Technologies.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <section className="pt-24 pb-10 sm:pt-36 sm:pb-16 border-b border-line bg-subtle-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] bg-radial-soft"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Insights", href: "/insights" },
            ]}
          />
          <Reveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle mb-3">
              STIROX Insights
            </p>
            <h1 className="font-display text-[1.9rem] sm:text-5xl font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              Engineering, AI &amp; Digital Perspectives
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Practical articles written by our engineering and strategy teams.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-20 border-b border-line bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InsightsFilterGrid articles={insights} />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
