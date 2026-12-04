import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Privacy Policy | ${siteConfig.companyName}`,
  description: `Privacy Policy outlining how ${siteConfig.companyName} collects, uses, and safeguards inquiry and website information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 bg-canvas">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm font-mono text-subtle">
          Effective Date: Configurable upon official publication &middot;{" "}
          {siteConfig.companyName}
        </p>

        <div className="mt-10 space-y-8 text-sm sm:text-base text-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit an inquiry through our contact form, we collect the
              information you voluntarily provide—such as your name, business
              email address, phone number, company name, service interest, and
              project description.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              2. How We Use Information
            </h2>
            <p>
              We use submitted details strictly to respond to your project or
              consultation inquiry, prepare relevant technical proposals, and
              communicate regarding requested services. We do not sell or rent
              personal or corporate contact details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              3. Data Security &amp; Retention
            </h2>
            <p>
              We apply reasonable administrative and technical safeguards to
              protect submitted inquiry information from unauthorized access,
              alteration, or disclosure, and retain records only as long as
              necessary for business communication or legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-ink">
              4. Your Rights &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              submitted contact details at any time by reaching out via our{" "}
              <a href="/contact" className="text-ink underline hover:text-accent">
                Contact page
              </a>{" "}
              or emailing{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-ink font-medium underline hover:text-accent"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
