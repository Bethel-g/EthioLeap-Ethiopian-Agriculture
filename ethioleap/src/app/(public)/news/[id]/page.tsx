"use client";

import { useApi } from "@/hooks/useApi";
import { NewsArticle } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function NewsDetailPage() {
  const params = useParams();
  const { data: article, isLoading } = useApi<NewsArticle>(
    `/api/News/${params.id}`
  );

  if (isLoading) return <PageLoader />;
  if (!article)
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-500">
        Article not found.
      </div>
    );

  return (
    <>
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/news"
            className="text-green-200 hover:text-white text-sm mb-4 inline-flex items-center"
          >
            <svg
              className="w-4 h-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to News
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            {article.title}
          </h1>
          <div className="flex items-center gap-3 mt-4 text-green-200 text-sm">
            <span>
              {new Date(article.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            {article.author && (
              <>
                <span>·</span>
                <span>By {article.author}</span>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {article.summary && (
            <p className="text-xl text-gray-600 mb-8 font-medium leading-relaxed">
              {article.summary}
            </p>
          )}
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
            {article.content}
          </div>
        </div>
      </section>
    </>
  );
}
