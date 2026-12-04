import { developmentProcess } from "@/lib/data/expertise";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 border-b border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 sm:mb-12">
          <SectionHeader
            eyebrow="Our Process"
            title="How We Deliver"
            description="Seven clear stages from initial consultation to ongoing care."
          />
        </Reveal>

        <StaggerContainer className="border-t border-line">
          {developmentProcess.map((item) => (
            <StaggerItem key={item.step} y={10}>
              <div className="group py-4 sm:py-5 border-b border-line flex items-start gap-3.5 md:grid md:grid-cols-12 md:gap-6 md:items-center hover:bg-alabaster px-2 sm:px-4 rounded-lg transition-colors">
                <span className="md:col-span-1 font-mono text-xs text-subtle group-hover:text-accent font-medium transition-colors pt-1 md:pt-0 shrink-0">
                  {item.step}
                </span>
                <div className="md:col-span-11 md:grid md:grid-cols-11 md:gap-6 md:items-center">
                  <h3 className="md:col-span-4 font-display text-base sm:text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="md:col-span-7 mt-0.5 md:mt-0 text-xs sm:text-sm text-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
