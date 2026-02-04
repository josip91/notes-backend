const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// "baza" za početak (RAM)
let notes = [
  { id: 1, text: "Prva bilješka" },
  { id: 2, text: "Druga bilješka" },
];

// GET sve bilješke
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST dodaj bilješku
app.post("/api/notes", (req, res) => {
  const text = req.body?.text?.trim();
  if (!text) return res.status(400).json({ error: "text is required" });

  const note = { id: Date.now(), text };
  notes.push(note);
  res.status(201).json(note);
});

// DELETE obriši bilješku
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  notes = notes.filter((n) => n.id !== id);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log("✅ API running on http://localhost:3000");
});
