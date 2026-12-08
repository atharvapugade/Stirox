"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";

const HOME_FAQS = [
  {
    question: "Who is STIROX Technologies Pvt. Ltd.?",
    answer:
      "STIROX Technologies Pvt. Ltd. is an IT and software development company registered in December 2026 and headquartered in Kolhapur, Maharashtra, India. We design and engineer custom software, websites, web applications, mobile apps, AI solutions, ERP/CRM systems, and cloud platforms.",
  },
  {
    question: "Where is STIROX Technologies located in Kolhapur?",
    answer:
      "Our corporate office is at 900/6, Bhagyrekha Apartment, Vrundavan Colony, Rachanakar Soc., Devkar Panand Road, Behind Kushal (Valvekar) Hospital, Landmark: Yashwant Lawn, Kolhapur, Maharashtra 416007, India. You can reach us at hr@stirox.in or call +91 9561701860 / +91 9322299788.",
  },
  {
    question: "What IT and software services does STIROX provide in Kolhapur?",
    answer:
      "STIROX provides end-to-end IT services in Kolhapur and globally, including custom software development, website design and development, SaaS web applications, iOS and Android mobile apps, AI and machine learning automation, ERP and CRM platforms, e-commerce development, cloud DevOps, UI/UX design, API integrations, technical SEO, and ongoing software maintenance.",
  },
  {
    question: "Does STIROX work only with businesses in Kolhapur or also outside?",
    answer:
      "While registered and headquartered in Kolhapur, Maharashtra, STIROX Technologies works with startups, SMEs, and enterprises across Maharashtra, India, and international markets.",
  },
  {
    question: "How can I start an IT or software project with STIROX?",
    answer:
      "You can submit your project requirements on our Contact page, email hr@stirox.in, or call +91 9561701860 / +91 9322299788 to schedule a discovery consultation.",
  },
];

export function FaqGeoSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const schema = getFaqSchema(HOME_FAQS);

  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-canvas border-b border-line">
      {schema && <JsonLd data={schema} />}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 sm:mb-10">
          <SectionHeader
            eyebrow="Frequently Asked Questions"
            title={`About ${siteConfig.shortName} in Kolhapur`}
            description="Clear answers about our company, registration, Kolhapur office, and IT engineering services."
          />
        </Reveal>

        <div className="border-t border-line">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-subtle transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-6 text-sm sm:text-base text-muted leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
