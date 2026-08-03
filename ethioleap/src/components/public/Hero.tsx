"use client";

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden gradient-hero">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-400/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-20 -left-20 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl animate-blob delay-2000" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl animate-blob delay-4000" style={{animationDelay: '4s'}} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-dark rounded-full mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-200 text-sm font-medium">{t.hero.badge}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              {t.hero.title1}
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-green-200 via-emerald-300 to-teal-200">
                  {t.hero.title2}
                </span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8c30-6 60-8 98-6s68 4 98-2" stroke="url(#grad)" strokeWidth="3" strokeLinecap="round"/>
                  <defs><linearGradient id="grad" x1="0" y1="0" x2="200" y2="0"><stop stopColor="#6ee7b7"/><stop offset="1" stopColor="#34d399"/></linearGradient></defs>
                </svg>
              </span>
              <br />
              <span className="text-white">{t.hero.title3}</span>
            </h1>

            <p className="text-xl text-green-100/80 mb-4 font-medium">
              {t.hero.subtitle}
            </p>
            <p className="text-green-200/60 mb-10 max-w-lg leading-relaxed">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/services" className="btn-primary group">
                <span className="flex items-center gap-2">
                  {t.hero.getStarted}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
              <Link href="/about" className="btn-outline group">
                <span className="flex items-center gap-2">
                  {t.hero.learnMore}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { label: t.hero.noSoil, icon: "🌱", color: "from-green-500/20 to-emerald-500/20" },
                { label: t.hero.waterBased, icon: "💧", color: "from-blue-500/20 to-cyan-500/20" },
                { label: t.hero.faster, icon: "⚡", color: "from-yellow-500/20 to-orange-500/20" },
                { label: t.hero.moreYield, icon: "📈", color: "from-purple-500/20 to-pink-500/20" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-4 py-2.5 glass-dark rounded-xl animate-slide-up"
                  style={{ animationDelay: `${i * 100 + 400}ms` }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm font-medium text-white/90">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center animate-slide-in-right">
            <div className="relative">
              <div className="relative w-80 h-80">
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-green-400/30 to-emerald-500/30 backdrop-blur-sm border border-white/10 animate-float" />
                <div className="absolute top-0 right-0 glass-dark rounded-2xl p-4 animate-float" style={{animationDelay: '1s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/50 text-xs">Growth</p>
                      <p className="text-white font-bold text-sm">+247%</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-10 -left-8 glass-dark rounded-2xl p-4 animate-float" style={{animationDelay: '2s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/50 text-xs">Farms</p>
                      <p className="text-white font-bold text-sm">100K+</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-20 right-0 glass-dark rounded-2xl p-4 animate-float" style={{animationDelay: '3s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/50 text-xs">Certified</p>
                      <p className="text-white font-bold text-sm">100%</p>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-white/20 animate-pulse-glow">
                    <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path d="M0 120L48 108C96 96 192 72 288 66C384 60 480 72 576 78C672 84 768 84 864 78C960 72 1056 60 1152 60C1248 60 1344 72 1392 78L1440 84V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" fill={isDark ? "#0a0f1a" : "white"}/>
        </svg>
      </div>
    </section>
  );
}
