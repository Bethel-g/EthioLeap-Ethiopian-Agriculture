"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import api from "@/lib/api";

const serviceLinks = [
  "Greenhouse Installation",
  "Nutrient Systems",
  "Agriculture Training",
  "Agronomic Consultancy",
  "Hydroponic Product",
];

const companyLinks = [
  { labelKey: "about" as const, href: "/about" },
  { labelKey: "projects" as const, href: "/projects" },
  { labelKey: "news" as const, href: "/news" },
  { labelKey: "contact" as const, href: "/contact" },
];

const socialLinks = [
  { name: "Facebook", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
  { name: "Instagram", icon: "M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm3.5-6.5a.5.5 0 110-1 .5.5 0 010 1z" },
  { name: "Twitter", icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
  { name: "YouTube", icon: "M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.43zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" },
];

const companyLabelMap: Record<string, string> = {
  about: "About us",
  projects: "Projects",
  news: "News & Articles",
  contact: "Contact",
};

const companyLabelMapAm: Record<string, string> = {
  about: "ስለ እኛ",
  projects: "ፕሮጀክቶች",
  news: "ዜና እና ጽሑፎች",
  contact: "ያግኙን",
};

export default function Footer() {
  const { theme } = useTheme();
  const { t, locale } = useLanguage();
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [subscribeMessage, setSubscribeMessage] = useState("");

  const isDark = theme === "dark";

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribeStatus("loading");
    try {
      const res = await api.post<{ success: boolean; message: string }>(
        "/api/Newsletter",
        { email },
        { token: false }
      );
      if (res.success) {
        setSubscribeStatus("success");
        setSubscribeMessage(res.message || t.footer.subscribeSuccess);
        setEmail("");
      } else {
        setSubscribeStatus("error");
        setSubscribeMessage(res.message || t.footer.subscribeError);
      }
    } catch {
      setSubscribeStatus("error");
      setSubscribeMessage(t.footer.subscribeError);
    }
  };

  return (
    <footer className={`${isDark ? "bg-gray-950 text-gray-400" : "bg-gray-950 text-gray-300"} relative overflow-hidden`}>
      <div className="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Ethio<span className="text-green-400">Leap</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              {t.footer.brand}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 bg-gray-800/50 rounded-xl flex items-center justify-center text-gray-500 hover:text-white hover:bg-green-600 transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              {t.footer.services}
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-sm text-gray-500 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-green-400 transition-colors" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              {t.footer.company}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-green-400 transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-gray-700 rounded-full group-hover:bg-green-400 transition-colors" />
                    {locale === "am" ? companyLabelMapAm[link.labelKey] : companyLabelMap[link.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">
              {t.footer.newsletter}
            </h3>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                required
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
              <button
                type="submit"
                disabled={subscribeStatus === "loading"}
                className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-500/20 hover:shadow-green-500/30 disabled:opacity-50"
              >
                {subscribeStatus === "loading" ? "..." : t.footer.subscribe}
              </button>
              {subscribeStatus !== "idle" && (
                <p className={`text-xs ${subscribeStatus === "success" ? "text-green-400" : "text-red-400"}`}>
                  {subscribeMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t.footer.terms}
            </a>
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t.footer.privacy}
            </a>
            <a href="#" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              {t.footer.cookies}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
