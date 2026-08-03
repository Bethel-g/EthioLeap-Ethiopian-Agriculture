"use client";

import { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import api from "@/lib/api";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function RegisterPage() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";
  const [form, setForm] = useState({
    username: "", password: "", confirmPassword: "",
    fullName: "", email: "", phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post<{ success: boolean; message: string }>(
        "/api/Auth/register",
        {
          username: form.username,
          password: form.password,
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
        }
      );

      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.message || "Registration failed");
      }
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-gradient-to-br from-gray-50 via-white to-green-50"} flex items-center justify-center px-4`}>
        <div className="w-full max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-3`}>{t.auth.registrationSuccess}</h1>
          <p className={`${isDark ? "text-gray-400" : "text-gray-600"} mb-8`}>{t.auth.registrationSuccessDesc}</p>
          <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors">
            {t.auth.goToSignIn}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-gradient-to-br from-gray-50 via-white to-green-50"} flex items-center justify-center px-4 py-12 relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-100 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-50" />

      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </Link>
          <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"} mb-2`}>{t.auth.createAccount}</h1>
          <p className={`${isDark ? "text-gray-400" : "text-gray-500"}`}>{t.auth.registerDesc}</p>
        </div>

        <div className={`${isDark ? "bg-gray-800 border-gray-700" : "bg-white/80 border-gray-200/50"} backdrop-blur-xl rounded-3xl p-8 border shadow-xl shadow-gray-900/5`}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label={t.auth.fullName} required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="John Doe" />
            <Input label={t.auth.username} required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="johndoe" minLength={3} />
            <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="john@example.com" />
            <Input label={t.auth.phone} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+251911234567" />
            <Input label={t.auth.password} type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" minLength={6} />
            <Input label={t.auth.confirmPassword} type="password" required value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Repeat password" />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <Button type="submit" isLoading={isLoading} fullWidth>{t.auth.createAccount}</Button>
          </form>
        </div>

        <p className={`text-center text-sm ${isDark ? "text-gray-400" : "text-gray-500"} mt-6`}>
          {t.auth.alreadyHaveAccount}{" "}
          <Link href="/login" className="text-green-600 font-semibold hover:text-green-700">{t.auth.signIn}</Link>
        </p>
      </div>
    </div>
  );
}
