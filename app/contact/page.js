import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = buildPageMetadata({
  title: `Contact Us | ${siteConfig.companyName} — Kolhapur IT & Software Partner`,
  description:
    "Contact STIROX Technologies Pvt. Ltd. in Kolhapur, Maharashtra (Devkar Panand Road, 416007). Email hr@stirox.in or call +91 9561701860 / +91 9322299788 for custom software, web, mobile, and AI projects.",
  path: "/contact",
  keywords: [
    "Contact STIROX Technologies",
    "STIROX Kolhapur Address",
    "IT Company Devkar Panand Kolhapur",
    "Software Development Kolhapur Contact",
  ],
});

export default function ContactPage() {
  const hasWhatsapp =
    siteConfig.contact.whatsappVerified && siteConfig.contact.whatsappNumber;
  const whatsappHref = hasWhatsapp
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        "Hello STIROX Technologies, I would like to discuss a project."
      )}`
    : null;

  return (
    <>
      <section className="pt-24 pb-10 sm:pt-36 sm:pb-16 border-b border-line bg-subtle-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[760px] bg-radial-soft"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact Us", href: "/contact" },
            ]}
          />
          <Reveal>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-subtle mb-3">
              Start a Conversation
            </p>
            <h1 className="font-display text-[1.9rem] sm:text-5xl font-bold tracking-[-0.03em] text-ink max-w-3xl leading-[1.08]">
              Let&apos;s Discuss Your Project
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              Share your goals and requirements. Our team will respond with clear next steps.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <Reveal>
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink">
                    Direct Contact Channels
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">
                    Reach out to {siteConfig.companyName} directly by email,
                    office visit, or project inquiry form.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-alabaster text-ink">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-subtle">
                        Official Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm font-medium text-ink hover:text-accent transition-colors mt-0.5 block break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-alabaster text-ink">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-subtle">
                        Phone Numbers
                      </p>
                      <div className="mt-0.5 space-y-1">
                        {siteConfig.contact.phones.map((item) => (
                          <a
                            key={item.tel}
                            href={`tel:${item.tel}`}
                            className="block text-sm font-medium text-ink hover:text-accent transition-colors"
                          >
                            {item.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-alabaster text-ink">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-subtle">
                        Office Address
                      </p>
                      <p className="text-sm font-medium text-ink mt-0.5 leading-relaxed">
                        {siteConfig.contact.address.line1}
                      </p>
                      <p className="text-xs text-muted mt-0.5 leading-relaxed">
                        {siteConfig.contact.address.line2},{" "}
                        {siteConfig.contact.address.city},{" "}
                        {siteConfig.contact.address.state}{" "}
                        {siteConfig.contact.address.postalCode},{" "}
                        {siteConfig.contact.address.country}
                      </p>
                      {siteConfig.contact.googleMapsLink && (
                        <a
                          href={siteConfig.contact.googleMapsLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                        >
                          <span>Open in Google Maps</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-alabaster text-ink">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-subtle">
                        Consultation Hours
                      </p>
                      <p className="text-sm font-medium text-ink mt-0.5">
                        {siteConfig.contact.businessHours}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-line">
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  ) : (
                    <div className="rounded-xl border border-line bg-alabaster p-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <MessageSquare className="w-4 h-4 text-accent" />
                        <span>WhatsApp Business Direct CTA</span>
                      </div>
                      <p className="mt-1 text-xs text-muted leading-relaxed">
                        Add your verified WhatsApp number in{" "}
                        <code className="font-mono text-ink">
                          config/site.js
                        </code>{" "}
                        to enable one-click WhatsApp chat.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-line bg-white overflow-hidden shadow-sm">
                {siteConfig.contact.googleMapsEmbedUrl ? (
                  <iframe
                    title="STIROX Technologies Office Location"
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    className="w-full h-64 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-6">
                    <p className="text-xs font-mono uppercase tracking-wider text-subtle mb-1.5">
                      Location Map Integration
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                      Google Maps embed activates automatically once your office
                      address and{" "}
                      <code className="font-mono text-xs text-ink break-all">
                        NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL
                      </code>{" "}
                      are supplied.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <Reveal delay={0.06}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
