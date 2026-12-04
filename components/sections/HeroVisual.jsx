"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, BrainCircuit, Cloud } from "lucide-react";
import { siteConfig } from "@/config/site";

const FLOATING_NODES = [
  {
    label: "Custom Software",
    icon: Code2,
    className: "top-3.5 left-3.5 sm:top-6 sm:left-6",
    duration: 5.5,
    offset: -5,
  },
  {
    label: "Applied AI",
    icon: BrainCircuit,
    className: "top-3.5 right-3.5 sm:top-8 sm:right-6",
    duration: 6.5,
    offset: 5,
  },
  {
    label: "Cloud & Mobile",
    icon: Cloud,
    className: "bottom-3.5 inset-x-0 mx-auto w-fit sm:bottom-6",
    duration: 6,
    offset: -4,
  },
];

export function HeroVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -8, y: nx * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[460px] mx-auto select-none"
      style={{ perspective: "1100px" }}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
        animate={
          prefersReduced
            ? undefined
            : { opacity: 1, scale: 1, rotateX: tilt.x, rotateY: tilt.y }
        }
        transition={{
          opacity: { duration: 0.5 },
          scale: { duration: 0.5 },
          rotateX: { type: "spring", stiffness: 150, damping: 22 },
          rotateY: { type: "spring", stiffness: 150, damping: 22 },
        }}
        className="relative h-[260px] sm:h-auto sm:aspect-square rounded-2xl sm:rounded-3xl border border-line bg-alabaster flex items-center justify-center overflow-hidden shadow-[0_20px_60px_rgba(11,14,20,0.07)]"
      >
        <div
          className="absolute inset-0 bg-subtle-grid opacity-90"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.07),transparent_62%)]"
          aria-hidden="true"
        />

        {/* Dual Rotating Architectural Rings */}
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx="200"
            cy="200"
            r="148"
            fill="none"
            stroke="rgba(11,14,20,0.07)"
            strokeWidth="1"
          />
          <circle
            cx="200"
            cy="200"
            r="108"
            fill="none"
            stroke="rgba(11,14,20,0.12)"
            strokeDasharray="4 8"
          />

          {!prefersReduced && (
            <>
              <motion.circle
                cx="200"
                cy="200"
                r="148"
                fill="none"
                stroke="rgba(37,99,235,0.45)"
                strokeWidth="1.5"
                strokeDasharray="44 885"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="108"
                fill="none"
                stroke="rgba(11,14,20,0.35)"
                strokeWidth="1.2"
                strokeDasharray="24 660"
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />
            </>
          )}
        </svg>

        {/* Clean Floating Capability Chips */}
        {FLOATING_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.label}
              animate={
                prefersReduced ? undefined : { y: [0, node.offset, 0] }
              }
              transition={{
                duration: node.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute z-20 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-line bg-white/95 backdrop-blur-sm px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_6px_18px_rgba(11,14,20,0.06)] ${node.className}`}
            >
              <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-accent shrink-0" />
              <span className="text-[11px] sm:text-xs font-medium text-ink whitespace-nowrap">
                {node.label}
              </span>
            </motion.div>
          );
        })}

        {/* Central Real STIROX S-Emblem Pedestal */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex items-center justify-center p-5 sm:p-9 rounded-2xl border border-line bg-white shadow-[0_16px_44px_rgba(11,14,20,0.09)]"
        >
          <Image
            src={siteConfig.logo.mark}
            alt="STIROX Technologies Emblem"
            width={siteConfig.logo.markWidth}
            height={siteConfig.logo.markHeight}
            priority
            className="h-14 sm:h-28 w-auto object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
