import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const currentYear = 2026;
  const featuredServices = services.slice(0, 7);
  const featuredIndustries = industries.slice(0, 7);

  const socialEntries = [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "X / Twitter", href: siteConfig.social.twitter },
    { label: "GitHub", href: siteConfig.social.github },
    { label: "Instagram", href: siteConfig.social.instagram },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-line bg-alabaster">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Company Summary */}
          <div className="col-span-2 lg:col-span-4 space-y-4 sm:space-y-6">
            <BrandLogo size="footer" theme="dark" />
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              {siteConfig.companyName} helps businesses transform ideas into
              intelligent software, cloud platforms, and digital transformation
              solutions.
            </p>
            <p className="text-xs font-mono text-subtle">
              {siteConfig.registeredLabel} &middot; Kolhapur, Maharashtra, India
            </p>

            <div className="pt-1">
              {socialEntries.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {socialEntries.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-muted hover:text-ink hover:border-ink/40 transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] font-mono text-subtle">
                  Social profiles configurable in config/site.js
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-subtle mb-4 sm:mb-5">
              Company
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-ink transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-ink transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/expertise" className="text-muted hover:text-ink transition-colors">
                  Our Expertise
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-muted hover:text-ink transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-ink transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-subtle mb-4 sm:mb-5">
              Services
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-muted hover:text-ink transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-ink hover:text-accent font-medium transition-colors"
                >
                  All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-subtle mb-4 sm:mb-5">
              Industries
            </h3>
            <ul className="space-y-2.5 sm:space-y-3 text-sm">
              {featuredIndustries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="text-muted hover:text-ink transition-colors"
                  >
                    {industry.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="text-ink hover:text-accent font-medium transition-colors"
                >
                  All Industries →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] text-subtle mb-4 sm:mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-muted">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-ink/70 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="block text-ink hover:text-accent transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                  {!siteConfig.contact.emailVerified && (
                    <span className="text-[11px] font-mono text-subtle">
                      [Placeholder]
                    </span>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-ink/70 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  {siteConfig.contact.phones.map((item) => (
                    <a
                      key={item.tel}
                      href={`tel:${item.tel}`}
                      className="block text-ink hover:text-accent transition-colors whitespace-nowrap"
                    >
                      {item.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-ink/70 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-ink leading-relaxed">
                    {siteConfig.contact.address.verified
                      ? siteConfig.contact.address.fullFormatted
                      : siteConfig.contact.address.line1}
                  </span>
                  {!siteConfig.contact.address.verified && (
                    <span className="text-[11px] font-mono text-subtle">
                      [Address Configurable]
                    </span>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle text-center sm:text-left">
          <p>
            © {currentYear} {siteConfig.companyName} All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-ink transition-colors py-1"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-ink transition-colors py-1"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
