import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { whyChooseStirox } from "@/lib/data/expertise";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `About Us | ${siteConfig.companyName} — Kolhapur IT & Software Company`,
  description:
    "About STIROX Technologies Pvt. Ltd.—registered in December 2026 in Kolhapur, Maharashtra, India. Learn about our vision, mission, core values, and software engineering approach.",
  path: "/about",
  keywords: [
    "STIROX Technologies Pvt Ltd",
    "About STIROX Kolhapur",
    "IT Company in Kolhapur",
    "Software Company Registered December 2026",
  ],
});

const CORE_VALUES = [
  { title: "Innovation", description: "Thoughtful adoption of modern tech that solves real problems." },
  { title: "Integrity", description: "Honest technical advice, clear scope, and data discipline." },
  { title: "Customer Commitment", description: "Success measured by how well our software serves your business." },
  { title: "Excellence", description: "Clean architecture, accessible interfaces, and thorough QA." },
  { title: "Collaboration", description: "Working directly alongside your product and operational teams." },
  { title: "Continuous Learning", description: "Ongoing investment in engineering craft and security." },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-24 pb-12 sm:pt-36 sm:pb-20 border-b border-line bg-subtle-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] bg-radial-soft"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/about" },
            ]}
          />
          <Reveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle mb-3">
              About {siteConfig.shortName}
            </p>
            <h1 className="font-display text-[1.9rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              Software Engineering Built Around Real Business Needs
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Registered in December 2026 and headquartered in Kolhapur,
              Maharashtra, {siteConfig.companyName} builds custom software, web
              and mobile platforms, AI workflows, and cloud systems across
              industries.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who We Are & Story */}
      <section className="py-12 sm:py-20 border-b border-line bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Reveal className="space-y-3">
            <SectionHeader eyebrow="Who We Are" title="Engineering With Clarity" />
            <p className="text-base text-muted leading-relaxed">
              We bridge the gap between rigid off-the-shelf tools and reliable
              custom engineering—designing platforms tailored to how your team
              actually works.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="space-y-3">
            <SectionHeader eyebrow="Our Story" title="Registered December 2026 in Kolhapur" />
            <p className="text-base text-muted leading-relaxed">
              Registered in December 2026 in Kolhapur, Maharashtra, STIROX
              brings clean software architecture, thoughtful UI/UX, and
              practical IT consulting to regional enterprises, startups, and
              global teams.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-alabaster p-8">
              <Eye className="w-5 h-5 text-accent mb-5" />
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                Our Vision
              </p>
              <h2 className="font-display text-2xl font-semibold text-ink leading-snug">
                To become a trusted technology partner for businesses worldwide
                by creating innovative, scalable, and impactful digital
                solutions.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-line bg-alabaster p-8">
              <Target className="w-5 h-5 text-accent mb-5" />
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                Our Mission
              </p>
              <h2 className="font-display text-2xl font-semibold text-ink leading-snug">
                To empower organizations through modern technology, intelligent
                software, and meaningful digital experiences that create
                measurable business value.
              </h2>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-20 border-b border-line bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <SectionHeader eyebrow="Core Values" title="How We Work" />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_VALUES.map((value, idx) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-line bg-white p-7 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(11,14,20,0.05)]">
                  <span className="font-mono text-xs text-accent font-medium">
                    /0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Businesses Trust Us */}
      <section className="py-12 sm:py-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Trust & Approach"
              title="Why Businesses Partner With Us"
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent transition-colors shrink-0"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseStirox.map((item) => (
              <StaggerItem key={item.code}>
                <div className="h-full rounded-2xl border border-line bg-alabaster/70 p-6 transition-all hover:bg-white hover:shadow-[0_10px_24px_rgba(11,14,20,0.05)]">
                  <span className="font-mono text-xs text-accent">/{item.code}</span>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
