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
