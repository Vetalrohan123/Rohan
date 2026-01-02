import React from 'react'
import { useState, useEffect } from 'react'
import './App.css'

function App () {
  const [note, setNote] = useState("")
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (note.trim() !== "") {
      setNotes([...notes, note]);
      setNote("");
    }
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  return (
    <div className='app'>
      <h1>Notes App</h1>
      <div className='input-box'>
        <input type='text' placeholder='Write a palceholder'
        value={note} onChange={(e) => setNote(e.target.value)} />
        <button onClick={addNote}>Add Note</button>
      </div>
      <div className='notes-list'>
        {notes.map((note, index) => (
          <div key={index} className='note-item'>
            <span>{note}</span>
            <button onClick={() => deleteNote(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App