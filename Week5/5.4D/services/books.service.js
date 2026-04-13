const mongoose = require("mongoose");
const Book = require("../models/book.model");

const ALLOWED_FIELDS = ["id", "title", "author", "year", "genre", "summary", "price"];

function checkUnknownFields(data, allowedFields = ALLOWED_FIELDS) {
  const unknown = Object.keys(data).filter((k) => !allowedFields.includes(k));
  if (unknown.length > 0) {
    const err = new Error(`Unknown field(s): ${unknown.join(", ")}`);
    err.code = "UNKNOWN_FIELD";
    throw err;
  }
}

async function getAllBooks() {
  const docs = await Book.find({});
  return docs.map((doc) => doc.toJSON());
}

async function getBookById(id) {
  const doc = await Book.findOne({ id });
  return doc ? doc.toJSON() : null;
}

function parsePrice(value) {
  try {
    const decimal = mongoose.Types.Decimal128.fromString(String(value));
    return decimal;
  } catch {
    const err = new mongoose.Error.ValidatorError({ message: "price must be a valid number", path: "price", value });
    const ve = new mongoose.Error.ValidationError();
    ve.errors.price = err;
    throw ve;
  }
}

async function createBook(data) {
  checkUnknownFields(data);

  const payload = { ...data };
  if (payload.price !== undefined) {
    payload.price = parsePrice(payload.price);
  }

  const book = new Book(payload);
  await book.save();
  return book.toJSON();
}

async function updateBook(id, data) {
  if ("id" in data) {
    const err = new Error("id is immutable and cannot be changed");
    err.code = "IMMUTABLE_ID";
    throw err;
  }

  const updateAllowed = ALLOWED_FIELDS.filter((f) => f !== "id");
  checkUnknownFields(data, updateAllowed);

  const doc = await Book.findOne({ id });
  if (!doc) {
    const err = new Error("Book not found");
    err.code = "NOT_FOUND";
    throw err;
  }

  const payload = { ...data };
  if (payload.price !== undefined) {
    payload.price = parsePrice(payload.price);
  }

  Object.assign(doc, payload);
  await doc.save();
  return doc.toJSON();
}

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
};
