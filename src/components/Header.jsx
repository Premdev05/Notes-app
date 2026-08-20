import React from "react";
import { StickyNote, Search, Plus } from "lucide-react";

const Header = ({ query, setQuery, onAdd }) => {
  return (
    <header className="sticky top-0 z-20 bg-[#FAF9F6]/90 backdrop-blur border-b border-[#E4E1D8]">
      <div className="max-w-5xl mx-auto px-6 py-5 flex items-center gap-4 flex-wrap md:flex-nowrap">

        <div className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 rounded-md bg-[#1F6F63] flex items-center justify-center">
            <StickyNote
              size={16}
              className="text-[#FAF9F6]"
              strokeWidth={2.25}
            />
          </div>
          <h1
            className="text-xl tracking-tight text-[#1F2937]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Note App
          </h1>
        </div>


        <div className="relative flex-1 min-w-50  w-full md:w-auto">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your notes…"
            className="w-full bg-[#abe0bc] border border-[#E4E1D8] rounded-full pl-9 pr-4 py-2 text-sm outline-none focus:border-[#1F6F63] focus:ring-2 focus:ring-[#1F6F63]/15 transition"
          />
        </div>


        <button
          onClick={onAdd}
          className="  shrink-0 flex items-center gap-1.5 bg-[#1F6F63] hover:bg-[#195951] text-[#FAF9F6] text-sm font-medium px-4 py-2 rounded-full transition"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add note
        </button>
      </div>
    </header>
  );
};

export default Header;
