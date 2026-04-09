const Book = require("../models/book.model");

async function getAllBooks() {
  const docs = await Book.find({});
  return docs.map((doc) => doc.toJSON());
}

async function getBookById(id) {
  const doc = await Book.findOne({ id });
  return doc ? doc.toJSON() : null;
}

module.exports = {
  getAllBooks,
  getBookById,
};
