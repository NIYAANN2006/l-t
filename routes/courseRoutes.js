
const express = require("express");
const router = express.Router();

const { readData, writeData } =
require("../utils/storage");

const eventEmitter = require("../utils/events");

// POST - Create course
router.post("/", async (req, res) => {
    try {
        const courses = await readData("courses.json");
        const instructors = await readData("instructors.json");

        const {
            instructorId,
            title,
            category,
            fee,
            capacity
        } = req.body;

        if (!instructorId || !title || !category ||
            fee === undefined || capacity === undefined) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (Number(fee) < 0 || !Number.isFinite(Number(fee))) {
            return res.status(400).json({
                message: "Fee must be nonnegative"
            });
        }

        if (!Number.isInteger(Number(capacity)) ||
            Number(capacity) <= 0) {
            return res.status(400).json({
                message: "Capacity must be a positive integer"
            });
        }

        const instructor = instructors.find(
            i => i.instructorId === instructorId &&
                 i.status === "active"
        );

        if (!instructor) {
            return res.status(404).json({
                message: "Active instructor not found"
            });
        }

        // Prevent duplicate active course for the same instructor
        const duplicate = courses.find(
            c => c.instructorId === instructorId &&
                 String(c.title).trim().toLowerCase() ===
                 String(title).trim().toLowerCase() &&
                 c.status === "active"
        );

        if (duplicate) {
            return res.status(400).json({
                message: "Course already exists for this instructor"
            });
        }

        const course = {
            courseId: "C" + Date.now(),
            instructorId,
            title,
            category,
            fee: Number(fee),
            capacity: Number(capacity),
            status: "active"
        };

        courses.push(course);

        await writeData("courses.json", courses);

        eventEmitter.emit("courseCreated", course);

        res.status(201).json({
            message: "Course created successfully",
            course
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Search and retrieve courses
router.get("/", async (req, res) => {
    try {
        let courses = await readData("courses.json");

        const { category, instructorId, maxFee } = req.query;

        if (category) {
            courses = courses.filter(
                c => c.category.toLowerCase() ===
                     category.toLowerCase()
            );
        }

        if (instructorId) {
            courses = courses.filter(
                c => c.instructorId === instructorId
            );
        }

        if (maxFee !== undefined) {
            if (!Number.isFinite(Number(maxFee)) ||
                Number(maxFee) < 0) {
                return res.status(400).json({
                    message: "Invalid maxFee"
                });
            }

            courses = courses.filter(
                c => c.fee <= Number(maxFee)
            );
        }

        res.json(courses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Course by ID
router.get("/:id", async (req, res) => {
    try {
        const courses = await readData("courses.json");

        const course = courses.find(
            c => c.courseId === req.params.id
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.json(course);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

const { calculateAverageRating } =
require("../utils/calculations");

// GET - Average rating of a course
router.get("/:id/rating", async (req, res) => {
    try {
        const courses = await readData("courses.json");
        const reviews = await readData("reviews.json");

        const course = courses.find(
            c => c.courseId === req.params.id
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const courseReviews = reviews.filter(
            r => r.courseId === req.params.id
        );

        res.json({
            courseId: course.courseId,
            courseTitle: course.title,
            totalReviews: courseReviews.length,
            averageRating:
                calculateAverageRating(courseReviews)
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
