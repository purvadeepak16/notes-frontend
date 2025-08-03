import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({
    title: "",
    content: "",
    websiteUrl: "",
    imageUrl: ""
  });
  const [editingId, setEditingId] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const navigate = useNavigate();

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  const handleAddOrUpdateNote = async () => {
    if (!form.title || !form.content) return;
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/notes/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/notes", form);
      }
      setForm({ title: "", content: "", websiteUrl: "", imageUrl: "" });
      fetchNotes();
    } catch (err) {
      console.error("Error saving note:", err);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  const editNote = (note) => {
    setForm({
      title: note.title,
      content: note.content,
      websiteUrl: note.websiteUrl || "",
      imageUrl: note.imageUrl || ""
    });
    setEditingId(note._id);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <h1 className="heading">My Notes</h1>
      <div className="form">
        <input
          className="input"
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="textarea"
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        ></textarea>
        <input
          className="input"
          placeholder="Website URL"
          value={form.websiteUrl}
          onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
        />
        <input
          className="input"
          placeholder="Image URL (Diagram)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
        />
        <button className="button" onClick={handleAddOrUpdateNote}>
          {editingId ? "Update Note" : "Add Note"}
        </button>
      </div>

      <div className="notes-container">
        {notes.map((note) => (
          <div
            key={note._id}
            className="note-card"
            onClick={() => setSelectedNote(note)}
          >
            <h3>{note.title}</h3>
            <p>{note.content.length > 100 ? note.content.slice(0, 100) + "..." : note.content}</p>
          </div>
        ))}
      </div>

      {selectedNote && (
        <div className="modal-overlay" onClick={() => setSelectedNote(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedNote.title}</h2>
            <p>{selectedNote.content}</p>
            {selectedNote.websiteUrl && (
              <p>
                🔗 <a href={selectedNote.websiteUrl} target="_blank" rel="noopener noreferrer">{selectedNote.websiteUrl}</a>
              </p>
            )}
            {selectedNote.imageUrl && (
              <img
                src={selectedNote.imageUrl}
                alt="Diagram"
                style={{ width: "100%", borderRadius: "8px", marginTop: "10px" }}
              />
            )}
            <div className="btn-group">
              <button className="edit-btn" onClick={() => { editNote(selectedNote); setSelectedNote(null); }}>Edit</button>
              <button className="delete-btn" onClick={() => { deleteNote(selectedNote._id); setSelectedNote(null); }}>Delete</button>
            </div>
            <button className="button" onClick={() => setSelectedNote(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
