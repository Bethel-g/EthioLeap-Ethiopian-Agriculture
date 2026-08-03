"use client";

import { useApi } from "@/hooks/useApi";
import { Service } from "@/lib/types";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

const iconMap: Record<string, { emoji: string; gradient: string }> = {
  greenhouse: { emoji: "🏭", gradient: "from-green-400 to-emerald-500" },
  hydroponic: { emoji: "🌱", gradient: "from-emerald-400 to-teal-500" },
  nursery: { emoji: "🌿", gradient: "from-teal-400 to-cyan-500" },
  precision: { emoji: "📊", gradient: "from-blue-400 to-indigo-500" },
  franchise: { emoji: "🏪", gradient: "from-purple-400 to-pink-500" },
};

export default function ServicesGrid() {
  const { data: services } = useApi<Service[]>("/api/Services");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  return (
    <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-gradient-to-b from-gray-50 to-white"} relative`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-4`}>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.services.badge}</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-4`}>
            {t.services.title.split(" ").slice(0, 2).join(" ")} <span className="gradient-text">{t.services.title.split(" ").slice(2).join(" ")}</span>
          </h2>
          <p className={`${isDark ? "text-gray-400" : "text-gray-600"} max-w-2xl mx-auto text-lg`}>
            {t.services.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.slice(0, 6).map((service, i) => {
            const icon = iconMap[service.icon || ""] || { emoji: "🌱", gradient: "from-green-400 to-emerald-500" };
            return (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="card-modern p-8 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${icon.gradient} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {icon.emoji}
                </div>
                <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-3 group-hover:text-green-600 transition-colors`}>
                  {service.title}
                </h3>
                <p className={`${isDark ? "text-gray-400" : "text-gray-600"} line-clamp-3 leading-relaxed`}>
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-green-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {t.services.learnMore}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            );
          })}
          {services && services.length === 0 && (
            <div className="col-span-full text-center py-16">
              <div className={`w-16 h-16 ${isDark ? "bg-gray-800" : "bg-gray-100"} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <svg className={`w-8 h-8 ${isDark ? "text-gray-500" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <p className={`${isDark ? "text-gray-500" : "text-gray-500"}`}>No services available yet.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
