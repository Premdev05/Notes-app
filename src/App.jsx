import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Notes from "./components/Notes";
import Addnotemodel from "./components/Addnotemodel";

const App = () => {
  const seedNotes = [
    {
      id: 1,
      title: "Welcome",
      content:
        "This is your first note. Tap the + to add another, or the trash icon to delete this one.",
    },
    {
      id: 2,
      title: "Grocery list",
      content: "Eggs, coffee, spinach, paneer, dark chocolate.",
    },
    {
      id: 3,
      title: "Book idea",
      content:
        "A lighthouse keeper who receives letters from a shipwreck that hasn't happened yet.",
    },
  ];

  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftContent, setDraftContent] = useState("");

  const [notes, setNotes] = useState((seedNotes) => {
    try {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : seedNotes;
    } catch {
      return seedNotes;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("notes", JSON.stringify(notes));
    } catch {}
  }, [notes]);

  function addNote(e) {
    const title = draftTitle.trim();
    const content = draftContent.trim();
    if (!title || !content) return;

    const newNote = {
      id: Date.now(),
      title: title || "Untitled",
      content,
    };

    setNotes((prev) => [newNote, ...prev]);
    setDraftTitle("");
    setDraftContent("");
    setShowForm(false);
  }


  const fliteredNotes = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLocaleLowerCase().includes(q) ||
        n.content.toLocaleLowerCase().includes(q),
    );
  }, [notes, query]);


  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] text=[#232734] font-sans">
      <Header
        query={query}
        setQuery={setQuery}
        onAdd={() => setShowForm(true)}
      />
      <main className="max-w-5xl mx-auto px-6 pb-24 pt-10">
        <Notes notes={fliteredNotes} onDelete={deleteNote} query={query} />
      </main>

      {showForm && (
        <Addnotemodel
          title={draftTitle}
          content={draftContent}
          setTitle={setDraftTitle}
          setContent={setDraftContent}
          onSubmit={addNote}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default App;
