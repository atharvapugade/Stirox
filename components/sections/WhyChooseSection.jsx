import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whyChooseStirox } from "@/lib/data/expertise";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyChooseSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 border-b border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <SectionHeader
                eyebrow="Why STIROX"
                title="Built to Perform. Built to Last."
                description="Clean code, honest communication, and dependable post-launch support."
              />

              <div className="mt-5 sm:mt-7">
                <Link
                  href="/expertise"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
                >
                  <span>Our Engineering Standards</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <StaggerContainer className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {whyChooseStirox.map((item) => (
              <StaggerItem key={item.code}>
                <div className="h-full rounded-xl sm:rounded-2xl border border-line bg-alabaster/70 p-4 sm:p-7 transition-all duration-300 hover:bg-white hover:border-accent/35 hover:shadow-[0_12px_28px_rgba(29,78,216,0.06)]">
                  <span className="font-mono text-xs text-accent font-medium">
                    /{item.code}
                  </span>
                  <h3 className="mt-2 sm:mt-3 font-display text-base sm:text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
