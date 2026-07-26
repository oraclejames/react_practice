// =======================================
// Import Book Model
// This model is used to interact with the
// 'books' collection in MongoDB
// =======================================
const Book = require("../models/Book");


// =======================================
// GET ALL BOOKS
// GET /books
//
// Fetches all books from MongoDB
// =======================================
const getBooks = async (req, res) => {

    try {

        // Read all documents
        const books = await Book.find();

        // Return books as JSON
        res.status(200).json(books);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================================
// GET BOOK BY ID
// GET /books/:id
//
// Fetch one book using MongoDB ObjectId
// =======================================
const getBookById = async (req, res) => {

    try {

        // Get id from URL
        const { id } = req.params;

        // Find book
        const book = await Book.findById(id);

        // If book not found
        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        // Return book
        res.status(200).json(book);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================================
// CREATE BOOK
// POST /books
//
// Adds a new book into MongoDB
// =======================================
const createBook = async (req, res) => {

    try {

        // Create new document using request body
        const newBook = await Book.create(req.body);

        res.status(201).json(newBook);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================================
// UPDATE BOOK
// PUT /books/:id
//
// Updates an existing book
// =======================================
const updateBook = async (req, res) => {

    try {

        const { id } = req.params;

        // Update document
        const updatedBook = await Book.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,           // Return updated document
                runValidators: true  // Validate schema
            }
        );

        if (!updatedBook) {

            return res.status(404).json({
                message: "Book not found"
            });

        }

        res.status(200).json(updatedBook);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================================
// DELETE BOOK
// DELETE /books/:id
//
// Deletes one book
// =======================================
const deleteBook = async (req, res) => {

    try {

        const { id } = req.params;

        const deletedBook = await Book.findByIdAndDelete(id);

        if (!deletedBook) {

            return res.status(404).json({
                message: "Book not found"
            });

        }

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// =======================================
// Export all controller functions
//
// Routes will import these functions
// =======================================
module.exports = {

    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook

};