import { useEffect, useState } from "react";
import axios from "../api/axios";
import CreateNote from "../components/CreateNote";
import NoteCard from "../components/NoteCard";

const Home = () => {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const res = await axios.get("/notes");
    setNotes(res.data.notes);
  };

  useEffect(() => {
    const fetchNotes = async () => {
      const res = await axios.get("/notes");
      setNotes(res.data.notes);
    };
    fetchNotes();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">📝 Notes App</h1>

      <CreateNote fetchNotes={fetchNotes} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {notes.map((note) => (
          <NoteCard key={note._id} note={note} fetchNotes={fetchNotes} />
        ))}
      </div>
    </div>
  );
};

export default Home;
