
const express = require("express");

const app = express();

const instructorRoutes =
require("./routes/instructorRoutes");

const courseRoutes =
require("./routes/courseRoutes");

const learnerRoutes =
require("./routes/learnerRoutes");

const enrollmentRoutes =
require("./routes/enrollmentRoutes");

const reviewRoutes =
require("./routes/reviewRoutes");

// Middleware to read JSON request body
app.use(express.json());

// Main route
app.get("/", (req, res) => {
    res.send("Online Course Management API is running");
});

// Connect API routes
app.use("/api/instructors", instructorRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/learners", learnerRoutes);

app.use("/api/enrollments", enrollmentRoutes);

app.use("/api/reviews", reviewRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found"
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
