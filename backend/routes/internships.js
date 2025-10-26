const express = require("express");
const Internship = require("../models/Internship");

const router = express.Router();

// GET all internships
router.get("/", async (req, res) => {
  try {
    const internships = await Internship.find();
    res.json(internships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new internship
router.post("/", async (req, res) => {
  const { title, company, duration, stipend, startDate, endDate, location, description } = req.body;
  const internship = new Internship({
    title,
    company,
    duration,
    stipend,
    startDate,
    endDate,
    location,
    description,
  });

  try {
    const savedInternship = await internship.save();
    res.status(201).json(savedInternship);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
