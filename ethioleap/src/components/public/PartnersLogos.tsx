"use client";

import { useApi } from "@/hooks/useApi";
import { Partner } from "@/lib/types";
import { useTheme } from "@/context/ThemeContext";

export default function PartnersLogos() {
  const { data: partners } = useApi<Partner[]>("/api/Partners");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!partners || partners.length === 0) return null;

  return (
    <section className={`py-20 ${isDark ? "bg-gray-900" : "bg-white"} border-t ${isDark ? "border-gray-800" : "border-gray-100"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-sm font-semibold ${isDark ? "text-gray-500" : "text-gray-400"} uppercase tracking-widest`}>
            Trusted by industry leaders
          </h2>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="flex items-center justify-center opacity-40 hover:opacity-100 transition-all duration-500 hover:scale-105"
            >
              {partner.logoUrl ? (
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  className="h-10 md:h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500"
                />
              ) : (
                <span className={`text-xl font-bold ${isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"} transition-colors`}>
                  {partner.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
