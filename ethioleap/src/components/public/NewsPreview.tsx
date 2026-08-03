"use client";

import { useApi } from "@/hooks/useApi";
import { NewsArticle } from "@/lib/types";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function NewsPreview() {
  const { data: articles } = useApi<NewsArticle[]>("/api/News?publishedOnly=true");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  if (!articles || articles.length === 0) return null;

  return (
    <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-4`}>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.news.badge}</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t.news.title.split(" & ")[0]} <span className="gradient-text">{t.news.title.split(" & ")[1]}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article, i) => (
            <Link
              key={article.id}
              href={`/news/${article.id}`}
              className="card-modern overflow-hidden group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`aspect-[16/9] bg-gradient-to-br ${isDark ? "from-green-900/30 via-emerald-900/20 to-teal-900/30" : "from-green-100 via-emerald-50 to-teal-100"} flex items-center justify-center relative overflow-hidden`}>
                <svg className={`w-14 h-14 ${isDark ? "text-green-700" : "text-green-300"} group-hover:scale-110 transition-transform duration-500`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <div className={`absolute top-0 right-0 w-20 h-20 ${isDark ? "bg-green-800/30" : "bg-green-200/30"} rounded-bl-full`} />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`px-3 py-1 ${isDark ? "bg-green-900/30 text-green-400" : "bg-green-50 text-green-700"} text-xs font-semibold rounded-full`}>
                    {new Date(article.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                  <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                    {new Date(article.createdAt).toLocaleDateString("en-US", { year: "numeric" })}
                  </span>
                </div>
                <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"} mb-2 group-hover:text-green-600 transition-colors line-clamp-2`}>
                  {article.title}
                </h3>
                <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"} line-clamp-2 leading-relaxed`}>
                  {article.summary || article.content.substring(0, 120)}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors group"
          >
            {t.news.viewAll}
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
