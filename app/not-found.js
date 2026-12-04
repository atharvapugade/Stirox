import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export const metadata = {
  title: "Page Not Found | STIROX Technologies Pvt. Ltd.",
  description: "The requested page could not be located on STIROX Technologies.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center pt-28 pb-20 px-4 bg-canvas">
      <div className="max-w-xl w-full rounded-2xl border border-line bg-alabaster p-8 sm:p-12 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white text-ink">
          <Compass className="w-6 h-6" />
        </div>
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-subtle mb-2">
          Error 404
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-muted leading-relaxed">
          The page you are looking for may have moved or is no longer available.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white hover:bg-ink/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-ink/40 transition-colors"
          >
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-ink/40 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
