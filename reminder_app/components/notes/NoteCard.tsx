"use client";

import { useState } from "react";
import { Note, notesAPI, remindersAPI } from "@/lib/api/notes";
import { useNotesStore } from "@/lib/store/notes";
import ReminderModal from "./ReminderModal";

interface NoteCardProps {
  note: Note;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onRefresh: () => void;
}

export default function NoteCard({
  note,
  isExpanded,
  onToggleExpand,
  onRefresh,
}: NoteCardProps) {
  const { removeNote, updateNote } = useNotesStore();
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Bu notu silmek istediğinizden emin misiniz?")) return;

    setIsDeleting(true);
    try {
      await notesAPI.delete(note.id);
      removeNote(note.id);
    } catch (error) {
      console.error("Not silinirken hata:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteReminder = async () => {
    if (!note.reminder) return;
    if (!confirm("Bu hatırlatmayı silmek istediğinizden emin misiniz?")) return;

    try {
      await remindersAPI.delete(note.reminder.id);
      const updatedNote = { ...note, reminder: null };
      updateNote(updatedNote);
    } catch (error) {
      console.error("Hatırlatma silinirken hata:", error);
    }
  };

  const handleAddReminder = async (reminderDate: string) => {
    try {
      const reminder = await remindersAPI.create({
        note_id: note.id,
        reminder_date: reminderDate,
      });

      const updatedNote = { ...note, reminder };
      updateNote(updatedNote);
      setShowReminderModal(false);
    } catch (error: any) {
      console.error("Hatırlatma eklenirken hata:", error);
      alert(
        error.response?.data?.detail || "Hatırlatma eklenirken hata oluştu"
      );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("tr-TR");
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 cursor-pointer">
        <div onClick={onToggleExpand} className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {note.title}
          </h3>

          {isExpanded && note.content && (
            <p className="text-gray-600 text-sm line-clamp-3">
              {note.content}
            </p>
          )}

          {note.reminder && (
            <div className="bg-blue-50 border border-blue-200 rounded p-3">
              <p className="text-sm font-medium text-blue-900">
                ⏰ Hatırlatma: {formatDate(note.reminder.reminder_date)}
              </p>
              {note.reminder.is_sent && (
                <p className="text-xs text-green-600 mt-1">✓ Gönderildi</p>
              )}
            </div>
          )}

          <p className="text-xs text-gray-500">
            Oluşturulma: {formatDate(note.created_at)}
          </p>
        </div>

        <div className="mt-4 flex gap-2 justify-between">
          <div className="flex gap-2">
            {!note.reminder ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowReminderModal(true);
                }}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
              >
                Hatırlatma Ekle
              </button>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteReminder();
                }}
                className="px-3 py-1 bg-orange-500 text-white text-sm rounded hover:bg-orange-600 transition"
              >
                Hatırlatmayı Sil
              </button>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
            disabled={isDeleting}
            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 disabled:opacity-50 transition"
          >
            {isDeleting ? "Siliniyor..." : "Sil"}
          </button>
        </div>
      </div>

      {showReminderModal && (
        <ReminderModal
          onClose={() => setShowReminderModal(false)}
          onSubmit={handleAddReminder}
        />
      )}
    </>
  );
}
