"use client";

import { useApi } from "@/hooks/useApi";
import { SiteContent } from "@/lib/types";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPreview() {
  const { data: contents } = useApi<SiteContent[]>("/api/Content?section=about");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  const aboutTitle = contents?.find((c) => c.key === "about_title");
  const aboutText = contents?.find((c) => c.key === "about_description");

  return (
    <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-white"} relative overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-96 h-96 ${isDark ? "bg-green-900/20" : "bg-green-50"} rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`} />
      <div className={`absolute bottom-0 left-0 w-72 h-72 ${isDark ? "bg-emerald-900/20" : "bg-emerald-50"} rounded-full blur-3xl translate-y-1/2 -translate-x-1/2`} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-6`}>
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.about.badge}</span>
            </div>
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-6 leading-tight`}>
              {aboutTitle?.value || (
                <>
                  Ethio-Leap
                  <br />
                  <span className="gradient-text">Agrotech</span>
                </>
              )}
            </h2>
            <p className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed mb-6 text-lg`}>
              {aboutText?.value || t.about.description}
            </p>
            <div className="flex items-center gap-6">
              <a
                href="/about"
                className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors group"
              >
                {t.about.discoverMore}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <div className={`flex items-center gap-2 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {t.about.trusted}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className={`relative rounded-3xl overflow-hidden shadow-2xl ${isDark ? "shadow-green-900/5" : "shadow-green-900/10"}`}>
              <div className={`aspect-[4/3] bg-gradient-to-br ${isDark ? "from-green-900/30 via-emerald-900/20 to-teal-900/30" : "from-green-100 via-emerald-50 to-teal-100"} flex items-center justify-center`}>
                <div className="text-center">
                  <div className={`w-20 h-20 ${isDark ? "bg-gray-800" : "bg-white/80"} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-green-700 font-semibold">Sustainable Farming</p>
                </div>
              </div>
              <div className={`absolute -bottom-4 -right-4 ${isDark ? "bg-gray-800" : "bg-white"} rounded-2xl p-4 shadow-xl animate-float`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Productivity</p>
                    <p className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>+247%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
