"use client";

import { useState } from "react";

interface ReminderModalProps {
  onClose: () => void;
  onSubmit: (reminderDate: string) => void;
}

export default function ReminderModal({
  onClose,
  onSubmit,
}: ReminderModalProps) {
  const [reminderDate, setReminderDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!reminderDate) {
      alert("Hatırlatma tarihi seçiniz");
      return;
    }

    // Convert to ISO format
    const date = new Date(reminderDate);
    const isoDate = date.toISOString();

    setIsSubmitting(true);
    try {
      await onSubmit(isoDate);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get minimum date (now)
  const now = new Date();
  const minDateTime = now.toISOString().slice(0, 16);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Hatırlatma Ekle
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hatırlatma Tarihi ve Saati
            </label>
            <input
              type="datetime-local"
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
              min={minDateTime}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Gelecekteki bir tarih seçiniz
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {isSubmitting ? "Ekleniyor..." : "Hatırlatma Ekle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
