const express = require("express");
const booksController = require("../controllers/books.controller");

const router = express.Router();

router.get("/api/books", booksController.getAllBooks);
router.get("/api/books/:id", booksController.getBookById);

module.exports = router;
