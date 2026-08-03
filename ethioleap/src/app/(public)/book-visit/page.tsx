"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import api from "@/lib/api";

export default function BookVisitPage() {
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", visitDate: "",
    numberOfVisitors: 1, purpose: "", notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      await api.post("/api/Bookings", form, { token: false });
      setSubmitted(true);
    } catch {
      setError("Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <span className="text-sm font-medium text-green-200">Schedule a Visit</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Book a <span className="text-green-300">Visit</span>
          </h1>
          <p className="text-green-100/70 text-xl max-w-2xl leading-relaxed">
            Schedule a visit to our facilities and see our hydroponic farming operations in action.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Booking Submitted!</h2>
              <p className="text-gray-600 text-lg">Thank you for your interest. We&apos;ll confirm your visit shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-modern p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Full Name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <Input label="Visit Date" type="date" required value={form.visitDate} onChange={(e) => setForm({ ...form, visitDate: e.target.value })} />
              </div>
              <Input label="Number of Visitors" type="number" min={1} required value={form.numberOfVisitors} onChange={(e) => setForm({ ...form, numberOfVisitors: parseInt(e.target.value) || 1 })} />
              <Input label="Purpose of Visit" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} placeholder="e.g. Farm tour, business meeting, training" />
              <Textarea label="Additional Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any special requirements or questions" />
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}
              <Button type="submit" isLoading={isSubmitting} fullWidth>
                Submit Booking
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
