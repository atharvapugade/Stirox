import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

const PILLARS = [
  { code: "01", label: "Registered December 2026 · Kolhapur, Maharashtra" },
  { code: "02", label: "Business-Aligned Software & AI Architecture" },
  { code: "03", label: "Built to Scale Locally & Worldwide" },
];

export function CompanyIntroSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-alabaster border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              eyebrow="Who We Are"
              title="Technology That Moves Businesses Forward."
              description="Headquartered in Kolhapur, Maharashtra and registered in December 2026, STIROX Technologies blends engineering depth, clean design, and practical IT consulting for businesses locally and globally."
            />
            <div className="mt-5 sm:mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent transition-colors"
              >
                <span>About STIROX</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border-t border-ink/15">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="py-3.5 sm:py-4 border-b border-line flex items-center gap-3.5 sm:gap-4 hover:pl-2 transition-all"
                >
                  <span className="font-mono text-xs text-subtle">
                    /{pillar.code}
                  </span>
                  <span className="font-display text-sm sm:text-base font-medium text-ink">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
