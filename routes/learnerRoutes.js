
const express = require("express");
const router = express.Router();

const { readData, writeData } =
require("../utils/storage");

// POST - Register learner
router.post("/", async (req, res) => {
    try {
        const learners = await readData("learners.json");

        const { name, email, qualification } = req.body;

        if (!name || !email || !qualification) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const exists = learners.find(
            l => l.email === email
        );

        if (exists) {
            return res.status(400).json({
                message: "Learner already exists"
            });
        }

        const learner = {
            learnerId: "L" + Date.now(),
            name,
            email,
            qualification,
            status: "active"
        };

        learners.push(learner);

        await writeData("learners.json", learners);

        res.status(201).json({
            message: "Learner registered successfully",
            learner
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Learner by ID
router.get("/:id", async (req, res) => {
    try {
        const learners = await readData("learners.json");

        const learner = learners.find(
            l => l.learnerId === req.params.id
        );

        if (!learner) {
            return res.status(404).json({
                message: "Learner not found"
            });
        }

        res.json(learner);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
