
const express = require("express");
const router = express.Router();

const { readData, writeData } =
require("../utils/storage");

const { calculateAverageRating } =
require("../utils/calculations");

const eventEmitter = require("../utils/events");

// POST - Submit review
router.post("/", async (req, res) => {
    try {
        const learners = await readData("learners.json");
        const courses = await readData("courses.json");
        const enrollments = await readData("enrollments.json");
        const reviews = await readData("reviews.json");

        const { learnerId, courseId, rating, comments } = req.body;

        if (!learnerId || !courseId ||
            rating === undefined || !comments) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isInteger(rating) ||
            rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        const learner = learners.find(
            l => l.learnerId === learnerId &&
                 l.status === "active"
        );

        if (!learner) {
            return res.status(404).json({
                message: "Active learner not found"
            });
        }

        const course = courses.find(
            c => c.courseId === courseId
        );

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const completed = enrollments.find(
            e => e.learnerId === learnerId &&
                 e.courseId === courseId &&
                 e.status === "completed"
        );

        if (!completed) {
            return res.status(400).json({
                message: "Complete the course before reviewing"
            });
        }

        const duplicateReview = reviews.find(
            r => r.learnerId === learnerId &&
                 r.courseId === courseId
        );

        if (duplicateReview) {
            return res.status(400).json({
                message: "Review already submitted"
            });
        }

        const review = {
            reviewId: "R" + Date.now(),
            learnerId,
            courseId,
            rating,
            comments,
            reviewDate: new Date().toISOString()
        };

        reviews.push(review);

        await writeData("reviews.json", reviews);

        eventEmitter.emit("reviewSubmitted", review);

        res.status(201).json({
            message: "Review submitted successfully",
            review
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Reviews of a course
router.get("/course/:courseId", async (req, res) => {
    try {
        const reviews = await readData("reviews.json");

        const result = reviews.filter(
            r => r.courseId === req.params.courseId
        );

        res.json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Average course rating
router.get("/courses/:id/rating", async (req, res) => {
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

        const averageRating =
            calculateAverageRating(courseReviews);

        res.json({
            courseId: req.params.id,
            courseTitle: course.title,
            totalReviews: courseReviews.length,
            averageRating
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
