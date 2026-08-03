"use client";

import { useApi } from "@/hooks/useApi";
import { NewsArticle } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import Link from "next/link";

export default function NewsPage() {
  const { data: articles, isLoading } = useApi<NewsArticle[]>("/api/News?publishedOnly=true");

  if (isLoading) return <PageLoader />;

  return (
    <>
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-green-400 rounded-full blur-3xl animate-blob" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-300 rounded-full blur-3xl animate-blob" style={{animationDelay: '3s'}} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-green-300 rounded-full" />
            <span className="text-sm font-medium text-green-200">Latest Updates</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            News & <span className="text-green-300">Articles</span>
          </h1>
          <p className="text-green-100/70 text-xl max-w-2xl leading-relaxed">
            Stay updated with our latest news, insights, and agricultural innovations.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles?.map((article, i) => (
              <Link
                key={article.id}
                href={`/news/${article.id}`}
                className="card-modern overflow-hidden group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 flex items-center justify-center relative overflow-hidden">
                  <svg className="w-14 h-14 text-green-300 group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <div className="absolute top-0 right-0 w-20 h-20 bg-green-200/30 rounded-bl-full" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full">
                      {new Date(article.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                    {article.author && (
                      <span className="text-xs text-gray-400">By {article.author}</span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">
                    {article.summary || article.content.substring(0, 150)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
