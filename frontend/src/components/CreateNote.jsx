import { useState } from "react";
import axios from "../api/axios";

const CreateNote = ({ fetchNotes }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);

    images.forEach((img) => {
      formData.append("images", img);
    });

    await axios.post("/create-notes", formData);

    setTitle("");
    setDescription("");
    setImages([]);
    fetchNotes();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow space-y-3"
    >
      <input
        className="w-full border p-2 rounded"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="w-full border p-2 rounded"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="file"
        multiple
        onChange={(e) => setImages([...e.target.files])}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Create Note
      </button>
    </form>
  );
};

export default CreateNote;
