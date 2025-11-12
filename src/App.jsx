import React, { useState, useEffect } from "react";
import "./App.css"; // Import the CSS file
import { LuNotebookPen } from "react-icons/lu";

function NotesApp() {
  // Load saved notes from localStorage when app starts
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [newNote, setNewNote] = useState("");

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add a new note
  const addNote = () => {
    if (newNote.trim() === "") return; // ignore empty notes
    const note = {
      id: Date.now(),
      text: newNote,
    };
    setNotes([note, ...notes]); // add new note to the top
    setNewNote(""); // clear input
  };

  // Delete a note by ID
  const deleteNote = (id) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
  };

  return (
    <div className="notes-container">
      <h1><LuNotebookPen style={{fontSize:'25px'}}/> - Notes App</h1>

      <div className="input-section">
        <input type="text" value={newNote} placeholder="Write a note..." onChange={(e) => setNewNote(e.target.value)}/>
        <button onClick={addNote}>Add</button>
      </div>

      {notes.length === 0 ? (
        <p className="no-notes">No notes yet. Add one!</p>
      ) : (
        <ul className="notes-list">
          {notes.map((note) => (
            <li key={note.id} className="note-item">
              <span>{note.text}</span>
              <button onClick={() => deleteNote(note.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotesApp;
