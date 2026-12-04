import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Terms & Conditions | ${siteConfig.companyName}`,
  description: `Terms and Conditions governing access to and use of the ${siteConfig.companyName} corporate website.`,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 bg-canvas">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm font-mono text-subtle">
          Effective Date: Configurable upon official publication &middot;{" "}
          {siteConfig.companyName}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this website operated by{" "}
              {siteConfig.companyName}, you agree to comply with these Terms and
              Conditions and applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              2. Intellectual Property
            </h2>
            <p>
              All original copy, architectural visuals, trademarks, and the
              STIROX brand identity presented on this website are the property
              of {siteConfig.companyName} unless otherwise noted. Unauthorized
              reproduction or redistribution is prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              3. Informational Purpose &amp; Engagements
            </h2>
            <p>
              Content published on this website—including service descriptions
              and technical insights—is provided for general informational
              purposes. Formal software development, consulting, or support
              engagements are governed exclusively by mutually executed project
              agreements and statements of work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              4. Updates &amp; Inquiries
            </h2>
            <p>
              {siteConfig.companyName} may update these terms periodically to
              reflect operational or legal updates. Questions may be directed
              through our{" "}
              <a href="/contact" className="text-ink underline hover:text-accent">
                Contact page
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
