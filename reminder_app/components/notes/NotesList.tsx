"use client";

import { useState } from "react";
import { Note } from "@/lib/api/notes";
import NoteCard from "./NoteCard";

interface NotesListProps {
  notes: Note[];
  onRefresh: () => void;
}

export default function NotesList({ notes, onRefresh }: NotesListProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          isExpanded={expandedId === note.id}
          onToggleExpand={() =>
            setExpandedId(expandedId === note.id ? null : note.id)
          }
          onRefresh={onRefresh}
        />
      ))}
    </div>
  );
}
