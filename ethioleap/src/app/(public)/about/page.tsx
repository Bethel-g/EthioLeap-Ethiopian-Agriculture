"use client";

import { useApi } from "@/hooks/useApi";
import { SiteContent } from "@/lib/types";
import { PageLoader } from "@/components/ui/Spinner";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { data: contents, isLoading } = useApi<SiteContent[]>("/api/Content?section=about");
  const { data: missionContents } = useApi<SiteContent[]>("/api/Content?section=mission");
  const { data: visionContents } = useApi<SiteContent[]>("/api/Content?section=vision");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  if (isLoading) return <PageLoader />;

  const getValue = (items: SiteContent[] | null, key: string) =>
    items?.find((c) => c.key === key)?.value || "";

  const aboutTitle = getValue(contents, "about_title");
  const aboutDesc = getValue(contents, "about_description");
  const missionText = getValue(missionContents, "mission_text");
  const visionText = getValue(visionContents, "vision_text");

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
            <span className="text-sm font-medium text-green-200">{t.aboutPage.badge}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            {t.aboutPage.title.split(" ").slice(0, 1)} <span className="text-green-300">{t.aboutPage.title.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="text-green-100/70 text-xl max-w-2xl leading-relaxed">
            {t.aboutPage.description}
          </p>
        </div>
      </section>

      <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-6`}>
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.about.ourStory}</span>
              </div>
              <h2 className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-6 leading-tight`}>
                {aboutTitle || "Ethio-Leap Agrotech"}
              </h2>
              <p className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed mb-4 text-lg`}>
                {aboutDesc || t.about.description}
              </p>
              <p className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed text-lg`}>
                By the year 2030, our goal is to revolutionize the agricultural methods of 100,000 Ethiopian smallholder farmers, creating sustainable livelihoods and food security for communities across the nation.
              </p>
            </div>
            <div className="relative">
              <div className={`aspect-[4/3] bg-gradient-to-br ${isDark ? "from-green-900/30 via-emerald-900/20 to-teal-900/30" : "from-green-100 via-emerald-50 to-teal-100"} rounded-3xl flex items-center justify-center shadow-2xl shadow-green-900/10`}>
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
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Growth</p>
                    <p className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>+247%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-24 ${isDark ? "bg-gray-800" : "bg-gradient-to-b from-gray-50 to-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-modern p-10 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg shadow-green-500/20">
                🎯
              </div>
              <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-4`}>{t.about.mission}</h3>
              <p className={`${isDark ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {missionText || t.about.missionText}
              </p>
            </div>
            <div className="card-modern p-10 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg shadow-blue-500/20">
                🔭
              </div>
              <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-4`}>{t.about.vision}</h3>
              <p className={`${isDark ? "text-gray-400" : "text-gray-600"} leading-relaxed`}>
                {visionText || t.about.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-12`}>{t.about.coreValues}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {t.about.values.map((value, i) => (
              <div
                key={value}
                className={`px-8 py-4 ${isDark ? "bg-green-900/20 border-green-800 text-green-400" : "bg-gradient-to-r from-green-50 to-emerald-50 border-green-100 text-green-700"} border rounded-2xl font-semibold hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 hover:-translate-y-0.5`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
