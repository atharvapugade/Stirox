"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techCategories } from "@/lib/data/expertise";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function TechExpertiseSection() {
  const [selectedId, setSelectedId] = useState("all");

  const visibleCategories =
    selectedId === "all"
      ? techCategories
      : techCategories.filter((cat) => cat.id === selectedId);

  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-alabaster border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technology Stack"
            title="Modern Tools, Chosen Deliberately"
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Technology stack categories"
          className="mt-6 sm:mt-8 flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-5 border-b border-line -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              selectedId === "all"
                ? "text-white font-semibold"
                : "border border-line bg-white text-muted hover:text-ink hover:border-ink/30"
            }`}
          >
            {selectedId === "all" && (
              <motion.span
                layoutId="techTabPill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-navy"
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {techCategories.map((cat) => {
            const isSelected = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(cat.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isSelected
                    ? "text-white font-semibold"
                    : "border border-line bg-white text-muted hover:text-ink hover:border-ink/30"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="techTabPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-navy"
                  />
                )}
                <span className="relative z-10">{cat.title}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="divide-y divide-line">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center"
              >
                <h3 className="md:col-span-4 font-display text-base sm:text-lg font-medium text-ink">
                  {cat.title}
                </h3>

                <div className="md:col-span-8 flex flex-wrap gap-1.5 sm:gap-2 md:justify-end">
                  {cat.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-mono text-ink shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-accent/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
