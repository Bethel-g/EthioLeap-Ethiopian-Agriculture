"use client";

import { ReactNode } from "react";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import { useTheme } from "@/context/ThemeContext";

export default function PublicLayout({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={isDark ? "dark" : ""}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
