"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IconRenderer } from "@/components/ui/IconRenderer";

const FILTER_GROUPS = [
  { id: "all", label: "All Services" },
  { id: "Core Engineering", label: "Engineering" },
  { id: "Intelligence & Data", label: "AI & Data" },
  { id: "Enterprise Systems", label: "Enterprise & ERP" },
  { id: "Digital Experience", label: "Web & UX" },
  { id: "Infrastructure & Scale", label: "Cloud & Support" },
];

export function ServicesGridSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? services
      : services.filter((s) => s.category === activeTab);

  return (
    <section className="py-12 sm:py-20 lg:py-24 border-b border-line bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-10">
          <Reveal>
            <SectionHeader
              eyebrow="What We Do"
              title="Services Built for Modern Businesses"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-ink hover:bg-navy hover:text-white hover:border-navy transition-all w-fit shrink-0"
            >
              <span>All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-6 mb-6 border-b border-line -mx-4 px-4 sm:mx-0 sm:px-0">
          {FILTER_GROUPS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-white font-semibold"
                    : "border border-line bg-white text-muted hover:text-ink hover:border-ink/30"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="servicesFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-navy"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => (
              <motion.div
                key={service.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3.5 sm:gap-0 rounded-xl sm:rounded-2xl border border-line bg-white p-4 sm:p-7 transition-all duration-300 sm:hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_14px_34px_rgba(29,78,216,0.08)]"
                >
                  <div className="flex sm:block items-center gap-3.5 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3 sm:mb-5 shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        <IconRenderer name={service.icon} className="w-5 h-5" />
                      </div>
                      <ArrowRight className="hidden sm:block w-4 h-4 text-subtle opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent transition-all duration-300" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] sm:text-lg font-semibold tracking-tight text-ink leading-snug group-hover:text-accent transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-0.5 sm:mt-2 text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="sm:hidden w-4 h-4 text-subtle shrink-0 group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
