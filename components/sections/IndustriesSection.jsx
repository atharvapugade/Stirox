import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/data/industries";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IconRenderer } from "@/components/ui/IconRenderer";

export function IndustriesSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-alabaster border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Reveal>
            <SectionHeader
              eyebrow="Industries"
              title="Tailored Solutions Across Sectors"
              description="Software shaped around your industry's workflows, regulations, and users."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/industries"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-ink hover:bg-navy hover:text-white hover:border-navy transition-all w-fit shrink-0"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
          {industries.map((industry) => (
            <StaggerItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group flex h-full flex-col justify-between rounded-xl sm:rounded-2xl border border-line bg-white p-3.5 sm:p-6 transition-all duration-300 sm:hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_30px_rgba(29,78,216,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5 sm:mb-4">
                    <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg bg-surface text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                      <IconRenderer name={industry.icon} className="w-4 h-4" />
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-subtle opacity-0 group-hover:opacity-100 group-hover:text-accent transition-all" />
                  </div>
                  <h3 className="font-display text-[13px] sm:text-base font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                    {industry.title}
                  </h3>
                  <p className="hidden sm:block mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {industry.shortDescription}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
