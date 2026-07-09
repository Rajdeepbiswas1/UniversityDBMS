// Import required packages
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./db");

const departmentRoutes = require("./routes/departments");
const studentRoutes = require("./routes/students");
const instructorRoutes = require("./routes/instructors");
const courseRoutes = require("./routes/courses");
const queryRoutes = require("./routes/queries");
const seedRoutes = require("./routes/seed");
const resetRoutes = require("./routes/reset");

// Create the Express application
const app = express();

// Define the port
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.use("/departments", departmentRoutes);
app.use("/students", studentRoutes);
app.use("/instructors", instructorRoutes);
app.use("/courses", courseRoutes);
app.use("/queries", queryRoutes);
app.use("/seed", seedRoutes);
app.use("/reset", resetRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("University Database Management System Backend is Running!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});