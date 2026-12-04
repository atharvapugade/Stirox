"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IconRenderer } from "@/components/ui/IconRenderer";

export function ServicesGridSection() {
  return (
    <section className="py-12 sm:py-20 lg:py-24 border-b border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <Reveal>
            <SectionHeader
              eyebrow="What We Do"
              title="Services Built for Modern Businesses"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-ink hover:bg-ink hover:text-white hover:border-ink transition-all w-fit shrink-0"
            >
              <span>All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3.5 sm:gap-0 rounded-xl sm:rounded-2xl border border-line bg-white p-4 sm:p-7 transition-all duration-300 sm:hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_12px_32px_rgba(11,14,20,0.06)]"
              >
                <div className="flex sm:block items-center gap-3.5 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3 sm:mb-5 shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster text-ink group-hover:bg-ink group-hover:text-white transition-colors duration-300">
                      <IconRenderer name={service.icon} className="w-5 h-5" />
                    </div>
                    <ArrowRight className="hidden sm:block w-4 h-4 text-subtle opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-ink transition-all duration-300" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] sm:text-lg font-semibold tracking-tight text-ink leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-0.5 sm:mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <ArrowRight className="sm:hidden w-4 h-4 text-subtle shrink-0 group-hover:text-ink group-hover:translate-x-0.5 transition-all" />
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
