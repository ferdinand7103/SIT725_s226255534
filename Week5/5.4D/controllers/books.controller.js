const booksService = require("../services/books.service");

exports.getAllBooks = async (_req, res, next) => {
  try {
    const items = await booksService.getAllBooks();
    res.status(200).json({
      statusCode: 200,
      data: items,
      message: "Books catalogue retrieved using service",
    });
  } catch (err) {
    next(err);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await booksService.getBookById(id);

    if (!book) {
      return res.status(404).json({ statusCode: 404, message: "Book not found" });
    }

    res.status(200).json({
      statusCode: 200,
      data: book,
      message: "Book retrieved using service",
    });
  } catch (err) {
    next(err);
  }
};

exports.createBook = async (req, res, next) => {
  try {
    const book = await booksService.createBook(req.body);
    res.status(201).json({ statusCode: 201, data: book, message: "Book created" });
  } catch (err) {
    if (err.code === "UNKNOWN_FIELD") {
      return res.status(400).json({ statusCode: 400, message: err.message });
    }
    if (err.code === 11000) {
      return res.status(409).json({ statusCode: 409, message: "A book with this id already exists" });
    }
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ statusCode: 400, message: messages.join("; ") });
    }
    next(err);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await booksService.updateBook(id, req.body);
    res.status(200).json({ statusCode: 200, data: book, message: "Book updated" });
  } catch (err) {
    if (err.code === "IMMUTABLE_ID" || err.code === "UNKNOWN_FIELD") {
      return res.status(400).json({ statusCode: 400, message: err.message });
    }
    if (err.code === "NOT_FOUND") {
      return res.status(404).json({ statusCode: 404, message: err.message });
    }
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ statusCode: 400, message: messages.join("; ") });
    }
    next(err);
  }
};
