import { useState } from "react";
import axios from "../api/axios";

const EditNoteModal = ({ note, close, fetchNotes }) => {
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);
  const [images, setImages] = useState([]);

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      for (let img of images) {
        formData.append("images", img);
      }

      await axios.patch(`/edit-notes/${note._id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      fetchNotes();
      close();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-5 rounded-lg w-96 space-y-4 shadow-xl">
        <h2 className="text-xl font-semibold">Edit Note</h2>

        <input
          className="border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />

        <textarea
          className="border rounded p-2 w-full h-24 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        {/* Image Upload */}
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => setImages([...e.target.files])}
          className="w-full"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={close}
            className="px-4 py-1 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditNoteModal;
