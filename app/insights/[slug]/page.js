import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { buildPageMetadata, getArticleSchema } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { insights, getInsightBySlug } from "@/lib/data/insights";
import { JsonLd } from "@/components/ui/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaSection } from "@/components/sections/CtaSection";

export async function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.seoTitle || `${article.title} | ${siteConfig.shortName}`,
    description: article.seoDescription || article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: article.tags,
  });
}

export default async function InsightArticlePage({ params }) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = insights.filter((a) =>
    article.relatedSlugs?.includes(a.slug)
  );

  return (
    <>
      <JsonLd data={getArticleSchema(article)} />

      <article className="pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-line bg-canvas">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Insights", href: "/insights" },
              { name: article.title, href: `/insights/${article.slug}` },
            ]}
          />

          <header className="pb-8 border-b border-line">
            <span className="inline-flex items-center rounded-full border border-line bg-alabaster px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-accent mb-4">
              {article.category}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] text-ink leading-[1.12]">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              {article.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-mono text-muted">
              <span className="inline-flex items-center gap-1.5 text-ink font-medium">
                <User className="w-3.5 h-3.5 text-subtle" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-subtle" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-subtle" />
                {article.readTime}
              </span>
            </div>
          </header>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base sm:text-[17px] text-muted leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-line flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-subtle mr-2">
              Topics:
            </span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-line bg-alabaster px-2.5 py-1 text-xs font-mono text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Insights</span>
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 bg-alabaster border-b border-line">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-ink mb-6">
              Related Insights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-line bg-white p-6 hover:border-ink/25 transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono text-accent">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection />
    </>
  );
}
