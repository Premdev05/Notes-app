import React from "react";
import { StickyNote } from "lucide-react";
import Notescard from "./Notescard";

export default function Notes({ notes, onDelete, query }) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24 text-[#9A9488]">
        <StickyNote size={28} className="mb-3 opacity-50" />
        <p className="text-sm">
          {query
            ? `No notes match "${query}".`
            : "No notes yet. Add your first one!"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 ">
      {notes.map((note) => (
        <Notescard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
