"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth";
import { useNotesStore } from "@/lib/store/notes";
import { notesAPI, remindersAPI } from "@/lib/api/notes";
import NotesList from "@/components/notes/NotesList";
import CreateNoteModal from "@/components/notes/CreateNoteModal";
import Cookie from "js-cookie";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, setIsLoading } = useAuthStore();
  const { notes, isLoading, setNotes, setIsLoading: setNotesLoading } =
    useNotesStore();
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    // Check authentication
    const token = Cookie.get("accessToken");
    if (!token && !isAuthenticated) {
      router.push("/auth/login");
      return;
    }

    // Load notes and reminders
    loadData();
  }, []);

  const loadData = async () => {
    setNotesLoading(true);
    try {
      const [notesData, remindersData] = await Promise.all([
        notesAPI.getAll(),
        remindersAPI.getAll(),
      ]);

      setNotes(notesData);
    } catch (error) {
      console.error("Veriler yüklenirken hata:", error);
    } finally {
      setNotesLoading(false);
    }
  };

  const handleCreateNote = async (title: string, content: string) => {
    try {
      const newNote = await notesAPI.create({ title, content });
      useNotesStore.getState().addNote(newNote);
      setShowCreateModal(false);
    } catch (error) {
      console.error("Not oluşturulurken hata:", error);
    }
  };

  const handleLogout = () => {
    Cookie.remove("accessToken");
    Cookie.remove("refreshToken");
    useAuthStore.getState().logout();
    router.push("/auth/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">📬 Notlarım</h1>
            {user && (
              <p className="text-sm text-gray-600">
                Merhaba, {user.username}! ({user.email})
              </p>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Çıkış Yap
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
          >
            + Yeni Not Ekle
          </button>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <p className="text-lg text-gray-600">Notlar yükleniyor...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <p className="text-xl text-gray-600 mb-4">Henüz not eklemediniz</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              İlk Notunuzu Oluşturun
            </button>
          </div>
        ) : (
          <NotesList notes={notes} onRefresh={loadData} />
        )}
      </main>

      {/* Create Note Modal */}
      {showCreateModal && (
        <CreateNoteModal
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateNote}
        />
      )}
    </div>
  );
}
