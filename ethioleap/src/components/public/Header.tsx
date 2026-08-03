"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

const navLinks = [
  { href: "/", labelKey: "home" as const },
  { href: "/about", labelKey: "about" as const },
  { href: "/services", labelKey: "services" as const },
  { href: "/products", labelKey: "shop" as const },
  { href: "/projects", labelKey: "projects" as const },
  { href: "/news", labelKey: "news" as const },
  { href: "/contact", labelKey: "contact" as const },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { t, locale, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? isDark
            ? "bg-gray-900/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-gray-800"
            : "bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/25 group-hover:shadow-green-500/40 transition-all duration-300 group-hover:scale-105">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <span className={`text-xl font-bold transition-colors duration-300 ${scrolled ? (isDark ? "text-white" : "text-gray-900") : "text-white"}`}>
              Ethio<span className="text-green-500">Leap</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? isDark
                      ? "text-gray-300 hover:text-green-400 hover:bg-gray-800"
                      : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {t.nav[link.labelKey]}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-all ${
                scrolled
                  ? isDark
                    ? "text-gray-400 hover:text-white hover:bg-gray-800"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {locale === "en" ? "አማ" : "EN"}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all ${
                scrolled
                  ? isDark
                    ? "text-gray-400 hover:text-yellow-400 hover:bg-gray-800"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                      scrolled
                        ? isDark
                          ? "text-green-400 hover:bg-gray-800"
                          : "text-green-600 hover:bg-green-50"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {t.nav.admin}
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                    scrolled
                      ? isDark
                        ? "text-green-400 hover:bg-gray-800"
                        : "text-green-600 hover:bg-green-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {user?.fullName || user?.username}
                </Link>
                <button
                  onClick={logout}
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                    scrolled
                      ? isDark
                        ? "text-gray-500 hover:text-red-400 hover:bg-gray-800"
                        : "text-gray-500 hover:text-red-600 hover:bg-red-50"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {t.nav.signOut}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`px-4 py-2 text-sm font-medium rounded-xl transition-all ${
                    scrolled
                      ? isDark
                        ? "text-gray-300 hover:text-green-400 hover:bg-gray-800"
                        : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {t.nav.signIn}
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:-translate-y-0.5"
                >
                  {t.nav.getStarted}
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? (isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100") : "text-white hover:bg-white/10"}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div className={`py-4 space-y-1 border-t ${isDark ? "border-gray-800" : "border-white/10"}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${scrolled ? (isDark ? "text-gray-300 hover:text-green-400 hover:bg-gray-800" : "text-gray-600 hover:text-green-600 hover:bg-green-50") : "text-white/80 hover:text-white hover:bg-white/10"}`}
              >
                {t.nav[link.labelKey]}
              </Link>
            ))}
            <div className="pt-2 px-4 space-y-2">
              {/* Mobile toggles */}
              <div className="flex gap-2">
                <button onClick={toggleLanguage} className={`flex-1 px-4 py-3 text-sm font-bold rounded-xl border ${isDark ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                  {locale === "en" ? "አማ" : "EN"}
                </button>
                <button onClick={toggleTheme} className={`flex-1 px-4 py-3 rounded-xl border ${isDark ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                  {isDark ? "☀️ Light" : "🌙 Dark"}
                </button>
              </div>
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsOpen(false)} className="block text-center px-4 py-3 bg-green-50 text-green-700 text-sm font-semibold rounded-xl dark:bg-green-900/30 dark:text-green-400">
                    {t.nav.myDashboard}
                  </Link>
                  <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-center px-4 py-3 text-red-600 text-sm font-medium rounded-xl hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20">
                    {t.nav.signOut}
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setIsOpen(false)} className={`block text-center px-4 py-3 text-sm font-medium rounded-xl border ${isDark ? "border-gray-700 text-gray-300 hover:bg-gray-800" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                    {t.nav.signIn}
                  </Link>
                  <Link href="/register" onClick={() => setIsOpen(false)} className="block text-center px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold rounded-xl">
                    {t.nav.getStarted}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
