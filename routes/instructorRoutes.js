
const express = require("express");
const router = express.Router();

const { readData, writeData } =
require("../utils/storage");

// POST - Register instructor
router.post("/", async (req, res) => {
    try {
        const instructors =
            await readData("instructors.json");

        const { name, email, expertise } = req.body;

        if (!name || !email || !expertise) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const exists = instructors.find(
            i => i.email === email
        );

        if (exists) {
            return res.status(400).json({
                message: "Instructor already exists"
            });
        }

        const instructor = {
            instructorId: "I" + Date.now(),
            name,
            email,
            expertise,
            status: "active"
        };

        instructors.push(instructor);

        await writeData("instructors.json", instructors);

        res.status(201).json({
            message: "Instructor registered",
            instructor
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - All instructors
router.get("/", async (req, res) => {
    try {
        const instructors =
            await readData("instructors.json");

        res.json(instructors);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
