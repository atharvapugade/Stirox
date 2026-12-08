import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import {
  buildPageMetadata,
  getServiceSchema,
  getFaqSchema,
} from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { services, getServiceBySlug } from "@/lib/data/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconRenderer } from "@/components/ui/IconRenderer";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: `${service.title} in Kolhapur | ${siteConfig.companyName}`,
    description: `${service.seoDescription || service.shortDescription} Delivered by ${siteConfig.companyName}, Kolhapur, Maharashtra.`,
    path: `/services/${service.slug}`,
    keywords: [
      service.title,
      `${service.title} in Kolhapur`,
      `${service.title} Kolhapur Maharashtra`,
      `IT Company in Kolhapur`,
      ...service.technologies,
      "STIROX Technologies",
    ],
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((s) =>
    service.relatedSlugs?.includes(s.slug)
  );
  const faqSchema = getFaqSchema(service.faqs);

  return (
    <>
      <JsonLd data={getServiceSchema(service)} />
      {faqSchema && <JsonLd data={faqSchema} />}

      {/* Hero Section */}
      <section className="pt-24 pb-12 sm:pt-36 sm:pb-20 border-b border-line bg-subtle-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] bg-radial-soft"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.title, href: `/services/${service.slug}` },
            ]}
          />

          <Reveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink shadow-sm">
                <IconRenderer name={service.icon} className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle">
                {service.category}
              </span>
            </div>

            <h1 className="font-display text-[1.9rem] sm:text-5xl font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              {service.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-base sm:text-xl text-ink font-medium max-w-3xl">
              {service.heroHeadline}
            </p>
            <p className="mt-2.5 sm:mt-4 text-sm sm:text-base text-muted max-w-3xl leading-relaxed">
              {service.overview}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink/90 transition-all"
              >
                <span>Discuss {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/expertise"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-ink/40 transition-colors"
              >
                <span>View Technology Stack</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Business Benefits & Key Capabilities */}
      <section className="py-16 sm:py-20 bg-alabaster border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-5 rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
              Business Value
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Key Benefits
            </h2>
            <ul className="space-y-4">
              {service.businessBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.08}
            className="lg:col-span-7 rounded-2xl border border-line bg-white p-6 sm:p-8 shadow-sm"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
              Engineering Scope
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Capabilities &amp; Deliverables
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-start gap-2.5 rounded-xl border border-line bg-alabaster p-4"
                >
                  <Layers className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                  <span className="text-sm text-ink leading-snug">{cap}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-line">
              <p className="text-xs font-mono uppercase tracking-wider text-subtle mb-3">
                Core Technologies Applied
              </p>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-line bg-alabaster px-3 py-1 text-xs font-mono text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Development Approach */}
      <section className="py-16 sm:py-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
              Execution
            </p>
            <h2 className="font-display text-3xl font-semibold text-ink">
              Our {service.shortTitle} Approach
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.approach.map((stage) => (
              <Reveal key={stage.step}>
                <div className="h-full rounded-2xl border border-line bg-alabaster p-6">
                  <span className="inline-block font-mono text-xs text-accent font-medium mb-3">
                    PHASE {stage.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-16 sm:py-20 bg-alabaster border-b border-line">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mb-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
                FAQs
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                Common Questions
              </h2>
            </Reveal>

            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-line bg-white p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-16 border-b border-line bg-canvas">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Complementary Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-line bg-alabaster p-6 hover:bg-white hover:border-ink/25 transition-all flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {item.shortDescription}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        heading={`Ready to Launch Your ${service.shortTitle} Initiative?`}
        description="Speak with STIROX Technologies to review your requirements and delivery roadmap."
      />
    </>
  );
}
