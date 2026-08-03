"use client";

import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyChooseUs() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  const reasons = [
    {
      icon: "🍃",
      title: t.whyChoose.organic,
      description: t.whyChoose.organicDesc,
      color: "from-green-400 to-emerald-500",
    },
    {
      icon: "👨‍🔬",
      title: t.whyChoose.expert,
      description: t.whyChoose.expertDesc,
      color: "from-blue-400 to-indigo-500",
    },
    {
      icon: "☀️",
      title: t.whyChoose.energy,
      description: t.whyChoose.energyDesc,
      color: "from-yellow-400 to-orange-500",
    },
    {
      icon: "🎧",
      title: t.whyChoose.support,
      description: t.whyChoose.supportDesc,
      color: "from-purple-400 to-pink-500",
    },
  ];

  return (
    <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-white"} relative overflow-hidden`}>
      <div className={`absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent ${isDark ? "via-green-800" : "via-green-200"} to-transparent`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-4`}>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.whyChoose.badge}</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t.whyChoose.title.split(",")[0]},
            <br />
            <span className="gradient-text">{t.whyChoose.title.split(",")[1]}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="card-modern p-8 text-center group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${reason.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {reason.icon}
              </div>
              <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"} mb-3`}>{reason.title}</h3>
              <p className={`${isDark ? "text-gray-400" : "text-gray-600"} text-sm leading-relaxed`}>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
