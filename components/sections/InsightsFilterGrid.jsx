"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export function InsightsFilterGrid({ articles }) {
  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? articles
      : articles.filter((a) => a.category === activeCategory);

  return (
    <div>
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar gap-2 mb-8 sm:mb-10 pb-5 border-b border-line -mx-4 px-4 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all ${
              activeCategory === cat
                ? "bg-ink text-white font-semibold"
                : "border border-line bg-white text-muted hover:text-ink hover:border-ink/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_14px_34px_rgba(11,14,20,0.06)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-accent mb-5">
                <span>{article.category}</span>
                <span className="inline-flex items-center gap-1 text-subtle">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="font-display text-xl font-semibold text-ink tracking-tight leading-snug">
                {article.title}
              </h2>

              <p className="mt-3 text-sm text-muted leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-7 pt-4 border-t border-line flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 text-subtle font-mono">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-ink">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
