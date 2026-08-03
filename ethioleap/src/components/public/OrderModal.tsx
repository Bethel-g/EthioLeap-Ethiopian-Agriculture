"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import api from "@/lib/api";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export default function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    quantity: "1",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.customerName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post<{ success: boolean; message: string; orderId: number }>("/api/Orders/public", {
        customerName: form.customerName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim() || undefined,
        productName,
        quantity: parseInt(form.quantity) || 1,
        message: form.message.trim() || undefined,
      });

      if (res.success) {
        setSuccess(true);
        setForm({ customerName: "", email: "", phone: "", address: "", quantity: "1", message: "" });
      } else {
        setError(res.message || "Failed to place order");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={success ? undefined : `${t.order.placeOrder} - ${productName}`} size="lg">
      {success ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>{t.order.successTitle}</h3>
          <p className={`${isDark ? "text-gray-400" : "text-gray-600"} mb-6`}>{t.order.successDesc}</p>
          <Button onClick={handleClose}>{t.order.close}</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label={`${t.order.fullName} *`}
            value={form.customerName}
            onChange={(e) => handleChange("customerName", e.target.value)}
            placeholder={t.order.fullNamePlaceholder}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={`${t.order.email} *`}
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder={t.order.emailPlaceholder}
              required
            />
            <Input
              label={`${t.order.phone} *`}
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder={t.order.phonePlaceholder}
              required
            />
          </div>
          <Input
            label={t.order.address}
            value={form.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder={t.order.addressPlaceholder}
          />
          <Input
            label={`${t.order.quantity} *`}
            type="number"
            min="1"
            value={form.quantity}
            onChange={(e) => handleChange("quantity", e.target.value)}
            required
          />
          <Textarea
            label={t.order.message}
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder={t.order.messagePlaceholder}
            rows={3}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={handleClose} className="flex-1">
              {t.order.cancel}
            </Button>
            <Button type="submit" isLoading={isLoading} className="flex-1">
              {t.order.submitOrder}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
