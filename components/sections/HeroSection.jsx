import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroTextLine } from "@/components/animations/MotionPrimitives";
import { HeroVisual } from "@/components/sections/HeroVisual";

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-12 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 overflow-hidden border-b border-line bg-canvas">
      <div
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-radial-soft"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <HeroTextLine delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-alabaster px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"
                  aria-hidden="true"
                />
                <span>STIROX Technologies Pvt. Ltd.</span>
              </div>
            </HeroTextLine>

            <HeroTextLine delay={0.08}>
              <h1 className="font-display text-[2.05rem] leading-[1.08] sm:text-5xl lg:text-[4rem] lg:leading-[1.04] font-bold tracking-[-0.035em] text-ink">
                Engineering Digital Possibilities.{" "}
                <span className="text-accent">Empowering Business Growth.</span>
              </h1>
            </HeroTextLine>

            <HeroTextLine delay={0.16}>
              <p className="max-w-xl text-[15px] sm:text-lg text-muted leading-relaxed">
                From custom software and enterprise platforms to applied AI,
                we help organizations build, scale, and modernize with clarity.
              </p>
            </HeroTextLine>

            <HeroTextLine delay={0.24}>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <Link
                  href="/services"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy hover:shadow-[0_12px_28px_rgba(10,22,40,0.2)] sm:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line bg-white px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-accent/50 hover:text-accent hover:bg-alabaster sm:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </HeroTextLine>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
