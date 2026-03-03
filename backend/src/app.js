import express from "express";
import { noteModel } from "./models/note.model.js";
import multer from "multer";
import uploadFile from "./services/storage.service.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/create-notes", upload.array("images", 5), async (req, res) => {
  try {
    const { title, description } = req.body;

    let images = [];

    console.log("FILES:", req.files); // 🔍 DEBUG

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadFile(file.buffer);
        images.push({ imageUrl: result.url });
      }
    }

    const note = await noteModel.create({
      title,
      description,
      images,
    });

    res.status(201).json({
      message: "Note Created",
      note,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Notes Fetched Successfully",
    notes: notes,
  });
});
app.delete("/delete-notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });
  res.status(200).json({
    message: "Note Deleted Successfully",
  });
});
app.patch("/edit-notes/:id", upload.array("images", 5), async (req, res) => {
  try {
    const { title, description } = req.body;
    const id = req.params.id;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;

    if (req.files && req.files.length > 0) {
      const images = [];

      for (const file of req.files) {
        const result = await uploadFile(file.buffer);
        images.push({ imageUrl: result.url });
      }

      updateData.images = images;
    }

    await noteModel.findByIdAndUpdate(id, updateData);

    res.status(200).json({
      message: "Note Updated Successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Update failed" });
  }
});

export default app;
