"use client";

import { useApi } from "@/hooks/useApi";
import { Testimonial } from "@/lib/types";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function TestimonialsCarousel() {
  const { data: testimonials } = useApi<Testimonial[]>("/api/Testimonials");
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className={`py-24 ${isDark ? "bg-gray-900" : "bg-gradient-to-b from-gray-50 to-white"} relative`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 ${isDark ? "bg-green-900/30" : "bg-green-50"} rounded-full mb-4`}>
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
            <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>{t.testimonials.badge}</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t.testimonials.title.split(" ").slice(0, 2).join(" ")} <span className="gradient-text">{t.testimonials.title.split(" ").slice(2).join(" ")}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              className="card-modern p-8 relative group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="absolute top-6 right-6 text-6xl font-serif text-green-100 leading-none select-none">
                &ldquo;
              </div>

              <div className="flex items-center gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className={`${isDark ? "text-gray-300" : "text-gray-600"} italic mb-8 leading-relaxed relative z-10`}>
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className={`flex items-center gap-4 pt-6 border-t ${isDark ? "border-gray-700" : "border-gray-100"}`}>
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-green-500/20">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{testimonial.name}</p>
                  {testimonial.role && <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{testimonial.role}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
