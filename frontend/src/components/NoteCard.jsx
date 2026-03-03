import { useState } from "react";
import axios from "../api/axios";
import EditNoteModal from "./EditNoteModal";

const NoteCard = ({ note, fetchNotes }) => {
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    await axios.delete(`/delete-notes/${note._id}`);
    fetchNotes();
  };

  return (
    <>
      <div className="bg-white p-4 rounded shadow space-y-2 relative">
        <h2 className="text-lg font-bold">{note.title}</h2>
        <p>{note.description}</p>

        {note.images?.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {note.images.map((img, idx) => (
              <img
                key={idx}
                src={img.imageUrl}
                className="h-32 w-full object-cover rounded"
              />
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            onClick={() => setOpen(true)}
            className="px-3 py-1 border rounded text-blue-600"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>

      {open && (
        <EditNoteModal
          note={note}
          close={() => setOpen(false)}
          fetchNotes={fetchNotes}
        />
      )}
    </>
  );
};

export default NoteCard;
