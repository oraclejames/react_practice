// ===============================
// Load Environment Variables
// Reads values from .env into process.env
// ===============================
require("dotenv").config();

// ===============================
// Import Required Packages
// ===============================
const express = require("express");
const cors = require("cors");

// ===============================
// Import Database Connection
// ===============================
const connectDB = require("./config/db");

// ===============================
// Import Routes
// All Book related URLs are managed here
// ===============================
const bookRoutes = require("./routes/bookRoutes");

// ===============================
// Create Express Application
// ===============================
const app = express();

// ===============================
// Read PORT from .env
// If not available use 5000
// ===============================
const PORT = process.env.PORT || 5000;

// ===============================
// Connect MongoDB
// This runs only once when the server starts
// ===============================
connectDB();

// ===============================
// Global Middleware
// These run before every request
// ===============================
app.use(cors());          // Allow frontend requests
app.use(express.json());  // Parse JSON body

// ===============================
// Test Route
// ===============================
app.get("/", (req, res) => {
    res.send("Student Management API Running...");
});

// ===============================
// Book Routes
//
// Any request beginning with /books
// will be forwarded to bookRoutes.js
//
// Example:
// GET    /books
// POST   /books
// PUT    /books/:id
// DELETE /books/:id
// ===============================
app.use("/books", bookRoutes);

// ===============================
// Start Server
// ===============================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});