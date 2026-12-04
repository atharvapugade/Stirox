import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/animations/MotionPrimitives";

export function CtaSection({
  heading = "Have an Idea? Let's Build Something Extraordinary.",
  description = "Tell us what you're building. We'll help turn your goals into clean, reliable software.",
  buttonLabel = "Start a Conversation",
  buttonHref = "/contact",
}) {
  return (
    <section className="relative py-12 sm:py-20 lg:py-24 overflow-hidden bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-line bg-alabaster p-6 sm:p-14 shadow-[0_14px_40px_rgba(11,14,20,0.05)]">
            <div
              className="pointer-events-none absolute -right-8 -bottom-10 opacity-[0.05]"
              aria-hidden="true"
            >
              <Image
                src={siteConfig.logo.mark}
                alt=""
                width={siteConfig.logo.markWidth}
                height={siteConfig.logo.markHeight}
                className="h-44 sm:h-64 w-auto object-contain"
              />
            </div>

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink leading-[1.12]">
                  {heading}
                </h2>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href={buttonHref}
                  className="group inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-ink/90 hover:shadow-[0_10px_28px_rgba(11,14,20,0.18)] sm:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
                >
                  <span>{buttonLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
