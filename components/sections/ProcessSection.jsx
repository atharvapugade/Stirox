"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { developmentProcess } from "@/lib/data/expertise";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState("01");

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

        <div className="border-t border-line">
          {developmentProcess.map((item) => {
            const isActive = activeStep === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(item.step)}
                onMouseEnter={() => setActiveStep(item.step)}
                className={`relative w-full text-left py-4 sm:py-5 border-b border-line flex items-start gap-3.5 md:grid md:grid-cols-12 md:gap-6 md:items-center px-3 sm:px-5 transition-colors ${
                  isActive ? "bg-surface/70" : "hover:bg-alabaster/80"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="processActiveBar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent"
                  />
                )}

                <span
                  className={`md:col-span-1 font-mono text-xs px-2 py-0.5 rounded border shrink-0 transition-colors ${
                    isActive
                      ? "bg-accent text-white border-accent font-semibold"
                      : "bg-white text-subtle border-line"
                  }`}
                >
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
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
