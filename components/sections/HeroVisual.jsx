"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Layers, Sparkles, Globe } from "lucide-react";
import { siteConfig } from "@/config/site";

const PILLARS = [
  {
    id: "engineering",
    label: "Software & Cloud",
    caption: "Scalable Web, Mobile & APIs",
    icon: Layers,
  },
  {
    id: "ai",
    label: "AI & Automation",
    caption: "Applied ML & Smart Workflows",
    icon: Sparkles,
  },
  {
    id: "transform",
    label: "Digital Growth",
    caption: "Enterprise Portals & UX",
    icon: Globe,
  },
];

export function HeroVisual() {
  const [activeId, setActiveId] = useState("engineering");
  const prefersReduced = useReducedMotion();

  const current = PILLARS.find((p) => p.id === activeId) || PILLARS[0];

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[500px] mx-auto select-none"
    >
      <div className="relative rounded-2xl sm:rounded-3xl border border-line bg-white shadow-[0_24px_64px_rgba(10,22,40,0.08)] overflow-hidden">
        {/* Top Interactive Architectural Stage */}
        <div className="relative h-[220px] sm:h-[310px] bg-alabaster flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-subtle-grid opacity-90"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(29,78,216,0.08),transparent_65%)]"
            aria-hidden="true"
          />

          {/* Clean Orthogonal Data Signal Lines */}
          <svg
            viewBox="0 0 440 300"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M 40 150 H 160 M 280 150 H 400 M 220 30 V 95 M 220 205 V 270"
              stroke="rgba(10,22,40,0.1)"
              strokeWidth="1.2"
              fill="none"
            />
            <circle
              cx="220"
              cy="150"
              r="98"
              fill="none"
              stroke="rgba(29,78,216,0.14)"
              strokeDasharray="4 6"
            />

            {!prefersReduced && (
              <>
                <motion.circle
                  cx="220"
                  cy="150"
                  r="98"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="1.5"
                  strokeDasharray="32 590"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "220px 150px" }}
                />
                <motion.circle
                  r="3"
                  fill="#1D4ED8"
                  animate={{ cx: [40, 160], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  cy="150"
                />
                <motion.circle
                  r="3"
                  fill="#0284C7"
                  animate={{ cx: [400, 280], opacity: [0, 1, 0] }}
                  transition={{
                    duration: 2.6,
                    delay: 1.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  cy="150"
                />
              </>
            )}
          </svg>

          {/* Central Real STIROX S-Emblem */}
          <motion.div
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 flex items-center justify-center p-5 sm:p-8 rounded-2xl border border-line bg-white shadow-[0_18px_48px_rgba(10,22,40,0.09)]"
          >
            <Image
              src={siteConfig.logo.mark}
              alt="STIROX Technologies Emblem"
              width={siteConfig.logo.markWidth}
              height={siteConfig.logo.markHeight}
              priority
              unoptimized
              style={{ width: "auto" }}
              className="h-14 sm:h-24 w-auto object-contain"
            />
          </motion.div>

          {/* Subtle Corner Badge */}
          <div className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-ink shadow-sm">
            <Cpu className="w-3 h-3 text-accent" />
            <span>{current.label}</span>
          </div>
        </div>

        {/* Clean Bottom 3-Tab Capability Strip */}
        <div className="border-t border-line bg-white p-3.5 sm:p-5">
          <div className="grid grid-cols-3 gap-2">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`relative rounded-xl p-2.5 sm:p-3 text-left transition-all border ${
                    isSelected
                      ? "border-accent/40 bg-alabaster shadow-sm"
                      : "border-transparent hover:bg-alabaster/60"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 mb-1.5 transition-colors ${
                      isSelected ? "text-accent" : "text-subtle"
                    }`}
                  />
                  <p className="font-display text-[11px] sm:text-xs font-semibold text-ink leading-tight">
                    {item.label}
                  </p>
                  <p className="hidden sm:block text-[11px] text-muted mt-0.5 leading-snug">
                    {item.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
