import React from "react";
import { X } from "lucide-react";

export default function Addnotemodel({
  title,
  content,
  setTitle,
  setContent,
  onSubmit,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/30 px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-[#FAF9F6] rounded-xl shadow-xl border border-[#E4E1D8] p-6 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h2
            className="text-lg text-[#1F2937]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            New note
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[#9A9488] hover:text-[#232734] transition"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <input
          autoFocus
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full bg-white border border-[#E4E1D8] rounded-md px-3 py-2 text-sm outline-none focus:border-[#1F6F63] focus:ring-2 focus:ring-[#1F6F63]/15 transition"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write something…"
          rows={5}
          className="w-full bg-white border border-[#E4E1D8] rounded-md px-3 py-2 text-sm outline-none focus:border-[#1F6F63] focus:ring-2 focus:ring-[#1F6F63]/15 transition resize-none"
        />

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-full text-[#4B4740] hover:bg-black/5 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm rounded-full bg-[#1F6F63] hover:bg-[#195951] text-[#FAF9F6] font-medium transition"
          >
            Save note
          </button>
        </div>
      </form>
    </div>
  );
}
