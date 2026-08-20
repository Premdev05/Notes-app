import React from "react";
import { Trash2 } from "lucide-react";

export default function Notescard({ note, onDelete }) {
  return (
    <div
      className="bg-[#abe0bc] relative rounded-lg p-5 flex flex-col gap-2 shadow-sm border border-black/5 group transition hover:-translate-y-0.5 hover:shadow-md"
      style={{
        // signature detail: a soft "torn corner" using a clipped triangle
        clipPath:
          "polygon(0 0, 100% 0, 100% 100%, 18px 100%, 0 calc(100% - 18px))",
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3
          className="text-base leading-snug pr-2 text-[#232734] wrap-break-word"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {note.title}
        </h3>
        <button
          onClick={() => onDelete(note.id)}
          aria-label="Delete note"
          className="shrink-0 opacity-0 group-hover:opacity-100 focus:opacity-100 text-[#8A5A4E] hover:text-[#C1543C] transition"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <p className="text-sm text-[#4B4740] leading-relaxed whitespace-pre-wrap wrap-break-word">
        {note.content || (
          <span className="italic text-[#9A9488]">No content</span>
        )}
      </p>
    </div>
  );
}
