const mongoose = require("mongoose");

// Function to connect to MongoDB
const connectDB = async () => {
    try {
        // Connect using the URL stored in .env
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");
    } catch (error) {
        console.log("Database Error:", error.message);

        // Stop the application if database connection fails
        process.exit(1);
    }
};

module.exports = connectDB;