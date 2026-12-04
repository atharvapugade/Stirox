import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { innovationPillars } from "@/lib/data/expertise";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function InnovationSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-alabaster border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Reveal>
            <SectionHeader
              eyebrow="Our Approach"
              title="Practical Innovation"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent transition-colors shrink-0"
            >
              <span>Read Insights</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {innovationPillars.map((pillar, idx) => (
            <StaggerItem key={pillar.title}>
              <div className="h-full rounded-xl sm:rounded-2xl border border-line bg-white p-5 sm:p-7 transition-all duration-300 sm:hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_12px_30px_rgba(29,78,216,0.07)]">
                <span className="font-mono text-xs text-accent font-medium">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 sm:mt-3 font-display text-base sm:text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
