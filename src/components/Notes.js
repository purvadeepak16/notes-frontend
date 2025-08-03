import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data);
    } catch (err) {
      navigate("/");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    await axios.post("http://localhost:5000/notes", form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setForm({ title: "", content: "" });
    fetchNotes();
  };

  const updateNote = async () => {
    await axios.put(`http://localhost:5000/notes/${editingId}`, form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEditingId(null);
    setForm({ title: "", content: "" });
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchNotes();
  };

  const editNote = (note) => {
    setForm({ title: note.title, content: note.content });
    setEditingId(note._id);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Your Notes</h2>
      <button onClick={logout}>Logout</button>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Content"
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      {editingId ? (
        <button onClick={updateNote}>Update</button>
      ) : (
        <button onClick={addNote}>Add</button>
      )}

      <div>
        {notes.map((note) => (
          <div key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={() => editNote(note)}>Edit</button>
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
