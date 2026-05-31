import { create } from "zustand";
import { Note, Reminder } from "@/lib/api/notes";

interface NotesStore {
  notes: Note[];
  reminders: Reminder[];
  isLoading: boolean;
  error: string | null;

  setNotes: (notes: Note[]) => void;
  setReminders: (reminders: Reminder[]) => void;
  setIsLoading: (value: boolean) => void;
  setError: (error: string | null) => void;

  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  removeNote: (id: number) => void;

  addReminder: (reminder: Reminder) => void;
  updateReminder: (reminder: Reminder) => void;
  removeReminder: (id: number) => void;

  clear: () => void;
}

export const useNotesStore = create<NotesStore>((set) => ({
  notes: [],
  reminders: [],
  isLoading: false,
  error: null,

  setNotes: (notes) => set({ notes }),
  setReminders: (reminders) => set({ reminders }),
  setIsLoading: (value) => set({ isLoading: value }),
  setError: (error) => set({ error }),

  addNote: (note) =>
    set((state) => ({
      notes: [note, ...state.notes],
    })),

  updateNote: (note) =>
    set((state) => ({
      notes: state.notes.map((n) => (n.id === note.id ? note : n)),
    })),

  removeNote: (id) =>
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
    })),

  addReminder: (reminder) =>
    set((state) => ({
      reminders: [reminder, ...state.reminders],
    })),

  updateReminder: (reminder) =>
    set((state) => ({
      reminders: state.reminders.map((r) =>
        r.id === reminder.id ? reminder : r
      ),
    })),

  removeReminder: (id) =>
    set((state) => ({
      reminders: state.reminders.filter((r) => r.id !== id),
    })),

  clear: () =>
    set({
      notes: [],
      reminders: [],
      isLoading: false,
      error: null,
    }),
}));
