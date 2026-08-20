# Note App

A simple, clean notes app built with React, Tailwind CSS, and localStorage. Add, search, and delete notes — everything persists in your browser.

## Features

- **Add notes** — quick modal form with a title and content
- **Search notes** — live filtering across titles and content
- **Delete notes** — one click, right from the card
- **Persistence** — notes are saved to `localStorage`, so they survive page refreshes
- Responsive card grid with a distinct torn-corner note style

## Project structure

```
notes-app/
├── App.jsx           # Main component — state, logic, and layout
├── Componets
   ├── Header.jsx         # App name, search bar, add-note button
   ├── Notes.jsx           # Grid of note cards + empty state
   ├── NoteCard.jsx         # Single note card with delete button
   ├── AddNoteModal.jsx      # Form modal for creating a new note 
├── main.jsx                # React entry point
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ and npm

## Setup

This project assumes a Vite + React + Tailwind setup. If you're starting fresh:

```bash
npm create vite@latest notes-app -- --template react
cd notes-app
npm install
npm install -D tailwindcss
npm install lucide-react
npx tailwindcss init -p
```

Then:

1. Configure `tailwind.config.js`:

   ```js
   /** @type {import('tailwindcss').Config} */
   export default {
     content: ["./index.html", "./src/**/*.{js,jsx}"],
     theme: { extend: {} },
     plugins: [],
   };
   ```

2. Add Tailwind's directives to `src/index.css`:

   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

4. Run it:

   ```bash
   npm run dev
   ```

## How it works

- **Adding a note** — clicking "Add note" opens a modal (`AddNoteModal.jsx`). On submit, `App.jsx`'s `addNote` function creates a note object (`id`, `title`, `content`, `createdAt`) and prepends it to state.
- **Searching** — `App.jsx` filters the `notes` array against the search query (case-insensitive, matches title or content) using `useMemo`, so it only recomputes when notes or the query change.
- **Deleting** — each `NoteCard` calls `onDelete(note.id)`, which removes the matching note from state.
- **Persistence** — a `useEffect` in `App.jsx` writes the `notes` array to `localStorage` on every change; on load, `App.jsx` reads from `localStorage` first and falls back to seed data if nothing's saved yet.

## Notes

- Notes with no content still save (they'll show "No content" in italics).
- Clearing your browser's site data for this app will reset it back to the seed notes.