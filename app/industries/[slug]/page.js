import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { industries, getIndustryBySlug } from "@/lib/data/industries";
import { services } from "@/lib/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export async function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildPageMetadata({
    title: `${industry.title} Software Solutions in Kolhapur | ${siteConfig.companyName}`,
    description: `${industry.seoDescription || industry.shortDescription} Tailored by ${siteConfig.companyName}, Kolhapur, Maharashtra.`,
    path: `/industries/${industry.slug}`,
    keywords: [
      `${industry.title} Software`,
      `${industry.shortTitle} IT Solutions Kolhapur`,
      `${industry.shortTitle} Digital Transformation`,
      "IT Company in Kolhapur",
      "STIROX Technologies",
    ],
  });
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const coreServices = services.slice(0, 3);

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
              { name: "Industries", href: "/industries" },
              { name: industry.title, href: `/industries/${industry.slug}` },
            ]}
          />

          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink shadow-sm">
                <IconRenderer name={industry.icon} className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle">
                Industry Solutions
              </span>
            </div>

            <h1 className="font-display text-[1.9rem] sm:text-5xl font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              {industry.title}
            </h1>
            <p className="mt-3.5 sm:mt-5 text-sm sm:text-lg text-muted max-w-3xl leading-relaxed">
              {industry.overview}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink/90 transition-colors"
              >
                <span>Discuss Your {industry.shortTitle} Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
              >
                <span>Explore Engineering Services</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-alabaster border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal className="rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-amber-600 mb-3">
              <AlertTriangle className="w-4 h-4" />
              <span>Sector Challenges</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Common Bottlenecks
            </h2>
            <ul className="space-y-4">
              {industry.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-accent mb-3">
              <Wrench className="w-4 h-4" />
              <span>STIROX Solutions</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Tailored Capabilities
            </h2>
            <ul className="space-y-4">
              {industry.solutions.map((solution) => (
                <li
                  key={solution}
                  className="flex items-start gap-3 text-sm sm:text-base text-ink leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <Reveal className="lg:col-span-6 rounded-2xl border border-line bg-alabaster p-6 sm:p-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                Outcomes
              </p>
              <h2 className="font-display text-2xl font-semibold text-ink mb-5">
                Business Benefits
              </h2>
              <ul className="space-y-3.5">
                {industry.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm sm:text-base text-muted"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-1" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-6 rounded-2xl border border-line bg-alabaster p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                <Lightbulb className="w-4 h-4 text-ink" />
                <span>Applications</span>
              </div>
              <h2 className="font-display text-2xl font-semibold text-ink mb-5">
                Possible Use Cases
              </h2>
              <div className="space-y-3">
                {industry.useCases.map((uc, idx) => (
                  <div
                    key={uc}
                    className="rounded-xl border border-line bg-white p-4 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-accent mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-ink">{uc}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="rounded-2xl border border-line bg-alabaster p-6 sm:p-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                Our Approach
              </p>
              <h2 className="font-display text-2xl font-semibold text-ink">
                How STIROX Helps
              </h2>
              <p className="mt-2.5 text-base text-muted leading-relaxed max-w-4xl">
                {industry.howStiroxHelps}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-alabaster border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-ink mb-6">
            Core Services Powering {industry.shortTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {coreServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-line bg-white p-6 hover:border-ink/25 transition-all"
              >
                <h3 className="font-display text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {service.shortDescription}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading={`Transform Your ${industry.shortTitle} Operations With STIROX`}
        description="Tell us about your operational goals and we will propose a tailored digital architecture."
      />
    </>
  );
}
