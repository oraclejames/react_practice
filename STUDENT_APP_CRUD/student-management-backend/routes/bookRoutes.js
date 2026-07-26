const express = require("express");
const router = express.Router();

const {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

// GET All Books
router.get("/", getBooks);

// GET Book By ID
router.get("/:id", getBookById);

// POST Create Book
router.post("/", createBook);

// PUT Update Book
router.put("/:id", updateBook);

// DELETE Book
router.delete("/:id", deleteBook);

module.exports = router;