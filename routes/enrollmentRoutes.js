
const express = require("express");
const router = express.Router();

const { readData, writeData } =
require("../utils/storage");

const { isCourseFull } =
require("../utils/calculations");

const eventEmitter = require("../utils/events");

// POST - Enroll learner
router.post("/", async (req, res) => {
    try {
        const learners = await readData("learners.json");
        const courses = await readData("courses.json");
        const enrollments = await readData("enrollments.json");

        const { learnerId, courseId } = req.body;

        if (!learnerId || !courseId) {
            return res.status(400).json({
                message: "Learner ID and Course ID required"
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
            c => c.courseId === courseId &&
                 c.status === "active"
        );

        if (!course) {
            return res.status(404).json({
                message: "Active course not found"
            });
        }

        // Prevent duplicate active enrollment
        const duplicate = enrollments.find(
            e => e.learnerId === learnerId &&
                 e.courseId === courseId &&
                 e.status === "active"
        );

        if (duplicate) {
            return res.status(400).json({
                message: "Already enrolled in this course"
            });
        }

        // Check course capacity
        if (isCourseFull(course, enrollments)) {
            return res.status(400).json({
                message: "Course is full"
            });
        }

        const enrollment = {
            enrollmentId: "E" + Date.now(),
            learnerId,
            courseId,
            enrollmentDate: new Date().toISOString(),
            progressPercentage: 0,
            status: "active"
        };

        enrollments.push(enrollment);

        await writeData("enrollments.json", enrollments);

        eventEmitter.emit("learnerEnrolled", enrollment);

        res.status(201).json({
            message: "Enrollment successful",
            enrollment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Enrollments of a learner
router.get("/learner/:learnerId", async (req, res) => {
    try {
        const enrollments =
            await readData("enrollments.json");

        const result = enrollments.filter(
            e => e.learnerId === req.params.learnerId
        );

        res.json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Participants of a course
router.get("/course/:courseId", async (req, res) => {
    try {
        const enrollments =
            await readData("enrollments.json");

        const result = enrollments.filter(
            e => e.courseId === req.params.courseId
        );

        res.json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PATCH - Update progress
router.patch("/:id/progress", async (req, res) => {
    try {
        const enrollments =
            await readData("enrollments.json");

        const { progressPercentage } = req.body;

        if (progressPercentage === undefined ||
            !Number.isInteger(progressPercentage) ||
            progressPercentage < 0 ||
            progressPercentage > 100) {
            return res.status(400).json({
                message: "Progress must be an integer between 0 and 100"
            });
        }

        const enrollment = enrollments.find(
            e => e.enrollmentId === req.params.id
        );

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        if (enrollment.status !== "active") {
            return res.status(400).json({
                message: "Enrollment is not active"
            });
        }

        if (progressPercentage === 100) {
            return res.status(400).json({
                message: "Use the complete endpoint to finish the course"
            });
        }

        enrollment.progressPercentage = progressPercentage;

        await writeData("enrollments.json", enrollments);

        res.json({
            message: "Progress updated",
            enrollment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PATCH - Complete course
router.patch("/:id/complete", async (req, res) => {
    try {
        const enrollments =
            await readData("enrollments.json");

        const enrollment = enrollments.find(
            e => e.enrollmentId === req.params.id
        );

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        if (enrollment.status !== "active") {
            return res.status(400).json({
                message: "Enrollment is already completed or inactive"
            });
        }

        enrollment.progressPercentage = 100;
        enrollment.status = "completed";

        await writeData("enrollments.json", enrollments);

        eventEmitter.emit("courseCompleted", enrollment);

        res.json({
            message: "Course completed successfully",
            enrollment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
