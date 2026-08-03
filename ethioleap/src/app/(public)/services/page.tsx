"use client";

import { useApi } from "@/hooks/useApi";
import { Service } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
  const { data: services, isLoading } = useApi<Service[]>("/api/Services");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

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
            <span className="text-sm font-medium text-green-200">{t.services.badge}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t.services.title.split(" ").slice(0, 2).join(" ")} <span className="text-green-300">{t.services.title.split(" ").slice(2).join(" ")}</span>
          </h1>
          <p className="text-green-100/70 text-xl max-w-2xl leading-relaxed">
            {t.services.description}
          </p>
        </div>
      </section>

      <section className={`py-24 ${isDark ? "bg-gray-900" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services?.map((service, i) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="card-modern p-10 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  🌱
                </div>
                <h2 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-4 group-hover:text-green-600 transition-colors`}>
                  {service.title}
                </h2>
                <p className={`${isDark ? "text-gray-400" : "text-gray-600"} leading-relaxed line-clamp-3`}>
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-green-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t.services.readMore}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
