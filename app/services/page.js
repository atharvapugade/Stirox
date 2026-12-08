import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconRenderer } from "@/components/ui/IconRenderer";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata = buildPageMetadata({
  title: `IT & Software Development Services in Kolhapur | ${siteConfig.companyName}`,
  description:
    "Full-spectrum IT services from STIROX Technologies Pvt. Ltd. in Kolhapur, Maharashtra—custom software, web & mobile apps, AI/ML, ERP/CRM, cloud engineering, and IT consulting.",
  path: "/services",
  keywords: [
    "IT Services in Kolhapur",
    "Software Development Kolhapur",
    "Web Development Company Kolhapur",
    "Mobile App Development Kolhapur",
    "AI Solutions Maharashtra",
    "STIROX Technologies Services",
  ],
});

export default function ServicesPage() {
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
              { name: "Services", href: "/services" },
            ]}
          />
          <Reveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle mb-3">
              What We Deliver
            </p>
            <h1 className="font-display text-[1.9rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-ink max-w-4xl leading-[1.08]">
              Software &amp; Digital Engineering Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Practical, scalable digital solutions built around your operational goals.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-20 border-b border-line bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {services.map((service, idx) => (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl sm:rounded-2xl border border-line bg-white p-5 sm:p-7 transition-all duration-300 sm:hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_14px_34px_rgba(11,14,20,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster text-ink group-hover:bg-ink group-hover:text-white transition-colors duration-300">
                        <IconRenderer name={service.icon} className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-subtle">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-ink tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-muted group-hover:text-ink transition-colors">
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
