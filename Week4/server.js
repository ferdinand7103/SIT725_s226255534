const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/Books";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, default: "" },
    year: { type: Number, default: null },
  },
  { collection: "book" }
);

const Book = mongoose.model("Book", bookSchema);

function toBook(doc) {
  if (!doc) return null;
  const o = doc.toObject ? doc.toObject() : doc;
  return {
    id: String(o._id),
    title: o.title,
    author: o.author,
    year: o.year,
  };
}

app.use(express.json());

app.get("/api/books", async (req, res) => {
  try {
    const docs = await Book.find().sort({ _id: -1 }).exec();
    res.json(docs.map(toBook));
  } catch (err) {
    res.status(500).json({ error: "Could not load books." });
  }
});

app.post("/api/books", async (req, res) => {
  const title = String(req.body.title || "").trim();
  const author = String(req.body.author || "").trim();
  let year = req.body.year;
  if (year === "" || year === undefined || year === null) {
    year = null;
  } else {
    year = parseInt(year, 10);
    if (Number.isNaN(year) || year < 0 || year > 2027) {
      return res.status(400).json({ error: "Year must be a valid number." });
    }
  }

  if (!title) {
    return res.status(400).json({ error: "Title is required." });
  }

  try {
    const created = await Book.create({ title, author, year });
    res.status(201).json(toBook(created));
  } catch (err) {
    res.status(500).json({ error: "Could not save book." });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid id." });
  }
  try {
    const deleted = await Book.findByIdAndDelete(id).exec();
    if (!deleted) {
      return res.status(404).json({ error: "Book not found." });
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Could not delete book." });
  }
});

app.use(express.static(path.join(__dirname, "Public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "Public", "index.html"));
});

async function start() {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => {
    console.log(`MongoDB: ${MONGODB_URI}`);
    console.log(`Book library running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Could not connect to MongoDB. Is it running on localhost:27017?");
  console.error(err.message);
  process.exit(1);
});
