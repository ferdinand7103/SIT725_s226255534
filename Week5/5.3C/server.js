const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const PORT = 3000;

mongoose.connect("mongodb://127.0.0.1:27017/booksDB");

mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB");
});

const app = express();
app.use(express.static(path.join(__dirname, "Public")));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const booksRoutes = require("./routes/books.routes");

app.use("/api/books", booksRoutes);

app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

app.listen(PORT, () =>
  console.log(`Server is running at http://localhost:${PORT}`)
);
